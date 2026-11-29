// Map coordinates for the approach marked by Cliff's arrow. The rest of Main Street stays put.
// One straight alignment. The east shoulder is not a second road.
export const MAIN_STREET_FENCE_U=641;
export const MAIN_STREET_EDGES=Object.freeze([590,635]);
// The expanded chip bed runs all the way to the straight road.
// Preserve its separate office spur at the near end.
const playBedLakeEdge=461.5;
export const PLAYGROUND_PLOT=Object.freeze({u:playBedLakeEdge,v:400,w:MAIN_STREET_EDGES[0]-playBedLakeEdge,h:146});
export const mainStreetSpan=()=>MAIN_STREET_EDGES;
export const mainStreetSurfaceSpan=mainStreetSpan;
export function mainStreetFrontageSpan(v){
 return v<312||v>922?null:[MAIN_STREET_EDGES[1]-1.8,MAIN_STREET_EDGES[1]];
}
export const MAIN_STREET_WEST_GRAVEL='#cabda0';
function sampleRows(samples,span){
 const sorted=[...new Set(samples)].sort((a,b)=>a-b);
 return Object.freeze(sorted.flatMap((v,i)=>{
  if(!i)return [[v,...span(v)]];
  const a=sorted[i-1],n=Math.ceil((v-a)/4);
  return Array.from({length:n},(_,j)=>{const p=a+(v-a)*(j+1)/n;return [p,...span(p)];});
 }));
}
export const MAIN_STREET_ROWS=sampleRows([295,312,358,390,418,490,537,612,697,754,834,916,972,1028,1048],mainStreetSurfaceSpan);
export const MAIN_STREET_WEST_FRONTAGE=sampleRows([312,922],mainStreetFrontageSpan);
export const MAIN_STREET_CENTERLINE=Object.freeze([
 [(MAIN_STREET_EDGES[0]+MAIN_STREET_EDGES[1])/2,295],
 [(MAIN_STREET_EDGES[0]+MAIN_STREET_EDGES[1])/2,1048],
]);
