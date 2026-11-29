// Static cross-sections of the dressed torso. During sprinting, keep fabric
// that belongs behind the shirt inside it, without touching the exposed calf.
const TAU=Math.PI*2,COLS=24,ROWS=20,LOW=.64,HIGH=1.016;
const mix=(a,b,t)=>a+(b-a)*t;
const unit=x=>Math.max(0,Math.min(1,x));
export function fitTrouserClearance(T,torso,items){
 const shells=[];
 for(const item of items){
  if(!item?.visible)continue;
  let showing=true;
  for(let parent=item.parent;parent&&parent!==torso;parent=parent.parent)showing&&=parent.visible;
  if(showing)item.traverseVisible(o=>{if(o.isMesh)shells.push(o);});
 }
 if(!shells.length)return null;
 const r=new T.Raycaster(),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
 const inverse=new T.Matrix4(),forward=new T.Matrix4(),table=new Float32Array((ROWS+1)*COLS);
 torso.updateWorldMatrix(true,true);
 for(let j=0;j<=ROWS;j++)for(let k=0;k<COLS;k++){
  const y=mix(LOW,HIGH,j/ROWS),angle=k/COLS*TAU,x=Math.cos(angle),z=Math.sin(angle);
  a.set(x,y,z);b.set(0,y,0);torso.localToWorld(a);torso.localToWorld(b);b.sub(a);
  r.far=b.length();r.set(a,b.normalize());
  const hit=r.intersectObjects(shells,false)[0];
  if(hit){torso.worldToLocal(hit.point);table[j*COLS+k]=Math.hypot(hit.point.x,hit.point.z);}
 }
 return {
  prepare(){
   torso.updateMatrix();
   forward.copy(torso.matrix);inverse.copy(forward).invert();
  },
  fit(p,_t,minY=.49){
   // These are root-space posed leg vertices, not world-space avatar points.
   if(p.y<minY||p.y>1.14)return;
   v.copy(p).applyMatrix4(inverse);
   if(v.y<LOW||v.y>HIGH)return;
   const radius=Math.hypot(v.x,v.z);
   if(radius<.076)return;
   const angle=((Math.atan2(v.z,v.x)/TAU+1)%1)*COLS,u=Math.floor(angle),next=(u+1)%COLS;
   const f=angle-u,q=unit((v.y-LOW)/(HIGH-LOW))*ROWS,row=Math.min(ROWS-1,Math.floor(q)),w=q-row;
   const lu=table[row*COLS+u],lv=table[row*COLS+next],hu=table[(row+1)*COLS+u],hv=table[(row+1)*COLS+next];
   const lo=lu&&lv?mix(lu,lv,f):lu||lv,hi=hu&&hv?mix(hu,hv,f):hu||hv;
   if(!lo&&!hi)return;
   const overlap=lo&&hi?1:lo?(1-w)**.32:w**.32;
   // Taper around the boundary of the hem instead of changing an exposed leg.
   const limit=Math.max(.062,(lo&&hi?mix(lo,hi,w):lo||hi)-.026);
   if(radius>limit){
    const scale=mix(1,limit/radius,overlap);
    v.x*=scale;v.z*=scale;
    p.copy(v).applyMatrix4(forward);
   }
  }
 };
}
