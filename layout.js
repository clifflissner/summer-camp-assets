import {motherBermHeight} from './crc-mother-berm.js';
import {westWingWalkOffset} from './crc-dev-west-wing-plan.js?v=164';
import {shorelineEdge} from './crc-shoreline.js';
import {PLAYGROUND_PLOT,MAIN_STREET_CENTERLINE,mainStreetSpan} from './municipal-junction.js?v=209';
import {SOUTH_LIMIT,SOUTH_ROADS,SOUTH_BUILDINGS,SOUTH_HOMES,SOUTH_ZONES,SOUTH_LEADS,southApartmentGrade} from './white-layout.js?v=210';
// Positions follow Cliff's Blank 29 drawing (1063x1375 source coordinates).
// Pixel scale uniformly defines the adjustable blockout; these are not survey distances.
export const SCALE=.12;
// Clear width between the west siding and the uphill face of the wall.
export const DEV_WEST_WALK=Object.freeze({width:3.048,u0:251.15,u1:251.15+3.048/SCALE,v0:27,v1:179,wallDepth:.39,start:23,end:188,slabLift:.046});
export const world=(u,v)=>[(u-615)*SCALE,(v-190)*SCALE];
export const trace=(points)=>points.map(p=>world(...p));
export const CIRCLE={center:[615,190],radius:131,islandRadius:77};
export const EAST_CIRCLE_WALK=Object.freeze({start:Math.PI-.68,sweep:1.23,inner:.45,outer:1.74});
const [circleU,circleV]=CIRCLE.center,outerWalkRadius=CIRCLE.radius+EAST_CIRCLE_WALK.outer/SCALE;
export function circlePathSeam(v){
 return circleU-Math.sqrt(outerWalkRadius**2-(v-circleV)**2);
}
// The wheel entrance is farther south (screen-right looking downhill) than
// the old draft, while the trail still meets the same lower sidewalk.
export const WHEEL_TRAIL_V=151;
// Cliff's north-house overlay: take the path around the garden edge, not
// between the bed and the foundation. The wheel-to-Circle connection stays.
export const DEV_GARDEN_TRAIL=Object.freeze([[88.5,212],[111,215],[124,218],[139,217],[163,216],[186,218],[198,219],[216,218],[230,216],[250,212],[273,210],[290,207],[308,199],[327,176]]);
export const CIRCLE_FOOTPATH={id:'Circle Drive East Footpath',width:13,trail:true,surface:'flagstone',
 points:[[circlePathSeam(WHEEL_TRAIL_V),WHEEL_TRAIL_V],[410,WHEEL_TRAIL_V],[328,160],...DEV_GARDEN_TRAIL.slice(1,-1).reverse(),[95,213]]};
const trailFalloff=u=>{const k=Math.min(1,Math.max(0,(410-u)/285));return k*k*(3-2*k);};
const trailBlend=(a,b,t)=>a+(b-a)*t;
const gardenCenter=u=>{
 const k=Math.min(DEV_GARDEN_TRAIL.length-2,Math.max(0,DEV_GARDEN_TRAIL.findIndex(([x])=>x>u)-1));
 const [x,v]=DEV_GARDEN_TRAIL[k],[e,w]=DEV_GARDEN_TRAIL[k+1], [m,n]=DEV_GARDEN_TRAIL[k-1]??[x,v],[f,g]=DEV_GARDEN_TRAIL[k+2]??[e,w];
 const t=Math.min(1,Math.max(0,(u-x)/(e-x))),t2=t*t,t3=t2*t;
 return (2*t3-3*t2+1)*v+(t3-2*t2+t)*(e-x)*(w-n)/(e-m)+(-2*t3+3*t2)*w+(t3-t2)*(e-x)*(g-v)/(f-x);
};
export function circleFootpathPoint(t,a){
 const [end]=CIRCLE_FOOTPATH.points.at(-1);
 const w=CIRCLE_FOOTPATH.width,offset=a*w/2,base=WHEEL_TRAIL_V+offset;
 const u=end-w/2+(circlePathSeam(base)+.018/SCALE-end+w/2)*t;
 const bend=t=>{const k=Math.max(0,Math.min(1,t));return k*k*(3-2*k);};
 const former=(190-WHEEL_TRAIL_V)*trailFalloff(u)+22*bend((u-219)/29)*bend((329-u)/30);
 const v=u>=327?WHEEL_TRAIL_V+former:trailBlend(gardenCenter(u),WHEEL_TRAIL_V+former,bend((u-302)/25));
 return [u,v+offset];
}
// Keep existing tree spacing after removing the old visible rear path.
const THEATER_TREE_CLEARANCE=Object.freeze({width:9,points:[[632,1007],[743,1007],[743,1031],[825,1031],[825,1330]]});
// The far east wall of Gold Center lines up with the office split rail.
// Lower map u is east (lakeward); moving west increases u.
export const WHEEL_SIDE_PATH_U=467.96;
export const GOLD_NORTH_SOUTH_LANE=Object.freeze({u:352,width:42});
export const GOLD_EAST_SETBACK=WHEEL_SIDE_PATH_U;
// Photo-guided west arrival: an open, bus-width sweep with the original endpoints.
const westBend=t=>190+139*t*(1-t)**2;
const westBendSlope=t=>139*(1-t)*(1-3*t)/296;
export const westArrivalAt=t=>{
 const u=737+296*t,v=westBend(t),s=westBendSlope(t),n=Math.hypot(1,s);
 const flared=34+20*Math.max(0,1-t*3)**2;
 return {u,v,halfWidth:flared/2,nx:-s/n,nz:1/n};
};
export const WEST_ARRIVAL=Object.freeze({id:'County O · West Access',width:34,surface:'gravel',points:Array.from({length:41},(_,i)=>{const {u,v}=westArrivalAt(i/40);return [u,v];})});
export const ROADS=[
 {id:'Main Street',width:40,points:MAIN_STREET_CENTERLINE},
 {id:'North homes walking path',width:13,points:[[615,1028],[615,1332]]},
 CIRCLE_FOOTPATH,
 WEST_ARRIVAL,
 {id:'Lakeshore Lane',width:34,surface:'gravel',points:[[95,190],[95,938],[615,938]]},
 {id:'Road toward White Side',width:GOLD_NORTH_SOUTH_LANE.width,points:[[GOLD_NORTH_SOUTH_LANE.u,190],[GOLD_NORTH_SOUTH_LANE.u,26]]},
 {id:'Municipal and hospital spur',width:21,surface:'gravel',points:[[392,390],[590,390]],flush:true},
 {id:'Nook and archery spur',width:28,points:[[615,644],[330,644]]},
 ...SOUTH_ROADS,
];
const CIVIC_FOOTPRINT_WIDTH=144;
export const BUILDINGS=[
 ['dev','Dev Team Building & Realmventory',111,27,140,152,'#874b41','s'],
 ['gold','Gold Center',GOLD_EAST_SETBACK,-26,405,53,'#a37444','s'],
 // Slide the whole shop toward Gold Center as marked; preserve true-east frontage.
 ['gear','Chippewa Gear',878,49,78,78,'#833b32','e'],
 ['civic','Chippindel Municipal Building',WHEEL_SIDE_PATH_U-CIVIC_FOOTPRINT_WIDTH,263,CIVIC_FOOTPRINT_WIDTH,108,'#b2a590','e'],
 ['hospital','Chippindel Memorial Hospital',291,375,75,79,'#d0bb9b','e'],
 ['beckery','Jen’s Beckery',676,325,65,79,'#302c28','w'],
 ['jail','Chippin Jail',698,447,77,53,'#a4a6a5','w'],
 ['witch','Witch’s Tavern and Market',676,524,130,79,'#8d5776','w'],
 ['central','Central Therapeutics',705,612,45,56,'#5b9a83','w'],
 ['refresh','The Ice Cube',717,689,52,42,'#9cc9e0','w'],
 ['nook','Dragon’s Nook',521,590,40,40,'#ae905b','e'],
 ['animal-dealer','Animal Dealer',330,526,43,29,'#846e59','e'],
 ['vial','The Whispering Vial',471,701,51,46,'#8b769c','e'],
 ['campus','Campus Store · A-frame',429,792,130,78,'#a34b3b','e'],
 ['shared','Sam & Ella’s Bloodthorn Butchers / Nightfall Munitions',707,755,109,137,'#91725d','w'],
 // Increase v to move screen-right when facing these buildings from Main Street.
 ['lane-shed','',710,908,34,18,'#843c37','w'],
 ['theater','Little Theater',754,951,255,79,'#9e604a','w'],
 ['apartment','NP Apartment',523,1067,56,128,'#843e35','n'],
 ['restaurant','Restaurant · TBD',674,1056,88,90,'#985650','n'],
 ['castle','Tan Castle',117,1225,208,116,'#ae8b61','n'],
 ...SOUTH_BUILDINGS,
];
export const THEATER_COURTYARD=Object.freeze({u:633,v:919,size:121});
export const COURTYARD_CHIPS='#ad8a63';
export const COURTYARD_CHIP_ROWS=Object.freeze([
 [892,702,755],[901,654,788],[915,635,896],[939,635,1024],
 [950,635,1029],[1024,635,1027],[1038,635,1032],
 [1060,635,1019],[1092,658,973],[1128,666,867],[1151,685,791],
]);
// One gravel apron from Main Street to the west-facing doors. It stops
// before the Lost & Found shed and ahead of the Cooking Academy curves.
const [,,theaterU,theaterV,,theaterDepth]=BUILDINGS.find(([id])=>id==='theater');
const theaterWall=theaterU+.25;
const apronNorth=theaterV-12,apronSouth=theaterV+theaterDepth+6;
const courtRowAt=v=>{
 const i=COURTYARD_CHIP_ROWS.findIndex(([y])=>y>=v),end=COURTYARD_CHIP_ROWS[i];
 if(end[0]===v)return end;
 const start=COURTYARD_CHIP_ROWS[i-1],t=(v-start[0])/(end[0]-start[0]);
 return [v,start[1]+(end[1]-start[1])*t,start[2]+(end[2]-start[2])*t];
};
const courtSection=(a,b)=>[courtRowAt(a),...COURTYARD_CHIP_ROWS.filter(([v])=>v>a&&v<b),courtRowAt(b)];
const theaterBand=courtSection(apronNorth,apronSouth);
export const THEATER_GRAVEL_ROWS=Object.freeze(theaterBand.map(([v,west])=>Object.freeze([v,west,theaterWall])));
export const COURTYARD_LANDSCAPE_STRIPS=Object.freeze([
 courtSection(COURTYARD_CHIP_ROWS[0][0],apronNorth),
 theaterBand.map(([v,,east])=>[v,theaterWall,east]),
 courtSection(apronSouth,COURTYARD_CHIP_ROWS.at(-1)[0]),
].map(strip=>Object.freeze(strip.map(row=>Object.freeze([...row])))));
// Move the aiming point by the same amount as the Academy to keep its exact yaw.
export const RESTAURANT_CORNER=Object.freeze([675,1058]);
export function restaurantPlan(spec){
 const [, ,u,v,w,h]=spec;
 const x=u+w/2,z=v+h/2, [a,b]=RESTAURANT_CORNER;
 const yaw=Math.atan2(a-x,b-z);
 const door=[x+Math.sin(yaw)*h/2,z+Math.cos(yaw)*h/2];
 return {yaw,door,lead:[RESTAURANT_CORNER,door],collider:[u,v,w,h,yaw-Math.PI]};
}
export const CENTRAL_DOOR_OFFSET=-1.39;
// The rotten-granite path begins at the apron edge, not in Main Street.
export function beckeryApron(spec){
 const [,,u,v,,h]=spec,mid=v+h/2,edge=u-36;
 return {path:[edge,u+.025,mid-8,mid+8],chips:[edge,u+.25,v+4,v+h-4]};
}
export function mainStreetLeads(spec){
 const [id,,u,v,w,h]=spec,mid=v+h/2;
 if(['beckery','central','jail','witch','refresh','shared','theater'].includes(id)){
  return (id==='shared'?[mid-h*.245,mid+h*.245]:id==='refresh'?[mid-.88/SCALE]:id==='central'?[mid+CENTRAL_DOOR_OFFSET/SCALE]:id==='theater'?[mid-h*.30,mid+h*.30]:[mid]).map(row=>[[mainStreetSpan(row)[1]-6,row],[u,row]]);
 }
 if(id==='campus'){
  // Photo is front-on: approach turns onto the right-hand stair rather
  // than running headlong into the entry landing's full-width front rail.
  const outside=mid-(PORCH.toe+.49)/SCALE,stairX=u+w+PORCH.stepCenter/SCALE;
  return [[[615,outside],[stairX,outside]],[[stairX,outside],[stairX,mid-PORCH.toe/SCALE]]];
 }
 if(['vial','nook'].includes(id))return [[[u+w,mid],[615,mid]]];
 return [];
}
// Preserve shoreline parcel order, with space for the flagpole swing.
export const SHORE_LOT_SHIFT=33;
export const HOMES=[
 ['shore-1','HOME $$$',123,323+SHORE_LOT_SHIFT,77,109,'w'],['shore-2','HOME $$$',123,456+SHORE_LOT_SHIFT,79,110,'w'],['shore-3','HOME $$$',123,589+SHORE_LOT_SHIFT,78,111,'w'],['shore-4','HOME $$$$',123,714+SHORE_LOT_SHIFT,89,173,'w'],
 ['west-1','NP',529,1209,59,53,'e'],['west-2','NP',529,1274,59,52,'e'],
 ['inside-1','$',638,1104,23,23,'w'],['inside-2','$',638,1129,53,51,'w'],['inside-3','HOME $$',639,1203,76,108,'w'],
 ['inside-4','$',748,1139,58,53,'e'],['inside-5','$',748,1199,58,52,'e'],['inside-6','$$',749,1262,57,63,'e'],
 ['east-1','NP',841,1139,57,53,'w'],['east-2','NP',841,1199,57,53,'w'],['east-3','NP',841,1259,57,52,'w'],['east-4','NP',841,1318,57,52,'w'],
 ...SOUTH_HOMES,
];
export const ZONES=[
 ...SOUTH_ZONES,
 ['playground','Playground',PLAYGROUND_PLOT.u,PLAYGROUND_PLOT.v,PLAYGROUND_PLOT.w,PLAYGROUND_PLOT.h],['archery','Archery Training',312,572,78,54],
 ['north','North Pastures · Tan Poultry House',20,966,388,259],['forest-west-main','Forest',812,308,251,556],['forest-west-lower','Forest',839,984,215,141],['forest-south-divider','Forest',412,966,91,380],
];
// Compass follows Cliff’s correction, not the drawing’s orientation:
// lake is east, forest behind the street shops is west.
export function forestPoints(){
 let seed=9451;
 const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 return ZONES.filter(x=>x[0].startsWith('forest')).flatMap(([id,,u,v,w,h])=>{
  const dense=id.startsWith('forest-west'),period=dense?26:33,rows=[];
  for(let j=17;j<h-12;j+=period)for(let i=14;i<w-11;i+=period){
   const a=u+i+(rng()-.5)*period*.67,b=v+j+(rng()-.5)*period*.63;
   const h2=3.8+rng()*4.3,k=Math.floor(rng()*3);
   const rearPath=id==='forest-west-lower'&&THEATER_TREE_CLEARANCE.points.some(([x,z],i)=>{
    if(!i)return false;const [p,q]=THEATER_TREE_CLEARANCE.points[i-1],d=THEATER_TREE_CLEARANCE.width/2+5;
    return a>=Math.min(x,p)-d&&a<=Math.max(x,p)+d&&b>=Math.min(z,q)-d&&b<=Math.max(z,q)+d;
   });
   if(rearPath||a>1048||[...BUILDINGS,...HOMES].some(x=>a>x[2]-5&&a<x[2]+x[4]+5&&b>x[3]-5&&b<x[3]+x[5]+5))continue;
   if(id.includes('white')&&(ROADS.some(r=>r.points.some(([x,z],i)=>{if(!i)return false;const [p,q]=r.points[i-1],d=r.width/2+6;return a>=Math.min(x,p)-d&&a<=Math.max(x,p)+d&&b>=Math.min(z,q)-d&&b<=Math.max(z,q)+d;}))||Object.values(SOUTH_LEADS).some(r=>r.some(([x,z],i)=>{if(!i)return false;const [p,q]=r[i-1];return a>=Math.min(x,p)-9&&a<=Math.max(x,p)+9&&b>=Math.min(z,q)-9&&b<=Math.max(z,q)+9;}))))continue;
   rows.push({u:a,v:b,h:h2,k,zone:id});
  }
  return rows;
 });
}
export const LAKE={edge:20,beach:71,beachEnd:977};
export const WELL=Object.freeze([182,304]);
export const WELL_FLAGPOLE=Object.freeze([150,283]);
export const WELL_BEDS=Object.freeze([]); // The marked beds are absent from the waterfront photo.
export const PORCH=Object.freeze({
 depth:1.52,run:.30,halfWidth:.92,toe:1.52,rise:.14,steps:2,stepHalf:.55,stepCenter:.80,top:.42,
});
export const CAMPUS_DORMERS=Object.freeze([-1,1].flatMap(side=>[-.28,.14].map(along=>({side,along}))));
export const PORCH_RAILS=Object.freeze([
 [0,PORCH.depth-.065,PORCH.halfWidth*2,.115],
 [-PORCH.halfWidth+.064,PORCH.depth/2,.115,PORCH.depth],
]);
export function porchPlan(spec,across,out){
 const [, ,u,v,w,h]=spec;
 return [u+w+out/SCALE,v+h/2-across/SCALE];
}
export function porchRails(spec){
 return PORCH_RAILS.map(([a,b,w,d])=>[...porchPlan(spec,a+w/2,b-d/2),d/SCALE,w/SCALE]);
}
export function porchSurface(x,z,spec){
 const [u,v]=mapUV(x,z),[, ,a,b,w,h]=spec,out=(u-a-w)*SCALE,across=(b+h/2-v)*SCALE;
 const {depth,halfWidth,stepCenter,stepHalf,top,run,rise,toe}=PORCH;
 if(out>=0&&out<=depth&&Math.abs(across)<=halfWidth)return top;
 if(Math.abs(out-stepCenter)>stepHalf||across<halfWidth||across>toe)return 0;
 return top-rise*(1+Math.min(PORCH.steps-1,Math.floor((across-halfWidth)/run)));
}
export function porchStepClear(x,z,fromX,fromZ,spec){
 const top=porchSurface(x,z,spec);
 return top<=PORCH.rise+.005||top-porchSurface(fromX,fromZ,spec)<=PORCH.rise+.005;
}
export const CIRCLE_TREES=[
 [615,190,9.8,6.9],[553,146,4.8,4.1],[673,148,4.4,3.8],[568,244,4.1,3.6],[670,235,4.7,3.7],
];
// Four low planted beds outside the core trunk, leaving space to walk between them.
export const CIRCLE_BEDS=[
 [582,129,25,15],[647,127,23,16],[548,204,23,17],[687,202,22,15],
 [603,245,24,16],[647,257,16,11],
];
// This plan has true north at increasing v and true east at decreasing u.
export const CIRCLE_ISLAND_SURFACE='#a7694d',CIRCLE_BED_MULCH='#392c23',GOLD_STAMPED_CONCRETE='#bdb1a2';
const circleBuilding=id=>BUILDINGS.find(row=>row[0]===id);
export const CIVIC_NORTH=Object.freeze({width:1.39,rampDepth:2.93,rise:.46,endInset:.40});
export function civicNorthLayout(spec=circleBuilding('civic')){
 const [,,u,v,w,d]=spec,edge=v+d,top=u+w, east=u+CIVIC_NORTH.endInset/SCALE;
 return {east,top,toe:top+CIVIC_NORTH.rampDepth/SCALE,edge,outer:edge+CIVIC_NORTH.width/SCALE};
}
export function civicNorthSurface(x,z,spec=circleBuilding('civic')){
 const [U,V]=mapUV(x,z),{east,top,toe,edge,outer}=civicNorthLayout(spec);
 if(U<east||U>toe||V<edge||V>outer)return 0;
 const [,,u,v,w,d]=spec,base=heightAt(...world(u+w/2,v+d/2)),landing=base+CIVIC_NORTH.rise;
 const t=U<=top?0:(U-top)/(toe-top),end=heightAt(...world(toe,(edge+outer)/2))+.012;
 return Math.max(0,landing+(end-landing)*t-heightAt(x,z));
}
export const CIVIC_RAMP=Object.freeze({offset:7.27,width:1.42,depth:1.06,deckDepth:1.66,rise:.34,toe:.058});
export const CIVIC_DOOR_OFFSET=2.38; // Viewer’s left from the south facade, marked in Cliff’s photograph.
export function civicSouthRamp(spec=circleBuilding('civic')){
 const [,,u,v,w]=spec;
 const centerU=u+w/2+CIVIC_RAMP.offset/SCALE,halfU=CIVIC_RAMP.width/(2*SCALE);
 return Object.freeze({centerU,halfU,topV:v-CIVIC_RAMP.deckDepth/SCALE,toeV:v-(CIVIC_RAMP.deckDepth+CIVIC_RAMP.depth)/SCALE});
}
export function civicSouthSurface(x,z,spec=circleBuilding('civic')){
 const [u,v]=mapUV(x,z),[,,left,front,w,d]=spec;
 const {centerU,halfU,topV,toeV}=civicSouthRamp(spec);
 const base=heightAt(...world(left+w/2,front+d/2));
 if(v>=topV&&v<=front && u>=left+.25&&u<=left+w-.25)
  return Math.max(0,base+CIVIC_RAMP.rise-heightAt(x,z));
 if(v>=toeV&&v<topV&&Math.abs(u-centerU)<=halfU){
  const t=(v-toeV)/(topV-toeV);
  return Math.max(0,base+CIVIC_RAMP.toe+t*(CIVIC_RAMP.rise-CIVIC_RAMP.toe)-heightAt(x,z));
 }
 return 0;
}
export function civicSouthDoor(spec=circleBuilding('civic')){
 const [,,u,v,w]=spec, doorU=u+w/2+CIVIC_DOOR_OFFSET/SCALE;
 return Object.freeze({u:doorU,v,yaw:Math.PI,approach:[[doorU,v],[doorU,v-33]]});
}
export function gearPlan(spec=circleBuilding('gear')){
 // True east is toward decreasing u (the lake).
 const [,,u,v,w,h]=spec,V=v+h/2,yaw=-Math.PI/2;
 const door=[u,V],toe=[u-20,V];
 return {yaw,door,toe,collider:[u,v,w,h,yaw],lead:[toe,door]};
}
export const gearLead=spec=>gearPlan(spec).lead;
// Keep the existing ring and stamped apron; the approach opens into an
// off-center, swept turn in front of Gear, not a new circular island.
export const GEAR_DRIVE_SWEEP=Object.freeze([[691,62],[727,75],[766,94],[810,103],[841,112],[853,136],[844,164],[824,190],[801,211]].map(Object.freeze));
export const GEAR_BARE_COURT=Object.freeze({u0:785,u1:1007,v0:31,v1:216});
export const atGearCourt=(u,v)=>u>=GEAR_BARE_COURT.u0&&u<=GEAR_BARE_COURT.u1&&v>=GEAR_BARE_COURT.v0&&v<=GEAR_BARE_COURT.v1;
export function goldCourt(gold=circleBuilding('gold'),gear=circleBuilding('gear')){
 const [,,u,v,w,h]=gold,X=u+w/2,front=v+h;
 const slab={u0:u-2,u1:u+w+13,v0:front-2,v1:CIRCLE.center[1]-CIRCLE.radius-2.7};
 const postMap=([x,z])=>[X+x/SCALE,front+(1.6+z)/SCALE];
 const posts=[[-3.2,-.9],[3.2,-.9],[-3.2,1.68],[3.2,1.68]].map(postMap);
 const {toe,door}=gearPlan(gear);
 const shoulderU=Math.min(slab.u1+4,toe[0]-11);
 const apronLink=[Math.min(slab.u1-7,shoulderU-14),slab.v1-11];
 const gearShoulder=[shoulderU,slab.v1-11];
 const gearConnection=[apronLink,gearShoulder,toe,door];
 // Lower gravel mesh meets tessellated ring and stamped surfaces from below.
 // Blend past the circular shoulder into a narrow apron at the Gear approach.
 const [cu,cv]=CIRCLE.center,outer=CIRCLE.radius+.30/SCALE;
 const ringEdge=u=>cv-Math.sqrt(outer**2-(u-cu)**2);
 const start=cu-48;
 // The gravel bed stays under the existing driveway curve even when the
 // shop and its short connector move within the larger bare court.
 const sweepV=GEAR_DRIVE_SWEEP[4][1];
 const shoulder=cu+110, end=toe[0]+5;
 const rows=Array.from({length:65},(_,i)=>{
  const U=start+(end-start)*i/64;
  const blend=Math.max(0,(U-shoulder)/(end-shoulder));
  const vTop=U<=shoulder?ringEdge(U)+.3:ringEdge(shoulder)+.3+(sweepV+10-ringEdge(shoulder)-.3)*blend;
  const gearT=Math.max(0,(U-gearShoulder[0])/(toe[0]-gearShoulder[0]));
  const vBottom=U<=gearShoulder[0]+7?slab.v1-.18:gearShoulder[1]+(sweepV-gearShoulder[1])*Math.min(1,gearT)-3;
  return [[U,vBottom],[U,Math.max(vBottom,vTop)]];
 });
 return {slab,posts,gearConnection,transition:rows};
}
export const UPHILL=376,DOWNHILL=128;
const unit=v=>Math.max(0,Math.min(1,v));
export const TAN_PASTURE=Object.freeze({u0:56,u1:402,v0:981,v1:1205,height:-1.82});
const smooth=t=>{const s=unit(t);return s*s*(3-2*s);};
// The uphill yard may keep its slope, but not inside the photo-matched siding.
const DEV_WEST_GRADE=Object.freeze({startU:181,fullU:203,startV:10,endV:220});
export function devWestGrade(u,v,raw){
 const g=DEV_WEST_GRADE,w=DEV_WEST_WALK,w1=w.u1+westWingWalkOffset(v),outer=w1+w.wallDepth/SCALE;
 const span=smooth((v-g.startV)/(w.v0-g.startV))*smooth((g.endV-v)/(g.endV-(w.v1+16)));
 const base=-2.55*smooth((UPHILL-g.startU)/(UPHILL-DOWNHILL))-.035;
 const wallT=smooth((u-(w1+.22))/(outer-w1-.44));
 const shoulder=base+1.15+(Math.max(0,raw-(base+1.15)))*smooth((u-outer)/19);
 const localCeiling=base+(Math.min(raw,shoulder)-base)*wallT;
 const influence=smooth((u-g.startU)/(g.fullU-g.startU))*span;
 return raw-Math.max(0,raw-localCeiling)*influence;
}
export function heightAt(x,z){
 const u=x/SCALE+615,v=z/SCALE+190;
 const grade=unit((UPHILL-u)/(UPHILL-DOWNHILL));
 const down=grade*grade*(3-2*grade)*2.55;
 // The lakeward shoulder is lower; the north access bends around its head.
 // Pasture sits just above the lake but does not turn into a separate pond.
 const p=TAN_PASTURE,westBlend=smooth((u-(p.u0-35))/35)*smooth(((p.u1+40)-u)/40),
 extent=smooth((v-(p.v0-27))/27)*smooth(((p.v1+23)-v)/23);

 // Shallow pine berm visible from the lake. Deform the sand itself, not a
 // detached slab, and taper fully before the gravel edge and swim landing.
 const berm=motherBermHeight(u,v,shorelineEdge(v));
 return devWestGrade(u,v,-down+(p.height+down)*westBlend*extent+berm+southApartmentGrade(u,v));
}
export const mapUV=(x,z)=>[x/SCALE+615,z/SCALE+190];
export function walkable(x,z,blockers=[]){
 const [u,v]=mapUV(x,z);
 if(u<shorelineEdge(v)+3.2||u>1052||v<SOUTH_LIMIT+4||v>1369)return false;
 return !blockers.some(([a,b,w,h,rotation=0])=>{
  if(!rotation)return u>a-3&&u<a+w+3&&v>b-3&&v<b+h+3;
  const x=u-a-w/2,z=v-b-h/2,c=Math.cos(rotation),s=Math.sin(rotation);
  return Math.abs(x*c-z*s)<w/2+3&&Math.abs(x*s+z*c)<h/2+3;
 });
}

export const RESTAURANT_STEPS=Object.freeze({run:.29,deck:.40,rise:.12,half:1.24,rail:.06});
export function restaurantStepPlan(spec){
 const {yaw,door}=restaurantPlan(spec),x=Math.sin(yaw),z=Math.cos(yaw),dx=Math.cos(yaw),dz=-Math.sin(yaw);
 const local=(a,b)=>[door[0]+(dx*a+x*b)/SCALE,door[1]+(dz*a+z*b)/SCALE];
 const {half,deck,run,rail}=RESTAURANT_STEPS,depth=deck+3*run;
 const rails=[-1,1].map(sign=>{
  const [u,v]=local(sign*(half+rail/2),depth/2);
  return [u-rail/(2*SCALE),v-depth/(2*SCALE),rail/SCALE,depth/SCALE,yaw];
 });
 return {local,rails,depth};
}
export function restaurantStepSurface(x,z,spec){
 const [u,v]=mapUV(x,z),{yaw,door}=restaurantPlan(spec),a=(u-door[0])*SCALE,b=(v-door[1])*SCALE;
 const across=a*Math.cos(yaw)-b*Math.sin(yaw),out=a*Math.sin(yaw)+b*Math.cos(yaw);
 const {half,deck,run,rise}=RESTAURANT_STEPS;
 if(out<0||out>deck+3*run||Math.abs(across)>half)return 0;
 return out<=deck?rise*3:rise*Math.max(1,3-Math.floor((out-deck)/run));
}
