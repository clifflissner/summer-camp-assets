import {AnimationClip,AnimationMixer,Box3,Group,Quaternion,QuaternionKeyframeTrack,Vector3} from 'three';
export const MODEL_URLS=[
 new URL('./zoe-v2.glb',location.href).href,
 'https://cdn.jsdelivr.net/gh/clifflissner/summer-camp-assets@main/zoe-v2.glb'
];
const DECODERS='https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/libs/draco/gltf/';
let imported,request;
const debug=new URLSearchParams(location.search).has('zoe-qa');
const status=(state,message)=>{
 const el=document.getElementById('local-zoe-status');if(el){el.dataset.state=state;el.textContent=message;}
};

function findBone(root,ids){
 let bone=null;
 root.traverse(n=>{
  if(!bone&&n.isBone&&[n.userData?.name,n.name].some(x=>ids.includes(String(x||'').replace(/^mixamorig[:_]?/i,''))))bone=n;
 });
 return bone;
}

function naturalIdle(scene){
 scene.updateMatrixWorld(true);
 const base=new Vector3(), tip=new Vector3(),axis=new Vector3(), target=new Vector3();
 const down=new Vector3(0,-1,0);
 const times=[0,1.3,2.6,3.9,5.2], waves=[0,1,0,-1,0];
 const tracks=[];
 for(const side of ['Left','Right']){
  const arm=findBone(scene,[side+'Arm']), forearm=findBone(scene,[side+'ForeArm']);
  if(!arm||!forearm||!arm.parent)continue;
  arm.getWorldPosition(base);forearm.getWorldPosition(tip);
  axis.copy(tip).sub(base).normalize();
  if(axis.lengthSq()<.5)continue;
  // Pull the arm toward world-down but leave a little lateral clearance.
  target.copy(down).addScaledVector(axis,.17).normalize();
  const parent=arm.parent.getWorldQuaternion(new Quaternion());
  const correction=new Quaternion().setFromUnitVectors(axis,target);
  const neutral=parent.clone().invert().multiply(correction).multiply(parent).multiply(arm.quaternion);
  const values=waves.flatMap(v=>neutral.clone().multiply(
   new Quaternion().setFromAxisAngle(new Vector3(0,0,1),v*.012)).toArray());
  tracks.push(new QuaternionKeyframeTrack(arm.uuid+'.quaternion',times,values));
 }
 const chest=findBone(scene,['Spine2','Spine1','Spine']);
 if(chest){
  const rest=chest.quaternion.clone();
  tracks.push(new QuaternionKeyframeTrack(chest.uuid+'.quaternion',times,waves.flatMap(v=>
   rest.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(1,0,0),v*.013)).toArray())));
 }
 return tracks.length?new AnimationClip('Natural Idle',5.2,tracks):null;
}
async function parseZoe(bytes,base){
 const header=new DataView(bytes);
 if(bytes.byteLength<20||header.getUint32(0,true)!==0x46546c67||header.getUint32(4,true)!==2||header.getUint32(8,true)!==bytes.byteLength)
  throw new Error('Not a complete GLB 2 file');
 const {GLTFLoader,DRACOLoader,MeshoptDecoder}=globalThis.THREE;
 const draco=new DRACOLoader().setDecoderPath(DECODERS).setWorkerLimit(2);
 try{
  const gltf=await new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,base);
  let skinned=false;gltf.scene.traverse(o=>{if(o.isSkinnedMesh)skinned=true;});
  if(!skinned)throw new Error('This GLB does not contain a skinned character');
  const visual=new Group();visual.name='Zoe rigged GLB';visual.add(gltf.scene);
  visual.updateMatrixWorld(true);
  const box=new Box3().setFromObject(visual,true),size=box.getSize(new Vector3()),center=box.getCenter(new Vector3());
  if(!Number.isFinite(size.y)||size.y<=.001)throw new Error('Unusable model scale');
  gltf.scene.position.sub(new Vector3(center.x,box.min.y,center.z));
  visual.scale.setScalar(1.85/size.y);
  const mixer=new AnimationMixer(gltf.scene);
  const find=(re)=>gltf.animations.find(c=>re.test(c.name));
  const idle=find(/idle|breath|standing/i)||naturalIdle(gltf.scene);
  const walk=find(/walk/i),run=find(/run|jog|sprint/i),jump=find(/jump/i);
  if(debug)globalThis.zoeDebug={clips:gltf.animations.map(x=>x.name),idle:idle?.name,arms:['Left','Right'].map(side=>findBone(gltf.scene,[side+'Arm'])?.name),stepCount:0};
  return {visual,mixer,hand:findBone(gltf.scene,['RightHand']),clips:{idle,walk,run,jump}};
 }finally{draco.dispose();}
}
export function startRemote(){
 if(request||imported)return;
 request=(async()=>{
  for(const url of MODEL_URLS){
   const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),8500);
   try{
    const res=await fetch(url,{mode:'cors',credentials:'omit',signal:ctrl.signal});
    if(!res.ok)throw new Error('HTTP '+res.status);
    imported=await parseZoe(await res.arrayBuffer(),new URL('.',res.url||url).href);
    status('loaded','Zoe loaded');return;
   }catch(err){console.warn('Zoe GLB unavailable from',url,err.message);}
   finally{clearTimeout(timer);}
  }
  status('missing','Zoe could not load. Put zoe-v2.glb beside index.html. You can still explore camp.');
 })();
}
export function bindLocalZoe(root,enabled){
 let current=null,visibility=[],action=null;
 function restore(){for(const [o,v] of visibility)o.visible=v;visibility=[];}
 return {
  beforePose:restore,
  afterPose({dt,run,moving,airborne}){
   const selected=root.userData.camperPreset==='pony',wanted=selected&&enabled;
   if(selected)startRemote();
   if(imported&&current!==imported){current=imported;root.add(current.visual);}
   if(current)current.visual.visible=wanted;
   // Do not show or ship Zoe's offline stand-in as a model asset.
   if(selected){
    visibility=root.children.filter(child=>child!==current?.visual).map(o=>[o,o.visible]);
    for(const [o] of visibility)o.visible=false;
   }
   if(!current||!wanted)return;
   const {clips,mixer}=current;
   const clip=(airborne&&clips.jump)||(moving&&(run?clips.run||clips.walk:clips.walk||clips.run))||clips.idle;
   if(clip!==action?.getClip()){
    action?.fadeOut(.15);
    action=clip?mixer.clipAction(clip).reset().fadeIn(.15).play():null;
   }
   mixer.update(Math.max(0,Math.min(dt,.12)));
   if(debug&&globalThis.zoeDebug){const d=globalThis.zoeDebug;d.action=action?.getClip()?.name;d.stepCount++;d.pos=root.position.toArray();}
  }
 };
}
