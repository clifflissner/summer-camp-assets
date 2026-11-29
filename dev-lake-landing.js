import {BUILDINGS,SCALE,world,heightAt} from './layout.js?v=west-walk1';

export const DEV_APRON_CONCRETE='#c4b8a5';
export const DEV_CHAIR_COUNT=20;
export const DEV_ROOF_DORMERS=Object.freeze([-.31,0,.31]);
export const DEV_APRON_WIDTH=25;
export const DEV_CHAIR_INSET=7.2;

export function devLakeLanding(spec=BUILDINGS.find(row=>row[0]==='dev')){
 const [,,u,v,w,d]=spec;
 const apron={u0:u-DEV_APRON_WIDTH,u1:u+.12,v0:v,v1:v+d};
 const chairs=Array.from({length:DEV_CHAIR_COUNT},(_,i)=>[u-DEV_CHAIR_INSET,v+6+(d-12)*i/(DEV_CHAIR_COUNT-1)]);
 const blockers=chairs.map(([a,b])=>[a-3.3,b-3.5,7.0,7]);
 return {apron,chairs,blockers,centerHeight:heightAt(...world(u+w/2,v+d/2))};
}

export const DEV_APRON_RISE=.06;
export const DEV_LATTICE_HEIGHT=.9144; // Three feet above the lakeside paving.
export const DEV_DECK={width:2.10,depth:1.59,entryGap:.055};
export const DEV_NORTH_STAIRS={width:1.56,count:4,run:.284};
const building=()=>BUILDINGS.find(row=>row[0]==='dev');
export function devHouseDeckDatum(spec=building()){
 const [,,u,v,,d]=spec;
 return heightAt(...world(u,v+d))+DEV_APRON_RISE+DEV_LATTICE_HEIGHT;
}
export function devNorthApproach(spec=building()){
 const [,,u,v,w,d]=spec,center=u+w*.18,front=v+d,deckTop=devHouseDeckDatum(spec);
 const east=center-DEV_DECK.width/2/SCALE,west=center+DEV_DECK.width/2/SCALE;
 const near=front+DEV_DECK.entryGap/SCALE,far=front+DEV_DECK.depth/SCALE;
 const {width,count,run}=DEV_NORTH_STAIRS,steps=[];
 const toe=far+count*run/SCALE;
 const grade=heightAt(...world(center,toe));
 for(let i=0;i<count;i++){
  const z0=far+i*run/SCALE,z1=far+(i+1)*run/SCALE;
  steps.push({z0,z1,top:deckTop-(deckTop-grade)*(i+1)/(count+1)});
 }
 return {center,front,deckTop,east,west,near,far,toe,grade,steps,stairHalf:width/(2*SCALE)};

}
export function devNorthWalkLift(x,z,spec){
 const p=devNorthApproach(spec),u=x/SCALE+615,v=z/SCALE+190;
 const ground=heightAt(x,z);
 if(u>=p.east-1e-6&&u<=p.west+1e-6&&v>=p.near-1e-6&&v<=p.far+1e-6)return Math.max(0,p.deckTop-ground);
 if(Math.abs(u-p.center)<=p.stairHalf&&v>p.far&&v<=p.toe){
  const step=p.steps.find(s=>v<=s.z1);
  if(step)return Math.max(0,step.top-ground);
 }
 return 0;
}

// Frontage extends lakeward, then joins the existing road without overlapping rectangles.
export const DEV_GRAVEL_JOIN=221;
export function devGravelAt(v,spec=BUILDINGS.find(row=>row[0]==='dev')){
 const {apron}=devLakeLanding(spec);
 const t=Math.max(0,Math.min(1,(v-apron.v1)/(DEV_GRAVEL_JOIN-apron.v1)));
 const excess=Math.max(0,1-Math.abs(v-137)/114);
 return [58+20*t-4.8*excess,apron.u0+(112-apron.u0)*t];
}
// Continue past the Fire Circle toward the black Pet Shop. The
// last end flares only at the building and leaves the beach outside the route.
export const DEV_HOSPITAL_GRAVEL=Object.freeze([
 [-251,56,72],[-235,45,75],[-208,51,83],[-180,57,102],[-141,63,112],
 [-100,66,115],[-58,61,114],[-2,61,110],[27,58,86]
]);
export function devHospitalGravelAt(v){
 const i=DEV_HOSPITAL_GRAVEL.findIndex(row=>row[0]>=v);
 if(i<=0)return DEV_HOSPITAL_GRAVEL[i===0?0:DEV_HOSPITAL_GRAVEL.length-1].slice(1);
 const [a,l,r]=DEV_HOSPITAL_GRAVEL[i-1],[b,L,R]=DEV_HOSPITAL_GRAVEL[i],t=(v-a)/(b-a),s=t*t*(3-2*t);
 return [l+(L-l)*s,r+(R-r)*s];
}
export const devGravelStart=()=>devLakeLanding().apron.v0;

export const devChairLocal=(width,depth)=>{
 const {chairs}=devLakeLanding(),frameY=devHouseDeckDatum();
 return chairs.map(([u,v],i)=>[
  -width/2-DEV_CHAIR_INSET*SCALE,
  -depth/2+6*SCALE+(depth-12*SCALE)*i/(DEV_CHAIR_COUNT-1),
  -Math.PI/2,
  heightAt(...world(u,v))-frameY+DEV_APRON_RISE+.009,
 ]);
};
