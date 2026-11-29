import {moveWithSolidContact} from './crc-solid-contact.js?v=165';
import {BUILDINGS,SCALE,world,civicSouthDoor,gearPlan,CENTRAL_DOOR_OFFSET} from './layout.js?v=203';

// Door anchors, not building centers, in the photo facade's own coordinates.
// All other map doors stay exterior-only; do not infer a room from a facade.
const roomDoors={
 beckery:{offset:.19},witch:{offset:0},civic:{offset:.18,reach:1.53,lane:.56,returns:[1.12,.88,.61]},
 campus:{offset:0,reach:.88,lane:.47,returns:[.96,.78,.61]},
 gear:{offset:.12,reach:1.65,lane:.80},
 refresh:{offset:.19,across:-.88,reach:1.25,lane:.44},
 central:{offset:.14,across:CENTRAL_DOOR_OFFSET,reach:1.37,lane:.50},
 vial:{offset:.125,reach:1.37,lane:.43},
},yawOf={s:0,e:Math.PI/2,n:Math.PI,w:-Math.PI/2};
export const DOOR_CLEARANCE=3*SCALE;
const STEP=.08,ENTER=.52,RETURN=1.62,REACH=1.47,LANE=.52,INSIDE_ARRIVAL=1.43,INSIDE_REACH=1.28;
export function storeDoors(buildings=BUILDINGS){
 return buildings.filter(([id])=>Object.hasOwn(roomDoors,id)).map(([id,name,u,v,w,d,_,face])=>{
  const civic=id==='civic'?civicSouthDoor([id,name,u,v,w,d,_,face]):null;
  const gear=id==='gear'?gearPlan([id,name,u,v,w,d,_,face]):null;
  const yaw=civic?.yaw??gear?.yaw??yawOf[face],sn=Math.sin(yaw),cs=Math.cos(yaw);
  const [x,z]=world(civic?.u??u+w/2,v+d/2),front=(civic?d:face==='w'||face==='e'?w:d)*SCALE/2;
  const {offset,across=0,reach=REACH,lane=LANE,returns=[RETURN,1.24,.82]}=roomDoors[id];
  const point=(a,b)=>[x+(a+across)*cs+(front+b)*sn,z-(a+across)*sn+(front+b)*cs];
  const local=(px,pz)=>[(px-x)*cs-(pz-z)*sn-across,(px-x)*sn+(pz-z)*cs-front];
  const offsetBack=civic?(civic.u-u-w/2)*SCALE:0;
  const rearPoint=(a,b)=>point(offsetBack-a,-front*2-b);
  const rearLocal=(px,pz)=>{const [a,b]=local(px,pz);return [offsetBack-a,-b-front*2];};
  const rear=id==='campus'||civic?{id,name,tag:civic?'north':'lake',label:civic?'north ramp':'lake deck',point:rearPoint,local:rearLocal,yaw:yaw+Math.PI,
   artPoint:rearPoint(0,.20),arrival:rearPoint(0,civic ? .87 : 1.48),returns:civic?[.87,.70,.50]:[1.48,1.12,.85],reach:1.22,lane:.47}:null;
  return {id,name,x,z,yaw,point,local,artPoint:point(0,offset),arrival:point(0,returns[0]),reach,lane,returns,rear,
   ...(id==='campus'?{label:'front porch'}:{})};
 });
}
export function makeStoreWalk({rooms,exteriorClear,exteriorStep=exteriorClear,doors=storeDoors()}){
 const exteriorDoors=doors.flatMap(d=>d.rear?[d,d.rear]:[d]),byId=new Map(doors.map(d=>[d.id,d]));
 let active=null,entry=null;
 const safeArrival=d=>d.returns.map(b=>d.point(0,b)).find(([x,z])=>exteriorClear(x,z));
 const indoors=(r,x,z,rear=false)=>{
  const L=r.depth/2,inLane=Math.abs(x)<r.lane;
  return Math.abs(x)<r.width/2-.26&&z>(rear?-L-.12:-L+.27)&&z<L+.12&&
   (z<L-.33||inLane)&&(!rear||z>-L+.33||inLane)&&r.clear(x,z);
 };
 const interiorPosition=d=>d.tag==='north'?[0,-1.29]:rooms[d.id].spawn??[0,(d.tag==='lake'?-1:1)*(rooms[d.id].depth/2-INSIDE_ARRIVAL)];
 const canEnter=d=>(!d.enabled||d.enabled())&&!!rooms[d.id]&&!!safeArrival(d)&&indoors(rooms[d.id],...interiorPosition(d),!!byId.get(d.id).rear);
 const near=(x,z)=>{
  if(active){
   const r=rooms[active.id],L=r.depth/2;
   if(Math.abs(x)>=r.lane+.37)return null;
   const end=z>L-(r.exitReach??INSIDE_REACH)?active:(active.rear&&z<-L+INSIDE_REACH?active.rear:null);
   return end&&safeArrival(end)?end:null;
  }
  return exteriorDoors.find(d=>{
   const [a,b]=d.local(x,z);
   return Math.abs(a)<d.lane+.31&&b>=DOOR_CLEARANCE-.0001&&b<=d.reach&&
    exteriorStep(...d.point(a,ENTER),x,z)&&canEnter(d);
  })??null;
 };
 // Walking into the threshold and tapping Enter use the same portal.
 function prompt(x,z){
  const d=near(x,z);if(!d)return null;
  const subject=d.id==='campus'?'Campus Store':d.name;
  return active
   ?(d.tag==='north'?'Exit to Municipal north ramp':d.tag==='lake'?'Exit to lake deck':d.label?'Exit to front porch':'Exit '+subject)
   :'Enter '+subject+(d.label?' · '+d.label:'');
 }
 function enter(d){
  if(!canEnter(d))return null;
  active=byId.get(d.id);entry=d;
  const [x,z]=interiorPosition(d);
  return {zone:'interior',id:d.id,x,z,yaw:d.tag?Math.PI:0,...(d.tag?{door:d.tag}:{})};
 }
 function leave(d){
  // If later map work occupies the preferred return spot, try safe spaces
  // along the same doorway centerline before offering a blocked exit.
  const spot=safeArrival(d);
  if(!spot)return null;
  active=null;entry=null;
  return {zone:'exterior',id:d.id,x:spot[0],z:spot[1],yaw:d.yaw+Math.PI,...(d.tag?{door:d.tag}:{})};
 }
 function use(x,z){const d=near(x,z);if(!d)return null;return active?leave(d):enter(d);}
 function walk(x,z,dx,dz,motion){
  if(!active&&motion?.dt>0){
   const next=moveWithSolidContact(x,z,dx,dz,exteriorStep,motion);
   let fromX=x,fromZ=z;
   for(const [X,Z] of next.path){
    const door=exteriorDoors.find(d=>{
     const [,prev]=d.local(fromX,fromZ),[a,b]=d.local(X,Z);
     return Math.abs(a)<d.lane+.10&&prev>ENTER&&b<=ENTER;
    });
    if(door){const request=enter(door);if(request)return request;}
    fromX=X;fromZ=Z;
   }
   return {x:next.x,z:next.z,contact:next.contact};
  }
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/STEP));
  for(let i=0;i<n;i++){
   for(const [sx,sz] of [[dx/n,0],[0,dz/n]]){
    if(!sx&&!sz)continue;
    const X=x+sx,Z=z+sz;
    if(active){
     const r=rooms[active.id],line=r.depth/2-.14;
     if(!indoors(r,X,Z,!!active.rear)||(r.step&&!r.step(X,Z,x,z)))continue;
     if(z<line&&Z>=line&&Math.abs(X)<r.lane){const request=leave(active);if(request)return request;}
     if(active.rear&&z>-line&&Z<=-line&&Math.abs(X)<r.lane){const request=leave(active.rear);if(request)return request;}
    }else{
     if(!exteriorStep(X,Z,x,z))continue;
     const door=exteriorDoors.find(d=>{
      const [,prev]=d.local(x,z),[a,b]=d.local(X,Z);
      return Math.abs(a)<d.lane+.10&&prev>ENTER&&b<=ENTER;
     });
     if(door){const request=enter(door);if(request)return request;}
    }
    x=X;z=Z;
   }
  }
  return {x,z};
 }
 function exitDisabled(){return entry?.enabled&&!entry.enabled()?leave(entry):null;}
 return {near,prompt,use,walk,exitDisabled,usableExterior:d=>exteriorDoors.includes(d)&&canEnter(d),get active(){return active;},get entry(){return entry;}};
}
