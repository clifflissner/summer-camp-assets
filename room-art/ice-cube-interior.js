import {ICE_CUBE_SCOOPS,ICE_CUBE_EXTRAS} from '../ice-cube-menu.js?v=170';

// Exterior trim: #4388aa (blue corner/door frame) and #65a3c0 (inner casing).
export const ICE_CUBE_ROOM_COLORS=Object.freeze({
 exterior:'#4388aa',casing:'#65a3c0',sky:'#a9d1e5',tile:'#eaf5fb',wall:'#e5f3fa',navy:'#173a56',paper:'#fff9eb'
});
const {exterior:teal,casing,sky:mint,tile:iceTile,wall:wallPaint,navy:ink,paper:ivory}=ICE_CUBE_ROOM_COLORS;
const trim='#dcecf5',pink='#db91a3',plum='#346783';
const TAU=Math.PI*2;
const sceneWidth=10.6,sceneDepth=9.4,ceiling=3.65;
const frameColors=['#57a89e','#dd8c9d','#dca857'];
export function makeIceCubeRoom(T,scene){
 const width=sceneWidth,depth=sceneDepth,W=width/2,L=depth/2,H=ceiling;
 const g=new T.Group();g.name='Ice Cube • old-fashioned ice cream parlor';g.userData.staticWorld=true;scene.add(g);
 scene.background.set(wallPaint);
 scene.userData.flat2D=wallPaint;
 const mats=new Map(),boxes=new Map(),solids=[];
 const material=(c,gloss=false)=>{
  const k=c+gloss;
  if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness:gloss?.32:.76}));
  return mats.get(k);
 };
 function mesh(geo,c,x,y,z,name,p=g){
  const o=new T.Mesh(geo,typeof c==='string'?material(c):c);
  o.name=name??'';o.position.set(x,y,z);o.userData.softStarterSurface=true;p.add(o);return o;
 }
 function box(w,h,d,c,x,y,z,name,p=g){
  const k=[w,h,d].join();if(!boxes.has(k))boxes.set(k,new T.BoxGeometry(w,h,d));
  return mesh(boxes.get(k),c,x,y,z,name,p);
 }
 const ball=new T.SphereGeometry(1,12,8);
 function orb(sx,sy,sz,c,x,y,z,name,p=g){const m=mesh(ball,c,x,y,z,name,p);m.scale.set(sx,sy,sz);return m;}
 function cyl(top,base,h,c,x,y,z,name,p=g){return mesh(new T.CylinderGeometry(top,base,h,16),c,x,y,z,name,p);}
 function wall(w,h,x,y,z,yaw,pitch,color,name,layer=0){
  const m=mesh(new T.PlaneGeometry(w,h,Math.ceil(w/.69),Math.ceil(h/.64)),new T.MeshBasicMaterial({color}),x,y,z,name);
  m.rotation.set(pitch,yaw,0);m.userData.softClip=true;if(layer)m.userData.road=layer;return m;
 }
 function fixture(x,z,w,d){solids.push({x,z,w,d});}
 function surface(w,h,x,y,z,direction,name,draw,{flat=false}={}){
  const canvas=globalThis.document?.createElement('canvas'),c=canvas?.getContext?.('2d');if(!c)return;
  canvas.width=1024;canvas.height=Math.round(1024*h/w);
  draw(c,canvas.width,canvas.height);
  const tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
  const large=w>2.7&&!flat;
  const m=mesh(new T.PlaneGeometry(w,h,large?Math.ceil(w/.8):1,large?Math.ceil(h/.7):1),new T.MeshBasicMaterial({map:tx}),x,y,z,name);
  m.userData.softClothPrint=large;
  m.rotation.y=direction;m.userData.softClip=true;return m;
 }
 const open=1.8;
 wall(width,depth,0,-.018,0,0,-Math.PI/2,'#9fbccc','Checkerboard floor base',-5);
 // Batch checkerboard tiles into two meshes, including grout seams, so both
 // renderers get the pattern and the mobile draw-call count stays low.
 for(const shade of [0,1]){
  const positions=[];
  for(let row=0;row<16;row++)for(let col=0;col<18;col++){
   if((row+col)%2!==shade)continue;
   const x=col*width/18-W+.008,z=row*depth/16-L+.008;
   const X=x+width/18-.016,Z=z+depth/16-.016,y=-.008;
   positions.push(x,y,z,x,y,Z,X,y,z,X,y,z,x,y,Z,X,y,Z);
  }
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  const tile=mesh(geom,new T.MeshBasicMaterial({color:shade?mint:iceTile}),0,0,0,'Old soda fountain checkerboard tile');
  tile.userData.road=-4;tile.userData.softClip=true;
 }
 for(const s of [-1,1]){
  wall(depth,H,s*W,H*.5,0,-s*Math.PI/2,0,wallPaint,'Parlor side wall');
  wall(depth,1.3,s*(W-.025),.65,0,-s*Math.PI/2,0,mint,'Powder-blue wall wainscoting');
  wall((width-open)/2,H,s*(width+open)/4,H/2,L,Math.PI,0,wallPaint,'Entry wall');
  wall((width-open)/2,1.30,s*(width+open)/4,.65,L-.025,Math.PI,0,mint,'Powder-blue entry wainscoting');
  box(.13,.085,depth-.14,teal,s*(W-.068),1.30,0,'Painted side chair rail');
  box(.16,2.73,.22,teal,s*(open/2),1.365,L-.064,'Painted exit jamb');
  for(let j=0;j<18;j++){
   box(.031,.9,.027,casing,s*(W-.038),.64,(j-8.5)*.50,'Wainscot groove');
  }
 }
 wall(open,H-2.70,0,(H+2.70)/2,L,Math.PI,0,wallPaint,'Wall over the exit');
 wall(width,H,0,H*.5,-L,0,0,wallPaint,'Painted counter wall');
 wall(width,1.34,0,.67,-L+.026,0,0,mint,'Powder-blue counter wainscoting');
 wall(width,depth,0,H,0,0,Math.PI/2,'#eef7fa','Light cream-blue ceiling');
 box(open+.23,.17,.23,teal,0,2.73,L-.055,'Exit lintel');
 box(width-.12,.08,.136,teal,0,1.34,-L+.06,'Rear chair rail');
 // Candy stripe coving, with one repeat texture on each long wall.
 for(const side of [-1,1])surface(depth-.05,.26,side*(W-.017),3.38,0,-side*Math.PI/2,'Candy-striped wall frieze',(c,w,h)=>{
  c.fillStyle=ivory;c.fillRect(0,0,w,h);
  for(let i=-1;i<41;i++){c.fillStyle=i%2===0?'#89bdd4':'#d4eaf5';c.beginPath();c.moveTo(i*27,0);c.lineTo(i*27+12,0);c.lineTo(i*27+30,h);c.lineTo(i*27+18,h);c.fill();}
 });
 function text(c,words,x,y,size,color=ink,font='Georgia'){
  c.fillStyle=color;c.font='bold '+size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillText(words,x,y);
 }
 function plaque(w,h,x,y,z,yaw,a,b,accent=teal){
  return surface(w,h,x,y,z,yaw,a+' painted plaque',(c,W,H)=>{
   c.fillStyle=accent;c.fillRect(0,0,W,H);c.strokeStyle=trim;c.lineWidth=11;c.strokeRect(21,19,W-42,H-38);
   text(c,a,W*.5,H*(b?.40:.52),Math.min(H*(b?.41:.42),(W-128)/(a.length*.63)),ivory);
   if(b)text(c,b,W*.5,H*.73,H*.14,'#dbeef7','sans-serif');
  },{flat:true});
 }
 // One high-contrast enamel sign: well below the ceiling, with its
 // two lines inside generous canvas margins even from the entrance.
 plaque(5.14,1.04,-.24,2.75,-L+.071,0,'THE ICE CUBE','SCOOPS • SWEETS • SOUVENIRS',ink);
 plaque(1.23,.29,0,3.03,L-.073,Math.PI,'EXIT',null,plum);
 surface(2.27,1.69,3.67,2.17,-L+.058,0,'Hand-lettered daily scoop board',(c,w,h)=>{
  c.fillStyle=ink;c.fillRect(0,0,w,h);c.strokeStyle=trim;c.lineWidth=14;c.strokeRect(20,20,w-40,h-40);
  text(c,'TODAY’S SCOOPS',w*.5,82,57,ivory);
  c.fillStyle='#b97880';c.fillRect(w*.11,126,w*.78,6);
  for(const [i,item] of ICE_CUBE_SCOOPS.entries()){
   const y=174+i*43;
   c.beginPath();c.fillStyle=item.colors[0];c.arc(76,y,12,0,TAU);c.fill();
   c.fillStyle=ivory;c.font='31px Georgia';c.textAlign='left';c.textBaseline='middle';c.fillText(item.name,111,y);
   c.textAlign='right';c.fillText(item.price+' Twills',w-65,y);
  }
  text(c,'Pet Cups available',w*.5,h-75,29,'#f4b7bd');
 });


 function poster(side,z,i,word){
  const c0=frameColors[i%3];
  const x=side*(W-.046),yaw=-side*Math.PI/2;
  box(.083,1.29,1.03,plum,x,2.18,z,'Wooden menu print frame');
  surface(.94,1.22,x-side*.047,2.18,z,yaw,word+' old-fashioned print',(c,w,h)=>{
   c.fillStyle=ivory;c.fillRect(0,0,w,h);c.fillStyle=c0;c.fillRect(41,42,w-82,h-84);
   c.strokeStyle=ivory;c.lineWidth=14;c.strokeRect(72,74,w-144,h-148);
   text(c,word,w*.5,h*.82,Math.min(w*.116,w/(word.length*.71)),ivory);
   const y=h*.47;
   for(let j=0;j<11;j++){
    const a=j*TAU/11;c.fillStyle='#fff0c6';c.beginPath();c.arc(w*.5+Math.cos(a)*w*.323,y+Math.sin(a)*w*.313,w*.013,0,TAU);c.fill();
   }
   if(i%3===0){
    c.fillStyle='#c8945f';c.beginPath();c.moveTo(w*.34,y+w*.025);c.lineTo(w*.66,y+w*.025);c.lineTo(w*.50,y+w*.30);c.closePath();c.fill();
    for(const [dy,col] of [[-.04,'#ed839e'],[-.18,'#fff0b8']]){c.fillStyle=col;c.beginPath();c.arc(w*.5,y+w*dy,w*.145,0,TAU);c.fill();}
   }else if(i%3===1){
    c.fillStyle='#ffe2a9';c.beginPath();c.ellipse(w*.56,y,w*.175,w*.205,-.43,0,TAU);c.fill();
    c.fillStyle=c0;c.beginPath();c.ellipse(w*.63,y-w*.073,w*.147,w*.178,-.43,0,TAU);c.fill();
    for(const j of [-1,1])text(c,'✦',w*.48+j*w*.14,y+w*j*.12,w*.11,'#fff2ca');
   }else{
    c.fillStyle=plum;c.beginPath();c.arc(w*.5,y,w*.18,0,TAU);c.fill();
    c.strokeStyle=ivory;c.lineWidth=22;c.beginPath();c.arc(w*.5,y,w*.114,-.3,5.9);c.stroke();
    c.strokeStyle='#f69eb0';c.lineWidth=31;c.beginPath();c.arc(w*.5,y,w*.061,.3,5.75);c.stroke();
    c.fillStyle=plum;c.fillRect(w*.489,y+w*.155,w*.023,w*.17);
   }
  });
 }
 for(const [s,z,i,word] of [[-1,2.18,0,'DOUBLE SCOOP'],[-1,.34,1,'BLUE MOON'],[-1,-1.48,2,'SWEET SHOP'],[1,2.44,1,'SCOOPS TODAY'],[1,-2.75,0,'LAKE DAY']])poster(s,z,i,word);
 for(const x of [-3.65,0,3.65]){
  cyl(.027,.027,.43,plum,x,H-.218,-.31,'Brass pendant stem');
  orb(.34,.165,.34,material(pink,true),x,H-.45,-.31,'Scalloped pendant shade');
  orb(.266,.061,.266,ivory,x,H-.54,-.31,'Milk-glass pendant globe');
 }
 // A long dipping cabinet with twelve bays. The last bay stays separate for Pet Cups.
 const counterX=-.45,counterZ=-2.49,counterW=7.48,counterD=1.20;
 fixture(counterX,counterZ,counterW+.14,counterD+.10);
 box(counterW,.94,counterD,teal,counterX,.48,counterZ,'Dipping cabinet body');
 box(counterW+.06,.087,counterD+.044,trim,counterX,.982,counterZ,'Dipping cabinet chrome lip');
 box(counterW-.14,.62,.031,mint,counterX,.48,counterZ+counterD/2,'Dipping cabinet powder-blue front');
 box(counterW-.20,.053,.043,plum,counterX,.23,counterZ+counterD/2+.022,'Cabinet pinstripe');
 box(counterW-.20,.053,.043,plum,counterX,.74,counterZ+counterD/2+.022,'Cabinet pinstripe');
 for(const x of [-2.97,-.45,2.07]){
  box(.051,.54,.05,ivory,x,.48,counterZ+counterD/2+.044,'Enamel cabinet rib');
 }
 box(counterW-.16,.08,1.04,'#9aaca5',counterX,1.035,counterZ,'Dipping cabinet chilled tray bed');
 const pet=ICE_CUBE_EXTRAS.find(x=>x.id==='pet-cup');
 for(const [i,item] of [...ICE_CUBE_SCOOPS,pet].entries()){
  const row=Math.floor(i/6),x=counterX+(i%6-2.5)*1.22,z=counterZ+(row ? -.243 : .236);
  box(1.10,.076,.405,'#e8eadf',x,1.089,z,item.name+' pan rim');
  box(1.04,.07,.349,item.colors[0],x,1.135,z,item.name);
  if(item.id==='just-ice'){
   for(let j=0;j<12;j++){
    const cube=box(.124,.095,.118,material(item.colors[j%3],true),x+(j%6-2.5)*.159,1.155+(j%3)*.016,z+(j<6?-.073:.077),'Blue-white ice cube');
    cube.rotation.y=(j*1.27)%TAU;cube.rotation.z=(j%3-1)*.17;
   }
  }else if(item===pet){
   for(const dx of [-.31,.02,.33]){
    cyl(.105,.072,.133,ivory,x+dx,1.166,z,'Pet Cup paper tub');
    orb(.103,.048,.102,'#fcf3d3',x+dx,1.234,z,'Pet Cup dog treat');
   }
  }else if(item.id==='moose-tracks'||item.id==='rainbow-sherbet'){
   for(let j=0;j<8;j++)orb(.117,.054,.136,item.colors[j%item.colors.length],x+(j-3.5)*.121,1.174,z+Math.sin(j*1.1)*.041,item.name+' swirl');
  }else{
   orb(.493,.057,.145,item.colors[0],x,1.165,z,item.name+' churned texture');
   if(item.colors.length>1)for(let j=0;j<15;j++){
    const dx=((j*37)%89-44)/100,zz=((j*19)%24-12)/100;
    const dy=.055*Math.sqrt(Math.max(.06,1-(dx/.493)**2-(zz/.145)**2));
    orb(.021+(j%3)*.004,.010,.017,item.colors[1+j%(item.colors.length-1)],x+dx,1.164+dy,z+zz,item.name+' fleck');
   }
  }
 }
 // Low transparent sneeze guard with open top sightline and readable counter label.
 const glass=new T.MeshStandardMaterial({color:'#d7f2ef',roughness:.12,transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide});
 const guard=mesh(new T.PlaneGeometry(counterW-.13,.27),glass,counterX,1.234,counterZ+.55,'Low dipping cabinet glass');guard.renderOrder=2;guard.userData.softGlass=true;
 box(counterW-.08,.035,.047,'#d9d6c4',counterX,1.369,counterZ+.55,'Glass top rail');
 for(const s of [-1,1])box(.046,.31,.042,'#e7dbbb',counterX+s*(counterW*.5-.05),1.21,counterZ+.55,'Glass end post');
 plaque(3.2,.37,counterX,.53,counterZ+counterD/2+.079,0,'THE DIPPING CABINET',null,teal);

 // Product shelves near the entry, visible across the central aisle.
 const shelfX=4.83;
 for(const [idx,z] of [1.32,-.57].entries()){
  fixture(shelfX,z,.79,1.72);
  box(.12,2.14,1.73,teal,5.16,1.13,z,'Candy and gift shelf backing');
  for(const dz of [-.86,.86])box(.62,2.14,.078,teal,shelfX,1.13,z+dz,'Painted shelf side');
  for(const y of [.47,.99,1.47,1.98])box(.68,.075,1.73,trim,shelfX,y,z,'Maple display ledge');
  plaque(1.64,.30,4.56,2.16,z,-Math.PI/2,idx?'CAMP SOUVENIRS':'PENNY CANDY',null,plum);
  if(!idx){
   for(const [r,y] of [.505,1.025,1.505].entries())for(let j=0;j<4;j++){
    const zz=z+(j-1.5)*.36,c=[pink,'#6fbcb6','#edbd65','#b88fc7'][(r+j)%4];
    cyl(.093,.118,.235,'#ffefcf',shelfX-.13,y+.118,zz,'Candy jar');
    for(const [k,dy] of [[0,.062],[1,.109],[2,.15]])orb(.101,.038,.104,k%2?c:'#f2be9a',shelfX-.147,y+dy,zz,'Wrapped candy');
    cyl(.103,.102,.042,c,shelfX-.13,y+.248,zz,'Candy jar enamel lid');
   }
  }else{
   for(const [j,id] of ['plush-moose','plush-bunny','ice-cube-postcard'].entries()){
    const item=ICE_CUBE_EXTRAS.find(a=>a.id===id),x=shelfX-.18,y=j===2?.52:1.032,z0=z+(j===0?-.40:j===1?.37:0);
    if(j===2){for(const dz of [-.46,0,.46])box(.159,.26,.29,item.colors[0],x,y+.13,z+dz,item.name);continue;}
    const c=item.colors[0];
    orb(.145,.139,.136,c,x,y+.135,z0,item.name);
    orb(.136,.109,.123,c,x-.053,y+.29,z0,item.name+' face');
    orb(.082,.052,.080,item.colors[1],x-.157,y+.25,z0,item.name+' muzzle');
    for(const dz of [-.088,.088]){
     orb(.072,.055,.057,c,x-.084,y+.046,z0+dz,item.name+' paw');
     orb(.014,.015,.014,ink,x-.158,y+.322,z0+dz*.56,item.name+' eye');
     const ear=orb(.045,j===0?.058:.117,.032,j===0?'#b68a53':c,x-.043,y+(j===0?.414:.463),z0+dz,item.name+' ear');
     ear.rotation.x=Math.sign(dz)*.29;
    }
   }
  }
 }
 // A couple of vintage stools and a round cafe table, away from the exit route.
 const seatZ=2.12,seatX=-3.58;
 fixture(seatX,seatZ,1.14,1.22);
 cyl(.54,.54,.067,ivory,seatX,.73,seatZ,'Round cafe tabletop');
 cyl(.057,.12,.63,teal,seatX,.36,seatZ,'Cafe table pedestal');
 cyl(.28,.34,.065,teal,seatX,.064,seatZ,'Cafe table foot');
 for(const z of [seatZ-1,seatZ+1]){
  fixture(seatX,z,.59,.59);
  cyl(.28,.29,.115,material(pink,true),seatX,.47,z,'Rose vinyl stool');
  cyl(.050,.095,.38,plum,seatX,.23,z,'Stool stem');
  cyl(.19,.22,.063,teal,seatX,.054,z,'Stool base');
 }
 return {scene,width,depth,lane:.68,tip:'The Ice Cube · Order at the dipping cabinet or browse candy and gifts.',shopkeeper:{x:.16,z:-3.67},keeper:{x:.16,z:-3.67},
  clear:(x,z)=>!solids.some(s=>Math.abs(x-s.x)<s.w/2+.23&&Math.abs(z-s.z)<s.d/2+.23),animate:()=>{}};
}
