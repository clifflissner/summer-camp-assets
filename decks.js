import {SCALE,mapUV} from './layout.js?v=art30-path';

// Compass directions are world directions: east is -u, north is +v.
// All deck dimensions and elevations are metres; positioning remains tied to the building lot.
export function decksFor([id,,u,v,w,h]){
 const deck=(edge,along,width,depth,height=.28,steps=2)=>{
  const x=edge==='east'?u:edge==='west'?u+w:u+w*along;
  const z=edge==='north'?v+h:edge==='south'?v:v+h*along;
  const du=edge==='east'?-1:edge==='west'?1:0,dv=edge==='north'?1:edge==='south'?-1:0;
  return {x,z,du,dv,width,depth,height,steps};
 };
 if(id==='white-apts-pasture')return [.25,.5,.75].map(a=>deck('north',a,2.1,1.07));
 if(id==='white-apts-gold')return [deck('south',.21,2.6,1.65)];
 if(id==='white-apts-woods')return [deck('south',.5,4.5,2.1)];
 if(id==='campus')return [{...deck('east',.52,6.9,2.8,.42,3),controlledAscent:true,sideStairs:{out:1.42,width:1.46,side:1}}];
 return [];
}
export const DECK_STEP=.28;
export function deckPoint({x,z,du,dv},a,b){return [x+(dv*a+du*b)/SCALE,z+(-du*a+dv*b)/SCALE];}
export function deckStairPoint(d,across,run){
 const s=d.sideStairs;
 return s?deckPoint(d,s.side*(d.width/2+run),s.out+across):deckPoint(d,across,d.depth+run);
}
export function deckSurface(x,z,decks){
 const [u,v]=mapUV(x,z);
 for(const d of decks){
  const dx=(u-d.x)*SCALE,dz=(v-d.z)*SCALE,across=dx*d.dv-dz*d.du,out=dx*d.du+dz*d.dv,gap=1.08;
  if(out>=0&&out<=d.depth&&Math.abs(across)<=d.width/2)return d.height;
  const side=d.sideStairs,run=side?across*side.side-d.width/2:out-d.depth;
  const onStair=side?Math.abs(out-side.out)<=side.width/2:Math.abs(across)<=gap;
  if(!onStair||run<0||run>DECK_STEP*d.steps)continue;
  return d.height*(1-Math.min(d.steps-1,Math.floor(run/DECK_STEP))/d.steps);
 }
 return 0;
}

// Respect the guarded deck's continuous face both uphill and downhill.
// A valid staircase transition never exceeds a single actual tread rise.
export function deckStepClear(x,z,fromX,fromZ,decks){
 for(const d of decks){
  if(!d.controlledAscent)continue;
  const now=deckSurface(x,z,[d]);
  const before=deckSurface(fromX,fromZ,[d]);
  if(Math.abs(now-before)>d.height/d.steps+.005)return false;
 }
 return true;
}
