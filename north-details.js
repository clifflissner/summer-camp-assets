import {MOTHER_LOCATION} from './crc-mother-berm.js';
import {CIRCLE_FOOTPATH,circleFootpathPoint,circlePathSeam,WHEEL_SIDE_PATH_U,WHEEL_TRAIL_V} from './layout.js?v=art30-path';
export {EAST_CIRCLE_WALK} from './layout.js?v=art30-path';
// Hand-placed scenery uses plan coordinates and leaves the center strips and every approach open.
export const ROPE_RUNS=Object.freeze([
 [641,374,410],[641,490,540],[641,605,611],[641,665,685],
 [642,818,842],[640,867,891],
]);
export const LAMP_SITES=Object.freeze([[645,405],[645,533],[648,753],[650,824],[646,916],[319,204],[224,202]]);
// The rails run parallel just outside the full traversable flagstone width.
const pathV=CIRCLE_FOOTPATH.points[0][1],pathRailOffset=CIRCLE_FOOTPATH.width/2+3.9;
const eastWestV=pathV-pathRailOffset,railEnd=410,originalStart=circlePathSeam(eastWestV)-2.5;
const firstPost=originalStart-(originalStart-railEnd)/Math.ceil((originalStart-railEnd)/16);
// Omit only the east–west end bay next to the wheel. The rest is unchanged.
export const WAGON_REMOVED_EAST_WEST_SPAN=Object.freeze([originalStart,eastWestV,firstPost]);
export const CIRCLE_PATH_RAILS=Object.freeze([[firstPost,eastWestV,railEnd]]);
// From the wheel run down to the Dev corner. In the downhill photo the
// Dev side is right; the left side remains open. Stop clear of the corner.
const downhillRailOffset=-1-2*3.9/CIRCLE_FOOTPATH.width;
const railStart=circleFootpathPoint(0,downhillRailOffset)[0];
const railFinish=circleFootpathPoint(1,downhillRailOffset)[0];
export const DEV_SIDE_FENCE=Object.freeze(Array.from({length:12},(_,i)=>{
 const u=railEnd+(255-railEnd)*i/11;
 const [,v]=circleFootpathPoint((u-railStart)/(railFinish-railStart),downhillRailOffset);
 return Object.freeze([u,i===0?eastWestV:v]);
}));
function downhillRailBlockers(){
 return DEV_SIDE_FENCE.slice(1).flatMap(([b,v],i)=>{
  const [a,w]=DEV_SIDE_FENCE[i],n=Math.ceil(Math.hypot(b-a,v-w)/1.5);
  return Array.from({length:n+1},(_,j)=>[a+(b-a)*j/n-.68,w+(v-w)*j/n-.68,1.36,1.36]);
 });
}

export const WAGON_WHEELS=Object.freeze([[470,WHEEL_TRAIL_V-15],[470,WHEEL_TRAIL_V+15]]);
const [supportWheelU,supportWheelV]=WAGON_WHEELS[0];
// Axes: world +x follows u (east), +z follows v. Fixed u is north–south.
export const WAGON_RAIL_WINGS=Object.freeze([Object.freeze({u:supportWheelU-1.69,inner:eastWestV,outer:supportWheelV-10,contact:supportWheelV,rail:1.065})]);
export const MUNICIPAL_SPLIT_RAIL=Object.freeze({u:WHEEL_SIDE_PATH_U,from:WHEEL_TRAIL_V+15,to:236.9});
export const TAVERN_HEARTH=Object.freeze([651,589]);
export const SHORE_COLORS=Object.freeze({siding:'#803f37',battens:'#6f332d',trim:'#eee8dc',roof:'#454947',boards:'#97714f'});
export function ropePosts(){
 return ROPE_RUNS.map(([u,a,b])=>Array.from({length:Math.ceil((b-a)/15)+1},(_,i)=>[u,a+i*(b-a)/Math.ceil((b-a)/15)]));
}
export function streetDetailsBlockers(){
 return [...downhillRailBlockers(),...CIRCLE_PATH_RAILS.map(([start,v,end])=>[end-.8,v-.7,start-end+1.6,1.4]),...WAGON_RAIL_WINGS.map(w=>[w.u-.62,Math.min(w.inner,w.outer),1.24,Math.abs(w.inner-w.outer)]),...WAGON_WHEELS.map(([u,v])=>[u-2,v-4.7,4,9.4]),...LAMP_SITES.map(([u,v])=>[u-2,v-2,4,4]),...ROPE_RUNS.map(([u,a,b])=>[u-.8,a,1.6,b-a]),[TAVERN_HEARTH[0]-9,TAVERN_HEARTH[1]-9,18,18]];
}
export function shoreCabinSpec(h){
 const [id,name,u,v,w,d]=h;
 return [id+'-cabin',name,u+w*.29,v+d*.19,w*.59,d*.62,SHORE_COLORS.siding,'w'];
}

export const MAIN_GRAVEL='#c8c6be';
// Main Street sequence starts at the Ice Cube frontage (row 635),
// then continues past Vial, Campus and the shared shop. No other trees move.
export const MAIN_BIRCH_FIRST_ROW=738;
const APPROVED_BIRCHES=Object.freeze([[661,916,3.8],[581,896,4.3]]);
export const AFRAME_CORNER=Object.freeze([[642,799],[686,802],[695,811],[693,846],[687,851],[644,849],[640,842]]);
export const AFRAME_CORNER_BIRCHES=Object.freeze([[651,805,3.48,.76],[653,817,3.72,.74],[654,830,3.79,.80],[656,843,3.57,.72]]);
export const MAIN_BIRCH_ADDITIONS=Object.freeze([
 [651,MAIN_BIRCH_FIRST_ROW,3.88,.78],[661,756,3.55,.71], // town side, toward the end of Central frontage and before the first shared door
 [575,754,4.01,.79],[573,777,3.66,.73], // lakeside, open grass between Vial and Campus
 ...AFRAME_CORNER_BIRCHES, // four young birches just inside the corner edge across from Campus
]);
export const MAIN_BIRCHES=Object.freeze([...APPROVED_BIRCHES,...MAIN_BIRCH_ADDITIONS]);
export const mainBirchBlockers=()=>MAIN_BIRCHES.map(([u,v])=>[u-1,v-1,2,2]);
export const sharedDoorWalk=(spec)=>{const [,,u,v,w,h]=spec;return [v+h*.255,v+h*.745].map(z=>[u-15,z]);};
export function mainGravelPoints(){
 let n=19073;const next=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
 return Array.from({length:2380},()=>[596+39*next(),322+1008*next(),.018+.019*next(),Math.floor(next()*4)]);
}

export const CIRCLE_CONCRETE='#c8c6bc';

export const DEV_DOOR_BEDS=Object.freeze([[162,181.8,10,2.1],[204,182.4,11,2.45]]);

export const MOTHER_TREE=Object.freeze({name:'The Mother Tree',u:MOTHER_LOCATION[0],v:MOTHER_LOCATION[1],height:17.2,crownRadius:8.2,trunkRadius:.69});
export const MOTHER_ROOF_SIGHTLINE=Object.freeze({u:181,v:103,eye:7.30,yaw:Math.atan2(181-MOTHER_TREE.u,103-MOTHER_TREE.v)+.27});
export function motherTreeCollider(scale){
 const {u,v,trunkRadius}=MOTHER_TREE,r=(trunkRadius+.04)/scale;
 return [u-r,v-r,r*2,r*2];
}
export const WEST_ACCESS_TREES=Object.freeze([[1002,118,6.6],[1009,155,5.4]]);

export const DEV_DORMERS=Object.freeze([-.28,0,.28]);
export const SHORE_CHIP_SHOULDERS=Object.freeze([[70,79,307,904],[112,126,307,904]]);
export const SHORE_CHIP_COLOR='#9f805e';
export const LAKESIDE_PINE_SITES=Object.freeze([[132,311,10.8],[193,443,12.9],[132,575,11.7],[205,707,13.2],[139,902,11.5]]);
export function saleLotPlants(home){
 if(!home[1].includes('$'))return [];
 const [,,u,v,w,h]=home;return [[u+w*.16,v+h*.17],[u+w*.83,v+h*.81]];
}
