export const CAMPER_DRY_HALF_LIFE=23;
const clamp=x=>Math.max(0,Math.min(1,x));
export function camperMoisture(current,exposure,dt,enabled=true){
 if(!enabled)return 0;
 const target=clamp(exposure||0),rate=target>current?.24:Math.LN2/CAMPER_DRY_HALF_LIFE;
 return clamp(current+(target-current)*-Math.expm1(-rate*Math.max(0,dt)));
}
// Material clones are owned by one actor and never touch palette materials
// or follow another camper. Updates are quantized, not per-frame traversals.
export function makeCamperWaterFinish(T,root){
 const touched=new Map(),copies=new Map(),originals=new WeakMap(),sky=new T.Color(0x8798ad);
 let previous=-1;
 function eligible(o){
  if(!o.isMesh||!o.material?.color||!Number.isFinite(o.material.roughness))return false;
  const n=o.name;
  if(/\bneck\b|bare|skin|face|lip|eye|sclera|nostril|catchlight|lashes|freckle|collarbone|shoulder cap|lobe|hand|wrist/i.test(n))return false;
  if(/trouser|cargo|pants|layer|sleeve|suit|shoe|slide|trainer|hem|tee|hood|sweat|jersey|jacket|waistband|lace|clothing|ponytail|hair|curl|wave|fleece|oxford|sneaker|skinny denim/i.test(n))return true;
  for(let p=o.parent;p&&p!==root;p=p.parent){
   if(/Trailing wrist|Vinyl toy head|rain equipment|umbrella|raincoat/i.test(p.name))return /Camper haircut/i.test(o.parent.name);
   if(/starter clothing|sweatsuit|sneakers|shirt|quilted puffer|Camper haircut/i.test(p.name))return true;
  }
  return false;
 }
 return (wet,force=false)=>{
  const level=Math.round(clamp(wet)*14);
  if(level===previous&&!force){
   // The dynamic sleeve sets its current dry outfit each pose. Reapply
   // only for the already-tracked parts until the next moisture band.
   if(level)for(const [mesh,rec] of touched)if(mesh.material===rec.base)mesh.material=rec.clone;
   return;
  }
  previous=level;
  const n=level/14;
  for(const [mesh,rec] of touched){if(mesh.material===rec.clone)mesh.material=rec.base;}
  touched.clear();
  if(!level)return;
  root.traverseVisible(o=>{
   if(!eligible(o))return;
   const base=originals.get(o.material)??o.material;
   let rec=copies.get(base);
   if(!rec){rec={base,clone:base.clone(),level:-1,baseColor:-1};copies.set(base,rec);originals.set(rec.clone,base);}
   if(rec.level!==level||rec.baseColor!==base.color.getHex()){
    rec.level=level;rec.baseColor=base.color.getHex();rec.clone.color.copy(base.color).multiplyScalar(1-.30*n).lerp(sky,.10*n);
    rec.clone.roughness=Math.max(.30,base.roughness-.31*n);
    if(typeof base.clearcoat==='number')rec.clone.clearcoat=Math.min(.63,base.clearcoat+.20*n);
   }
   o.material=rec.clone;touched.set(o,rec);
  });
 };
}
