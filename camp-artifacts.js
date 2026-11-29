export function adirondack(T,box,parent,x,y,z,yaw,color){
 const c=new T.Group();c.position.set(x,y,z);c.rotation.y=yaw;parent.add(c);c.name='Four-legged Adirondack chair';
 box(.71,.095,.70,color,0,.42,0,c).rotation.x=-.13;
 for(let i=-2;i<=2;i++)box(.128,.91-Math.abs(i)*.043,.065,color,i*.138,.85,-.37,c).rotation.x=-.21;
 for(const a of [-1,1]){
  box(.080,.43,.088,color,a*.29,.215,.26,c);
  box(.085,.42,.095,color,a*.29,.209,-.29,c).rotation.x=.16;
  box(.118,.075,.74,color,a*.375,.65,-.04,c);box(.066,.31,.066,color,a*.345,.48,.26,c);
 }
 return c;
}
export const CIT_PLAQUE_LINES=['HEADQUARTERS','COUNSELORS IN TRAINING'];
export function mountCITPlaque(T,{deck,mesh,box,spec}){
 const w=1.31,h=.365,x=spec.width*.23,y=spec.height+.944,z=spec.depth+.02;
 const plaque=box(w,h,.039,'#373c2e',x,y,z,deck);plaque.name=CIT_PLAQUE_LINES.join(' / ');
 const canvas=document.createElement('canvas');canvas.width=640;canvas.height=180;
 const c=canvas.getContext('2d');if(!c)return plaque;
 const g=c.createLinearGradient(0,0,640,180);g.addColorStop(0,'#303526');g.addColorStop(.46,'#555742');g.addColorStop(1,'#383a2d');
 c.fillStyle=g;c.fillRect(0,0,640,180);
 c.strokeStyle='#a9a896';c.lineWidth=6;c.strokeRect(5,5,630,170);
 c.strokeStyle='#74786b';c.lineWidth=2;c.strokeRect(11,11,618,158);
 let state=2893;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<6400;i++){
  const a=rnd(),x=3+rnd()*634,y=3+rnd()*174,r=rnd()*1.9;
  c.fillStyle=a<.54?'rgba(207,207,173,.24)':a<.77?'rgba(124,95,62,.29)':'rgba(18,23,19,.26)';
  c.fillRect(x,y,r,r*.9);
 }
 for(const x of [18,622])for(const y of [19,161]){
  c.beginPath();c.arc(x,y,4.1,0,6.3);c.fillStyle='#3c392f';c.fill();c.strokeStyle='#88755b';c.stroke();
 }
 c.textAlign='center';c.textBaseline='middle';c.lineWidth=2.4;
 for(const [i,line] of CIT_PLAQUE_LINES.entries()){
  c.font=i?'38px Georgia':'58px Georgia';const t=i===0?60:127;
  c.fillStyle='#242820';c.fillText(line,321,t+2,588);c.fillStyle='#d1cfb7';c.fillText(line,320,t,588);
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
 const face=mesh(new T.PlaneGeometry(w-.008,h-.008),new T.MeshBasicMaterial({map:tex,toneMapped:false}),x,y,z+.023,deck);
 face.name='Readable engraved CIT plaque';face.userData.softDecal=.64;
 return plaque;
}
