// Quantized dampening and a restrained cool sky sheen. Shared dry materials
// remain untouched, so indoor versions of the same wood/stone do not get wet.
export function mountWetSurfaces(T,stage){
 const buckets=new Map(),entries=[],cool=new T.Color('#8699b0');
 function walk(o,parent=0){
  const inherit=o.userData.weatherBuilding?.49:(o.userData.weatherStructure||parent);
  const name=o.name||'';
  if(o.isMesh&&!Array.isArray(o.material)&&o.material?.isMeshStandardMaterial&&!o.material.transparent){
   const dry=o.material;
   let amount=o.userData.weatherWetSurface||o.geometry.userData.weatherWetSurface||0;
   if(!amount&&/stamp(ed)? concrete|river rock|flagstone/i.test(name))amount=.64;
   if(!amount&&/wooden.*sign|sign.*(?:backplate|rim|bracket)|\btrunk\b/i.test(name))amount=.67;
   if(!amount&&inherit&&!(dry.emissiveIntensity>0&&dry.emissive.getHex()!==0)&&!/glass|glow|lamp|shadow|decal|light|window pane/i.test(name))amount=inherit;
   if(amount){
    let byAmount=buckets.get(dry);if(!byAmount)buckets.set(dry,byAmount=new Map());
    let e=byAmount.get(amount);
    if(!e){
     const m=dry.clone();m.userData={...dry.userData};
     e={m,amount,dry:dry.color.clone(),rough:dry.roughness,coat:dry.clearcoat};
     byAmount.set(amount,e);entries.push(e);
    }
    o.material=e.m;o.userData.weatherWetSurface=amount;
   }
  }
  for(const child of o.children)walk(child,inherit);
 }
 walk(stage);
 let last=-1;
 return {get materials(){return entries.length;},apply(wet){
  const band=Math.round(Math.min(1,Math.max(0,wet))*20);
  if(band===last)return;
  last=band;stage.userData.weatherWet=band/20;
  for(const e of entries){
   const w=band/20*e.amount;
   e.m.roughness=e.rough*(1-w)+.25*w;
   e.m.color.copy(e.dry).multiplyScalar(1-.34*w).lerp(cool,.08*w);
   if(e.m.isMeshPhysicalMaterial)e.m.clearcoat=e.coat+.34*(1-e.coat)*w;
  }
 }};
}
