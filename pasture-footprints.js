// Keep scenic pasture skins outside building footprints; the terrain itself is
// unchanged, and no visible surface or collision cut reaches a building.
export function pastureOutsideFootprints(rect, footprints){
 let parts=[rect];
 for(const [u,v,w,h] of footprints){
  const x=u+w,y=v+h;
  parts=parts.flatMap(([a,b,c,d])=>{
   const l=Math.max(a,u),r=Math.min(b,x),bottom=Math.max(c,v),top=Math.min(d,y);
   if(r<=l||top<=bottom)return [[a,b,c,d]];
   return [[a,l,c,d],[r,b,c,d],[l,r,c,bottom],[l,r,top,d]].filter(([l,r,b,t])=>r-l>.001&&t-b>.001);
  });
 }
 return parts;
}
