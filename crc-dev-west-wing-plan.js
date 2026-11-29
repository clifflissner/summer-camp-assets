// West Wing footprint is a local, first-floor extension; the Dev House origin
// and all neighboring buildings stay put. Coordinates are on the camp plan.
export const WEST_WING=Object.freeze({u0:250.95,u1:272.6,v0:27,v1:179,doorV:67.28});
// Coordinates of the previously authored west elevation. Carry those
// full-height two-sash windows and the single glazed door onto the new face.
export const WEST_WING_WINDOWS=Object.freeze([
 [-.376,1.13,1.74,2.02],[-.226,1.10,1.73,2.02],[-.061,1.12,1.94,1.97],[.339,1.12,1.94,1.97]
].map(Object.freeze));
const smooth=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));
// Ease the walkway outward before the addition, then return along the upper turn.
export function westWingWalkOffset(v){
 return (WEST_WING.u1-251.15+.15)*smooth((v-(WEST_WING.v0-16))/16);
}
