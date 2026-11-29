// A small varnished camp chair for Bailey's picker scene. The seat datum is
// (0,.38,0), the grip datum is (0,.820,-.318), and the chair faces +Z.
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';

export function makePickerChair(T){
 const chair=new T.Group();chair.name='Bailey camp chair';
 const makeMat=color=>new T.MeshStandardMaterial({color,roughness:.64,metalness:0});
 const honey=makeMat(0xb8804f),cream=makeMat(0xc69662),edge=makeMat(0x91613f),teal=makeMat(0x416764);
 const cache=new Map();
 function board(name,w,h,d,r,mat,x,y,z){
  const key=[w,h,d,r].join();
  if(!cache.has(key))cache.set(key,new RoundedBoxGeometry(w,h,d,1,r));
  const o=new T.Mesh(cache.get(key),mat);
  o.name=name;o.position.set(x,y,z);
  o.castShadow=true;o.receiveShadow=true;o.userData.softStarterSurface=true;
  chair.add(o);return o;
 }
 function beam(name,a,b,w,d,mat,hInset=0){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),span=end.clone().sub(start);
  const mid=start.clone().addScaledVector(span,.5);
  const o=board(name,w,span.length()+hInset,d,Math.min(w,d)*.28,mat,...mid.toArray());
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),span.normalize());
  return o;
 }
 // The slats are individually readable at full size but share geometry.
 // Their softly rounded edges and subtle tint changes give the seat depth.
 for(let i=0;i<4;i++)board('Rounded cedar seat slat',.70,.055,.144,.016,i%2?cream:honey,0,.3525,(i-1.5)*.153);
 for(const side of [-1,1]){
  board('Cedar seat support',.048,.092,.568,.014,edge,side*.281,.300,0);
  beam('Splayed front leg',[side*.316,.023,.242],[side*.274,.334,.211],.051,.051,honey);
  beam('Raked back upright',[side*.307,.023,-.255],[side*.276,.815,-.318],.054,.048,honey);
  beam('Side stretcher',[side*.302,.136,-.247],[side*.302,.136,.238],.041,.038,edge);
  for(const z of [.242,-.255])board('Flat cedar shoe',.059,.033,.056,.009,edge,side*(z>0?.316:.307),.0165,z);
 }
 board('Rear cross stretcher',.595,.039,.041,.012,honey,0,.136,-.224);
 board('Backrest lower frame',.601,.061,.047,.017,edge,0,.490,-.292);
 for(const x of [-.174,0,.174]){
  const slat=board('Curved-edge back slat',.128,.246,.034,.015,cream,x,.615,-.306);
  slat.rotation.x=-.056;
 }
 // A real open handhold above the slats; the marker is kept off the mesh
 // so a picker animation can grip the center precisely.
 board('Graspable cedar crest rail',.631,.059,.057,.022,honey,0,.820,-.318);
 board('Small teal crest inlay',.120,.020,.010,.004,teal,0,.820,-.287);
 const grip=new T.Object3D();grip.name='Bailey chair handle';grip.position.set(0,.820,-.318);chair.add(grip);
 return chair;
}
