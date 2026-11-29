// A shared rest-space tailoring pass for the oval torso shells. It bends
// shirt, collar, trim and decals together, never the face, pose or leg rig.
export const SHOULDER_FIT=Object.freeze({x:.202,y:1.231});
const s=x=>{const y=Math.max(0,Math.min(1,x));return y*y*(3-2*y);};
export function fitTorsoPoint(p){
 const {x,y,z}=p,edge=Math.abs(x);
 const chest=s((y-.90)/.22)*(1-s((y-1.25)/.10));
 const hem=1-s((y-.768)/.15);
 const collar=s((y-1.285)/.105)*(1-s((edge-.085)/.10));
 const shoulder=s((y-1.143)/.177)*(1-s((y-1.375)/.070))*s((edge-.079)/.186);
 p.x=x*(.821-.026*chest+.090*hem+.159*collar);
 p.z=z*(1-.053*chest-.023*shoulder);
 // Round off the upper front/back where the shell reaches the neckline.
 // The collar opening itself stays high; depth is eased rather than cut into a shelf.
 const crown=s((y-1.24)/.12)*s((Math.abs(z)-.083)/.105);
 p.y=y-.063*shoulder-.028*crown;
 p.z*=1-.12*crown;
 // Ease the front of the clavicle into the neckline, not out into a shelf.
 const upper=s((y-1.215)/.10)*(1-s((y-1.345)/.069));
 const front=s((z-.044)/.091),side=1-.26*s((edge-.10)/.15);
 p.z-=Math.min(.028,Math.max(0,p.z-.044)*.265)*upper*front*side;
 return p;
}
export function makeTorsoTailor(T,torso){
 const done=new WeakSet(),forward=new T.Matrix4(),inverse=new T.Matrix4(),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
 const traverse=mesh=>{
  if(!mesh.isMesh||done.has(mesh))return;
  done.add(mesh);forward.identity();
  for(let p=mesh;p&&p!==torso;p=p.parent){p.updateMatrix();forward.premultiply(p.matrix);}
  inverse.copy(forward).invert();
  const g=mesh.geometry=mesh.geometry.clone(),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(forward);
   fitTorsoPoint(v).applyMatrix4(inverse);p.setXYZ(i,v.x,v.y,v.z);
  }
  p.needsUpdate=true;g.computeVertexNormals();
  const ring=g.type==='LatheGeometry'?g.parameters?.points?.length:0;
  if(ring){
   const n=g.attributes.normal;
   for(let i=0;i<ring;i++){
    const j=p.count-ring+i;
    if(a.fromBufferAttribute(p,i).distanceToSquared(b.fromBufferAttribute(p,j))>1e-7)continue;
    a.fromBufferAttribute(n,i).add(b.fromBufferAttribute(n,j)).normalize();
    n.setXYZ(i,a.x,a.y,a.z);n.setXYZ(j,a.x,a.y,a.z);
   }
  }
  const cols=g.userData.fittedSeamColumns;
  if(cols){
   const n=g.attributes.normal;
   for(let i=0;i<p.count;i+=cols){
    const j=i+cols-1;
    a.fromBufferAttribute(n,i).add(b.fromBufferAttribute(n,j)).normalize();
    n.setXYZ(i,a.x,a.y,a.z);n.setXYZ(j,a.x,a.y,a.z);
   }
  }
  g.computeBoundingSphere();g.computeBoundingBox();
 };
 return (...items)=>{for(const item of items)if(item)item.traverse(traverse);};
}
