import {westWingWalkOffset} from './crc-dev-west-wing-plan.js?v=164';
import {DEV_WEST_WALK as PLAN,SCALE,world,heightAt} from './layout.js?v=164';
export const DEV_WALK_CONCRETE='#dbd3c4';
const CAP='#aca393';
const BLOCKS=['#938a78','#99907e','#a39987','#8e8472','#a09683'];
const plan=PLAN;
export const devWestWallCollider=()=>[plan.u1,plan.v0,plan.wallDepth/SCALE,plan.v1-plan.v0];
export const devWestSlabLift=(u,v)=>u>=plan.u0-.15+westWingWalkOffset(v)&&u<=plan.u1+westWingWalkOffset(v)&&v>=plan.start&&v<=plan.end+8
 ?plan.slabLift*Math.max(0,Math.min(1,(v-plan.start)/2,(plan.end+8-v)/2)):0;
export function mountDevWestWalk(T,{mesh,box,surface,blockers}){
 const {u0,u1,v0,v1:oldEnd,wallDepth,start,end:walkEnd}=plan,v1=oldEnd+16,end=walkEnd+8;
 const U=[u0-.15,u0+(u1-u0)*.25,(u0+u1)/2,u1-(u1-u0)*.25,u1];
 // Score joints are thin, flush and intentionally staggered; no tiles or step lips.
 const n=Math.ceil((v1-v0)*SCALE/1.65),jointRows=Array.from({length:n-1},(_,i)=>v0+(v1-v0)*(i+1)/n);
 const V=[...new Set([start,start+2,v0,...jointRows.flatMap(v=>[v-.068,v+.068]),v1,end-2,end])].sort((a,b)=>a-b);
 const xyz=[],indices=[],tints=[];
 for(const v of V)for(const u of U){
  const q=u+westWingWalkOffset(v),[x,z]=world(q,v);xyz.push(x,heightAt(x,z)+devWestSlabLift(q,v),z);
  const shade=jointRows.some(q=>Math.abs(v-q)<.070)?.90:1;tints.push(shade,shade,shade);
 }
 for(let i=0;i<V.length-1;i++)for(let k=0;k<U.length-1;k++){const a=i*U.length+k,b=a+U.length;indices.push(a,b,a+1,a+1,b,b+1);}
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(tints,3));geo.setIndex(indices);geo.computeVertexNormals();
 const finish=surface(geo,DEV_WALK_CONCRETE);finish.vertexColors=true;
 const slab=mesh(geo,finish,0,0,0);slab.name='Dev west full-length 10-foot concrete pass-through';slab.userData.road=5;slab.userData.softStarterSurface=true;slab.userData.softSurfaceSeam=1.42;slab.userData.softNoProjectedTexture=true;
 for(const v of jointRows){
  const [x,z]=world((u0+u1)*.5+westWingWalkOffset(v),v),y=heightAt(x,z)+plan.slabLift;
  const joint=mesh(new T.PlaneGeometry(plan.width-.012,.012),'#c0b6a6',x,y+.0015,z);
  joint.rotation.x=-Math.PI/2;joint.userData.road=6;
 }
 const inner=u1,outer=u1+wallDepth/SCALE,wallU=(inner+outer)/2,step=.205;
 for(let row=0;row<7;row++){
  const blockMeters=row===6?.81:.61,width=blockMeters/SCALE;
  for(let a=v0-(row%2)*width/2,i=0;a<v1;a+=width,i++){
   const lo=Math.max(v0,a),hi=Math.min(v1,a+width);if(hi-lo<.07)continue;
   const V=(lo+hi)/2,shift=westWingWalkOffset(V),[X,Z]=world(wallU+shift,V),floor=heightAt(...world(u1+shift,V))+plan.slabLift;
   const grade=heightAt(...world(outer+shift+.05,V));
   const capY=Math.min(floor+1.28,Math.max(floor+.47,grade+.11));
   const from=floor-.08+row*step,to=row===6?capY:Math.min(capY-.08,from+step);
   if(to<=from+.018)continue;
   const q=box(wallDepth,(to-from)-.010,(hi-lo)*SCALE-.013,row===6?CAP:BLOCKS[(3*row+i)%BLOCKS.length],X,(from+to)/2,Z);
   const slope=westWingWalkOffset(hi)-westWingWalkOffset(lo);
   q.rotation.y=Math.atan2(slope,hi-lo);q.scale.z=Math.hypot(slope,hi-lo)/(hi-lo);
   q.name=row===6?'Dev west retaining paver cap':'Dev west staggered concrete retaining paver';
   q.userData.softStarterSurface=true;
  }
 }
 for(let a=v0;a<v1;a+=3){
  const b=Math.min(v1,a+3),A=westWingWalkOffset(a),B=westWingWalkOffset(b),x=(A+B)/2;
  const len=Math.hypot(B-A,b-a);
  blockers.push([u1+x,(a+b-len)/2,wallDepth/SCALE,len,Math.atan2(B-A,b-a)]);
 }
 return slab;
}
