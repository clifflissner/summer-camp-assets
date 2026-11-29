import {makeIceCubeRoom} from './room-art/ice-cube-interior.js?v=215';
import {clayBox} from './crc-clay-world.js?v=46';
import {buildClayStore} from './crc-shop-art.js?v=213';
import {makeCampusRoom} from './campus-room.js?v=213';
import {makeCharacter} from './room-art/characters.js';
import {naturalTownNpc} from './room-art/town-npc-anatomy.js';
import {makeBeckeryArt} from './room-art/beckery-art.js?v=173';
import {addTavernInterior} from './room-art/tavern-interior.js';

export function makeStoreRoomScenes(T){
 const makeTownNpc=naturalTownNpc(makeCharacter);
 function scene(){
  const s=new T.Scene();s.background=new T.Color('#b09272');
  s.userData.flat2D='#b09272';
  s.add(new T.HemisphereLight('#fff2db','#785a52',2.25));
  const light=new T.DirectionalLight('#fff0d7',1.27);light.position.set(-2,6,4);s.add(light);
  return s;
 }
 const beckery=scene();beckery.userData.flat2D='#b78a60';
 const bakery=makeBeckeryArt(T,{room:beckery,makeCharacter:makeTownNpc});
 const witch=scene(),width=13,depth=6.7,L=depth/2,H=3.45,lane=.76;
 const room=new T.Group();room.name='Witch’s Tavern and Market interior';witch.add(room);
 const M=(color,emissive=0)=>new T.MeshStandardMaterial({color,emissive,roughness:.9});
 const mesh=(g,m,x,y,z,p=room)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o;};
 const box=(w,h,d,x,y,z,m,p)=>{const o=mesh(m.map?new T.BoxGeometry(w,h,d):clayBox(T,w,h,d),m,x,y,z,p);o.userData.softClip=true;return o;};
 const cone=(r,h,x,y,z,m,p,n=8)=>mesh(new T.ConeGeometry(r,h,n),m,x,y,z,p);
 const wall=new T.MeshBasicMaterial({color:'#956f70'}),rail=M(0x674454);
 const plankPalette=['#79533a','#835c42','#77513b','#896347','#80583d'].map(color=>new T.MeshBasicMaterial({color}));
 const seam=new T.MeshBasicMaterial({color:'#523a2e'});
 const opening=2.35,insideW=width-.46,insideD=depth-.46,sideX=insideW/2,sideZ=insideD/2;
 function panel(w,h,x,y,z,yaw,pitch,paint,name,layer=0){
  const g=new T.PlaneGeometry(w,h,Math.ceil(w/.67),Math.ceil(h/.62));g.type='MarketInteriorPanel';
  const o=mesh(g,paint,x,y,z);o.name=name;o.rotation.set(pitch,yaw,0);
  o.userData.softClip=true;if(layer)o.userData.road=layer;return o;
 }
 // A continuous backing and non-overlapping staggered brown boards. The
 // renderer clips panel edges at the near plane rather than throwing away
 // the entire wall or board as the camera turns close to it.
 panel(width,depth,0,-.007,0,0,-Math.PI/2,seam,'Market floor seam backing',-5);
 const boardWidth=width/23;
 for(let i=0;i<23;i++){
  const split=[1.12,1.86,2.56][i%3],breaks=[-L,-L+split,-L+split+2.69,L];
  for(let j=0;j<3;j++){
   const a=breaks[j],b=breaks[j+1];
   panel(boardWidth-.011,b-a-.010,(i-11)*boardWidth,0,(a+b)/2,0,-Math.PI/2,plankPalette[(i+2*j)%5],'Market brown floorboard',-4);
  }
 }
 const W=(insideW-opening)/2;
 for(const side of [-1,1]){
  panel(insideD,H,side*sideX,H/2,0,-side*Math.PI/2,0,wall,'Market side wall');
  panel(W,H,side*(insideW+opening)/4,H/2,sideZ,Math.PI,0,wall,'Market entry wall');
  box(.16,2.53,.21,side*(opening*.5-.055),1.26,L+.052,rail);
  box(.12,.17,insideD,side*(width/2-.29),.175,0,rail);
 }
 panel(insideW,H,0,H/2,-sideZ,0,0,wall,'Market counter wall');
 panel(opening,H-2.5,0,(H+2.5)/2,sideZ,Math.PI,0,wall,'Market lintel wall');
 box(opening+.16,.18,.21,0,2.48,L+.055,rail);
 box(2.06,.016,.52,0,.017,L-.50,M(0xb38a57,0x513210));
 const stash=addTavernInterior(T,{mesh,box,cone,M},room,{w:width,h:H,d:depth,front:L});
 const lisa=makeTownNpc(T,{coat:0xb99a70,skin:0xcc9275,hair:0xd5ae75,starterHair:'long',starterHairLengthPct:100,starterEyeColor:0x534333,townFace:'lisa',townRole:'market',workRole:'counter'});
 lisa.group.name='Lisa';lisa.group.scale.multiplyScalar(1.15);lisa.group.position.set(stash.keeper.x,0,stash.keeper.z);room.add(lisa.group);
 const tavern={width,depth,lane,clear:(x,z)=>!stash.solids.some(q=>Math.abs(x-q.x)<q.w/2+.24&&Math.abs(z-q.z)<q.d/2+.24),animate:(t,reduced)=>lisa.pose(0,t,{reduced}),scene:witch};
 // The south entrance is operable, but the private artwork has no verified
 // interior photos. A small, neutral preview vestibule tests entry and exit only.
 const civic=scene(),cw=5.2,cd=4.6,ch=3.1,edge=cd/2,openingSouth=1.55;
 const plaster=M(0xc8b69d),base=M(0x83756b),birch=M(0xaf9878),frame=M(0x786355);
 box(cw,.08,cd,0,-.04,0,base,civic);
 for(const side of [-1,1]){
  box(.13,ch,cd,side*(cw-.13)/2,ch/2,0,plaster,civic);
  box((cw-openingSouth)/2,ch,.13,side*(cw+openingSouth)/4,ch/2,edge-.065,plaster,civic);
  box(.09,2.48,.16,side*(openingSouth+.05)/2,1.24,edge-.04,frame,civic);
  box((cw-openingSouth)/2,ch,.13,side*(cw+openingSouth)/4,ch/2,-edge+.065,plaster,civic);
  box(.09,2.48,.16,side*(openingSouth+.05)/2,1.24,-edge+.04,frame,civic);
  box(.12,.12,cd-.22,side*(cw-.29)/2,.08,0,birch,civic);
 }
 box(openingSouth,ch-2.56,.13,0,(ch+2.56)/2,-edge+.065,plaster,civic);
 box(openingSouth+.10,.12,.16,0,2.52,edge-.04,frame,civic);
 box(openingSouth,ch-2.56,.13,0,(ch+2.56)/2,edge-.065,plaster,civic);
 const civicSigns=[];
 for(const [mode,name] of [['camp',"Lisa's Lounge"],['realm','Municipal Office']]){
 const canvas=globalThis.document?.createElement('canvas');
 if(canvas){
  canvas.width=512;canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#684e71';ctx.beginPath();ctx.roundRect(9,12,494,104,41);ctx.fill();
  ctx.strokeStyle='#efd2a4';ctx.lineWidth=4;ctx.stroke();
  ctx.fillStyle='#fff4df';ctx.font='400 42px Lobster';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,256,64,454);
  const tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace;
  const sign=mesh(new T.PlaneGeometry(2.62,.655),new T.MeshBasicMaterial({map:tx}),0,2.789,-edge+.032,civic);
  sign.name=name+' interior plaque';sign.visible=mode==='camp';civicSigns.push({mode,sign});
 }
 }
 box(1.38,.014,1.72,0,.007,.98,M(0x627467),civic);
 box(1.19,.028,.08,0,.02,edge-.018,frame,civic);
 // The decorative leaf is behind the existing walking portal's transition line,
 // at depth/2 - .14. It never becomes a collision object.
 const doorRoot=new T.Group();doorRoot.name='Camp Office south exit door';doorRoot.position.z=edge+.032;civic.add(doorRoot);
 const doorPart=(name,w,h,d,x,y,z,m)=>{
  const o=box(w,h,d,x,y,z,m,doorRoot);o.name=name;return o;
 };
 const leaf=new T.MeshBasicMaterial({color:'#e5dfd1'}),innerTrim=new T.MeshBasicMaterial({color:'#fcf3e3'});
 const darkSeal=new T.MeshBasicMaterial({color:'#5c5752'}),glaze=new T.MeshBasicMaterial({color:'#6e929f'});
 const sheen=new T.MeshBasicMaterial({color:'#b1c7cb'}),recess=new T.MeshBasicMaterial({color:'#b5a99a'});
 const brass=new T.MeshStandardMaterial({color:'#947144',roughness:.48,metalness:.20});
 doorPart('Closed backplate',1.56,2.50,.028,0,1.25,.017,darkSeal);
 doorPart('Painted office door leaf',1.35,2.34,.045,0,1.19,-.008,leaf);
 for(const side of [-1,1]){
  doorPart('Painted door stop',.085,2.45,.085,side*.724,1.23,-.047,innerTrim);
  doorPart('Side window molding',.050,.99,.032,side*.490,1.71,-.055,innerTrim);
  doorPart('Hinge plate',.041,.155,.047,-.665,side*.65+1.20,-.057,brass);
 }
 doorPart('Painted door head',1.54,.085,.085,0,2.431,-.047,innerTrim);
 doorPart('Sky-blue glazing',.955,.90,.018,0,1.71,-.040,glaze);
 doorPart('Glass daylight stripe',.71,.12,.008,0,2.045,-.053,sheen);
 doorPart('Central glass mullion',.048,.95,.032,0,1.71,-.061,innerTrim);
 for(const y of [1.24,1.71,2.18])doorPart('Horizontal frame rail',1.00,.050,.032,0,y,-.060,innerTrim);
 for(const side of [-1,1]){
  doorPart('Lower recessed panel',.432,.78,.015,side*.244,.63,-.039,recess);
  doorPart('Lower painted inset',.366,.70,.017,side*.244,.63,-.050,leaf);
 }
 doorPart('Lever escutcheon',.072,.126,.031,.576,1.060,-.060,brass);
 doorPart('Visible exit lever',.178,.041,.052,.528,1.065,-.094,brass);

 civic.background.set('#c0d6de');
 const entryRoom={spawn:[0,-.18],exitReach:2.58,tip:'South deck and north ramp exits',setMode:(mode)=>{for(const {mode:target,sign} of civicSigns)sign.visible=target===mode;},scene:civic,width:cw,depth:cd,lane:.60,clear:()=>true,animate:()=>{}};
 const campus=makeCampusRoom(T,scene());
 return {beckery:{...bakery,scene:beckery},witch:tavern,civic:entryRoom,
  campus,refresh:makeIceCubeRoom(T,scene()),
  ...Object.fromEntries(['gear','central','vial'].map(id=>[id,buildClayStore(T,{id,scene:scene()})]))};
}
