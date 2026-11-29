// Separate horizontal shoulder bridge. Its outer end alone follows the arm.
const sat=x=>Math.max(0,Math.min(1,x)),s=x=>{const t=sat(x);return t*t*(3-2*t);};
export function makeBaileyShoulder(T,torso,arm,skin,side=-1,cover=false){
 // The anchor run stays at the base of the vertical neck. Only the outer
 // shoulder curls down into the moving sleeve, well away from the neck.
 const base=[
  {x:.016,y:1.302,z:.012,a:.001,b:.001},
  {x:-.038,y:1.302,z:.012,a:.047,b:.071},
  {x:-.093,y:1.302,z:.010,a:.052,b:.082},
  {x:-.146,y:1.302,z:.006,a:.054,b:.083},
  {x:-.179,y:1.307,z:.003,a:.052,b:.069},
  {x:-.207,y:1.285,z:.001,a:.054,b:.069},
  {x:-.217,y:1.234,z:.000,a:.059,b:.064},
  {x:-.210,y:1.177,z:0,a:.059,b:.058},
  {x:-.203,y:1.142,z:.005,a:.001,b:.001}
 ];
 const ANCHORS=side<0&&!cover?[
  {x:.022,y:1.323,z:.007,a:0,b:0},
  {x:-.031,y:1.321,z:.008,a:.046,b:.067},
  {x:-.080,y:1.321,z:.007,a:.051,b:.082},
  {x:-.124,y:1.320,z:.005,a:.051,b:.087},
  {x:-.164,y:1.315,z:.003,a:.055,b:.084},
  {x:-.195,y:1.298,z:.001,a:.061,b:.078},
  {x:-.212,y:1.268,z:0,a:.062,b:.071},
  {x:-.217,y:1.230,z:0,a:.061,b:.068},
  {x:-.218,y:1.187,z:.003,a:.056,b:.062},
  {x:-.214,y:1.144,z:.006,a:.049,b:.052},
  {x:-.210,y:1.117,z:.006,a:0,b:0}
 ]:base;
 const rows=44,sides=24,positions=[],indexes=[];
 const curve=new T.CatmullRomCurve3(ANCHORS.map(p=>new T.Vector3(p.x,p.y,p.z))),p=new T.Vector3(),tangent=new T.Vector3();
 const rest=[],armRest=new T.Vector3(arm.position.x,arm.position.y,arm.position.z);
 for(let j=0;j<=rows;j++){
  const u=j/rows,f=u*(ANCHORS.length-1),i=Math.min(ANCHORS.length-2,Math.floor(f)),t=s(f-i);
  curve.getPoint(u,p);curve.getTangent(u,tangent);
  const length=Math.hypot(tangent.x,tangent.y)||1,nx=-tangent.y/length,ny=tangent.x/length;
  const U=T.MathUtils.lerp(ANCHORS[i].a,ANCHORS[i+1].a,t),V=T.MathUtils.lerp(ANCHORS[i].b,ANCHORS[i+1].b,t);
  const follow=s((u-(side<0?.44:.56))/(side<0?.43:.38));
  for(let k=0;k<=sides;k++){
   const theta=k/sides*Math.PI*2,c=Math.cos(theta),r=c*U;
   const coordinates=new T.Vector3((p.x+nx*r)*-side,p.y+ny*r*(side<0||cover?1:.80)-(side<0||cover?0:.030*Math.max(0,(u-.25)/.75)),p.z+Math.sin(theta)*V*(side<0?1:cover?1.06:.58));
   rest.push({coordinates,local:coordinates.clone().sub(armRest),follow});
   positions.push(...coordinates.toArray());
   if(j<rows&&k<sides){
    const a=j*(sides+1)+k,b=a+sides+1;if(side<0)indexes.push(a,a+1,b,a+1,b+1,b);else indexes.push(a,b,a+1,a+1,b,b+1);
   }
  }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));geo.setIndex(indexes);
 const mesh=new T.Mesh(geo,skin);mesh.name=cover?'Bailey continuous covered shoulder fabric':(side<0?'Bailey horizontal right shoulder bridge':'Bailey covered left shoulder bridge');mesh.userData.claySurface=true;if(side<0&&!cover)mesh.userData.continuousBareShoulder=true;
 mesh.visible=false;mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;torso.add(mesh);
 const dst=geo.attributes.position,deformed=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();
 const update=()=>{
  if(!mesh.visible)return;
  arm.updateMatrix();
  for(let i=0;i<rest.length;i++){
   const {coordinates,local,follow}=rest[i];
   deformed.copy(local).applyMatrix4(arm.matrix).lerp(coordinates,1-follow);
   dst.setXYZ(i,deformed.x,deformed.y,deformed.z);
  }
  dst.needsUpdate=true;geo.computeVertexNormals();
  const n=geo.attributes.normal;
  for(let j=0;j<=rows;j++){
   const i=j*(sides+1),end=i+sides;
   a.fromBufferAttribute(n,i).add(b.fromBufferAttribute(n,end)).normalize();
   n.setXYZ(i,a.x,a.y,a.z);n.setXYZ(end,a.x,a.y,a.z);
  }
  geo.computeBoundingSphere();
 };
 return {mesh,update};
}
