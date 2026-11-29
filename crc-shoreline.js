// Survey-free adjustments based on the annotated Daisy view; the swim dock
// and rest of the shoreline keep their original waterline.
const ease=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));
export const shorelineEdge=v=>20-46*ease((v+41)/56)*ease((197-v)/30);
export const beachInland=v=>71+(47+4*Math.sin(v*.065))*ease((v+46)/55)*ease((205-v)/44);
export function shoreRows(start,end){
 const points=new Set([start,end]);
 for(let v=Math.ceil(start/5)*5;v<=Math.min(end,205);v+=5)points.add(v);
 for(let v=Math.max(214,Math.ceil(start/19)*19);v<end;v+=19)points.add(v);
 return [...points].sort((a,b)=>a-b);
}
export const cabinChips=v=>[20+.2*Math.sin(v*.061),224+6*Math.sin(v*.031)];
