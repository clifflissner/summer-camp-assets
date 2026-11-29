// The existing tree moves to Cliff's X between the two EZ Dock legs.
// The tree and its collider share this placement; no additional tree is planted.
export const MOTHER_LOCATION=Object.freeze([46,209]);
const smooth=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));
export function motherBermHeight(u,v,waterline=20){
 const [treeU,treeV]=MOTHER_LOCATION;
 return .79*smooth((u-waterline)/(treeU-waterline))*smooth((treeU+11-u)/10)*smooth((23-Math.abs(v-treeV))/15);
}
export function motherBermRocks(waterline=20){
 const [u,v]=MOTHER_LOCATION,out=[];
 for(let row=0;row<6;row++)for(let i=0;i<11;i++){
  const jitter=Math.sin(i*84.31+row*17.4);
  out.push([waterline+.5+(u-waterline-2)*row/5+1.04*jitter,v+(i-5)*(3.38-.24*row)+Math.sin(i*35.2+row)*1.18,.15+.12*((i*83+7*row)%13)/12]);
 }
 return out;
}
