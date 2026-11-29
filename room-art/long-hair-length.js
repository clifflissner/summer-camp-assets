// 100% is the longest authored and fitted pose, not an unchecked extension.
export const MIN_LONG_LENGTH=75,MAX_LONG_LENGTH=100;
export function longLength(value){
 return Number.isFinite(value)?Math.round(Math.max(MIN_LONG_LENGTH,Math.min(MAX_LONG_LENGTH,value))):MAX_LONG_LENGTH;
}
export function bindLongHairLength(group,initial){
 const anchor=-.04,fields=[];
 group.traverse(node=>{
  const g=node.geometry,p=g?.getAttribute('position');
  if(!p||!p.array.some((v,i)=>i%3===1&&v<anchor))return;
  // Shorter hem remains within this full-size cached silhouette.
  if(!g.boundingSphere)g.computeBoundingSphere();
  if(!g.boundingBox)g.computeBoundingBox();
  fields.push({g,p,authored:new Float32Array(p.array)});
 });
 let length=MAX_LONG_LENGTH;
 function set(value){
  const next=longLength(value);
  if(next===length)return false;
  const scale=next/MAX_LONG_LENGTH;
  for(const {g,p,authored} of fields){
   for(let i=1;i<authored.length;i+=3){
    const y=authored[i];p.array[i]=y>=anchor?y:anchor+(y-anchor)*scale;
   }
   p.needsUpdate=true;g.computeVertexNormals();
  }
  length=next;return true;
 }
 set(initial);return set;
}
