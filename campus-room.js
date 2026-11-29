import {paintCampusWalls} from './campus-wall-murals.js?v=178';
import {clayBox} from './crc-clay-world.js?v=46';
import {fitOutCampus} from './campus-shop-fitout.js?v=213';
// A roomier shop behind the established A-frame exterior.
import {BUILDINGS,SCALE} from './layout.js?v=art30-path';

export function makeCampusRoom(T,scene){
 const spec=BUILDINGS.find(b=>b[0]==='campus');
 const width=11.20,depth=spec[4]*SCALE-.35,L=depth/2,H=width*1.13;
 const entry=1.17,lakeDoor=1.24,lakeDoorHeight=2.49,lane=entry/2-.11,roofSlope=Math.atan2(H,width/2);
 const shell=new T.Group();shell.name='A-frame Campus Store';scene.add(shell);shell.userData.staticWorld=true;
 scene.background=new T.Color('#b8ab93');scene.userData.flat2D='#ab8f6d';
 const mats=new Map();
 function box(name,w,h,d,x,y,z,color,rotation=0){
  if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.89}));
  // Small subdivisions keep the existing Canvas2D fallback from dropping an
  // entire floor or sloped roof panel when one vertex goes behind the camera.
  const broad=Math.max(w,h,d)>4||name==='Fir floorboard';
  const g=broad?new T.BoxGeometry(w,h,d,Math.ceil(w/1.45),Math.ceil(h/1.25),Math.ceil(d/1.40)):clayBox(T,w,h,d);
  const o=new T.Mesh(g,mats.get(color));o.name=name;o.position.set(x,y,z);o.rotation.z=rotation;if(!broad)o.userData.softClip=true;shell.add(o);return o;
 }
 const plank=['#ac865e','#b89367','#bd986e','#a78059','#b48b63'],pine='#caa780',beam='#8f694d',trim='#e5d8bd';
 const strips=23,bay=depth/6;
 for(let j=0;j<strips;j++)for(let k=0;k<6;k++){
  const o=box('Fir floorboard',width/strips-.012,.07,bay-.007,-width/2+(j+.5)*width/strips,-.035,-L+(k+.5)*bay,plank[(j+3*k)%plank.length]);
  o.userData.road=-3;
 }
 const rafter=Math.hypot(width/2,H);
 for(const sign of [-1,1]){
  const turn=-sign*roofSlope;
  for(let j=0;j<6;j++)box('Sloping pine roof lining',rafter,.13,bay-.01,sign*width/4,H/2,-L+(j+.5)*bay,j%2?'#c6a37d':pine,turn);
  for(const z of [-L+.18,-L+bay,-L+bay*2,0,L-bay*2,L-bay,L-.18]){
   const o=box('Exposed A-frame rafter',rafter,.15,.17,sign*width/4-sign*.065,H/2-.085,z,beam,turn);
   o.userData.softDepthBias=.08;
  }
 }
 paintCampusWalls(T,shell,{width,height:H,depth});
 box('Ridge beam',.16,.17,depth,0,H-.17,0,beam);
 // Stepped thin horizontal courses form the triangular gables. At the
 // back, calibrated cool panes echo the lake-facing photo windows.
 const gable=Math.floor(H/.25);
 for(let j=0;j<gable;j++){
  const y=(j+.5)*.25,W=width*(1-(y+.12)/H);
  if(W<=0)continue;
  if(y>2.48)box('Front pine gable',W,.249,.12,0,y,L-.055,pine);
  else if(W>entry)for(const s of [-1,1])box('Front pine gable', (W-entry)/2,.249,.12,s*(W+entry)/4,y,L-.055,pine);
  const pane=W*.83;
  const glow=['#8ba6a4','#a1b7b0','#adc0b4'][Math.min(2,Math.floor(y/2.4))];
  if(y<lakeDoorHeight){
   for(const s of [-1,1])box('Lake-facing glazing',(pane-lakeDoor)/2,.250,.06,s*(pane+lakeDoor)/4,y,-L+.052,glow);
   // A recessed dark glass leaf shows the photographed door, with a full
   // capsule-width threshold reserved for the linked deck transition.
   box('Lake deck glass door',lakeDoor,.25,.03,0,y,-L-.06,y<1.03?'#46616a':'#607d83');
  }else box('Lake-facing glazing',pane,.250,.06,0,y,-L+.052,glow);
  for(const s of [-1,1])box('Timber beside glazing',(W-pane)/2,.249,.12,s*(W+pane)/4,y,-L+.048,pine);
 }
 for(const x of [-1.9,-.94,0,.94,1.9]){
  const h=H*(1-Math.abs(x)/(width*.83/2))-.14;
  const foot=x===0?lakeDoorHeight:0;
  box('Tall painted window mullion',.095,h-foot,.10,x,(h+foot)/2,-L+.139,trim);
 }
 for(const y of [2.50,5.00,7.50]){
  const W=width*.83*(1-y/H);
  if(W>0)box('Glazing transom',W,.081,.098,0,y,-L+.139,trim);
 }
 for(const s of [-1,1])box('Porch exit jamb',.11,2.45,.16,s*(entry/2+.055),1.225,L-.1,trim);
 box('Porch exit lintel',entry+.22,.14,.16,0,2.49,L-.10,trim);
 box('Entry mat',1.28,.012,.65,0,.008,L-.58,'#677366').userData.road=-1;
 for(const s of [-1,1])box('Lake deck door jamb',.086,lakeDoorHeight,.092,s*(lakeDoor/2+.042),lakeDoorHeight/2,-L+.10,trim);
 box('Lake door lintel',lakeDoor+.17,.11,.10,0,lakeDoorHeight,-L+.10,trim);
 box('Lake door push rail',lakeDoor,.057,.07,0,1.024,-L+.08,trim);
 box('Lake door brass handle',.060,.105,.088,.40,1.11,-L+.12,'#bba373');
 function exitSign(text,z,yaw){
 const exit=document.createElement('canvas');exit.width=256;exit.height=60;
 const ink=exit.getContext('2d');
 ink.fillStyle='#496055';ink.fillRect(0,0,256,60);ink.fillStyle='#fff0ce';ink.font='bold 29px system-ui';ink.textAlign='center';ink.textBaseline='middle';ink.fillText(text,128,31);
 const tex=new T.CanvasTexture(exit);tex.colorSpace=T.SRGBColorSpace;
 const mark=new T.Mesh(new T.PlaneGeometry(.92,.215),new T.MeshBasicMaterial({map:tex}));mark.name=text;mark.position.set(0,2.72,z);mark.rotation.y=yaw;mark.userData.softDecal=.08;shell.add(mark);
 }
 exitSign('PORCH EXIT',L-.14,Math.PI);exitSign('LAKE DECK',-L+.15,0);
 // Keep a standing player’s camera/head under the sloping knee walls.
 const standingClearance=width/2*(1-1.86/H)-.15;
 const store=fitOutCampus(T,scene,box,{width,depth});
 return {...store,width,depth,lane,scene,clear:(x,z)=>Math.abs(x)<standingClearance&&store.clear(x,z),
  tip:'Campus Store · Browse the gear downstairs or take the stairs to the loft.'};
}
