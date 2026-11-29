// Lakeward lawn immediately on the south side of Dev House, per Cliff's view.
// Map north is +v; lakeward is toward u=20. The old White Side park stays put.
export const WATERFRONT_FIRE=Object.freeze({u:163,v:-72,rx:11.65,rz:8.25,hearth:2.12,seatRows:Object.freeze([3.48,4.94,6.41,7.83,9.24])});
export const FIRE_APPROACH=Object.freeze([275,-72]);

// Open toward the lakeside speaker, with the audience on the opposite arc.
export const FIRE_OPENING=-Math.PI/2-.105;
export function fireBenchPlan(){
 const rows=WATERFRONT_FIRE.seatRows,base=FIRE_OPENING+Math.PI,ends=1.46;
 return rows.flatMap((radius,row)=>{
  const count=6+row*2;
  return Array.from({length:count},(_,i)=>{
   const yaw=base-ends+ends*2*(i+.5)/count;
   return {yaw,radius,dx:Math.sin(yaw)*radius,dz:Math.cos(yaw)*radius,width:radius*ends*2/count-.20,row};
  });
 });
}
