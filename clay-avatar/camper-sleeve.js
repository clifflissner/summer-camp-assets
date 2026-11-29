// One continuous clay sleeve, bound to both the shoulder and the elbow.
// The cuff remains a separate garment edge at the wrist.
export const BAILEY_SLEEVE_TOP=-.052;
export const baileyLipY=x=>.023*x+.006*(1-x*x);
const PROFILES={
 hoodie:[[.001,.066,.108,.110,.099,.085,.086,.087,.076,.061,.032],.87],
 cedar:[[.001,.063,.089,.090,.081,.076,.074,.077,.074,.061,.041],.86],
 cedarTee:[[.001,.073,.102,.116,.119,.117,.111,.106,.103,.102,.099],.90,.059,-.227],
 baileyCovered:[[.001,.057,.093,.100,.092,.084,.080,.079,.072,.057,.031],.87,.085],
 zoeDefined:[[.001,.071,.097,.095,.084,.077,.075,.074,.067,.055,.031],.80,.066],
 crew:[[.001,.061,.094,.100,.089,.080,.079,.079,.072,.057,.031],.86],
 puffer:[[.001,.075,.113,.129,.119,.105,.107,.105,.096,.070,.029],.88],
 cutout:[[.074,.084,.092,.091,.087,.085,.082,.080,.073,.061,.032],.87,BAILEY_SLEEVE_TOP],
 bare:[[.001,.056,.074,.071,.066,.058,.056,.052,.048,.045,.034],.89],
 legacy:[[.001,.065,.102,.108,.099,.088,.086,.086,.073,.060,.033],.88]
};
const sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>x*x*(3-2*x);
function sample(r,t){
 const q=t*(r.length-1),i=Math.min(r.length-2,Math.floor(q)),f=q-i;
 return r[i]+(r[i+1]-r[i])*smooth(f);
}
// Shared sleeve opening in shoulder-local space. Its curved lip drops
// gently on the exposed side instead of cutting a straight diagonal.
export function makeCamperSleeve(T,parent,{arm,elbow,material,profile='hoodie',side=1}){
 const rows=32,sides=18,upperY=.058,endY=-.451;
 const radiusAngles=Array.from({length:sides+1},(_,i)=>[Math.cos(i/sides*2*Math.PI),Math.sin(i/sides*2*Math.PI)]);
 const geo=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array((rows+1)*(sides+1)*3),3).setUsage(T.DynamicDrawUsage);
 geo.setAttribute('position',p);
 const idx=[],colors=[];
 for(let j=0;j<=rows;j++)for(let i=0;i<=sides;i++){
  const k=j*(sides+1)+i,h=k+sides+1;
  if(j<rows&&i<sides)idx.push(k,k+1,h,k+1,h+1,h);
  const shade=.973+.019*Math.cos((i%sides)*2.23+j*2.71);
  colors.push(shade,shade,shade);
 }
 geo.setIndex(idx);
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const mesh=new T.Mesh(geo,material);
 mesh.name='Continuous camper sleeve';mesh.userData.claySurface=true;
 mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;
 parent.add(mesh);
 const lowerMatrix=new T.Matrix4(),upperQ=new T.Quaternion(),lowerQ=new T.Quaternion(),frame=new T.Quaternion();
 const center=new T.Vector3(),lowerCenter=new T.Vector3(),point=new T.Vector3(),nl=new T.Vector3(),nr=new T.Vector3();
 function update(nextProfile=profile,nextMaterial=mesh.material){
  profile=nextProfile;
  if(nextMaterial!==mesh.material)mesh.material=nextMaterial;
  mesh.userData.softVertexPaint=!!nextMaterial.vertexColors;
  if(!mesh.visible)return;
  arm.updateMatrix();elbow.updateMatrix();
  lowerMatrix.multiplyMatrices(arm.matrix,elbow.matrix);
  upperQ.copy(arm.quaternion);lowerQ.multiplyQuaternions(upperQ,elbow.quaternion);
  const joint=elbow.position.y;
  const [radii,depth,top=upperY,end=endY]=PROFILES[profile]??PROFILES.legacy;
  const bend=Math.min(1,Math.abs(elbow.rotation.x)/1.55);
  for(let j=0;j<=rows;j++){
   const t=j/rows,y=top+(end-top)*t;
   // The broad blend distributes elbow curvature over real cloth, rather than
   // putting a pinch or a mismatch at the forearm pivot.
   const w=smooth(sat((joint+.115-y)/.23));
   center.set(0,y,0).applyMatrix4(arm.matrix);
   lowerCenter.set(0,y-joint,0).applyMatrix4(lowerMatrix);
   center.lerp(lowerCenter,w);
   const tuck=profile==='cutout'?0:(profile==='bare'?.010:.027)*(1-smooth(sat(t/.39)));
   center.x-=side*tuck;
   frame.copy(upperQ).slerp(lowerQ,w);
   const reach=Math.exp(-(((y-joint)/.09)**2));
   let radius=sample(radii,t)*(1-(profile==='cutout'?.046:.19)*(1-smooth(sat(t/.47))));
   if(profile==='cutout')radius+=.005*Math.sin(Math.PI*sat(t/.12));
   if(profile==='cedarTee')radius+=.005*Math.exp(-(((t-.958)/.046)**2));
   if(profile==='puffer'){
    const quilt=Math.exp(-((y+.071)**2)/.000081)+Math.exp(-((y+.151)**2)/.000081)+Math.exp(-((y+.333)**2)/.000081)+Math.exp(-((y+.384)**2)/.000081);
    radius-=Math.min(1,quilt)*.0045;
   }
   for(let i=0;i<=sides;i++){
    const [x,z]=radiusAngles[i];
    const inward=Math.max(0,z*-Math.sign(elbow.rotation.x));
    const fold=(profile==='puffer'?.0028:.0036)*bend*reach*.5*(1+Math.cos(i/sides*6*Math.PI+t*12));
    const fabricRadius=Math.max(.001,radius-fold*inward);
    // Slope the sleeve opening up on the torso side to continue
    // the neckline; ease to the ordinary arm profile before the elbow.
    const sleeveLip=profile==='cutout'?baileyLipY(x)*(1-smooth(sat(t/.29))):0;
    point.set(x*fabricRadius,sleeveLip,z*(fabricRadius*depth)*(1-.17*bend*inward*reach)).applyQuaternion(frame).add(center);
    p.setXYZ(j*(sides+1)+i,point.x,point.y,point.z);
   }
  }
  p.needsUpdate=true;geo.computeVertexNormals();
  const n=geo.attributes.normal;
  for(let j=0;j<=rows;j++){
   const k=j*(sides+1),h=k+sides;
   nl.fromBufferAttribute(n,k).add(nr.fromBufferAttribute(n,h)).normalize();
   n.setXYZ(k,nl.x,nl.y,nl.z);n.setXYZ(h,nl.x,nl.y,nl.z);
  }
  n.needsUpdate=true;
  geo.computeBoundingSphere();
 }
 update();
 return {mesh,update,setVisible(visible){mesh.visible=visible;}};
}
