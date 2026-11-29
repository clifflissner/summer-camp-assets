// Main-world adapter: canonical Fitting Room art on the host's existing joints.
// The art kit never controls saves, game movement, gear ownership or collisions.
import {dressStarter} from './starter-avatar.js?v=long-finish1';
const softwareSpheres=new WeakMap();
export function wearCanonicalStarter(T,rig,{softwareLOD=false}={}){
 const {body,arms,legs}=rig;
 const bag=body.getObjectByName('Default drawstring bag'),bagWasVisible=bag?.visible;
 const beforeLeg=legs.map(({thigh,shin})=>[new Set(thigh.children),new Set(shin.children)]);
 const beforeArm=arms.map(a=>new Set(a.children));
 const gaze=dressStarter(T,rig);
 // Donor seam seal only on this opaque canonical avatar, never world meshes
 // or ink. Keep full detail in GPU rendering and any authored source.
 body.parent.traverseVisible(o=>{
  if(!o.isMesh||o.material.map||o.material.transparent||o.userData.softNoJoin)return;
  o.userData.softStarterSurface=true;
  const g=o.geometry,p=g.parameters;
  if(softwareLOD&&g.type==='SphereGeometry'&&p?.widthSegments>=20&&p?.heightSegments>=14){
   let lighter=softwareSpheres.get(g);
   if(!lighter){lighter=new T.SphereGeometry(p.radius,16,10,p.phiStart,p.phiLength,p.thetaStart,p.thetaLength);softwareSpheres.set(g,lighter);}
   o.geometry=lighter;
  }
 });
 if(bag)bag.visible=bagWasVisible;
 const sleeveDetails=arms.flatMap((a,i)=>a.children.filter(o=>!beforeArm[i].has(o)&&o.isMesh));
 const pantsDetails=legs.flatMap(({thigh,shin},i)=>[thigh,shin].flatMap((o,j)=>o.children.filter(a=>!beforeLeg[i][j].has(a)&&a.isMesh)));
 const clothing={
  capture:()=>[...sleeveDetails,...pantsDetails].map(o=>[o,o.visible]),
  underJacket(){for(const o of [...sleeveDetails,...pantsDetails])o.visible=false;}
 };
 const setSmile=gaze?.userData.setSmile;
 const setBlink=amount=>{if(!gaze)return;const strength=Math.max(0,Math.min(1,amount));gaze.scale.y=1-.96*strength;gaze.position.y=.040*(1-gaze.scale.y);setSmile?.(strength*.72);};
 return {clothing,setBlink,setSmile,setPreviewGaze:gaze?.userData.setPreviewGaze,setLongHairLength:gaze?.userData.setLongHairLength,setLongHairBangs:gaze?.userData.setLongHairBangs};
}
