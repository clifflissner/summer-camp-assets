// Route each cord over the actual rest garment shell. The bag and outfit
// share the torso transform, so this fit survives character motion.
export function fitCamperPackCords(T,bag,pouch,shells,shot,material,light,coveredSideOnly=false,tuckEnds=false){
 const lift=.012,radius=.008;
 for(const old of bag.children.filter(o=>o.userData.fittedPackCord)){old.geometry.dispose();old.removeFromParent();}
 const clamp=T.MathUtils.clamp,mix=T.MathUtils.lerp;
 for(const side of coveredSideOnly?[1]:[-1,1]){
  const p=[];
  const append=(a,b,targets=shells,extra=lift)=>{
   const v=new T.Vector3(...a),hit=shot(a,b,targets);
   if(hit)v.sub(hit).normalize().multiplyScalar(extra).add(hit);
   else v.lerp(new T.Vector3(...b),.57);
   p.push(v);
  };
  // Two embedded anchors at the upper and lower rear-side seams of the pouch.
  const tail=(x,y)=>append([x*side,y,-.49],[x*side,y,0],[pouch],-.007);
  tail(.068,1.244);
  const angles=Array.from({length:13},(_,i)=>2.46-i*(2.46-.92)/12);
  for(const [i,a] of angles.entries()){
   const x=side*mix(.106,.159,clamp(i/7,0,1));
   append([x,1.095+.39*Math.sin(a),.42*Math.cos(a)],[x,1.095,0]);
  }
  // Keep the run away from the center print and inward of the moving sleeves.
  for(const y of [1.225,1.18,1.135,1.09,1.047,1.008]){
   const x=side*mix(.159,.181,clamp((1.27-y)/.26,0,1));
   append([x,y,.42],[x,y,0]);
  }
  for(let j=1;j<=13;j++){
   const a=1.05+j*1.40/13,y=1.008-j*.006;
   append([side*Math.sin(a)*.45,y,.45*Math.cos(a)],[0,y,0],j>10?[...shells,pouch]:shells);
  }
  if(tuckEnds){
   append([.111*side,.949,-.49],[.111*side,.949,0],[pouch],.001);
   append([.101*side,.936,-.49],[.101*side,.936,0],[pouch],-.015);
  }else tail(.103,.936);
  // Degenerate neighbors can arise at an arc/chest junction on a flat garment.
  const path=new T.CatmullRomCurve3(p.filter((v,i)=>i===0||v.distanceToSquared(p[i-1])>1e-6));
  const mesh=new T.Mesh(new T.TubeGeometry(path,light?30:59,radius,light?5:8,false),material);
  mesh.name=(side<0?'Right':'Left')+' charcoal drawstring cord';
  mesh.userData.fittedPackCord=true;mesh.userData.shoulderClearance=lift;mesh.castShadow=false;mesh.receiveShadow=true;mesh.userData.noShadow=true;
  bag.add(mesh);
 }
}
