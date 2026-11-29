const q=(x,steps)=>Math.round(Math.max(0,Math.min(1,x))*steps)/steps;
export function mountStormAtmosphere(T,{stage,sun,ambient,day}){
 const colors=x=>x.map(y=>new T.Color(y));
 const plain=colors(day.warmSky),dark=colors(['#101a31','#202c49','#344257']);
 const storm=colors(['#526980','#758597','#8d9ba7']),nightStorm=colors(['#283650','#405268','#52667c']);
 const ice=new T.Color('#b9d5f5'),bolt=new T.Color('#c5ddff'),fogDay=new T.Color(day.fog),fogNight=new T.Color('#2b364d'),nightBackdrop=new T.Color('#22304e'),nightCloudFog=new T.Color('#303d54');
 const temp=new T.Color(),tempFog=new T.Color();
 const flashLight=new T.DirectionalLight(bolt,0);flashLight.name='Distant storm flash';flashLight.position.set(52,49,-38);stage.add(flashLight);
 let visualKey='';
 return {apply(state,sky){
  const night=!!stage.userData.night,out=1-(state.shelter||0)*.60,cloud=q(state.intensity*out,40),flash=q(state.flash,40);
  flashLight.intensity=state.flash*1.75;
  sun.intensity=(night?.08:day.sunIntensity)*(1-state.intensity*.64);
  ambient.intensity=(night?.58:day.ambientIntensity)*(1-state.intensity*.25)+state.flash*.42;
  if(cloud+flash<=0&&visualKey==='')return;
  const k=[night?1:0,cloud,flash].join('/');
  if(k===visualKey)return;
  visualKey=k;
  const clear=night?dark:plain,over=night?nightStorm:storm;
  stage.userData.sky2D=cloud+flash===0?(night?['#101a31','#202c49','#344257']:day.warmSky):clear.map((c,i)=>'#'+temp.copy(c).lerp(over[i],cloud).lerp(ice,flash*.37).getHexString());
  stage.userData.stormCloud=cloud;stage.userData.stormFlash=flash;
  // At night the air follows the dark horizon. Reusing the cloud's much
  // brighter sky swatch looked like a gray coating on distant shapes.
  tempFog.copy(night?fogNight:fogDay).lerp(night?nightCloudFog:over[2],cloud).lerp(ice,flash*(night?.23:.45));
  stage.fog.color.copy(tempFog);stage.fog.density=day.fogDensity+cloud*(night?.0044:.0132);
  stage.background.copy(night?nightBackdrop:fogDay).lerp(over[0],cloud).lerp(ice,flash*.34);
  sky?.weather(cloud,flash,over);
 }};
}
// Foliage pivots gently while the trunk and physics stay fixed. Reuse one
// matrix scratch for nearby instanced crowns; don't touch distant batches.
export function makePineWind(T){
 const crowns=[],batches=[],scratch=new T.Object3D(),center=new T.Vector3();
 let last=-1,active=false;
 const wave=(t,x,z)=>.62*Math.sin(t*1.2+x*.082+z*.030)+.38*Math.sin(t*2.05+z*.054);
 const tilt=(t,x,z,wet)=>wet*(.018+.029*wave(t,x,z));
 function write(o,t,wet){
  const a=tilt(t,o.wx,o.wz,wet);
  o.mesh.rotation.z=o.rz-a;o.mesh.rotation.x=o.rx+a*.45;
  o.mesh.position.x=o.x+a*o.h*.40;o.mesh.position.z=o.z+a*o.h*.16;
 }
 function matrices(b,t,wet){
  b.parts.forEach((p,i)=>{
   const [,,,y,z,sx,h,sz]=p,x=p[2],a=tilt(t,x,z,wet);
   scratch.position.set(x+a*h*.40,y,z+a*h*.16);scratch.rotation.set(a*.45,0,-a);scratch.scale.set(sx,h,sz);
   scratch.updateMatrix();b.mesh.setMatrixAt(i,scratch.matrix);
  });
  b.mesh.instanceMatrix.needsUpdate=true;
 }
 return {crown(mesh,h){const {x,z}=mesh.position;mesh.getWorldPosition(center);crowns.push({mesh,x,z,wx:center.x,wz:center.z,h,rx:mesh.rotation.x,rz:mesh.rotation.z,dirty:false});},
  batch(mesh,parts,cx,cz){batches.push({mesh,parts,x:cx,z:cz,dirty:false});},
  step(t,intensity,x,z,reduced=false){
   const apply=!reduced&&intensity>.035,k=Math.floor(t*14);
   if(apply&&active&&k===last||!apply&&!active)return;
   active=apply;last=k;
   const reach=apply?46*46:0;
   for(const o of crowns){
    const near=apply&&(o.wx-x)**2+(o.wz-z)**2<reach;
    if(near||o.dirty)write(o,t,near?intensity:0);
    o.dirty=near;
   }
   for(const b of batches){
    const near=apply&&(b.x-x)**2+(b.z-z)**2<reach;
    if(near||b.dirty)matrices(b,t,near?intensity:0);
    b.dirty=near;
   }
  }};
}
