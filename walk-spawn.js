// Deep-link photos still start a walk. A viewpoint on a post, step edge, or
// other collider falls back to the nearest nearby point with a usable exit.
export function clearWalkSpawn(x,z,fallback,clear,step){
 const directions=Array.from({length:16},(_,i)=>[Math.cos(i*Math.PI/8),Math.sin(i*Math.PI/8)]);
 const canLeave=(x,z)=>clear(x,z)&&directions.some(([a,b])=>[.11,.23,.39].every(q=>step(x+a*q,z+b*q,x,z)));
 if(canLeave(x,z))return [x,z];
 for(const r of [.19,.35,.55,.78,1.10,1.5,2,3,4.5,6]){
  for(const [a,b] of directions)if(canLeave(x+a*r,z+b*r))return [x+a*r,z+b*r];
 }
 return canLeave(...fallback)?fallback:[x,z];
}
