// One quiet mist ring marks a working portal, not every decorative door.
export function mountDoorGlow(T,{stage,doors,floorAt,usable}){
 const canvas=document.createElement('canvas');canvas.width=192;canvas.height=256;
 const g=canvas.getContext('2d');if(!g)return {update(){}};
 const fog=(x,y,r,a)=>{
  const f=g.createRadialGradient(x,y,1,x,y,r);
  f.addColorStop(0,'rgba(252,239,208,'+a+')');f.addColorStop(.42,'rgba(216,214,255,'+a*.57+')');f.addColorStop(1,'rgba(180,170,252,0)');
  g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2);
 };
 for(const side of [-1,1])for(let i=0;i<9;i++)fog(96+side*(69+4*Math.sin(i*1.3)),37+i*23,24+i%3*3,.28+i%2*.08);
 for(let i=0;i<7;i++)fog(33+i*21,237+3*Math.cos(i),25,.22);
 for(let i=0;i<7;i++)fog(32+i*21,31-9*Math.sin(i/6*Math.PI),23,.28);
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
 const refs=doors.flatMap(d=>d.rear?[d,d.rear]:[d]).map(d=>{
  const [x,z]=d.point(0,.46),height=d.id==='gear'?2.92:2.68;
  const w=Math.max(1.43,Math.min(3.22,d.lane*2+.88));
  const mat=new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.64,depthWrite:false});
  const o=new T.Mesh(new T.PlaneGeometry(w,height),mat);
  o.name='Usable entrance mist · '+d.id+(d.tag?' '+d.tag:'');
  o.position.set(x,floorAt(x,z)+height/2,z);o.rotation.y=d.yaw;o.userData.softTextureOpacity=true;
  o.userData.softDecal=.16;o.renderOrder=4;o.visible=false;stage.add(o);
  return {d,x,z,o,mat};
 });
 return {update(x,z,t,reduced){
  for(const q of refs){
   const dist=Math.hypot(q.x-x,q.z-z);
   q.o.visible=dist<26&&usable(q.d);
   if(q.o.visible)q.mat.opacity=(reduced?.72:.69+.11*Math.sin(t*1.4))*(dist>20?(26-dist)/6:1);
  }
 }};
}
