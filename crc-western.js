import {makeBlueprint,woodlandCabinEdges} from './crc-blueprint.js?v=131';
import {world,mapUV,heightAt} from './layout.js';
import {WEST_NODES,woodlandCell,buildSite,CABIN_SIZE} from './crc-western-plan.js?v=128';
import {initial,use,actionLabel,HITS,GOAL,YIELD,AXE_PRICE,TENT_PRICE} from './western-front-rules.js';
import {makeWoodSound} from './western-front-sound.js?v=124';
import {makeTentRoom} from './western-tent-room.js';
import {makeIchneumon} from './ichneumon-rig.js?v=120';
import {smooth,clearingPose,RETREAT_SECONDS} from './ichneumon-motion.js?v=120';
import {clayPine,clayBox} from './crc-clay-world.js';

const legacyCabin=()=>{const [x,z]=world(...WEST_NODES.plot);return {x,z};};
const cleanSite=p=>p&&onMap(p.x,p.z)?{x:p.x,z:p.z}:null;
const SAVE='realm-world-crc-western-v1';
const cap=(n,h)=>Number.isFinite(n)?Math.min(h,Math.max(0,Math.floor(n))):0;
const maxDrop=2*YIELD;
const suppliesList={fallenTwig:'stick',looseStone:'stone',ropeCoil:'cord'};
const toolsState=()=>({stone:false,supplies:[],stoneRhythm:{snagA:0,snagB:0}});
const onMap=(x,z)=>{if(!Number.isFinite(x)||!Number.isFinite(z))return false;
 const [u,v]=mapUV(x,z);return u>=0&&u<=1063&&v>=-400&&v<=1375;};
export function loadWestern(storage){
 try{
  const s=JSON.parse(storage?.getItem(SAVE)??'null');if(!s||s.v!==1)return {...initial(),drops:[],cabin:null,addition:null,added:0,...toolsState()};
  const axe=s.axe===true,stone=s.stone===true,tent=s.tent===true,tools=axe||stone,built=tools?cap(s.built,GOAL):0;
  const supplies=Array.isArray(s.supplies)?Object.keys(suppliesList).filter(k=>s.supplies.includes(k)):[];
  const stoneRhythm=Object.fromEntries(['snagA','snagB'].map(id=>[id,cap(s.stoneRhythm?.[id],2)]));
  const damage={snagA:tools?cap(s.damage?.snagA,HITS):0,snagB:tools?cap(s.damage?.snagB,HITS):0};
  const picked=Object.fromEntries(Object.keys(damage).map(id=>[id,damage[id]===HITS?cap(s.picked?.[id],YIELD):0]));
  const carry=tools&&s.carry===true;
  const cabin=cleanSite(s.cabin)||(built>0?legacyCabin():null);
  const add=cleanSite(s.addition);
  const addition=add&&cabin&&built===GOAL&&[[-CABIN_SIZE,0],[CABIN_SIZE,0],[0,-CABIN_SIZE]].some(([dx,dz])=>Math.hypot(add.x-cabin.x-dx,add.z-cabin.z-dz)<.001)?add:null;
  const added=addition?cap(s.added,GOAL):0;
  const room=Math.max(0,picked.snagA+picked.snagB-built-added-Number(carry));
  const drops=tools&&Array.isArray(s.drops)?s.drops.slice(0,maxDrop).filter(d=>d&&onMap(d.x,d.z)).slice(0,room).map(({x,z,yaw})=>({x,z,yaw:Number.isFinite(yaw)?yaw%(2*Math.PI):0})):[];
  return {axe,tent,pitched:tent&&s.pitched===true,built,damage,picked,carry,drops,cabin,addition,added,stone,supplies,stoneRhythm,
   coins:24-Number(axe)*AXE_PRICE-Number(tent)*TENT_PRICE+(built>=GOAL?6:0)};
 }catch{return {...initial(),drops:[],cabin:null,addition:null,added:0,...toolsState()};}
}
export function westTentDoor(enabled){
 const [x,z]=world(...WEST_NODES.pitch),front=z+1.62,point=(a,b)=>[x+a,front+b];
 return {id:'western-tent',name:'your tent',yaw:0,x,z,point,local:(px,pz)=>[px-x,pz-front],artPoint:point(0,.14),
  arrival:point(0,1.14),reach:1.35,lane:.55,returns:[1.14,.88,.60],enabled};
}
export function mountWestern(T,{stage,ui,storage,floor=heightAt,canDrop=onMap,canBuild=canDrop}){
 const root=new T.Group();root.name='Western Front · Chippewa';stage.add(root);
 let s=loadWestern(storage),hazy=false,encounter='idle',encounterAt=0,seen=false,prevAnimal=null,encounterFrom;
 let placing=null,encountersEnabled=true,encounterMessage=false;
 let seated=false,lastSwing=-Infinity,lastMessage=-Infinity,now=0,gesture=null;
 const sound=makeWoodSound(),room=makeTentRoom(T),door=westTentDoor(()=>s.pitched);
 const mats=new Map(),m=c=>{if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.88}));return mats.get(c);};
 const V=(x,y,z)=>new T.Vector3(x,y,z),yy=V(0,1,0);
 function group(p,x=0,y=0,z=0){const o=new T.Group();p.add(o);o.position.set(x,y,z);return o;}
 function mesh(p,g,c,x,y,z){const o=new T.Mesh(g,typeof c==='string'?m(c):c);p.add(o);o.position.set(x,y,z);o.receiveShadow=true;return o;}
 function box(p,w,h,d,c,x,y,z){
  const o=mesh(p,clayBox(T,w,h,d),c,x,y,z);o.userData.softClip=true;return o;
 }
 function rod(p,a,b,r,c,r2=r){
  const A=V(...a),B=V(...b),d=B.clone().sub(A),o=mesh(p,new T.CylinderGeometry(r2,r,d.length(),9),c,0,0,0);
  o.position.copy(A).lerp(B,.5);o.quaternion.setFromUnitVectors(yy,d.normalize());return o;
 }
 const oval=new T.SphereGeometry(1,12,8);
 function ball(p,c,x,y,z,sx,sy,sz){
  const o=mesh(p,oval,c,x,y,z);o.scale.set(sx,sy,sz);return o;
 }
 function at(id){
  const [x,z]=world(...WEST_NODES[id]),o=group(root,x,heightAt(x,z),z);o.name='Western Front / '+id;return o;
 }
 function board(p,title,sub,x,y,z,angle=0){
  const g=group(p,x,y,z);g.rotation.y=angle;g.name='Wooden trail sign · '+title;g.userData.weatherStructure=.74;
  box(g,.10,1.55,.12,'#75513c',-.63,-.43,0);box(g,.10,1.55,.12,'#75513c',.63,-.43,0);
  box(g,1.67,.58,.082,'#654839',0,.17,0);
  const c=document.createElement('canvas');c.width=512;c.height=170;
  const a=c.getContext('2d');a.fillStyle='#705440';a.fillRect(0,0,512,170);
  a.strokeStyle='#dcae6d';a.lineWidth=7;a.strokeRect(10,10,492,150);
  a.fillStyle='#fff0ca';a.textAlign='center';a.textBaseline='middle';a.font='bold 53px Georgia';a.fillText(title,256,61,467);
  a.fillStyle='#fbd08b';a.font='bold 28px sans-serif';a.fillText(sub,256,118,445);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  const o=mesh(g,new T.PlaneGeometry(1.61,.54),new T.MeshBasicMaterial({map:tex}),0,.17,.046);o.userData.softCanvas=c;
  return g;
 }
 function hut(p,w,d,height,c,trim){
  const walls=[group(p),group(p),group(p)];
  for(let i=0;i<6;i++){
   const y=height*(i+.5)/6;box(walls[2],w,height/6-.006,.20,c,0,y,-d/2);
   for(const a of [-1,1])box(walls[a<0?0:1],.20,height/6-.006,d+.16,i%2?trim:c,a*w/2,y,0);
  }
  const span=Math.hypot(w*.58,height*.49),ang=Math.atan2(height*.49,w*.58);
  for(const a of [-1,1]){
   const g=group(p,a*w*.29,height+height*.25,0);g.rotation.z=-a*ang;
   box(g,span,.17,d+.65,'#4c5840',0,0,0).userData.weatherWetSurface=.59;
   for(let i=-4;i<=4;i++)box(g,span,.025,.038,'#6b7150',0,.10,i*(d+.55)/8);
  }
  return walls;
 }
 function campLamp(p,x,z,h=1.2){
  const g=group(p,x,0,z);rod(g,[0,0,0],[0,h,0],.047,'#624a36');ball(g,'#4b382a',0,h+.13,0,.14,.22,.14);
  ball(g,new T.MeshStandardMaterial({color:'#ffe6ac',emissive:'#ff9d4b',emissiveIntensity:.8,roughness:.7}),0,h+.15,.015,.103,.129,.103);
  return g;
 }
 const shop=at('shop');shop.userData.weatherBuilding=true;shop.rotation.y=-Math.PI/2;
 // A walk-up outfitter, not a separate scene. The counter and wares are in camp.
 hut(shop,4.9,3.25,2.55,'#83614a','#987155');
 box(shop,5.1,.095,3.55,'#a27a53',0,.047,0);
 box(shop,3.75,.94,.52,'#6d4f37',0,.48,1.37);
 box(shop,3.9,.14,.70,'#b88d5c',0,.99,1.39).userData.weatherWetSurface=.59;
 board(shop,'Woodsman’s','WESTERN OUTFITTER',0,2.19,1.77);
 for(const x of [-1.91,1.91])campLamp(shop,x,1.84,1.38);
 const axeArt=(p,x,y,z)=>{
  const g=group(p,x,y,z);
  rod(g,[0,-.33,0],[0,.29,0],.031,'#986e44',.027);
  box(g,.27,.16,.072,'#879397',.11,.21,0);return g;
 };
 axeArt(shop,-.88,1.42,1.33).rotation.z=-.28;
 rod(shop,[.35,1.15,1.37],[1.04,1.15,1.37],.166,'#a57c51');
 rod(shop,[.43,1.15,1.37],[.49,1.15,1.37],.17,'#4e6555');
 rod(shop,[.88,1.15,1.37],[.94,1.15,1.37],.17,'#4e6555');
 const entrySigns=[[985,222,'Western Front','FOLLOW THE TRAIL',Math.PI],[947,451,'Woodsman’s Shop','JUST AHEAD',Math.PI],[941,483,'Clearing','CABIN BUILDING AREA',-.65]];
 for(const [u,v,title,subtitle,yaw] of entrySigns){
  const [x,z]=world(u-13,v);board(root,title,subtitle,x,heightAt(x,z)+1.16,z,yaw);
 }
 const supplyArt=Object.fromEntries(Object.keys(suppliesList).map(id=>[id,at(id)]));
 rod(supplyArt.fallenTwig,[-.26,.07,0],[.27,.07,.15],.045,'#957352');
 ball(supplyArt.looseStone,'#a9a39d',0,.12,0,.17,.14,.19);
 for(let i=0;i<9;i++){
  const a=i*Math.PI*2/9;ball(supplyArt.ropeCoil,'#e0ba75',Math.cos(a)*.14,.06,Math.sin(a)*.14,.063,.056,.066);
 }
 const live=at('fir');
 rod(live,[0,0,0],[0,3.5,0],.22,'#73513b',.10).name='Western live fir trunk';
 for(let i=0;i<3;i++){
  const layer=mesh(live,clayPine(T,1.54-i*.24,2.16-i*.11,9),['#4c6243','#60744d','#71815b'][i],0,1.13+i*.74,0);
  layer.userData.weatherPine=2.16-i*.11;layer.userData.weatherWetSurface=.31;
 }
 function log(p,length=1.15,r=.146){
  const o=group(p);rod(o,[-length/2,0,0],[length/2,0,0],r,'#76533e',r*.96);
  for(const d of [-1,1]){
   const x=d*(length/2+.006);
   rod(o,[x-.013,0,0],[x+.013,0,0],r*.83,'#d1a477');
   rod(o,[x-.017,0,0],[x+.017,0,0],r*.43,'#b78961');
   rod(o,[x-.019,0,0],[x+.019,0,0],r*.21,'#d5ae79');
  }
  for(let k=0;k<5;k++){
   const a=k*6.283/5,dy=Math.cos(a)*r,dz=Math.sin(a)*r;
   rod(o,[-length*.43,dy,dz],[length*.36,dy*.96,dz*.96],.018,k%2?'#85634c':'#654637');
  }
  return o;
 }
 const groundLogs=new T.Group();groundLogs.name='Dropped logs';stage.add(groundLogs);
 const loose=Array.from({length:maxDrop},(_,i)=>{
  const o=log(groundLogs,1.2,.137);o.rotation.y=(i%4)*.42;return o;
 });
 let settling=null;
 function placeLoose(){
  loose.forEach((o,i)=>{
   const d=s.drops[i];o.visible=!!d;
   if(!d)return;
   const age=settling?.index===i?Math.max(0,now-settling.at):1;
   const landing=age>=.24?0:.51*(1-(age/.24)**2);
   const dx=Math.cos(d.yaw),dz=-Math.sin(d.yaw),end=.57;
   const h=(u)=>floor(d.x+dx*u,d.z+dz*u);
   const tilt=Math.atan2(h(end)-h(-end),2*end),rise=Math.tan(tilt);
   const base=Math.max(...[-end,-.285,0,.285,end].map(u=>h(u)-u*rise));
   o.position.set(d.x,base+.152+landing,d.z);
   o.rotation.set(0,d.yaw,tilt+(age>=.24?0:.14*(1-age/.24)),'YXZ');
  });
 }
 const snags=Object.fromEntries(['snagA','snagB'].map((id,n)=>{
  const g=at(id),tr=group(g,0,.30,0),c=n?'#9c8772':'#807264',light=n?'#cfb79a':'#c69e7e',height=3.65-n*.39;
  rod(g,[0,0,0],[0,.32,0],.27,c,.21);
  rod(g,[0,.311,0],[0,.338,0],.169,light);
  rod(g,[0,.335,0],[0,.342,0],.080,'#aa805d');
  rod(tr,[0,-.018,0],[.075,height*.62,.03],.212,c,.132);
  rod(tr,[.075,height*.62,.03],[.19,height,0],.13,c,.045);
  for(const [d,y,dx,dy,dz] of [[-1,1.15,.68,.74,.09],[1,1.87,.72,.66,-.18],[-1,2.54,.41,.61,.36]]){
   const end=[d*dx,y+dy,dz];
   rod(tr,[.035,y,0],end,.105,c,.035);
   rod(tr,[d*dx*.67,y+dy*.59,dz*.65],[end[0]*.92,end[1]+.37,end[2]+.22],.052,c,.020);
  }
  for(let j=0;j<5;j++){const a=j*6.28/5;rod(tr,[.17*Math.cos(a),.10,.17*Math.sin(a)],[.14*Math.cos(a)+.04,1.63,.14*Math.sin(a)],.024,j%2?c:'#605344',.014);}
  const notch=box(tr,.064,.075,.16,light,0,.52,.17);notch.visible=false;
  const logs=Array.from({length:YIELD},(_,i)=>{
   const item=log(g,1.01+(i%3)*.24,.144+(i%3)*.008);
   item.position.set((i%2?1:-1)*(.77+i*.25),.17,1.55+Math.floor(i/2)*.72);
   item.rotation.y=-.45+(i%3)*.55;return item;
  });
  return [id,{g,tr,notch,logs,time:null,shake:null,thudded:false}];
 }));
 function moduleArt(name){
  const base=group(root),finished=group(base);base.name=name;
  const walls=hut(finished,CABIN_SIZE,CABIN_SIZE,1.91,'#896446','#ad8254');
  const front=group(finished);walls.push(front);
  for(const x of [-1.11,1.11])box(front,.99,1.73,.17,'#9e744b',x,.865,CABIN_SIZE*.5);
  box(finished,CABIN_SIZE,.16,CABIN_SIZE,'#a78059',0,.04,0);
  const scaffold=group(base);
  box(scaffold,CABIN_SIZE,.09,CABIN_SIZE,'#a58e69',0,.04,0);
  for(const x of [-1.48,1.48])for(const z of [-1.48,1.48])rod(scaffold,[x,0,z],[x,.55,z],.06,'#79553b');
  const rows=Array.from({length:GOAL},(_,i)=>{
   const pair=group(scaffold,0,.19+i*.29,0);log(pair,3.18,.145).position.z=-1.48;
   for(const x of [-1.48,1.48]){const o=log(pair,3.05,.143);o.rotation.y=Math.PI/2;o.position.x=x;}
   return pair;
  });
  return {base,finished,scaffold,rows,walls};
 }
 const projectArt=moduleArt('Player log cabin'),additionArt=moduleArt('Cabin square addition');
 const ghost=new T.Group();ghost.name='Movable cabin blueprint';stage.add(ghost);ghost.visible=false;
 const ghostFinish=makeBlueprint(T,ghost,woodlandCabinEdges(CABIN_SIZE));
 const attached=()=>s.cabin&&s.addition&&s.built>=GOAL&&s.added>=GOAL;
 const roofSide=(a,b)=>Math.abs(a.x-b.x)>.5?(b.x<a.x?0:1):(b.z<a.z?2:3);
 const moduleHeight=(spot)=>floor(spot.x,spot.z);
 function moduleState(art,spot,n,neighbor){

  art.base.visible=!!spot;if(!spot)return;
  const joint=attached()&&neighbor;
  art.base.position.set(spot.x,joint?Math.max(moduleHeight(spot),moduleHeight(neighbor)):moduleHeight(spot),spot.z);
  art.walls.forEach((w,i)=>{w.visible=!joint||i!==roofSide(spot,neighbor);});
  art.finished.visible=n>=GOAL;art.scaffold.visible=n<GOAL;
  art.rows.forEach((o,i)=>{o.visible=n>i;});
 }
 const felled=id=>Object.hasOwn(snags,id)&&s.damage[id]===HITS&&snags[id].time===null;
 function checkSite(kind,spot){
  if(!spot)return false;
  const pad=CABIN_SIZE*.5,heights=[];
  for(const dx of [-pad,-pad/2,0,pad/2,pad])for(const dz of [-pad,-pad/2,0,pad/2,pad]){
   const x=spot.x+dx,z=spot.z+dz;
   if(!onMap(x,z)||!woodlandCell(...mapUV(x,z),felled)||!canBuild(x,z))return false;
   if(s.drops.some(d=>distToLog(x,z,d)<.48))return false;
   const h=floor(x,z);
   if(!Number.isFinite(h))return false;heights.push(h);
  }
   for(const [id,o] of Object.entries(snags))if(felled(id)&&o.logs.slice(s.picked[id]).some(l=>{
    const px=o.g.position.x+l.position.x,pz=o.g.position.z+l.position.z;
    return Math.abs(px-spot.x)<pad+.58&&Math.abs(pz-spot.z)<pad+.58;
   }))return false;
  const level=Math.max(...heights)-Math.min(...heights);
  return level<=.49&&(kind!=='addition'||Math.abs(floor(spot.x,spot.z)-floor(s.cabin.x,s.cabin.z))<.32);
 }
 function getPlacement(x,z,yaw,roomId){
  if(!placing||roomId)return null;
  const point=buildSite(placing,x,z,yaw,s.cabin);
  const active=point&&Math.hypot(point.x-x,point.z-z)<7;
  return {point,active,valid:!!(active&&checkSite(placing,point))};
 }
 function craftAxe(){
  if(s.stone||s.axe)return 'You’ve already got an axe.';
  const missing=Object.entries(suppliesList).filter(([id])=>!s.supplies.includes(id)).map(([,name])=>name);
  if(missing.length)return 'Still needed: '+missing.join(', ')+'.';
  s={...s,stone:true};save();renderState();sound.trigger('set',0);return 'Stone axe packed. Deadwood takes nine swings with this one.';
 }
 function startBuild(kind){
  if(kind==='cabin'&&s.cabin){say('Your cabin plan is already staked out in the woods.');return false;}
  if(kind==='addition'&&s.built<GOAL){say('Finish your log cabin before adding a room.');return false;}
  if(kind==='addition'&&s.addition){say('Your square addition is already staked out.');return false;}
  if(!['cabin','addition'].includes(kind)||s.carry)return false;
  placing=kind;return true;
 }
 function cancelBuild(){if(!placing)return false;placing=null;ghost.visible=false;return true;}
 function confirmBuild(x,z,yaw,roomId){
  const pick=getPlacement(x,z,yaw,roomId);
  if(!pick?.valid)return false;
  const kind=placing;s={...s,[kind]:pick.point};cancelBuild();save();renderState();
  say(kind==='cabin'?'Cabin staked out. Bring five logs, one at a time.':'Addition staked out. Bring five logs, one at a time.');
  return true;
 }
 const tent=at('pitch'),shell=group(tent),fabric=m('#bc7350');
 fabric.side=T.DoubleSide;
 function panel(points,c=fabric){
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
  geom.setIndex(points.length===3?[0,1,2]:[0,1,2,0,2,3]);geom.computeVertexNormals();
  return mesh(shell,geom,c,0,0,0);
 }
 for(const d of [-1,1]){
  const a=d*1.52;
  panel([[a,0,-1.62],[a,0,1.62],[0,2.13,1.62],[0,2.13,-1.62]]);
  panel([[a,0,1.62],[d*.67,0,1.62],[0,1.81,1.62],[0,2.13,1.62]],fabric);
  rod(shell,[a,0,-1.62],[0,2.13,-1.62],.023,'#80503c');
  rod(shell,[a,0,1.62],[0,2.13,1.62],.025,'#80503c');
  rod(shell,[a,0,1.62],[d*1.84,.045,2],.017,'#816449');
 }
 panel([[1.52,0,-1.62],[-1.52,0,-1.62],[0,2.13,-1.62]]);
 rod(shell,[0,2.13,-1.62],[0,2.13,1.62],.027,'#895540');
 box(shell,1.24,.049,.83,'#9b7351',0,.026,1.60);
 board(tent,'Tent pitch','WOODS CAMPSITE',-1.72,1.15,2.09,.14);
 const lantern=at('lantern');campLamp(lantern,0,0,.93);
 const [animalX,animalZ]=world(...WEST_NODES.animal),animalStage=group(root,animalX,0,animalZ);
 let rig=null;
 const carry=log(new T.Group(),1.2,.137),heldAxe=axeArt(new T.Group(),0,0,0);
 let currentPlayer=null;
 function equip(player){
  if(!player||player===currentPlayer)return;
  currentPlayer=player;player.focus().add(carry,heldAxe);
  carry.visible=heldAxe.visible=false;
 }
 function renderState(){
  shell.visible=s.pitched;
  for(const [id,art] of Object.entries(supplyArt))art.visible=!s.supplies.includes(id)&&!s.stone;
  moduleState(projectArt,s.cabin,s.built,s.addition);moduleState(additionArt,s.addition,s.added,s.cabin);
  for(const [id,o] of Object.entries(snags)){
   const n=s.damage[id],fallen=n>=HITS&&o.time===null;
   o.g.visible=!(fallen&&s.picked[id]===YIELD&&[s.cabin,s.addition].some(p=>p&&Math.abs(p.x-o.g.position.x)<CABIN_SIZE*.5&&Math.abs(p.z-o.g.position.z)<CABIN_SIZE*.5));
   o.tr.visible=!fallen;o.notch.visible=n>0;o.notch.scale.x=1+n*.44;
   o.logs.forEach((l,i)=>{l.visible=fallen&&i>=s.picked[id];});
  }
 }
 renderState();
 function clear(x,z){
  const [u,v]=mapUV(x,z);
  const [su,sv]=WEST_NODES.shop,[lu,lv]=WEST_NODES.lantern;
  if(Math.abs(u-su)<17&&Math.abs(v-sv)<23)return false;
  if(Math.hypot(u-953,v-352)<4.6||['snagA','snagB'].some(id=>snags[id].g.visible&&Math.hypot(u-WEST_NODES[id][0],v-WEST_NODES[id][1])<4.55))return false;
  for(const [p,n,next] of [[s.cabin,s.built,s.addition],[s.addition,s.added,s.cabin]]){
   if(!p||n<GOAL)continue;
   const X=x-p.x,Z=z-p.z,k=CABIN_SIZE/2,thick=.28,port=attached()?roofSide(p,next):-1;
   if(Math.abs(Z)<k+thick&&((port!==0&&Math.abs(X+k)<thick)||(port!==1&&Math.abs(X-k)<thick)))return false;
   if(Math.abs(X)<k+thick&&port!==2&&Math.abs(Z+k)<thick)return false;
   if(Math.abs(X)<k+thick&&port!==3&&Math.abs(Z-k)<thick&&Math.abs(X)>.38)return false;
  }
  if(s.pitched&&Math.abs(u-906)<15&&v>355&&v<384)return false;
  if(Math.hypot(u-lu,v-lv)<3.1)return false;
  return true;
 }
 // Sit/stand stays in the same camper, input loop, and scene as every other room.
 function isSheltered(x,z){
  return [[s.cabin,s.built],[s.addition,s.added]].some(([p,n])=>p&&n>=GOAL&&Math.abs(x-p.x)<CABIN_SIZE*.5&&Math.abs(z-p.z)<CABIN_SIZE*.5);
 }
 function clearEncounter(){
  hazy=false;encounter='idle';seen=false;prevAnimal=null;encounterFrom=undefined;
  rig?.resetDistance();animalStage.visible=false;ui.haze.classList.toggle('active',false);
  if(encounterMessage){encounterMessage=false;lastMessage=-Infinity;ui.message.hidden=true;}
 }
 function setEncounterEnabled(on){
  encountersEnabled=!!on;
  if(!encountersEnabled)clearEncounter();
 }
 function cabinSurface(x,z){
  let h=floor(x,z);
  for(const [p,n,art] of [[s.cabin,s.built,projectArt],[s.addition,s.added,additionArt]])
   if(p&&n>=GOAL&&Math.abs(x-p.x)<CABIN_SIZE*.5+.035&&Math.abs(z-p.z)<CABIN_SIZE*.5+.035)h=Math.max(h,art.base.position.y+.12);
  return h;
 }
 function location(x,z,roomId){
  if(roomId==='western-tent')return seated||Math.hypot(x-room.seat[0],z-room.seat[1])<1.12?'seat':null;
  if(roomId)return null;
  let nearest=null,best=2.37;
  for(const [id,uv] of Object.entries(WEST_NODES)){
   if(Object.hasOwn(suppliesList,id)&&(s.stone||s.supplies.includes(id)))continue;
   if(id==='plot'||id==='clearing'||id==='animal'||id==='trail'||id==='lantern'&&!hazy||id==='pitch'&&s.pitched)continue;
   if(id.startsWith('snag')&&snags[id].time!==null)continue;
   const [xx,zz]=world(...uv),X=x-xx,Z=z-zz;
   if(id==='shop'){
    if(Math.abs(Z)<2.12&&X<=-1.75&&X> -4.38)return id;
    continue;
   }
   const d=Math.hypot(X,Z-(id==='pitch'?1.31:id==='plot'?1.52:id.startsWith('snag')&&s.damage[id]>=HITS?1.48:0));
   if(d<best){best=d;nearest=id;}
  }
  for(const [id,p,n] of [['plot',s.cabin,s.built],['addition',s.addition,s.added]]){
   if(!p||n>=GOAL&&!s.carry)continue;
   const d=Math.max(0,Math.max(Math.abs(x-p.x),Math.abs(z-p.z))-CABIN_SIZE*.5);
   if(d<1.12&&(nearest===null||d<best)&&n<GOAL){nearest=id;best=d;}
  }
  return nearest;
 }
 function say(msg,isEncounter=false){encounterMessage=isEncounter;lastMessage=now;ui.message.textContent=msg;ui.message.hidden=false;}
 function save(){try{storage?.setItem(SAVE,JSON.stringify({v:1,...s}));}catch{}}
 function act(id){
  if(id==='seat'){
   seated=!seated;say(seated?'Seated. Drag to look around; stand up to walk.':'Back on your feet.');return true;
  }
  if(id==='lantern'){
   hazy=false;encounterFrom=prevAnimal??clearingPose(encounter,now-encounterAt,encounterFrom);encounter='clear';encounterAt=now;say('The lantern warms the air. The violet haze clears.');return true;
  }
  if(id.startsWith('snag')&&now-lastSwing<.58)return true;
  if(Object.hasOwn(suppliesList,id)){
   if(s.stone||s.supplies.includes(id))return false;
   s={...s,supplies:[...s.supplies,id]};save();renderState();sound.trigger('set',0);
   say('Packed: '+suppliesList[id]+'. Check the Field Journal for the stone axe.');return true;
  }
  if(id==='addition'){
   if(!s.carry){say(s.added+'/'+GOAL+' logs in the addition.');return true;}
   const added=s.added+1;s={...s,added,carry:false};save();renderState();
   sound.trigger('set',0);
   say(added>=GOAL?'Your cabin addition is finished.':added+'/'+GOAL+' logs in the addition.');return true;
  }
  // Shared demo rules stop collecting once the fixed hut is finished; the
  // integrated map keeps its second dead tree available for modular work.
  const snag=id.startsWith('snag'),slow=snag&&s.stone&&!s.axe&&!s.carry&&s.damage[id]<HITS;
  if(slow){
   const phase=s.stoneRhythm[id];
   s={...s,stoneRhythm:{...s.stoneRhythm,[id]:(phase+1)%3}};
   if(!phase){
    lastSwing=now;gesture={id,start:now,kind:'chop'};
    snags[id].shake=now;sound.trigger('chop',0);save();say('The stone axe makes a shallow notch. Keep going.');return true;
   }
  }
  const raw=use(snag?{...s,built:0,axe:s.axe||s.stone}:s,id);
  const result=snag?{...raw,state:{...raw.state,built:s.built,axe:s.axe}}:raw;
  if(result.event==='fell'||result.event==='chop'){
   lastSwing=now;gesture={id,start:now,kind:'chop'};const o=snags[id];
   if(result.event==='fell'){o.time=now;o.thudded=false;}else{o.shake=now;}
   sound.ready();sound.play(result.event==='fell'?'crack':'chop');
  }
  s=result.state;save();renderState();
  if(id==='plot'&&['deposit','complete'].includes(result.event))sound.trigger('set',0);
  say(result.text.replace(', or restart and try the tent route first',''));
  if(ui.shop.open)refreshShop();
  return true;
 }
 function refreshShop(){
  ui.ax.textContent=s.axe?'Axe packed':'Buy axe · '+AXE_PRICE+' coins';
  ui.bag.textContent=s.tent?'Tent packed':'Buy tent · '+TENT_PRICE+' coins';
  ui.ax.disabled=s.axe||s.coins<AXE_PRICE;ui.bag.disabled=s.tent||s.coins<TENT_PRICE;
  ui.shopCoins.textContent=s.coins+' camp coins';
  refreshPack();
 }
 function closeShop(){if(ui.shop.open)ui.shop.close();}
 ui.ax.onclick=()=>act('shop');ui.bag.onclick=()=>act('buy-tent');ui.close.onclick=closeShop;
 ui.shop.addEventListener('close',()=>ui.button.focus());
 function context(x,z,roomId){
  const id=location(x,z,roomId);
  if(roomId)return {id};
  if(s.carry){
   return {id:(id==='plot'&&s.built<GOAL)||id==='addition'||id==='lantern'?id:'drop-log'};
  }
  let looseIndex=-1,reach=1.85;
  for(let i=0;i<s.drops.length;i++){
   const d=s.drops[i],distance=Math.hypot(x-d.x,z-d.z);
   if(distance<reach){looseIndex=i;reach=distance;}
  }
  return looseIndex>=0&&id!=='lantern'?{id:'loose-log',looseIndex}:{id};
 }
 function distToLog(x,z,d){
  const X=x-d.x,Z=z-d.z,dx=Math.cos(d.yaw),dz=-Math.sin(d.yaw);
  const q=Math.max(-.60,Math.min(.60,X*dx+Z*dz));
  return Math.hypot(X-dx*q,Z-dz*q);
 }
 function clearLogs(x,z,fromX,fromZ){
  return s.drops.every(d=>{
   const next=distToLog(x,z,d);
   // Old saves can already have a log underfoot; allow a step out.
   return next>=.41||next>=distToLog(fromX,fromZ,d)+.0001;
  });
 }
 function drop(x,z,roomId,facing=0){
  if(roomId||!s.carry||!onMap(x,z)||s.drops.length>=maxDrop)return false;
  let spot=null;
  for(const angle of [0,.77,-.77,1.57,-1.57,Math.PI]){
   const yaw=facing+angle,dx=Math.cos(yaw),dz=-Math.sin(yaw);
   const a=x+Math.sin(yaw)*.88,b=z+Math.cos(yaw)*.88;
   if(![-.61,0,.61].every(offset=>{
    const X=a+dx*offset,Z=b+dz*offset;
    return onMap(X,Z)&&canDrop(X,Z)&&Math.abs(floor(X,Z)-floor(x,z))<.34&&s.drops.every(d=>distToLog(X,Z,d)>.37);
   }))continue;
   spot={x:a,z:b,yaw};break;
  }
  if(!spot){say('Step into a clear spot to set the log down.');return true;}
  s={...s,carry:false,drops:[...s.drops,spot]};
  settling={index:s.drops.length-1,at:now};sound.ready();save();placeLoose();
  say('Log set down. You can come back for it.');return true;
 }
 function interact(x,z,roomId,facing){
  const {id,looseIndex}=context(x,z,roomId);
  if(id==='drop-log')return drop(x,z,roomId,facing);
  if(id==='loose-log'){
   const drops=s.drops.filter((_,i)=>i!==looseIndex);settling=null;
   s={...s,drops,carry:true};save();placeLoose();say('Carrying one log.');return true;
  }
  if(!id)return false;
  if(id==='shop'){refreshShop();if(!ui.shop.open)ui.shop.showModal();return true;}
  return act(id);
 }
 function refreshPack(){
  const progress=s.coins+' coins'+(s.cabin?' · '+s.built+'/'+GOAL+' cabin logs':'')+(s.addition?' · '+s.added+'/'+GOAL+' room logs':'')+(s.carry?' · Carrying a log':'');
  if(ui.status.textContent!==progress)ui.status.textContent=progress;
 }
 function update(t,dt,{x,z,roomId,enabled,player,reduced,yaw=0,night=false}){
  now=t;equip(player);
  const forestAwake=encountersEnabled&&night;
  if(!forestAwake&&(encounter!=='idle'||hazy||animalStage.visible))clearEncounter();
  const [u,v]=mapUV(x,z),nearby=enabled&&!roomId&&u>866&&v>209&&v<596;
  root.visible=!!nearby||(!roomId&&u>763&&v<700&&v>63);
  const aim=enabled?getPlacement(x,z,yaw,roomId):null;
  ghost.visible=!!aim?.active;
  if(ghost.visible){
   ghost.position.set(aim.point.x,floor(aim.point.x,aim.point.z)+.022,aim.point.z);
   ghostFinish.setAllowed(aim.valid);
  }
  if(ui.build){
   ui.build.hidden=!placing||!enabled||!!roomId;
   ui.place.disabled=!aim?.valid;
   const tip=aim?.valid?'Ready to place':placing==='addition'?'Aim at a clear side of your cabin':!woodlandCell(...mapUV(x,z))?'Find a clearing off the Western Front trail':'Try flatter ground away from trees and paths';
   if(ui.buildTip.textContent!==tip)ui.buildTip.textContent=tip;
  }
  const id=enabled&&!placing?context(x,z,roomId).id:null;
  if(settling&&now-settling.at>=.24){sound.play('set');settling=null;}
  if(s.drops.length)placeLoose();
  if(ui.drop)ui.drop.hidden=!id||!s.carry||!!roomId||id==='drop-log'||ui.shop.open;
  ui.button.hidden=!id||ui.shop.open;
  if(id){
   const label=id==='drop-log'?'Drop log':id==='loose-log'?'Pick up log':id==='shop'?'Browse gear':id==='seat'?(seated?'Stand up':'Sit on the cushion'):
    id==='lantern'?'Use the lantern':Object.hasOwn(suppliesList,id)?'Pick up '+suppliesList[id]:id==='addition'?(s.carry?'Deliver one log':'Check room progress'):id==='plot'&&!s.carry?'Check cabin progress':id.startsWith('snag')&&!s.axe&&!s.stone?'Inspect deadwood':actionLabel(s,id);
   if(ui.label.textContent!==label)ui.label.textContent=label;
  }
  ui.status.hidden=!enabled||(!nearby&&roomId!=='western-tent');
  refreshPack();
  ui.message.hidden=!enabled||(!nearby&&roomId!=='western-tent')||t-lastMessage>5.9;
  if(roomId!=='western-tent')seated=false;
  if(forestAwake&&(rig||nearby&&Math.hypot(x-animalX,z-animalZ)<21)){
   rig??=makeIchneumon(animalStage);
   const distance=Math.hypot(x-animalX,z-animalZ),inZone=nearby&&distance<15;
   animalStage.visible=inZone;
   if(inZone){
    if(distance<10&&!seen){
     seen=true;encounter='prowl';encounterAt=t;
     say('An Ichneumon is moving through the trees. Give it space.',true);
    }
    if(distance<3.50&&(encounter==='idle'||encounter==='prowl')){
     encounterFrom=clearingPose(encounter,t-encounterAt,encounterFrom);
     encounter='step';encounterAt=t;say('The Ichneumon huffs a violet spell. The trail lantern can clear it.',true);
    }
    if(encounter==='step'&&t-encounterAt>1.02){hazy=true;encounter='hazy';}
    const st=clearingPose(encounter,t-encounterAt,encounterFrom,{x:x-animalX,z:z-animalZ});
    st.y=heightAt(animalX+st.x,animalZ+st.z);
    animalStage.position.y=st.y;
    rig.move(st,encounter,t-encounterAt,reduced?0:t,prevAnimal??st,reduced?0:dt,
     (px,pz)=>heightAt(animalX+px,animalZ+pz)-st.y);
    prevAnimal=st;
    if(encounter==='clear'&&t-encounterAt>RETREAT_SECONDS)animalStage.visible=false;
   }else if(!roomId&&distance>19&&!hazy&&encounter!=='step'){
    if(encounter!=='idle')rig.resetDistance();
    encounter='idle';seen=false;prevAnimal=null;encounterFrom=undefined;
   }
  }
  if(encounter==='step'&&t-encounterAt>1.02){hazy=true;encounter='hazy';}
  ui.haze.classList.toggle('active',!!(forestAwake&&hazy&&nearby&&enabled));
  for(const o of Object.values(snags)){
   if(o.time!==null){
    const age=t-o.time,q=smooth((age-.16)/1.06);
    o.tr.rotation.x=.5*Math.PI*q;
    if(age>=1.22){
     if(!o.thudded)sound.play('thud');o.thudded=true;o.time=null;renderState();
    }
   }else if(o.shake!==null){const age=t-o.shake;o.tr.rotation.x=age>.53||reduced?0:Math.sin(age*23)*.051*Math.exp(-age*8);if(age>.53)o.shake=null;}
  }
 }
 function animatePlayer(player){
  equip(player);if(!player)return;
  carry.visible=s.carry&&!seated;heldAxe.visible=!!gesture&&now-gesture.start<.58;
  carry.position.set(0,.91,.39);carry.rotation.z=.08;
  if(heldAxe.visible){
   heldAxe.children.at(-1).material=m(s.axe?'#879397':'#a9a39d');
   const q=(now-gesture.start)/.58;
   heldAxe.position.set(.34,1.04+Math.sin(Math.PI*q)*.45,.29+.34*q);
   heldAxe.rotation.set(-1.05+2.33*q,0,-.22);
   player.hero.poseWestern('chop',q);
  }else if(carry.visible)player.hero.poseWestern('carry');
 }
 if(ui.cancelBuild)ui.cancelBuild.onclick=cancelBuild;
 return {room,door,get hazy(){return hazy;},get sites(){return {cabin:s.cabin,addition:s.addition};},cabinSurface,isSheltered,setEncounterEnabled,craftAxe,startBuild,cancelBuild,confirmBuild,getPlacement,get placing(){return placing;},soundGuide:(kind,delay)=>sound.trigger(kind,delay),clear,clearLogs,interact,drop,update,animatePlayer,get seated(){return seated;},get carrying(){return s.carry;},get open(){return ui.shop.open;}};
}
