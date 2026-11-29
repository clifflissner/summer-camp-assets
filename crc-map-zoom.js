// Map-space viewport: retain the real camp plan and keep zoom within its bounds.
export function mapFrame(area, zoom=1, center=[area[0]+area[2]/2,area[1]+area[3]/2]){
 const [x,y,w,h]=area, z=Math.min(4,Math.max(1,zoom)), a=w/z,b=h/z;
 const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
 return [clamp(center[0]-a/2,x,x+w-a),clamp(center[1]-b/2,y,y+h-b),a,b];
}
export function mountMapZoom(svg,area,{plus,minus,reset,status,position}){
 let z=1, frame=area, pointers=new Map();
 const midpoint=f=>[f[0]+f[2]/2,f[1]+f[3]/2];
 const show=(zoom,center)=>{
  z=Math.min(4,Math.max(1,zoom));frame=mapFrame(area,z,center);
  svg.setAttribute('viewBox',frame.join(' '));
  minus.disabled=z<=1.001;plus.disabled=z>=3.999;reset.disabled=z<=1.001;
  const label=Math.round(z*100)+'%';if(status.textContent!==label)status.textContent=label;
 };
 const step=m=>show(z*m,z===1?position():midpoint(frame));
 const scale=()=>{const r=svg.getBoundingClientRect();return Math.max(.001,Math.min(r.width/frame[2],r.height/frame[3]));};
 plus.onclick=()=>step(Math.SQRT2);minus.onclick=()=>step(Math.SQRT1_2);reset.onclick=()=>show(1);
 svg.addEventListener('wheel',e=>{e.preventDefault();step(e.deltaY<0?1.18:1/1.18);},{passive:false});
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0||pointers.size>=2)return;
  pointers.set(e.pointerId,[e.clientX,e.clientY]);svg.setPointerCapture(e.pointerId);
 });
 svg.addEventListener('pointermove',e=>{
  const old=pointers.get(e.pointerId);if(!old)return;
  const next=[e.clientX,e.clientY],other=[...pointers].find(([id])=>id!==e.pointerId)?.[1],c=midpoint(frame),k=scale();
  pointers.set(e.pointerId,next);
  if(other){
   const a=Math.hypot(old[0]-other[0],old[1]-other[1]),b=Math.hypot(next[0]-other[0],next[1]-other[1]);
   if(a>=8&&b>=8)show(z*b/a,z===1?position():[c[0]-(next[0]-old[0])/(2*k),c[1]-(next[1]-old[1])/(2*k)]);
  }else show(z,[c[0]-(next[0]-old[0])/k,c[1]-(next[1]-old[1])/k]);
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,e=>pointers.delete(e.pointerId));
 svg.addEventListener('keydown',e=>{
  if(e.key==='+'||e.key==='='){step(Math.SQRT2);}
  else if(e.key==='-'){step(Math.SQRT1_2);}
  else if(e.key==='0'){show(1);}
  else{
   const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;
   const c=midpoint(frame);show(z,[c[0]+d[0]*frame[2]*.12,c[1]+d[1]*frame[3]*.12]);
  }e.preventDefault();
 });
 show(1);
 return {cancelDrag:()=>pointers.clear()};
}
