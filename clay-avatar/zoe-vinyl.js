export const ZOE_SHADOW_LAYER=6;
export const SCENERY_SHADOW_LAYER=7;
export function makeZoeVinyl(T,root,face){
 const original=new WeakMap(),finish=new WeakMap();
 return enabled=>{
  root.traverse(o=>{
   if(!o.isMesh)return;
   o.layers.disable(ZOE_SHADOW_LAYER);
   if(original.has(o))o.material=original.get(o);
   if(o!==face)o.castShadow=false;
   o.receiveShadow=enabled&&!!o.material?.isMeshStandardMaterial;
  });
  if(!enabled)return;
  root.traverseVisible(o=>{
   if(!o.isMesh||!o.material?.isMeshStandardMaterial)return;
   const m=o.material;
   if(o!==face&&!o.userData.softInk&&!m.userData.zoeFinish){
    if(!finish.has(m))finish.set(m,new T.MeshStandardMaterial({
     roughness:.8,metalness:0,color:m.color,map:m.map,side:m.side,vertexColors:m.vertexColors,
     transparent:m.transparent,opacity:m.opacity,depthWrite:m.depthWrite
    }));
    const matte=finish.get(m);matte.color.copy(m.color);original.set(o,m);o.material=matte;
   }
   let anchor=o,casts=false;
   while(anchor&&anchor!==root){
    if(/Chippewa red drawstring backpack|Zoe tan canvas backpack|Camper haircut:|Single matte hairline shell|Warm skin|Zoe slender neck/.test(anchor.name)){casts=true;break;}
    anchor=anchor.parent;
   }
   if(casts){o.layers.enable(ZOE_SHADOW_LAYER);o.castShadow=true;}
  });
 };
}
export function zoeShadowLamp(T,renderer,scene){
 const key=new T.DirectionalLight('#FFE1BE',.58);key.visible=false;key.castShadow=true;
 key.shadow.camera.layers.set(ZOE_SHADOW_LAYER);
 key.shadow.mapSize.set(768,768);key.shadow.autoUpdate=false;
 Object.assign(key.shadow.camera,{left:-1.35,right:1.35,top:1.35,bottom:-1.35,near:2.1,far:7.5});
 key.shadow.camera.updateProjectionMatrix();key.shadow.bias=-.00025;key.shadow.normalBias=.019;key.shadow.radius=3.1;key.shadow.intensity=.64;
 scene.add(key,key.target);
 let last=-Infinity;
 return (rig,ts,active)=>{
  const enabled=active&&rig?.visible&&rig.userData.camperPreset==='pony';
  key.visible=!!enabled;
  if(!enabled){last=-Infinity;return;}
  if(ts-last<41)return;
  const {x,y,z}=rig.position;
  key.target.position.set(x,y+1.20,z);key.position.set(x-2.4,y+5.15,z+1.65);
  key.shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true;last=ts;
 };
}
