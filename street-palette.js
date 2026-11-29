// Temporary cohesive Main Street wall finish. These are painted surfaces, not
// roof, trim, door, sign or terrain colours. Beckery keeps its black walls and Ice Cube its photo-led white and blue.
export const CAMPUS_WALL=Object.freeze({body:'#833b32',battens:'#91483d',seams:'#70332d'});
export const MAIN_STREET_PAINT=Object.freeze(['campus','civic','jail','witch','central','nook','vial','shared','lane-shed','theater']);
export function streetWall(id,original,part='body'){
 return MAIN_STREET_PAINT.includes(id)?CAMPUS_WALL[part]:original;
}
