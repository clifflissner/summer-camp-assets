export const BECKERY_SIDE_COLOR='#b7a485';
export const BECKERY_SIDE_FINISH='sandy-camp-verge';
// Facing the doors, left is toward the lower map V. Leave the front apron
// (V + 4 onward), the timber/door hardware and the gravel lane out of it.
export function beckerySideGround(spec,laneSpan){
 const [,,u,v,w]=spec,from=v-34,to=v+4,rows=[];
 for(let i=0;i<=26;i++){
  const t=i/26,z=from+(to-from)*t;
  const left=Math.max(laneSpan(z)[1]+.75,u-32+2.9*Math.sin(t*7.1));
  const right=u+w*.48+(5*Math.sin(t*5));
  rows.push([z,Math.min(left,right-.3),right]);
 }
 const smooth=x=>{const t=Math.max(0,Math.min(1,x));return t*t*(3-2*t);};
 return {rows,fade:(z,u)=>smooth(Math.min((z-from)/7,(to-z)/4,u*7,(1-u)*3))};
}
