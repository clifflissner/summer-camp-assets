// Chippewa map cells. County O is the entrance; the outfitter is a hike in.
export const WEST_NODES=Object.freeze({
 shop:[1009,486],fallenTwig:[955,294],looseStone:[956,325],ropeCoil:[959,451],fir:[953,352],snagA:[944,398],snagB:[1021,424],plot:[1008,348],
 pitch:[906,371],clearing:[907,476],trail:[958,462],animal:[971,557],lantern:[937,526],
});
export const WEST_PATH=Object.freeze([[985,190],[988,209],[980,239],[966,265],[957,292],[950,319],
 [966,351],[978,383],[970,425],[955,455],[954,480],[964,510],[969,541],[972,569]]);
export const WEST_BRANCHES=Object.freeze([
 WEST_PATH,[[966,351],[940,365],[919,389],[905,390]],[[978,383],[957,397],[946,410]],
 [[978,383],[996,367],[1008,367]],[[970,425],[998,439],[1018,439]],
 [[954,480],[944,481],[938,483]],[[954,480],[971,485],[983,486],[988,486]],[[964,510],[946,521],[937,526]]
]);
export const WEST_LABELS={shop:'Woodsman’s Shop',pitch:'Tent pitch',clearing:'Woodland clearing',trail:'Forest trail'};
export const WEST_WELCOME=[982,486],WEST_TRAILHEAD=[989,227];
const segment=(u,v,a,b)=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],f=Math.max(0,Math.min(1,((u-a[0])*dx+(v-a[1])*dz)/(dx*dx+dz*dz)));
 return Math.hypot(u-a[0]-f*dx,v-a[1]-f*dz);
};
export function westLaneDistance(u,v){
 return Math.min(...WEST_BRANCHES.flatMap(p=>p.slice(1).map((b,i)=>segment(u,v,p[i],b))));
}
export function westForestClear(u,v){
 if(u<875||v<215||v>590)return false;
 return ((u>883&&u<932&&v>423&&v<503)||(u>1001&&u<1045&&v>401&&v<443))||westLaneDistance(u,v)<11||Object.entries(WEST_NODES).some(([id,[x,z]])=>
  Math.hypot(u-x,v-z)<(id==='animal'?23:id==='shop'?26:['snagA','snagB'].includes(id)?18:id==='plot'||id==='pitch'?18:10));
}
export function westernArea(u,v){return u>=875&&v>=215&&v<=590;}
// Fixed square modules share a common side. Keep the front free as the entrance.
export const CABIN_SIZE=3.24;
export function woodlandCell(u,v,cleared=()=>false){
 return u>=883&&u<=1040&&v>=326&&v<=570&&westLaneDistance(u,v)>=9&&
  Object.entries(WEST_NODES).every(([id,[a,b]])=>['plot','clearing'].includes(id)||Math.hypot(u-a,v-b)>=(cleared(id)?0:({shop:24,animal:24,pitch:19,snagA:13,snagB:13}[id]??8)));
}
export function buildSite(kind,x,z,yaw,cabin){
 const a=x-Math.sin(yaw)*4.5,b=z-Math.cos(yaw)*4.5;
 if(kind==='cabin')return {x:a,z:b};
 if(kind!=='addition'||!cabin)return null;
 const ports=[{x:cabin.x-CABIN_SIZE,z:cabin.z},{x:cabin.x+CABIN_SIZE,z:cabin.z},{x:cabin.x,z:cabin.z-CABIN_SIZE}];
 return ports.reduce((best,p)=>Math.hypot(a-p.x,b-p.z)<Math.hypot(a-best.x,b-best.z)?p:best);
}
