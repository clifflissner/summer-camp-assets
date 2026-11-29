// The existing illustrated Realmopedia marks, mounted on the photo façades.
export const OFFICE_ROOF='#795843';
const dress={
 beckery:{art:'beckery',title:'Jen’s Beckery',style:'gable',y:4.02,size:1.40,finish:'#9e603c'},
 central:{art:'central',title:'Central Therapeutics',style:'gable',y:3.44,size:.86,finish:'#8b684a'},
 witch:{art:'tavern',title:'Witch’s Tavern and Market',style:'blade',y:3.05,size:.97,finish:'#8a523b',side:1},
 vial:{art:'vial',title:'The Whispering Vial',style:'blade',y:2.91,size:1.04,finish:'#6c516c',side:-1},
};
export function mountStorefrontSign(T,{id,W,F,group,mesh,box}){
 const d=dress[id];if(!d)return null;
 const root=new T.Group();root.name=d.title+' Realmopedia '+d.style+' sign';group.add(root);
 const R=d.size/2,blade=d.style==='blade',x=blade?d.side*W*.33:0,y=d.y;
 const z=F+(blade?.79:.13);
 const fixed=blade?box(.10,.24,.09,d.finish,x,y+R+.21,F+.078,root):box(.36,.14,.12,d.finish,x,y,F+.052,root);
 fixed.name='Façade-mounted sign backplate';
 const ring=mesh(new T.CylinderGeometry(R+.027,R+.027,.085,36),d.finish,x,y,z,root);ring.rotation[blade?'z':'x']=Math.PI/2;
 ring.name='Rounded painted sign rim';ring.userData.softInk=true;ring.userData.softDepthBias=.83;
 if(blade){
  const reach=z-F+.115;
  box(.075,.075,reach,d.finish,x,y+R+.19,F+reach/2,root).name='Projecting sign bracket';
  box(.055,.22,.055,d.finish,x,y+R+.087,z,root).name='Sign hanger';
 }
 const lenses=[],washes=[],faces=[];
 function canvas(size){
  if(typeof document==='undefined')return null;
  const c=document.createElement('canvas');c.width=c.height=size;return c;
 }
 const badge=canvas(512),ctx=badge?.getContext('2d'),wash=canvas(128),wc=wash?.getContext('2d');
 if(ctx){
  const texture=new T.CanvasTexture(badge);texture.colorSpace=T.SRGBColorSpace;
  let art,night=false;
  const paint=()=>{
   ctx.clearRect(0,0,512,512);
   ctx.save();ctx.beginPath();ctx.arc(256,256,252,0,Math.PI*2);ctx.clip();
   ctx.fillStyle='#f7edd7';ctx.fillRect(0,0,512,512);
   if(art)ctx.drawImage(art,0,0,512,512);
   else{ctx.fillStyle='#65483c';ctx.font='34px Lobster, serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(d.title,256,256,350);}
   if(night){ctx.fillStyle='rgba(28,22,48,.30)';ctx.fillRect(0,0,512,512);}
   const border=ctx.createLinearGradient(0,0,0,512);border.addColorStop(0,night?'#ffe2a8':'#b98551');border.addColorStop(1,night?'#ad7950':'#77513c');
   ctx.strokeStyle=border;ctx.lineWidth=16;ctx.beginPath();ctx.arc(256,256,244,0,Math.PI*2);ctx.stroke();
   ctx.restore();texture.needsUpdate=true;
  };
  paint();
  if(typeof Image!=='undefined'){
   const source=new Image();source.onload=()=>{art=source;paint();};
   source.src=new URL('./room-art/'+d.art+'-realmopedia-crest.png',import.meta.url).href;
  }
  for(const side of blade?[-1,1]:[1]){
   const o=mesh(new T.PlaneGeometry(d.size,d.size),new T.MeshBasicMaterial({map:texture,transparent:true,alphaTest:.22,depthWrite:false,toneMapped:false}),x+(blade?side*.051:0),y,z+(blade?0:.051),root);
   if(blade)o.rotation.y=side*Math.PI/2;
   o.name=d.title+' original illustrated logo';o.userData.softDecal=1.02;faces.push(o);
  }
  root.userData.paintNight=on=>{if(night!==on){night=on;paint();}};
 }
 if(wc){
  const g=wc.createRadialGradient(64,40,2,64,57,63);
  g.addColorStop(0,'rgba(255,218,150,.66)');g.addColorStop(.46,'rgba(255,188,105,.26)');g.addColorStop(1,'rgba(255,177,99,0)');
  wc.fillStyle=g;wc.fillRect(0,0,128,128);
  const t=new T.CanvasTexture(wash);t.colorSpace=T.SRGBColorSpace;
  for(const side of blade?[-1,1]:[1]){
   const o=mesh(new T.PlaneGeometry(d.size*1.65,d.size*1.67),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:.48,toneMapped:false}),x+(blade?side*.058:0),y+.10,z+(blade?0:.058),root);
   if(blade)o.rotation.y=side*Math.PI/2;
   o.name='Soft warm nighttime sign wash';o.userData.softDecal=1.04;o.userData.softTextureOpacity=true;washes.push(o);
  }
 }
 const top=y+R+.057;
 box(.22,.071,.13,'#6a4c3e',x,top+.058,z,root).name='Small shaded sign lamp';
 const lens=mesh(new T.SphereGeometry(.052,10,6),new T.MeshBasicMaterial({color:'#ffd59b',toneMapped:false}),x,top,z+.038,root);lens.scale.set(1.15,.52,.67);lens.name='Night-only warm lamp lens';lenses.push(lens);
 root.userData.setNight=on=>{for(const o of [...lenses,...washes])o.visible=on;root.userData.paintNight?.(on);};
 root.userData.setNight(false);return root;
}
