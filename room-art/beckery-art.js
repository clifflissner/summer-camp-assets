import {BECKERY_STOCK} from '../beckery-menu.js?v=173';
import {clayBox} from '../crc-clay-world.js?v=46';
// Interior-only adaptation of the existing gameplay Jen’s Beckery room (db6643f).
// No original exterior, collision footprint, shop economy or game-state hooks.
import {mountBeckeryDoorGlow} from './beckery-door-glow.js';
export function makeBeckeryArt(T,{room,makeCharacter}){
const p={plaster:0xdcc5e2,honey:0xf2bf70,upper:0xf5e0ea,brown:0x69465d,frame:0x934864,
 roof:0x92627f,edge:0x75435d,trim:0xb47891,floor:0xb78a60,oak:0x936447,flour:0xeaddbc,
 crust:0xac6838,bun:0xd09256,berry:0x94495a,moss:0x687a53,copper:0xb27c57,stone:0x8b8074};
const book=new Map(),g={box:new T.BoxGeometry(1,1,1),ell:new T.SphereGeometry(1,9,6),cyl:new T.CylinderGeometry(1,1,1,18),tri:new T.ConeGeometry(1,1,9),gem:new T.IcosahedronGeometry(1,0)};
const M=hex=>{if(typeof hex!=='number')return hex;if(!book.has(hex))book.set(hex,new T.MeshStandardMaterial({color:hex,roughness:.86}));return book.get(hex);};
function shape(parent,k,c,x,y,z,w,h,d){
 const o=new T.Mesh(g[k],M(c));o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=k!=='gem';o.receiveShadow=true;parent.add(o);return o;
}
const B=(p,w,h,d,x,y,z,c)=>{
 if(w*h*d>30||M(c)?.map)return shape(p,'box',c,x,y,z,w,h,d);
 const o=new T.Mesh(clayBox(T,w,h,d),M(c));o.position.set(x,y,z);
 o.castShadow=o.receiveShadow=true;o.userData.softClip=true;p.add(o);return o;
};
const layer=(order,o)=>{o.userData.road=order;return o;};
const E=(p,c,x,y,z,w,h,d)=>shape(p,'ell',c,x,y,z,w,h,d);
const cylinder=(p,c,x,y,z,w,h,d)=>shape(p,'cyl',c,x,y,z,w,h,d);
const G=(p,x=0,y=0,z=0)=>{const a=new T.Group();a.position.set(x,y,z);p.add(a);return a;};
function glow(hex,intensity=.72){return new T.MeshStandardMaterial({color:hex,emissive:hex,emissiveIntensity:intensity,roughness:.56});}
function sign(p,text,w,h,x,y,z,bg,sub='',hasBacking=true){
 if(hasBacking)B(p,w+.12,h+.1,.09,x,y,z,0x54382c);
 const c=document.createElement('canvas');c.height=236;c.width=Math.round(c.height*w/h);
 const ink=c.getContext('2d'),W=c.width,H=c.height;
 const bakeryBrand=/^JEN|^FRESH S/.test(text),hours=text==='OPEN'||text==='CLOSED';
 const display=text==='JEN’S BECKERY'?'Jen’s Beckery':text;
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const paint=()=>{
  ink.fillStyle=bg;ink.fillRect(0,0,W,H);
  ink.strokeStyle=hours?'#e9c694':'#f0c780';ink.lineWidth=hours?5:4;ink.strokeRect(11,10,W-22,H-20);
  ink.fillStyle='#fff7d8';ink.textAlign='center';ink.textBaseline='middle';
  let size=Math.round(H*(bakeryBrand?(sub?.67:.70):hours?.62:.52));
  const font=()=>{ink.font=size+'px Lobster, serif';};
  font();while(size>37&&(ink.measureText(display)?.width??0)>W-55){size-=2;font();}
  ink.fillText(display,W/2,sub?H*.40:H*.51);
  if(sub){ink.font='700 30px system-ui';ink.fillStyle='#f9d7a0';ink.fillText(sub,W/2,H*.80);}
  map.needsUpdate=true;
 };
 paint();
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));mesh.position.set(x,y,z+.052);mesh.userData.softDecal=.085;p.add(mesh);
 if(bakeryBrand)mesh.userData.repaintBrand=paint;
 return mesh;
}
// A flat original painted mark; offset into the room, not overlapping wall faces.
function paintBakeLogo(room){
 const c=document.createElement('canvas');c.width=750;c.height=430;
 const p=c.getContext('2d');if(!p)return;
 p.fillStyle='#f2d6d0';p.fillRect(0,0,c.width,c.height);
 p.fillStyle='#fff1bd';p.beginPath();p.ellipse(375,214,344,182,0,0,Math.PI*2);p.fill();
 p.strokeStyle='#995978';p.lineWidth=6;p.stroke();p.strokeStyle='#bf845f';p.beginPath();p.ellipse(375,214,325,164,0,0,Math.PI*2);p.stroke();
 p.save();p.translate(375,147);p.rotate(-.19);
 p.fillStyle='#844358';p.fillRect(-171,-8,342,16);p.fillStyle='#b77756';p.fillRect(-111,-26,222,52);
 p.fillStyle='#d59869';p.fillRect(-97,-19,194,8);p.restore();
 for(const [x,y,r] of [[398,67,12],[419,72,14],[436,85,11],[452,63,7],[381,77,6],[466,89,4]]){
   p.fillStyle='#c8877b';p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill();
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const underlay=document.createElement('canvas');underlay.width=c.width;underlay.height=c.height;underlay.getContext('2d').drawImage(c,0,0);
 const paint=()=>{
  p.clearRect(0,0,c.width,c.height);p.drawImage(underlay,0,0);
  p.textAlign='center';p.textBaseline='middle';p.fillStyle='#713d51';
  let size=100;
  const font=()=>{p.font=size+'px "Lobster", "Brush Script MT", Georgia, serif';};
  font();while(size>33&&(p.measureText('Jen’s Beckery')?.width??0)>480){size-=2;font();}
  p.fillText('Jen’s Beckery',375,251);
  p.font='bold 22px system-ui';p.fillText('FRESH FROM THE OVEN',375,320);
  map.needsUpdate=true;
 };
 paint();
 const logo=new T.Mesh(new T.PlaneGeometry(2.23,1.28),new T.MeshBasicMaterial({map}));logo.name='Painted rolling pin bakery logo';
 logo.position.set(-4.706,1.91,-.60);logo.rotation.y=Math.PI/2;logo.userData.softDecal=.24;logo.userData.repaintBrand=paint;room.add(logo);
}
function lantern(parent,x,y,z){
 const root=G(parent,x,y,z);
 B(root,.075,.062,.24,0,.145,-.04,p.brown);B(root,.28,.049,.226,0,-.15,0,p.brown);
 B(root,.29,.041,.219,0,.145,0,p.brown);B(root,.213,.245,.155,0,0,0,glow(0xffca74,.78));
 for(const s of [-1,1])B(root,.029,.302,.20,s*.121,0,0,p.brown);
 return root;
}
function bakeryBread(parent,x,y,z,kind=0,angle=0){
 const root=G(parent,x,y,z);root.rotation.y=angle;
 if(kind===0){E(root,p.crust,0,.075,0,.24,.088,.103);E(root,0xd79c5e,0,.122,.003,.216,.074,.103);
  for(let i=-1;i<=1;i++)B(root,.051,.010,.069,i*.094,.176,-.015,0xedb378).rotation.y=-.50;
 }else if(kind===1){
  E(root,p.bun,0,.06,0,.105,.068,.106);E(root,0xedbc7f,0,.103,0,.082,.045,.083);
  const path=[];for(let i=0;i<17;i++){const q=i/16,a=q*Math.PI*3.55,r=.081-.068*q;path.push(new T.Vector3(Math.sin(a)*r,.135+.013*q,Math.cos(a)*r));}
  const spiral=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(path),20,.009,4,false),M(0xa2633d));root.add(spiral);
 }else{
  cylinder(root,0x9a5d42,0,.043,0,.095,.085,.093);E(root,p.flour,0,.092,0,.096,.041,.091);
  shape(root,'gem',p.berry,0,.125,0,.049,.045,.051);
 }
 return root;
}
function bakeryCounterGood(parent,item,x,y,z,i){
 const group=G(parent,x,y,z);group.name=item.name;
 group.rotation.y=(i%2?.10:-.10);
 if(item.id==='fresh-bread'){
  bakeryBread(group,0,0,0,0,.2);
 }else if(item.id==='fudge-brownie'){
  B(group,.232,.109,.206,0,.055,0,0x502f29);B(group,.235,.024,.209,0,.120,0,0x6e4938);
  for(const n of [-.054,.019,.064])B(group,.009,.008,.072,n,.134,.02,0x352220).rotation.y=n*13;
 }else if(item.id==='chocolate-chip-cookie'){
  E(group,0xbc8044,0,.034,0,.134,.030,.125);E(group,0xe2ad63,0,.055,0,.125,.024,.120);
  for(const [xx,zz,r] of [[-.032,-.061,.019],[.048,.034,.019],[.010,.079,.013],[-.070,.028,.016],[.065,-.043,.014]])
   E(group,0x503127,xx,.072,zz,r,.011,r*.85);
 }else{
  B(group,.145,.037,.052,0,.022,0,0xb78557);
  for(const xx of [-.070,.070])for(const zz of [-.027,.027])
   E(group,0xc19660,xx,.026,zz,.040,.023,.037);
  E(group,0xd3a36a,0,.039,0,.080,.016,.030);
 }
 return group;
}
function windowFrame(parent,x,y,z,w,h,interior=false){
 const root=G(parent,x,y,z);
 B(root,w+.14,h+.15,.08,0,0,-.06,p.frame);
 const light=glow(interior?0xfbc886:0xf2c988,interior?.36:.65);
 B(root,w-.14,h-.14,.021,0,0,.007,light);
 for(const u of [-.48,0,.48])B(root,.054,h,.09,u*w,0,.045,p.brown);
 for(const v of [-.48,.09,.48])B(root,w,.055,.085,0,v*h,.045,p.brown);
 B(root,w+.28,.073,.23,0,-h/2-.025,.073,p.trim);
 return root;
}
function glassDoors(root,z){
 const hinge=[];
 B(root,1.93,.14,.16,0,2.49,z,p.frame);B(root,1.93,.062,.24,0,.042,z,0xc29965);
 for(const edge of [-1,1]){
  B(root,.12,2.44,.19,edge*.92,1.25,z,p.frame);
  const leaf=G(root,edge*.85,.081,z);leaf.name='Hinged Beckery glass door';
  hinge.push([leaf,edge]);
  const s=-edge,x=s*.420;
  const glass=new T.MeshStandardMaterial({color:0xabd8cd,roughness:.24,opacity:.32,transparent:true,depthWrite:false});
  const pane=B(leaf,.71,1.64,.032,x,1.39,0,glass);pane.castShadow=false;pane.userData.softGlass=true;
  for(const v of [.10,.60,1.42,2.30])B(leaf,.84,.067,.085,x,v,0,p.frame);
  for(const u of [.025,.801])B(leaf,.062,2.31,.086,s*u,1.16,0,p.frame);
  B(leaf,.75,.44,.072,x,.335,0,0x57756a);B(leaf,.15,.045,.118,s*.706,1.17,.04,0xe5b568);
 }
 return v=>{for(const [o,s] of hinge)o.rotation.y=-s*v;};
}
function Jen(parent,makeCharacter){
 const actor=makeCharacter(T,{coat:0x66837e,pants:0x635749,skin:0xe1a480,hair:0xc39a54,townRole:'baker',hairStyle:'short'});
 const root=actor.group;root.name='Jen';root.scale.set(.95,.85,.96);parent.add(root);
 // Accessories follow the modern head joint instead of floating at the
 // taller legacy model's absolute head position. Use its own linen apron.
 const head=root.getObjectByName('Avatar head rig'),modern=root.getObjectByName('Chibi rounded sclera');
 if(head&&modern){
  const frame=M(0xbbb6aa),lensZ=.230;
  for(const s of [-1,1]){
   const lens=new T.Mesh(new T.TorusGeometry(.054,.0045,5,18),frame);
   lens.name='Jen’s fitted glasses';lens.scale.y=.83;lens.position.set(s*.094,.04,lensZ);head.add(lens);
   B(head,.050,.009,.018,s*.165,.04,.221,frame).rotation.y=s*.20;
  }
  B(head,.082,.010,.015,0,.046,lensZ,frame);
  const tail=E(head,0xc39a54,.069,.035,-.226,.055,.113,.064);tail.rotation.z=.25;tail.name='Jen’s low ponytail';
  E(head,0x86705a,.062,.095,-.236,.037,.020,.040).name='Jen’s hair tie';
 }
 return actor;
}

 // Shop floor plan is a roomy, roofless playable cutaway with a real doorway.
 layer(-3,B(room,9.70,.14,7.42,0,-.072,0,p.floor));
 for(let k=0;k<16;k++){
  const x=(k-7.5)*.59;
  layer(-2,B(room,.58,.010,7.23,x,.001,.0,[0xc79a70,0xbb8c62,0xc1956c,0xba8e67][k%4]));
  for(let j=0;j<3;j++)layer(-1,B(room,.566,.007,.021,x,.010,(j-1)*2.06+.33*(k%3),0x9c7353));
 }
 layer(-1,B(room,9.68,3.06,.20,0,1.53,-3.62,p.upper));B(room,9.68,.17,.22,0,.174,-3.50,p.oak);
 B(room,9.68,.13,.21,0,2.93,-3.51,p.trim);
 layer(-1,B(room,.18,2.80,7.33,-4.82,1.41,0,p.upper));B(room,.18,.17,7.33,-4.72,.163,0,p.oak);
 paintBakeLogo(room);
 B(room,.17,2.80,7.32,4.82,1.40,0,p.plaster);
 for(const s of [-1,1]){
  B(room,3.85,2.57,.22,s*2.9,1.27,3.56,p.upper);B(room,3.85,.067,.24,s*2.9,2.57,3.56,p.trim);
  B(room,.27,2.56,.34,s*1.07,1.27,3.55,p.oak);lantern(room,s*3.48,2.14,-3.47);
 }
 const inset=G(room);inset.name='Cutaway view of raised doorway';
 const interiorDoorZ=3.58,interiorHinge=glassDoors(inset,interiorDoorZ);
 const unmountedExterior=new T.Group();
 const updateDoorGlow=mountBeckeryDoorGlow(T,{exterior:unmountedExterior,interior:inset,outsideZ:0,insideZ:interiorDoorZ});
 layer(1,B(room,1.96,.016,1.29,0,.018,2.55,0x61766a));
 for(const s of [-1,1])layer(2,B(room,1.94,.008,.045,0,.031,2.55+s*.58,0xa89169));
 windowFrame(room,-1.07,1.93,-3.48,1.66,1.39,true);
 // Large readable board above the bread racks, visible on entry.
 const boardX=1.54,boardY=2.23,boardZ=-3.44,boardW=3.21,boardH=1.08;
 B(room,boardW+.12,boardH+.09,.071,boardX,boardY,boardZ,p.brown).name='Wood frame for bakery menu';
 const menuCanvas=document.createElement('canvas');menuCanvas.width=1024;menuCanvas.height=344;
 const ink=menuCanvas.getContext('2d'),W=menuCanvas.width,H=menuCanvas.height;
 const map=new T.CanvasTexture(menuCanvas);map.colorSpace=T.SRGBColorSpace;
 function drawMenu(){
  ink.fillStyle='#573448';ink.fillRect(0,0,W,H);
  ink.strokeStyle='#e7b976';ink.lineWidth=4;ink.strokeRect(17,16,W-34,H-32);
  ink.textAlign='center';ink.textBaseline='middle';ink.fillStyle='#fff0cb';ink.font='63px Lobster, Georgia, serif';ink.fillText('Today at Jen’s',W/2,69);
  ink.fillStyle='#9e685e';ink.fillRect(59,115,W-118,3);
  for(const [i,item] of BECKERY_STOCK.entries()){
   const y=149+42*i;
   ink.textAlign='left';ink.font=(i===3?'bold 37px':'37px')+' Georgia, serif';ink.fillStyle=i===3?'#bde2c4':'#fff0cb';
   ink.fillText(item.name+(i===3?'  ·  For pets':''),61,y);
   ink.textAlign='right';ink.fillText(item.price+' Twills',W-58,y);
  }
  map.needsUpdate=true;
 }
 drawMenu();
 const menu=new T.Mesh(new T.PlaneGeometry(boardW,boardH),new T.MeshBasicMaterial({map}));
 menu.name='Today at Jen’s: visible menu and prices';menu.position.set(boardX,boardY,boardZ+.048);
 menu.userData.softDecal=.12;menu.userData.repaintBrand=drawMenu;room.add(menu);

 // Ledge, display shelving and an oven with glowing coals.
 const rack=G(room);rack.name='Stocked bread shelf';
 // Old upright faces exactly matched the board fronts at z=-3.030
 // and overlapped their ends, causing depth fighting on hardware.
 // Use a clear inset joint; separate board quads also stabilize Canvas2D
 // sorting between long planks and individual baked goods during panning.
 const plank=new T.BoxGeometry(1,1,1,12,1,3);
 for(let j=0;j<3;j++){
  const y=.49+j*.44;
  const board=new T.Mesh(plank,M(p.oak));board.name='Bread shelf plank';
  board.position.set(1.3225,y,-3.30);board.scale.set(2.696,.078,.54);board.castShadow=true;board.receiveShadow=true;rack.add(board);
  for(let i=0;i<6;i++){
   const kind=0, settle=.052;
   const pastry=bakeryBread(rack,.20+.45*i,y+settle,-3.22,kind,i*.14-.32);
   pastry.name='Bread shelf pastry';
  }
 }
 for(const x of [-.075,2.72])B(rack,.095,1.48,.56,x,.99,-3.291,p.trim).name='Bread shelf upright';
 const oven=G(room,-2.81,0,-2.08);
 B(oven,1.71,.99,1.27,0,.52,0,0x775f50);B(oven,1.61,.39,1.25,0,1.19,0,0xa98765);
 E(oven,0xb28a66,0,1.24,-.055,.796,.469,.615);
 B(oven,1.04,.40,.09,0,.83,.654,0x4f4239);E(oven,0x4a3a33,0,.97,.658,.50,.37,.031);
 E(oven,glow(0xe49a58,.81),0,.90,.696,.335,.204,.015);
 for(let j=0;j<4;j++)shape(oven,'gem',glow(0xc96f49,.65),-.216+j*.143,.915+(j%2)*.05,.728,.091,.063,.032);
 B(oven,1.19,.094,.35,0,.603,.65,p.stone);
 B(oven,.49,.62,.49,-.17,1.49,-.30,0x998173);
 for(let i=0;i<5;i++)cylinder(oven,0x9d633c,-.30+i*.154,.27,.67,.055,.42,.054).rotation.x=Math.PI/2;

 // Tastefully simple wooden sales counter with the original treats.
 const counter=G(room,1.04,0,-1.70);counter.name='Jen’s wooden counter';
 B(counter,3.66,.80,1.16,0,.43,0,p.oak);B(counter,3.84,.135,1.31,0,.884,0,0xa67653);
 B(counter,3.41,.65,.08,0,.458,.565,p.brown);B(counter,3.23,.48,.10,0,.47,.619,0xad815d);
 for(const s of [-1,1])B(counter,.118,.76,.108,s*1.65,.44,.635,p.trim);
 B(counter,3.5,.061,.09,0,.73,.638,p.trim);
 for(const [i,item] of BECKERY_STOCK.entries()){
  const x=(i-1.5)*.80;
  B(counter,.69,.037,.72,x,.977,.022,i===3?0x82a691:i%2?p.flour:p.brown).name=item.name+' serving tray';
  for(const [j,z] of [-.13,.16].entries()){
   bakeryCounterGood(counter,item,x+(j?-.048:.035),.997,z,j);
   if(i===1||i===3)bakeryCounterGood(counter,item,x+.19,.998,z+.062,j+1);
  }
 }
 // Side table, flour sacks, and a gently marked staff door.
 const prep=G(room,-3.55,0,.34);
 B(prep,1.33,.116,.99,0,.84,0,p.oak);
 for(const x of [-.55,.55])for(const z of [-.40,.40])B(prep,.11,.79,.11,x,.41,z,p.brown);
 B(prep,.79,.026,.60,.22,.922,0,p.flour);
 for(const x of [-.27,-.02,.23])bakeryBread(prep,x,.944,-.02,0,x).scale.setScalar(.66);
 const sacks=G(room,-3.59,0,-2.93);
 for(let j=0;j<3;j++){const x=(j-1)*.40;E(sacks,p.flour,x,.26,0,.236,.294,.224);E(sacks,0xd0b68e,x,.54,0,.155,.102,.161);B(sacks,.29,.028,.148,x,.493,.084,p.trim);}
 const staff=G(room,3.79,0,-3.45);
 B(staff,1.20,2.31,.14,0,1.18,0,p.brown);B(staff,1.04,2.09,.13,0,1.08,.09,0x64736b);
 B(staff,.60,.82,.06,0,1.38,.171,0x7a8980);B(staff,.17,.042,.073,.29,1.02,.19,0xcdab70);
 sign(staff,'STAFF',.77,.26,0,2.020,.165,'#4f665a');
 lantern(room,3.89,2.38,-3.43);
 const riser=G(room,1.06,0,-2.77);riser.name='Jen’s raised staff floor';
 B(riser,1.23,.31,.81,0,.155,0,p.brown);
 B(riser,1.28,.05,.86,0,.335,0,p.oak);
 B(riser,1.19,.158,.27,-.99,.079,0,p.brown);
 B(riser,1.21,.043,.30,-.99,.177,0,p.oak);
 const jen=Jen(room,makeCharacter);jen.group.position.set(1.06,.36,-2.77);

 interiorHinge(1.33);

 const clear=(a,b)=>{
   return ![[-2.76,-1.94,.87,.68],[-3.54,.33,.69,.50],[1.04,-1.69,1.92,.68],[1.06,-2.77,1.63,.43],[3.57,-2.64,.68,.63],[-3.57,-2.91,.70,.43]]
    .some(([x,z,w,d])=>Math.abs(a-x)<w+.20&&Math.abs(b-z)<d+.20);
 };
 const refreshTypography=()=>room.traverse(o=>o.userData.repaintBrand?.());
 document.fonts?.load?.('100px Lobster','Jen’s Beckery Fresh S’mores Bars').then(refreshTypography).catch(()=>{});
 return {width:9.68,depth:7.2,lane:.54,clear,opening:{z:interiorDoorZ+.065,width:1.82,bottom:.073,top:2.425},animate(t,reduced){updateDoorGlow(t,reduced,true);jen.pose(0,t,{reduced});}};
}
