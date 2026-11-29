// The bare ground is local to Lisa's Lounge and its existing outdoor hearth,
// not a replacement for the lawns elsewhere on Main Street.
const smooth=x=>{const t=Math.min(1,Math.max(0,x));return t*t*(3-2*t);};
export function lisaHearthGround(hearth,roadSpan,front){
 const [u,v]=hearth,start=v-36,end=v+35;
 const rows=Array.from({length:37},(_,i)=>{
  const at=start+(end-start)*i/36;
  const out=Math.min(front+.7,u+25+.65*Math.sin(i*.37));
  return [at,roadSpan(at)[1]-.8,out];
 });
 // Road overlap stays opaque at mid-yard, with natural ends against grass.
 const fade=(at)=>smooth(Math.min((at-start)/6,(end-at)/6));
 return {rows,fade};
}
