// One continuous sleeve over the articulated town elbow. The wrist and grip
// are the only skin surfaces below the shoulder on these long-sleeve roles.
export function fitTownSleeves(T,rig){
 const updates=[];
 for(const [i,arm] of (rig.arms??[]).entries()){
  const sign=i?1:-1,elbow=arm.getObjectByName(i?'Chibi right elbow':'Chibi left elbow');
  const upper=arm.getObjectByName('Modern long sleeve upper'),lower=elbow?.getObjectByName('Modern long sleeve lower');
  const inner=arm.getObjectByName('Chibi constant-volume upper arm'),wrist=elbow?.getObjectByName('Chibi constant-volume lower arm');
  if(!upper||!lower||!inner||!wrist)continue;
  upper.visible=false;lower.visible=false;inner.visible=false;
  wrist.position.y=-.204;wrist.scale.set(.91,.28,.91);
  // Upper profile is arm-local, lower profile is elbow-local. An intermediate
  // ring follows halfway between the two frames to round the moving hinge.
  const rings=[
   [-.104,.009,.068,.071,0],[-.145,.024,.070,.072,0],[-.180,.038,.064,.067,0],
   [0,0,.061,.064,.5],[-.043,0,.060,.063,1],[-.100,0,.057,.060,1],[-.145,0,.053,.055,1],[-.184,0,.046,.047,1]
  ];
  const n=16,verts=new Float32Array(rings.length*n*3),ix=[];
  for(let j=0;j<rings.length-1;j++)for(let k=0;k<n;k++){
   const a=j*n+k,b=j*n+(k+1)%n,c=a+n,d=b+n;ix.push(a,c,d,a,d,b);
  }
  const geometry=new T.BufferGeometry();
  const attr=new T.BufferAttribute(verts,3).setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',attr);geometry.setIndex(ix);
  const cloth=new T.Mesh(geometry,upper.material);cloth.name='Continuous town sleeve';cloth.frustumCulled=false;
  cloth.userData.softStarterSurface=true;arm.add(cloth);
  const v=new T.Vector3(),q=new T.Quaternion(),identity=new T.Quaternion();
  let previous=Infinity;
  updates.push(()=>{
   const turn=elbow.rotation.x;
   if(Math.abs(previous-turn)<.002)return;
   previous=turn;elbow.updateMatrix();
   for(const [j,[y,x,rx,rz,frame]] of rings.entries()){
    if(frame===.5)q.copy(identity).slerp(elbow.quaternion,.5);
    for(let k=0;k<n;k++){
     const a=k*2*Math.PI/n;v.set(x*sign+Math.sin(a)*rx,y,Math.cos(a)*rz);
     if(frame===.5)v.applyQuaternion(q).add(elbow.position);
     else if(frame===1)v.applyMatrix4(elbow.matrix);
     const h=(j*n+k)*3;verts[h]=v.x;verts[h+1]=v.y;verts[h+2]=v.z;
    }
   }
   attr.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
  });
 }
 const update=()=>updates.forEach(fn=>fn());update();return update;
}
