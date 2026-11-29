import * as T from 'three';

// Static photo models on WebGL: join only compatible opaque meshes that share
// the exact material. Transparent glass, mapped plaques, per-instance shaders,
// animated parts and the Canvas painter's originals remain unmodified.
export function batchOpaqueArchitecture(group){
 group.updateWorldMatrix(true,true);
 const inv=group.matrixWorld.clone().invert(),buckets=new Map(),transform=new T.Matrix4(),normalMatrix=new T.Matrix3(),point=new T.Vector3();
 let original=0,batched=0;
 group.traverse(o=>{
  if(!o.isMesh)return;original++;
  const g=o.geometry,m=o.material;
  if(!o.visible||!m?.isMeshStandardMaterial||m.transparent||m.opacity!==1||m.map||m.vertexColors||o.isSkinnedMesh||o.isInstancedMesh||g.morphAttributes.position||!g.attributes.position||!g.attributes.normal)return;
  if(!buckets.has(m))buckets.set(m,[]);
  buckets.get(m).push(o);
 });
 for(const [material,objects] of buckets){
  if(objects.length<3)continue;
  const positions=[],normals=[],indices=[];
  for(const o of objects){
   const g=o.geometry,{position,normal}=g.attributes,base=positions.length/3;
   transform.multiplyMatrices(inv,o.matrixWorld);
   normalMatrix.getNormalMatrix(transform);
   for(let i=0;i<position.count;i++){
    point.fromBufferAttribute(position,i).applyMatrix4(transform);positions.push(point.x,point.y,point.z);
    point.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix);normals.push(point.x,point.y,point.z);
   }
   const invert=transform.determinant()<0;
   const ix=i=>base+(g.index?g.index.getX(i):i);
   for(let i=0;i<(g.index?.count??position.count);i+=3)indices.push(ix(i),ix(i+(invert?2:1)),ix(i+(invert?1:2)));
   o.removeFromParent();if(!o.userData.sharedGeometry)g.dispose();
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));g.setIndex(indices);g.computeBoundingSphere();
  group.add(new T.Mesh(g,material));batched+=objects.length-1;
 }
 return {original,drawables:original-batched};
}
