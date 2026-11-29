import {makePickerCanvasChair} from './clay-avatar/picker-canvas-chair.js?v=1';
import {makeHero as makeQuietBailey} from './clay-avatar/hero-bailey-chair-idle.js?v=1';
import {looseDrawing,NOTE_FALL,NOTE_LAND} from './clay-avatar/picker-crayon.js?v=263';
import {makePickerStormAudio,PRIVATE_PICKER_STORM} from './picker-storm-audio.js?v=260';
import {handoffSteps} from './clay-avatar/picker-handoff.js?v=237';
import {readCardAttention,retargetCardAttention} from './clay-avatar/picker-attention.js?v=235';
import {portraitRainRoute,MAGAZINE_MARK} from './clay-avatar/picker-portrait.js?v=239';
import {zoePickerShot,zoeShotFlutter} from './clay-avatar/zoe-picker-shot.js?v=234';
import {butterflyAt,butterflyInFrame,butterflyFramesShareRow,makePickerButterfly} from './clay-avatar/picker-butterfly.js?v=221';
import {makePickerChair} from './clay-avatar/picker-chair.js?v=178';
import {revealLightAt} from './picker-celebration.js?v=236';
import {pickerRain,rainRoute,CEDAR_POLE_LANDS,entryRoute,dryPickerRoute,MAGAZINE_DOWN,advancePickerEntrance,baileyWalkCurve,baileyChairStage,baileyChairStep,BAILEY_CHAIR_HEIGHT,BAILEY_PAGE_PERIOD} from './clay-avatar/picker-rain.js?v=265';
import * as T from 'three';
import {makeHero} from './clay-avatar/hero.js?v=271';
import {SoftRenderer} from './soft.js?v=190';
import {cedarPoleStage,CEDAR_POLE_CONTACT} from './clay-avatar/cedar-pole.js?v=257';
import {pickerSky,PICKER_CHEER_MS} from './clay-avatar/picker-motion.js?v=241';


// The drag target and inertia run on animation frames, not input event rate.
const FOCUS_WINDOW=1800;
const TAU=2*Math.PI,DECAY=.92;
const shortestTurn=(from,to)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));
export function previewSwipeGain(width,touch=false){
 return TAU/Math.max(1,Number(width)||1);
}
export function makePreviewTurn(){
 return {angle:0,target:0,active:false,drag:false,velocity:0};
}
export function updatePreviewTurn(turn,dt,reduce=false){
 const step=Math.max(0,Math.min(.10,dt));
 if(!turn.drag&&turn.velocity&&!reduce){
  const damping=DECAY**(step*60);
  turn.target+=turn.velocity*(1-damping)/(-60*Math.log(DECAY));
  turn.velocity*=damping;if(Math.abs(turn.velocity)<.025)turn.velocity=0;
 }
 const delta=turn.target-turn.angle;
 if(reduce||Math.abs(delta)<.0015)turn.angle=turn.target;
 else turn.angle+=delta*-Math.expm1(-step/(turn.drag?.024:.054));
 if(!turn.drag&&!turn.velocity&&Math.abs(turn.target-turn.angle)<.0015)turn.angle=turn.target%=TAU;
 return turn.angle;
}
export function releasePreviewTurn(turn,velocity,reduce=false){
 turn.drag=false;
 turn.velocity=reduce?0:Math.max(-6.4,Math.min(6.4,Number(velocity)||0));
}
const isTurning=c=>c.turn.drag||Math.abs(c.turn.velocity)>.024||Math.abs(c.turn.target-c.turn.angle)>.0015;

export function makeCamperPreviews(stage,{soundEnabled=()=>true}={}){
 const stormAudio=makePickerStormAudio(window,soundEnabled,PRIVATE_PICKER_STORM);
 const portraitLayout=()=>stage.classList.contains?.('picker-portrait-blocking')??false;
 const routeAt=(id,t)=>portraitLayout()?portraitRainRoute(id,rainRoute(id,t)):rainRoute(id,t);
 const params=new URLSearchParams(window.location?.search??'');
 const lineupReview=params.get('lineup-review')==='1';
 const canvasChair=params.get('bailey-chair')==='canvas';
 const quietBailey=lineupReview||canvasChair||params.get('bailey')==='chair-idle';
 const useZoeShot=()=>params.get('zoe-shot')==='1'||(params.get('zoe-shot')!=='0'&&!featured);
 const beatStart=params.get('picker-test')==='1'?Math.max(0,Math.min(110,Number(params.get('picker-from'))||0)):0;
 const holdBeat=beatStart>0&&params.get('picker-hold')==='1';
 const W=224,H=244,rigs=new Map(),groundPoint=new T.Vector3(),groundEdge=new T.Vector3();
 let width=W,height=H,featured=null,greeter=null,outfitFit=()=>({}),outfitKey=null;
 const transit=document.createElement('canvas');transit.className='picker-transit-layer';
 transit.setAttribute('aria-hidden','true');transit.hidden=true;stage.append(transit);
 const transitCtx=transit.getContext('2d');
 const noteCanvas=document.createElement('canvas');noteCanvas.className='picker-transit-layer';
 noteCanvas.setAttribute('aria-hidden','true');noteCanvas.hidden=true;stage.append(noteCanvas);
 const noteCtx=noteCanvas.getContext('2d'),notePoint=new T.Vector3();
 function paintNote(age){
  if(!noteCtx||chosen||reduce.matches||age<NOTE_FALL||age>=NOTE_LAND+.19){noteCanvas.hidden=true;return;}
  const cedar=cards.find(c=>c.profile.id==='blond'),london=cards.find(c=>c.profile.id==='youngLondon');
  const a=cedar&&location(cedar),b=london&&location(london);
  if(!a||!b||b.y<=a.y){noteCanvas.hidden=true;return;}
  const bounds=stage.getBoundingClientRect(),from=cedar.noteOrigin??{x:a.x,y:a.y+.21*a.h};
  const to=london.noteTarget??{x:b.x,y:b.y-.08*b.h};
  const paper=looseDrawing(age,from,to),pix=Math.min(1.4,1000/bounds.width);
  const w=Math.round(bounds.width*pix),h=Math.round(bounds.height*pix);
  if(noteCanvas.width!==w||noteCanvas.height!==h){noteCanvas.width=w;noteCanvas.height=h;}
  noteCanvas.hidden=false;noteCtx.clearRect(0,0,w,h);noteCtx.save();
  noteCtx.beginPath();
  for(const frame of cards.map(location).filter(Boolean))noteCtx.rect((frame.x-frame.w/2-bounds.left)*pix,(frame.y-frame.h/2-bounds.top)*pix,frame.w*pix,frame.h*pix);
  noteCtx.clip();
  const side=Math.max(9,b.h*.108)*pix;
  noteCtx.translate((paper.x-bounds.left)*pix,(paper.y-bounds.top)*pix);
  noteCtx.rotate(paper.angle);noteCtx.scale(paper.fold,1);noteCtx.globalAlpha=paper.alpha;
  noteCtx.fillStyle='#fff0d2';noteCtx.strokeStyle='#d3b696';noteCtx.lineWidth=Math.max(.8,pix*.8);
  noteCtx.beginPath();noteCtx.moveTo(-side*.50,-side*.45);noteCtx.lineTo(side*.48,-side*.41);
  noteCtx.lineTo(side*.48,side*.38);noteCtx.lineTo(-side*.48,side*.46);noteCtx.closePath();noteCtx.fill();noteCtx.stroke();
  noteCtx.strokeStyle='#67a15e';noteCtx.beginPath();
  for(let i=0;i<9;i++){
   const x=(i*.077-.31)*side,y=(.11*Math.sin(i*1.5)-.04)*side;
   if(i)noteCtx.lineTo(x,y);else noteCtx.moveTo(x,y);
  }
  noteCtx.stroke();noteCtx.restore();
 }

 let crossing=new Map(),priorCrossing=new Set();
 const outfitDirty=new Set();
 const portrait=document.createElement('canvas');
 portrait.className='picker-confirmation-portrait';portrait.setAttribute('aria-hidden','true');
 portrait.hidden=true;stage.append(portrait);
 const portraitCtx=portrait.getContext('2d');
 let looseMagazine=null;
 const materialState=new Map();
 const visible=o=>{for(let a=o;a;a=a.parent)if(!a.visible)return false;return true;};
 function polish(root,wet){
  if(wet<.002)return;
  root.traverse(o=>{
   if(!o.isMesh||!visible(o))return;
   for(const m of (Array.isArray(o.material)?o.material:[o.material])){
    if(!m?.color||!Number.isFinite(m.roughness)||materialState.has(m))continue;
    const dry={color:m.color.clone(),roughness:m.roughness,coat:m.clearcoat,coatRough:m.clearcoatRoughness};
    materialState.set(m,dry);
    m.color.multiplyScalar(1-.28*wet);
    m.roughness=Math.max(.21,m.roughness-(m.roughness>.28?.35:.03)*wet);
    if(Number.isFinite(m.clearcoat)){
     m.clearcoat=Math.min(1,m.clearcoat+.48*wet);
     m.clearcoatRoughness=Math.max(.15,m.clearcoatRoughness-.39*wet);
    }
   }
  });
 }
 function restorePolish(){
  for(const [m,d] of materialState){
   m.color.copy(d.color);m.roughness=d.roughness;
   if(d.coat!=null){m.clearcoat=d.coat;m.clearcoatRoughness=d.coatRough;}
  }
  materialState.clear();
 }
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 let renderer, scene,camera,sun,soft,cheerLight,portraitRim,frame=0,started=0,slot=0,chosen=null,cards=[];
 const set=(k,value)=>stage.style.setProperty('--'+k,value);
 let rain={age:-1,wet:0};const stormColor=new T.Color(0xc4d9f4);
 function paintSky(t){
  rain=pickerRain(t,reduce.matches,!!chosen);
  set('picker-flash',rain.flash??0);set('picker-wet',rain.wet);set('picker-drizzle',rain.rain);set('picker-sunbreak',rain.sun);
  stage.classList.toggle('picker-raining',rain.rain>.002);
  stage.classList.toggle('picker-damp',rain.wet>.005);
  const {colors,sun,moon,dragon,stars}=pickerSky(t,reduce.matches);
  if(rain.age>=0){
   sun.x=sun.x+(74-sun.x)*rain.sun;sun.y=sun.y+(23-sun.y)*rain.sun;
   sun.opacity=sun.opacity*(1-rain.rain)+rain.sun*(1-sun.opacity);
   moon.opacity*=1-Math.max(rain.rain,rain.sun);dragon.opacity*=1-rain.rain;
   const sunny=['#80b4db','#ffe4a6','#889b9b','#b0b690'];
   for(let i=0;i<4;i++)colors[i]=new T.Color().setStyle(colors[i]).lerp(new T.Color(sunny[i]),rain.sun).getStyle();
  }
  ['sky-top','sky-low','ridge','meadow'].forEach((k,i)=>set(k,colors[i]));
  for(const [name,a] of [['sun',sun],['moon',moon],['dragon',dragon]]){
   set(name+'-x',a.x+'%');set(name+'-y',a.y+'%');set(name+'-show',a.opacity);
  }
  set('star-show',stars*(1-Math.max(rain.rain,rain.sun)));
 }
 function prepare(){
  if(renderer)return;
  try{
   renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
   renderer.setClearColor(0x000000,0);renderer.setSize(W,H,false);
  }catch{renderer=new SoftRenderer({transparent:true});renderer.setSize(W,H);}
  soft=renderer instanceof SoftRenderer;
  scene=new T.Scene();scene.userData.pickerStudio=true;camera=new T.PerspectiveCamera(35,W/H,.1,20);
  camera.position.set(.08,1.22,4.0);camera.lookAt(0,1.06,0);
  sun=new T.DirectionalLight(0xffead2,2.35);sun.position.set(-2.4,4.1,3.0);
  cheerLight=new T.DirectionalLight(0x9ae7ff,0);cheerLight.position.set(1.7,2.6,2.2);
  portraitRim=new T.DirectionalLight(0xffd7a5,.59);portraitRim.name="Bailey honey hair rim";
  portraitRim.position.set(1.0,2.85,-2.5);portraitRim.target.position.set(0,1.64,0);portraitRim.visible=false;
  scene.add(portraitRim,portraitRim.target,cheerLight,sun,new T.HemisphereLight(0xfff5e4,0xad8b75,2.0));
  renderer.domElement.addEventListener('webglcontextlost',e=>{
   e.preventDefault();if(soft)return;
   renderer=new SoftRenderer({transparent:true});renderer.setSize(width,height);soft=true;
  });
 }
 function resolution(card){
  const ratio=card.canvas.clientWidth/Math.max(1,card.canvas.clientHeight)||W/H;
  const h=chosen?410:featured?366:stage.closest('.camper-lineup')&&window.innerWidth<=1050?Math.min(282,Math.max(188,card.canvas.clientHeight||188)):H,w=Math.round(h*ratio);
  if(width!==w||height!==h){width=w;height=h;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  if(card.canvas.width!==w||card.canvas.height!==h){card.canvas.width=w;card.canvas.height=h;}
 }
 function ensureRig(card){
  if(card.hero)return card.hero;
  card.hero=rigs.get(card.profile.id);
  if(!card.hero){card.hero=(quietBailey&&card.profile.id==='waves'?makeQuietBailey:makeHero)({detail:'soft',bag:false});card.hero.setCamper(card.profile,card.profile.cut);
   if(lineupReview&&card.profile.id==='blond'){
    // This is a cast review in the picker, not an alteration to the world rig.
    const root=card.hero.root,head=root.getObjectByName('Vinyl toy head');
    root.scale.multiplyScalar(.90);head.scale.multiplyScalar(.952);head.scale.x*=.943;
   }
   card.hero.applyShopFit(outfitFit(card.profile.id));rigs.set(card.profile.id,card.hero);}
  card.hero.resetPose();
  const face=card.hero.root.getObjectByName('Warm skin');
  if(card.profile.id==='pony'&&face)face.userData.claySurface=true;
  return card.hero;
 }
 const location=(card)=>{const b=card?.canvas.getBoundingClientRect();return b?.height?{x:b.left+b.width/2,y:b.top+b.height/2,w:b.width,h:b.height}:null;};
 const ramp=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
 function blockActors(frameCard,ms,t,intro){
  const home=location(frameCard);
  if(!home||ms>=0||reduce.matches)return [{card:frameCard,walk:null}];
  const a=intro?-1:rain.age,poss=c=>cards.find(p=>p.profile.id===c),scale=2*4*Math.tan(37*Math.PI/360)/home.h;
  const exitBase=camper=>camper==='waves'?'waves':camper==='coils'?'coils':'braids';
  function anchor(name,camper){
   if(name==='cedarLower'||name==='cedarExit'){
    const b=location(poss('coils'))??home;
    return {...b,x:b.x+b.w*.5+(name==='cedarLower'?-.21:.78)/scale};
   }
   if(name==='introEast'||name==='introWest')return {...home,x:home.x+(name==='introEast'?1:-1)*(home.w*.5+.72/scale)};
   if(name==='zoeWest'){const b=anchor('pony',camper);return {...b,x:b.x-b.w*.5-.75/scale};}
   if(name==='east'||name==='west'){
    const b=anchor(exitBase(camper),camper);
    return {...b,x:b.x+(name==='east'?1:-1)*(b.w*.5+.75/scale)};
   }
   const b=location(poss(name));if(b)return b;
   // The compact picker still runs the same scene clock with one visible frame.
   const order=['pony','blond','waves','coils','youngLondon','braids'],i=order.indexOf(name),j=order.indexOf(frameCard.profile.id);
   return {...home,x:home.x+((i%3)-(j%3))*home.w,y:home.y+(Math.floor(i/3)-Math.floor(j/3))*home.h};
  }
  const actors=[];
  for(const p of cards){
   const id=p.profile.id;
   if(id==='pony'&&p===frameCard&&!intro&&a>=35.61&&a<39.38){
    const H=home.x*scale,off=home.w*scale*.5+.55,leaving=a<37.42;
    if(a>=37.42&&a<37.80)continue;
    const step=handoffSteps({time:a,start:leaving?35.61:37.80,end:leaving?37.01:39.38,
     from:H-(leaving?0:off),to:H-(leaving?off:0),steps:6,heading:leaving?-1.35:1.35});
    actors.push({card:p,walk:{...step,x:step.x-H,y:0,lockX:step.x,run:0,
     distance:Math.abs(step.x-H),stagedFeet:step.feet}});
    continue;
   }
   if(id==='braids'&&!intro&&a>=39.92&&a<40.72){
    if(p!==frameCard)continue;
    const H=home.x*scale,step=handoffSteps({time:a,start:39.92,end:40.72,from:H+.421,to:H,
     depthFrom:-.105,depthTo:0,steps:2,heading:-.59});
    actors.push({card:p,walk:{...step,x:step.x-H,y:0,lockX:step.x,run:0,
     distance:H+.421-step.x,stagedFeet:step.feet}});
    continue;
   }
   // Walk the pair to the handoff on the same clock and spacing; London's
   // next stride keeps going after Suki lets go.
   const r=a<0?(intro?entryRoute(id,t,p.index):portraitLayout()&&id==='waves'?{from:id,to:id,f:0,drive:0,distance:0}:dryPickerRoute(id,t)):routeAt(id==='braids'&&a>=38.5&&a<39.92?'youngLondon':id,a);
   if(a<0&&p!==frameCard)continue;
   if(!intro&&id==='coils'&&p===frameCard&&(a<0||a>=39.95)){
    const edge=home.w*scale*.5,H=home.x*scale,elapsed=a<0?t-2.7:a-39.95;
    const place=Math.max(0,edge-.553),stand=ramp((elapsed-1.04)/.38);
    // Two planted steps toward the right rail, then lean into his forearm.
    // The left hand stays free to check the watch.
    const step=handoffSteps({time:Math.max(0,elapsed),start:0,end:1.13,from:H,to:H+place,steps:2,heading:.65});
    const x=step.x-H;
    actors.push({card:p,walk:{...step,x,y:0,yaw:step.yaw*(1-stand)-.045*stand,lockX:step.x,run:0,
     stagedFeet:elapsed>=0&&elapsed<1.13?step.feet:stand?[{x:step.x-.169,z:.080,y:0,pitch:0},{x:step.x+.102,z:-.047,y:0,pitch:0}]:null,
     dividerLean:stand,dividerHand:edge-x-.072}});
    continue;
   }
   if(r.away||r.from==='cedarExit'&&r.to==='cedarExit')continue;
   if([r.from,r.to].includes('cedarExit')&&frameCard.profile.id!=='coils')continue;
   if(r.from==='zoeWest'&&frameCard.profile.id!=='pony')continue;
   if(r.kind==='climb'&&frameCard.profile.id!==r.from&&frameCard.profile.id!==r.to&&!(r.to==='cedarLower'&&frameCard.profile.id==='coils'))continue;
   if([r.from,r.to].some(q=>q==='west'||q==='east')&&frameCard.profile.id!==exitBase(id))continue;
   const from=anchor(r.from,id),to=anchor(r.to,id);
   if(id==='waves'&&p===frameCard&&a>=41.23){
    const step=baileyChairStep(a);
    actors.push({card:p,walk:{x:0,y:0,run:0,lockX:home.x*scale,...step}});
    continue;
   }
   let x=(from.x+(to.x-from.x)*r.f-home.x)*scale;
   const vertical=r.f;
   const y=-(from.y+(to.y-from.y)*vertical-home.y)*scale;
   const half=home.w*scale*.5;
   if(r.kind!=='climb'&&(Math.abs(x)>half+.66||Math.abs(y)>home.h*scale*.97))continue;
   const dx=(to.x-from.x)*scale,dy=(to.y-from.y)*scale;
   const active=r.from!==r.to,climb=r.kind==='climb';
   if(id==='blond'&&climb){
    const fX=(from.x-home.x)*scale,fY=(home.y-from.y)*scale;
    const sideBySide=Math.abs(dy)<.45;
    const divider=sideBySide?dx*.5:from.w*scale*.5+(r.to==="cedarLower"?-.13:.014);
    const cedar=cedarPoleStage(r.q,dx,-dy,divider,r.carryOut),xx=fX+cedar.x,yy=fY+cedar.y;
    // Keep a valid stage pose through the landing. The transit canvas uses
    // this source card's coordinates even once Cedar is more than a row away.
    actors.push({card:p,walk:{x:xx,y:yy,z:cedar.z,yaw:cedar.yaw,lockX:xx+home.x*scale,drive:cedar.drive,run:.16+.77*ramp((r.q-.60)/.11),
     distance:r.distance*1.83+cedar.distance,poleGrip:cedar.grip,poleLegGrip:cedar.legGrip,
     poleTarget:{x:fX+cedar.poleX,z:cedar.poleZ},
     poleSplashX:fX+cedarPoleStage(CEDAR_POLE_CONTACT,dx,-dy,divider,r.carryOut).x}});
    continue;
   }
   const handoff=id==='braids'||id==='youngLondon';
   if(handoff&&a>=15.05&&a<19.15){
    const suki=anchor('braids',id),london=anchor('youngLondon',id),exit=anchor('east',id);
    const S=suki.x*scale,L=london.x*scale,E=exit.x*scale,H=home.x*scale;
    const ownSuki=id==='braids',dx=S-L;
    const beside=ownSuki?.421:-.421,depth=ownSuki?-.072:.072;
    const leaving=a>=17.22,grasp=ramp((a-16.54)/.52);
    let step;
    if(leaving)step=handoffSteps({time:a,start:17.22,end:19.15,from:S+beside,to:E+beside,
      depthFrom:depth,depthTo:depth,steps:6,turnOut:false});
    else if(ownSuki)step=handoffSteps({time:a,start:16.02,end:16.70,from:S,to:S+beside,
      depthFrom:0,depthTo:depth,steps:2,heading:.33});
    else step=handoffSteps({time:a,start:15.05,end:16.71,from:L,to:S+beside,
      depthFrom:0,depthTo:depth,steps:6,heading:Math.sign(dx||1)*1.30});
    const offsetY=leaving?0:ownSuki?0:(suki.y-london.y)*(1-step.progress)*scale;
    const level=(home.y-suki.y)*scale+offsetY;
    const x=step.x-H;
    if(Math.abs(x)>half+.72||Math.abs(level)>home.h*scale*.98)continue;
    actors.push({card:p,walk:{...step,x,y:level,lockX:step.x,run:0,drive:step.drive,
      distance:Math.abs(step.x-(ownSuki?S:L)),stagedFeet:step.feet,
      hand:grasp?{x:x-beside+(ownSuki?-.022:.022),y:level+1.00,z:.155}:null}});
    continue;
   }
   const pair=handoff?(ramp((a-16.18)/.53)*(1-ramp((a-19.2)/.21))+ramp((a-38.49)/.06)*(1-ramp((a-39.92)/.76))):0;
   // Block London to the spot beside Suki rather than walking past her
   // and cancelling forward travel with a separate, late lateral slide.
   const approach=id==='youngLondon'&&r.from==='youngLondon'&&r.to==='braids'&&a<20;
   const offset=approach?-.421*r.f:(id==='braids'?.421:-.421)*pair;
   const cedarReturning=id==='blond'&&a>=37.6&&a<40.57;
   const pace=active?r.drive:0;
   const curve=baileyWalkCurve(r.kind,r.f,dx);
   const yaw=active?(curve?.yaw??(climb?.45:Math.sign(dx||1)*(1.43-(handoff?.13:0))))*
    (r.kind==='intro'?1-r.settle:(r.carryIn?1:ramp(r.q/.16))*(r.carryOut?1:1-ramp((r.q-.82)/.18))):0;
   // Cedar walks behind Zoe and London holds beside Suki, never through her.
   const depth=curve?.depth??(id==='blond'?-.85*ramp((a-37.56)/.43)*(1-ramp((a-39.92)/.64)):
    id==='braids'?-.105*pair:id==='youngLondon'?.105*pair:0);
   // Per-tile perspective must project a rear actor to the same global X.
   // Without this, depth pulls both copies toward their own tile centers.
   if(cedarReturning)x*=((4-depth)/4);
   const cedarDash=id==='blond'&&r.kind==='cedarDash';
   const extra=climb?.20*Math.sin(Math.PI*r.f):0;
   const lockX=x+home.x*scale+offset;
   let traveled=r.distance*1.83;
   if(id==='blond'&&r.kind==='behindTiles'){
    traveled=(r.distance-1)*1.83+Math.abs(anchor('pony',id).x-anchor('zoeWest',id).x)*scale;
   }else if(id==='blond'&&r.from==='braids'&&r.to==='east'){
    traveled=Math.abs(anchor('braids',id).x-anchor('blond',id).x)*scale;
   }
   actors.push({card:p,walk:{x:x+offset,y:y+extra,z:depth,yaw,lockX,drive:active?pace*(climb?.47:1):0,
    run:active?(cedarDash?.93:r.pace>.86?.91:r.pace>.67?.65:.16):0,distance:traveled+(curve?.length??Math.hypot(dx+(approach?-.421:0),dy)*r.f),
    hand:pair?{x:x+(id==='braids'?-.022:.022),y:y+1.00,z:.155}:null}});
  }
  return actors;
 }
 function crossingAt(t){
  const out=new Map(),rect=stage.getBoundingClientRect?.();
  if(chosen||featured||reduce.matches||rain.age<0||!transitCtx||!rect?.width||!rect.height)return out;
  for(const actor of cards){
   const r=routeAt(actor.profile.id,rain.age);
   if(r.from===r.to)continue;
   const from=cards.find(c=>c.profile.id===r.from),to=cards.find(c=>c.profile.id===(r.to==='cedarLower'?'coils':r.to)),a=location(from),b=location(to);
   if(!a||!b||(r.kind!=='climb'&&Math.abs(a.y-b.y)>a.h*.15))continue;
   if(r.kind==='behindTiles'){
    // Update both cards in the same frame. Their own clip edges occlude the
    // walker at the divider and Zoe's mesh stays in front of him in her tile.
    out.set(actor.profile.id,{actor,from,to,behind:true,rect});
    continue;
   }
   const candidate=blockActors(from,-1,t,false).find(o=>o.card===actor);
   if(!candidate?.walk)continue;
   const walk=candidate.walk,scale=8*Math.tan(37*Math.PI/360)/a.h;
   const x=a.x+walk.x/scale;
   if(r.kind==='climb'){
    if(r.q<.17||r.q>.92)continue;
   }else if(Math.abs(x-(a.x+b.x)*.5)>.65/scale)continue;
   const movingTop=r.kind==='climb'?walk.y/scale:0;
   out.set(actor.profile.id,{actor,from,to,walk,x,top:a.y-a.h*.5-movingTop,w:a.w,h:a.h,rect});
  }
  return out;
 }
 function drawCrossings(now,t){
  const front=[...crossing.values()].filter(c=>!c.behind);
  const {rect}=front[0]??{};
  if(!rect){transit.hidden=true;return;}
  prepare();
  const pix=Math.min(1.20,950/rect.width),W=Math.round(rect.width*pix),H=Math.round(rect.height*pix);
  if(transit.width!==W||transit.height!==H){transit.width=W;transit.height=H;}
  transit.hidden=false;transitCtx.clearRect(0,0,W,H);
  // The transit layer holds one moving body, but it is only visible in
  // the actual portrait windows. Rails and nameplates occlude everyone.
  transitCtx.save();transitCtx.beginPath();
  for(const card of cards){
   const tile=card.canvas.getBoundingClientRect();
   if(!tile.width||!tile.height)continue;
   transitCtx.rect((tile.left-rect.left)*pix,(tile.top-rect.top)*pix,tile.width*pix,tile.height*pix);
  }
  transitCtx.clip();
  for(const {actor,from,walk,x,top,w,h} of front){
   const rig=ensureRig(actor),root=rig.root;
   const levelWalk={...walk,x:0,y:0,poleTarget:walk.poleTarget?{...walk.poleTarget,x:walk.poleTarget.x-walk.x}:null,hand:walk.hand?{...walk.hand,x:walk.hand.x-walk.x}:null};
   const dt=actor.poseAt===now?0:Math.min(.12,(now-(actor.poseAt??now))/1000);
   rig.posePicker(t,dt,-1,false,actor.index%2?-1:1,rain.age,{walk:levelWalk,excludeMagazine:true});
   actor.poseAt=now;
   resolution(from);
   camera.position.y=1.22;
   camera.lookAt(0,1.182,0);
   camera.fov=37;camera.updateProjectionMatrix();camera.updateMatrixWorld();
   polish(root,rain.wet*.93);
   try{
    portraitRim.visible=actor.profile.id==='waves';
    scene.add(root);
    const age=rain.age-CEDAR_POLE_LANDS;
    const splash=walk.poleSplashX!=null&&age>=0&&age<.72?
     waterAt('cedarPole',{x:walk.poleSplashX-walk.x,z:-.045},age):null;
    if(splash)scene.add(splash);
    try{renderer.render(scene,camera,undefined,{immediate:true});}
    finally{if(splash)scene.remove(splash);}
    transitCtx.drawImage(renderer.domElement,(x-rect.left-w*.5)*pix,(top-rect.top)*pix,w*pix,h*pix);
   }finally{scene.remove(root);restorePolish();}
  }
  transitCtx.restore();
 }
 const splashMaterial=new T.MeshPhysicalMaterial({color:0xb9dff2,roughness:.16,clearcoat:.85,transparent:true,opacity:.92,depthWrite:false});
 const foamMaterial=new T.MeshBasicMaterial({color:0xe2f5fe,transparent:true,opacity:.80,depthWrite:false});
 const splashSphere=new T.SphereGeometry(.018,6,5);
 const splashRing=new T.RingGeometry(.85,1,27).rotateX(-Math.PI/2);
 const splashes=new Map();
 function waterAt(id,position,age){
  let burst=splashes.get(id);
  if(!burst){
   burst=new T.Group();burst.name='Ballistic puddle splash';
   for(let i=0;i<25;i++)burst.add(new T.Mesh(splashSphere,i%5===0?foamMaterial:splashMaterial));
   for(let i=0;i<2;i++){
    const o=new T.Mesh(splashRing,new T.MeshBasicMaterial({color:0xcdeafa,transparent:true,depthWrite:false}));o.name='Puddle landing ripple';burst.add(o);
   }
   splashes.set(id,burst);
  }
  const strength=id==='blond'?1.12:id==='cedarPole'?.95:.64;
  burst.position.set(position.x,id==='cedarPole'?(position.y??0):0,position.z+.14);
  for(let i=0;i<25;i++){
   const o=burst.children[i],angle=i*2.39996,velocity=(1.02+.069*(i%11))*strength;
   const radius=.068+(.93+(i%8)*.14)*age*strength;
   const y=.029+velocity*age-4.85*age*age;
   o.visible=y>.017&&age<.43;
   o.position.set(Math.cos(angle)*radius,y,Math.sin(angle)*radius*.76);
   o.scale.set(.67+i%4*.19,1.0+i%5*.38,.73+i%3*.20);
   o.rotation.z=Math.cos(angle)*(-.55-age);
  }
  for(let i=0;i<2;i++){
   const o=burst.children[25+i],q=Math.max(0,Math.min(1,(age-i*.063)/.66));
   o.visible=age>=i*.063&&q<1;o.material.opacity=.61*(1-q)**1.6;
   o.position.y=.008+i*.002;o.scale.set(.11+.66*q,1,.085+.48*q);
  }
  return burst;
 }
 let frog,chair,butterfly,magazineStand;
 function pickupStand(){
  if(magazineStand)return magazineStand;
  magazineStand=new T.Group();magazineStand.name='Bailey’s magazine side table';
  const a=new T.MeshStandardMaterial({color:0x9c654a,roughness:.86}),b=new T.MeshStandardMaterial({color:0x6c4a3d,roughness:.9});
  const box=(w,h,d,x,y,z,m)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);magazineStand.add(q);};
  const {x,y,z}=MAGAZINE_MARK;
  box(.43,.083,.34,x,y-.051,z,b);box(.43,.022,.34,x,y-.005,z,a);
  for(const u of [-.14,.14])for(const v of [-.106,.106])box(.049,y-.083,.049,x+u,(y-.083)/2,z+v,b);
  return magazineStand;
 }
 const butterflyRay=new T.Vector3(),butterflyDirection=new T.Vector3();
 function butterflyTiles(t){
  if(chosen||reduce.matches||rain.age>=0||!butterflyAt(t))return null;
  const zoe=cards.find(c=>c.profile.id==='pony'),cedar=cards.find(c=>c.profile.id==='blond');
  const a=location(zoe),b=location(cedar);
  return butterflyFramesShareRow(a,b)?{zoe,cedar,a,b}:null;
 }
 function projectButterfly(cue){
  // Keep the depth of the normal model while projecting its body to the same
  // viewport point in both independently rendered portraits.
  butterflyDirection.set(cue.screenX,cue.screenY,.2).unproject(camera).sub(camera.position);
  const depth=(cue.z-camera.position.z)/butterflyDirection.z;
  butterflyRay.copy(camera.position).addScaledVector(butterflyDirection,depth);
  return {...cue,x:butterflyRay.x,y:butterflyRay.y,z:butterflyRay.z};
 }
 function frogAt(spec,x,z){
  if(!frog){
   frog=new T.Group();frog.name='Cedar label-hopping frog';
   const mesh=(color,xx,y,zz,sx,sy,sz)=>{
    const o=new T.Mesh(new T.SphereGeometry(1,10,8),new T.MeshPhysicalMaterial({color,roughness:.34,clearcoat:.55}));
    o.position.set(xx,y,zz);o.scale.set(sx,sy,sz);frog.add(o);return o;
   };
   mesh(0x749c54,0,.081,0,.102,.064,.129);
   mesh(0xa3ba72,0,.057,.064,.080,.040,.085);
   mesh(0x82a957,0,.108,.097,.085,.056,.072);
   for(const d of [-1,1]){
    mesh(0x5e8845,d*.079,.049,-.041,.055,.040,.070);
    mesh(0x5d8a42,d*.083,.027,.086,.047,.019,.052);
    mesh(0xb6cd80,d*.050,.148,.111,.036,.037,.035);
    mesh(0x253123,d*.053,.151,.139,.016,.020,.011);
    mesh(0xfff0d4,d*.048,.160,.146,.006,.006,.004);
   }
  }
  frog.position.set(x+spec.x,spec.y,z+spec.z);frog.rotation.set(-.25*spec.hop,spec.turn,0);
  frog.scale.setScalar(1.19+spec.hop*.34);
  return frog;
 }
 function draw(card,now,ms=-1){
  if(!card.ctx)return;
  const output=ms>=0?portrait:card.canvas,ctx=ms>=0?portraitCtx:card.ctx;
  if(!ctx)return;
  prepare();resolution({...card,canvas:output});
  const t=holdBeat&&!chosen?beatStart:Math.max(0,(now-started)/1000);
  const rect=card.canvas.getBoundingClientRect();
  const onscreen=rect.width>0&&rect.height>0&&rect.left+rect.width>0&&rect.top+rect.height>0&&rect.left<window.innerWidth&&rect.top<(window.innerHeight??Infinity);
  if(ms<0){
   card.introTime=advancePickerEntrance(card.introTime,card.introTick,now,onscreen);
   card.introTick=onscreen?now:null;
  }
  const intro=ms<0&&!reduce.matches&&!entryRoute(card.profile.id,card.introTime,card.index).arrived;
  const actors=blockActors(card,ms,intro?card.introTime:t,intro),objects=[];
  if(ms<0&&rain.age<0&&t<9.43&&portraitLayout()&&card.profile.id==='waves'&&!reduce.matches)objects.push(pickupStand());
  const action=ms>=0&&!reduce.matches?Math.min(1,ms/200,Math.max(0,PICKER_CHEER_MS-ms)/170):0;
  let owner=null;
  for(const {card:p,walk} of actors){
   if(ms<0&&crossing.has(p.profile.id)&&!crossing.get(p.profile.id).behind)continue;
   const h=ensureRig(p),hroot=h.root;
   const dt=p.poseAt&&p.poseAt!==now?Math.min(.12,(now-p.poseAt)/1000):0;
   const zoeShot=useZoeShot()&&p===card&&p.profile.id==='pony'&&ms<0&&!intro&&rain.age<0&&!reduce.matches?zoePickerShot(t):null;
   h.posePicker(intro?card.introTime:t,dt,ms,reduce.matches,p.index%2?-1:1,intro?-1:rain.age,{walk,zoeShot,baileyChairIdle:quietBailey,portraitBlocking:portraitLayout()&&!intro,excludeMagazine:p!==card,attention:p===card&&!intro&&ms<0?readCardAttention(card.attention,now):null});
   p.poseAt=now;
   const angle=p===card?updatePreviewTurn(p.turn,dt||1/60,reduce.matches):0;
   if(p.turn.active&&ms<0&&p===card&&!walk?.drive){
    p.orbitMix+=(1-p.orbitMix)*-Math.expm1(-Math.min(.10,dt||1/60)/.06);
    hroot.rotation.y*=1-p.orbitMix;
   }
   hroot.rotation.y+=angle;
   if(p===card){
    owner=hroot;
   }
   if(looseMagazine&&p.profile.id==='waves'&&rain.age>=MAGAZINE_DOWN){const paper=hroot.getObjectByName('Bailey Trail Mix magazine');if(paper)paper.visible=Boolean(hroot.userData.seatedMagazine);}
   const soaked=ms>=0?(chosen?.wet??0):rain.wet*(p.profile.id==='pony'?.54:.95);
   polish(hroot,soaked);
   if(p.profile.id!=='pony')objects.push(hroot);
   const splashAge=hroot.userData.pickerSplashAge;
   if(rain.rain>.06&&splashAge>=0&&splashAge<.72)objects.push(waterAt(p.profile.id,hroot.position,splashAge));
   const poleAge=rain.age-CEDAR_POLE_LANDS;
   if(walk?.poleSplashX!=null&&rain.rain>.06&&poleAge>=0&&poleAge<.72){
    objects.push(waterAt('cedarPole',{x:walk.poleSplashX,y:walk.y,z:-.045},poleAge));
   }
   if(ms<0&&p===card){
    if(hroot.userData.pickerFrog)objects.push(frogAt(hroot.userData.pickerFrog,hroot.position.x,hroot.position.z));
    if(p.profile.id==='waves'&&!reduce.matches){
     const cue=baileyChairStage(rain.age,walk);
     if(cue){chair??=(canvasChair?makePickerCanvasChair:makePickerChair)(T);chair.position.set(cue.x,0,cue.z);chair.scale.y=BAILEY_CHAIR_HEIGHT/.38;chair.rotation.y=cue.yaw;objects.push(chair);}
    }
   }
  }
  if(ms<0&&rain.age>=MAGAZINE_DOWN&&card.profile.id==='waves'&&!looseMagazine){
   const hero=ensureRig(card);
   // If the tab skipped the actual drop, restore the abandoned prop from
   // its authored landing beat without moving the visible performer.
   if(!hero.root.getObjectByName('Bailey Trail Mix magazine')){
    hero.posePicker(t,0,-1,false,1,MAGAZINE_DOWN-.02,{walk:null});
   }
   const source=hero.root.getObjectByName('Bailey Trail Mix magazine');
   if(source){
    looseMagazine=source.clone(true);looseMagazine.name='Bailey magazine on the ground';looseMagazine.visible=true;
    looseMagazine.position.set(.26,.040,.302);looseMagazine.rotation.set(-Math.PI/2,0,-.13,'ZYX');
    source.visible=false;
   }
  }
  if(ms<0&&rain.age>=MAGAZINE_DOWN&&(quietBailey||rain.age<42.53)&&card.profile.id==='waves'&&looseMagazine){polish(looseMagazine,rain.wet);objects.push(looseMagazine);}
  card.last=now;outfitDirty.delete(card);
  const reading=card.profile.id==='waves'?(owner?.userData.pickerKneel??0):0;
  camera.position.y=1.22-.32*reading;
  const floorLook=.26*reading+(owner?.userData.pickerLounge??0)*.26+(owner?.userData.pickerFinalRest??0)*.12+(owner?.userData.pickerChairRest??0)*.13;
  camera.lookAt(0,1.182-floorLook+(ms>=0?.065:0)+(card.profile.id==='pony'?.075:0),0);
  // The world scale stays the same across every tile, before and after the rain.
  const fov=ms>=0?37-3*action:37-2.1*(owner?.userData.pickerChairRest??0);
  if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
  camera.updateMatrixWorld();
  if(ms<0&&owner&&rain.age>=40&&['blond','youngLondon'].includes(card.profile.id)){
   const isCedar=card.profile.id==='blond',mesh=owner.getObjectByName(isCedar?'Cedar sketch pad':'Vinyl toy head');
   if(mesh&&(!isCedar||rain.age<=NOTE_FALL+.32)){
    notePoint.set(0,isCedar?0:.335,isCedar?.03:0);
    mesh.localToWorld(notePoint).project(camera);
    const dest={x:rect.left+(notePoint.x+1)*rect.width/2,y:rect.top+(1-notePoint.y)*rect.height/2};
    if(isCedar)card.noteOrigin=dest;else if(rain.age<=NOTE_LAND+.10||!card.noteTarget)card.noteTarget=dest;
   }
  }
  if(ms<0&&!intro&&rain.age<0&&!reduce.matches){
   if(useZoeShot()&&card.profile.id==='pony'){
    const cue=zoeShotFlutter(t);
    if(cue){butterfly??=makePickerButterfly(T);objects.push(butterfly.place(cue));}
   }
   const tiles=butterflyTiles(t);
   if(tiles&&(card===tiles.zoe||card===tiles.cedar)){
    const cue=butterflyInFrame(t,tiles.a,tiles.b,card===tiles.zoe?tiles.a:tiles.b);
    if(cue){butterfly??=makePickerButterfly(T);objects.push(butterfly.place(projectButterfly(cue)));}
   }else if(!tiles&&card.profile.id==='pony'){
    // A compact single portrait retains the original self-contained beat.
    const cue=butterflyAt(t);
    if(cue){butterfly??=makePickerButterfly(T);objects.push(butterfly.place(cue,owner?.position));}
   }
  }
  if(ms<0){
   const stand=card.canvas.parentElement,{x=0,z=0}=owner?.position??{};
   const lounge=owner?.userData.pickerLounge??0,bearing=owner?.rotation.y??0;
   const xx=x-Math.sin(bearing)*lounge*.43,zz=z-Math.cos(bearing)*lounge*.43;
   const kneel=card.profile.id==='blond'?owner?.userData.pickerFinalRest??0:0;
   groundPoint.set(xx,0,zz-.078*kneel).project(camera);groundEdge.set(xx+.50+.59*lounge-.14*kneel,0,zz-.078*kneel).project(camera);
   stand.style.setProperty('--ground-x',((1+groundPoint.x)*50)+'%');
   stand.style.setProperty('--ground-y',((1-groundPoint.y)*50+.8*(1-kneel))+'%');
   stand.style.setProperty('--ground-width',((owner?Math.abs(groundEdge.x-groundPoint.x):0)*100)+'%');
   stand.style.setProperty('--puddle-kick',rain.age>=0?(card.profile.id==='coils'?Math.max(0,1-Math.abs(rain.age-11.94)/.38):card.profile.id==='blond'?Math.max(0,1-(owner?.userData.pickerSplashAge??Infinity)/.42):0):0);
  }
  scene.userData.stormCloud=rain.rain;
  const cloudLight=revealLightAt(ms,reduce.matches);
  cheerLight.intensity=cloudLight*1.5+rain.wet*.93+rain.sun*.37+(rain.flash??0)*1.95;
  cheerLight.color.setHex(ms>=0?0xffce93:rain.sun>.25?0xffd9a1:0xa7dcff);
  sun.intensity=2.35-cloudLight*.28-rain.rain*1.10+rain.sun*.68;
  sun.color.setHex(0xffead2).lerp(stormColor,rain.rain*.79);
  ctx.clearRect(0,0,width,height);
  try{
   portraitRim.visible=card.profile.id==='waves';
   if(objects.length){scene.add(...objects);renderer.render(scene,camera,undefined,{immediate:true});ctx.drawImage(renderer.domElement,0,0);}
  }finally{for(const o of objects)scene.remove(o);restorePolish();}
 }
 let last=0,lastSky=-Infinity;
 function tick(now){
  const dt=now-last;
  const timer=holdBeat&&!chosen?beatStart:(now-started)/1000;
  if(now-lastSky>65){paintSky(timer);lastSky=now;}
  else rain=pickerRain(timer,reduce.matches,!!chosen);
  const t=holdBeat&&!chosen?beatStart:Math.max(0,(now-started)/1000);
  if(holdBeat||chosen)stormAudio.stop();
  else stormAudio.update(rain.age,rain.rain,!document.hidden);
  if(params.get('picker-test')==='1'){
   const state=stormAudio.active?(stormAudio.played?'thunder-played':'rain-playing'):stormAudio.state;
   if(stage.dataset.stormAudio!==state)stage.dataset.stormAudio=state;
   stage.dataset.stormSource=stormAudio.source;
   stage.dataset.birdAudio=stormAudio.birdSource;
   stage.dataset.stormRecordings=stormAudio.ready?'ready':'loading';
  }
  paintNote(rain.age);
  if(params.get('picker-test')==='1')stage.dataset.paperBeat=!noteCanvas.hidden?'falling':rain.age>=NOTE_LAND+.19&&rain.age<53.10?'london-holds':'idle';
  crossing=crossingAt(t);
  const crossCards=new Set([...crossing.values()].flatMap(({from,to})=>[from,to]));
  if(dt>21&&(crossCards.size||priorCrossing.size)&&!chosen){
   const redrawn=new Set([...priorCrossing,...crossCards]);
   for(const c of redrawn)draw(c,now);
   drawCrossings(now,t);
   if([...crossing.values()].some(c=>c.behind)){
    // A rear crossing does not consume the overlay pass: spend one slot
    // on the other actors so their entrances don't freeze on the return.
    for(let i=0;i<cards.length;i++){
     const c=cards[slot++%cards.length];
     if(!redrawn.has(c)){draw(c,now);break;}
    }
   }
   priorCrossing=crossCards;last=now;
  }else if(chosen){
   transit.hidden=true;
   if(dt>22||!chosen.card.last){draw(chosen.card,now,now-chosen.at);last=now;}
  }else if(outfitDirty.size&&dt>(soft?19:22)){
   const began=performance.now();
   for(const c of outfitDirty){draw(c,now);if(performance.now()-began>16)break;}
   last=now;
  }else if(cards.some(isTurning)){
   // Prioritize the active swipe over the off-screen and idle portraits.
   if(dt>(soft?21:0)){
    for(const c of cards)if(isTurning(c))draw(c,now);
    last=now;
   }
  }else if(greeter&&now-greeter.at<=FOCUS_WINDOW+110){
   if(dt>(soft?29:19)){draw(greeter.card,now);last=now;}
  }else if(featured){
   if(!featured.last||(!reduce.matches&&dt>(soft?42:27))){draw(featured,now);last=now;}
  }else if(cards.length&&dt>(soft?19:28)){
   if(reduce.matches){
    for(const c of cards)if(!c.last)draw(c,now);
   }else{
    const tiles=butterflyTiles(t);
    const sync=new Set();
    if(tiles&&(dt>27)){
     draw(tiles.zoe,now);draw(tiles.cedar,now);
     sync.add(tiles.zoe);sync.add(tiles.cedar);
    }
    const cedar=cards.find(c=>c.profile.id==='blond');
    const frogShot=cedar&&rain.age<0&&t>=30.88&&t<47;
    const splashing=cedar&&rain.age>=4.2&&rain.age<8.75;
    if((frogShot||splashing)&&!sync.has(cedar)&&now-cedar.last>57){
     draw(cedar,now);sync.add(cedar);
    }
    // Spend a frame on the moving hand/prop before the background poses.
    // These short beats shouldn't lose every sixth frame to still portraits.
    const magazineBeat=rain.age<0&&t>=7.78&&t<14.7||rain.age>=42.53&&(rain.age-42.53)%BAILEY_PAGE_PERIOD<2.00;
    const dashBeat=rain.age>=23.90&&rain.age<25.01;
    const swatBeat=rain.age<0&&t>=20.07&&t<22.46,flinchBeat=rain.age>=1.65&&rain.age<2.89;
    const lead=magazineBeat?'waves':dashBeat?(portraitLayout()?'coils':'braids'):swatBeat?'pony':flinchBeat?'blond':null;
    const actor=lead?cards.find(c=>c.profile.id===lead):null;
    if(actor&&!sync.has(actor)&&now-actor.last>46){draw(actor,now);sync.add(actor);}
    const react=cards.find(c=>now-c.attention.at<(c.attention.active?1900:880)&&now-c.last>66);
   if(react&&!sync.has(react)){draw(react,now);sync.add(react);}
   const batch=sync.size?1:soft?2:3;
    const began=performance.now();
    for(let n=0;n<batch;n++){
     if(n&&performance.now()-began>16)break;
     for(let i=0;i<cards.length;i++){
      const card=cards[slot++%cards.length];
      if(!sync.has(card)){draw(card,now);break;}
     }
    }
   }
   last=now;
  }
  if(greeter&&now-greeter.at>FOCUS_WINDOW+110)greeter=null;
  frame=requestAnimationFrame(tick);
 }
 return {
  setOutfit(fit={},key=fit){
   if(key===outfitKey)return;
   outfitKey=key;outfitFit=typeof fit==='function'?fit:()=>fit;
   for(const [id,rig] of rigs)rig.applyShopFit(outfitFit(id));
   // Do not rewind the picker clock, camera or character selection.
   for(const c of cards)if(c.canvas.clientWidth>0)outfitDirty.add(c);
  },
  mount(entries){
   this.stop();cards=entries.map(({profile,canvas},index)=>{
    canvas.width=W;canvas.height=H;
    return {profile,canvas,ctx:canvas.getContext('2d'),index,last:0,introTime:beatStart?3:0,introTick:null,turn:makePreviewTurn(),orbitMix:0,attention:{active:false,at:0,from:0}};
   });
   if(cards.length){started=performance.now()-beatStart*1000;last=0;lastSky=-Infinity;slot=0;paintSky(beatStart);frame=requestAnimationFrame(tick);}
  },
  rotate(id,angle,drag=false){
   if(chosen||!Number.isFinite(angle))return;
   for(const card of cards.filter(c=>c.profile.id===id)){
    if(greeter?.card===card)greeter=null;
    card.turn.active=true;card.turn.drag=drag;card.turn.velocity=0;card.turn.target+=angle;
   }
  },
  release(id,velocity=0){
   const card=cards.find(c=>c.profile.id===id);
   if(card?.turn.drag)releasePreviewTurn(card.turn,velocity,reduce.matches);
  },
  front(id){
   const card=cards.find(c=>c.profile.id===id);
   if(!card||chosen)return;
   card.turn.active=true;card.turn.drag=false;card.turn.velocity=0;
   card.turn.target=card.turn.angle+shortestTurn(card.turn.angle,0);
  },
  focus(id){
   const card=cards.find(o=>o.profile.id===id)??null;
   if(card===featured)return;
   featured=card;
   if(card&&!chosen){draw(card,performance.now());}
   if(!card){for(const c of cards)c.last=0;slot=0;last=0;}
  },
  greet(id){
   const card=cards.find(c=>c.profile.id===id);if(!card||chosen||reduce.matches)return;
   const at=performance.now();
   if(greeter&&greeter.card!==card)draw(greeter.card,at);
   card.turn.velocity=0;card.turn.drag=false;card.turn.target=card.turn.angle;
   greeter={card,at};draw(card,at);
  },
  attend(id){
   if(chosen||reduce.matches)return;
   const now=performance.now();
   const redraw=[];
   for(const c of cards){
    const aim=retargetCardAttention(c.attention,c.profile.id===id,now);
    if(aim!==c.attention){c.attention=aim;redraw.push(c);}
   }
   // Re-render the tapped portrait promptly; the normal frame scheduler
   // continues all other cards and their rain/crossing cues.
   const card=redraw.find(c=>c.profile.id===id);
   if(card)draw(card,now);
  },
  cheer(id,onStart){const card=cards.find(o=>o.profile.id===id);if(!card)return;
   const at=performance.now();chosen={card,at,wet:rain.wet*(id==='pony'?.54:.95)};
   onStart?.();
   portrait.hidden=false;stage.classList.add('picker-confirming');
   paintSky((at-started)/1000);
   card.turn=makePreviewTurn();card.orbitMix=0;draw(card,at,0);
  },
  unlockSound(){stormAudio.unlock();},
  setLocalStormSound(kind,file){return stormAudio.setLocal(kind,file);},
  clearLocalStormSounds(){stormAudio.clearLocal();},
  replayStorm(){
   if(chosen||!cards.length||holdBeat)return;
   stormAudio.reset();stormAudio.unlock();
   started=performance.now()-44000;last=0;lastSky=-Infinity;slot=0;
   crossing=new Map();priorCrossing=new Set();
   for(const card of cards){card.introTime=3;card.introTick=null;card.last=0;}
   paintSky(44);
  },
  get reduced(){return reduce.matches;},
  stop(){stormAudio.reset();set('picker-flash',0);transit.hidden=noteCanvas.hidden=true;crossing=new Map();priorCrossing=new Set();if(frame)cancelAnimationFrame(frame);frame=0;cards=[];chosen=null;featured=null;greeter=null;rain={age:-1,wet:0};set('picker-wet',0);stage.classList.remove('picker-raining','picker-damp','picker-confirming');portrait.hidden=true;looseMagazine=null;}
 };
}
