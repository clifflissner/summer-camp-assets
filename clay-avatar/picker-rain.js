import {CEDAR_POLE_CONTACT} from './cedar-pole.js?v=257';
import {ZOE_UMBRELLA_ANCHOR} from './picker-fingers.js?v=248';
import {PICKER_FLASH_AGE,PICKER_THUNDER_AGE} from '../picker-storm-audio.js?v=257';
import {BAILEY_FETCH} from './picker-motion.js?v=241';
const unit=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=unit(x);return x*x*(3-2*x);};
const span=(t,a,b)=>smooth((t-a)/(b-a)),beat=(t,a,b,c,d)=>span(t,a,b)*(1-span(t,c,d));
const sin=Math.sin;
export const PICKER_RAIN_AFTER=47;
export const PICKER_CLEAR_AT=34;
export const MAGAZINE_DOWN=2.65;
export const BAILEY_RAIN_EXIT=Object.freeze({start:2.72,end:3.88});
const cedarPoleStart=22.4,cedarPoleEnd=23.94;
export const CEDAR_POLE_LANDS=cedarPoleStart+(cedarPoleEnd-cedarPoleStart)*CEDAR_POLE_CONTACT;
export const CEDAR_LANDS=5.17;
export const CEDAR_SPLASHES=Object.freeze([CEDAR_LANDS,6.62,8.18]);
export const BAILEY_CHAIR_SEAT=42.04;
export const BAILEY_CHAIR_HEIGHT=.435;
export const BAILEY_PAGE_PERIOD=11.35;
export function pickerRain(elapsed,reduce=false,chosen=false){
 const age=elapsed-PICKER_RAIN_AFTER;
 if(age<0||reduce||chosen)return {age:-1,wet:0,rain:0,sun:0,flash:0};
 return {age,wet:span(age,1,30)*Math.exp(-Math.max(0,age-PICKER_CLEAR_AT)/31),
  rain:(.72*span(age,.06,.53)+.28*span(age,1.4,4.7))*(1-span(age,31,PICKER_CLEAR_AT)),
  flash:beat(age,PICKER_FLASH_AGE,PICKER_FLASH_AGE+.10,PICKER_FLASH_AGE+.17,PICKER_FLASH_AGE+.54),
  sun:span(age,32,35.65)};
}

const routes={
 coils:[[5.12,6.55,'coils','west',.80],[7.87,9.30,'west','coils',.72],[27.9,29.37,'coils','west',.71],[38.35,39.95,'west','coils',.63]],
 waves:[[BAILEY_RAIN_EXIT.start,BAILEY_RAIN_EXIT.end,'waves','east',.94,'baileyOff'],[39.2,41.23,'east','waves',.68,'baileyBack']],
 youngLondon:[[15.05,16.71,'youngLondon','braids',.74],[17.22,19.15,'braids','east',.76],[38.5,39.92,'east','braids',.66],[39.92,41.54,'braids','youngLondon',.66]],
 braids:[[17.22,19.15,'braids','east',.76],[38.5,39.92,'east','braids',.63]],
 blond:[[cedarPoleStart,cedarPoleEnd,'blond','braids',.78,'climb'],[cedarPoleEnd,25.01,'braids','east',.94,'cedarDash'],[37.6,39.02,'zoeWest','pony',.68],[39.02,40.57,'pony','blond',.68,'behindTiles']],
};
export function walkProgress(q,carryIn=false,carryOut=false){
 q=unit(q);
 const ramp=.17, start=carryIn?0:ramp,end=carryOut?0:ramp;
 const left=start&&q<start?(q-start)**2/(2*start):0;
 const right=end&&q>1-end?(q-1+end)**2/(2*end):0;
 return (q-start*.5+left-right)/(1-(start+end)*.5);
}
// Time is paid by rendered, onscreen frames, not hidden-tab/load stalls.
export function advancePickerEntrance(time,last,now,visible){
 return visible&&last!=null?time+Math.min(.11,Math.max(0,(now-last)/1000)):time;
}
export function baileyWalkCurve(kind,f,dx){
 const back=kind==='baileyBack',off=kind==='baileyOff';
 if(!back&&!off)return null;
 const amount=back?.52:.37,depth=-amount*Math.sin(Math.PI*f),dz=-amount*Math.PI*Math.cos(Math.PI*f);
 let length=0,x=0,z=0;
 for(let i=1;i<=16;i++){const q=f*i/16,X=dx*q,Z=-amount*Math.sin(Math.PI*q);length+=Math.hypot(X-x,Z-z);x=X;z=Z;}
 return {depth,yaw:Math.atan2(dx,dz),length};
}
export function entryRoute(id,t,index=0){
 // Lennox gets one continuous route, with time for his coat and boots
 // to settle before the stationary card animation takes over.
 const start=.07+.100*index,duration=id==='coils'?1.78:1.52,end=start+duration;
 const side=index%2?'introEast':'introWest',q=unit((t-start)/duration);
 return {from:side,to:id,f:walkProgress(q),q,pace:.61,
  drive:span(q,0,.16)*(1-span(q,id==='coils'?.72:.83,1)),
  settle:span(q,id==='coils'?.69:.82,1),kind:'intro',distance:0,arrived:t>=end};
}
export function lennoxPacing(t){
 // One flowing stroll: shallow figure-eight curves give both turnarounds
 // room for real steps. Heading follows the ground tangent, not a swivel
 // between timed straight lines.
 const repeat=t>=33,start=repeat?33:16,age=t-start;
 if(age<0||age>=7.2)return null;
 const duration=6.82,raw=unit(age/duration);
 const easeArea=(x)=>x*x*x*(1-.5*x);
 const edge=.095;
 const f=raw<edge?edge*easeArea(raw/edge):raw>1-edge?
  1-edge-edge*easeArea((1-raw)/edge):raw-edge*.5;
 const p=raw===1?1:unit(f/(1-edge));
 const tau=Math.PI*2,entry=.135;
 function ground(q){
  const gate=smooth(q/entry)*smooth((1-q)/entry);
  return [-.73*Math.sin(tau*q)*gate,.265*Math.sin(2*tau*q)];
 }
 const [x,z]=ground(p),delta=.0005;
 const before=ground(Math.max(0,p-delta)),after=ground(Math.min(1,p+delta));
 const dx=after[0]-before[0],dz=after[1]-before[1];
 const yaw=Math.atan2(dx,dz);
 const speed=Math.hypot(dx,dz)/(Math.min(1,p+delta)-Math.max(0,p-delta));
 const drive=raw===1?0:Math.min(.66,speed*.117*span(raw,0,edge)*(1-span(raw,1-edge,1)));
 function arcLength(end){
  let distance=0,x=0,z=0;
  const n=Math.max(1,Math.ceil(end*48));
  for(let i=1;i<=n;i++){
   const [a,b]=ground(i*end/n);distance+=Math.hypot(a-x,b-z);x=a;z=b;
  }
  return distance;
 }
 return {x,z,distance:(repeat?arcLength(1):0)+arcLength(p),yaw,drive};
}
export function dryPickerRoute(id,t){
 if(id!=='waves'||t<BAILEY_FETCH.leave||t>=BAILEY_FETCH.home)return {from:id,to:id,f:0,q:1,drive:0,distance:0};
 const coming=t>=BAILEY_FETCH.return;
 if(!coming&&t>=BAILEY_FETCH.away)return {away:true};
 const start=coming?BAILEY_FETCH.return:BAILEY_FETCH.leave,end=coming?BAILEY_FETCH.home:BAILEY_FETCH.away,q=unit((t-start)/(end-start));
 return {from:coming?'introEast':id,to:coming?id:'introEast',kind:coming?'baileyBack':'baileyOff',
  q,f:walkProgress(q),drive:span(q,0,.17)*(1-span(q,.83,1)),pace:.63,distance:coming?1:0};
}
export function rainRoute(id,t){
 const paths=routes[id]??[];
 let at=id,distance=0;
 for(let i=0;i<paths.length;i++){
  const [start,end,from,to,pace,kind]=paths[i];
  if(t<start)break;
  if(t<end){
   const q=unit((t-start)/(end-start)),carryIn=paths[i-1]?.[1]===start,carryOut=kind==='cedarDash'||paths[i+1]?.[0]===end;
   return {from,to,f:walkProgress(q,carryIn,carryOut),q,pace,kind,start,end,distance,carryIn,carryOut,
    drive:(carryIn?1:span(q,0,.17))*(carryOut?1:1-span(q,.83,1))};
  }
  distance++;at=to;
 }
 return {from:at,to:at,f:0,drive:0,distance,away:at==='west'||at==='east'};
}

// First hop starts just below Cedar's label; the last exits along the edge.
export function pickerFrog(t){
 const points=[[8.08,-.18,-.32,.61],[8.63,.14,.042,.56],[10.43,.14,.042,.56],[11.03,-.24,.052,.57],[11.75,-.57,-.39,.65]];
 if(t<points[0][0]||t>=points.at(-1)[0])return null;
 for(let i=1;i<points.length;i++){
  const [a,x,y,z]=points[i-1],[b,X,Y,Z]=points[i];
  if(t>=b)continue;
  const q=unit((t-a)/(b-a)),hop=(i===2?0:i===1?.28:.20)*4*q*(1-q);
  return {x:x+(X-x)*q,y:y+(Y-y)*q+hop,z:z+(Z-z)*q,hop,turn:Math.sign(X-x)*.72,i};
 }
}
export function cedarDryFrog(t){
 if(t<30.88||t>=PICKER_RAIN_AFTER)return null;
 // A single encounter: arrive, pause where Cedar can see it, hop toward
 // his hand, wait while he watches, then spring away before the rain.
 const stops=[
  [30.88,-.44,-.29,.77],[31.58,-.31,.007,.63],
  [35.12,-.31,.007,.63],[35.82,.23,.007,.57],
  [40.12,.23,.007,.57],[40.92,.42,.007,.65],
  [45.66,.42,.007,.65],[46.37,.06,-.012,.77],[47.00,-.27,-.35,.80]
 ];
 let frog=null;
 for(let i=1;i<stops.length;i++){
  const [a,x,y,z]=stops[i-1],[b,X,Y,Z]=stops[i];
  if(t>=b)continue;
  const q=unit((t-a)/(b-a)),hop=(x===X?0:i===1?.29:.24)*4*q*(1-q);
  const turn=.18+(x===X?0:Math.atan2(X-x,Math.abs(Z-z)+.06)*.47*sin(Math.PI*q));
  frog={x:x+(X-x)*q,y:y+(Y-y)*q+hop,z:z+(Z-z)*q,hop,turn,i};break;
 }
 const notice=beat(t,31.18,31.73,46.25,46.96);
 // Notice, lower his weight over his knees, then let the frog make
 // the next move. Reach only once per pause, not at the frog in mid-hop.
 const down=unit((t-31.88)/1.34),rise=unit((t-45.86)/1.10);
 const frogTransfer=down*(1-rise);
 // On the way up, step out first. Then load the planted leg before
 // straightening the hips, instead of reversing the drop in sync.
 const kneel=(.05*smooth(down)+.95*span(down,.21,1))*(1-span(rise,.34,1));
 const standLean=.195*beat(rise,.04,.32,.57,.94);
 const left=beat(t,33.80,34.55,35.07,35.48);
 const right=.78*beat(t,38.37,39.04,39.50,39.94);
 const surprise=beat(t,35.28,35.53,35.74,36.04)+.66*beat(t,40.32,40.56,40.82,41.09);
 return {frog,frogTransfer,standLean,campRest:kneel,reach:(left+right)*(1-span(frog?.hop??0,.023,.116)),reachSide:left>0?0:1,
  frogFocus:notice,headX:.21*notice-.11*surprise,headY:0,headZ:.07*surprise,
  turn:0,smile:.29+.36*notice+.20*surprise,lookAtViewer:1};
}
export function baileyChairStep(t){
 if(t<41.23)return null;
 // Don't feed a tiny backward translation into the forward walk cycle.
 // Stop, set each foot on a fixed stage mark, then shift the hips back.
 const shift=span(t,41.30,41.68),back=span(t,41.80,42.46);
 return {z:.135*shift-.275*back,drive:0,distance:0,
  yaw:.19*span(t,41.29,41.60)-.19*span(t,41.70,42.02)};
}
export function baileyChairFeet(t){
 if(t<41.23)return null;
 return [-1,1].map((side,i)=>{
  const place=span(t,i===0?41.29:41.52,i===0?41.52:41.78);
  const lift=span(t,i===0?42.62:42.82,i===0?42.93:43.13);
  const tuck=span(t,i===0?42.82:43.02,i===0?43.02:43.22);
  const off=.068*Math.sin(Math.PI*place)+lift*(i===0?BAILEY_CHAIR_HEIGHT+.005+.025*(1-tuck):.078+.035*(1-tuck));
  return {x:side*(.12+.018*place+(i===0?-.036:.065)*tuck),z:(i===0?.195:.239)*place,y:off,tuck};
 });
}
export function baileyChairPage(t){
 if(t<42.53)return null;
 const phase=(t-43.00)>=0?(t-43.00)%BAILEY_PAGE_PERIOD:-1;
 const flipping=phase>=.38&&phase<=1.09;
 return {collect:span(t,42.53,43.00),reach:beat(phase,0,.38,1.09,1.50),
  turn:span(phase,.38,1.09),flipping,attention:span(t,42.45,42.88),
  page:Math.max(0,Math.floor((t-43.00)/BAILEY_PAGE_PERIOD))};
}
export function baileyChairStage(t,walk={}){
 const start=39.2,home=41.23;
 if(t<start)return null;
 const nearHome=span(t,40.62,home);
 const drag=1-span(t,41.26,41.57);
 const seated=span(t,BAILEY_CHAIR_SEAT,BAILEY_CHAIR_SEAT+.49);
 const tuck=span(t,42.88,43.36);
 const rootX=t>=home?0:(walk?.x??0),rootZ=t>=home?0:(walk?.z??0);
 // Chair stays behind her at the same drag distance, then pivots into place.
 const yaw=-.50*(1-nearHome);
 return {x:rootX+.46*(1-nearHome),z:rootZ-.318-.05*(1-nearHome),yaw,drag,seated,tuck,brace:beat(t,41.82,42.17,42.43,42.80)};
}
export const PICKER_SETTLE=Object.freeze({blond:40.57,youngLondon:41.54,braids:40.72});
export const FIRST_RAIN_NOTICE=Object.freeze({
 pony:[1.10,.58,-.29,.04,.03,1],waves:[1.83,.32,-.36,-.12,.05,null],
 blond:[2.01,.59,-.31,.19,-.04,null],youngLondon:[2.66,.38,-.23,-.13,-.07,null],
 coils:[3.02,.43,-.24,-.19,.055,0],braids:[3.72,.49,-.28,.22,.045,null]
});
export function rainCamper(id,age,dry){
 const t=Math.max(0,age),entry=span(t,0,.85);
 const [start,speed,up,yaw,roll,palm]=FIRST_RAIN_NOTICE[id]??[1.5,.50,-.22,0,0,null];
 const peek=beat(t,start,start+speed,start+speed+.48,start+speed+.99);
 const feel=palm==null?0:beat(t,start+.18,start+.60,start+.96,start+1.31);
 const sky={headX:up*peek+(1-entry)*(dry.headX??0),headY:yaw*peek+(1-entry)*(dry.headY??0),
   headZ:roll*peek,feel,feelSide:palm,lookAtViewer:entry};
 let m;
 switch(id){
  case 'waves':{
   // One glance at the first drops, then set down the magazine, stand, and
   // run. No umbrella improvisation or hesitation holding it overhead.
   const stand=span(t,2.06,2.62),drop=span(t,2.21,MAGAZINE_DOWN);
   if(t>=MAGAZINE_DOWN){
    const chair=baileyChairStage(t);
    m={...sky,smile:.13,chair,chairPage:chair?baileyChairPage(t):null,
     turn:.11*(chair?.seated??0),headX:-.09*(chair?.tuck??0),headZ:.137*(chair?.tuck??0),headY:-.037*(chair?.tuck??0)};
    break;
   }
   m={...sky,turn:-.1575*(1-stand),reading:{kneel:1-stand,reach:0,drawn:1,show:true,open:.91,drop,flick:.014*sin(t*2.8)},
    annoyed:.52*span(t,1.92,2.28)};
   break;
  }
  case 'coils':{
   const stand=span(t,3.67,4.55),kick=beat(t,11.39,11.80,11.94,12.44);
   const inspect=beat(t,10.83,11.49,12.54,13.23);
   const weight=beat(t,11.25,11.65,12.14,12.53);
   m={...sky,seat:(1-stand)*(dry.seat??0),lounge:(dry.lounge??0)*(1-span(t,2.55,3.38)),
    loungePrep:(dry.loungePrep??0)*(1-span(t,3.0,3.63)),loungeHands:(dry.loungeHands??0)*(1-span(t,2.33,2.62)),
    poncho:span(t,7,7.62)*(1-span(t,29.4,36.6)),headX:sky.headX+.22*inspect,headY:sky.headY+.18*inspect,
    dance:kick?{side:1,step:.67*kick,lift:.109*kick,shift:-.051*weight,beat:kick}:null,splashAge:t-11.94,smile:.20+.48*kick};
   break;
  }
  case 'youngLondon':{
   const gasp=beat(t,2.75,3.26,6.15,7.05)+.54*beat(t,9.2,9.7,10.5,11.4);
   const findFriend=beat(t,12.1,13.1,14.85,15.45);
   const joining=beat(t,16.4,16.84,19,19.26)+beat(t,38.42,38.70,39.91,40.22);
   m={...sky,rainArms:'mouth',rainBlend:gasp,headX:sky.headX-.13*gasp,
    headZ:-.088*gasp+.052*findFriend,headY:sky.headY+.40*findFriend+.13*joining,
    turn:.20*findFriend,holdHand:joining,smile:.05+.29*joining};
   break;
  }
  case 'braids':{
   const gripe=beat(t,7.38,7.92,8.40,9.20),annoyed=span(t,4,8.9)*(1-.74*span(t,34.8,39.6));
   const glance=beat(t,14.95,15.8,16.7,17.13),wipe=beat(t,40.20,40.57,41.19,41.67);
   m={...sky,headX:sky.headX-.19*gripe+.067*annoyed-.08*wipe,
    headY:sky.headY-.32*glance+.13*wipe,headZ:-.052*annoyed+.10*wipe,
    squint:.28*annoyed+.29*wipe,annoyed,brow:.13*annoyed,wetFringe:span(t,6,14)*(1-.21*span(t,34,39))*(1-span(t,40.48,41.10)),shrug:gripe,
    wipe,wipeProgress:span(t,40.53,41.13),
    holdHand:-beat(t,16.4,16.84,19,19.26)-beat(t,38.42,38.70,39.91,40.22)};
   break;
  }
  case 'blond':{
   let jump=0,bend=0,landing=0,watchWater=0,age=Infinity;
   for(const [i,land] of CEDAR_SPLASHES.entries()){
    const duration=[.59,.53,.66][i],q=unit((t-land+duration)/duration);
    jump+=4*q*(1-q)*[1,.70,1.12][i];
    bend+=beat(t,land-duration-.21,land-duration-.08,land-duration,land-duration+.06)*.18;
    const hit=beat(t,land-.015,land+.070,land+.145,land+.36);
    landing+=hit*[.75,.62,1][i];
    watchWater=Math.max(watchWater,beat(t,land-duration-.15,land-duration+.12,land+.23,land+.51));
    if(t>=land)age=t-land;
   }
   const crouch=beat(t,22.34,22.6,23.02,23.66)+bend+.24*landing;
   const startle=beat(t,PICKER_THUNDER_AGE,PICKER_THUNDER_AGE+.10,PICKER_THUNDER_AGE+.24,PICKER_THUNDER_AGE+.58);
   const thumbCue=beat(t,1.27,1.94,2.84,3.35);
   m={...sky,jump:.23*jump,armX:-.28*jump,armZ:.43*jump,elbowX:-.25*jump,
    other:{armX:-.28*jump,armZ:-.43*jump},crouch,headX:sky.headX*(1-watchWater)+.39*watchWater-.25*startle,
    thumbCue,startle,headY:sky.headY*(1-watchWater)-.15*startle,headZ:sky.headZ*(1-watchWater)+.05*startle,
    smile:.31+.53*jump+.12*landing-.17*startle,splashAge:age};
   break;
  }
  case 'pony':{
   const wetLocks=span(t,.62,3.36),wetLockAmount=span(t,.62,1.04)*(1-span(t,5.28,8.90));
   const pushHair=beat(t,2.81,3.25,3.68,4.09);
   const flip=span(t,4.02,4.52)*(1-span(t,37.15,37.40));
   const open=span(t,4.47,4.81)*(1-span(t,34.61,35.43));
   const pull=beat(t,34.08,34.59,35.42,35.71);
   const carry=span(t,35.41,35.96);
   const setDown=beat(t,36.98,37.19,37.39,37.64);
   const watching=beat(t,5.12,5.77,34,35);
   const puddle=beat(t,5.12,5.52,8.18,8.92),friend=beat(t,14.77,15.68,17.99,19.1);
   const cedar=beat(t,22.32,23.12,24.46,25.32),checkingSky=beat(t,31.86,32.50,34.62,35.48);
   const laugh=beat(t,15.6,16.22,17.13,17.8);
   const fidget=beat(t,11.44,12.10,13.50,14.16)+beat(t,25.8,26.4,28.2,29.1);
   m={...sky,heroPose:(1-span(t,3.32,4.11))+span(t,35.25,35.91),headX:sky.headX+.15*puddle+.08*cedar-.18*checkingSky-.075*laugh,
    headY:sky.headY+.24*puddle+.31*friend+.34*cedar-.19*checkingSky+.34*beat(t,37.73,38.5,39.17,39.9),
    headZ:.054*puddle-.058*friend+.034*checkingSky,lean:.035*fidget-.024*cedar,
    leftHip:watching*(1-.88*fidget),
    rainArms:'umbrella',rainBlend:flip,umbrella:{open,flip,pull,carry,setDown},wetLocks,wetLockAmount,pushHair,smile:.45+.39*laugh+.13*span(t,35,35.8),
    rise:.014*Math.max(0,sin(t*7.3))**2*laugh};
   break;
  }
  default:m=sky;
 }
 const settle=PICKER_SETTLE[id];
 if(settle&&t>=settle){
  m.campRest=span(t,settle,settle+.62);
  // A small three-quarter angle leaves the folded lower legs visible.
  if(id==='blond')m.turn=(m.turn??0)-.49*m.campRest;
  if(id==='braids')m.settleTransfer=unit((t-settle)/.62);
  // Once back in place, wait in the same seated stance as the camp avatar.
  m.heroPose=(m.heroPose??0)*(1-m.campRest);
  m.reading=null;
 }
 return m;
}

// The props are built lazily in the picker rig, never into world avatars.
export function makePickerRainProps(T,{root,head,torso,clay,ball,cord}){
 const make=(name,parent)=>{const g=new T.Group();g.name=name;g.visible=false;parent.add(g);return g;};
 let umbrella,hood,fringe,poncho,zoeLocks;
 const v=(...p)=>new T.Vector3(...p);
 const peakY=1.010;
 const canopyUp=v(0,1,0),furled=v(.20,.96,-.10).normalize(),canopyAxis=v(),canopyPivot=v(0,peakY,0);
 const levelCanopy=new T.Quaternion().setFromEuler(new T.Euler(-.045,.06,.038));
 const roofRotation=new T.Quaternion();
 function umbrellaProp(){
  const g=make('Zoe rain umbrella',root),handle=clay(0x6f4838,.72,0),shaft=clay(0xb4bcc3,.43,.2),rim=clay(0xffc88b,.82,0);
  const hook=new T.Group();hook.name='Zoe inward umbrella hook';g.add(hook);g.userData.hook=hook;
  cord(hook,handle,[[0,-.17,0],[.02,-.20,0],[.067,-.20,0],[.085,-.155,0]],.018,14);
  cord(g,shaft,[[0,-.157,0],[0,.53,0],[0,peakY-.006,0]],.010,11).name='Zoe umbrella shaft';
  const top=new T.Group();top.name='Zoe umbrella pop-out canopy';g.add(top);g.userData.top=top;g.userData.panels=[];g.userData.peakY=peakY;
  const coral=clay(0xb85052,.70,0),peach=clay(0xeea36c,.71,0);coral.side=peach.side=T.DoubleSide;
  const wedge=(a,q)=>{const r=.53*q*(.96+.04*Math.cos(a*8)),y=peakY-.124*q*q-.020*q**7;return [Math.sin(a)*r,y,Math.cos(a)*r];};
  for(let k=0;k<8;k++){
   const p=[],idx=[],N=8,M=7;
   for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
    const a=(k+i/M)*Math.PI/4;p.push(...wedge(a,Math.max(.001,j/N)));
    if(i<M&&j<N){const f=j*(M+1)+i,h=f+M+1;idx.push(f,h,f+1,h,h+1,f+1);}
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();
   const mesh=new T.Mesh(geo,k%2?peach:coral);mesh.name='Alternating rain canopy panel';top.add(mesh);
   g.userData.panels.push([geo,new Float32Array(p)]);
   const seam=cord(top,rim,Array.from({length:6},(_,i)=>wedge(k*Math.PI/4,i/5)),.0054,14);
   g.userData.panels.push([seam.geometry,seam.geometry.attributes.position.array.slice()]);
  }
  ball(top,handle,[0,peakY+.020,0],[.016,.033,.016]);return g;
 }
 function ponchoProp(){
  const coat=make('Lennox storm poncho',torso);
  const cloth=clay(0x576f7c,.51,.25),edge=clay(0xe7c081,.73,0);cloth.side=T.DoubleSide;
  const hood=new T.Group();hood.name='Lennox rain poncho hood';head.add(hood);
  hood.scale.set(1.04,1.05,1.03);hood.position.set(0,0,-.010);
  const sides=48,crownRows=22,shoulderRows=6,bodyRows=18,bodyStart=crownRows+shoulderRows;
  const shape=(a,t)=>{
   const front=Math.max(0,Math.cos(a)),rear=Math.max(0,-Math.cos(a));
   const f=.001+t*(1.93-.91*front+.21*rear);
   const quilt=.005*Math.sin(8*f)*Math.sin(f),crown=1-span(f,1.03,1.49),bill=front**1.4*crown;
   return [(.371+quilt)*Math.sin(a)*Math.sin(f),(.425+quilt+.021*crown)*Math.cos(f)+.024,(.323+quilt+.115*bill)*Math.cos(a)*Math.sin(f)-.030];
  };
  hood.userData.sewnRim=a=>shape(a,1);
  // The face opening is the only interruption in the fabric. Every side
  // and back column is a single indexed surface from crown to hem.
  const opening=sides/6;
  const trim=cord(hood,edge,Array.from({length:33},(_,i)=>shape((i/32-.5)*4*Math.PI*opening/sides,1)),.012,44);
  trim.name='Raincoat face opening binding';
  const profile=new T.CatmullRomCurve3([
   [1.389,.188],[1.362,.240],[1.319,.323],[1.252,.397],
   [1.104,.422],[.762,.479],[.541,.491],[.480,.477],
  ].map(([y,r])=>v(r,y,0)),false,'centripetal');
  const geo=new T.BufferGeometry(),positions=new T.Float32BufferAttribute(new Float32Array((bodyStart+bodyRows+1)*sides*3),3),tri=[];
  positions.setUsage(T.DynamicDrawUsage);
  const rootPoint=(a,t)=>{
   const q=profile.getPoint(t);
   const r=q.x+.012*Math.sin(a*7)*t*t;
   return v(Math.sin(a)*r,q.y+.073*Math.abs(Math.sin(a))*t**3,Math.cos(a)*r*.74);
  };
  for(let row=0;row<bodyStart+bodyRows;row++)for(let col=0;col<sides;col++){
   if(row>=crownRows&&row<bodyStart&&(col<opening||col>=sides-opening))continue;
   const next=(col+1)%sides,a=row*sides+col,b=(row+1)*sides+col,c=row*sides+next,d=(row+1)*sides+next;
   tri.push(a,b,c,c,b,d);
  }
  geo.setIndex(tri);geo.setAttribute('position',positions);
  const fabric=new T.Mesh(geo,cloth);fabric.name='Lennox one-piece hooded raincoat fabric';fabric.frustumCulled=false;coat.add(fabric);
  fabric.userData.hoodRimRow=crownRows;fabric.userData.sides=sides;
  const toCoat=new T.Matrix4(),headRing=Array.from({length:sides},(_,i)=>{
   const a=i/sides*2*Math.PI;
   return Array.from({length:crownRows+1},(_,j)=>v(...shape(a,j/crownRows)));
  });
  const lower=Array.from({length:sides},(_,i)=>Array.from({length:bodyRows+1},(_,j)=>rootPoint(i/sides*2*Math.PI,j/bodyRows)));
  const pose=v(),transition=v();
  coat.userData.joinHood=()=>{
   hood.updateWorldMatrix(true,false);coat.updateWorldMatrix(true,false);
   toCoat.copy(coat.matrixWorld).invert().multiply(hood.matrixWorld);
   for(let i=0;i<sides;i++){
    for(let j=0;j<=crownRows;j++){
     pose.copy(headRing[i][j]).applyMatrix4(toCoat);
     positions.setXYZ(j*sides+i,pose.x,pose.y,pose.z);
    }
    // Straight cloth fall between the hood and neckline. Shared vertices
    // smooth the normals; there is no separate raised collar or overlap.
    const neck=lower[i][0];
    for(let j=1;j<shoulderRows;j++){
     transition.copy(pose).lerp(neck,j/shoulderRows);
     positions.setXYZ((crownRows+j)*sides+i,transition.x,transition.y,transition.z);
    }
    for(let j=0;j<=bodyRows;j++){
     const p=lower[i][j];positions.setXYZ((bodyStart+j)*sides+i,p.x,p.y,p.z);
    }
   }
   positions.needsUpdate=true;geo.computeVertexNormals();
  };
  cord(coat,edge,[[-.014,1.360,.177],[-.013,1.247,.303],[.012,1.185,.316]],.009,11);
  return {coat,hood};
 }
 function wetFringe(){
  const g=make('Suki wet front curls',head);
  const pony=root.userData.camperCut==='sukiPony';
  const ink=clay(pony?0x634231:0x252126,.62,.08),wet=clay(pony?0x77533b:0x393137,.53,.18);
  if(pony){
   for(const d of [-1,1])for(let i=0;i<2;i++){
    const x=d*(.162+.041*i);
    cord(g,i?wet:ink,[[x*.75,.217,.190],[x*.95,.145,.221],[x,.104,.218],[x+d*.024,.056,.194],[x+d*.029,.003,.169]],.0095,19).name='Suki wet ponytail wisp';
   }
   return g;
  }
  for(let i=0;i<8;i++){
   const x=(i-3.5)*.051,sign=x<0?-1:1,t=.024*Math.cos(i*2.3);
   const c=cord(g,i%3===1?wet:ink,[[x*.78,.208,.209],[x*.89,.140,.241],[x+.013,.069,.258],[x+.021,-.002+t,.273],[x+.039*sign,-.068+t,.257],[x+.031*sign,-.116+t,.234]],.026-(i%2)*.004,25);
   c.name='Suki heavy rain curl';
  }
  return g;
 }
 function rainLocks(){
  const g=make('Zoe damp cheek locks',head),shade=clay(0x15161c,.33,.46),shine=clay(0x22242d,.39,.43);
  for(const mat of [shade,shine]){mat.transparent=true;mat.depthWrite=false;}
  g.userData.lockMaterials=[shade,shine];
  for(const [d,x] of [[-1,.09],[-1,.134],[-1,.174],[1,.184],[1,.218]]){
   const tail=cord(g,x>.16?shade:shine,[[d*x*.78,.207,.208],[d*x*.91,.151,.253],
    [d*(x-.027),.093,.285],[d*(x-.019),.020,.286],[d*(x+.006),-.047,.259],
    [d*(x+.032),-.124,.228]],x>.16?.013:.0105,23);
   tail.name='Zoe wet swept lock';
  }
  return g;
 }
 function update(m,wrist,headObject){
  if(m?.umbrella&&m.umbrella.flip>.012){
   umbrella??=umbrellaProp();umbrella.visible=true;root.updateMatrixWorld(true);
   const fingerGrip=wrist.userData.zoeUmbrellaGrip;
   const gripPoint=v(...(fingerGrip?ZOE_UMBRELLA_ANCHOR:[.027,-.042,.031]));
   const anchor=root.worldToLocal(wrist.localToWorld(gripPoint.clone()));
   umbrella.position.copy(anchor);
   const {open,flip}=m.umbrella;
   // Keep the grip on the posed hand and aim the peak inward over Zoe.
   // Keep the pole ahead of her hair as her head turns during the rain.
   const crown=root.worldToLocal(headObject.getWorldPosition(v()));
   canopyAxis.set(crown.x+.088,Math.max(crown.y+.66,anchor.y+.69),Math.max(crown.z+.28,.30)).sub(anchor).normalize();
   const unfurl=flip*(.42+.58*open);
   if(fingerGrip){
    const along=root.worldToLocal(wrist.localToWorld(gripPoint.clone().add(v(1,0,0))));
    const shaft=along.sub(anchor).normalize();
    canopyAxis.lerp(shaft,span(flip,.34,.98)).normalize();
   }else canopyAxis.lerp(furled,1-unfurl).normalize();
   umbrella.quaternion.setFromUnitVectors(canopyUp,canopyAxis);
   const inward=crown.clone().sub(anchor).applyQuaternion(umbrella.quaternion.clone().invert());
   umbrella.userData.hook.rotation.y=Math.atan2(-inward.z,inward.x);
   umbrella.scale.setScalar(1);
   // Its swivel joint lets the opened roof stay nearly level on the angled
   // shaft. Pivot at the actual attachment (not the prop group's origin).
   const top=umbrella.userData.top;
   roofRotation.copy(umbrella.quaternion).slerp(levelCanopy,span(open,.22,.93));
   top.quaternion.copy(umbrella.quaternion).invert().multiply(roofRotation);
   top.position.copy(canopyPivot).applyQuaternion(top.quaternion).negate().add(canopyPivot);
   if(Math.abs(open-(umbrella.userData.lastOpen??-1))>.008){
    const angle=1.05*(1-open),c=Math.cos(angle),s=Math.sin(angle);
    for(const [geo,rest] of umbrella.userData.panels){
     const attr=geo.attributes.position;
     for(let i=0;i<attr.count;i++){
      const j=i*3,x=rest[j],z=rest[j+2],drop=peakY-rest[j+1],r=Math.hypot(x,z);
      const scale=r>.001?Math.max(.01,r*c-drop*s)/r:c;
      attr.setXYZ(i,x*scale,peakY-drop*c-r*s,z*scale);
     }
     attr.needsUpdate=true;geo.computeVertexNormals();
    }
    umbrella.userData.lastOpen=open;
   }
  }else if(umbrella)umbrella.visible=false;
  if(m?.poncho>.98){
   if(!poncho){const outfit=ponchoProp();poncho=outfit.coat;hood=outfit.hood;}
   poncho.visible=hood.visible=true;poncho.userData.joinHood();
  }else{if(hood)hood.visible=false;if(poncho)poncho.visible=false;}
  if(m?.wetLockAmount>.016){
   zoeLocks??=rainLocks();zoeLocks.visible=true;
   const weight=m.wetLocks;
   const stretch=.39+.61*weight;
   // Scale from the roots, not the middle. Tips travel downward only;
   // after the umbrella opens the added wet strands fade in place.
   zoeLocks.scale.set(1,stretch,1);
   zoeLocks.position.set(0,.207*(1-stretch),0);
   for(const mat of zoeLocks.userData.lockMaterials)mat.opacity=m.wetLockAmount;
  }else if(zoeLocks)zoeLocks.visible=false;
  if(m?.wetFringe>.015){
   fringe??=wetFringe();fringe.visible=true;
   fringe.scale.y=.60+.40*m.wetFringe;fringe.position.y=.077*(1-m.wetFringe);
   fringe.rotation.z=.072*(1-m.wetFringe);
  }else if(fringe)fringe.visible=false;
 }
 return {update};
}
