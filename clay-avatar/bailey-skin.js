import {BAILEY_SLEEVE_TOP,baileyLipY} from './camper-sleeve.js?v=191';
// A continuous skin surface under Bailey's angled neckline. There is no
// separate clavicle tube, chest bulb or shoulder ball to shade as a seam.
// Under the sloping sleeve opening, tuck only the outer upper-arm skin
// radially inside the fabric. Leave the visible shoulder/neck untrimmed.
export function baileySleeveTuck(x,y,z,shoulderWeight){
 const sat=t=>Math.max(0,Math.min(1,t)),sm=t=>{t=sat(t);return t*t*(3-2*t);};
 const r=Math.hypot(x,z/.87);
 const opening=BAILEY_SLEEVE_TOP+baileyLipY(r>.001?x/r:0);
 // Full shoulder above the lip, nearly flush at the lip, and a gentle
 // inset only under it. Match the sleeve's curve throughout the pose.
 const atLip=sm((opening-y+.020)/.048);
 const below=sm((opening-y+.003)/.055);
 const limit=.065-.017*below;
 return r>limit?1-atLip*shoulderWeight*(1-limit/r):1;
}
export function makeBaileySkin(T,torso,arm,material,garment,sewn=false){
 const rows=[
 // y, covered width, bare width, front and back depths
 [1.113,0,0,0,0],[1.134,.165,.177,.081,.083],[1.179,.190,.196,.094,.091],
 [1.218,.198,.217,.099,.094],[1.240,.196,.222,.100,.095],
 [1.258,.190,.221,.101,.095],[1.281,.179,.211,.101,.093],
 [1.303,.162,.193,.098,.090],[1.323,.143,.167,.091,.084],
 [1.342,.116,.137,.079,.074],[1.358,.094,.110,.072,.070],
 [1.373,.078,.089,.067,.069],[1.407,.071,.072,.065,.067],
 [1.466,.075,.075,.068,.070],[1.511,.076,.076,.071,.072],
 [1.536,.057,.057,.058,.061],[1.548,0,0,0,0]
 ];
 const n=52,m=48,tri=[],rest=[],weights=[],p=new T.BufferAttribute(new Float32Array((n+1)*(m+1)*3),3).setUsage(T.DynamicDrawUsage);
 const curve=new T.CatmullRomCurve3(rows.map(([y,l,r,f])=>new T.Vector3(y,l,r)),false,'catmullrom',.44);
 const depths=new T.CatmullRomCurve3(rows.map(([y,l,r,f,b])=>new T.Vector3(y,f,b)),false,'catmullrom',.44);
 const v=new T.Vector3(),q=new T.Vector3(),smooth=T.MathUtils.smoothstep;
 // Fit the skin core to the actual tailored sweatshirt, not its unshaped
 // construction profile. Where the fabric covers it, recess the skin so a
 // lit ridge cannot punch through the chest just below the bare shoulder.
 const cloth=garment&&new T.Mesh(garment.geometry,garment.material);
 if(cloth){cloth.position.copy(garment.position);cloth.quaternion.copy(garment.quaternion);cloth.scale.copy(garment.scale);cloth.updateMatrixWorld(true);}
 const ray=new T.Raycaster(),origin=new T.Vector3(),direction=new T.Vector3();
 const restInverse=new T.Matrix4().makeTranslation(-arm.position.x,-arm.position.y,-arm.position.z);
 for(let j=0;j<=n;j++){
  curve.getPoint(j/n,v);depths.getPoint(j/n,q);
  const [y,left,right]=v.toArray(),[,front,back]=q.toArray();
  for(let i=0;i<=m;i++){
   const a=i/m*2*Math.PI,c=Math.cos(a),s=Math.sin(a),x=c*Math.max(0,c<0?right:left);
   // Round the exposed cap back toward the upper-arm center. The old
   // broad skin profile emerged like a separate ledge above the sleeve.
   const cap=smooth(-x,.112,.238)*(1-smooth(y,1.267,1.362));
   let z=s*Math.max(0,s>0?front:back)*(1-(s>0?.41:.21)*cap);
   if(cloth&&y<1.36&&Math.abs(z)>.003){
    const d=Math.sign(z);ray.set(origin.set(x,y,d),direction.set(0,0,-d));
    const hit=ray.intersectObject(cloth)[0];
    if(hit&&hit.distance<1)z=d*Math.min(Math.abs(z),Math.max(.002,1-hit.distance-.013));
   }
   const k=j*(m+1)+i;
   rest.push(x,y,z);
   // The exposed shoulder stays tied to the clavicle. Only the part
   // hidden under the neckline follows the upper-arm rotation fully.
   const neckline=1.310+.23*(x+.078);
   const seam=smooth(y,neckline-.025,neckline+.025);
   weights.push(smooth(-x,.119,.232)*(1-smooth(y,1.264,1.357))*(sewn?1-.79*seam:1));
   if(j<n&&i<m){const b=k+m+1;tri.push(k,b,k+1,k+1,b,b+1);}
  }
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',p);geometry.setIndex(tri);
 const mesh=new T.Mesh(geometry,material);mesh.name='Bailey centered vertical neck';mesh.userData.continuousBareShoulder=true;
 mesh.userData.claySurface=true;mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;mesh.visible=false;torso.add(mesh);
 const normalA=new T.Vector3(),normalB=new T.Vector3(),pose=new T.Matrix4(),toArm=new T.Matrix4(),local=new T.Vector3();
 function update(){
  if(!mesh.visible)return;
  arm.updateMatrix();pose.multiplyMatrices(arm.matrix,restInverse);toArm.copy(arm.matrix).invert();
  for(let i=0;i<p.count;i++){
   v.fromArray(rest,i*3);q.copy(v).applyMatrix4(pose);v.lerp(q,weights[i]);
   const skinX=rest[i*3],skinY=rest[i*3+1],skinEdge=1.310+.23*(skinX+.078);
   const out=smooth(-skinX,.136,.217)*(1-smooth(skinY,1.305,1.351))*
    (sewn?1-smooth(skinY,skinEdge-.026,skinEdge+.003):1);
   if(out>0){
    local.copy(v).applyMatrix4(toArm);
    const tuck=baileySleeveTuck(local.x,local.y,local.z,out);
    local.x*=tuck;local.z*=tuck;v.copy(local).applyMatrix4(arm.matrix);
   }
   if(sewn){
    const neckline=1.310+.23*(v.x+.078);
    const bent=smooth(-arm.rotation.x,.42,1.1);
    const inside=(1-smooth(v.y,neckline-.032,neckline+.009+.010*bent))*smooth(-v.x,.12,.216);
    // Only the hidden margins taper. The exposed clavicle and neck keep
    // their full width while the sewn raglan flexes over a bent arm.
    v.x+=(.047+.018*bent)*inside;v.z*=1-(.26+.15*bent)*inside;
   }
   p.setXYZ(i,v.x,v.y,v.z);
  }
  p.needsUpdate=true;geometry.computeVertexNormals();
  const normal=geometry.attributes.normal;
  for(let j=1;j<n;j++){
   const l=j*(m+1),r=l+m;
   normalA.fromBufferAttribute(normal,l).add(normalB.fromBufferAttribute(normal,r)).normalize();
   normal.setXYZ(l,...normalA.toArray());normal.setXYZ(r,...normalA.toArray());
  }
  normal.needsUpdate=true;geometry.computeBoundingSphere();
 }
 return {mesh,update};
}
