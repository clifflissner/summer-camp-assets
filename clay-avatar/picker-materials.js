import {CAMPER_SKIN,CAMPER_HAIR,CAMPER_EYE} from './camper-finish.js?v=164';
// Material remap for the separate picker preview rig. Never mutate source
// materials or add physical layers/draw calls to the playable camper.
const skinLabel=/\bwarm skin\b|\bskin (?:under|between)\b|\b(?:slender|camper) neck\b|\bshoulder skin\b|\bshoulder under\b|\bear rim\b|\bear bowl\b|\bbutton nose\b|tone-matched blush|\bsoft freckle\b|camper lower lid/;
const eyeLabel=/^(?:camper (?:warm sclera|iris|pupil)|zoe blue limbal ring)$/;
const hairLabel=/hairline shell|base hair cap|camper haircut:|bailey (?:center-part scalp panel|flowing honey-blonde lock)|(?:hair|pony) strand/;
const clothLabel=/hoodie|sweatshirt|crewneck|\bfleece\b|\bsleeve\b|\btrousers\b|\bpajamas\b|cargo pants|black cargos|\bjersey\b|\bpuffer\b|\bshirt\b|\bwaistband\b|\bknit collar\b|\bdrawstring backpack\b/;
const artLabel=/logo|graphic|lettering|smiley|catchlight|small smile highlight|glasses|braided clip|hair clip|earring|\bhoops\b/;
const ancestry=(node)=>{let names='';for(let p=node;p;p=p.parent){if(p.name)names+=' '+p.name.toLowerCase();}return names;};
const typeFor=(node,name,path,skin,cloth,mat)=>{
 if(artLabel.test(path)||!mat?.isMeshStandardMaterial)return null;
 if(eyeLabel.test(name)||/glancing iris/.test(path))return 'eye';
 if(hairLabel.test(path))return 'hair';
 if(skinLabel.test(name)||skin.has(mat)||node.userData.softPortraitSkin)return 'skin';
 if(clothLabel.test(path)||cloth.has(mat))return 'fabric';
 return null;
};
export function stylePickerMaterials(T,root){
 const meshes=[],skin=new Set(),cloth=new Set(),restorers=[],cache=new Map();
 root.traverse(node=>{
  if(!node.isMesh||!node.material)return;
  const name=node.name.toLowerCase(),path=ancestry(node),mats=Array.isArray(node.material)?node.material:[node.material];
  meshes.push({node,name,path,mats});
  for(const m of mats){
   if(skinLabel.test(name)||node.userData.softPortraitSkin)skin.add(m);
   if(clothLabel.test(path)&&!artLabel.test(path))cloth.add(m);
  }
 });
 const animateMaterial=(source,type,haveUV)=>{
  let styles=cache.get(source);
  if(!styles){styles=new Map();cache.set(source,styles);}
  const aniso=type==='hair'&&haveUV, key=aniso?'hairAniso':type;
  if(styles.has(key))return styles.get(key);
  const m=new T.MeshPhysicalMaterial();
  if(source.isMeshPhysicalMaterial)m.copy(source);
  else T.MeshStandardMaterial.prototype.copy.call(m,source);
  // Standard.copy resets defines to STANDARD; the new shader remains physical.
  m.defines={...m.defines,STANDARD:'',PHYSICAL:''};
  const zoe=source.userData.zoeFinish;
  if(type==='skin'&&zoe!=='porcelain'){
   Object.assign(m,CAMPER_SKIN);
   m.sheenColor.copy(m.color).lerp(new T.Color('#f1ac87'),.37);
   if(m.name==='Warm skin'||m.emissiveIntensity>0)m.emissiveIntensity=Math.min(m.emissiveIntensity,.085);
  }else if(type==='hair'){
   Object.assign(m,CAMPER_HAIR);
   m.anisotropy=aniso?.22:0;m.anisotropyRotation=Math.PI*.5;
  }else if(type==='eye'){
   Object.assign(m,CAMPER_EYE);
  }else if(type==='fabric'){
   m.roughness=.85;m.sheen=.6;m.sheenRoughness=.86;m.clearcoat=.015;m.clearcoatRoughness=.75;
   m.sheenColor.copy(m.color).lerp(new T.Color('#fff4e1'),.25);
  }
  styles.set(key,m);
  return m;
 };
 for(const {node,name,path,mats} of meshes){
  const colors=mats.map(mat=>{
   const type=typeFor(node,name,path,skin,cloth,mat);
   if(!type)return mat;
   const uv=node.geometry?.attributes?.uv;
   return animateMaterial(mat,type,!!uv&&uv.count===node.geometry.attributes.position?.count);
  });
  if(colors.every((m,i)=>m===mats[i]))continue;
  const remapped=Array.isArray(node.material)?colors:colors[0];
  node.material=remapped;
  // The continuous-sleeve rig assigns its active garment material during pose.
  // Restore just these known overrides without walking the hierarchy per frame.
  if(/continuous camper sleeve|full sleeve below right shoulder|continuous varsity arm/.test(name))restorers.push([node,remapped]);
 }
 return ()=>{for(const [node,m] of restorers)if(node.material!==m)node.material=m;};
}
