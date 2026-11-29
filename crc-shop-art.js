import {BECKERY_STOCK} from './beckery-menu.js?v=173';
import {ICE_CUBE_STOCK} from './ice-cube-menu.js?v=170';
import {CAMPUS_SCHOOLS,schoolMarkUrl} from './campus-school-marks.js?v=213';
const items=(...entries)=>Object.freeze(entries.map(([name,note])=>Object.freeze({name,note})));
export const CRC_STORE_CATALOG=Object.freeze({
 gear:{title:'Chippewa Gear',eyebrow:'The outfitter',stock:items(
  ['Pine Trail Pack','A soft canvas pack with room for a snack and a lake-day layer.'],
  ['Campfire Crewneck','A thick cranberry layer for the walk home after sundown.'],
  ['Lakeside Bottle','A blue steel bottle with a wide cream lid and carry loop.'])},
 refresh:{title:'The Ice Cube',eyebrow:'Scoops, sweets & souvenirs',stock:ICE_CUBE_STOCK},
 central:{title:'Central Therapeutics',eyebrow:'The quiet room',stock:items(
  ['Chamomile Sachet','A soft linen sachet with an illustrated chamomile tag.'],
  ['Mint Bath Soak','Mint-colored bath salts in a little cork-top jar.'],
  ['Lavender Pillow','A plush lavender-colored pillow for an afternoon rest.'])},
 vial:{title:'The Whispering Vial',eyebrow:'The apothecary',stock:items(
  ['Moonpetal Vial','A violet bottle with a rounded stopper and a pale painted stripe.'],
  ['Mosslight Jar','A squat green glass jar with a softly glowing center.'],
  ['Amber Dew','A tiny amber bottle with a wrapped cork.'])},
 campus:{title:'Campus Store',eyebrow:'Camp gear and college apparel',stock:Object.freeze([...items(
  ['Camp Hoodie','A soft layer from the folded fleece table.'],
  ['Camp Tee','A short-sleeved camp tee from the hanging rack.'],
  ['Camp Cap','A soft-brim cap for sunny afternoons by the lake.'],
  ['Loft Patch','An embroidered keepsake from the upstairs display.']),
  ...CAMPUS_SCHOOLS.map(s=>Object.freeze({name:s.name+' '+s.garment,note:s.print?'Wearable '+s.garment.toLowerCase()+' with original '+s.name+' lettering.':s.garment+' with the actual '+s.name+' mark. Find it on the College Gear wall.',logo:schoolMarkUrl(s),wearable:s.print?'college-'+s.id:null}))])},
 beckery:{title:'Jen’s Beckery',eyebrow:'Fresh from the oven',stock:BECKERY_STOCK},
 witch:{title:'Witch’s Tavern and Market',eyebrow:'The market counter',stock:items(
  ['Orchard Basket','A small basket with apples and greens.'],['Spiced Cider','A warm mug with the scent of apple and cinnamon.'],
  ['Market Preserves','A small jar of berry preserves with a cloth lid.'])},
});
export function storeCatalog(id){return CRC_STORE_CATALOG[id]??null;}

const themes={
 gear:['#e7c998','#6a5040','#526e5b','#ab5860','#f7d89e'],
 central:['#d5d6b8','#8e725f','#66826e','#ac85a7','#ffedcb'],
 vial:['#d9c2d9','#735b5f','#5e4873','#8ea47f','#f9ddb3'],
 campus:['#e6bc8b','#887052','#5d7e79','#a75a5f','#f7dda9'],
};
export function buildClayStore(T,{id,scene,base=null,makeNpc=null}){
 const catalog=storeCatalog(id),[wall,wood,pop,accent,cream]=themes[id];
 const width=base?.width??(id==='gear'?8.10:5.65),depth=base?.depth??(id==='gear'?8.20:6.1),lane=base?.lane??.58,L=depth/2,H=3.0;
 const g=new T.Group();g.name=catalog.title+' clay shop fixtures';scene.add(g);g.userData.staticWorld=true;
 const matMap=new Map(), cache=new Map(),solids=[];
 const material=c=>{
  if(!matMap.has(c))matMap.set(c,new T.MeshStandardMaterial({color:c,roughness:.85}));
  return matMap.get(c);
 };
 const mesh=(geo,c,x,y,z,name='',p=g)=>{
  const o=new T.Mesh(geo,typeof c==='string'?material(c):c);o.position.set(x,y,z);o.name=name;o.userData.softStarterSurface=true;p.add(o);
  return o;
 };
 function bevel(w,h,d,r=.14){
  const k=[w,h,d,r].join();if(cache.has(k))return cache.get(k);
  const geom=new T.BoxGeometry(w,h,d,3,3,3),p=geom.attributes.position,n=geom.attributes.normal;
  // A softly curved edge made around an inset box. Face centers stay flat.
  const half=[w*.5,h*.5,d*.5],R=Math.min(r,...half.map(x=>x*.74));
  for(let i=0;i<p.count;i++){
   const v=[p.getX(i),p.getY(i),p.getZ(i)].map((x,k)=>Math.abs(x)>half[k]*.8?x:Math.sign(x)*(half[k]-R*.72));
   const q=v.map((x,k)=>T.MathUtils.clamp(x,R-half[k],half[k]-R)),u=v.map((x,k)=>x-q[k]),l=Math.hypot(...u);
   const a=u.map(x=>x/l);p.setXYZ(i,...q.map((x,k)=>x+R*a[k]));n.setXYZ(i,...a);
  }
  cache.set(k,geom);return geom;
 }
 const pillow=(w,h,d,c,x,y,z,n,r)=>mesh(bevel(w,h,d,r),c,x,y,z,n);
 const sphere=new T.SphereGeometry(1,10,7);
 const orb=(sx,sy,sz,c,x,y,z,n)=>{const m=mesh(sphere,c,x,y,z,n);m.scale.set(sx,sy,sz);return m;};
 const pot=(t,b,h,c,x,y,z,n)=>mesh(new T.CylinderGeometry(t,b,h,13,2),c,x,y,z,n);
 function panel(w,h,x,y,z,yaw,pitch,c,layer=0){
  const geo=new T.PlaneGeometry(w,h,Math.ceil(w/.82),Math.ceil(h/.8));geo.type='CrcShopWall';
  const m=mesh(geo,new T.MeshBasicMaterial({color:c}),x,y,z);m.rotation.set(pitch,yaw,0);m.userData.softClip=true;if(layer)m.userData.road=layer;
 }
 const nz=new T.Color(wall);
 if(!base){
  scene.background.set(wall);scene.userData.flat2D=wall;
  panel(width,depth,0,-.025,0,0,-Math.PI/2,wood,-4);
  for(let i=0;i<10;i++){
   const c=nz.set(wood).lerp(new T.Color('#e5bc85'),.38+.12*(i%3)/2).getStyle(),k=width/10;
   panel(k-.012,depth-.015,(i-4.5)*k,-.008,0,0,-Math.PI/2,c,-3);
  }
  for(const s of [-1,1]){
   panel(depth,H,s*width/2,H/2,0,-s*Math.PI/2,0,wall);
   const wing=(width-1.55)/2;
   panel(wing,H,s*(wing+1.55)/2,H/2,L,Math.PI,0,wall);
   pillow(.15,2.53,.20,cream,s*.80,1.265,L-.055,'Rounded exit jamb',.058);
   pillow(.095,.10,depth-.19,pop,s*(width/2-.08),.10,0,'Soft baseboard',.035);
  }
  panel(1.55,H-2.56,0,2.78,L,Math.PI,0,wall);
  panel(width,H,0,H/2,-L,0,0,wall);
  panel(width,depth,0,H,0,0,Math.PI/2,'#f5dfb5');
  pillow(1.76,.18,.20,cream,0,2.48,L-.05,'Rounded exit header');
 }
 const radius=base?1.05:Math.min(width*.30,2.12), counterX=base?2.15:0, counterZ=base?-1.68:-L+1.31;
 const counterW=radius*2, counterD=.76;
 pillow(counterW,.84,counterD,pop,counterX,.44,counterZ,'Rounded clay shop counter');
 pillow(counterW+.16,.11,counterD+.12,cream,counterX,.91,counterZ,'Soft cream countertop');
 pillow(counterW-.26,.25,.085,accent,counterX,.55,counterZ+counterD*.51,'Painted counter inset');
 solids.push({x:counterX,z:counterZ,w:counterW+.16,d:counterD+.12});
 const shelfZ=base?-3.15:-L+.32;
 for(const y of [1.04,1.70])pillow(counterW+.38,.095,.43,wood,counterX,y,shelfZ,'Rounded maple ledge');
 if(base)solids.push({x:counterX,z:shelfZ,w:counterW+.38,d:.43});
 for(const [i,x] of [counterX-radius*.66,counterX,counterX+radius*.66].entries()){
  const y=.98,z=counterZ+.05,name=catalog.stock[i].name;
  if(id==='vial'||id==='central'&&i===1){
   const c=['#a175c1','#91b18c','#d09a57'][i],h=[.27,.19,.34][i];
   pot(.095,.12,h,c,x,y+h/2,z,name);
   orb(.13,.09,.13,c,x,y+h-.025,z,name+' shoulder');
   pot(.067,.070,.090,wood,x,y+h+.059,z,name+' cork');
   pillow(.125,.088,.035,cream,x,y+h*.5,z+.107,'Painted paper band',.035);
  }else if(i===0&&id==='gear'||i===2&&id==='campus'){
   pillow(.44,.45,.25,accent,x,y+.23,z,name,.13);
   pillow(.33,.20,.081,cream,x,y+.16,z+.145,'Rounded pack pocket',.07);
   pillow(.098,.077,.047,pop,x,y+.18,z+.194,'Pack clasp',.026);
  }else if(i===2&&id==='gear'){
   pot(.10,.106,.36,'#7297ac',x,y+.18,z,name);
   pot(.116,.11,.062,cream,x,y+.39,z,'Bottle lid');
  }else if(i===1&&id==='campus'){
   pot(.024,.027,.48,wood,x,y+.24,z,'Pennant dowel');
   const flag=new T.Shape();flag.moveTo(0,0);flag.lineTo(.38,.11);flag.lineTo(0,.24);flag.closePath();
   mesh(new T.ExtrudeGeometry(flag,{depth:.012,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:2}),accent,x,y+.18,z,name);
  }else{
   pillow(id==='campus'?.37:.47,id==='campus'?.078:.18,.28,i%2?accent:cream,x,y+.09,z,name,.08);
   if(id==='campus')pillow(.29,.015,.19,pop,x,y+.136,z,'Notebook cover inset',.028);
  }
  for(let k=0;k<3;k++){
   const a=x+(k-1)*.19;
   if(id==='gear'||id==='campus')pillow(.174,.11,.27,[cream,pop,accent][(k+i)%3],a,1.15,shelfZ,'Folded camp cloth',.058);
   else pot(.063,.077,.153,[cream,pop,accent][(k+i)%3],a,1.166,shelfZ,'Rounded display jar');
  }
 }
 if(!base){
  const stamp=globalThis.document?.createElement('canvas'),c=stamp?.getContext('2d');
  if(c&&typeof c.roundRect==='function'){
   stamp.width=640;stamp.height=192;
   const draw=()=>{
    c.clearRect(0,0,640,192);c.beginPath();c.roundRect(4,4,632,184,48);c.fillStyle=pop;c.fill();
    c.lineWidth=6;c.strokeStyle=cream;c.stroke();c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=cream;c.font='61px "CRC Shop Lettering", Georgia, serif';c.fillText(catalog.title,320,80,565);
    c.font='39px "CRC Shop Lettering", Georgia, serif';c.fillText(catalog.eyebrow,320,142,565);
   };
   draw();const tex=new T.CanvasTexture(stamp);tex.colorSpace=T.SRGBColorSpace;
   mesh(new T.PlaneGeometry(Math.min(3.46,width-.7),.98),new T.MeshBasicMaterial({map:tex,transparent:true}),0,2.29,-L+.058,catalog.title+' painted wall plaque');
   const f=globalThis.document?.fonts;
   if(typeof globalThis.FontFace==='function'&&f){
    const face=makeShopFont();face.then(()=>{draw();tex.needsUpdate=true;}).catch(()=>{});
   }
  }
  for(const x of [-width*.34,width*.34]){
   pot(.046,.046,.30,wood,x,H-.20,-.72,'Pendant hanger');
   orb(.23,.14,.23,pop,x,H-.42,-.72,'Rounded pendant shade');
   orb(.15,.06,.15,cream,x,H-.526,-.72,'Warm pendant light');
  }
 }
 const keeperX=counterX+(base?-.30:.25),keeperZ=counterZ-.76;
 const keeper=makeNpc?.(id);
 if(keeper?.group){keeper.group.position.set(keeperX,0,keeperZ);g.add(keeper.group);}
 return {...base,scene,width,depth,lane,tip:catalog.title+' · Browse the counter or walk back to the door.',shopkeeper:{x:keeperX,z:keeperZ},keeper:{x:keeperX,z:keeperZ},
  clear:(x,z)=>(base?.clear?.(x,z)??true)&&!solids.some(q=>Math.abs(x-q.x)<q.w/2+.23&&Math.abs(z-q.z)<q.d/2+.23),
  animate:(t,reduced)=>{base?.animate?.(t,reduced);keeper?.pose?.(0,t,{reduced});}
 };
}
let font;
function makeShopFont(){
 if(!font)font=new FontFace('CRC Shop Lettering','url(./fonts/lobster/Lobster-Regular.ttf)').load().then(f=>document.fonts.add(f));
 return font;
}
