import {startRemote as preloadLocalZoe} from './local-zoe-player.js';
import {CAMPERS as LOCAL_CAMPERS} from './camper-presets.js';
import {isRealmOnlyBuilding,realmBuildingSet} from './crc-realm-buildings.js?v=204';
import {MAIN_STREET_CHIP_COLOR,streetPhotoVerges,mountMainStreetPhoto} from './main-street-photo.js?v=207';
import {makeGameplayAudio,logLiftCue} from './crc-gameplay-audio.js?v=186';
import {openRealmMode,realmFit,makeRealmVitals,mountRealmModeMenu,realmMistAt} from './realm-mode.js?v=178';
import {placeName,CAMP_CABIN_NAMES,TRI_CABIN_DOORS} from './realm-mode-place-names.js?v=272';
import {mountBeckeryOutlook} from './room-art/beckery-outlook.js?v=173';
import {mountRealmMusic,REALM_SCORE} from './crc-background-music.js?v=188';
import {makeNightLamps} from './crc-night-lamps.js?v=166';
import {mountStormAtmosphere,makePineWind} from './crc-storm-atmosphere.js?v=166';
import {mountStormRain,RAIN_LIMITS} from './crc-storm-rain.js?v=137';
import {mountWetSurfaces} from './crc-wet-surfaces.js?v=137';
import {mountApiary} from './crc-apiary.js?v=131';
import {makeBlueprint} from './crc-blueprint.js?v=131';
import {mountWeatherWorld} from './crc-weather-world.js?v=164';
import {isWeatherPlaytest,mountWeather} from './crc-weather.js?v=storm-audio-lifetime2';
import {wantsMobileWelcome,mountMobileWelcome} from './crc-mobile-welcome.js?v=129';
import {BUILD_PLANS,guideMotion,makeBuildBook} from './crc-build-guide.js?v=166';
import {mountWestern} from './crc-western.js?v=175';
import {WEST_NODES,WEST_PATH,WEST_BRANCHES,WEST_LABELS,WEST_WELCOME,WEST_TRAILHEAD,westForestClear,westLaneDistance,westernArea} from './crc-western-plan.js?v=131';
import {bindCampTouch} from './crc-touch-controls.js?v=233';
import {mountWaterfrontPodium,PODIUM} from './crc-podium.js?v=lake-center1';
import {mountRuthCart} from './crc-ruth-cart.js?v=night-route1';
import {mountDevWestWing} from './crc-dev-west-wing.js?v=164';
import {WEST_WING,westWingWalkOffset} from './crc-dev-west-wing-plan.js?v=164';
import {mountPastureCows} from './crc-cows.js';
import {shorelineEdge,beachInland,shoreRows,cabinChips} from './crc-shoreline.js';
import {WATERFRONT_FIRE,FIRE_APPROACH,fireBenchPlan} from './crc-waterfront-fire.js?v=marked-seating2';
import {mountDoorGlow} from './crc-door-glow.js?v=1';
import {openCampusWardrobe} from './campus-wardrobe.js?v=213';
import {CLAY_DAY,cozyGround,matteScenery} from './cozy-daylight.js';
import {mountCamperLab} from './crc-camper-ui.js?v=274canvaszoeglb';
import {camperContact,clearsCamperStep} from './crc-contact.js';
import {mountStorefrontSign} from './crc-storefront-signs.js';
import {mountMapZoom} from './crc-map-zoom.js?v=47';
import {clayBox,clayPine,claySky,paintCampMark} from './crc-clay-world.js?v=137';
import {mountCrcNpcs} from './crc-npcs.js?v=228';
import {mountCrcShopBrowse} from './crc-shop-browse.js?v=215';
import {createCrcPlayer} from './crc-player.js?v=271';
import {circleSkin,scatterCircleVerge,warmSunShadows,bakeCircleSun,campPlayerRim,campLightingProfile} from './circle-clay.js?v=192';
import {MAIN_STREET_ROWS,MAIN_STREET_WEST_FRONTAGE,mainStreetSurfaceSpan,PLAYGROUND_PLOT} from './municipal-junction.js?v=209';
import {clearWalkSpawn} from './walk-spawn.js';
import {iceCubeForecourt,ICE_CUBE_BARE,ICE_CUBE_CHIPS} from './ice-cube-forecourt.js?v=272';
import {campCastle} from './camp-castle.js';
import {poultryStation} from './poultry-station.js';
import {fitGarden} from './circle-garden.js?v=166';
import {mountCircleGarden} from './circle-garden.js?v=166';
import {DAISY,daisySurface,mountWaterfrontLandmarks} from './waterfront-landmarks.js?v=133';
import {adirondack,mountCITPlaque} from './camp-artifacts.js?v=no-wood-sign';
import {MUNICIPAL_DOWNHILL,MUNICIPAL_WALK_HALF,BEAR_WELCOME_SITE,mountMunicipalDetails} from './municipal-downhill.js?v=upper-only1';
import {mountWaterfrontDetails,WATERFRONT_DETAIL_SITES} from './waterfront-details.js?v=shore-lots-shift1';
import {CIRCLE_FLAGSTONE,CIRCLE_DOWNHILL_PAVING,mountDownhillTrees} from './circle-downhill-art.js?v=195';
import {mountPlayground,mountPlaygroundGround,PLAYGROUND_EDGE,PLAY_CHIPS} from './playground-art.js?v=209';
import {pastureOutsideFootprints} from './pasture-footprints.js';
import {whiteCastleCourt} from './white-castle-court.js';
import {hearthFlame} from './hearth-flame.js';
import {devLakeLanding,DEV_APRON_CONCRETE,DEV_APRON_RISE,devHouseDeckDatum,devNorthApproach,devNorthWalkLift,DEV_GRAVEL_JOIN,devGravelStart,devGravelAt,devHospitalGravelAt,DEV_HOSPITAL_GRAVEL} from './dev-lake-landing.js?v=pet-shop-path1';
import {DEV_WALK_CONCRETE,mountDevWestWalk,devWestSlabLift} from './dev-west-walk.js?v=164';
import {campusLakeDeckParts} from './campus-lake-deck.js';
import {streetWall} from './street-palette.js';
import {makeNookHatchArt,makeNookHatchControl,nookHatchPlan} from './nook-service.js?v=272';
import {makeStoreWalk,storeDoors} from './store-doors.js?v=204';
import {hearthSeats,addTavernHearthSeats} from './tavern-hearth-seats.js';
import {lisaHearthGround} from './lisa-hearth-ground.js?v=214';
import {makeStoreRoomScenes} from './store-room-scenes.js?v=273';
import {batchOpaqueArchitecture} from './opaque-batches.js';
import {MAIN_STREET_LIFT,FLUSH_BORDER_LIFT,mainStreetShoulderLift} from './main-street-grade.js?v=205';
import {OFFICE_GRANITE,OFFICE_TREE_RING,mountOfficeTreeRing} from './office-tree-ring.js?v=272';
import {BECKERY_SIDE_COLOR,BECKERY_SIDE_FINISH,beckerySideGround} from './beckery-ground.js?v=198';
import {applyGround} from './ground-materials.js?v=198';
import {CAMP_ROUTE_GRAVEL,CAMP_ROUTE_SURFACE,makeWestGravelRibbon,mainStreetGravelPatches} from './camp-gravel-route.js?v=205';
import {photoBuilding,PHOTO_BUILDINGS} from './photo-buildings.js?v=229';
import {decksFor,deckPoint,deckStairPoint,deckSurface,deckStepClear,DECK_STEP} from './decks.js';
import {outlinedHouse,houseOutlineEdges,lotOutlineVisible} from './home-outline.js?v=207';
import {makeMotherTree} from './mother-tree.js?v=full-canopy';
import {playSouthBell} from './bell.js';
import {LAMP_SITES,WAGON_WHEELS,WAGON_RAIL_WINGS,CIRCLE_PATH_RAILS,DEV_SIDE_FENCE,MUNICIPAL_SPLIT_RAIL,TAVERN_HEARTH,SHORE_COLORS,ropePosts,streetDetailsBlockers,shoreCabinSpec,MAIN_GRAVEL,MAIN_BIRCHES,AFRAME_CORNER,mainBirchBlockers,sharedDoorWalk,CIRCLE_CONCRETE,EAST_CIRCLE_WALK,MOTHER_TREE,MOTHER_ROOF_SIGHTLINE,motherTreeCollider,WEST_ACCESS_TREES,DEV_DORMERS,SHORE_CHIP_SHOULDERS,SHORE_CHIP_COLOR,LAKESIDE_PINE_SITES,saleLotPlants} from './north-details.js?v=273';
import {COLT_TOWER,mountColtTower} from './colt-climbing-tower.js?v=220';
import {SOUTH_LIMIT,SOUTH_LEADS,whiteUV,MARKET_SPRUCES,WHITE_APARTMENT_LAWN,WHITE_GOLD_CLEAR,SOUTH_APARTMENT_GRADE_U,SOUTH_APARTMENT_GRADE_V,SOUTH_BELL,nearSouthBell,SOUTH_MALL_PORTAL,FIRE_CIRCLE_PINES} from './white-layout.js?v=210';
import * as T from 'three';
import {SoftRenderer} from './soft.js?v=190';
import {world,mapUV,heightAt,walkable,DEV_WEST_WALK,ROADS,WEST_ARRIVAL,westArrivalAt,WHEEL_SIDE_PATH_U,CIRCLE,CIRCLE_FOOTPATH,WHEEL_TRAIL_V,circleFootpathPoint,BUILDINGS,HOMES,ZONES,LAKE,SCALE,CIRCLE_TREES,CIRCLE_BEDS,CIRCLE_ISLAND_SURFACE,CIRCLE_BED_MULCH,GOLD_STAMPED_CONCRETE,CIVIC_RAMP,CIVIC_NORTH,civicNorthLayout,civicNorthSurface,civicSouthRamp,civicSouthSurface,civicSouthDoor,gearPlan,GEAR_BARE_COURT,GEAR_DRIVE_SWEEP,atGearCourt,goldCourt,gearLead,beckeryApron,mainStreetLeads,THEATER_COURTYARD,COURTYARD_CHIPS,COURTYARD_LANDSCAPE_STRIPS,THEATER_GRAVEL_ROWS,restaurantPlan,restaurantStepPlan,restaurantStepSurface,RESTAURANT_STEPS,WELL_FLAGPOLE,PORCH,CAMPUS_DORMERS,porchSurface,porchStepClear,porchPlan,porchRails,forestPoints} from './layout.js?v=theater-gravel1';

const $=id=>document.getElementById(id), root=$('world'), stage=new T.Scene();
let renderer; try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});}catch{renderer=new SoftRenderer();}
const soft=renderer instanceof SoftRenderer;document.documentElement.dataset.localRenderer=soft?"software":"webgl";stage.background=new T.Color(CLAY_DAY.fog);stage.userData.sky2D=CLAY_DAY.warmSky;stage.fog=new T.FogExp2(CLAY_DAY.fog,CLAY_DAY.fogDensity);
renderer.setPixelRatio(Math.min(1.35,devicePixelRatio));root.append(renderer.domElement);
const CAMP_DAY=campLightingProfile(CLAY_DAY);
const ambient=new T.HemisphereLight(CAMP_DAY.sky,CAMP_DAY.ground,CAMP_DAY.ambientIntensity);stage.add(ambient);
const sun=new T.DirectionalLight(CAMP_DAY.sun,CAMP_DAY.sunIntensity);sun.position.set(...CLAY_DAY.sunOffset);stage.add(sun);
const pineWind=makePineWind(T),stormAtmosphere=mountStormAtmosphere(T,{stage,sun,ambient,day:CAMP_DAY});
const weatherCanvas=mountStormRain(T,$('storm-streaks'),{budget:matchMedia('(pointer:coarse)').matches?RAIN_LIMITS.touch:RAIN_LIMITS.desktop});
const bark=o=>(o.userData.weatherWetSurface=.70,o);
const crown=(o,h)=>(o.userData.weatherWetSurface=.30,pineWind.crown(o,h),o);
const mats=new Map(),m=(color)=>{if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.95}));return mats.get(color);};
const mesh=(g,c,x,y,z,p=stage)=>{const o=new T.Mesh(g,typeof c==='string'?m(c):c);o.position.set(x,y,z);p.add(o);return o;};
const box=(w,h,d,c,x,y,z,p)=>{
 const g=c?.map?new T.BoxGeometry(w,h,d):clayBox(T,w,h,d),o=mesh(g,c,x,y,z,p);
 if(g.userData.sharedClay){o.userData.sharedGeometry=true;o.userData.softStarterSurface=true;o.userData.softClip=true;}return o;
};
const blockers=[],groundMats=new Map();
const modeBuildings=realmBuildingSet(blockers),modeMapSites=[];
const BECKERY_DECOMPOSED_GRANITE='#b49973',BECKERY_WOOD_CHIPS='#aa8a62';
const groundKinds={
 [CAMP_ROUTE_GRAVEL]:CAMP_ROUTE_SURFACE,[BECKERY_SIDE_COLOR]:BECKERY_SIDE_FINISH,
 [MAIN_STREET_CHIP_COLOR]:'play-chips',[OFFICE_GRANITE]:'decomposed',[BECKERY_DECOMPOSED_GRANITE]:'decomposed',[BECKERY_WOOD_CHIPS]:'chips',
 '#849f64':'grass','#d9be81':'sand','#789b57':'grass','#71964f':'grass','#9bab61':'grass',
 '#8baa6d':'grass','#a9a680':'grass',[PLAY_CHIPS]:'play-chips','#ccb07d':'soil','#bba67e':'soil','#b5a187':'soil','#d4c29c':'chips',
 '#9b866e':'fine-civic-gravel',[ICE_CUBE_BARE]:'fine-civic-gravel',[ICE_CUBE_CHIPS]:'chips',[CIRCLE_FLAGSTONE]:'split-flagstone',[CIRCLE_DOWNHILL_PAVING]:'aged-paving','#b2b1a9':'flagstone','#af9f89':'soil','#bdad95':'gravel','#c2b49b':'gravel',
 '#ddd6c7':'concrete','#696864':'fine-civic-gravel','#99938a':'riverstone','#cabda0':'gravel','#b0a799':'fine-civic-gravel','#d0bea1':'gravel',[MAIN_GRAVEL]:'gravel',[SHORE_CHIP_COLOR]:'chips',[CIRCLE_CONCRETE]:'concrete',[CIRCLE_ISLAND_SURFACE]:'decomposed',[CIRCLE_BED_MULCH]:'chips',[GOLD_STAMPED_CONCRETE]:'stamped',[DEV_APRON_CONCRETE]:'concrete',[DEV_WALK_CONCRETE]:'concrete',[COURTYARD_CHIPS]:'chips',
};
const wetGround={grass:.58,soil:.68,chips:.38,'play-chips':.38,decomposed:.54,gravel:.64,[CAMP_ROUTE_SURFACE]:.64,[BECKERY_SIDE_FINISH]:.59,'fine-civic-gravel':.50,'split-flagstone':.72,'aged-paving':.69,flagstone:.70,concrete:.64,stamped:.64,riverstone:.75};
const surface=(g,color,x=0,z=0)=>{
 const kind=groundKinds[color];
 if(wetGround[kind])g.userData.weatherWetSurface=wetGround[kind];
 return applyGround(T,g,kind,kind===CAMP_ROUTE_SURFACE?color:cozyGround(T,kind,color),groundMats,x,z)??color;
};
function ground(u0,u1,v0,v1,nx,nz,color,offset=0,level=null,order=-4){
 const p=[],idx=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const [x,z]=world(u0+(u1-u0)*i/nx,v0+(v1-v0)*j/nz);p.push(x,(level??heightAt(x,z))+offset,z);}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1;idx.push(a,c,b,b,c,c+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();
 const o=mesh(g,surface(g,color),0,0,0);o.userData.road=order;return o;
}
{
 const us=[...SOUTH_APARTMENT_GRADE_U,...Array.from({length:33},(_,i)=>870+i*5.5),...Array.from({length:33},(_,i)=>20+1065*i/32),106,123,145,163,181,193,203,224,243,251,253,261,275,DEV_WEST_WALK.u1,DEV_WEST_WALK.u1+.22,DEV_WEST_WALK.u1+DEV_WEST_WALK.wallDepth/SCALE-.22,DEV_WEST_WALK.u1+DEV_WEST_WALK.wallDepth/SCALE,DEV_WEST_WALK.u1+DEV_WEST_WALK.wallDepth/SCALE+9,WEST_WING.u1,286,295,300,DEV_WEST_WALK.u1+westWingWalkOffset(120),DEV_WEST_WALK.u1+westWingWalkOffset(120)+DEV_WEST_WALK.wallDepth/SCALE,312].sort((a,b)=>a-b);
 const vs=[...SOUTH_APARTMENT_GRADE_V,...Array.from({length:37},(_,i)=>227+i*9),...Array.from({length:100},(_,i)=>SOUTH_LIMIT+(1420-SOUTH_LIMIT)*i/99),10,20,23,25,27,179,186,188,198,203,218,242,262,282,303,324,345,366].filter(v=>v>=SOUTH_LIMIT).sort((a,b)=>a-b),p=[],ix=[];
 for(const v of vs)for(const u of us){const [x,z]=world(u,v);p.push(x,heightAt(x,z),z);}
 for(let j=0;j<vs.length-1;j++)for(let i=0;i<us.length-1;i++){const a=j*us.length+i,b=a+us.length;ix.push(a,b,a+1,a+1,b,b+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
 // The clearing is color on the terrain itself, not a competing overlay.
 const cap=t=>Math.min(1,Math.max(0,t)),sm=t=>{const x=cap(t);return x*x*(3-2*x);};
 const tint=[],colors=[],sand=new T.Color('#baa489'),grass=new T.Color(cozyGround(T,'grass','#849f64'));
 for(const v of vs)for(const u of us){
  const high=216+8*Math.sin((v-243)*.036),w=(.78+.14*Math.sin(v*.073+u*.064))*sm((u-99)/30)*sm((high-u)/46)*sm((v-195)/36)*sm((375-v)/53);
  const distance=westernArea(u,v)?westLaneDistance(u,v):Infinity;
  const track=sm((10.2-distance)/4)*sm((u-870)/18)*.88;
  const b=Math.max(track,w);
  tint.push(b);colors.push(1+(sand.r/grass.r-1)*b,1+(sand.g/grass.g-1)*b,1+(sand.b/grass.b-1)*b);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.setAttribute('clearing',new T.Float32BufferAttribute(tint,1));
 const grassMat=surface(g,'#849f64'),mat=grassMat.clone();mat.userData={...grassMat.userData};mat.vertexColors=true;
 const field=mesh(g,mat,0,0,0);field.name='Open shoreline pine-needle clearing and surrounding lawn';
 field.userData.road=-4;field.userData.softSurfaceSeam=.62;field.userData.clearingColor=sand;

}
function groundStrip(rows,cols,color,offset,order,name,{flat=null,fade=null}={}){
 const verts=[],ix=[],alpha=[];
 for(const [v,a,b] of rows)for(let i=0;i<=cols;i++){
  const t=i/cols,[x,z]=world(a+(b-a)*t,v);
  verts.push(x,flat??heightAt(x,z)+offset,z);if(fade)alpha.push(1,1,1,fade(v,t));
 }
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<cols;i++){
  const a=j*(cols+1)+i,b=a+cols+1;ix.push(a,b,a+1,a+1,b,b+1);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(ix);g.computeVertexNormals();
 let mat=surface(g,color);
 if(fade){g.setAttribute('color',new T.Float32BufferAttribute(alpha,4));const base=mat;mat=base.clone();mat.userData={...base.userData};mat.vertexColors=true;mat.transparent=true;mat.depthWrite=false;}
 const o=mesh(g,mat,0,0,0);o.name=name;o.userData.road=order;
 if(fade){o.userData.softGroundEdge=true;o.renderOrder=order-20;}return o;
}
const beachRows=shoreRows(SOUTH_LIMIT,977).map(v=>[v,shorelineEdge(v),beachInland(v)]);
const waterRows=shoreRows(SOUTH_LIMIT,1420).map(v=>[v,-172,shorelineEdge(v)]);
const chipRows=shoreRows(269,970).map(v=>[v,...cabinChips(v)]);
groundStrip(beachRows,14,'#d9be81',.023,-3,'Beach sand and widened dry Daisy apron');
groundStrip(waterRows,3,'#559ca7',0,-2,'Lake with local Daisy shoreline',{flat:-2.67});
groundStrip(chipRows,20,PLAY_CHIPS,.033,2,'Wood chips along the lakefront cabins',{
 fade:(v,t)=>Math.min(1,(970-v)/21,(v-269)/23,(1-t)*9)});
const devBareRows=shoreRows(-213,226).map(v=>{
 const t=Math.sin(v*.062)*3+Math.sin(v*.13)*2;
 return [v,Math.max(53,shorelineEdge(v)+29)+.4*t,Math.min(117+3*t,devLakeLanding().apron.u0+(v<27?41:5))];
});
groundStrip(devBareRows,13,PLAY_CHIPS,.028,1,'Mostly bare wood chips around the Dev House lake frontage',{
 fade:(v,t)=>Math.min(1,(v+213)/25,(226-v)/18,t*10,(1-t)*10)});
const hospitalGravelRows=shoreRows(DEV_HOSPITAL_GRAVEL[0][0],27).map(v=>[v,...devHospitalGravelAt(v)]);
groundStrip(hospitalGravelRows,8,MAIN_GRAVEL,.035,4,'Dev House gravel route ending at the lakefront Pet Shop',{
 fade:(v,t)=>Math.min(1,(v+251)/10,t*7,(1-t)*7)});
// Wood chips run up to the dirt road across the gathering slope. The
// side fringes stay irregular and only soften outside the viewing area.
const fireHillChips=shoreRows(-174,14).map(v=>[v,228+5*Math.sin(v*.069),338+2.4*Math.sin(v*.055)]);
groundStrip(fireHillChips,16,PLAY_CHIPS,.026,2,'Fire Circle wood chips extend uphill to the dirt road',{
 fade:(v,t)=>Math.min(1,(v+174)/15,(14-v)/14,t*9)});
const tanPoultryLot=[137,1031,44.7,61];
for(const p of pastureOutsideFootprints([20,408,966,1225],[tanPoultryLot])) ground(...p,11,11,'#789b57',.022,null,-3);
function line(a,b,width,color,offset=.034){
 const w=width/2;
 if(a[0]===b[0])return ground(a[0]-w,a[0]+w,Math.min(a[1],b[1])-w,Math.max(a[1],b[1])+w,5,Math.ceil(Math.abs(a[1]-b[1])/21)+1,color,offset,null,4);
 if(a[1]===b[1])return ground(Math.min(a[0],b[0])-w,Math.max(a[0],b[0])+w,a[1]-w,a[1]+w,Math.ceil(Math.abs(a[0]-b[0])/12)+1,3,color,offset,null,4);
}
function diagonal(a,b,width,color){
 const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),nx=-dz/len*width/2,nz=dx/len*width/2,verts=[],ix=[];
 for(let i=0;i<=10;i++)for(const j of [-1,1]){
  const [x,z]=world(a[0]+dx*i/10+nx*j,a[1]+dz*i/10+nz*j);verts.push(x,heightAt(x,z)+.052,z);
 }
 for(let i=0;i<10;i++){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(ix);g.computeVertexNormals();
 const o=mesh(g,surface(g,color),0,0,0);o.material.side=T.DoubleSide;o.userData.road=5;
}
const paving='#af9f89';
function buildCircleFootpath(){
 const cols=12;
 for(const [from,to,rows,finish,name] of [
  [.23,.52,42,'#ddd6c7','Very light stone sidewalk by the Dev House garden'],
  [.52,1,64,CIRCLE_FLAGSTONE,'Continuous weathered flagstone from the wheels toward the Dev House']
 ]){
  const verts=[],indices=[],edge=[];
  for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
   const t=from+(to-from)*i/rows,a=j/cols*2-1,[U,V]=circleFootpathPoint(t,a);
   const fade=Math.min(1,t*23,(1-t)*27);
   const wobble=(.46*Math.sin(i*.39)+.37*Math.sin(i*1.43+a*1.7)+.19*Math.sin(i*2.77))*fade;
   const [x,z]=world(U,V+wobble*(.13+.87*Math.abs(a)**4));
   verts.push(x,heightAt(x,z)+.046,z);
   const ends=Math.min(1,from===.52?1:i/1.8,to===.52?1:(rows-i)/1.4),sides=Math.min(1,j/1.10,(cols-j)/1.10);
   edge.push(1,1,1,ends*sides);
  }
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   const a=i*(cols+1)+j,b=a+cols+1;indices.push(a,a+1,b,b,a+1,b+1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();
  g.setAttribute('color',new T.Float32BufferAttribute(edge,4));
  const original=surface(g,finish),mt=original.clone();mt.userData={...original.userData};mt.vertexColors=true;mt.transparent=true;mt.depthWrite=false;
  const o=mesh(g,mt,0,0,0);o.name=name;o.userData.road=4;o.userData.softGroundEdge=true;
 }
}
buildCircleFootpath();
{
 // Individual offset slabs along the last photographed curve, not a staircase.
 for(const [i,t] of [.017,.043,.073,.101,.129,.157,.191,.220].entries()){
  const [u,v]=circleFootpathPoint(t,.17*Math.sin(i*2.8)),[x,z]=world(u,v),[u1,v1]=circleFootpathPoint(t+.006,0);
  const dir=Math.atan2(v1-v,u1-u),cos=Math.cos(dir),sin=Math.sin(dir);
  const outline=[[-.48,-.37],[.24,-.45],[.51,-.27],[.47,.27],[.08,.40],[-.42,.32],[-.53,-.07]];
  const g=new T.BufferGeometry(),vertices=[x,heightAt(x,z)+.065,z],indices=[];
  for(let j=0;j<outline.length;j++){
   const [a,b]=outline[j],k=1+.15*Math.sin(i*3.15+j*2.13);
   const px=x+k*(cos*a-sin*b),pz=z+k*(sin*a+cos*b);
   vertices.push(px,heightAt(px,pz)+.017+.006*(i%3),pz);
   indices.push(0,1+(j+1)%outline.length,j+1);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();
  const stone=mesh(g,surface(g,'#ddd6c7'),0,0,0);stone.name='Dev House spaced flagstone '+(i+1);stone.userData.road=4;
 }
}
function mountMainStreetStrips(patches,color,offset,order,name){
 const verts=[],idx=[],alpha=[];
 const fade=patches.some(p=>p.fade);
 const ease=t=>{const q=Math.min(1,Math.max(0,t));return q*q*(3-2*q);};
 for(const {rows,cols,fade:joinCircle,underlap=0} of patches){
  const first=verts.length/3;
  for(const [v,a,b] of rows)for(let i=0;i<=cols;i++){
   const [x,z]=world(a+(b-a)*i/cols,v);verts.push(x,heightAt(x,z)+offset-underlap,z);
   if(fade)alpha.push(1,1,1,joinCircle?ease((v-295)/16):1);
  }
  for(let k=1;k<rows.length;k++)for(let j=0;j<cols;j++){
   const a=first+(k-1)*(cols+1)+j,b=a+cols+1;idx.push(a,b,a+1,a+1,b,b+1);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();
 const finish=surface(g,color);let mat=finish;
 if(fade){
  g.setAttribute('color',new T.Float32BufferAttribute(alpha,4));
  mat=finish.clone();mat.userData={...finish.userData};
  mat.vertexColors=true;mat.transparent=true;mat.depthWrite=false;
 }
 const o=mesh(g,mat,0,0,0);
 if(fade){o.userData.softGroundEdge=true;o.userData.softEdgeQuads=true;o.renderOrder=order-20;}
 o.name=name;o.userData.road=order;o.userData.softStarterSurface=true;
}
const mainGravelPatches=mainStreetGravelPatches(MAIN_STREET_ROWS,BUILDINGS.find(b=>b[0]==='civic'));
mainGravelPatches[1].underlap=.0015;
mountMainStreetStrips([{rows:MAIN_STREET_WEST_FRONTAGE,cols:14,fade:false}],CAMP_ROUTE_GRAVEL,MAIN_STREET_LIFT-.0015,3,'Continuous gravel in place of the west Main Street lawn');
mountMainStreetStrips(mainGravelPatches,CAMP_ROUTE_GRAVEL,MAIN_STREET_LIFT,6,'Continuous Main Street gravel past the Municipal rock bed');
const photoVerges=streetPhotoVerges();
for(const {rows,name,fade} of photoVerges){
 const chips=groundStrip(rows,18,MAIN_STREET_CHIP_COLOR,MAIN_STREET_LIFT-.0004,5,name,{fade});
 chips.userData.softStarterSurface=true;
}
mountMainStreetPhoto(T,{stage,world,heightAt,mesh,blockers,scale:SCALE});

for(const road of ROADS)for(let i=1;i<road.points.length;i++){
 if(road.id==='Main Street')continue;
 if(road===CIRCLE_FOOTPATH||road===WEST_ARRIVAL)continue;
 if(road.id==='Lakeshore Lane'&&i===1){
  const start=devGravelStart(),end=road.points[i][1]+road.width/2;
  const sections=[start,devLakeLanding().apron.v1,DEV_GRAVEL_JOIN,end],verts=[],ix=[],cols=6;
  const rows=sections.flatMap((a,k)=>k===sections.length-1?[a]:Array.from({length:Math.ceil((sections[k+1]-a)/10)},(_,j)=>a+(sections[k+1]-a)*j/Math.ceil((sections[k+1]-a)/10)));
  for(const v of rows){const [lo,hi]=devGravelAt(v);for(let j=0;j<=cols;j++){
   const [x,z]=world(lo+(hi-lo)*j/cols,v);verts.push(x,heightAt(x,z)+.034,z);
  }}
  for(let k=0;k<rows.length-1;k++)for(let j=0;j<cols;j++){const a=k*(cols+1)+j,b=a+cols+1;ix.push(a,b,a+1,a+1,b,b+1);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(ix);g.computeVertexNormals();
  const lane=mesh(g,surface(g,MAIN_GRAVEL),0,0,0);lane.name='Connected lake gravel and Dev frontage';lane.userData.road=5;lane.userData.softStarterSurface=true;
  continue;
 }
 const gravel=road.surface==='gravel';
 if(road.flush){
  const [a,b]=[road.points[i-1],road.points[i]],o=ground(a[0],b[0]+9.5,a[1]-road.width/2,a[1]+road.width/2,20,5,CAMP_ROUTE_GRAVEL,MAIN_STREET_LIFT-.002,null,5);
  o.name='Gravel connector at the Municipal ramp and playground';o.userData.softStarterSurface=true;continue;
 }
 const o=line(road.points[i-1],road.points[i],road.width,gravel?MAIN_GRAVEL:road.surface==='flagstone'?'#b2b1a9':paving,road.trail?.061:.034);
 if(gravel||road.surface==='flagstone'){o.userData.road=5;o.userData.softStarterSurface=true;}
}
for(const [lo,hi,a,b] of SHORE_CHIP_SHOULDERS){
 const edge=ground(lo,hi,a,b,2,34,SHORE_CHIP_COLOR,.051,null,5);edge.userData.softStarterSurface=true;
}
{
 const verts=[],ix=[],cols=6,rows=56;
 for(let i=0;i<=rows;i++){
  const {u,v,halfWidth,nx,nz}=westArrivalAt(i/rows);
  for(let j=0;j<=cols;j++){
   const off=(j/cols*2-1)*halfWidth,[x,z]=world(u+nx*off,v+nz*off);
   verts.push(x,heightAt(x,z)+.035,z);
  }
 }
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
  const a=i*(cols+1)+j,b=a+cols+1;ix.push(a,a+1,b,b,a+1,b+1);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(ix);g.computeVertexNormals();
 const o=mesh(g,surface(g,CAMP_ROUTE_GRAVEL),0,0,0);o.name='West arrival continuous flared gravel sweep';
 o.userData.road=5;o.userData.softStarterSurface=true;
}
{
 const g=makeWestGravelRibbon(T,WEST_PATH,world,heightAt);
 const finish=surface(g,CAMP_ROUTE_GRAVEL),mat=finish.clone();
 mat.userData={...finish.userData};mat.vertexColors=true;mat.transparent=true;mat.depthWrite=false;
 const lane=mesh(g,mat,0,0,0);lane.name='Western Frontier to County O packed gravel';
 lane.userData.road=6;lane.userData.softGroundEdge=true;lane.userData.softStarterSurface=true;lane.renderOrder=-14;
}
const [cx,cz]=world(...CIRCLE.center),r=CIRCLE.radius*SCALE;
const vergeRadius=r+.47;
const circleSurface=(inner,outer,feather,y,c,order,name)=>{
 const g=circleSkin(T,{inner,outer,cx,cz,heightAt,y,feather});
 const original=surface(g,c,cx,cz),mat=original.clone();
 mat.userData={...original.userData};mat.vertexColors=true;mat.transparent=true;mat.depthWrite=false;
 const o=mesh(g,mat,cx,0,cz);o.name=name;o.userData.road=order;o.userData.softGroundEdge=true;
 o.renderOrder=order-20;return o;
};
circleSurface(0,CIRCLE.islandRadius*SCALE+.14,.31,.032,CIRCLE_ISLAND_SURFACE,3,'Circle Drive orange decomposed gravel');
circleSurface(CIRCLE.islandRadius*SCALE-.12,vergeRadius,.79,.041,CAMP_ROUTE_GRAVEL,4,'Circle Drive feathered gravel curve');
// Bus photo: thin, irregular flagstones sunk into the gravel, not a raised curb.
{
 const radius=CIRCLE.islandRadius*SCALE, count=Math.round(2*Math.PI*radius/.72);
 const colors=['#8e8b7f','#a5a195','#979489','#818074','#a8a295'];
 for(let i=0;i<count;i++){
  const theta=(i+.5)*2*Math.PI/count, span=.29+.062*Math.sin(i*1.61), deep=.15+.069*Math.sin(i*2.83+.6);
  const radial=radius+.065*Math.sin(i*.71)+.036*Math.cos(i*2.16);
  const x=cx+radial*Math.cos(theta),z=cz+radial*Math.sin(theta),y=heightAt(x,z);
  const shape=new T.Shape();
  [[-span,-deep*.52],[-span*.64,-deep],[span*.44,-deep*.91],[span,deep*.04],[span*.55,deep],[-span*.57,deep*.83]].forEach(([a,b],j)=>j?shape.lineTo(a,b):shape.moveTo(a,b));
  shape.closePath();
  const stone=mesh(new T.ExtrudeGeometry(shape,{depth:.048+.025*(1+Math.sin(i*2.39)),bevelEnabled:false}),colors[i%colors.length],x,y+.043,z);
  stone.rotation.set(-Math.PI/2,0,-theta-Math.PI/2+.05*Math.sin(i*3.91),'YXZ');
  stone.name='Circle Drive low flat perimeter flagstone';
  stone.userData.softStarterSurface=true;
 }
}

scatterCircleVerge(T,{mesh,cx,cz,outer:vergeRadius,heightAt,reject:(x,z,pad)=>{
 const [u,v]=mapUV(x,z),margin=pad/SCALE+2;
 // Keep the broad gravel frontage by the Gold Center and the wheel gate
 // clear, as well as all the road mouths joining the curved driveway.
 if(atGearCourt(u,v)||u<484||v<105||(u>728&&Math.abs(v-190)<31)||(v>303&&u<650)||
    (v>=201&&u<=570))return true;
 return ROADS.some(road=>road.points.some(([a,b],i,points)=>{
  if(!i)return false;
  const [c,d]=points[i-1],dx=a-c,dz=b-d;
  const t=Math.max(0,Math.min(1,((u-c)*dx+(v-d)*dz)/(dx*dx+dz*dz||1)));
  return Math.hypot(u-c-t*dx,v-d-t*dz)<=road.width/2+margin;
 }));
}});
const {slab:goldSlab,gearConnection,transition:goldTransition}=goldCourt();
const gearGround=ground(GEAR_BARE_COURT.u0,GEAR_BARE_COURT.u1,GEAR_BARE_COURT.v0,GEAR_BARE_COURT.v1,23,21,CAMP_ROUTE_GRAVEL,.016,null,1);
gearGround.name='Chippewa Gear bare gravel court';gearGround.userData.softStarterSurface=true;
const circleGearJoinRows=Array.from({length:40},(_,i)=>{
 const v=81+i*4.3,q=Math.min(1,Math.max(0,1-Math.abs((v-169)/92)));
 const edge=615+Math.sqrt(Math.max(0,131**2-(v-190)**2));
 return [v,Math.max(702,edge-7),786+43*Math.sin(Math.PI*q)**2];
});
groundStrip(circleGearJoinRows,13,CAMP_ROUTE_GRAVEL,.024,2,'Continuous Circle Drive gravel into the Gear and County O turnout',{
 fade:(v,u)=>Math.min(1,Math.max(0,(v-81)/20),Math.max(0,(249-v)/24),u*14,(1-u)*22),
});

{
 const curve=new T.CatmullRomCurve3(GEAR_DRIVE_SWEEP.map(([u,v])=>{const [x,z]=world(u,v);return new T.Vector3(x,0,z);})),verts=[],faces=[],n=58;
 for(let i=0;i<=n;i++){
  const t=i/n,q=curve.getPoint(t),dir=curve.getTangent(t),half=1.46+.26*Math.sin(Math.PI*t);
  for(const side of [-1,1]){const x=q.x-dir.z*half*side,z=q.z+dir.x*half*side;verts.push(x,heightAt(x,z)+.063,z);}
  if(i<n){const k=i*2;faces.push(k,k+1,k+2,k+1,k+3,k+2);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(faces);g.computeVertexNormals();
 const finish=surface(g,CAMP_ROUTE_GRAVEL),mat=finish.clone();mat.userData={...finish.userData};mat.side=T.DoubleSide;
 const sweep=mesh(g,mat,0,0,0);sweep.name='Irregular Gear-to-Circle Drive gravel sweep';sweep.userData.road=6;sweep.userData.softStarterSurface=true;
}
{
 const verts=[],ix=[];
 for(const row of goldTransition)for(const uv of row){
  const [x,z]=world(...uv);verts.push(x,heightAt(x,z)+.029,z);
 }
 for(let i=0;i<goldTransition.length-1;i++){
  const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(ix);g.computeVertexNormals();
 const o=mesh(g,surface(g,CAMP_ROUTE_GRAVEL),0,0,0);
 o.name='Circle Drive to Gold Center and Gear gravel transition';o.userData.road=4;o.userData.softStarterSurface=true;
}
const goldConcrete=ground(goldSlab.u0,goldSlab.u1,goldSlab.v0,goldSlab.v1,30,6,GOLD_STAMPED_CONCRETE,.055,null,5);
goldConcrete.name='Full Gold Center stamped concrete frontage';goldConcrete.userData.softStarterSurface=true;
for(let i=1;i<gearConnection.length;i++)diagonal(gearConnection[i-1],gearConnection[i],18,GOLD_STAMPED_CONCRETE);

{
 // One continuously stitched strip: independent, overlapping ends used
 // to leave black triangles where the office wrap met Circle Drive.
 const path=[],faces=[],edges=[],widths=[-1.14,-1.04,-.94,-.84,0,.84,.94,1.04,1.14],n=widths.length;
 const edgeAlpha=side=>Math.max(0,Math.min(1,(1.14-Math.abs(side))/.30));
 const centerline=[...MUNICIPAL_DOWNHILL].reverse();
 const curve=new T.CatmullRomCurve3(centerline.map(([u,v])=>new T.Vector3(u,0,v)),false,'centripetal');
 for(let i=0;i<=124;i++){
  const c=curve.getPoint(i/124),d=curve.getTangent(i/124);
  for(const side of widths){
   const wobble=.24*Math.sin(i*.58)+.11*Math.cos(i*1.71);
   const s=side*(MUNICIPAL_WALK_HALF+wobble*Math.abs(side)**2);
   const [x,z]=world(c.x-d.z*s,c.z+d.x*s);
   path.push(x,heightAt(x,z)+.064,z);edges.push(1,1,1,edgeAlpha(side));
  }
  if(i){const a=(i-1)*n,b=i*n;for(let j=0;j<n-1;j++)faces.push(a+j,a+j+1,b+j,a+j+1,b+j+1,b+j);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(path,3));g.setIndex(faces);g.computeVertexNormals();
 g.setAttribute('color',new T.Float32BufferAttribute(edges,4));
 const original=surface(g,CIRCLE_DOWNHILL_PAVING),mt=original.clone();mt.userData={...original.userData};mt.vertexColors=true;mt.transparent=true;mt.depthWrite=false;mt.side=T.DoubleSide;
 const m=mesh(g,mt,0,0,0);m.userData.road=6;m.userData.softGroundEdge=true;m.userData.softEdgeQuads=true;m.name='Short upper Municipal sidewalk only';
}
mountMunicipalDetails(T,{stage,world,heightAt,mesh,box,label,blockers});
mountOfficeTreeRing(T,{stage,world,heightAt,mesh,surface,blockers,scale:SCALE});
// Photo-guided surface patches only. Keep the walkway and road overlays
// higher so the finish stops around, rather than across, the existing routes.
const officeGapChip=groundStrip([[319,472,548],[332,466,580],[344,470,585],[358,479,589],[372,484,587],[383,501,582]],16,BECKERY_WOOD_CHIPS,.018,2,'Wood chips in the opening off Lisa’s Lounge toward Trip Shed');
officeGapChip.userData.softStarterSurface=true;
for(const [side,rows] of [
 ['approach side',[[576,516,563],[581,512,571],[587,511,578],[595,515,583]]],
 ['other side',[[625,514,578],[632,508,583],[638,509,580],[643,514,574]]]
]){
 const edge=groundStrip(rows,10,BECKERY_DECOMPOSED_GRANITE,.026,3,'Hirschy Bar decomposed granite · '+side);
 edge.userData.softStarterSurface=true;
}


{
 const {outer,start}=EAST_CIRCLE_WALK;
 const municipalFreeArc=Math.PI+.22-start;
 const shape=new T.RingGeometry(r+.22,r+outer,28,1,start,municipalFreeArc).rotateX(-Math.PI/2);
 const slab=mesh(shape,surface(shape,CIRCLE_DOWNHILL_PAVING,cx,cz),cx,.052,cz);
 slab.userData.road=4;slab.userData.softStarterSurface=true;
}
// Each finish has its own elevation. One continuous footprint replaces the
// overlapping temporary gravel square and soil rectangle at the entry.
function courtStrip(rows,color,lift,name){
 const sample=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const rowsFine=[rows[0]];
 for(let i=1;i<rows.length;i++){
  const [a,b]=rows[i-1],[q,r]=rows[i];
  const n=Math.max(1,Math.ceil(Math.max(Math.hypot(q[0]-a[0],q[1]-a[1]),Math.hypot(r[0]-b[0],r[1]-b[1]))/8));
  for(let j=1;j<=n;j++)rowsFine.push([sample(a,q,j/n),sample(b,r,j/n)]);
 }
 const cols=Math.max(1,Math.ceil(Math.max(...rows.map(([a,b])=>Math.hypot(b[0]-a[0],b[1]-a[1])))/10)),verts=[],indices=[];
 for(const [a,b] of rowsFine)for(let i=0;i<=cols;i++){const [x,z]=world(...sample(a,b,i/cols));verts.push(x,heightAt(x,z)+lift,z);}
 for(let j=0;j<rowsFine.length-1;j++)for(let i=0;i<cols;i++){
  const a=j*(cols+1)+i,b=a+cols+1;indices.push(a,b,a+1,a+1,b,b+1);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();
 const mat=surface(g,color);mat.side=T.DoubleSide;
 const o=mesh(g,mat,0,0,0);o.name=name;o.userData.road=4;o.userData.softStarterSurface=true;
}
const courtSurface=(rows,color,name,lift=.037)=>courtStrip(rows.map(([v,left,right])=>[[left,v],[right,v]]),color,lift,name);
for(const rows of COURTYARD_LANDSCAPE_STRIPS)courtSurface(rows,COURTYARD_CHIPS,'Wood-chip ground beside and behind Little Theater and near Cooking Academy');
courtSurface(THEATER_GRAVEL_ROWS,CAMP_ROUTE_GRAVEL,'Main Street gravel continuous to both Little Theater doors',MAIN_STREET_LIFT);
function label(text,w,x,y,z,p,style='default'){

 const c=document.createElement('canvas');const ctx=c.getContext('2d');
 if(style==='campus-round'){
  c.width=c.height=384;ctx.fillStyle='#27463c';ctx.beginPath();ctx.arc(192,192,191,0,2*Math.PI);ctx.fill();
  ctx.strokeStyle='#ddbd70';ctx.lineWidth=9;ctx.beginPath();ctx.arc(192,192,177,0,2*Math.PI);ctx.stroke();
  ctx.beginPath();ctx.moveTo(164,148);ctx.lineTo(192,100);ctx.lineTo(220,148);ctx.moveTo(179,148);ctx.lineTo(205,148);ctx.stroke();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff1c7';
  ctx.font='700 46px Georgia';ctx.fillText('CAMPUS',192,203);ctx.font='700 42px Georgia';ctx.fillText('STORE',192,260);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  const o=mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,alphaTest:.25}),x,y,z,p);
  o.userData.softDecal=.15;return o;
 }
 const purposeStyles={
  'castle-crest':['#d6d8d1','#515a60','#26373e'],
  'jail-shield':['#293641','#c2b388','#fff4d5'],
  'hospital-cross':['#ece9dd','#862f2f','#692921'],
  'vial-mark':['#3a3148','#a7be91','#f0edd9'],
  'animal-track':['#4d3a2b','#d2b17c','#ffedca'],
 };
 if(Object.hasOwn(purposeStyles,style)){
  const [bg,frame,ink]=purposeStyles[style];
  c.width=512;c.height=138;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(5,5,502,128,35);ctx.fill();
  ctx.strokeStyle=frame;ctx.lineWidth=6;ctx.stroke();
  paintCampMark(ctx,style,64,69,ink);
  ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='400 37px Lobster';ctx.fillText(text,300,70,365);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  const zf=mesh(new T.PlaneGeometry(w,w*.269),new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,alphaTest:.10}),x,y,z,p);
  zf.userData.softDecal=.25;return zf;
 }
 if(style==='ice'){
  c.width=256;c.height=200;ctx.fillStyle='#e5dfcf';ctx.fillRect(0,0,256,200);
  ctx.strokeStyle='#4e9aab';ctx.lineWidth=10;ctx.strokeRect(8,8,240,184);
  for(const [i,h] of [18,21,37,26,16,35,25].entries()){ctx.fillStyle='#8db6bc';ctx.fillRect(21+i*35,14,4,h);}
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#32869c';ctx.font='700 30px Georgia';ctx.fillText('The',128,61);
  ctx.font='900 68px Georgia';ctx.fillText('ICE',128,112,221);ctx.fillText('CUBE',128,164,221);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  const sign=mesh(new T.PlaneGeometry(w,w*.78),new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,alphaTest:.10}),x,y,z,p);sign.userData.softDecal=.26;return sign;
 }
 c.width=512;c.height=96;
 ctx.fillStyle='#28473e';ctx.beginPath();ctx.roundRect(5,5,502,86,26);ctx.fill();ctx.strokeStyle='#e9be76';ctx.lineWidth=5;ctx.stroke();
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='400 39px Lobster';ctx.fillStyle='#fff9db';
 ctx.fillText(text,256,48,469);
 const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;
 const o=mesh(new T.PlaneGeometry(w,w*.19),new T.MeshBasicMaterial({map:texture,toneMapped:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),x,y,z,p);o.userData.softDecal=.06;return o;
}
const workhouses={'white-fish':'fish','white-bees':'bee','white-poultry':'chicken',poultry:'chicken'};
function workBadge(kind,x,y,z,group){
 const c=document.createElement('canvas');c.width=c.height=128;
 const p=c.getContext('2d');p.fillStyle='#34463b';p.fillRect(0,0,128,128);
 p.strokeStyle=p.fillStyle='#f5e6bb';p.lineWidth=6;p.strokeRect(8,8,112,112);
 p.beginPath();
 if(kind==='fish'){p.ellipse(61,64,25,14,0,0,Math.PI*2);p.moveTo(38,63);p.lineTo(24,49);p.lineTo(24,79);p.closePath();}
 else if(kind==='bee'){p.ellipse(66,66,23,12,0,0,Math.PI*2);p.ellipse(61,49,9,16,-.45,0,Math.PI*2);p.ellipse(73,47,9,16,.46,0,Math.PI*2);}
 else{p.ellipse(56,72,21,15,0,0,Math.PI*2);p.moveTo(78,53);p.arc(74,53,12,0,Math.PI*2);p.moveTo(87,50);p.lineTo(99,57);p.lineTo(86,63);p.closePath();}
 p.fill();if(kind==='bee'){p.strokeStyle='#34463b';p.beginPath();p.moveTo(59,58);p.lineTo(64,74);p.moveTo(71,57);p.lineTo(76,73);p.stroke();}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 const b=mesh(new T.PlaneGeometry(.55,.55),new T.MeshBasicMaterial({map:t,toneMapped:false,side:T.DoubleSide}),x,y,z,group);
 b.userData.softDecal=.2;
}
const facings={s:0,e:Math.PI/2,n:Math.PI,w:-Math.PI/2};
const titles={'dev':'Dev Team Building & Realmventory','campus':'Campus Store'};
function southMall([id,name,u,v,w,h]){
 const [x,z]=world(u+w/2,v+h/2),W=w*SCALE,D=h*SCALE,H=5.16,front=D/2,y=heightAt(x,z);
 const {width,recess,doorHeight}=SOUTH_MALL_PORTAL,ax=(whiteUV(SOUTH_MALL_PORTAL.planX,0)[0]-u-w/2)*SCALE;
 const group=new T.Group();stage.add(group);group.name=name;group.position.set(x,y,z);group.userData.weatherBuilding=true;
 blockers.push([u,v,w,h]);
 const siding='#777868',wainscot='#475c4a',metal='#46534f',trim='#e4e1d4',body=D-recess,end=front-recess;
 mesh(new T.BoxGeometry(W,H,body,18,4,7),siding,0,H/2,-recess/2,group);
 mesh(new T.BoxGeometry(W+.055,1.57,body+.059,18,2,7),wainscot,0,.785,-recess/2,group);
 for(let a=-W/2+.15;a<W/2;a+=.31)for(const f of [-1,1])
  box(.039,H-1.42,.062,'#686d60',a,(H+1.42)/2,f*body/2-recess/2,group);
 for(let j=.20;j<1.52;j+=.25){
  box(W+.076,.029,.07,'#36483f',0,j,-front,group);
  for(const [a,b] of [[-W/2,ax-width/2-.32],[ax+width/2+.32,W/2]]){
   const strip=mesh(new T.BoxGeometry(b-a,.029,.07,Math.ceil((b-a)/2),1,1),'#36483f',(a+b)/2,j,end,group);
   strip.userData.softStarterSurface=true;
  }
 }
 const widthRoof=W+.59,rise=2.41,shape=new T.Shape();shape.moveTo(-widthRoof/2,0);shape.lineTo(0,rise);shape.lineTo(widthRoof/2,0);shape.closePath();
 mesh(new T.ExtrudeGeometry(shape,{depth:body+.37,bevelEnabled:false}),siding,0,H,-D/2-.19,group);
 for(const f of [-1,1]){
  const roof=box(Math.hypot(widthRoof/2,rise),.19,body+.48,metal,f*widthRoof/4,H+rise/2,-recess/2,group);
  roof.rotation.z=-f*Math.atan2(rise,widthRoof/2);
 }
 for(const a of [ax-5.8,ax+5.5,ax+12.1,ax+20.0]){
  box(1.37,1.48,.102,trim,a,2.63,end+.069,group);
  box(1.15,1.25,.056,'#495e60',a,2.63,end+.13,group);
  box(.055,1.26,.059,trim,a,2.63,end+.17,group);
 }
 const bay=12.3;
 box(2.87,3.45,.094,'#4e443d',bay,1.76,end+.055,group);
 for(let j=.26;j<3.25;j+=.29)box(2.81,.03,.041,'#64554a',bay,j,end+.111,group);
 const entry='#625441';
 box(width+.44,doorHeight+.32,recess*.85,entry,ax,(doorHeight+.32)/2,end+.42*recess,group);
 box(width+.57,.18,recess+.36,metal,ax,doorHeight+.48,front-recess*.44,group);
 box(width+.28,.07,recess+.08,'#aaa391',ax,.036,front-recess*.47,group);
 for(const f of [-1,1]){
  const door=ax+f*.86;
  box(1.56,doorHeight,.069,trim,door,doorHeight/2,front+.04,group);
  box(1.33,doorHeight-.31,.038,'#506467',door,doorHeight/2+.015,front+.084,group);
  box(1.34,.077,.059,trim,door,1.40,front+.113,group);
  box(.07,.29,.059,'#d0b585',door-f*.53,1.34,front+.145,group);
  const sidelight=ax+f*2.15;
  box(.94,2.52,.076,'#a19177',sidelight,1.38,front+.033,group);
  box(.75,2.31,.035,'#4a5d62',sidelight,1.38,front+.084,group);
 }
 const mallSign=label('New South Mall',7.10,ax,4.53,end+.22,group);
 const campSign=label(placeName(id,name,'camp'),7.10,ax,4.53,end+.22,group);
 mallSign.userData.softDecal=campSign.userData.softDecal=3.4;
 campSign.visible=false;modePlaques.push({camp:campSign,realm:mallSign});
 const comingSoon=label('COMING SOON',3.1,ax,3.54,front+.18,group);
 comingSoon.userData.softDecal=.65;modePlaques.push({camp:null,realm:comingSoon});
 southLead(SOUTH_LEADS[id]);
}
const modePlaques=[],modeMapLabels=[],modeCampMapSites=[];
function placeLabel(id,text,w,x,y,z,parent,style){
 const sign=label(text,w,x,y,z,parent,style);
 const other=text===BUILDINGS.find(b=>b[0]===id)?.[1]?placeName(id,text,'camp'):text;
 if(other&&other!==text&&style!=='campus-round'){
  // An alternate face shares the exact mounting point; only one is visible.
  const campSign=label(other,id==='adler'?w*1.60:w,x,y,z,parent,style);campSign.visible=false;modePlaques.push({realm:sign,camp:campSign});
 }
 return sign;
}
function campCabinPlaque(text,w,x,y,z,parent){
 const sign=label(text,w,x,y,z,parent);
 sign.visible=false;modePlaques.push({camp:sign,realm:null});
}
const photoGroups=[],shopLights=[],nightLamps=makeNightLamps(T,stage,heightAt);
let nookHatchArt,nookHatch,apiary;
function building(spec){
 const [id,name,u,v,w,h,color,face]=spec;
 if(id==='south-mall')return southMall(spec);
 const details=id==='restaurant'?restaurantPlan(spec):id==='gear'?gearPlan(spec):null;
 const U=u+w/2,V=v+h/2,[x,z]=world(U,V),rot=details?.yaw??facings[face],side=face==='w'||face==='e';
 const W=(side?h:w)*SCALE,D=(side?w:h)*SCALE,front=D/2,isShore=id.startsWith('shore-'),H=id.startsWith('resident-')?2.44:id==='apartment'?2.66:id==='white-apts-pasture'?2.42:id==='white-apts-woods'?2.55:id==='dev'?4.03:workhouses[id]?2.41:id==='animal-hospital'?2.90:id==='lane-shed'?1.90:isShore?2.65:id==='restaurant'?3.12:id==='gold'?5.1:(id==='castle'||id==='white-castle')?6:id==='civic'?4.8:id==='refresh'?2.62:id==='jail'?2.65:id==='vial'?3.05:id==='nook'?2.78:3.7;
 const raised=id==='campus'?PORCH.top:0;
 const northFinish=['hospital','animal-dealer','nook','vial'].includes(id);
 const group=new T.Group();stage.add(group);group.position.set(x,id==='dev'?devHouseDeckDatum(spec):heightAt(x,z)+raised,z);group.rotation.y=rot;group.name=name;group.userData.weatherBuilding=true;
 if(id==='white-apts-pasture'){
  const entries=[-W*.25,0,W*.25];
  TRI_CABIN_DOORS.forEach((door,i)=>campCabinPlaque(door,2.06,entries[i],2.74,front+.08,group));
 }
 if(id==='white-apts-woods')campCabinPlaque('Copper Stripes',2.06,0,2.73,front+.09,group);
 if(id==='white-apts-west')campCabinPlaque('Rafter X',1.55,0,2.66,front+.12,group);
 if(id==='white-castle'){
  const walls=whiteCastleCourt(T,{group,W,D,box,mesh,label});
  for(const [a,b,w,d] of walls)blockers.push([U+(a-w/2)/SCALE,V+(b-d/2)/SCALE,w/SCALE,d/SCALE]);
  southLead([[U,v+h-22],[U,v+h],SOUTH_LEADS[id][1]]);return;
 }
 blockers.push(details?.collider??[u,v,w,h]);
 if(id==='castle'){campCastle(T,{group,W,D,box,mesh,label});return;}
 if(id==='poultry'||id==='white-poultry'){
  poultryStation(T,{group,W,D,box,mesh,white:id==='white-poultry'});
  if(SOUTH_LEADS[id])southLead(SOUTH_LEADS[id]);
  return;
 }
 if(PHOTO_BUILDINGS.includes(id)||id==='jail'){
  group.userData.staticWorld=true;
  photoGroups.push({group,x,z,radius:Math.hypot(W,D)/2+4.9});
  photoBuilding({id,name,W,D,group,box,mesh,label:(text,...rest)=>placeLabel(id,text,...rest),PORCH,CAMPUS_DORMERS});
  if(group.userData.setStorefrontNight)shopLights.push(group.userData.setStorefrontNight);
  if(!soft)batchOpaqueArchitecture(group);
  if(id==='campus')blockers.push(...porchRails(spec));
  if(id==='restaurant')blockers.push(...restaurantStepPlan(spec).rails);
  const leads=id==='theater'||id==='beckery'?[]:mainStreetLeads(spec);
  for(const lead of leads)line(...lead,16,CAMP_ROUTE_GRAVEL,.044);
  // The Trip Shack reference has a rotten-granite approach inside a
  // chipped wood apron, not a grass border or a wider gray gravel pad.
  if(id==='beckery'){
   const sideGround=beckerySideGround(spec,mainStreetSurfaceSpan);
   const verge=groundStrip(sideGround.rows,18,BECKERY_SIDE_COLOR,.038,4,'Beckery left sandy grass, weeds and moss',{fade:sideGround.fade});
   verge.userData.softStarterSurface=true;
   const {chips,path}=beckeryApron(spec);
   const apron=ground(...chips,9,15,BECKERY_WOOD_CHIPS,.036,null,4);
   const approach=ground(...path,12,4,BECKERY_DECOMPOSED_GRANITE,.044,null,4);
   approach.name='Jen’s Beckery walk starts flush with the apron';approach.userData.softStarterSurface=true;
   apron.name='Wood chips around Jen’s Beckery decomposed-granite walkway';apron.userData.softStarterSurface=true;
  }
  if(id==='dev'){
   blockers.push([U-9.1,v-20.2,18.2,20.2]);
   const northeast=u+w*.18;
   const chipGarden=ground(northeast+7.7,u+w*.76,v+h+.25,183.5,12,3,SHORE_CHIP_COLOR,.050,null,4);
   chipGarden.name='Woodchip garden by the Dev House approach';chipGarden.userData.softStarterSurface=true;
   mountDevWestWalk(T,{mesh,box,surface,blockers});
   const lampU=DEV_WEST_WALK.u1+DEV_WEST_WALK.wallDepth/SCALE+1.95,lampV=v+h*.634,[lx,lz]=world(lampU,lampV),ly=heightAt(lx,lz);
   const iron='#454742';
   mesh(new T.CylinderGeometry(.042,.066,2.25,9),iron,lx,ly+1.125,lz).name='Dev rear freestanding lantern post';
   const lampGlass=new T.MeshStandardMaterial({color:'#d1c9ad',emissive:'#ffc372',emissiveIntensity:0});
   const rearLens=mesh(new T.CylinderGeometry(.14,.088,.30,8),lampGlass,lx,ly+2.35,lz);
   rearLens.name='Dev rear warm lantern glass';nightLamps.register(rearLens,{radius:2.08,heat:.86});
   mesh(new T.ConeGeometry(.187,.14,8),iron,lx,ly+2.55,lz);
   mesh(new T.SphereGeometry(.031,8,6),iron,lx,ly+2.638,lz);
   box(.36,.04,.038,iron,lx,ly+1.93,lz);
   blockers.push([lampU-.78,lampV-.78,1.56,1.56]);
   const {apron,blockers:chairs}=devLakeLanding(spec);
   const {u0,u1,v0,v1}=apron;
   const slab=ground(u0,u1,v0,v1,6,26,DEV_APRON_CONCRETE,DEV_APRON_RISE,null,5);
   slab.name='Dev Team full-length east concrete apron';slab.userData.softStarterSurface=true;
   const retain=(a,b)=>{
    const [aX,aZ]=world(...a),[bX,bZ]=world(...b),n=Math.max(1,Math.ceil(Math.hypot(bX-aX,bZ-aZ)/1.25));
    for(let i=0;i<n;i++){
     const A=[aX+(bX-aX)*i/n,aZ+(bZ-aZ)*i/n],B=[aX+(bX-aX)*(i+1)/n,aZ+(bZ-aZ)*(i+1)/n];
     const X=(A[0]+B[0])/2,Z=(A[1]+B[1])/2,y=heightAt(X,Z);
     const edge=box(Math.hypot(B[0]-A[0],B[1]-A[1]),.19,.07,'#a89a87',X,y-.037,Z);
     edge.rotation.y=-Math.atan2(B[1]-A[1],B[0]-A[0]);
    }
   };
   retain([u0,v0],[u0,v1]);retain([u0,v0],[u1,v0]);retain([u0,v1],[u1,v1]);
   blockers.push(...chairs);
  }
  if(id==='apartment')southLead([[U,v],[U,1018],[THEATER_COURTYARD.u,1018]]);
  if(id==='shared')line(...sharedDoorWalk(spec),11,CAMP_ROUTE_GRAVEL,.054);
  if(id==='civic'){
   for(const lx of [-2.60,-.88,.88,2.60]){const [cu,cv]=mapUV(x+front+1.03,z-lx);blockers.push([cu-3,cv-3,6,6]);}
   const {centerU:rampU,halfU:gap,topV}=civicSouthRamp(spec);
   for(const [a,b] of [[u,rampU-gap],[rampU+gap,u+w]])blockers.push([a,topV,b-a,.45]);
   blockers.push([u+w-.36,topV,.30,v-topV],[u+.06,topV,.30,v-topV]);
   const N=civicNorthLayout(spec);
   blockers.push([N.east-.44,N.edge,.42,N.outer-N.edge],[N.east,N.outer-.44,N.top-N.east,.42]);
   const yard=ground(u-3,N.toe+24,N.edge-13,N.outer+27,18,14,'#9b866e',.029,null,3);
   yard.name='Bare gravel around Municipal north ramp';yard.userData.softStarterSurface=true;
   const northRocks=ground(N.top+.7,N.toe+2,N.edge-9,N.edge+.04,11,6,'#99938a',.052,null,5);
   northRocks.name='River rocks right of Municipal north ramp';northRocks.userData.softStarterSurface=true;
   for(let i=0;i<85;i++){
    const a=(Math.sin(i*3.913)*.5+.5),b=(Math.cos(i*7.463)*.5+.5),q=N.top+1.8+a*(N.toe-N.top-1.0),j=N.edge-8.8+b*8;
    const [rx,rz]=world(q,j),r=.033+.060*(i%7)/6;
    const stone=mesh(new T.IcosahedronGeometry(r,0),['#a99b87','#b8a993','#8d8982','#c8bfb0'][i%4],rx,heightAt(rx,rz)+.058,rz);
    stone.scale.set(1.15,.39,.86);
   }
   const northPad=ground(N.toe-2,N.toe+10,N.edge-.8,N.outer+.8,5,5,'#a7a199',.046,null,6);
   northPad.name='Concrete landing at the foot of the Municipal north ramp';northPad.userData.softStarterSurface=true;
   const [bx,bz]=world(N.toe+7,N.edge-8.9);
   const rock=mesh(new T.DodecahedronGeometry(.53,1),'#a59a8b',bx,heightAt(bx,bz)+.225,bz);
   rock.scale.set(1.15,.81,.92);rock.rotation.y=1.25;rock.name='Buff boulder next to the ramp tree cluster';
   blockers.push([N.toe+4,N.edge-12,6,6]);
   for(const [i,[q,j,H]] of [[N.toe+2,N.edge-8,6.1],[N.toe+4.7,N.edge-9.7,7.4],[N.toe+1,N.edge-10.8,5.9]].entries()){
    const [tx,tz]=world(q,j),p=new T.Vector3(tx,heightAt(tx,tz),tz),top=p.clone().add(new T.Vector3(i===1?.35:-.18,H,.08));
    rod(p,top,.105+i*.013,'#736e5c').name='Small north ramp tree cluster';
    for(let k=0;k<5;k++){
     const a=k*2.39+i,b=.55+(k%3)*.28,tip=top.clone().add(new T.Vector3(Math.cos(a)*b,-1.04+k*.30,Math.sin(a)*b));
     rod(p.clone().lerp(top,.60+k*.043),tip,.035,'#766d5c');
     const leaves=mesh(new T.IcosahedronGeometry(.82+(k%3)*.14,1),['#627b4c','#70834f','#566947'][k%3],tip.x,tip.y+.19,tip.z);
     leaves.scale.set(1.17,.64,1.05);
    }
    blockers.push([q-1.7,j-1.7,3.4,3.4]);
   }
   // The office-side stones sit in a low, irregular bed, not a grass-bordered rectangle.
   const inner=u+w+14.3, from=v+h*.082, to=v+h*.924, verts=[],idx=[];
   const n=31, width=t=>22+7*Math.sin(Math.PI*t)+1.3*Math.sin(t*16.5)+.55*Math.sin(t*33);
   for(let i=0;i<=n;i++){
    const t=i/n,V=from+(to-from)*t,rim=inner+width(t);
    for(const U of [inner,rim]){
     const [x,z]=world(U,V);verts.push(x,heightAt(x,z)+FLUSH_BORDER_LIFT,z);
    }
    if(i<n){const k=i*2;idx.push(k,k+2,k+1,k+1,k+2,k+3);}
    if(i<n){
     const [x,z]=world(rim,V),r=.14+.053*(1+Math.sin(i*6.87));
     const stone=mesh(new T.DodecahedronGeometry(r,0),['#c1b6a4','#a69d8c','#d1c9bb'][i%3],x,heightAt(x,z)+FLUSH_BORDER_LIFT-.012,z);
     stone.scale.set(.82+Math.sin(i*2.7)*.15,.19,.95+Math.sin(i*3.9)*.21);stone.rotation.y=i*2.39;stone.name='Flat pale stone edging at Municipal river-rock bed';
    }
   }
   const stoneGeo=new T.BufferGeometry();stoneGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));stoneGeo.setIndex(idx);stoneGeo.computeVertexNormals();
   const bed=mesh(stoneGeo,surface(stoneGeo,'#99938a'),0,0,0);bed.material.side=T.DoubleSide;bed.userData.road=5;
   bed.name='Municipal river rock strip in front of white chairs';bed.userData.softStarterSurface=true;
   for(const [i,t] of [.17,.42,.65,.86].entries()){
    const V=from+(to-from)*t,U=inner+width(t)*(.56+.12*(i%2)),[x,z]=world(U,V),r=[.40,.34,.28,.31][i];
    const boulder=mesh(new T.DodecahedronGeometry(r,1),['#9a9286','#a99581','#a99c8c','#968d82'][i],x,heightAt(x,z)+r*.34,z);
    boulder.scale.set(1.06,.72,.84);boulder.rotation.y=i*1.77;boulder.name='Municipal west bed fieldstone';
   }


  }
  if(SOUTH_LEADS[id]){
   southLead(SOUTH_LEADS[id]);
   if(id==='white-apts-pasture')for(const deck of decksFor(spec)){
    const a=deckPoint(deck,0,deck.depth+DECK_STEP*deck.steps);southLead([a,[a[0],SOUTH_LEADS[id].at(-1)[1]]]);
   }
  }
  return;
 }
 box(W+.1,1.12,D+.12,'#7a715e',0,-.48,0,group);
 if(id!=='campus'){
  const shell=new T.BoxGeometry(W,H,D,Math.ceil(W/2.65),2,Math.ceil(D/2.65));
  if(id==='nook'){
   nookHatchArt=makeNookHatchArt({T,group,box,W,D,H,color:'#833b32',battens:'#91483d'});
   nookHatch=makeNookHatchControl(nookHatchPlan(spec),nookHatchArt);
  }else mesh(shell,id==='animal-hospital'?'#2b3031':northFinish?'#833b32':streetWall(id,color),0,H/2,0,group);
  if(northFinish)for(const f of [-1,1]){
   if(id!=='nook'||f<0)for(let a=-W/2+.13;a<W/2-.13;a+=.235)box(.018,H-.03,.029,'#71352d',a,H/2,f*(front+.008),group);
   for(let a=-D/2+.13;a<D/2-.13;a+=.235)box(.029,H-.03,.018,'#71352d',f*(W/2+.009),H/2,a,group);
   for(const j of [-1,1])box(.10,H,.10,'#f1f0e8',f*(W/2-.035),H/2,j*(front-.035),group);
  }
  if(id==='white-apts-pasture'||id==='white-apts-woods')for(let y=.18;y<H-.06;y+=.22)for(const f of [-1,1]){
   box(W+.09,.044,.056,'#71492f',0,y,f*front,group);
   box(.055,.045,D+.092,'#71492f',f*W/2,y,0,group);
  }
  if(id==='animal-hospital')for(let x=-W/2+.1;x<W/2;x+=.29)for(const q of [-1,1])box(.033,H,.076,'#313737',x,H/2,q*front,group);
  if(workhouses[id])for(let x=-W/2+.12;x<W/2;x+=.25)box(.03,H,.078,'#768c82',x,H/2,-front,group);
  if(id==='dev')for(let y=.18;y<H-.1;y+=.23)for(const f of [-1,1]){
   box(W+.095,.053,.075,'#6f3d36',0,y,f*front,group);
   if(f===1||y<.92||y>2.62){
    box(.075,.053,D+.10,'#6f3d36',f*W/2,y,0,group);
   }else{
    let edge=-D/2;
    for(let i=-3;i<=4;i++){
     const z=i===4?D/2:i*D*.132-.80;
     if(z>edge)box(.075,.053,z-edge,'#6f3d36',-W/2,y,(edge+z)/2,group);
     edge=z+1.60;
    }
   }
  }
  if(isShore)for(let i=-W/2+.14;i<W/2;i+=.26)for(const f of [-1,1])box(.033,H,.062,SHORE_COLORS.battens,i,H/2,f*front,group);
  if(id==='restaurant')for(let i=-W/2+.14;i<W/2;i+=.27)for(const f of [-1,1])box(.043,H,.075,'#864842',i,H/2,f*front,group);
  if(id==='restaurant')for(let i=-front+.14;i<front;i+=.27)for(const f of [-1,1])box(.075,H,.043,'#864842',f*W/2,H/2,i,group);
  if(id==='beckery'||id==='adler')for(let y=.24;y<H-.11;y+=.24){
   const row=Math.round(y/.24),light=row%3===0;const wood=id==='adler'?(light?'#946648':'#81563d'):(light?'#3c342a':'#302a25');
   if(id==='beckery'){
    const e=row%2===0;
    for(const f of [-1,1]){
     box(W+(e?.32:.07),.21,.14,wood,0,y,f*front,group);
     box(.14,.21,D+(e?.07:.32),wood,f*W/2,y,0,group);
     for(const g of [-1,1])if(e)box(.018,.15,.10,'#514538',g*(W+.33)/2,y,f*front,group);
     else box(.10,.15,.018,'#514538',g*W/2,y,f*(D+.33)/2,group);
    }
    continue;
   }
   for(const f of [-1,1]){
    box(W+.12,.17,.095,wood,0,y,f*D/2,group);
    box(.095,.17,D+.12,wood,f*W/2,y,0,group);
   }
  }
 }

 const sw=id==='campus'?W*.97:W+.44,peak=id==='campus'?H+1.5:id==='white-apts-pasture'?.87:id==='white-apts-woods'?1.06:workhouses[id]?.61:id==='animal-hospital'?1.03:id==='lane-shed'?.84:id==='refresh'?.66:id==='restaurant'?1.51:isShore?.98:Math.min(2.1,W*.26);
 const shape=new T.Shape();shape.moveTo(-sw/2,0);shape.lineTo(0,peak);shape.lineTo(sw/2,0);shape.closePath();
 if(id!=='campus'&&id!=='dev')mesh(new T.ExtrudeGeometry(shape,{depth:id==='campus'?D:D+.38,bevelEnabled:false}),id==='campus'?'#4b4f4f':id==='civic'?'#455e81':id==='dev'?'#dddcd0':id==='animal-hospital'?'#d6cfc1':id==='white-apts-pasture'||id==='white-apts-woods'?'#9b653b':id==='beckery'?'#39634c':northFinish?'#833b32':'#4e5150',0,id==='campus'?0:H,-(id==='campus'?D:D+.38)/2,group);
 if(id==='campus'||id==='dev'){
  const eave=id==='dev'?H:0;
  for(const f of [-1,1]){
   const g=mesh(new T.BoxGeometry(Math.hypot(sw/2,peak),.12,D+.09,7,1,14),id==='dev'?'#9b8064':'#4b4f4f',f*sw/4,eave+peak/2,0,group);
   g.rotation.z=-f*Math.atan2(peak,sw/2);g.userData.weatherWetSurface=.46;
  }
  for(const f of [-1,1]){const g=mesh(new T.ShapeGeometry(shape),id==='dev'?'#e0ded2':color,0,eave,f*(D/2+.012),group);g.rotation.y=f===-1?Math.PI:0;}
 }
 for(const f of [-1,1])if(id!=='campus'&&id!=='dev'){
  const a=box(Math.hypot(sw/2,peak),.13,D+.60,id==='beckery'?'#416c52':id==='dev'?'#9b8064':id==='white-apts-pasture'||id==='white-apts-woods'?'#68766c':id==='lane-shed'?'#416a62':northFinish?'#53684e':isShore?SHORE_COLORS.roof:'#4b4f4f',f*sw/4,(id==='campus'?0:H)+peak/2,0,group);a.rotation.z=-f*Math.atan2(peak,sw/2);a.userData.weatherWetSurface=.46;
  if(northFinish) {const rake=box(Math.hypot(sw/2,peak)+.045,.133,.116,'#f1f0e8',f*sw/4,H+peak/2,front+.32,group);rake.rotation.z=a.rotation.z;rake.name='Nook bright white gable rake';rake.userData.softInk=true;rake.userData.softDepthBias=.49;}
  if(northFinish)for(let j=0;j<19;j++){
   const q=(j+.5)/19;
   for(let zz=-front+.12+(j%2)*.17;zz<front;zz+=.65){
    const shingle=box(Math.hypot(sw/2,peak)/19-.008,.028,Math.min(.63,front+.20-zz),j%2?'#586d52':'#4e634b',f*sw/2*q,H+peak*(1-q)+.073,zz,group);
    shingle.rotation.z=a.rotation.z;
   }
  }
  if(id==='restaurant')for(const g of [-1,1]){
   const trim=box(Math.hypot(sw/2,peak)+.04,.16,.11,'#f1eadf',f*sw/4,H+peak/2,g*(front+.32),group);
   trim.rotation.z=a.rotation.z;
  }
  if(id==='beckery')for(let i=0;i<11;i++){
   const t=(i+.08)/11,shade=['#456f54','#456b51','#3b6149'][i%3];
   const shingle=box(Math.hypot(sw/2,peak)/11+.018,.045,D+.62,shade,f*(sw/2*t),H+peak*(1-t)+.086,0,group);
   shingle.rotation.z=a.rotation.z;
  }
 }
 if(id==='dev'){
  const trim='#e9e6da',baseRoof='#947c66',glass='#516264',lake=-W/2;
  for(const [i,t] of DEV_DORMERS.entries()){
   const a=sw*.28,y2=H+peak*(1-2*a/sw);
   const d=new T.Group();d.position.set(-a,y2+.34,t*D);d.rotation.y=-Math.PI/2;group.add(d);
   box(1.50,1.12,1.56,trim,0,.23,-.31,d);
   const peak2=new T.Shape();peak2.moveTo(-.87,0);peak2.lineTo(0,.54);peak2.lineTo(.87,0);peak2.closePath();
   mesh(new T.ExtrudeGeometry(peak2,{depth:1.69,bevelEnabled:false}),baseRoof,0,.79,-1.18,d);
   box(.93,.83,.062,'#f3eee0',0,.30,.506,d);
   box(.70,.63,.049,glass,0,.32,.552,d);
   box(.045,.67,.04,trim,0,.32,.580,d);
  }
  for(let i=-3;i<=3;i++){
   const z=i*D*.132;
   box(.13,1.65,1.42,trim,lake-.067,1.76,z,group);
   box(.073,1.42,1.19,glass,lake-.141,1.76,z,group);
   box(.05,1.42,.053,trim,lake-.186,1.76,z,group);
  }
  for(const base of [-W/2+.055,W/2-.055])box(.14,H,.13,trim,base,H/2,front+.066,group);
 }
 if(northFinish&&id!=='nook'){
  const cedar=mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({color:'#f0eee4',side:T.DoubleSide}),0,H,front+.207,group);
  cedar.name='White cedar gable';cedar.userData.softInk=true;cedar.userData.softDepthBias=.64;
  for(let off=.09,j=0;off<peak-.10;off+=.145,j++)for(let a=-sw*.5*(1-off/peak)+.13+(j%2)*.12;a<sw*.5*(1-off/peak)-.09;a+=.24){
   const seam=box(.017,.095,.021,'#d9d8ca',a,H+off,front+.22,group);seam.userData.softInk=true;seam.userData.softDepthBias=.81;
  }
 }
 const door=(text,s)=>{
  const Wd=Math.min(1.55,W*.20);box(Wd+.20,2.46,.10,'#ece2c9',s,1.23,front+.055,group);box(Wd,2.26,.045,northFinish?'#efece1':'#486356',s,1.14,front+.121,group);
  if(id!=='white-apts-pasture')box(Wd+.45,.12,.79,'#86735d',s,.02,front+.41,group);
  if(text&&!/^NP Apartment/i.test(text))label(text,id==='campus'?2.80:Math.min(id==='shared'?W*.45:id==='white-apts-pasture'?3.40:W*.74,9),s,id==='campus'?3.00:id==='adler'?4.30:H-.2,front+.19,group,({hospital:'hospital-cross',vial:'vial-mark','animal-dealer':'animal-track'})[id]);
 };
 if(id==='white-apts-pasture'){for(const a of [-.25,0,.25])door(a===0?name:'',W*a);}
 else if(workhouses[id]){
  door(name,0);
  workBadge(workhouses[id],-W*.29,1.25,front+.21,group);
  if(id==='white-bees')apiary=mountApiary(T,{stage,building:group,front,width:W,heightAt,blockers,mapUV,scale:SCALE});
  box(1.19,.18,.46,'#dbceaf',W*.28,1.13,front+.30,group);
  box(1.14,.72,.086,'#e8ded1',W*.28,1.55,front+.076,group);
  box(.92,.51,.043,'#5d747b',W*.28,1.55,front+.122,group);
 }else if(id==='animal-hospital'){
  door(name,0);
  box(W*.73,.15,.94,'#94765b',0,.039,front+.43,group);
  for(const f of [-1,1]){
   const x=f*W*.32;box(.11,.72,.12,'#745f4e',x,.40,front+.81,group);
   box(W*.18,.08,.099,'#91775d',x,.74,front+.81,group);
  }
 }else if(id==='dev'){
  door(name,0);
  const sash=(x,y,z,w,h)=>{
   box(w+.12,h+.12,.085,'#eee6d0',x,y,z,group);
   box(w,h,.041,'#567174',x,y,z+.06,group);
   box(.045,h,.043,'#f1e7d3',x,y,z+.09,group);
   box(w,.04,.046,'#f1e7d3',x,y,z+.09,group);
  };
  sash(W*.243,H*.50,front+.078,.72,1.02);
  box(W*.47,.16,1.20,'#9f8064',0,2.94,front+.53,group);
  for(const f of [-1,1])box(.105,2.87,.115,'#e5e1d2',f*W*.22,1.44,front+1.01,group);
 }else if(id==='shared'){door('Sam & Ella’s Bloodthorn Butchers',-W*.245);door('Nightfall Munitions',W*.245);}
 else if(id==='lane-shed'){
  box(1.28,1.63,.08,'#e6e0d3',-.37,.82,front+.051,group);
  for(const f of [-1,1]){
   const x=-.37+f*.31;
   box(.56,1.49,.045,'#88433c',x,.82,front+.115,group);
   for(const a of [-1,1]){
    const brace=box(.047,.84,.035,'#e9dfce',x,.55,front+.144,group);brace.rotation.z=a*.66;
   }
  }
  box(.55,.57,.077,'#e7dfcf',.69,1.13,front+.055,group);
  box(.43,.46,.038,'#566d70',.69,1.13,front+.112,group);
 }else if(isShore){
  door(name,0);
  box(W*.82,.095,.98,SHORE_COLORS.boards,0,.014,front+.49,group);
  for(const a of [-1,1]){
   box(.10,.82,.10,SHORE_COLORS.boards,a*W*.385,.46,front+.91,group);
   box(.12,.10,.86,SHORE_COLORS.boards,a*W*.385,.86,front+.48,group);
   box(1.32,.078,.115,SHORE_COLORS.boards,a*(W*.19+.52),.80,front+.92,group);
  }
 }else if(id==='beckery'){
  box(1.77,2.48,.09,'#79553b',0,1.24,front+.065,group);
  box(1.5,2.30,.075,'#a97448',0,1.15,front+.125,group);
  box(1.10,1.11,.045,'#435858',0,1.62,front+.18,group);
  for(const x of [-.40,0,.40])box(.047,1.12,.045,'#ad8057',x,1.62,front+.215,group);
  box(1.10,.045,.045,'#ad8057',0,1.62,front+.21,group);
  box(.075,.075,.06,'#d0ad63',.50,1.00,front+.220,group);
  box(1.99,.12,.79,'#86735d',0,.02,front+.41,group);
  label(name,W*.74,0,H-.2,front+.21,group);
 }else if(id==='adler'){
  door(name,0);
  for(const a of [-1,1])box(.18,2.39,.21,'#6e4936',1.24*a,1.20,front+1.05,group);
  const porchRoof=new T.Shape();porchRoof.moveTo(-1.48,0);porchRoof.lineTo(0,.82);porchRoof.lineTo(1.48,0);porchRoof.closePath();
  mesh(new T.ExtrudeGeometry(porchRoof,{depth:1.52,bevelEnabled:false}),'#464a46',0,2.37,front-.126,group);
  box(2.9,.11,1.55,'#9b795c',0,.015,front+.66,group);
 }else if(id==='nook'){
  // Keep the kiosk sign and roof, with no front door or store portal.
  const sign=placeLabel(id,name,W*.74,0,H-.13,front+.20,group);
  sign.scale.y=.62;const alternate=modePlaques.at(-1);if(alternate?.realm===sign)alternate.camp.scale.y=.62;
 }else door(titles[id]??name,0);
 for(const f of [-1,1])if(!workhouses[id]&&id!=='shared'&&id!=='nook'&&id!=='refresh'&&id!=='lane-shed'){
  const u=f*W*(id==='campus'?.18:id==='dev'&&f===1?.415:.29),y=H*.46;
  if(id==='adler'){
   box(3.85,1.67,.092,'#413933',u,y,front+.065,group);box(3.57,1.45,.042,'#526a69',u,y,front+.126,group);
   for(const d of [-.97,0,.97])box(.055,1.45,.054,'#423730',u+d,y,front+.153,group);
  }else if(id!=='white-apts-pasture'){const off=id==='beckery'?.073:0;box(1.32,1.19,.082,'#eee6d0',u,y,front+.055+off,group);box(1.12,.99,.039,'#5f7376',u,y,front+.108+off,group);box(.045,1,.04,'#eee6d0',u,y,front+.137+off,group);}

 }
 if(id==='white-apts-pasture')for(const k of [-.40,-.13,.13,.40]){
  const x=k*W;
  box(1.04,.89,.10,'#d9c1a1',x,1.40,front+.083,group);
  box(.84,.67,.072,'#5b6461',x,1.42,front+.147,group);
  box(.05,.68,.05,'#bfa284',x,1.42,front+.194,group);
 }
 if(id==='castle'||id==='white-castle')for(const f of [-1,1]){mesh(new T.CylinderGeometry(1.55,1.55,7.9,8),id==='white-castle'?'#e6e2d2':'#ab8b61',f*W*.40,3.95,front*.63,group);mesh(new T.ConeGeometry(1.93,2.35,8),'#625a50',f*W*.40,9.0,front*.63,group);}
 // Stub any future indoor connection without making a fake functional door.

 if(id==='campus'){
  for(const {side,along} of CAMPUS_DORMERS){
   const windowGroup=new T.Group();group.add(windowGroup);
   // Project out of the existing surface; leave the main roof geometry and pitch unchanged.
   const a=sw*.30;windowGroup.position.set(side*a,peak*(1-2*a/sw)+.35,along*D);
   windowGroup.rotation.y=side*Math.PI/2;
   box(1.14,.79,.98,'#883e35',0,.20,-.18,windowGroup);
   const d=new T.Shape();d.moveTo(-.68,0);d.lineTo(0,.44);d.lineTo(.68,0);d.closePath();
   mesh(new T.ExtrudeGeometry(d,{depth:1.16,bevelEnabled:false}),'#514e4c',0,.60,-.73,windowGroup);
   box(.77,.66,.055,'#f6ece0',0,.20,.34,windowGroup);
   box(.60,.48,.034,'#42687a',0,.20,.38,windowGroup);
   box(.044,.48,.045,'#f6ece0',0,.20,.405,windowGroup);
  }
  blockers.push(...porchRails([id,name,u,v,w,h]));
  const {depth,run,top,rise,halfWidth,stepHalf}=PORCH,white='#eee9dd',whiteShade='#d1cec3';
  box(halfWidth*2,.20,depth,white,0,-.10,front+depth/2,group);
  for(const side of [-1,1]){
   const L=halfWidth-stepHalf,mid=side*(halfWidth+stepHalf)/2;
   box(L,.075,.075,white,mid,.75,front+depth-.05,group);box(L,.068,.07,whiteShade,mid,.36,front+depth-.05,group);
   box(.07,.073,depth,white,side*(halfWidth-.04),.75,front+depth/2,group);
   for(const u of [side*(halfWidth-.08),side*(stepHalf+.055)])box(.12,1.12,.12,white,u,.26,front+depth-.045,group);

  }
  for(let i=0;i<3;i++){
   const stand=-rise*i,bottom=-top;
   box(stepHalf*2,stand-bottom,run,whiteShade,0,(stand+bottom)/2,front+depth+(i+.5)*run,group);
   box(stepHalf*2,.025,run,white,0,stand-.013,front+depth+(i+.5)*run,group);
  }
 }
 if(id==='shared')line(...sharedDoorWalk([id,name,u,v,w,h]),11,CAMP_ROUTE_GRAVEL,.054);
 const leads=mainStreetLeads([id,name,u,v,w,h,color,face]);
 if(leads.length)for(const lead of leads)line(...lead,16,CAMP_ROUTE_GRAVEL,.044);
 else if(details&&id!=='restaurant')diagonal(...details.lead,15,'#d0bea1');
 else if(SOUTH_LEADS[id]){southLead(SOUTH_LEADS[id]);
  if(id==='white-apts-pasture')for(const deck of decksFor(spec)){const a=deckPoint(deck,0,deck.depth+DECK_STEP*deck.steps); southLead([a,[a[0],SOUTH_LEADS[id].at(-1)[1]]]);}
 }
 else if(id==='apartment')southLead([[U,v],[U,1018],[THEATER_COURTYARD.u,1018]]);
 else if(id==='hospital')line([u+w,413],[384,413],13,'#c2b49b',.045);
 else if(id==='animal-dealer'){
  line([u+w,V],[411,V],12,'#c2b49b',.045);
  line([411,V],[411,644],12,'#c2b49b',.045);
 }
 else if(id==='dev')line([U,v+h],[U,190],15,'#c2b49b',.045);
 else if(id==='gear')line(...gearLead([id,name,u,v,w,h]),16,MAIN_GRAVEL,.045);
 if(id==='vial'){const sign=mountStorefrontSign(T,{id,W,F:front,group,mesh,box});shopLights.push(sign.userData.setNight);}
}
function southLead(points,finish='#cabda0',width=13){for(let i=1;i<points.length;i++)line(points[i-1],points[i],width,finish,.044);}
for(const spec of BUILDINGS){
 const id=spec[0];
 if(!isRealmOnlyBuilding(id)){building(spec);continue;}
 const a=stage.children.length,b=blockers.length;
 building(spec);
 modeBuildings.capture(id,stage.children.slice(a),blockers.splice(b));
}
mountDevWestWing(T,{stage,world,heightAt,mesh,box,blockers});
iceCubeForecourt(T,{stage,world,heightAt,box,mesh,ground,chair:(...a)=>adirondack(T,box,...a),blockers,spec:BUILDINGS.find(b=>b[0]==='refresh')});
const walkDecks=BUILDINGS.flatMap(decksFor);
for(const d of walkDecks){
 if(d.sideStairs){
  const deck=new T.Group();deck.name='Campus lake photo deck';deck.userData.staticWorld=true;stage.add(deck);
  const [x,z]=world(...deckPoint(d,0,0));deck.position.set(x,heightAt(x,z),z);
  deck.rotation.y=-Math.PI/2;
  for(const p of campusLakeDeckParts(d)){
   let o;
   if(p.endpoints){
    const [a,b]=p.endpoints.map(v=>new T.Vector3(...v)),span=b.clone().sub(a),length=span.length();
    o=box(p.width,length,p.width,p.color,...a.add(b).multiplyScalar(.5).toArray(),deck);
    o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),span.normalize());
   }else if(p.kind.includes('beam')){
    // Segment long underfloor faces so the 2D fallback cannot paint a joist
    // across the top of the deck from an angle along the rail.
    o=mesh(new T.BoxGeometry(p.width,p.thick,p.length,Math.ceil(p.width/.62),1,Math.ceil(p.length/.62)),p.color,p.a,p.top-p.thick/2,p.b,deck);
   }else o=box(p.width,p.thick,p.length,p.color,p.a,p.top-p.thick/2,p.b,deck);
   o.name=p.kind;
  }
  mountCITPlaque(T,{deck,mesh,box,spec:d});
  if(!soft)batchOpaqueArchitecture(deck);
  continue;
 }
 const timbers=['#aa8460','#84674b'];
 const slab=(a,b,w,l,top,thick,color)=>{
  const [x,z]=world(...deckPoint(d,a,b)),y=heightAt(x,z);
  box(d.du?l:w,thick,d.du?w:l,color,x,y+top-thick/2,z);
 };
 const boards=Math.ceil(d.width/.27);
 for(let i=0;i<boards;i++){
  const w=d.width/boards;
  slab((i+.5)*w-d.width/2,d.depth/2,w-.012,d.depth,d.height,.11,timbers[i%7===3?1:0]);
 }
 for(const a of [-1,1])for(const b of [.17,d.depth-.17]){
  const post=.13;
  slab(a*(d.width/2-.13),b,post,post,d.height-.03,d.height+.16,timbers[1]);
 }
 for(let i=0;i<d.steps;i++){
  const top=d.height*(1-i/d.steps);
  slab(0,d.depth+(i+.5)*DECK_STEP,Math.min(2.16,d.width),DECK_STEP,top,top+.14,timbers[i%2]);
 }
}

const outlinedLots=[];
function showOutline(preview,shore=false){
 const {plan:[u,v,w,h],face}=preview,[x,z]=world(u+w/2,v+h/2),parent=new T.Group();
 parent.name='Non-solid sale outline';
 parent.position.set(x,heightAt(x,z),z);parent.rotation.y=facings[face];stage.add(parent);
 makeBlueprint(T,parent,houseOutlineEdges(preview));
 outlinedLots.push({x,z,parent,shore});
}
export function finishedResidentCabin(home){
 const [id,,u,v,w,h,face]=home;
 const W=Math.min(32,w-8),D=Math.min(30,h-8),U=u+(w-W)/2,V=v+(h-D)/2;
 building(['resident-'+id,'',U,V,W,D,'#843e35',face]);
 if(face==='w'||face==='e'){
  const from=face==='e'?U+W:U,to=face==='e'?u+w+3:u-3;
  line([from,v+h/2],[to,v+h/2],8,'#c2b49b',.04);
 }
}
for(const home of HOMES){
 const [id,name,u,v,w,h,face]=home;
 if(name==='NP'){finishedResidentCabin(home);continue;}
 ground(u,u+w,v,v+h,4,4,id.startsWith('shore')?SHORE_CHIP_COLOR:'#a9a680',.025,null,2);
 const preview=outlinedHouse(home,SCALE);
 if(preview){
  showOutline(preview,id.startsWith('shore-'));
  if(id.startsWith('shore'))line([133,v+h/2],[preview.plan[0],v+h/2],14,SHORE_CHIP_COLOR,.053);
 }
 const cabin=CAMP_CABIN_NAMES[id];
 // Lake-facing approach, clear of the porch and roof outline, off the walking line.
 const [x,z]=world(cabin?preview.plan[0]-20:u+w/2,v+h/2+(cabin?15:0)),y=heightAt(x,z);
 const flag=new T.Group();flag.name=cabin?cabin+' for sale':name;flag.position.set(x,y,z);flag.rotation.y=facings[face];flag.userData.weatherStructure=.68;stage.add(flag);
 box(.09,1.73,.10,'#795338',0,.855,0,flag);
 if(cabin){label(cabin,2.42,0,1.73,.10,flag);modePlaques.push({realm:label('FOR SALE',1.30,0,1.26,.10,flag)});}
 else label(name,Math.min(3,w*SCALE*.70),0,1.68,.10,flag);
}
// Low sagging rope, sectional grade sampling, and unlit daylight street lamps.
const groundPoint=(u,v,y=0)=>{const [x,z]=world(u,v);return new T.Vector3(x,heightAt(x,z)+y,z);};
function rod(a,b,r,paint){
 const d=b.clone().sub(a),p=a.clone().addScaledVector(d,.5);
 const o=mesh(new T.CylinderGeometry(r,r,d.length(),5),paint,p.x,p.y,p.z);
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
 return o;
}
// Reference-matched lakeside landmark, with trunk-only ground collision.
{
 const {u,v,name}=MOTHER_TREE,tree=new T.Group();
 tree.name=name;tree.userData.weatherStructure=.48;tree.position.copy(groundPoint(u,v));stage.add(tree);
 blockers.push(motherTreeCollider(SCALE));
 makeMotherTree(T,mesh,tree);
}
// Low verge across from A-frame, following the photographed irregular corner.
{
 const verts=[],indices=[];
 const center=AFRAME_CORNER.reduce(([u,v],p)=>[u+p[0]/AFRAME_CORNER.length,v+p[1]/AFRAME_CORNER.length],[0,0]);
 for(const uv of [center,...AFRAME_CORNER]){
  const [x,z]=world(...uv);verts.push(x,heightAt(x,z)+.028,z);
 }
 for(let i=1;i<=AFRAME_CORNER.length;i++)indices.push(0,i,i%AFRAME_CORNER.length+1);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();
 const lawn=mesh(g,surface(g,'#8baa6d'),0,0,0);lawn.material.side=T.DoubleSide;lawn.userData.road=2;lawn.name='Shaped grass corner across from A-frame';
 for(let i=0;i<AFRAME_CORNER.length;i++){
  const a=groundPoint(...AFRAME_CORNER[i],.032),b=groundPoint(...AFRAME_CORNER[(i+1)%AFRAME_CORNER.length],.032);
  rod(a,b,.032,'#b2a895');
 }
}
for(const [i,[u,v,h,slim=1]] of MAIN_BIRCHES.entries()){
 const base=groundPoint(u,v), lean=(i%2?.32:-.25)*slim, top=groundPoint(u+lean/SCALE,v,h);
 bark(rod(base,top,.083*slim,'#e2dbcc'));
 for(let k=1;k<7;k++){
  const f=k/8.3,p=base.clone().lerp(top,f);
  rod(p,p.clone().add(new T.Vector3(lean*.016,.058,0)),.086*slim,k%2?'#59605a':'#85807a');
 }
 for(const [j,[dx,dz]] of [[-.48,.13],[.42,-.24],[.15,.52],[-.19,-.31]].entries()){
  const a=base.clone().lerp(top,.52+j*.055),b=top.clone().add(new T.Vector3(dx*1.41*slim,-.66+j*.064,dz*1.41*slim));
  rod(a,b,.031*slim,'#adb0a0');
  const l=mesh(new T.IcosahedronGeometry(.80*slim,1),['#789459','#8aa366','#718e51','#7f9b5d'][j],b.x,b.y+.32,b.z);
  l.scale.set(.86,1.08,.84);
 }
}
blockers.push(...mainBirchBlockers());
for(const [u,v,h] of [...WEST_ACCESS_TREES,...LAKESIDE_PINE_SITES]){
 const p=groundPoint(u,v);
 bark(mesh(new T.CylinderGeometry(.14,.24,h*.89,8),'#6b5a48',p.x,p.y+h*.445,p.z));
 for(let k=0;k<3;k++){
  const o=mesh(clayPine(T,2.11-k*.41,h*.51,8),'#58744e',p.x,p.y+h*(.61+k*.106),p.z);
  o.rotation.y=k*1.14;crown(o,h);
 }
 blockers.push([u-2,v-2,4,4]);
}
for(const posts of ropePosts())for(let i=0;i<posts.length;i++){
 const p=posts[i],g=groundPoint(...p);mesh(new T.CylinderGeometry(.075,.09,.87,7),'#705539',g.x,g.y+.429,g.z);
 if(i){const q=posts[i-1];let a=groundPoint(...q,.70);
  for(let j=1;j<=4;j++){const t=j/4,b=groundPoint(p[0],q[1]+(p[1]-q[1])*t,.70-.135*Math.sin(Math.PI*t));rod(a,b,.025,'#c5a77b');a=b;}
 }
}
for(const p of LAMP_SITES){
 const g=groundPoint(...p),x=g.x,y=g.y,z=g.z;
 mesh(new T.CylinderGeometry(.13,.23,.16,8),'#343532',x,y+.08,z);
 mesh(new T.CylinderGeometry(.042,.073,2.56,7),'#303431',x,y+1.32,z);
 const dev=p[0]===224&&p[1]===202;
 const lens=dev?mesh(new T.CylinderGeometry(.158,.096,.35,6),'#b7b8a7',x,y+2.66,z):box(.29,.29,.29,'#b7b8a7',x,y+2.65,z);
 lens.name=dev?'Dev north lantern glass':'Street lantern glass · '+p.join(',');
 nightLamps.register(lens);
 for(const a of [-1,1])for(const b of [-1,1])box(.043,.35,.043,'#343633',x+.145*a,y+2.64,z+.145*b);
 const cap=mesh(new T.ConeGeometry(.25,.19,4),'#303431',x,y+2.89,z);cap.rotation.y=Math.PI/4;
}
for(const [top,v,bottom] of CIRCLE_PATH_RAILS){
 const weather=['#837868','#665e53','#736958','#8c7f6d'];
 const sections=Math.ceil((top-bottom)/16),posts=Array.from({length:sections+1},(_,i)=>top+(bottom-top)*i/sections);
 for(const [i,u] of posts.entries()){
  const h=1.26+(i%3)*.11,p=groundPoint(u,v,h*.48);
  const f=box(.19+(i%2)*.036,h,.17,weather[i%4],p.x,p.y,p.z);f.rotation.z=Math.sin(i*2.1)*.042;f.name='Weathered downhill split-rail post';
 }
 for(let i=1;i<posts.length;i++)for(const [j,lift] of [.53,.996].entries()){
  const a=groundPoint(posts[i-1],v,lift+.013*Math.sin(i*2.1)),b=groundPoint(posts[i],v,lift+.017*Math.cos(i)),mid=a.clone().lerp(b,.5);
  const dir=b.clone().sub(a),wood=new T.CylinderGeometry(.072+(i%2)*.012,.085,dir.length()+.15,5);
  const rail=mesh(wood,weather[(i+j+1)%4],mid.x,mid.y,mid.z);rail.name='Rustic downhill split rail';rail.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
 }

}

// Continuous two-rail run on the Dev side, following the path bend and grade.
for(const [i,[u,v]] of DEV_SIDE_FENCE.entries()){
 const colors=['#837868','#665e53','#736958','#8c7f6d'],h=1.28+(i%3)*.065;
 if(i>0){
  const t=groundPoint(u,v,h*.48),post=box(.216,h,.19,colors[i%4],t.x,t.y,t.z);
  post.name='Dev side downhill fence post';post.rotation.z=.026*Math.sin(i*2.1);
  const [prevU,prevV]=DEV_SIDE_FENCE[i-1];
  for(const [j,lift] of [.53,.996].entries()){
   const a=groundPoint(prevU,prevV,lift),b=groundPoint(u,v,lift+.012*Math.cos(i*2));
   const c=a.clone().lerp(b,.5),dir=b.clone().sub(a);
   const rail=mesh(new T.CylinderGeometry(.074,.087,dir.length()+.15,5),colors[(i+j)%4],c.x,c.y,c.z);
   rail.name='Dev side downhill fence rail';rail.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
  }
 }
}
for(const w of WAGON_RAIL_WINGS){
 const wood=['#7e715e','#6a6153','#8c7b61'];
 for(const [i,v] of [w.inner,w.outer].entries()){
  const p=groundPoint(w.u,v,.72),post=box(.155,1.45,.17,wood[i],p.x,p.y,p.z);
  post.name='North–south wheel-support fence post';
  post.rotation.z=i?-.018:.013;
 }
 for(const [i,lift] of [.51,w.rail].entries()){
  const a=groundPoint(w.u,w.inner,lift),b=groundPoint(w.u,w.outer,lift+(i?.024:-.015));
  const mid=a.clone().lerp(b,.5),dir=b.clone().sub(a);
  const rail=mesh(new T.CylinderGeometry(.054,.072,dir.length()+.08,5),wood[i+1],mid.x,mid.y,mid.z);
  rail.name='North–south wheel support split rail';rail.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());
 }
}
{
 const [u,v]=WAGON_WHEELS[1],at=groundPoint(u-2.04,v,.69);
 box(.19,1.38,.19,'#817769',at.x,at.y,at.z).name='Left wagon wheel support post only';
 blockers.push([u-2.74,v-.8,1.4,1.6]);
}
{
 const {u,from,to}=MUNICIPAL_SPLIT_RAIL,spans=4,vs=Array.from({length:spans+1},(_,i)=>from+(to-from)*i/spans);
 const wood=['#7e715e','#6a6153','#8c7b61'];
 // Tie into the existing wheel support, then stop just short of the asphalt.
 for(let i=1;i<=spans;i++){
  const p=groundPoint(u,vs[i],.64);
  const post=box(.177,1.28+(i%3)*.055,.153,wood[i%3],p.x,p.y,p.z);
  post.rotation.z=Math.cos(i*2.4)*.026;post.name='Municipal path end split-rail post';
  for(const h of [.48,.995]){
   const a=groundPoint(u,vs[i-1],h),b=groundPoint(u,vs[i],h-.018+Math.sin(i)*.041),d=b.clone().sub(a),m=a.clone().lerp(b,.5);
   const rail=mesh(new T.CylinderGeometry(.058,.074,d.length()+.065,6),wood[(i+1)%3],m.x,m.y,m.z);
   rail.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());rail.name='Split rail ending at the Municipal path';
  }
 }
 blockers.push([u-.70,from,1.40,to-from]);
}
for(const [u,v] of WAGON_WHEELS){
 const g=groundPoint(u,v,.577),radius=.56,tilt=-.19;
 const group=new T.Group();group.position.copy(g);group.rotation.order='YXZ';group.rotation.y=Math.PI/2;group.rotation.x=tilt;stage.add(group);
 mesh(new T.TorusGeometry(radius,.037,5,16),'#933e34',0,0,0,group);
 mesh(new T.CylinderGeometry(.10,.10,.13,10),'#71382c',0,0,0,group).rotation.x=Math.PI/2;
 for(let j=0;j<10;j++){const a=j*Math.PI/5,dx=radius*Math.cos(a),dy=radius*Math.sin(a);
  const spoke=box(.037,radius,.035,'#9b4b3e',dx/2,dy/2,0,group);spoke.rotation.z=a-Math.PI/2;
 }
}
blockers.push(...streetDetailsBlockers());
const fireBase=groundPoint(...TAVERN_HEARTH),embers=[],fireSeats=hearthSeats();
const lisaChips=lisaHearthGround(TAVERN_HEARTH,mainStreetSurfaceSpan,BUILDINGS.find(b=>b[0]==='witch')[2]);
groundStrip(lisaChips.rows,13,PLAY_CHIPS,.029,3,'Lisa’s Lounge wood chips around the outdoor hearth',{fade:lisaChips.fade})
 .userData.softStarterSurface=true;
blockers.push(...fireSeats.map(s=>s.solid));
addTavernHearthSeats({T,stage,box,groundPoint,seats:fireSeats});
for(let i=0;i<13;i++){const a=i*Math.PI*2/13;box(.37,.25,.31,i%2?'#766555':'#635c51',fireBase.x+Math.cos(a)*.96,fireBase.y+.13,fireBase.z+Math.sin(a)*.96);}
for(const a of [-.65,.56,1.87]){const l=box(1.36,.16,.21,'#6b4434',fireBase.x,fireBase.y+.17,fireBase.z);l.rotation.y=a;}
for(const [i,color] of ['#f68036','#ffc36b','#e05035','#70d2b0','#b883e1','#84aee8','#ffb550'].entries()){
 const phase=i*2.4,d=i===0?0:.21+(i%3)*.055;
 const flame=hearthFlame(T,{phase,radius:i===0?.255:.14+(i%2)*.06,height:i===0?1.11:.62+(i%4)*.15,color});
 flame.o.position.set(fireBase.x+Math.cos(phase)*d,fireBase.y+.21,fireBase.z+Math.sin(phase)*d);
 stage.add(flame.o);embers.push(flame);
}
mountColtTower(T,{stage,box,mesh,groundPoint,blockers,scale:SCALE});
const ringPoint=groundPoint(...SOUTH_BELL), bellFrame=new T.Group();stage.add(bellFrame);bellFrame.position.copy(ringPoint);bellFrame.rotation.y=Math.PI/2;
box(.22,1.26,.23,'#78654b',0,.63,0,bellFrame);
box(.29,.11,.32,'#58534c',0,.06,0,bellFrame);
const iron='#29333d';
for(const f of [-1,1]){const a=box(.06,.44,.06,iron,f*.25,1.29,0,bellFrame);a.rotation.z=f*.24;}
box(.53,.065,.06,iron,0,1.535,0,bellFrame);
const bellSwing=new T.Group();bellFrame.add(bellSwing);bellSwing.position.y=1.43;
const bellProfile=[[.037,.045],[.091,.022],[.111,-.033],[.128,-.131],[.160,-.198],[.199,-.227],[.201,-.255],[.166,-.262],[.139,-.227],[.107,-.200]].map(([x,y])=>new T.Vector2(x,y));
mesh(new T.LatheGeometry(bellProfile,14),iron,0,0,0,bellSwing).userData.softStarterSurface=true;
mesh(new T.SphereGeometry(.052,9,6),'#5c5650',0,-.286,0,bellSwing);
box(.026,.21,.025,iron,0,-.175,0,bellSwing);
blockers.push([SOUTH_BELL[0]-2,SOUTH_BELL[1]-2,4,4]);
southLead([whiteUV(350,945),whiteUV(374,945)]);
let lastBell=-Infinity,bellFeedback=0;
const bellControl=$('bell'),bellStatus=$('bell-status');
function nearBell(){
 const [u,v]=mapUV(x,z);
 return $('overview').hidden&&nearSouthBell(u,v,SCALE);
}
function ringSouthBell(){
 if(!nearBell()||performance.now()-lastBell<900)return;
 lastBell=performance.now();bellControl.classList.add('ringing');
 bellControl.textContent='Bell ringing';bellStatus.textContent='The bell rings.';
 clearTimeout(bellFeedback);bellFeedback=setTimeout(()=>{
  bellControl.classList.remove('ringing');bellControl.textContent='Ring Bell';bellStatus.textContent='';
 },870);
 void playSouthBell();
}
bellControl.addEventListener('click',ringSouthBell);
const reduceFireMotion=matchMedia('(prefers-reduced-motion: reduce)');
const flora=['#365e43','#476e46','#568052'];
// Low garden planting stays inside Circle Drive's island, away from the road.
const oval=(x,z,y,rx,rz,color,order)=>{
 const shape=new T.CircleGeometry(1,28);shape.rotateX(-Math.PI/2);
 const o=mesh(shape,color===CIRCLE_BED_MULCH?surface(shape,color,x,z):color,x,y,z);o.scale.set(rx,1,rz);o.userData.road=order;if(color===CIRCLE_BED_MULCH)o.userData.softStarterSurface=true;return o;
};
for(const [i,[oldU,oldV,h,r]] of CIRCLE_TREES.entries()){
 const [u,v]=fitGarden(oldU,oldV),[x,z]=world(u,v),y=heightAt(x,z);
 if(i===0)continue;
 blockers.push([u-r,v-r,r*2,r*2]);
 mesh(new T.CylinderGeometry(h*.028,h*.049,h*.69,9),'#735144',x,y+h*.345,z);
 for(let k=0;k<(i?5:9);k++){
  const a=k*2.39,l=h*(i?.143:.20),cx=x+Math.cos(a)*l*(k?1:0),cz=z+Math.sin(a)*l*(k?1:0);
  const crown=mesh(new T.SphereGeometry(h*(k?.174:.27),16,10),['#547c40','#608946','#72974a','#3f663e'][k%4],cx,y+h*(.67+(k%4)*.073),cz);
  crown.scale.set(1.15,.83,1.05);crown.userData.softStarterSurface=true;crown.userData.softPortraitSkin=true;
 }
}
mountCircleGarden(T,{stage,world,heightAt,mesh,box,surface,blockers,registerLamp:lens=>nightLamps.register(lens,{radius:3.14,heat:1.13}),chair:(...args)=>adirondack(T,box,...args)});
const nightButton=$('night');
function setNight(on){
 stage.userData.night=on;stage.userData.sky2D=on?['#101a31','#202c49','#344257']:CLAY_DAY.warmSky;
 stage.background.set(on?'#22304e':CLAY_DAY.fog);stage.fog.color.set(on?'#2b364d':CLAY_DAY.fog);
 ambient.color.set(on?'#c2d4ff':CAMP_DAY.sky);ambient.groundColor.set(on?'#667064':CAMP_DAY.ground);
 ambient.intensity=on?.58:CAMP_DAY.ambientIntensity;sun.intensity=on?.08:CAMP_DAY.sunIntensity;sun.color.set(on?'#dde4ff':CAMP_DAY.sun);sun.shadow.intensity=on?0:.55;nightLamps.setNight(on);for(const set of shopLights)set(on);
 nightButton.setAttribute('aria-pressed',String(on));nightButton.textContent=on?'Day view':'Night view';
}
setNight(new URLSearchParams(location.search).get('time')==='night');
nightButton.onclick=()=>setNight(!stage.userData.night);

// Reference: the north wall meets weathered chips, low dense shrubs and
// ferns, not an exposed lawn with bright evenly spaced blooms.
{
 // One irregular wood-chip bed, curling around the spruce and following
 // the photographed lawn edge. The white entry and all paths remain open.
 const edge=[
  [112,194.7,204.5],[117,193.6,207.5],[124,193.1,210.1],[136,193.0,207.4],
  [147,193.0,206.8],[159,193.0,206.2],[174,193.0,206.4],[187,193.0,208.7],
  [198,193.0,210.5],[213,192.8,208.0],[229,186.0,202.0],[239,184.0,198.3],[248,184.3,192.2]
 ];
 const points=[],idx=[],cols=8;
 for(const [u,a,b] of edge)for(let j=0;j<=cols;j++){
  const v=a+(b-a)*j/cols,[x,z]=world(u,v);points.push(x,heightAt(x,z)+.045,z);
 }
 for(let i=0;i<edge.length-1;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+cols+1;idx.push(a,a+1,b,a+1,b+1,b);}
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx);g.computeVertexNormals();
 const bed=mesh(g,surface(g,SHORE_CHIP_COLOR),0,0,0);bed.name='Dev north continuous natural wood-chip garden';bed.userData.road=5;bed.userData.softSurfaceSeam=1.15;
 const outline=mesh(new T.BufferGeometry(), '#a9aba0',0,0,0);outline.name='Dev garden soft curved gravel border';
 const positions=[],index=[];for(const [u,a,b] of edge)for(const off of [0,.65]){
  const [x,z]=world(u,b+off);positions.push(x,heightAt(x,z)+.039,z);
 }
 const entry=devNorthApproach(),accessHalf=4.35;
 for(let j=0;j<edge.length-1;j++){const k=2*j;index.push(k,k+1,k+2,k+1,k+3,k+2);}
 // Short perpendicular connection only at the steps, not a second route
 // along the foundation. The tread floor and all trees stay unchanged.
 const access=ground(entry.center-accessHalf,entry.center+accessHalf,entry.toe-.18,211.7,4,6,CIRCLE_FLAGSTONE,.051,null,5);
 access.name='Short Dev House steps connection through the garden';access.userData.softSurfaceSeam=.4;
 outline.geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));outline.geometry.setIndex(index);outline.geometry.computeVertexNormals();outline.userData.road=4;
 const groundcover=[
  // Specific broad leafy corner shrub, then continuous low runners and
  // broken pockets of exposed wood chips around the existing spruce.
  [120,199.4,1.35,.72,1.17], [145,196.6,.54,.38,.30],
  [157,196.3,.72,.34,.37],[169,198.1,1.05,.43,.38],[182,196.3,.81,.36,.43],
  [191,199.0,.89,.50,.43],[201,198.5,.73,.42,.43],[214,195.2,.76,.32,.42],
  [223,194.9,.85,.36,.58],[237,189.3,.86,.48,.53],
  [165,204,.41,.25,.18],[187,206,.55,.25,.20],
  [205,206.1,.42,.28,.17],[225,200.0,.44,.23,.16]
 ];
 const leaf=new T.IcosahedronGeometry(1,1),accent=new T.IcosahedronGeometry(1,0);
 for(const [i,[u,v,sx,sz,H]] of groundcover.entries()){
  const [x,z]=world(u,v),h=heightAt(x,z),count=i===0?27:11;
  for(let j=0;j<count;j++){
   const a=i*.41+j*2.399,t=Math.sqrt((j+.35)/count),dx=Math.cos(a)*sx*.78*t,dz=Math.sin(a)*sz*.81*t;
   const y=h+H*(.50+.28*(1-t)+.09*Math.sin(j*1.95));
   const o=mesh(j%3===0?accent:leaf,['#415637','#4f6440','#566a41','#617748','#6a8051'][(2*i+j)%5],x+dx,y,z+dz);
   o.name=i===0?'Dev north large leafy corner shrub':'Dev north low woodland groundcover';
   o.scale.set(sx*(.26+.13*Math.sin(a)**2),H*(.24+.15*(1-t)),sz*(.31+.18*Math.cos(a)**2));
   o.rotation.y=a;
  }
 }
 for(const [i,[u,v,r]] of [[106,222,.37],[108,215,.34],[111,209,.33]].entries()){
  const a=groundPoint(u,v,.025),o=mesh(new T.CylinderGeometry(r,r*.93,.064,6),'#aaa797',a.x,a.y,a.z);
  o.name='Dev north yard irregular stepping stone';o.scale.z=.73;o.rotation.y=i*.58;
 }
}
// Woodland gravel at the lakeside edge of the north yard, not a new road.
{
 const vertices=[],indices=[],row=[[194,75,105],[204,72,111],[215,74,105],[222,79,100]];
 for(const [v,a,b] of row)for(let i=0;i<=5;i++){
  const [x,z]=world(a+(b-a)*i/5,v);vertices.push(x,heightAt(x,z)+.043,z);
 }
 for(let k=0;k<row.length-1;k++)for(let i=0;i<5;i++){const a=k*6+i,b=a+6;indices.push(a,b,a+1,a+1,b,b+1);}
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setIndex(indices);geom.computeVertexNormals();
 const gravel=mesh(geom,surface(geom,'#b0a799'),0,0,0);gravel.name='Dev north lakeside gravel shoulder';gravel.userData.road=4;
}
// Same inexpensive tree parts: instanced in WebGL, shared and chunk-culled
// in Canvas fallback. Rings, sidewalks and expansion lots stay unchanged.
mountDownhillTrees(T,{stage,world,heightAt,mesh,blockers});
// Southwest reference: a dry pine-needle floor, not continuous green turf.
// The grass edge fades before it meets the existing passage and road.
{
 const rows=[[14,244,295],[21,247,304],[27,251,306],[34,280.3,307],[46,280.3,305],[59,280.3,301],[70,280.3,293]];
 const verts=[],idx=[],alpha=[],cols=10;
 for(const [v,a,b] of rows)for(let j=0;j<=cols;j++){
  const t=j/cols,[x,z]=world(a+(b-a)*t,v);verts.push(x,heightAt(x,z)+.020,z);
  alpha.push(1,1,1,Math.min(1,t*7,(1-t)*6,Math.max(0,(v-14)/8),Math.max(0,(70-v)/10)));
 }
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+cols+1;idx.push(a,b,a+1,a+1,b,b+1);}
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(alpha,4));geo.setIndex(idx);geo.computeVertexNormals();
 const mat=surface(geo,'#af9f89').clone();mat.vertexColors=true;mat.transparent=true;mat.depthWrite=false;
 const ground=mesh(geo,mat,0,0,0);ground.name='Dev southwest pine-needle ground and bare soil';ground.userData.road=2;ground.userData.softGroundEdge=true;ground.userData.softSurfaceSeam=.33;
 const debris=new T.IcosahedronGeometry(.11,0);
 for(let i=0;i<32;i++){
  const u=281.9+20*((i*37%113)/112),v=28+33*((i*43%97)/96);
  const [x,z]=world(u,v),y=heightAt(x,z)+.024;
  const o=mesh(debris,['#8b7b64','#797464','#7d644b','#ad9f88'][i%4],x,y,z);
  o.name='Dev southwest small pine-litter texture';o.scale.set(.65+(i%4)*.18,.15+(i%3)*.08,.35+(i%5)*.12);o.rotation.y=i*2.399;
 }
}

// High canopies frame the gravel approach without narrowing the drive.
for(const [i,[u,v,h]] of [[796,251,9.1],[839,250,10.2],[862,268,9.3],[891,253,10.1],[937,247,11],[974,240,9.5],[1009,238,10.2],[1030,227,9.4],[988,151,10.5],[937,167,8.7],[961,152,9.7],[1019,164,8.7]].entries()){
 const [x,z]=world(u,v),y=heightAt(x,z);
 mesh(new T.CylinderGeometry(.105,.23,h*.84,9),i%4===2?'#8a7967':'#665643',x,y+h*.42,z).name='West arrival high-canopy trunk';
 for(let m=0;m<5;m++){
  const a=i*1.38+m*2.39,j=m===0?0:.67+(i%3)*.09;
  const leaf=mesh(new T.IcosahedronGeometry(h*(m===0?.158:.134),1),
   ['#4b6741','#516a3d','#5b7547','#46643f'][(i+m)%4],x+Math.cos(a)*j,y+h*(.71+m*.048),z+Math.sin(a)*j);
  leaf.scale.set(1.27,.54,1.16);
 }
 blockers.push([u-2.5,v-2.5,5,5]);
}
const forestCells=new Map(),forestChunks=[];
for(const p of forestPoints()){
 if(westForestClear(p.u,p.v)||p.u<449&&p.v<299&&p.v>100)continue; // bespoke exposed-trunk trees in the downhill sightline
 if(Math.hypot(p.u-OFFICE_TREE_RING.removedTree[0],p.v-OFFICE_TREE_RING.removedTree[1])<8)continue;
 const [x,z]=world(p.u,p.v),i=Math.floor(x/18),j=Math.floor(z/18),key=i+','+j;
 if(!forestCells.has(key))forestCells.set(key,{i,j,trees:[]});
 forestCells.get(key).trees.push({...p,x,z,y:heightAt(x,z)});
 blockers.push([p.u-1.9,p.v-1.9,3.8,3.8]);
}
const trunkShape=new T.CylinderGeometry(.14,.24,1,6),leafShape=clayPine(T,1,1,7);
const scratch=new T.Object3D();
for(const {i,j,trees} of forestCells.values()){
 const group=new T.Group();stage.add(group);group.userData.staticWorld=true;
 const parts=[];
 for(const p of trees){
  parts.push([trunkShape,'#644d3d',p.x,p.y+p.h*.335,p.z,1,p.h*.67,1]);
  for(let f=0;f<2;f++){
   const r=p.h*(.225-f*.043);
   parts.push([leafShape,flora[p.k],p.x,p.y+p.h*(.52+f*.195),p.z,r,p.h*.53,r]);
  }
 }
 if(soft){
  for(const [g,c,x,y,z,a,b,d] of parts){
   const o=mesh(g,c,x,y,z,group);o.scale.set(a,b,d);
   if(g===trunkShape)bark(o);else crown(o,b);
  }
 }else{
  const byMat=new Map();
  for(const part of parts){if(!byMat.has(part[1]))byMat.set(part[1],[]);byMat.get(part[1]).push(part);}
  for(const [c,batch] of byMat){
   const inst=new T.InstancedMesh(batch[0][0],m(c),batch.length);
   batch.forEach((p,n)=>{const [,,x,y,z,a,b,d]=p;scratch.position.set(x,y,z);scratch.scale.set(a,b,d);scratch.updateMatrix();inst.setMatrixAt(n,scratch.matrix);});
   inst.computeBoundingSphere();group.add(inst);
   if(batch[0][0]===trunkShape)bark(inst);
   else{inst.userData.weatherWetSurface=.29;pineWind.batch(inst,batch,(i+.5)*18,(j+.5)*18);}
  }
 }
 forestChunks.push({group,x:(i+.5)*18,z:(j+.5)*18});
}
for(const home of HOMES)for(const [ix,[u,v]] of saleLotPlants(home).entries()){
 const p=groundPoint(u,v);
 for(let k=0;k<4;k++){
  const a=k*2.4,h=.17+(k%3)*.04;
  const shrub=mesh(new T.IcosahedronGeometry(.18,0),['#7a8d5b','#758a53','#8b9661','#698055'][k],p.x+Math.cos(a)*.25,p.y+h,p.z+Math.sin(a)*.23);
  shrub.scale.set(1.25,.58,1.1);
 }
 const accent=mesh(new T.IcosahedronGeometry(.091,0),ix?'#baa2bd':'#d2bd85',p.x+.15,p.y+.195,p.z-.14);accent.scale.y=.62;
}
for(const [i,[u,v,w,h]] of [...WHITE_APARTMENT_LAWN,WHITE_GOLD_CLEAR].entries())ground(u,u+w,v,v+h,i===0?15:5,i===0?17:5,'#8baa6d',.018,null,2);
for(const [i,[u,v,h,r]] of MARKET_SPRUCES.entries()){
 const p=groundPoint(u,v),greens=['#375c47','#426b50','#507659'];
 bark(mesh(new T.CylinderGeometry(.088,.15,h*.63,7),'#705747',p.x,p.y+h*.316,p.z));
 for(let j=0;j<5;j++){
  const t=j/5, layer=mesh(clayPine(T,r*(1-t*.77),h*(.45-.13*t),8),greens[(j+i)%3],
   p.x+Math.sin(i+j)*.075,p.y+h*(.31+.126*j),p.z+Math.cos(i*2+j)*.078);
  layer.rotation.y=i*1.17+j*1.29;crown(layer,h);
 }
 blockers.push([u-1.5,v-1.5,3,3]);
}
for(const [id,name,u,v,w,h] of ZONES){
 if(id.startsWith('forest'))continue;
 const c=id==='north'?'#71964f':id==='playground'?PLAY_CHIPS:'#9bab61';
 const rect=[u,u+w,v,v+h];
 const plots=(id==='north'||id.includes('pasture'))?pastureOutsideFootprints(rect,[tanPoultryLot,...BUILDINGS.map(b=>b.slice(2,6))]):[rect];
 if(id!=='playground')for(const p of plots)ground(...p,8,8,c,.036,null,3);
}
mountPlaygroundGround(T,{stage,world,heightAt,mesh,surface});
mountPlayground(T,{stage,world,heightAt,mesh,box,blockers});
const [px,pz]=world(...WELL_FLAGPOLE),py=heightAt(px,pz);
mesh(new T.CylinderGeometry(.37,.44,.085,14),'#ada18b',px,py+.032,pz).name='Low flagpole footing';
mesh(new T.CylinderGeometry(.052,.072,5.20,9),'#dbddd7',px,py+2.60,pz);
mesh(new T.SphereGeometry(.115,10,7),'#d1b678',px,py+5.22,pz);
blockers.push([WELL_FLAGPOLE[0]-3,WELL_FLAGPOLE[1]-3,6,6]);
mountWaterfrontDetails(T,{stage,world,heightAt,mesh,box,blockers});
mountWaterfrontLandmarks(T,{stage,world,heightAt,mesh,box,blockers,chair:(...args)=>adirondack(T,box,...args)});

const [tx,tz]=world(260,1085),pastureCows=mountPastureCows(T,stage,heightAt,tx,tz);
const poultry=['poultry','Tan Poultry House',...tanPoultryLot,'#ad7453','e'];building(poultry);
southLead(SOUTH_LEADS.park,PLAY_CHIPS,24);
const {u:pu,v:pv}=WATERFRONT_FIRE,[parkX,parkZ]=world(pu,pv),parkY=heightAt(parkX,parkZ);
{
 const edge=a=>1+.038*Math.sin(5*a)+.026*Math.sin(9*a+.75)+.016*Math.cos(15*a);
 const rx=WATERFRONT_FIRE.rx+7.0,rz=WATERFRONT_FIRE.rz+6.35;
 const hill=(a,b)=>a>0?rx+4.6*Math.pow(Math.max(0,Math.cos(Math.atan2(b,a))),.78):rx;
 const g=new T.RingGeometry(0,1,96,15);g.rotateX(-Math.PI/2);const p=g.getAttribute('position'),colors=[];
 for(let i=0;i<p.count;i++){
  const a=p.getX(i),b=p.getZ(i),r=Math.hypot(a,b),k=edge(Math.atan2(b,a));
  const x=parkX+a*hill(a,b)*k,z=parkZ+b*rz*k;
  p.setXYZ(i,x,heightAt(x,z)+.038,z);colors.push(1,1,1,Math.min(1,(1-r)*12));
 }
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(colors,4));
 const base=surface(g,PLAY_CHIPS),mat=base.clone();mat.userData={...base.userData};
 mat.vertexColors=true;mat.transparent=true;mat.depthWrite=false;
 const pad=mesh(g,mat,0,0,0);pad.name='Irregular wood-chip Fire Circle clearing';pad.userData.road=3;pad.userData.softGroundEdge=true;pad.renderOrder=-17;
 const chip=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.92}),740);
 chip.userData.onlyHardware=true;chip.name='Scattered raised wood chips';const part=new T.Object3D(),colors2=['#835d41','#866549','#a57c56','#b6966d','#755339'].map(c=>new T.Color(c));
 let seed=721,at=0;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<740;i++){
  const a=rng()*Math.PI*2,k=Math.sqrt(rng())*.92*edge(a),x=parkX+hill(Math.cos(a),Math.sin(a))*k*Math.cos(a),z=parkZ+rz*k*Math.sin(a);
  if(Math.hypot(x-parkX,z-parkZ)<WATERFRONT_FIRE.hearth-.13)continue;
  const l=.030+rng()*.053;
  part.position.set(x,heightAt(x,z)+.045,z);part.rotation.set(rng()*.18,rng()*6.28,rng()*.18);
  part.scale.set(l,.010+rng()*.007,l*.39);part.updateMatrix();chip.setMatrixAt(at,part.matrix);chip.setColorAt(at++,colors2[i%colors2.length]);
 }
 chip.count=at;chip.receiveShadow=true;stage.add(chip);
}
for(const [u,v,h] of FIRE_CIRCLE_PINES){
 const t=groundPoint(u,v);bark(mesh(new T.CylinderGeometry(.16,.27,h*.77,8),'#65533e',t.x,t.y+h*.385,t.z));
 for(let i=0;i<4;i++)crown(mesh(clayPine(T,2.25-i*.34,h*.40,8),'#476a4d',t.x,t.y+h*(.52+i*.135),t.z),h).rotation.y=i*1.39;
 blockers.push([u-2.1,v-2.1,4.2,4.2]);
}
{
 const radius=WATERFRONT_FIRE.hearth;
 const rg=new T.RingGeometry(.12,1,56,6).rotateX(-Math.PI/2),p=rg.getAttribute('position');
 for(let i=0;i<p.count;i++){
  const a=p.getX(i),b=p.getZ(i),angle=Math.atan2(b,a),rim=radius+.63+.095*Math.sin(angle*5.3)+.045*Math.cos(angle*11);
  const x=parkX+a*rim,z=parkZ+b*rim;
  p.setXYZ(i,x,heightAt(x,z)+.066+.015*(1-Math.hypot(a,b)),z);
 }
 rg.computeVertexNormals();
 const apron=mesh(rg,surface(rg,'#696864'),0,0,0);apron.name='Weathered dark concrete collar under the Fire Circle stones';apron.userData.road=7;
 const basin=new T.RingGeometry(0,radius-.14,56,8).rotateX(-Math.PI/2),ash=basin.getAttribute('position'),tones=[];
 const dark=new T.Color('#463b33'),pale=new T.Color('#736b5e'),ashColor=new T.Color();
 for(let i=0;i<ash.count;i++){
  const x=parkX+ash.getX(i),z=parkZ+ash.getZ(i);
  ash.setXYZ(i,x,heightAt(x,z)+.110,z);
  const r=Math.hypot(x-parkX,z-parkZ)/(radius-.14);
  const mottled=.22+.24*Math.sin(x*16.2+Math.cos(z*19.6))*Math.cos(z*22.3)+.32*r;
  ashColor.copy(dark).lerp(pale,Math.min(.94,Math.max(.08,mottled)));tones.push(...ashColor.toArray());
 }
 basin.computeVertexNormals();basin.setAttribute('color',new T.Float32BufferAttribute(tones,3));
 const floor=mesh(basin,new T.MeshStandardMaterial({vertexColors:true,roughness:.98}),0,0,0);
 floor.name='Continuous mottled charcoal and ash bed following the grade';floor.userData.road=8;floor.userData.softVertexPaint=true;floor.userData.softSurfaceSeam=.48;
 const colors=['#787878','#8e8b85','#89857d','#a39b8b','#6d6c64'];
 for(let i=0;i<22;i++){
  const a=i*Math.PI*2/22+.022*Math.sin(i*3.12),r=radius+.028*Math.sin(i*2.3);
  const x=parkX+Math.cos(a)*r,z=parkZ+Math.sin(a)*r,y=heightAt(x,z);
  const stone=mesh(new T.DodecahedronGeometry(1,0),colors[i%5],x,y+.174,z);
  stone.scale.set(.33+.032*Math.sin(i*8),.14+.025*Math.sin(i*7),.35+.051*Math.cos(i*5));
  stone.rotation.y=-a+.11*Math.sin(i*7);stone.rotation.z=.09*Math.sin(i*3.6);stone.name='Single low irregular Fire Circle stone';
 }
 const coal=new T.IcosahedronGeometry(1,0);
 for(let i=0;i<62;i++){
  const a=i*2.399,l=(radius-.21)*Math.sqrt(i/62),r=.025+.087*Math.sin(i*3.22)**2;
  const x=parkX+Math.cos(a)*l,z=parkZ+Math.sin(a)*l;
  const o=mesh(coal,['#372d29','#5d554e','#7f7266','#a44b25','#282424'][i%5],x,heightAt(x,z)+.118,z);
  o.scale.set(r,.34*r,r*.73);o.rotation.y=i;
 }
 for(const [i,c] of ['#ef6f36','#fd933f','#ffbd65'].entries()){
  const ember=hearthFlame(T,{phase:1+i*2.39,radius:.12+.027*i,height:.34+.08*i,color:c});
  ember.o.position.set(parkX+.17*Math.sin(i*2),parkY+.18,parkZ+.15*Math.sin(i*5));
  stage.add(ember.o);embers.push(ember);
 }
}
for(const {yaw,dx,dz,width:wide,row} of fireBenchPlan()){
 const x=parkX+dx,z=parkZ+dz,group=new T.Group();
 stage.add(group);group.name='Fire Circle curved row rough timber bench';group.position.set(x,heightAt(x,z),z);group.rotation.y=yaw;
 const seat=box(wide,.16,.48,row===0?'#91613b':'#a37447',0,.42,0,group);seat.rotation.z=.017*Math.sin(yaw*5);
 for(const u of [-wide*.33,wide*.33])box(.19,.42,.34,'#725134',u,.21,0,group);
 const [u,v]=mapUV(x,z);blockers.push([u-wide/(2*SCALE),v-1.94,wide/SCALE,3.88,yaw]);
}
for(const [a,b,l] of [[2.5,-2.75,.73],[3.37,-1.89,.92],[.82,-2.94,.47]]){
 const x=parkX+a,z=parkZ+b,y=heightAt(x,z);
 const rest=mesh(new T.CylinderGeometry(.181,.209,l,11),'#725037',x,y+.196,z);rest.rotateZ(Math.PI/2);rest.rotateOnWorldAxis(new T.Vector3(0,1,0),.27);rest.name='Low rough log seat near the fire circle';
}
for(const [i,a] of [.53,-.7,1.74].entries()){
 const d=new T.Vector3(Math.cos(a),0,Math.sin(a)),mid=new T.Vector3(parkX+.13*Math.sin(i*3),parkY+.19+i*.065,parkZ+.10*Math.cos(i*4));
 const p=mid.clone().addScaledVector(d,-.71+i*.02),q=mid.clone().addScaledVector(d,.70-i*.05);
 p.y+=.050*Math.cos(i*3.1);q.y+=.065*Math.sin(i*2.1);
 rod(p,q,.103+i*.005,['#513832','#493832','#665344'][i]).name='Rounded bark log in Fire Circle';
 const tail=q.clone().lerp(p,.006),finish=q.clone().addScaledVector(d,.018);
 rod(tail,finish,.082+i*.003,i===1?'#786055':'#8d6d54').name='Cut end on campfire log';
}
mountWaterfrontPodium(T,{stage,world,heightAt,mesh,box,blockers});
const hearthKeepout=(WATERFRONT_FIRE.hearth+.19)/SCALE;
blockers.push([pu-hearthKeepout,pv-hearthKeepout,hearthKeepout*2,hearthKeepout*2]);
const cam=new T.PerspectiveCamera(67,1,.10,215);cam.rotation.order='YXZ';
const frontProof=restaurantPlan(BUILDINGS.find(e=>e[0]==='restaurant'));
const tropicalView=whiteUV(932,1150.5);
const whiteAptView=whiteUV(680,948);
const marketView=whiteUV(743,777);
const points={wheels:[515,WHEEL_TRAIL_V,Math.PI/2],waterfrontSwing:[202,245,Math.PI/2,-.025],deck4:[...whiteUV(731.5,952),0],deck5:[...whiteUV(423,962),Math.PI],deck6:[...whiteUV(665,972),Math.PI],deckCampus:[389,832,-Math.PI/2],np4:[...whiteUV(793,975),Math.atan2(62,63)],np6:[...whiteUV(665,966),Math.PI],fish:[...whiteUV(136,872),Math.PI/2],vet:[...whiteUV(234,999),Math.PI/2],devLake:[31,110,Math.atan2(-150,7)],flagpole:[120,260,-Math.PI/2],flatPasture:[346,1070,Math.PI/2],gear:[847,203,Math.atan2(-70,52),.08],county:[722,190,-Math.PI/2],wideCircle:[709,246,Math.atan2(94,56)],homeOutline:[109,378,-Math.PI/2],mother:[240,191,Math.atan2(240-MOTHER_TREE.u,191-MOTHER_TREE.v),.10],mall:[...whiteUV(490,275),Math.atan2(13,88)],bell:[SOUTH_BELL[0]-23,SOUTH_BELL[1],-Math.PI/2],devFlowers:[181,225,0],numberedLots:[615,1094,-Math.PI/2],tropical:[...tropicalView,-Math.PI/2],whiteApts:[...whiteAptView,Math.PI],market:[...marketView,Math.atan2(41,142)],porchShed:[575,832,Math.atan2(-147,-69)],circleWalk:[449,219,Math.atan2(-39,29)],campustheater:[573,832,Math.atan2(-206,-104)],civicSE:[576,407,Math.atan2(117,74)],mainReverse:[615,889,0],sharedwalk:[688,902,0],theatercampus:[681,917,Math.atan2(132,86)],rope:[615,350,Math.PI],eastpath:[449,190,Math.PI/2],witchfire:[620,589,-Math.PI/2],refresh:[615,636,-Math.PI/2],northrow:[615,394,Math.PI],shorecabins:[95,373,-Math.PI/2],taneat:[...restaurantStepPlan(BUILDINGS.find(e=>e[0]==='restaurant')).local(0,3.55),frontProof.yaw],circle:[615,277,0],lake:[286,190,Math.PI/2],main:[615,321,Math.PI],court:[608,972,-Math.PI/2],campus:[609,831,Math.PI/2],well:[109,253,-Math.PI/2],woods:[648,648,-Math.PI/2],nook:[595,585,Math.PI/2],civic:[590,326,Math.PI/2],pasture:[385,938,0],white:[352,29,0],park:[...whiteUV(243,1007),Math.PI/2],adler:[...whiteUV(231,872),0],castle:[...whiteUV(824,448),Math.atan2(-30,87),.055],shore:[...whiteUV(55,820),Math.PI/2],roofA:[396,715,Math.atan2(-98,-116)],roofB:[494,964,0],beckery:[615,364.5,-Math.PI/2]};
const goldSpec=BUILDINGS.find(row=>row[0]==='gold'),gearSpec=BUILDINGS.find(row=>row[0]==='gear');
const goldFront=[goldSpec[2]+goldSpec[4]/2,goldSpec[3]+goldSpec[5]],civicFront=civicSouthDoor(),gearFront=gearPlan(gearSpec);
points.goldCanopy=[goldFront[0],goldFront[1]+55,0,.11];
points.goldCourt=[goldFront[0]+66,goldFront[1]+48,.90,-.06];
points.gear=[...gearFront.toe,gearFront.yaw,.07];
points.civic=[civicFront.u-15,civicFront.v-31,Math.PI-.36,.04];
points.wheelRail=[441,190,Math.PI/2,.03];
Object.assign(points,{photoCampus:[675,720,Math.atan2(181,-111),.12],photoGlazing:[335,800,Math.atan2(-159,-31),.13],photoWitch:[605,565,-Math.PI/2,.10],photoCivic:[610,400,Math.atan2(161,59),.05],photoGold:[715,175,Math.atan2(100,126.5),.08],photoTheater:[665,920,Math.atan2(-216.5,-36.5),.10],photoDev:[35,105,-Math.PI/2,.14]});
const photoAngle=(p,r,pitch=.04)=>[...p,Math.atan2(p[0]-r[0],p[1]-r[1]),pitch];
points.mainStreetPhoto=photoAngle([612,301],[612,518],.018);
points.fletcherBack=photoAngle([476,610],[521,610],.045);
points.gearMove=photoAngle([800,73],[900,69],.03);
points.devLakeApron=photoAngle([67,164],[107,98],.105);
points.devWestDormers=photoAngle([381,103],[251,103],.084);
points.devWestWalk=photoAngle([(DEV_WEST_WALK.u0+DEV_WEST_WALK.u1)/2+westWingWalkOffset(188),188],[284,109],-.105);
{
 const [,,u,v]=BUILDINGS.find(b=>b[0]==='civic');
 points.civicDeckEnd=[u+13,v-6,Math.PI/2,-.14];
}
points.fireCircle=photoAngle(FIRE_APPROACH,[WATERFRONT_FIRE.u-14,WATERFRONT_FIRE.v],-.125);
points.devChimney=photoAngle([181,-48],[181,34],.16);
points.jail=photoAngle([651,468],[698,473.5],.11);
points.beckerySouthRoof=photoAngle([649,308],[699,351],.19);
points.beckeryNorthRoof=photoAngle([641,424],[702,377],.17);
points.shopOrder=photoAngle([619,589],[656,700],.02);
points.theaterSpacing=photoAngle([641,920],[748,959],.04);
points.theaterFront=photoAngle([607,990.5],[754,990.5],.025);
points.theaterRear=photoAngle([802,1031],[744,1045],-.1);
points.civicPhotoCircle=photoAngle([536,264],[457,303],.07);
points.daisy=photoAngle([67,56],[DAISY.u,DAISY.v],.07);
points.swimDock=photoAngle([73,215],[-9,200],.16);
points.daisyLake=photoAngle([31,49],[-97,186],.02);
points.waterfrontOverview=photoAngle([137,208],[12,158],.045);
points.citPlaque=photoAngle([380,843],[405,845.8],.13);
points.playgroundParallel=photoAngle([605,414],[PLAYGROUND_PLOT.u+42,478],.04);
points.circlePlayground=photoAngle([625,271],[557,414],-.09);
points.mainStreetCurve=photoAngle([554,466],[603,722],-.06);
points.circleLamp=photoAngle([506,182.3],[550.6,182.3],-.075);
points.circleGarden=photoAngle([706,208],[616,190],.035);
points.circleClay=photoAngle([759,272],[615,190],-.24);
points.circleGold=photoAngle([596,247],[612,8],.045);
points.wheelPathFromDrive=photoAngle([566,WHEEL_TRAIL_V],[400,WHEEL_TRAIL_V],.04);
{
 const [, ,u,v,w,h]=poultry;
 points.tanPoultry=photoAngle([u+w+49,v+h*.67],[u+w/2,v+h/2],.015);
 const [, ,wu,wv,ww,wh]=BUILDINGS.find(row=>row[0]==='white-poultry');
 points.whitePoultry=photoAngle([wu-52,wv+wh*.74],[wu+ww/2,wv+wh/2],.02);
}
points.tanCastle=photoAngle([272,1104],[221,1233],.045);
points.westArrival=photoAngle([747,198],[937,219],.055);
if(apiary){
 const h=apiary.root.position;
 points.beekeeping=photoAngle(mapUV(h.x+2.35,h.z+4.65),mapUV(h.x-.82,h.z-.38),.035);
}
points.westernFront=photoAngle(WEST_WELCOME,WEST_NODES.shop,.02);
points.westernTrailhead=photoAngle(WEST_TRAILHEAD,[981,253],.02);
points.westernClearing=photoAngle([910,518],[910,480.5],.02);
points.municipalDownhill=photoAngle([494,257],[383,265],.10);
points.municipalJunction=photoAngle([523,255],[483,259],.21);
points.municipalRail=photoAngle([529,225],[461,229],.14);
points.goldSetback=photoAngle([WHEEL_SIDE_PATH_U,242.5],[WHEEL_SIDE_PATH_U,27],.01);
points.room46=photoAngle([goldFront[0]-goldSpec[4]*.40-10,goldFront[1]+39],[goldFront[0]-goldSpec[4]*.40,goldFront[1]],.015);
{
 const {centerU,topV,toeV}=civicSouthRamp();
 points.municipalBear=photoAngle([BEAR_WELCOME_SITE[0]+17,BEAR_WELCOME_SITE[1]-8],BEAR_WELCOME_SITE,-.10);
 points.municipalFront=photoAngle([centerU+22,toeV-44],[centerU-19,topV+10],-.04);
 points.municipalClean=photoAngle([BEAR_WELCOME_SITE[0]+20,BEAR_WELCOME_SITE[1]-10],[BEAR_WELCOME_SITE[0],BEAR_WELCOME_SITE[1]+2],-.13);
 points.municipalSidePhoto=photoAngle([557,287],[459,316],-.07);
 points.municipalRoofTrim=photoAngle([514,245],[465,270],.26);
 points.civicRamp=photoAngle([centerU,toeV-18],[centerU,topV+10],-.12);
}
points.municipalApron=photoAngle([622,377],[449,378],-.035);
points.officeTree=photoAngle([552,391],OFFICE_TREE_RING.ring,-.18);
points.tripOfficeGap=photoAngle([570,498],[571,342],.065);
points.civicPhotoLakeside=photoAngle([352,257],[448,304],.08);
points.goldGravelRing=photoAngle([702,110],[682,53],-.16);
points.goldGravelGear=photoAngle([842,116],[794,61],-.18);
points.witchSeating=photoAngle([607,610],[655,587],-.07);
const iceSpec=BUILDINGS.find(row=>row[0]==='refresh');
points.iceCube=photoAngle([iceSpec[2]-61,iceSpec[3]+iceSpec[5]/2+3],[iceSpec[2],iceSpec[3]+iceSpec[5]/2+3],.045);
points.iceCubeDoor=[iceSpec[2]-1.06/SCALE,iceSpec[3]+iceSpec[5]/2-.88/SCALE,-Math.PI/2,-.10];
points.photoBeckery=photoAngle([609,358],[703,365],.045);
points.waterfrontSwing=photoAngle([208,320],WATERFRONT_DETAIL_SITES.swing,-.11);
points.aframeCorner=photoAngle([615,813],[656,824],.11);
points.playground=photoAngle([428,472],[PLAYGROUND_PLOT.u+PLAYGROUND_PLOT.w/2,472],.035);
const centralSpec=BUILDINGS.find(row=>row[0]==='central');
points.photoTherapeutics=photoAngle([centralSpec[2]-65,centralSpec[3]+centralSpec[5]/2],[centralSpec[2],centralSpec[3]+centralSpec[5]/2],.045);
points.northApartment=photoAngle([614,1031],[551,1135],.02);
points.devGardenPath=photoAngle([131,214],[227,215],-.19);
points.devNorthEntry=photoAngle([113,207],[129,180],-.02);
points.waterfrontClearing=photoAngle([223,326],[145,247],-.075);
points.devNorthPhoto=photoAngle([252,283],[153,178],.095);
points.devWestClearing=photoAngle([459,243],[244,109],-.105);
points.devWestApproach=photoAngle([295,200],[221,117],.09);
points.devSouthGable=photoAngle([174,-16],[175,34],.12);
points.devSouthwestPhoto=photoAngle([319,13],[250,51],.04);
points.birchStreet=photoAngle([648,889],[597,726],.025);
Object.assign(points,{
 photoAdler:photoAngle(whiteUV(248,680),whiteUV(167,528),.04),
 photoMarket:photoAngle(whiteUV(807,724),whiteUV(710,565),.04),
 photoNP4South:photoAngle(whiteUV(953,662),whiteUV(730,797),.01),
 lodgeApproach:photoAngle(whiteUV(224,1009),whiteUV(231,804),.13),
 goldLodge:photoAngle([354,55],whiteUV(210,765),.025),
 photoNP5:photoAngle(whiteUV(482,937),whiteUV(423,999),.01),
 photoShared:photoAngle([605,740],[707,823],.06),
});
for(const d of storeDoors()){
 const [u,v]=mapUV(...d.point(0,d.id==='campus'?2.35:2.15));
 points[d.id+'Door']=[u,v,d.yaw];
 if(d.id==='civic'){const {top,toe,edge,outer}=civicNorthLayout();points.civicNorth=photoAngle([toe+25,(edge+outer)/2],[top-45,(edge+outer)/2-3],.015);}
 if(d.id==='campus'){
  const campus=BUILDINGS.find(e=>e[0]==='campus'),east=decksFor(campus)[0];
  points.campusSteps=[...porchPlan(campus,PORCH.toe+.35,PORCH.stepCenter),Math.PI];
  points.campusLakeEntry=[...mapUV(...d.rear.point(0,1.18)),d.rear.yaw];
  points.campusLakeSteps=[...deckStairPoint(east,0,DECK_STEP*east.steps+1.01),0,-.36];
  const aim=deckPoint(east,.35,.45),oblique=deckPoint(east,-4.65,7.6);
  points.campusLakeDeck=[...oblique,Math.atan2(oblique[0]-aim[0],oblique[1]-aim[1]),.25];
  const seam=deckPoint(east,4.81,6.4);
  points.campusLakeSeam=[...seam,Math.atan2(seam[0]-aim[0],seam[1]-aim[1]),.22];
 }
 const [a,b]=mapUV(...d.point(0,Math.min(1.12,d.reach-.04)));
 points[d.id+'Entry']=[a,b,d.yaw];
}
for(const [id,name] of [['shore-1','lakeLot1'],['shore-2','lakeLot2'],['shore-3','lakeLot3'],['shore-4','lakeLot4']]){
 const parcel=HOMES.find(h=>h[0]===id),{plan:[u,v,w,d]}=outlinedHouse(parcel,SCALE),center=[u+w/2,v+d/2];
 points[name]=photoAngle([99,center[1]-27],center,.055);
 if(id==='shore-4'){points.lakeLot4=photoAngle([72,center[1]+42],center,.055);points.lakeLot4Inland=photoAngle([257,center[1]-33],center,.02);}
 if(id==='shore-1')points.lakeLot1Inland=photoAngle([244,center[1]-22],center,.025);
 if(id==='shore-2')points.lakeLot2Inland=photoAngle([256,center[1]-22],center,.02);
}
const {u:motherRoofU,v:motherRoofV,yaw:motherRoofYaw,eye:motherRoofEye}=MOTHER_ROOF_SIGHTLINE;
points.motherRoof=[motherRoofU,motherRoofV,motherRoofYaw,-.02];
points.shoreSeams=[95,386,Math.PI,-.17];
// Keep both viewpoints off the seating and its collision volumes.
points.podium=photoAngle([201,-15],[PODIUM.u+5,PODIUM.v+9],-.095);
points.podiumChipmunk=photoAngle([121,-95],[PODIUM.u,PODIUM.v],-.14);
points.climbTower=photoAngle(whiteUV(547,690),whiteUV(787,742),.18);
points.coltVillage=photoAngle(whiteUV(733,971),whiteUV(733,853),.02);
points.southApartmentGrade=photoAngle(whiteUV(605,965),whiteUV(665,1066),.025);
points.trailRiders=photoAngle([382,-72],[WATERFRONT_FIRE.u,WATERFRONT_FIRE.v],.025);
points.ruthCart=photoAngle([645,484],[610,488],-.07);
const settings=new URLSearchParams(location.search),mapReview=settings.get('map-review')==='1',weatherPlaytest=!!$('camp-dev-tools')||isWeatherPlaytest(settings),requested=settings.get('view'),start=points[requested]??points.circle;
const welcome=$('realm-welcome'),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const mobileEntry=wantsMobileWelcome(settings,standalone||matchMedia('(any-pointer: coarse), (max-width: 1050px)').matches);
let playing=settings.get('play')==='1'||(!requested&&settings.get('mode')!=='walkthrough');
let [x,z]=world(start[0],start[1]),yaw=start[2],pitch=start[3]??(requested==='mother'?.15:-.07),prev=0,look=null;
const devWalkSpec=BUILDINGS.find(e=>e[0]==='dev');
const frontPorch=BUILDINGS.find(e=>e[0]==='campus'),restaurantWalkSpec=BUILDINGS.find(e=>e[0]==='restaurant');
let townsfolk=null;
let outfitStorage=null;
try{outfitStorage=window.localStorage;}catch{}
const worldMode=openRealmMode(mapReview?null:outfitStorage),realmVitals=makeRealmVitals();
const pickerAudioTest=settings.get('picker-audio')==='1';
const pickerRevealTest=settings.get('picker-test')==='1';
const playtestScore={...REALM_SCORE,picker:[]};
const backgroundMusic=mountRealmMusic({storage:outfitStorage,score:playtestScore});
const effects=makeGameplayAudio({storage:outfitStorage});
const coopCenters=[poultry,BUILDINGS.find(row=>row[0]==='white-poultry')].filter(Boolean).map(([, ,u,v,w,h])=>world(u+w/2,v+h/2));
const floorAt=(a,b)=>heightAt(a,b)+Math.max(mainStreetShoulderLift(...mapUV(a,b)),civicSouthSurface(a,b),civicNorthSurface(a,b),
 porchSurface(a,b,frontPorch),devNorthWalkLift(a,b,devWalkSpec),devWestSlabLift(...mapUV(a,b)),restaurantStepSurface(a,b,restaurantWalkSpec),deckSurface(a,b,walkDecks),daisySurface(a,b,world,heightAt));
nightLamps.setFloor(floorAt);
const settingsPanel=$('realm-settings');
const weatherSoundKey='rw-weather-sound-v1',encounterKey='rw-forest-encounter-v1';
const prefOn=key=>{try{return outfitStorage?.getItem(key)!=='off';}catch{return true;}};
const setPref=(key,value)=>{try{outfitStorage?.setItem(key,value?'on':'off');}catch{}};
let weatherSound=prefOn(weatherSoundKey),forestEncounter=prefOn(encounterKey);
const rainWorld=mountWeatherWorld(T,{stage,world,mapUV,shorelineEdge,floor:floorAt,soft,isGround:(x,z)=>{
 const [u,v]=mapUV(x,z);
 return u>shorelineEdge(v)+1.5&&!western.isSheltered(x,z)&&exteriorClear(x,z);
}});
const weather=mountWeather({layer:$('realm-weather'),storage:outfitStorage,forceStorm:settings.get('weather')==='storm',sound:weatherSound});
const testRain=$('test-rain');
function updateTestRain(){
 if(!weatherPlaytest)return;
 const on=weather.storming;
 testRain.hidden=!playing;
 testRain.disabled=!weather.enabled;
 testRain.title=weather.enabled?'':'Turn Storms on in Things I Don’t Like.';
 if(testRain.getAttribute('aria-pressed')!==String(on)){
  testRain.setAttribute('aria-pressed',String(on));
  testRain.textContent=on?'Stop rain':'Test rain';
 }
}
testRain.onclick=()=>{if(weatherPlaytest&&playing){weather.toggleTest();updateTestRain();}};
const western=mountWestern(T,{stage,storage:outfitStorage,floor:(a,b)=>floorAt(a,b),canDrop:(a,b)=>exteriorClear(a,b),canBuild:(a,b)=>walkable(a,b,blockers),ui:{
 build:$('build-place'),place:$('build-place-confirm'),buildTip:$('build-place-tip'),cancelBuild:$('build-place-cancel'),
 button:$('west-action'),drop:$('west-drop'),label:$('west-action-label'),status:$('west-pack'),message:$('west-note'),haze:$('west-haze'),
 shop:$('west-shop'),ax:$('west-axe'),bag:$('west-tent-buy'),close:$('west-close'),shopCoins:$('west-coins')
}});
western.setEncounterEnabled(forestEncounter&&worldMode.mode==='realm');
const showSwitch=(id,on)=>{
 const button=$(id);button.setAttribute('aria-checked',String(on));button.querySelector('small').textContent=on?'On':'Off';
};
function showPlaySettings(){
 showSwitch('weather-setting',weather.enabled);
 showSwitch('encounter-setting',forestEncounter);
 showSwitch('weather-sound-setting',weatherSound);
}
$('weather-setting').onclick=()=>{weather.setEnabled(!weather.enabled);weather.unlock();showPlaySettings();};
$('encounter-setting').onclick=()=>{forestEncounter=!forestEncounter;setPref(encounterKey,forestEncounter);western.setEncounterEnabled(forestEncounter&&worldMode.mode==='realm');showPlaySettings();};
$('weather-sound-setting').onclick=()=>{weatherSound=!weatherSound;setPref(weatherSoundKey,weatherSound);weather.setSound(weatherSound);weather.unlock();showPlaySettings();};
$('realm-settings-open').onclick=()=>{
 weather.pause();closeCampMenu();keys.clear();look=null;touchControls.reset();player?.stop();
 showPlaySettings();if(!settingsPanel.open)settingsPanel.showModal();
};
$('realm-settings-done').onclick=()=>settingsPanel.close();
settingsPanel.addEventListener('close',()=>{devMenu.focus({preventScroll:true});});
document.addEventListener('pointerdown',()=>weather.unlock(),{capture:true,passive:true});
document.addEventListener('keydown',()=>weather.unlock(),{capture:true});
addEventListener('pagehide',()=>{weather.pause();backgroundMusic.pause();effects.stop();});
const unlockMusic=()=>{backgroundMusic.unlock();effects.unlock();};
document.addEventListener('click',unlockMusic,{capture:true,passive:true});
document.addEventListener('pointerdown',unlockMusic,{capture:true,passive:true});
document.addEventListener('keydown',unlockMusic,{capture:true});
document.addEventListener('visibilitychange',()=>{prev=0;if(document.hidden){weather.pause();backgroundMusic.pause();effects.stop();}});
const rooms=makeStoreRoomScenes(T);rooms[western.door.id]=western.room;
const exteriorClear=(a,b)=>walkable(a,b,blockers)&&western.clear(a,b);
const exteriorStep=(a,b,x,z)=>exteriorClear(a,b)&&deckStepClear(a,b,x,z,walkDecks)&&porchStepClear(a,b,x,z,frontPorch);
[x,z]=clearWalkSpawn(x,z,world(points.circle[0],points.circle[1]),exteriorClear,exteriorStep);
const activeDoors=[...storeDoors(),western.door];
for(const d of activeDoors)if(isRealmOnlyBuilding(d.id)){
 d.enabled=()=>modeBuildings.enabled(d.id);
 if(d.rear)d.rear.enabled=d.enabled;
}
const storeGate=makeStoreWalk({rooms,doors:activeDoors,exteriorClear,exteriorStep:(a,b,fromX,fromZ)=>
 exteriorStep(a,b,fromX,fromZ)&&(!playing||(player?.jumpHeight??0)>.32||western.clearLogs(a,b,fromX,fromZ))&&(!playing||!townsfolk||clearsCamperStep(a,b,fromX,fromZ,townsfolk.actors))});
const wardrobe=openCampusWardrobe(outfitStorage);
const hungerHud=$('hud-hunger'),twillHud=$('hud-twill'),energyHud=$('player-energy'),healthHud=$('realm-health');
const refreshCampHud=()=>{
 twillHud.textContent=String(wardrobe.view().balance);
 const needs=wardrobe.needs();hungerHud.textContent=Math.round(needs.hunger)+'%';
 energyHud.value=Math.min(100,Math.round(68+needs.energy));
};
const browse=mountCrcShopBrowse(root.closest('main'),{wardrobe,effects,packButton:$('menu-pack'),openGuide:()=>toggleGuide(),onPurchase:refreshCampHud,wear:()=>{applyWornOutfit();refreshCampHud();}});
refreshCampHud();
const doorGlow=mountDoorGlow(T,{stage,doors:activeDoors,floorAt,usable:storeGate.usableExterior});
const flatFloor=()=>0;
let player=null;
const pickerMusicInput=pickerAudioTest?document.createElement('details'):null;
let pickerObjectURL=null;
if(pickerMusicInput){
 pickerMusicInput.className='picker-audio-test';
 const title=document.createElement('summary');title.textContent='Test your own audio';pickerMusicInput.append(title);
 const musicLabel=document.createElement('label');musicLabel.textContent='Picker music ';
 const privacy=document.createElement('p');privacy.textContent='Choose MP3 or WAV files from this device. Nothing is uploaded or saved.';
 pickerMusicInput.append(privacy,musicLabel);
 const file=document.createElement('input');file.type='file';file.accept='audio/*,.mp3,.wav';
 const note=document.createElement('small');note.setAttribute('role','status');note.textContent='Plays from this device. Nothing uploads.';
 file.addEventListener('change',()=>{
  if(!camperLab.picking||!file.files?.[0])return;
  const input=file.files[0];
  if(!input.type.startsWith('audio/')&&!/\.(mp3|wav)$/i.test(input.name)){note.textContent='Choose an MP3 or WAV.';return;}
  backgroundMusic.pause();
  if(pickerObjectURL)URL.revokeObjectURL(pickerObjectURL);
  pickerObjectURL=URL.createObjectURL(input);
  playtestScore.picker=[{title:input.name,src:pickerObjectURL}];
  note.textContent=backgroundMusic.enabled?'Loaded: '+input.name:'Loaded. Turn Music on in Playtest settings if you don’t hear it.';
  backgroundMusic.update('picker');backgroundMusic.unlock();
 });
 musicLabel.append(file,note);
 const stormInputs=[];
 for(const [kind,text] of [['rain','Storm rain loop'],['thunder','Thunder after the flash']]){
  const line=document.createElement('label');line.textContent=text+' ';
  const input=document.createElement('input');input.type='file';input.accept='audio/*,.mp3,.wav';
  const status=document.createElement('small');status.setAttribute('role','status');
  input.addEventListener('change',async()=>{
   const chosen=input.files?.[0];if(!chosen||!camperLab.picking)return;
   status.textContent='Loading…';
   const ok=await camperLab.setLocalStormSound(kind,chosen);
   if(input.files?.[0]!==chosen)return;
   status.textContent=ok?'Ready: '+chosen.name:'Could not load. Try an MP3 or WAV under 64 MB.';
  });
  line.append(input,status);pickerMusicInput.append(line);stormInputs.push([input,status]);
 }
 const replay=document.createElement('button');replay.type='button';replay.textContent='Replay storm';
 replay.onclick=()=>camperLab.replayStorm();
 const clear=document.createElement('button');clear.type='button';clear.textContent='Clear test audio';
 clear.onclick=()=>{clearTestAudio();if(camperLab.picking)camperLab.replayStorm();};
 pickerMusicInput.append(replay,clear);
 function clearTestAudio(){
  if(pickerObjectURL){backgroundMusic.pause();URL.revokeObjectURL(pickerObjectURL);pickerObjectURL=null;playtestScore.picker=[];}
  file.value='';note.textContent='';
  camperLab.clearLocalStormSounds();
  for(const [input,status] of stormInputs){input.value='';status.textContent='';}
 }
 addEventListener('pagehide',clearTestAudio);
}
const camperLab=mountCamperLab(root.closest('main'),true,{
 getOutfit:()=>worldMode.outfit,onOutfit:requestModeOutfit,pickerMusicInput,soundEnabled:()=>effects.enabled,onChoose:()=>{if(backgroundMusic.scene==='picker')backgroundMusic.update(false);},
 apply:(profile,cut)=>{if(!playing||!player){playing=true;if(!player)player=createCrcPlayer(stage,{soft,effects});resetPlayer();showPlayerMode();}player.hero.setCamper(profile,cut);applyWornOutfit();},
 stop:()=>{weather.pause();backgroundMusic.update(false);effects.stop();keys.clear();look=null;touchControls.reset();player?.stop();}
});
function applyWornOutfit(){
 player?.hero.applyShopFit(realmFit(worldMode.outfit,wardrobe.outfit(),player.hero.root.userData.camperPreset));
}
let modeBusy=false,modeTimer=0,releaseTimer=0;
const modeCurtain=$('realm-mode-transition'),modeMist=$('realm-mode-mist');
const gearMenu=mountRealmModeMenu({dialog:$('realm-gear'),button:$('outfit-mode'),outfitLabel:$('outfit-mode-label'),onWear:requestModeOutfit});
function applyRealmMode(){
 const mode=worldMode.mode,realm=mode==='realm';
 document.body.dataset.realmMode=mode;
 stage.userData.realmMode=mode;
 modeBuildings.setMode(mode);
 for(const el of modeMapSites)el.style.display=realm?'':'none';
 for(const el of modeCampMapSites)el.style.display=realm?'none':'';
 const evacuated=storeGate.exitDisabled();
 if(evacuated)placeAtDoor(evacuated);
 else if(!storeGate.active&&!exteriorClear(x,z)){
  const [a,b]=clearWalkSpawn(x,z,world(...points.circle.slice(0,2)),exteriorClear,exteriorStep);
  if(a!==x||b!==z){x=a;z=b;resetPlayer();}
 }
 gearMenu.reflect(worldMode.outfit);
 browse.setMode(mode);
 townsfolk?.setMode(mode);
 western.setEncounterEnabled(realm&&forestEncounter);
 nookHatch?.setOpen(realm);nookHatchArt?.setCampPanels(!realm);rooms.civic?.setMode?.(mode);
 $('realm-health-status').hidden=!realm;
 healthHud.value=realmVitals.health;
 if(!realm)modeMist.style.opacity='0';
 for(const {camp,realm:sign} of modePlaques){if(camp)camp.visible=!realm;if(sign)sign.visible=realm;}
 for(const {id,name,el,w} of modeMapLabels){
  const value=placeName(id,name,mode);
  el.textContent=value;el.setAttribute('textLength',Math.min(w-7,value.length*7.5));
 }
 applyWornOutfit();
}
function requestModeOutfit(next){
 if(modeBusy||next===worldMode.outfit)return;
 if(western.carrying){notifyGuide('Set the log down before changing outfits.');return;}
 if(!playing){
  playing=true;
  if(!player)player=createCrcPlayer(stage,{soft,effects});
  resetPlayer();showPlayerMode();
 }
 keys.clear();look=null;touchControls.reset();player?.stop();western.cancelBuild();
 const before=worldMode.mode,after=next==='street'?'camp':'realm';
 if(before===after||reduceFireMotion.matches){
  if(worldMode.wear(next))applyRealmMode();
  return;
 }
 modeBusy=true;
 modeCurtain.textContent=after==='realm'?'Realm Mode':'Camp Mode';
 modeCurtain.hidden=false;modeCurtain.classList.add('is-changing');
 clearTimeout(modeTimer);clearTimeout(releaseTimer);
 modeTimer=setTimeout(()=>{if(worldMode.wear(next))applyRealmMode();},263);
 releaseTimer=setTimeout(()=>{modeCurtain.hidden=true;modeCurtain.classList.remove('is-changing');modeBusy=false;},810);
}
function resetPlayer(){
 if(!player)return;
 const current=storeGate.active,scene=current?rooms[current.id].scene:stage;
 player.reset(yaw,pitch,scene);
 applyWornOutfit();
}
function showPlayerMode(){
 document.body.dataset.view=playing?'camp':'inspect';
 $('camera-mode').textContent=playing?'Scenic camera':'Walk as camper';
 $('camera-mode').setAttribute('aria-pressed',String(!playing));
 $('world').setAttribute('aria-label',playing?'Third-person camp view':'First-person camp view');
 $('touch-run').hidden=!playing;updateTestRain();
}
$('camera-mode').onclick=()=>{
 playing=!playing;if(!playing)weather.pause();keys.clear();look=null;touchControls.reset();
 if(!player&&playing)player=createCrcPlayer(stage,{soft,effects});
 if(player){player.focus().visible=playing;if(player.shadow)player.shadow.visible=playing;}
 resetPlayer();showPlayerMode();
};

showPlayerMode();
const storeButton=$('store-door'),doorLabel=$('store-door-label'),nookButton=$('nook-service');
const nookEnabled=()=>!storeGate.active&&$('overview').hidden;
function useNookHatch(hit=true){
 const state=nookHatch.use(x,z,{enabled:nookEnabled(),hit});
 if(state===null)return false;
 nookButton.textContent=nookHatch.label();nookButton.setAttribute('aria-expanded',String(state));
 $('nook-status').textContent=state?'Dragon’s Nook service window opened.':'Dragon’s Nook service window closed.';
 return true;
}
nookButton.onclick=()=>useNookHatch();
function interiorJumpAllowed(id,px,pz){
 if(id==='witch')return true;
 if(id!=='campus')return false;
 const floor=rooms.campus.floor(px,pz);
 const underLoft=px>-3.7&&px<-.40&&pz>-6.9&&pz<-2.48&&floor<2.3;
 return !underLoft&&Math.abs(px)<3.1&&(floor<.025||floor>2.40);
}
function jumpHere(){return !storeGate.active||interiorJumpAllowed(storeGate.active.id,x,z);}
function useWest(){
 if(guide.active||!playing||browse.open||camperLab.open||western.open||!$('overview').hidden)return false;
 if(western.placing)return western.confirmBuild(x,z,yaw,storeGate.active?.id??null);
 const held=western.carrying,handled=western.interact(x,z,storeGate.active?.id??null,player?.focus().rotation.y);
 if(handled&&!held&&western.carrying){
  const cue=logLiftCue(player?.hero.root.userData.camperPreset);
  if(cue)effects.play(cue);
 }
 return handled;
}
$('west-action').onclick=useWest;$('build-place-confirm').onclick=useWest;
function dropWestLog(){
 if(guide.active||!playing||browse.open||camperLab.open||western.open||!$('overview').hidden)return false;
 return western.drop(x,z,storeGate.active?.id??null,player?.focus().rotation.y);
}
$('west-drop').onclick=dropWestLog;
$('west-shop').addEventListener('close',()=>{keys.clear();look=null;touchControls.reset();player?.stop();});
function placeAtDoor(next){
 if(!next?.zone)return false;
 ({x,z,yaw}=next);pitch=-.08;resetPlayer();
 keys.clear();look=null;touchControls.reset();
 return true;
}
function updateDoorPrompt(){
 const rawPrompt=$('overview').hidden?storeGate.prompt(x,z):null,near=rawPrompt?storeGate.near(x,z):null;
 const prompt=near?.id==='civic'&&rawPrompt.includes(near.name)?rawPrompt.replace(near.name,placeName(near.id,near.name,worldMode.mode)):rawPrompt;
 storeButton.hidden=!prompt||!!western.placing;
 if(prompt&&doorLabel.textContent!==prompt)doorLabel.textContent=prompt;
}
function useStoreDoor(){
 if(western.placing||!$('overview').hidden||!placeAtDoor(storeGate.use(x,z)))return false;
 updateDoorPrompt();return true;
}
storeButton.onclick=useStoreDoor;
const keys=new Set(), clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
function resize(){const w=root.clientWidth,h=root.clientHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.fov=playing&&w/h<.80?70:67;cam.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
const guide=guideMotion(),guideUI=$('build-guide-ui'),guideEntry=$('open-build-guide');
const guideSheets=[$('guide-left'),$('guide-right')],guideTabs=[$('guide-back'),$('guide-next')];
const guideDrawings=['M10 75V40L72 9L133 40V75ZM6 43L72 6L139 43M13 50H58M83 50H129M13 60H58M83 60H129M58 75V48H83V75M29 49H46V62H29Z','M10 75L55 13L111 24L135 75ZM55 13L90 75M29 75L54 40L77 75M55 13L16 82M111 24L139 81'];
guideDrawings.push('M16 73V39L49 16L77 39V73ZM77 73V38L106 15L137 38V73ZM16 51H74M80 51H135M16 62H74M80 62H135','M50 73L104 24M88 20L120 11L131 26L106 43L88 20M91 28L119 36M97 20L111 40','M52 67V37L68 26H89L104 37V67ZM55 68L48 78H108L100 68M67 26V16Q78 5 90 16V26M65 41V59M89 41V59');
let heldBook=null,guideNoticeUntil=0,displayGuidePage=-1,guideFocusPending=false,guideTime=0;
const guideEye=new T.Vector3(),guideTarget=new T.Vector3(),guideAim=new T.Quaternion();
const guideLook=new T.Matrix4(),guideUp=new T.Vector3(0,1,0);
function showGuidePage(index){
 if(displayGuidePage===index)return;
 displayGuidePage=index;
 const plan=BUILD_PLANS[index];
 $('guide-category').textContent=plan.kicker;
 $('guide-title').textContent=plan.name;$('guide-cost').textContent=plan.needs;
 $('guide-drawing').setAttribute('d',guideDrawings[index]);
 $('guide-steps').replaceChildren(...plan.steps.map(txt=>{const row=document.createElement('li');row.textContent=txt;return row;}));
 guideTabs[0].hidden=index===0;guideTabs[1].hidden=index===BUILD_PLANS.length-1;
 guideTabs[0].textContent=index>0?'‹ '+BUILD_PLANS[index-1].name:'';
 guideTabs[1].textContent=index<BUILD_PLANS.length-1?BUILD_PLANS[index+1].name+' ›':'';
 const play=$('guide-build');play.hidden=!plan.action;play.textContent=plan.action??'';
 $('guide-note-title').textContent=plan.kind==='craft'?'Make a tool':plan.kind?'Build it':plan.name==='Trail notes'?'On the trail':'Pitch your tent';
 $('guide-note').textContent=plan.note;$('guide-note').hidden=!plan.note;
 $('guide-announcement').textContent=plan.name+' · '+(index+1)+' of '+BUILD_PLANS.length;
}
function turnGuide(i){
 if(!guide.turn(i))return;
 western.soundGuide('paper',reduceFireMotion.matches?0:.03);
}
guideTabs.forEach((tab,i)=>tab.onclick=()=>turnGuide(guide.page+(i===0?-1:1)));
$('guide-build').onclick=()=>{
 const {kind}=BUILD_PLANS[guide.page];
 if(!guide.open||!kind)return;
 if(storeGate.active){notifyGuide('Step outside to use this plan.');return;}
 if(kind==='craft'){notifyGuide(western.craftAxe());return;}
 if(western.startBuild(kind)){
  closeGuide(false);
 }else{
  notifyGuide(kind==='addition'?'Finish your cabin first, or keep working on your staked-out room.':'You already have a cabin site. Bring logs there.');
 }
};
let pageGrip=null;
guideSheets.forEach(sheet=>{
 sheet.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.target.closest('button'))return;pageGrip={id:e.pointerId,x:e.clientX,y:e.clientY};sheet.setPointerCapture(e.pointerId);});
 sheet.addEventListener('pointercancel',e=>{if(pageGrip?.id===e.pointerId)pageGrip=null;});
 sheet.addEventListener('pointerup',e=>{
  if(pageGrip?.id!==e.pointerId)return;
  const dx=e.clientX-pageGrip.x,dy=e.clientY-pageGrip.y;pageGrip=null;
  if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy)*1.25)turnGuide(guide.page+(dx<0?1:-1));
 });
});
function notifyGuide(text){
 $('guide-notice').textContent=text;$('guide-notice').hidden=false;guideNoticeUntil=performance.now()+3500;
}
function closeGuide(returnFocus=true){
 if(!guide.open)return;
 western.soundGuide('book-close',reduceFireMotion.matches?0:.09);
 guide.close();guideFocusPending=returnFocus;
}
function toggleGuide(){
 if(guide.open){closeGuide();return true;}
 if(!playing||!player||browse.open||camperLab.open||western.open||!$('overview').hidden)return false;
 western.cancelBuild();
 if(western.seated){closeCampMenu();notifyGuide('Stand up to open the Field Guide.');return true;}
 if(western.carrying){closeCampMenu();notifyGuide('Set your log down first so you have both hands free.');return true;}
 keys.clear();look=null;touchControls.reset();player.stop();closeCampMenu();guideFocusPending=false;
 $('guide-notice').hidden=true;
 heldBook??=makeBuildBook(T);if(heldBook.root.parent!==player.focus())player.focus().add(heldBook.root);
 guideTime=performance.now()-16;guide.toggle();western.soundGuide('book-open',reduceFireMotion.matches?0:.02);showGuidePage(guide.page);
 document.body.dataset.buildGuide='open';guideUI.hidden=false;$('guide-close').focus({preventScroll:true});
 return true;
}
guideEntry.onclick=toggleGuide;
$('guide-close').onclick=$('guide-paper-close').onclick=()=>closeGuide();

function drawGuide(g){
 if(!heldBook||!player)return;
 const hero=player.hero;
 hero.guideHead(!(g.lift>.47));
 if(!g.active){heldBook.root.visible=false;return;}
 hero.poseWestern('guide',g.lift);
 heldBook.pose(g,hero.guideGrip());showGuidePage(g.page);
}
function guideCamera(g){
 if(!heldBook?.root.visible||!player)return;
 const avatar=player.focus(),book=heldBook.root.position;
 const tan=Math.tan(cam.fov*Math.PI/360),facing=-heldBook.root.rotation.x;
 const targetWidth=cam.aspect<.95?.89:cam.aspect<1.35?.71:.60;
 const distance=Math.max(.49,.498*heldBook.root.scale.x/(2*tan*cam.aspect*targetWidth));
 guideEye.set(0,book.y+Math.sin(facing)*distance,book.z-Math.cos(facing)*distance);
 guideTarget.set(0,book.y,book.z);
 avatar.localToWorld(guideEye);avatar.localToWorld(guideTarget);
 guideLook.lookAt(guideEye,guideTarget,guideUp);guideAim.setFromRotationMatrix(guideLook);
 cam.position.lerp(guideEye,g.lift);cam.position.y+=Math.sin(Math.PI*g.lift)*.26;
 cam.quaternion.slerp(guideAim,g.lift);cam.updateMatrixWorld();
 player.focus().visible=true;
}
function placeGuideSheets(g){
 if(!g.active||!heldBook||g.spread<.94||g.turn){
  guideUI.removeAttribute('data-paper');return;
 }
 const frames=guideSheets.map((_,i)=>heldBook.projectPage(i,cam,root.clientWidth,root.clientHeight));
 if(frames.some(f=>!f)){guideUI.removeAttribute('data-paper');return;}
 frames.forEach((frame,i)=>guideSheets[i].style.transform='matrix3d('+frame.join(',')+')');
 guideUI.setAttribute('data-paper','');
 if(document.activeElement===$('guide-close'))$('guide-paper-close').focus({preventScroll:true});
}

const drive=new Set(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','q','e','shift',' ']);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(modeBusy||gearMenu.open||settingsPanel.open||welcome.open||browse.open||camperLab.open||western.open||hudMenuOpen())return;
 if(!e.repeat&&k==='escape'&&guide.open){closeGuide();e.preventDefault();return;}
 if(!e.repeat&&k==='b'&&toggleGuide()){e.preventDefault();return;}
 if(guide.active){
  if(!e.repeat&&(k==='arrowleft'||k==='arrowright')){turnGuide(guide.page+(k==='arrowright'?1:-1));e.preventDefault();}
  return;
 }
 if(!e.repeat&&k==='escape'&&western.cancelBuild()){e.preventDefault();return;}
 if(k==='g'&&!e.repeat&&dropWestLog()){e.preventDefault();return;}
 if(k==='f'&&!e.repeat&&useCampAction()){e.preventDefault();return;}
 if(k==='e'&&((!e.repeat&&useCampAction(false))||(e.repeat&&!keys.has('e')))){e.preventDefault();return;}if(k==='escape'&&!$('overview').hidden){toggleMap(false);return;}if(!drive.has(k)||!$('overview').hidden||((k===' '||k==='shift')&&!playing))return;
 if(k===' '){if(e.target instanceof HTMLElement&&e.target.closest('button,input,select,textarea,a'))return;if(!e.repeat&&canWalk()&&jumpHere())player?.jump();e.preventDefault();return;}
 e.preventDefault();if(e.shiftKey&&playing)keys.add('shift');keys.add(k);});
addEventListener('keyup',e=>{keys.delete(e.key.toLowerCase());if(!e.shiftKey)keys.delete('shift');});
addEventListener('blur',()=>{keys.clear();look=null;touchControls.reset();player?.stop();});
const cn=renderer.domElement;
const canWalk=()=>!modeBusy&&!gearMenu.open&&!settingsPanel.open&&!welcome.open&&!guide.active&&!browse.open&&!camperLab.open&&!western.open&&$('overview').hidden&&!hudMenuOpen();
const compactTouch=matchMedia('(pointer:coarse), (hover:none), (max-width:680px)');
const menu=$('camp-menu'),tools=$('camp-tools'),devMenu=$('camp-dev-menu'),devTools=$('camp-dev-tools');
const musicToggle=$('music-toggle'),fxToggle=$('effects-toggle'),sitToggle=$('test-sit');
function reflectEffects(){
 fxToggle?.setAttribute('aria-pressed',String(effects.enabled));
 if(fxToggle)fxToggle.textContent='Sound effects: '+(effects.enabled?'On':'Off');
}
reflectEffects();
if(fxToggle)fxToggle.onclick=()=>{effects.setEnabled(!effects.enabled);reflectEffects();};
function updateMusicMenu(){
 musicToggle.setAttribute('aria-pressed',String(backgroundMusic.enabled));
 musicToggle.textContent='Music: '+(backgroundMusic.enabled?'On':'Off');
}
updateMusicMenu();
musicToggle.onclick=()=>{
 backgroundMusic.setEnabled(!backgroundMusic.enabled);backgroundMusic.unlock();updateMusicMenu();
};
sitToggle.onclick=()=>{
 if(!playing||!player?.testRest())notifyGuide('Try sitting on clear, level ground.');
 closeCampMenu();devMenu.focus({preventScroll:true});
};
function refreshSeatTest(){
 if(devTools.hidden)return;
 const staying=!!player?.resting;
 if(sitToggle.getAttribute('aria-pressed')!==String(staying)){
  sitToggle.setAttribute('aria-pressed',String(staying));
  sitToggle.textContent=staying?'Test stand':'Test sit';
 }
 sitToggle.disabled=!playing;
}
const hudMenuOpen=()=>menu.getAttribute('aria-expanded')==='true'||devMenu.getAttribute('aria-expanded')==='true';
function setHudMenu(button,panel,open){button.setAttribute('aria-expanded',String(open));panel.hidden=!open;}
const closeCampMenu=()=>{setHudMenu(menu,tools,false);setHudMenu(devMenu,devTools,false);};
function clickHudMenu(button,panel){
 const open=button.getAttribute('aria-expanded')!=='true';closeCampMenu();
 if(open){keys.clear();look=null;touchControls.reset();player?.stop();weather.pause();setHudMenu(button,panel,true);}
}
menu.onclick=()=>clickHudMenu(menu,tools);
devMenu.onclick=()=>clickHudMenu(devMenu,devTools);
compactTouch.addEventListener('change',closeCampMenu);
document.addEventListener('pointerdown',e=>{
 if(hudMenuOpen()&&![menu,tools,devMenu,devTools].some(o=>o.contains(e.target)))closeCampMenu();
},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&hudMenuOpen()){
  const trigger=devTools.hidden?menu:devMenu;
  e.preventDefault();e.stopPropagation();closeCampMenu();trigger.focus({preventScroll:true});
 }
});
tools.addEventListener('click',e=>{
 const button=e.target.closest('button');if(!button)return;
 closeCampMenu();if(!['map','outfit-mode'].includes(button.id))menu.focus({preventScroll:true});
});
devTools.addEventListener('click',e=>{
 const button=e.target.closest('button');if(!button)return;
 closeCampMenu();
 if(![...document.querySelectorAll('dialog')].some(d=>d.open))devMenu.focus({preventScroll:true});
});
const touchAction=$('touch-action'),touchMore=$('touch-more'),touchFan=$('touch-fan'),touchRun=$('touch-run');
const touchHardware=matchMedia('(any-pointer:coarse), (hover:none)'),narrowTouch=matchMedia('(max-width:680px), (max-height:450px)');
function showTouchLayout(){
 const layout=touchHardware.matches||settings.get('touch-controls')==='1'?(narrowTouch.matches?'phone':'tablet'):'off';
 document.body.dataset.touchLayout=layout;
 // Running is a first-class action on iPad; keep the compact phone deck
 // to the three controls already agreed on.
 if(layout==='tablet'){if(touchRun.parentElement!==touchMore.parentElement)touchMore.before(touchRun);}
 else if(touchRun.parentElement!==touchFan)touchFan.querySelector('#touch-drop').before(touchRun);
 setTouchFan(false);
}
function setTouchFan(open){
 touchFan.hidden=!open;touchMore.setAttribute('aria-expanded',String(open));
 touchMore.querySelector('span').textContent=open?'−':'+';
}
function shopAction(){
 const b=document.querySelector('.crc-shop-launch:not([hidden])');
 return storeGate.active&&b?b:null;
}
function useCampAction(allowRest=true){
 if(!canWalk())return false;
 if(western.placing){useWest();return true;}
 if(useStoreDoor()||useWest()||useNookHatch())return true;
 if(!storeGate.active&&nearBell()){ringSouthBell();return true;}
 const counter=shopAction();if(counter){counter.click();return true;}
 if(!allowRest||!playing||!player)return false;
 if(!player.testRest())notifyGuide('Try sitting on clear, level ground.');
 return true;
}
function refreshTouchAction(){
 if(document.body.dataset.touchLayout==='off'||!playing)return;
 const context=western.placing?'Place':!storeButton.hidden?
  (storeGate.active?'Exit':'Enter'):!$('west-action').hidden?$('west-action-label').textContent:
  !nookButton.hidden?(nookHatch.open?'Close window':'Open window'):
  !bellControl.hidden?'Ring bell':shopAction()?.textContent??(player?.resting?'Stand':'Sit');
 if(touchAction.dataset.label!==context){
  touchAction.dataset.label=context;touchAction.dataset.context=['Sit','Stand'].includes(context)?'rest':'near';
  touchAction.setAttribute('aria-label','Action: '+context);
  const cue=document.createElement('span');cue.textContent=context;cue.setAttribute('aria-hidden','true');
  touchAction.replaceChildren('Action',cue);
 }
 $('touch-drop').hidden=!western.carrying;$('touch-cancel-build').hidden=!western.placing;
}
for(const [id,action] of [
 ['touch-pack',()=>$('menu-pack').click()],['touch-map',()=>toggleMap(true)],['touch-guide',toggleGuide],
 ['touch-drop',dropWestLog],['touch-cancel-build',()=>western.cancelBuild()]
])$(id).onclick=()=>{setTouchFan(false);if(canWalk())action();};
$('touch-run').addEventListener('click',()=>setTouchFan(false));
document.addEventListener('pointerdown',e=>{
 if(!touchFan.hidden&&!touchFan.contains(e.target)&&e.target!==touchMore&&!touchMore.contains(e.target))setTouchFan(false);
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!touchFan.hidden){setTouchFan(false);touchMore.focus({preventScroll:true});}});
for(const media of [touchHardware,narrowTouch])media.addEventListener('change',showTouchLayout);
showTouchLayout();
const touchControls=bindCampTouch({stick:$('move'),jump:$('hop'),run:$('touch-run'),action:touchAction,more:touchMore,
 enabled:canWalk,canAct:()=>canWalk()&&playing&&jumpHere(),canInteract:()=>canWalk()&&playing,
 onJump:()=>{setTouchFan(false);player?.jump();},onAction:()=>{setTouchFan(false);useCampAction();},onMore:()=>setTouchFan(touchFan.hidden)});
addEventListener('pagehide',()=>touchControls.reset());
document.addEventListener('visibilitychange',()=>{if(document.hidden){keys.clear();look=null;touchControls.reset();player?.stop();}});
for(const [id,angle] of [['look-left',.40],['look-right',-.40]])$(id).addEventListener('click',()=>{
 if(browse.open||camperLab.open||!$('overview').hidden)return;
 if(playing&&player)player.orbit.turn(angle);else yaw+=angle;
});

function touchStart(e){if(modeBusy||gearMenu.open||settingsPanel.open||welcome.open||guide.active||e.button>0||look||western.open||!$('overview').hidden)return;look={id:e.pointerId,x:e.clientX,y:e.clientY,originX:e.clientX,originY:e.clientY,dragged:false};cn.setPointerCapture(e.pointerId);}
cn.addEventListener('pointerdown',touchStart);
cn.addEventListener('pointermove',e=>{if(look?.id!==e.pointerId)return;if(Math.hypot(e.clientX-look.originX,e.clientY-look.originY)>6)look.dragged=true;if(playing&&player)player.orbit.drag(e.clientX-look.x,e.clientY-look.y);else{yaw+=(look.x-e.clientX)*.0048;pitch=clamp(pitch+(look.y-e.clientY)*.004,-.68,.56);}look.x=e.clientX;look.y=e.clientY;});
cn.addEventListener('wheel',e=>{if(guide.active)return;if(!playing||!player||!$('overview').hidden)return;e.preventDefault();player.orbit.scroll(e.deltaX,e.deltaY,e.deltaMode,2.7,e.ctrlKey);},{passive:false});
cn.addEventListener('pointerup',e=>{
 if(look?.id!==e.pointerId)return;
 const tap=!look.dragged&&Math.hypot(e.clientX-look.originX,e.clientY-look.originY)<=6;look=null;
 if(!tap||!nookHatch.near(x,z,nookEnabled()))return;
 const r=cn.getBoundingClientRect();
 if(r.width&&r.height)useNookHatch(nookHatchArt.hit(cam,(e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height));
});
for(const n of ['pointercancel','lostpointercapture'])cn.addEventListener(n,e=>{if(look?.id===e.pointerId)look=null;});
const svg=$('diagram'),ns='http://www.w3.org/2000/svg';
const item=(tag,attrs,s)=>{const o=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))o.setAttribute(k,v);if(s)o.textContent=s;svg.append(o);return o;};
const campMap=mountMapZoom(svg,[0,SOUTH_LIMIT,1063,1375-SOUTH_LIMIT],{plus:$('map-plus'),minus:$('map-minus'),reset:$('map-reset'),status:$('map-scale'),position:()=>mapUV(x,z)});
item('rect',{y:SOUTH_LIMIT,width:1063,height:1375-SOUTH_LIMIT,fill:'#eef0cf'});mapStrip(waterRows,'#5ba1a9');mapStrip(beachRows,'#e3bf74');mapStrip(chipRows,SHORE_CHIP_COLOR);mapStrip(hospitalGravelRows,MAIN_GRAVEL);
item('ellipse',{cx:pu,cy:pv,rx:WATERFRONT_FIRE.rx/SCALE,ry:WATERFRONT_FIRE.rz/SCALE,fill:SHORE_CHIP_COLOR,stroke:'#6e604b','stroke-width':2});
item('text',{x:pu,y:pv+5,'text-anchor':'middle','font-size':15,fill:'#293f34','font-weight':800},'Fire Circle');
for(const [id,name,u,v,w,h] of ZONES){
 if(id==='playground')item('polygon',{points:PLAYGROUND_EDGE.map(p=>p.join(',')).join(' '),fill:PLAY_CHIPS});
 else item('rect',{x:u,y:v,width:w,height:h,fill:id.startsWith('forest')?'#6a895e':'#bac481'});
}
for(const rows of COURTYARD_LANDSCAPE_STRIPS)mapStrip(rows,COURTYARD_CHIPS);
mapStrip(THEATER_GRAVEL_ROWS,CAMP_ROUTE_GRAVEL);
function mapStrip(rows,fill){
 item('polygon',{points:[...rows.map(([v,a])=>[a,v]),...rows.map(([v,,b])=>[b,v]).reverse()].map(p=>p.join(',')).join(' '),fill});
}
mapStrip(MAIN_STREET_WEST_FRONTAGE,CAMP_ROUTE_GRAVEL);
mapStrip(circleGearJoinRows,CAMP_ROUTE_GRAVEL);
for(const {rows} of photoVerges)mapStrip(rows,MAIN_STREET_CHIP_COLOR);
mapStrip(lisaChips.rows,PLAY_CHIPS);
for(const {rows} of mainGravelPatches)mapStrip(rows,CAMP_ROUTE_GRAVEL);
item('rect',{x:GEAR_BARE_COURT.u0,y:GEAR_BARE_COURT.v0,width:GEAR_BARE_COURT.u1-GEAR_BARE_COURT.u0,height:GEAR_BARE_COURT.v1-GEAR_BARE_COURT.v0,fill:CAMP_ROUTE_GRAVEL});
for(const {id,points,width,surface,trail} of ROADS)if(id!=='Main Street')item('polyline',{points:points.map(p=>p.join(',')).join(' '),fill:'none',stroke:id===WEST_ARRIVAL.id?CAMP_ROUTE_GRAVEL:surface==='flagstone'?'#b2b1a9':surface==='gravel'?MAIN_GRAVEL:'#9a8d7c','stroke-width':width,'stroke-linecap':trail?'butt':'round','stroke-linejoin':'round'});
item('circle',{cx:615,cy:190,r:CIRCLE.islandRadius,fill:CIRCLE_ISLAND_SURFACE});
item('polygon',{points:[...goldTransition.map(row=>row[0]),...goldTransition.map(row=>row[1]).reverse()].map(p=>p.join(',')).join(' '),fill:CAMP_ROUTE_GRAVEL});
item('rect',{x:goldSlab.u0,y:goldSlab.v0,width:goldSlab.u1-goldSlab.u0,height:goldSlab.v1-goldSlab.v0,fill:GOLD_STAMPED_CONCRETE});
item('polyline',{points:GEAR_DRIVE_SWEEP.map(p=>p.join(',')).join(' '),stroke:CAMP_ROUTE_GRAVEL,'stroke-width':26,'stroke-linecap':'round','stroke-linejoin':'round',fill:'none'});
item('polyline',{points:gearConnection.map(p=>p.join(',')).join(' '),stroke:GOLD_STAMPED_CONCRETE,'stroke-width':18,fill:'none'});
item('circle',{cx:615,cy:190,r:(CIRCLE.radius+CIRCLE.islandRadius)/2,fill:'none',stroke:CAMP_ROUTE_GRAVEL,'stroke-width':CIRCLE.radius-CIRCLE.islandRadius});
for(const [u,v,rx,rz] of CIRCLE_BEDS){const [cx,cy]=fitGarden(u,v);item('ellipse',{cx,cy,rx:rx*.77,ry:rz*.77,fill:CIRCLE_BED_MULCH});}
for(const [u,v,h] of CIRCLE_TREES){const [cx,cy]=fitGarden(u,v);item('circle',{cx,cy,r:h*1.3,fill:'#5f8a43'});}
item('text',{x:615,y:197,'text-anchor':'middle','font-size':25,fill:'#293f34','font-weight':700},'Circle Drive');
{
 const {apron:{u0,u1,v0,v1}}=devLakeLanding();
 item('rect',{x:u0,y:v0,width:u1-u0,height:v1-v0,fill:DEV_APRON_CONCRETE});
}
for(const [id,name,u,v,w,h,color] of [...BUILDINGS,...HOMES]){
 const rect=item('rect',{x:u,y:v,width:w,height:h,rx:3,fill:streetWall(id,color?.startsWith('#')?color:'#b79d72'),stroke:'#4e5e4b','stroke-width':1.5});
 if(isRealmOnlyBuilding(id))modeMapSites.push(rect);

 if(id==='restaurant'){const {yaw}=restaurantPlan([id,name,u,v,w,h]);rect.setAttribute('transform','rotate('+((Math.PI-yaw)*180/Math.PI)+' '+(u+w/2)+' '+(v+h/2)+')');}
 if(!name)continue;
 const text=item('text',{x:u+w/2,y:v+h/2+5,'text-anchor':'middle','font-size':15,fill:'#172d25','font-weight':800},name);
 if(isRealmOnlyBuilding(id))modeMapSites.push(text);
 modeMapLabels.push({id,name,el:text,w});
 text.setAttribute('textLength',Math.min(w-7,name.length*7.5));text.setAttribute('lengthAdjust','spacingAndGlyphs');
}
{
 const [x,y]=whiteUV(714,748),el=item('text',{x,y,'text-anchor':'middle','font-size':24,fill:'#25372a','font-weight':850},'Colt Village');
 modeCampMapSites.push(el);el.style.display='none';
}
for(const path of WEST_BRANCHES)item('polyline',{points:path.map(p=>p.join(',')).join(' '),fill:'none',stroke:path===WEST_PATH?CAMP_ROUTE_GRAVEL:'#dbc69b','stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'});
item('text',{x:918,y:251,'font-size':17,fill:'#243f31','font-weight':800},'Western Front');
for(const [key,label] of Object.entries(WEST_LABELS)){
 const [a,b]=WEST_NODES[key];item('circle',{cx:a,cy:b,r:4,fill:'#e3bd78',stroke:'#594433','stroke-width':1.5});
 if(key==='trail')continue;
 const left=key==='shop',yy=key==='clearing'?b+18:b+4;
 item('text',{x:a+(left?-7:7),y:yy,'text-anchor':left?'end':'start','font-size':12,fill:'#273e30',stroke:'#eadbbb','stroke-width':1.5,'paint-order':'stroke','font-weight':800},label);
}
item('circle',{cx:MOTHER_TREE.u,cy:MOTHER_TREE.v,r:8,fill:'#335d43',stroke:'#e5ce98','stroke-width':2});
item('text',{x:MOTHER_TREE.u+13,y:MOTHER_TREE.v+3,'font-size':13,fill:'#263c30','font-weight':700},MOTHER_TREE.name);
item('circle',{cx:COLT_TOWER.uv[0],cy:COLT_TOWER.uv[1],r:5,fill:'#c7bdb0',stroke:'#47413c','stroke-width':2});
item('text',{x:COLT_TOWER.uv[0]+10,y:COLT_TOWER.uv[1]+4,'font-size':12,fill:'#354735'},'Climbing Tower');
item('circle',{cx:SOUTH_BELL[0],cy:SOUTH_BELL[1],r:5,fill:'#d0aa69',stroke:'#47413c','stroke-width':2});
item('text',{x:SOUTH_BELL[0]+10,y:SOUTH_BELL[1]+4,'font-size':12,fill:'#354735'},'Bell');
item('circle',{cx:WELL_FLAGPOLE[0],cy:WELL_FLAGPOLE[1],r:6,fill:'#dacba1',stroke:'#645a43','stroke-width':2});
item('circle',{cx:WATERFRONT_DETAIL_SITES.well[0],cy:WATERFRONT_DETAIL_SITES.well[1],r:3.5,fill:'#ece7d7',stroke:'#6d6250','stroke-width':1});
item('text',{x:WELL_FLAGPOLE[0]+12,y:WELL_FLAGPOLE[1]+5,'font-size':12,fill:'#314036'},'Flagpole');
const buildMarks={};
for(const [kind,label] of [['cabin','Your cabin'],['addition','Your extra room']]){
 const g=item('g',{'aria-label':label,display:'none'});
 const dot=item('circle',{cx:0,cy:0,r:5.5,fill:'#c4e9df',stroke:'#2e6f67','stroke-width':2});g.append(dot);
 const name=item('text',{x:7,y:-7,'font-size':12,fill:'#253c34',stroke:'#fff0c9','stroke-width':1.7,'paint-order':'stroke','font-weight':800},label);g.append(name);
 buildMarks[kind]=g;
}
function refreshBuildMarks(){
 for(const [kind,p] of Object.entries(western.sites)){
  const mark=buildMarks[kind];
  mark.setAttribute('display',p?'inline':'none');
  if(p)mark.setAttribute('transform','translate('+mapUV(p.x,p.z).join(' ')+')');
 }
}
const marker=item('circle',{cx:0,cy:0,r:8,fill:'#fce17d',stroke:'#315d6e','stroke-width':3});
function toggleMap(open){
 const overview=$('overview'),changed=overview.hidden===open;
 campMap.cancelDrag();overview.hidden=!open;if(changed)effects.play(open?'mapOpen':'mapClose');
 if(open){refreshBuildMarks();browse.close();browse.setRoom(null,false);$('town-talk').hidden=true;}if(open)bellControl.hidden=storeButton.hidden=nookButton.hidden=$('west-action').hidden=$('west-drop').hidden=$('west-note').hidden=$('west-pack').hidden=true;$('map').setAttribute('aria-expanded',String(open));keys.clear();look=null;touchControls.reset();player?.stop();if(open)$('close').focus();else menu.focus();}
$('map').onclick=()=>toggleMap($('overview').hidden);$('close').onclick=()=>toggleMap(false);
let tips='',lastLine='',ruthCart=null,cartBlockers=[],restClearance={x:Infinity,z:Infinity,room:null,value:false,at:-Infinity};
const hintBadge=$('hint');
function showWalkHint(next){if(tips!==next){tips=next;hintBadge.textContent=next;hintBadge.hidden=!next;}}
const has=(...k)=>k.some(a=>keys.has(a));
function frame(ts){
 const wallDt=prev>0?Math.max(0,ts/1000-prev):0,dt=Math.min(.16,wallDt);prev=ts/1000;
 const bellAge=(ts-lastBell)/1000;bellSwing.rotation.x=!reduceFireMotion.matches&&bellAge>=0&&bellAge<.72?.28*Math.sin(bellAge*22)*Math.exp(-bellAge*4.8):0;
 bellControl.hidden=!!storeGate.active||!nearBell();
 for(const {update} of embers)update(reduceFireMotion.matches?0:ts*.001);
 pastureCows.update(reduceFireMotion.matches?0:ts*.001);
 const paused=document.hidden||modeBusy||gearMenu.open||settingsPanel.open||welcome.open||browse.open||camperLab.open||western.open||!$('overview').hidden||(compactTouch.matches&&menu.getAttribute('aria-expanded')==='true');
 const sheltered=!!storeGate.active||western.isSheltered(x,z);
 backgroundMusic.update(document.hidden?false:welcome.open?'title':camperLab.picking&&playtestScore.picker.length?'picker':playing&&!camperLab.open?(stage.userData.night?'night':'day'):false);
 const coopDistance=playing&&!paused&&!sheltered?Math.min(...coopCenters.map(([a,b])=>Math.hypot(x-a,z-b))):Infinity;
 const coopFade=Math.max(0,Math.min(1,(16-coopDistance)/10));
 effects.setCoopLevel(coopFade*coopFade*(3-2*coopFade));
 refreshSeatTest();
 const state=weather.update(wallDt,{reduced:reduceFireMotion.matches,sheltered,active:playing&&!document.hidden,silent:paused});
 if(weatherPlaytest)updateTestRain();
 state.enabled=weather.enabled;
 const reduced=reduceFireMotion.matches;
 rainWorld.step(wallDt,ts*.001,state,{enabled:weather.enabled,interior:!!storeGate.active||paused,x,z,reduced});
 wetSurfaces.apply(rainWorld.wetness);
 stormAtmosphere.apply(state,sky);
 pineWind.step(ts*.001,state.intensity,x,z,reduced||paused);
 if(paused||!weather.enabled)weatherCanvas.draw(ts*.001,cam,state,{enabled:false});

 if($('overview').hidden){
  if(gearMenu.open||settingsPanel.open||welcome.open||browse.open||camperLab.open||western.open){keys.clear();touchControls.reset();player?.stop();requestAnimationFrame(frame);return;}
  const g=guide.step(guide.active?Math.max(0,Math.min(.4,(ts-guideTime)/1000)):0,reduceFireMotion.matches);guideTime=ts;
  if(!g.active&&document.body.dataset.buildGuide){
   delete document.body.dataset.buildGuide;guideUI.hidden=true;
   if(guideFocusPending)guideEntry.focus({preventScroll:true});
   guideFocusPending=false;
  }
  if(ts>guideNoticeUntil)$('guide-notice').hidden=true;
  if(playing&&Math.floor(ts/1000)!==Math.floor((ts-dt*1000)/1000))refreshCampHud();
  const a=modeBusy?0:touchControls.x+Number(has('d','arrowright'))-Number(has('a','arrowleft')), b=modeBusy?0:touchControls.y+Number(has('w','arrowup'))-Number(has('s','arrowdown'));
  const turn=(Number(has('q'))-Number(has('e')))*dt*1.8;
  let distance=4.65,wantedX=0,wantedZ=0,targetFacing=null;
  const oldX=x,oldZ=z,run=playing&&(has('shift')||touchControls.running)&&!storeGate.active&&!western.carrying;
  if(playing&&player){
   player.orbit.turn(turn);({yaw,pitch,distance}=player.orbit.step(dt));
   const rate=western.seated?0:storeGate.active?.60:western.carrying?.75:1,move=player.drive(a,b,yaw,run,dt);
   const energyRate=run?1+Math.min(.10,wardrobe.needs().energy*.005):1;
   wantedX=move.dx*rate*energyRate;wantedZ=move.dz*rate*energyRate;targetFacing=move.facing;
  }else{
   yaw+=turn;
   const gain=6.55*dt/Math.max(1,Math.hypot(a,b));
   wantedX=(Math.cos(yaw)*a-Math.sin(yaw)*b)*gain;wantedZ=-(Math.sin(yaw)*a+Math.cos(yaw)*b)*gain;
  }
  if(townsfolk&&!storeGate.active)townsfolk.advance(ts/1000,dt,playing?{x,z}:null,state);
  if(ruthCart)ruthCart.update(reduceFireMotion.matches?0:Math.max(.0001,dt),{
   night:!!stage.userData.night,
   player:storeGate.active?null:{x,z},actors:townsfolk?.actors??[],
   clear:(a,b)=>walkable(a,b,cartBlockers)
  });
  const move=playing&&!storeGate.active&&townsfolk?camperContact(x,z,wantedX,wantedZ,townsfolk.actors,exteriorStep,{assist:!reduceFireMotion.matches}):{dx:wantedX,dz:wantedZ};
  const nextStep=storeGate.walk(x,z,move.dx,move.dz,playing&&!storeGate.active?{dt,run}:undefined);
  const shifted=placeAtDoor(nextStep);
  if(shifted)distance=storeGate.active?3.5:4.65;
  if(!shifted)({x,z}=nextStep);
  const current=storeGate.active;
  western.update(ts*.001,dt,{x,z,roomId:current?.id??null,enabled:playing,player,reduced:reduceFireMotion.matches,yaw,night:!!stage.userData.night});
  const realm=worldMode.mode==='realm';
  healthHud.value=realmVitals.update(dt,{realm:realm&&playing,hazard:western.hazy});
  const mist=!current&&realm?realmMistAt(...mapUV(x,z)):0;
  const fogAmount=(mist*(stage.userData.night?.56:.84)).toFixed(3);
  if(modeMist.style.opacity!==fogAmount)modeMist.style.opacity=fogAmount;
  function positionCamera(room,roomId=null){
   const surfaceAt=room?(room.floor??flatFloor):western.cabinSurface;
   if(playing&&player){
    const roomClear=(px,pz)=>Math.abs(px)<room.width/2-.24&&Math.abs(pz)<room.depth/2-.24&&room.clear(px,pz)&&(!room.cameraClear||room.cameraClear(px,pz,x,z));
    const outdoorClear=(px,pz)=>exteriorClear(px,pz)||(!exteriorClear(x,z)&&Math.hypot(px-x,pz-z)<.35);
    const restingEligible=Math.hypot(a,b)<.08&&!g.active&&!western.seated&&!western.carrying&&!western.placing;
    if(restingEligible&&(restClearance.room!==room||ts-restClearance.at>580||Math.hypot(restClearance.x-x,restClearance.z-z)>.06)){
     const clear=room?roomClear:outdoorClear;
     const checks=[[.37,.43],[-.37,.43],[.34,-.39],[-.34,-.39]];
     if(['pony','blond'].includes(player.hero.root.userData.camperPreset)){
      const f=player.hero.root.rotation.y,s=Math.sin(f),c=Math.cos(f);
      for(const side of [-.21,.21])checks.push([side*c-.68*s,-side*s-.68*c]);
     }
     restClearance={x,z,room,at:ts,value:checks.every(([dx,dz])=>clear(x+dx,z+dz))};
    }
    const {floor}=player.update({dt,x,z,movedX:shifted?0:x-oldX,movedZ:shifted?0:z-oldZ,contact:shifted?null:nextStep.contact,wetSeconds:wallDt,wetExposure:sheltered?0:state.intensity,weatherEnabled:weather.enabled,
     wantedX,wantedZ,targetFacing:shifted?null:targetFacing,run,floorAt:surfaceAt,cam,interior:!!room,
     jumpAllowed:!room||interiorJumpAllowed(roomId,x,z),
     landingMaterial:(room?roomId==='campus'||roomId==='witch':deckSurface(x,z,walkDecks)>0||porchSurface(x,z,frontPorch)>0)?'wood':'hard',
     restAllowed:restingEligible&&restClearance.value,restVisible:!paused,reduceRest:reduced});
    western.animatePlayer(player);drawGuide(g);
    if(room===western.room&&western.seated){
     player.focus().visible=false;player.shadow.visible=false;
     cam.position.set(room.seat[0],.91,room.seat[1]);
     cam.rotation.set(pitch,yaw,0,'YXZ');
    }else{
     player.shadow.visible=true;
     player.camera(cam,{x,z,floor,dt,yaw,pitch,distance,interior:!!room,clear:room?roomClear:outdoorClear,floorAt:surfaceAt});
     guideCamera(g);placeGuideSheets(g);
    }
   }else{
    cam.position.set(x,surfaceAt(x,z)+(room?1.59:requested==='motherRoof'?motherRoofEye:1.95),z);
    cam.rotation.set(pitch,yaw,0);
   }
  }
  updateDoorPrompt();browse.setRoom(current?.id??null,true);
  guideEntry.hidden=!playing;
  $('hop').hidden=!!current&&!jumpHere();$('touch-run').hidden=!!current;
  nookButton.hidden=!nookHatch.near(x,z,nookEnabled());
  if(!nookButton.hidden&&nookButton.textContent!==nookHatch.label())nookButton.textContent=nookHatch.label();
  nookHatch.update(dt,reduceFireMotion.matches);refreshTouchAction();
  function animateTownsfolk(roomId){
   townsfolk?.update(ts/1000,dt,{x,z,roomId,camera:cam,nookOpen:nookHatch?.open});
   const local=roomId==='western-tent'?null:townsfolk?.nearby,talk=$('town-talk');talk.hidden=!local;
   const line=local?local.name+' · '+local.role+'|'+local.line:'';
   if(local&&line!==lastLine){talk.querySelector('strong').textContent=local.name+' · '+local.role;talk.querySelector('span').textContent=local.line;}
   lastLine=line;
  }
  if(current){
   const [u,v]=mapUV(...storeGate.entry.arrival);marker.setAttribute('cx',String(u));marker.setAttribute('cy',String(v));
   const room=rooms[current.id];
   const tip=!storeButton.hidden?'Walk out or tap Exit.':(room.tip??(current.id==='beckery'?'Jen’s Beckery · Order fresh bakes at the counter.':current.name+' · Interior preview. No purchases in this draft.'));
   showWalkHint(tip);
   room.animate(ts/1000,reduceFireMotion.matches);
   weatherCanvas.draw(ts*.001,cam,state,{enabled:false});
   positionCamera(room,current.id);animateTownsfolk(current.id);if(current.id==='beckery')beckeryOutlook?.update(cam,ts);renderer.render(room.scene,cam);
   requestAnimationFrame(frame);return;
  }
  const [u,v]=mapUV(x,z);
  const next=western.placing?'':!storeButton.hidden?'Walk into the glow or tap Enter.':mapReview?(
   ruthCart?.root.visible&&Math.hypot(x-ruthCart.root.position.x,z-ruthCart.root.position.z)<8?'Ruth · Purple golf cart test':
   westernArea(u,v)?'Western Front · Woodsman’s Shop and forest trail':
   u>473&&u<745&&v<312?'Circle Drive':
   'Map review · Open Map to see the layout'):'';
  showWalkHint(next);
  marker.setAttribute('cx',String(u));marker.setAttribute('cy',String(v));
  for(const {x:a,z:b,parent,shore} of outlinedLots)parent.visible=lotOutlineVisible(worldMode.mode,shore,Math.hypot(x-a,z-b));
  if(soft)for(const q of forestChunks)q.group.visible=Math.hypot(x-q.x,z-q.z)<60;
  if(soft){
   // Coarse photo-group rejection before the fallback projects individual
   // shingles. The radius covers each shell and every detached exterior trim.
   const fx=-Math.sin(yaw),fz=-Math.cos(yaw);
   for(const q of photoGroups){const a=q.x-x,b=q.z-z,d=Math.hypot(a,b);q.group.visible=modeBuildings.enabled(q.group.userData.realmOnlyBuilding)&&d<106+q.radius&&a*fx+b*fz+q.radius>.40*Math.max(0,d-q.radius);}
  }

  apiary?.update(x,z,ts*.001,reduceFireMotion.matches);
  positionCamera(null);animateTownsfolk(null);doorGlow.update(x,z,ts/1000,reduceFireMotion.matches);sky?.place(cam);
  followSun?.(x,z,ts,!stage.userData.night);
  followRim?.(player?.hero.root,cam,ts,{active:playing,night:!!stage.userData.night,storm:state.intensity,sheltered});
  stage.userData.campCinematic=true;
  renderer.render(stage,cam);
  weatherCanvas.draw(ts*.001,cam,state,{enabled:weather.enabled&&!sheltered,reduced});
 }
 requestAnimationFrame(frame);
}
stage.traverse(o=>{if(o.userData.weatherPine)pineWind.crown(o,o.userData.weatherPine);});
matteScenery(T,stage);
const wetSurfaces=mountWetSurfaces(T,stage);
const sky=soft?null:claySky(T,stage),followSun=soft?null:warmSunShadows(T,renderer,stage,sun,cx,cz,CLAY_DAY.sunOffset);
const beckeryDoor=activeDoors.find(d=>d.id==='beckery');
const beckeryOutlook=mountBeckeryOutlook(T,{scene:rooms.beckery.scene,outside:stage,renderer,
 softwareRenderer:soft?new SoftRenderer():null,door:beckeryDoor,opening:rooms.beckery.opening,floorAt,sky,
 prepare(view){
  const states=[];
  const show=(o,value)=>{if(o.visible!==value){states.push([o,o.visible]);o.visible=value;}};
  for(const {group,x,z,radius} of photoGroups){
   if(group.name===beckeryDoor.name||!modeBuildings.enabled(group.userData.realmOnlyBuilding))show(group,false);
   else if(soft)show(group,Math.hypot(view.position.x-x,view.position.z-z)<70+radius);
  }
  if(soft)for(const q of forestChunks)show(q.group,Math.hypot(view.position.x-q.x,view.position.z-q.z)<50);
  return ()=>{for(const [o,prior] of states)o.visible=prior;};
 }});
const followRim=soft?null:campPlayerRim(T);
if(soft){
 // Retain a soft compatibility shadow where WebGL is unavailable, including
 // the waterfront and both halves of Main Street instead of Circle Drive only.
 for(const [u,v] of [[615,190],[197,195],[615,678],[611,1054]]){
  const [cx,cz]=world(u,v);
  bakeCircleSun(T,stage,{cx,cz,heightAt,sunOffset:CLAY_DAY.sunOffset});
 }
}
townsfolk=mountCrcNpcs({stage,rooms,soft,exteriorClear,exteriorStep,mode:worldMode.mode});
if(requested==='ruthCart'||settings.get('ruth')==='1'){
 cartBlockers=blockers.slice();
 ruthCart=mountRuthCart(T,{stage,world,heightAt,mesh});blockers.push(ruthCart.collisionBox);
}
if(playing){player=createCrcPlayer(stage,{soft,effects});resetPlayer();const zoe=LOCAL_CAMPERS.find(p=>p.id==='pony');player.hero.setCamper(zoe,zoe.cut);preloadLocalZoe();}
applyRealmMode();
const prepareGuide=()=>{heldBook??=makeBuildBook(T);};
if(window.requestIdleCallback)window.requestIdleCallback(prepareGuide,{timeout:1200});else setTimeout(prepareGuide,70);
let welcomeStorage;try{welcomeStorage=window.sessionStorage;}catch{}
if(!mapReview&&!playing)mountMobileWelcome({dialog:welcome,enabled:mobileEntry,standalone,storage:welcomeStorage,choose:()=>camperLab.start(pickerAudioTest||pickerRevealTest)});
requestAnimationFrame(frame);
