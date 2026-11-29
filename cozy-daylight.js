// Art direction only: no footprint, collision, spawn, or tree placement changes.
export const CLAY_DAY=Object.freeze({
 sky:'#FFF5E4',ground:'#D8C3A5',sun:'#FFE8C8',fog:'#F7E6D4',
 warmSky:['#adc7d4','#dad9c8','#f7e6d4'],fogDensity:.0084,
 ambientIntensity:2.05,sunIntensity:1.95,sunOffset:[-32,35,-43]
});
export function cozyGround(T,kind,color){
 const c=new T.Color(color);
 if(kind==='grass')c.lerp(new T.Color('#929e76'),.28);
 else if(['gravel','sand','soil','decomposed','fine-civic-gravel'].includes(kind))
  c.lerp(new T.Color('#c6ac8b'),.21);
 else if(['split-flagstone','aged-paving','flagstone','concrete'].includes(kind))
  c.lerp(new T.Color('#aaa294'),.18);
 return '#'+c.getHexString();
}
export function matteScenery(T,scene){
 const seen=new Set(),hsl={},sage=new T.Color('#859374'),terracotta=new T.Color('#ac6451');
 scene.traverse(o=>{
  if(!o.isMesh||o.userData.softShadow)return;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   // Leave cutout signs, reflective lake shader, glass and emissive practicals alone.
   if(!m?.isMeshStandardMaterial||m.transparent||m.emissiveIntensity>0&&m.emissive.getHex()!==0||seen.has(m))continue;
   seen.add(m);m.roughness=.86;m.metalness=0;
   if(m.isMeshPhysicalMaterial){m.clearcoat=0;m.sheen=0;}
   if(m.map)continue;
   m.color.getHSL(hsl);
   if(hsl.h>.17&&hsl.h<.46&&hsl.s>.15&&hsl.l<.63)m.color.lerp(sage,.17);
   else if((hsl.h<.06||hsl.h>.97)&&hsl.s>.22&&hsl.l>.13&&hsl.l<.62)m.color.lerp(terracotta,.16);
  }
 });
 return seen.size;
}
