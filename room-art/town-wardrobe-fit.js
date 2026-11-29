// Apparel follows the established rig; never changes its collision, foot plant, or choreography.
export function fitTownWardrobe(T,rig){
 const update=[];
 const v=new T.Vector3(),centers=[new T.Vector3(),new T.Vector3(),new T.Vector3()],tangent=new T.Vector3(),across=new T.Vector3(),depth=new T.Vector3(),dirA=new T.Vector3(),dirB=new T.Vector3();
 for(const arm of rig.arms){
  if(arm.getObjectByName('Continuous town sleeve'))continue;
  const bare=arm.getObjectByName('Chibi constant-volume upper arm');
  if(!bare)continue;
  // A short sleeve ends above the elbow. Keep the full exposed elbow/arm;
  // tuck only the hidden top of the skin capsule into the sleeve opening.
  bare.position.x=Math.sign(arm.position.x)*.035;
  bare.position.y=-.183;bare.scale.y=.77;
 }
 for(const {thigh,shin} of rig.legs){
  const pants=thigh.material;
  // Retain the old joint bind, but do not paint the overlapping bone caps.
  thigh.visible=false;shin.visible=false;
  for(const joint of [thigh,shin])for(const o of joint.children)if(o.isMesh)o.visible=false;
  const profile=[
   [0,.070,.069],[.21,.092,.083],[.56,.079,.075],[.84,.073,.073],
   [1,.072,.071],[1.18,.072,.071],[1.61,.067,.068],[1.90,.055,.059],[2.03,.052,.055]
  ];
  const n=14,verts=new Float32Array((profile.length*n+2)*3),ix=[];
  for(let j=1;j<profile.length;j++)for(let k=0;k<n;k++){
   const a=(j-1)*n+k,b=(j-1)*n+(k+1)%n,c=a+n,d=b+n;ix.push(a,c,d,a,d,b);
  }
  const last=(profile.length-1)*n,top=profile.length*n,bottom=top+1;
  for(let k=0;k<n;k++){const j=(k+1)%n;ix.push(top,k,j,bottom,last+j,last+k);}
  const geo=new T.BufferGeometry(),attr=new T.BufferAttribute(verts,3).setUsage(T.DynamicDrawUsage);
  geo.setAttribute('position',attr);geo.setIndex(ix);
  const cloth=new T.Mesh(geo,pants);cloth.name='Continuous town trouser leg';cloth.frustumCulled=false;
  cloth.userData.softStarterSurface=true;rig.group.add(cloth);
  // Pull centers from the real joint rotations, also when a scripted pose
  // updates them after the ordinary idle/walk pose.
  const kneeA=new T.Vector3(),kneeB=new T.Vector3(),current=new T.Vector3();
  const local=(bone,f,out)=>out.set(0,bone.scale.y*f,0).applyQuaternion(bone.quaternion).add(bone.position);
  update.push(()=>{
   local(thigh,.415,centers[0]);local(thigh,-.403,kneeA);
   local(shin,.403,kneeB);centers[1].copy(kneeA).lerp(kneeB,.5);local(shin,-.463,centers[2]);
   dirA.subVectors(centers[1],centers[0]).normalize();dirB.subVectors(centers[2],centers[1]).normalize();
   for(const [j,[u,x,z]] of profile.entries()){
    const part=u<=1?0:1,f=u-part;current.copy(centers[part]).lerp(centers[part+1],f);
    tangent.copy(dirA).lerp(dirB,Math.max(0,Math.min(1,(u-.76)/.48))).normalize();
    across.set(1,0,0).addScaledVector(tangent,-tangent.x).normalize();
    depth.crossVectors(tangent,across).normalize();
    for(let k=0;k<n;k++){
     const angle=k*2*Math.PI/n;
     v.copy(current).addScaledVector(across,Math.sin(angle)*x).addScaledVector(depth,Math.cos(angle)*z);
     attr.setXYZ(j*n+k,v.x,v.y,v.z);
    }
   }
   attr.setXYZ(top,centers[0].x,centers[0].y,centers[0].z);
   attr.setXYZ(bottom,current.x,current.y,current.z);
   attr.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();
  });
 }
 const refit=()=>update.forEach(fn=>fn());refit();return refit;
}
