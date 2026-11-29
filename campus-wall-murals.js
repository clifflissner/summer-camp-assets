// Add art to the inner surface of three roof bays, not to the glazing or fixtures.
export const CAMPUS_MURALS=Object.freeze([
 {title:'Lake and Pines',file:'lake-and-pines.svg',side:1,bay:3,y:4.53,w:2.35,h:2.68},
 {title:'College Field',file:'college-field.svg',side:-1,bay:4,y:4.04,w:2.34,h:2.51},
 {title:'Fir and Firelight',file:'fir-and-firelight.svg',side:-1,bay:1,y:5.37,w:2.34,h:2.56}
]);
export function paintCampusWalls(T,shell,{width,height,depth}){
 const loader=globalThis.document?.createElementNS?new T.TextureLoader():null;
 const slope=Math.atan2(height,width/2),sin=Math.sin(slope),cos=Math.cos(slope);
 for(const {title,file,side,bay,y,w,h} of CAMPUS_MURALS){
  const inward=new T.Vector3(-side*sin,-cos,0);
  const u=new T.Vector3(0,0,side),v=new T.Vector3(-side*cos,sin,0);
  const art=loader?.load(new URL('./room-art/campus-murals/'+file,import.meta.url).href);
  if(art){art.colorSpace=T.SRGBColorSpace;art.anisotropy=4;}
  const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:art??null,transparent:true,opacity:.88,alphaTest:.025,depthWrite:false,visible:!!art,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
  p.name='Painted Campus mural · '+title;
  p.position.set(side*width*.5*(1-y/height),y,-depth*.5+(bay+.5)*depth/6).addScaledVector(inward,.072);
  p.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u,v,inward));
  p.userData.softDecal=.035;p.userData.softTextureOpacity=true;p.userData.campusMural=true;
  shell.add(p);
 }
}
