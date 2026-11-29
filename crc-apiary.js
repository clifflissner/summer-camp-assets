const TAU=2*Math.PI;
export const APIARY_RANGE=20;
export const APIARY_BEE_COUNT=7;
export function apiaryFlight(i,t){
 const lane=i%3, phase=i*2.399963, a=t*(1.05+lane*.14)+phase;
 const drift=Math.sin(t*2.31+phase)*.17;
 const rx=.61+lane*.13+drift,rz=.53+lane*.11;
 return {x:Math.cos(a)*rx,z:Math.sin(a)*rz,
  y:1.45+lane*.14+.23*Math.sin(t*2.43+phase)+.045*Math.sin(t*5.7+phase),
  yaw:Math.atan2(-Math.sin(a)*rx,Math.cos(a)*rz),
  roll:.22*Math.sin(a+Math.PI/2),flap:.47*Math.sin(t*TAU*11+phase)};
}
export function mountApiary(T,{stage,building,front,width,heightAt,blockers,mapUV,scale=.12}){
 const root=new T.Group();
 root.name='White Beekeeping outdoor apiary';
 stage.add(root);
 building.updateWorldMatrix(true,false);
 const at=(x,z)=>building.localToWorld(new T.Vector3(x,0,z));
 const anchor=at(width/2+.98,front-.75);
 root.position.copy(anchor);root.position.y=0;root.rotation.y=building.rotation.y;
 const materials=new Map();
 const color=(value)=>{if(!materials.has(value))materials.set(value,new T.MeshStandardMaterial({color:value,roughness:.88}));return materials.get(value);};
 const cube=new T.BoxGeometry(1,1,1), sphere=new T.SphereGeometry(1,9,6);
 const box=(parent,w,h,d,c,x,y,z)=>{
  const o=new T.Mesh(cube,color(c));o.scale.set(w,h,d);o.position.set(x,y,z);parent.add(o);return o;
 };
 const orb=(parent,w,h,d,c,x,y,z)=>{
  const o=new T.Mesh(sphere,color(c));o.scale.set(w,h,d);o.position.set(x,y,z);parent.add(o);return o;
 };
 const hives=[],swarm=[],centers=[];
 for(let i=0;i<3;i++){
  const z=.83-i*1.66,x=i===1?.14:0;
  const world=at(width/2+.98+x,front-.75+z);
  const ground=heightAt(world.x,world.z);
  const stack=new T.Group();stack.name='Stacked wooden hive '+(i+1);stack.position.set(x,ground,z);root.add(stack);
  centers.push({x,y:ground,z});hives.push(stack);
  box(stack,.87,.13,.75,'#7d6854',0,.065,0);
  box(stack,.82,.105,.73,'#bea47f',0,.165,.028);
  const dyes=[['#e9dbb5','#d5bd94','#ead5aa'],['#b9d1bc','#a0baa3','#c8d9bd'],['#d7c3d6','#bfaec2','#e3d0dd']][i];
  for(let k=0;k<3;k++){
   const y=.338+k*.245;
   box(stack,.75,.238,.64,dyes[k],0,y,0).name='Removable hive body';
   box(stack,.77,.036,.655,k%2?'#cab48d':'#e9dcc3',0,y+.105,0);
   box(stack,.25,.038,.014,'#817260',0,y+.033,.322);
   box(stack,.015,.17,.015,'#c9b18c',-.302,y,.322);
  }
  box(stack,.83,.093,.72,'#e4d8b9',0,.974,0);
  box(stack,.88,.056,.77,'#8c9690',0,1.042,0).name='Weathered metal hive lid';
  box(stack,.24,.036,.018,'#493e35',0,.211,.373).name='Dark hive entrance';
  if(blockers&&mapUV){
   const [u,v]=mapUV(world.x,world.z),s=.84/scale;
   blockers.push([u-s/2,v-s/2,s,s]);
  }
 }
 for(let i=0;i<APIARY_BEE_COUNT;i++){
  const bee=new T.Group();bee.name='Flying apiary bee '+(i+1);root.add(bee);
  const wings=[];
  orb(bee,.052,.045,.091,'#dba739',0,0,-.027);
  orb(bee,.047,.044,.024,'#514037',0,0,-.082);
  orb(bee,.054,.047,.022,'#514037',0,0,-.025);
  orb(bee,.039,.039,.037,'#553f2b',0,.004,.056);
  for(const d of [-1,1]){
   const hinge=new T.Group();hinge.position.set(d*.026,.036,-.004);bee.add(hinge);
   const wing=orb(hinge,.063,.010,.037,'#ede9cf',d*.042,0,-.013);
   wing.rotation.y=d*.22;
   wings.push(hinge);
  }
  bee.visible=false;swarm.push({bee,wings});
 }
 let stamp=-Infinity,shown=0,previousReduce=null;
 function update(x,z,timeSeconds,reduced=false){
  const dx=x-anchor.x,dz=z-anchor.z,d2=dx*dx+dz*dz;
  const amount=d2>APIARY_RANGE**2?0:reduced?3:d2>10**2?4:APIARY_BEE_COUNT;
  const changed=amount!==shown||reduced!==previousReduce;
  if(changed){shown=amount;previousReduce=reduced;for(let i=0;i<swarm.length;i++)swarm[i].bee.visible=i<amount;}
  if(!amount||(!changed&&(reduced||timeSeconds-stamp<.024)))return;
  stamp=timeSeconds;
  const t=reduced?0:timeSeconds;
  for(let i=0;i<amount;i++){
   const {bee,wings}=swarm[i],c=centers[i%3],f=apiaryFlight(i,t);
   bee.position.set(c.x+f.x,c.y+f.y,c.z+f.z);
   bee.rotation.set(Math.sin(t*2+i)*.12,f.yaw,reduced?0:f.roll,'YXZ');
   for(let j=0;j<2;j++)wings[j].rotation.z=(j?1:-1)*(.19+(reduced?0:f.flap));
  }
 }
 return {root,hives,swarm,update};
}
