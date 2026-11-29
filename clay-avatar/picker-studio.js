// Fixed studio, shared by all picker cards; camera and exterior scene are
// independent. r187 folds the soft filter into PCFShadowMap.
export const STUDIO_KEY=3.10;
export function mountPickerStudio(T,scene){
 const target=new T.Object3D();target.position.set(0,1.04,0);scene.add(target);
 const key=new T.DirectionalLight(0xffddbd,STUDIO_KEY);key.name='Warm softbox key';key.position.set(-3.6,5.3,4.2);key.target=target;key.castShadow=true;
 key.shadow.mapSize.set(768,768);key.shadow.radius=3;
 key.shadow.normalBias=.019;key.shadow.bias=-.00026;key.shadow.intensity=.61;
 Object.assign(key.shadow.camera,{near:.45,far:11,left:-1.65,right:1.65,top:1.65,bottom:-1.65});key.shadow.camera.updateProjectionMatrix();
 const fill=new T.DirectionalLight(0xbad8ff,1.22);fill.name='Cool studio fill';fill.position.set(3.9,2.4,3.2);fill.target=target;
 const rim=new T.DirectionalLight(0xffe0be,2.45);rim.name='Hair and shoulder rim';rim.position.set(.95,3.6,-3.8);rim.target=target;
 const bounce=new T.HemisphereLight(0xdbe8ff,0xbb855b,.61);bounce.name='Soft sky-to-floor bounce';
 const cheer=new T.DirectionalLight(0xbde2ff,0);cheer.position.set(1.7,2.6,2.2);cheer.target=target;
 scene.add(key,fill,rim,bounce,cheer);
 scene.userData.pickerStudio=true;
 return {key,fill,rim,bounce,cheer};
}
export function setPickerRenderer(T,renderer){
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.055;
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap??T.PCFShadowMap;
}
export function setupPickerCasters(root){
 root.traverseVisible(mesh=>{
  if(!mesh.isMesh)return;
  const m=mesh.material,name=mesh.name;
  const tiny=/iris|pupil|sclera|lid|catchlight|crease|freckle|blush|brow|mouth|smile|graphic|patch|embroidery|number|digit/i.test(name);
  mesh.castShadow=!tiny&&!m?.transparent&&!m?.isMeshBasicMaterial;
  mesh.receiveShadow=!tiny&&!m?.isMeshBasicMaterial;
 });
}
