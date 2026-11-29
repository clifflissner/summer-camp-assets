// Garment colors come from Cliff's references. The marks are actual brand artwork,
// from the original catalog. The new campus-name designs are original lettering.
// See CAMPUS-SCHOOL-MARKS.md for provenance.
const LEGACY_CAMPUS_SCHOOLS=Object.freeze([
 {id:'colorado',name:'Colorado Buffaloes',garment:'Long-Sleeve Tee',color:'#2b2a2a',file:'colorado.png',ratio:384/281},
 {id:'miami',name:'Miami (Ohio) RedHawks',garment:'Crewneck',color:'#c8102e',file:'miami.png',ratio:220/163},
 {id:'penn',name:'Penn Quakers',garment:'Tee',color:'#772b39',file:'penn.png',ratio:338/384},
 {id:'illinois',name:'Illinois Fighting Illini',garment:'Crewneck',color:'#e3632c',file:'illinois.svg',ratio:242/350},
 {id:'ohio-state',name:'Ohio State Buckeyes',garment:'Crewneck',color:'#bfbab5',file:'ohio-state.png',ratio:265/260},
 {id:'wisconsin',name:'Wisconsin Badgers',garment:'Hoodie',color:'#c9c8c4',file:'wisconsin.png',ratio:228/294},
 {id:'indiana',name:'Indiana Hoosiers',garment:'Crewneck',color:'#c4beb9',file:'indiana.svg',ratio:28/34},
 {id:'arizona',name:'Arizona Wildcats',garment:'Crewneck',color:'#15284c',file:'arizona.png',ratio:380/371},
 {id:'texas',name:'Texas Longhorns',garment:'Hoodie',color:'#ebe0cc',flag:'#bf5700',file:'texas.svg',ratio:255/129.16},
 {id:'south-carolina',name:'South Carolina Gamecocks',garment:'Crewneck',color:'#d4c5c4',flag:'#73000a',file:'south-carolina.png',ratio:344/380},
].map(Object.freeze));
export const CAMPUS_NAME_HOODIES=Object.freeze([
 {id:'harvard',name:'Harvard',garment:'Hoodie',color:'#86283d',file:'harvard-campus-type.svg',ratio:2,ink:'#ffeac6',print:Object.freeze(['HARVARD'])},
 {id:'yale',name:'Yale',garment:'Hoodie',color:'#203b68',file:'yale-campus-type.svg',ratio:2,ink:'#ffeac6',print:Object.freeze(['YALE'])},
 {id:'michigan',name:'Michigan',garment:'Hoodie',color:'#263951',file:'michigan-campus-type.svg',ratio:2,ink:'#ffeac6',print:Object.freeze(['MICHIGAN'])},
 {id:'stanford',name:'Stanford',garment:'Hoodie',color:'#8a323c',file:'stanford-campus-type.svg',ratio:2,ink:'#ffeac6',print:Object.freeze(['STANFORD'])},
 {id:'spelman',name:'Spelman College',garment:'Hoodie',color:'#355c8d',file:'spelman-campus-type.svg',ratio:2,ink:'#ffeac6',print:Object.freeze(['SPELMAN'])},
].map(Object.freeze));
export const CAMPUS_SCHOOLS=Object.freeze([...LEGACY_CAMPUS_SCHOOLS,...CAMPUS_NAME_HOODIES]);
export const schoolMarkUrl=school=>new URL('./room-art/school-marks/'+school.file,import.meta.url).href;
export function mountSchoolMarks(T,scene){
 const textures=new Map();
 return (school,x,y,z,side)=>{
  if(!school)return;
  if(!textures.has(school.id)){
   const map=globalThis.document?.createElementNS?new T.TextureLoader().load(schoolMarkUrl(school)):null;
   if(map)map.colorSpace=T.SRGBColorSpace;
   textures.set(school.id,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,alphaTest:.09,visible:!!map}));
  }
  const width=Math.min(.265,.220*school.ratio),height=width/school.ratio;
  const art=new T.Mesh(new T.PlaneGeometry(width,height),textures.get(school.id));
  art.name=school.name+(school.print?' campus lettering':' authentic chest mark');
  art.position.set(x-side*.051,y+.004,z);
  art.rotation.y=-side*Math.PI/2;
  art.userData.softDecal=.05;
  scene.add(art);
 };
}
