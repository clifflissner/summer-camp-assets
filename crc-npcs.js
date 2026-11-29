import {buildNpcModes,npcMode,npcIdentity} from './crc-npc-mode.js?v=175';
import {nookHatchPlan} from './nook-service.js?v=grooves16';
import {camperMoisture,makeCamperWaterFinish} from './crc-wet-camper.js?v=164';
import {residentStep} from './crc-contact.js';
import {RAIN_REACTIONS,CRC_RAIN_COVER,npcRainStrength,rainRoute,applyNpcWeatherArt} from './crc-npc-weather.js?v=203';
// Townspeople are the same live Glossy Clay rig as the playable camper.
// Paths use CRC's source map coordinates. This module never registers colliders.
import {world,heightAt,BUILDINGS} from './layout.js?v=207';
import {mainStreetSurfaceSpan} from './municipal-junction.js?v=art43-road-width';
import {makeHero,travelMeters} from './clay-avatar/hero.js?v=228';
import * as T from 'three';

const TAU=Math.PI*2;
const lane=(v,bias)=>{const [l,r]=mainStreetSurfaceSpan(v);return [l+(r-l)*bias,v];};
function street(from,to,bias){const n=Math.ceil((to-from)/6);return Array.from({length:n+1},(_,i)=>lane(from+i*(to-from)/n,bias));}
export const TOWN_CAST=Object.freeze([
 {name:'Rowan',role:'Camp host',uv:[[629,252],[640,253],[652,251]],skin:63,hair:38,tints:[0xbd674b,0x8c4839,0xffcf8a,0x565368,0x403849,0x805135],size:1.02,speed:1.05,line:'Welcome to Circle Drive. Main Street is just down the lane.'},
 {name:'Piper',role:'Playground helper',uv:street(401,484,.85),skin:19,hair:53,tints:[0x8963a2,0x68477f,0xffd798,0x6d8b97,0x4b6e7b,0x8b5134],size:.92,speed:1.25,line:'The playground is right here, on the other side of the timber border.'},
 {name:'Ash',role:'Trail hand',uv:street(532,620,.73),skin:88,hair:16,tints:[0xd09145,0x935a36,0xffe095,0x577263,0x3f5346,0x2f211d],size:1.04,speed:.93,line:'If you’re heading to Dragon’s Nook, look for the little service window.'},
 {name:'Quinn',role:'Camp runner',uv:street(674,750,.23),skin:43,hair:29,tints:[0x5486a1,0x365c77,0xffd3a2,0x77758a,0x55495f,0x392c2d],size:.87,speed:1.36,line:'The Ice Cube is along this stretch. Keep an eye out for the blue mister.'},
 {name:'Marin',role:'Crafts helper',uv:street(783,829,.82),skin:73,hair:89,tints:[0xa2556b,0x733e50,0xffc5a1,0x565f7c,0x3f4560,0x322318],size:.95,speed:1.06,line:'You can step inside the A-frame Campus Store to look around.'},
 {name:'Ellis',role:'Town walker',uv:street(880,937,.55),skin:33,hair:8,tints:[0x4f8170,0x336054,0xe4d08a,0x8d7061,0x684b40,0x593a2a],size:1.06,speed:1.13,line:'Little Theater is just around the bend.'},
 {name:'Wren',role:'Waterfront helper',uv:[[94,300],[97,317],[98,338]],skin:57,hair:75,tints:[0xc07455,0x8e4c3b,0xffdc86,0x526f80,0x415465,0x4e3125],size:.97,speed:.97,line:'The lake path goes right past the camp houses.'}
]);
export const FLETCHER=Object.freeze({name:'Fletcher',role:'Fletcher',skin:53,hair:38,tints:[0x745f4f,0x523e2b,0xddbe7b,0x654e48,0x4d3b37,0x624332],size:1.02,line:'Welcome to Dragon’s Nook. I’m the fletcher; I look after the archery supplies.'});
const nookSpec=BUILDINGS.find(row=>row[0]==='nook');
const nook=nookHatchPlan(nookSpec);
export const NOOK_FLETCHER_SITE=Object.freeze({
 x:nook.origin[0]-.39,z:nook.origin[1]+.11,y:heightAt(...world(nookSpec[2]+nookSpec[4]/2,nookSpec[3]+nookSpec[5]/2))+.17,
 yaw:Math.PI/2
});
const roomCrew={
 witch:{name:'Lisa',role:'Market keeper',skin:28,hair:88,tints:[0xb58d62,0x775044,0xffe4a4,0x797065,0x63564a,0xc09456],size:1.07,line:'Welcome in. Take a look around the Market.'},
 beckery:{name:'Jen',role:'Baker',skin:22,hair:72,tints:[0xa45467,0x704051,0xffc68e,0x758372,0x526452,0xb3864d],size:.94,line:'Hi from Jen’s Beckery! Take a look at what’s on the counter.'},
 gear:{name:'Jules',role:'Outfitter',skin:54,hair:29,tints:[0x38686f,0x28454c,0xffc581,0x898978,0x66624e,0x3e2a20],size:1.04,line:'Come see what’s on the outfitting counter.'},
 refresh:{name:'Sunny',role:'Ice Cube keeper',relaxedEyes:true,skin:77,hair:56,tints:[0x608eac,0x3c6788,0xf7d898,0x796f89,0x5b4d6b,0x362721],size:.94,line:'Take a break and see what’s chilling at The Ice Cube.'},
 central:{name:'Sage',role:'Shopkeeper',skin:42,hair:15,tints:[0x779272,0x556e51,0xf4ce92,0x665b72,0x49394e,0x5e3a2e],size:1,line:'Hello! Have a look at what we keep at Central Therapeutics.'},
 vial:{name:'Clover',role:'Shopkeeper',skin:84,hair:83,tints:[0x84639b,0x5d4176,0xedcf94,0x4d6476,0x364859,0x382924],size:1.02,line:'Welcome to The Whispering Vial. You can browse right at the counter.'},
 campus:{name:'Kit',role:'Campus Store clerk',skin:36,hair:42,tints:[0xbe704b,0x884e39,0xf6d9a4,0x617675,0x405756,0x88564b],size:.98,line:'Want to browse? Stop by the Campus Store counter.'},
};
const recolor=new Map([[0x657858,0],[0x465b44,1],[0xc0cba3,2],[0x908778,3],[0x746c61,4]]);
const hairColors=new Set([0x65351e,0x794226,0x573120]);
const hairTint={
 [0x65351e]:1,[0x794226]:1.16,[0x573120]:.81
};
export function makeCrcTownie(spec){
 const rig=makeHero({detail:'npc',bag:spec.role==='Trail hand'}),used=new Set();
 rig.root.name=spec.name;
 rig.root.scale.setScalar(spec.size??1);
 rig.setSkin(spec.skin);rig.setHair(spec.hair);
 if(spec.relaxedEyes){
  // Calm the rounded NPC aperture, not the whole face; keep its animated
  // lids/iris, and retain enough depth for the recessed brow and blink.
  for(const name of ['Left recessed eye','Right recessed eye']){
   const eye=rig.root.getObjectByName(name);
   if(eye){eye.scale.set(.86,.66,.78);eye.position.z-=.004;}
  }
 }
 rig.root.traverse(o=>{
  if(!o.isMesh)return;
  o.castShadow=false; // mobile shadow atlas does not redraw for decorative residents
  o.receiveShadow=true;
  const m=o.material;
  if(!m?.color||used.has(m))return;
  used.add(m);const src=m.color.getHex();
  if(recolor.has(src))m.color.setHex(spec.tints[recolor.get(src)]);
  else if(hairColors.has(src))m.color.setHex(spec.tints[5]).multiplyScalar(hairTint[src]);
 });
 const applyMode=buildNpcModes(T,rig.root,spec);
 rig.setTownMode=(mode,coat)=>{const key=npcMode(mode);applyMode(key,coat);rig.root.userData.npcMode=key;rig.root.userData.npcRole=npcIdentity(spec,key).role;};
 rig.setTownMode('camp',false);rig.pose(0,0,0,0);return rig;
}
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const angleDelta=(to,from)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));

export function crcPatrol(uv,canStand,canStep){
 const path=uv.map(p=>world(...p));let longest=[],run=[];
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],len=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.ceil(len/.18);
  for(let j=0;j<=n;j++){
   const f=j/n,p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],last=run.at(-1);
   if(!canStand(...p)||(last&&!canStep(...p,...last))){
    if(run.length>longest.length)longest=run;if(!canStand(...p)){run=[];continue;}run=[p];continue;
   }
   if(!last||Math.hypot(last[0]-p[0],last[1]-p[1])>1e-5)run.push(p);
  }
 }
 if(run.length>longest.length)longest=run;
 const meters=[0];
 for(let i=1;i<longest.length;i++)meters.push(meters[i-1]+Math.hypot(longest[i][0]-longest[i-1][0],longest[i][1]-longest[i-1][1]));
 return {points:longest,meters,total:meters.at(-1)};
}
function sample(path,t){
 const i=path.meters.findIndex(m=>m>=t);
 if(i<1)return path.points[i===0?0:path.points.length-1];
 const a=path.points[i-1],b=path.points[i],f=(t-path.meters[i-1])/(path.meters[i]-path.meters[i-1]);
 return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
}
function stepActor(actor,t,dt,player,clear){
 const {path,spec}=actor,pause=3.5+actor.i*.30;
 const length=path.total,leg=length/spec.speed;
 const loop=2*(leg+pause),clock=(Math.max(0,t-actor.origin)+actor.i*4.175)%Math.max(1,loop);
 const reverse=clock>=leg+pause,walkT=clock%(leg+pause),distance=clamp(walkT*spec.speed,0,length);
 const m=reverse?length-distance:distance;
 const at=sample(path,m);
 if(!at)return;
 const here=sample(path,clamp(m+(reverse?-.27:.27),0,length));
 const prior=sample(path,clamp(m+(reverse?.27:-.27),0,length));
 const yaw=Math.atan2(here[0]-prior[0],here[1]-prior[1]);
 const walking=leg>.16&&walkT<leg;
 const ease=clamp(Math.min(walkT,Math.max(0,leg-walkT))/.32,0,1);

 const step=Number.isFinite(actor.x)?residentStep(actor.x,actor.z,...at,dt,spec.speed,player,clear):{x:at[0],z:at[1]};
 const hop=Math.hypot(step.x-actor.x,step.z-actor.z);
 if(hop<.42)actor.phase+=TAU*hop/(travelMeters(0)*(spec.size??1));
 actor.x=step.x;actor.z=step.z;
 const moving=Number(walking&&hop<.42)*ease*Math.min(1,hop/Math.max(.001,dt*spec.speed));
 actor.move+=(moving-actor.move)*Math.min(1,dt*(moving?8:12));
 if(here[0]!==prior[0]||here[1]!==prior[1]){
  if(Number.isFinite(actor.yaw))actor.yaw+=angleDelta(yaw,actor.yaw)*(1-Math.exp(-dt*9));
  else actor.yaw=yaw;
 }
}
function nextWeatherStep(a,dt,player,clear){
 const r=a.weatherRoute;
 const target=r?.points[r.at??0];
 if(!target){a.move*=Math.exp(-dt*10);return true;}
 const hurrying=a.rainMode==='cover',speed=hurrying?2.65:a.spec.speed;
 const dx=target.x-a.x,dz=target.z-a.z,yaw=Math.atan2(dx,dz);
 if(!Number.isFinite(a.yaw))a.yaw=yaw;
 else a.yaw+=angleDelta(yaw,a.yaw)*(1-Math.exp(-dt*11));
 const next=residentStep(a.x,a.z,target.x,target.z,dt,speed,player,clear);
 const hop=Math.hypot(next.x-a.x,next.z-a.z);
 a.x=next.x;a.z=next.z;
 if(hop<.65)a.phase+=TAU*hop/(travelMeters(hurrying?.44:0)*(a.spec.size??1));
 const moving=clamp(hop/Math.max(.001,dt*speed),0,1);
 a.move+=(moving-a.move)*(1-Math.exp(-dt*10));
 if(Math.hypot(target.x-a.x,target.z-a.z)>.045)return false;
 r.at=(r.at??0)+1;return r.at>=r.points.length;
}
function prepareRooms(rooms){
 const people=new Map();
 for(const [id,spec] of Object.entries(roomCrew)){
  const room=rooms[id];if(!room?.scene)continue;
  const old=room.scene.getObjectByName(spec.name),keeper=room.shopkeeper??room.keeper;
  if((!old?.isGroup||!old.parent)&&!keeper)continue;
  // Retain the exact prior counter position, sightline, floor/riser and room art.
  const parent=old?.parent??room.scene,rig=makeCrcTownie(spec);
  if(old?.isGroup){
   rig.root.position.copy(old.position);rig.root.rotation.copy(old.rotation);
  }else{
   rig.root.position.set(keeper.x,keeper.y??0,keeper.z);rig.root.rotation.y=keeper.yaw??0;
  }
  if(id==='beckery'){
   const head=rig.root.getObjectByName('Vinyl toy head');
   if(head){
    const rim=new T.MeshStandardMaterial({color:0x694848,roughness:.58});
    const shape=new T.TorusGeometry(.082,.007,5,14);
    for(const d of [-1,1]){const loop=new T.Mesh(shape,rim);loop.position.set(.115*d,.009,.270);loop.scale.y=.72;head.add(loop);}
    const bridge=new T.Mesh(new T.CapsuleGeometry(.006,.055,2,4),rim);
    bridge.rotation.z=Math.PI/2;bridge.position.set(0,.019,.268);head.add(bridge);
   }
  }
  old?.removeFromParent();parent.add(rig.root);
  people.set(id,{spec,rig});
 }
 return people;
}
export function mountCrcNpcs({stage,rooms={},soft=false,exteriorClear=()=>true,exteriorStep=exteriorClear,mode:initialMode='camp'}){
 const actors=TOWN_CAST.map((spec,i)=>({spec,i,path:crcPatrol(spec.uv,exteriorClear,exteriorStep),
  move:0,phase:i*.61,x:Infinity,z:Infinity,yaw:NaN,origin:NaN,rig:null,lastPose:-Infinity})).filter(a=>a.path.points.length);
 const staff=new Map();
 let nearby=null,lastAdvance=NaN,wet=false,lastWeather=null,mode=npcMode(initialMode),fletcher=null;
 function setMode(next){
  const key=npcMode(next);if(key===mode)return mode;
  mode=key;
  for(const a of actors){
   a.wetFinish?.(0,true);a.rig?.setTownMode(mode,a.rainArt?.coatOn??false);a.lastPose=-Infinity;
  }
  for(const resident of staff.values())resident?.rig.setTownMode(mode,false);
  if(fletcher){fletcher.setTownMode(mode,false);fletcher.root.visible=false;}
  if(nearby)nearby=null;
  return mode;
 }
 function advance(time,dt,player,weatherState=lastWeather){
  if(time===lastAdvance)return;
  const wetDt=Number.isFinite(lastAdvance)?Math.max(0,time-lastAdvance):dt;
  lastAdvance=time;lastWeather=weatherState;
  const strength=npcRainStrength(weatherState),stormNow=strength>(wet?.065:.17),changed=stormNow!==wet;
  wet=stormNow;
  const reserved=new Set(actors.filter(a=>a.rainMode==='cover'&&a.weatherRoute?.target).map(a=>a.weatherRoute.target.name));
  for(const a of actors){
   if(!Number.isFinite(a.origin))a.origin=time;
   if(!Number.isFinite(a.x))stepActor(a,time,dt,player,exteriorStep);
   if(changed&&wet){
    a.weatherRoute=null;a.sheltered=false;
    a.rainMode=RAIN_REACTIONS[a.i]??'coat';
    if(a.rainMode==='cover'){
     a.weatherRoute=rainRoute(a,CRC_RAIN_COVER.filter(g=>!reserved.has(g.name)),exteriorClear,exteriorStep);
     if(a.weatherRoute)reserved.add(a.weatherRoute.target.name);
     else a.rainMode='coat'; // stay safe if the current map makes every roof unreachable
    }
   }else if(changed){
    const out=a.rainMode==='cover';
    a.rainMode=null;a.sheltered=false;a.weatherRoute=null;
    if(out){
     const every=Math.max(1,Math.round(a.path.points.length/16));
     const slots=a.path.points.flatMap(([x,z],i)=>i%every===0?[{x,z,meters:a.path.meters[i]}]:[]);
     a.weatherRoute=rainRoute(a,slots,exteriorClear,exteriorStep);
     if(!a.weatherRoute)a.weatherRoute={at:0,points:[],target:null}; // a closed route cannot pull NPC through a wall
    }
   }
   const exposure=a.sheltered?0:strength*(a.rainMode==='umbrella'?.32:a.rainMode==='coat'?.56:1);
   a.damp=camperMoisture(a.damp??0,exposure,wetDt,weatherState?.enabled!==false);
   if(a.rainMode==='cover'){
    if(!a.sheltered&&nextWeatherStep(a,dt,player,exteriorStep))a.sheltered=true;
    else if(a.sheltered)a.move*=Math.exp(-dt*10);
    continue;
   }
   if(a.weatherRoute){
    if(nextWeatherStep(a,dt,player,exteriorStep)&&a.weatherRoute.target){
     a.origin=time+a.i*4.175-a.weatherRoute.target.meters/a.spec.speed;
     a.weatherRoute=null;
    }
    continue;
   }
   stepActor(a,time,dt,player,exteriorStep);
  }
 }
 function update(time,dt,{x,z,roomId=null,camera,weather,nookOpen=false}={}){
  nearby=null;
  if(roomId){
   if(fletcher)fletcher.root.visible=false;
   for(const a of actors)if(a.rig)a.rig.root.visible=false;
   if(!staff.has(roomId)){
    const person=prepareRooms({[roomId]:rooms[roomId]}).get(roomId)??null;
    person?.rig.setTownMode(mode,false);staff.set(roomId,person);
   }
   const resident=staff.get(roomId);
   if(resident){
    resident.rig.pose(0,0,0,time+.57,false,undefined,dt);
    const p=resident.rig.root.position;
    if(Math.hypot(p.x-x,p.z-z)<3.1)nearby=npcIdentity(resident.spec,mode);
   }
   return;
  }
  advance(time,dt,{x,z},weather);
  const booth=NOOK_FLETCHER_SITE,dist=Math.hypot(x-booth.x,z-booth.z),atNook=nookOpen&&dist<27;
  if(atNook&&!fletcher){
   fletcher=makeCrcTownie(FLETCHER);stage.add(fletcher.root);fletcher.setTownMode(mode,false);
   fletcher.root.position.set(booth.x,booth.y,booth.z);fletcher.root.rotation.y=booth.yaw;
  }
  if(fletcher){
   fletcher.root.visible=atNook;
   if(atNook){
    fletcher.pose(0,0,0,time+.37,false,undefined,dt);
    if(dist<3.3&&x>=nook.origin[0]-.08)nearby={...npcIdentity(FLETCHER,mode),distance:dist};
   }
  }
  const candidates=[];
  for(const a of actors){
   const dx=a.x-x,dz=a.z-z,d=Math.hypot(dx,dz);
   if(d<(soft?19:36))candidates.push([a,d]);
   if(d<2.4&&(!nearby||d<nearby.distance))nearby={...npcIdentity(a.spec,mode),distance:d};
  }
  candidates.sort((a,b)=>a[1]-b[1]);
  const engaged=new Set(candidates.slice(0,soft?2:4).map(c=>c[0]));
  for(const a of actors){
   if(!engaged.has(a)){if(a.rig)a.rig.root.visible=false;continue;}
   if(!a.rig){a.rig=makeCrcTownie(a.spec);a.rig.setTownMode(mode,false);stage.add(a.rig.root);}
   const r=a.rig.root;
   r.visible=true;r.position.set(a.x,heightAt(a.x,a.z)+.061,a.z);r.rotation.y=a.yaw||0;
   if(time-a.lastPose>=(soft?.073:.033)){
    const poseDt=Math.min(.12,time-a.lastPose);
    a.rig.pose(a.phase,a.move,a.rainMode==='cover'&&!a.sheltered?.44:0,time+a.i*.55,false,undefined,poseDt,{x:a.x,z:a.z,angle:r.rotation.y});
    const coatOn=a.rainArt?.coatOn??false;
    if(a.rainMode||a.rainArt)applyNpcWeatherArt(a,time,poseDt);
    if(coatOn!==(a.rainArt?.coatOn??false))a.rig.setTownMode(mode,a.rainArt.coatOn);
    if(a.damp>.005&&!a.wetFinish)a.wetFinish=makeCamperWaterFinish(T,r);
    a.wetFinish?.(a.damp??0,coatOn!==(a.rainArt?.coatOn??false));
    a.lastPose=time;
   }
  }
 }
 return {advance,update,setMode,get mode(){return mode;},get nearby(){return nearby;},actors,staff};
}
