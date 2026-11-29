const clamp=x=>Math.max(0,Math.min(1,x));
export const smooth=t=>(t=clamp(t),t*t*(3-2*t));
export const mix=(a,b,t)=>a+(b-a)*t;
export const TAU=Math.PI*2;
export const SCENE_TEXT=Object.freeze({
 idle:'Something low to the ground moves between the pines. It stops to listen.',
 watch:'It sniffs the air, shakes out its mane, and slips back toward the trees.',
 step:'The Ichneumon gives a warning huff. A puff of violet magic drifts toward the path.',
 hazy:'The forest goes a little hazy. You can clear the spell with the lantern charm, or start over.',
 clear:'The lantern warms in your hand. The haze lifts, and the Ichneumon disappears between the pines.'
});
export function stageAfter(mode,t){
 return mode==='step'&&t>=2.35?'hazy':mode;
}
export function profile(mode,t){
 const progress=mode==='watch'?smooth(t/5):mode==='step'||mode==='hazy'?smooth(t/1.62):mode==='clear'?smooth(t/3.6):0;
 const x=mode==='watch'?mix(-1.3,3.58,progress):mode==='step'||mode==='hazy'?mix(-1.3,.55,progress):mode==='clear'?mix(.55,4.23,progress):-1.3;
 const z=mode==='watch'?mix(.24,-1.38,progress):mode==='step'||mode==='hazy'?mix(.24,.82,progress):mode==='clear'?mix(.82,-1.22,progress):.24;
 const yaw=mode==='watch'?mix(1.29,2.05,smooth(t/2.4)):mode==='clear'?mix(.78,2.05,smooth(t/.72)):mode==='step'||mode==='hazy'?mix(1.24,.78,smooth(t/.75)):1.19;
 return {x,z,yaw,haze:mode==='step'||mode==='hazy'?smooth((t-1.35)/1.0):mode==='clear'?1-smooth(t/.8):0,
  focus:mode==='step'||mode==='hazy'?smooth((t-.75)/.64):mode==='clear'?1-smooth(t/.40):0};
}
// Feet stay on the ground for stance; recovery is fast and cushioned.
export function footfall(cycles,offset,speed){
 const u=((cycles+offset)%1+1)%1,stride=.65,stance=.66,gate=smooth(speed/.40);
 if(u<stance)return {z:gate*mix(stride*.5,-stride*.5,u/stance),lift:0};
 const t=(u-stance)/(1-stance);
 return {z:gate*mix(-stride*.5,stride*.5,smooth(t)),lift:gate*.205*Math.sin(t*Math.PI)**1.25};
}

// These paths stay inside the Western Front clearing. The spine follows the
// trail tangent, not the camera or player; only the head can look sideways.
const home=Object.freeze({x:-1.3,z:.24,yaw:Math.atan2(2.3,.55)});
const prowlEnd=Object.freeze({x:1.0,z:.33});
const warningEnd=Object.freeze({x:2.42,z:.81});
const retreatEnd=Object.freeze({x:5.55,z:-.69});
export const RETREAT_SECONDS=3.65;
export function clearingPose(mode,t,from=home,viewer=null){
 let pose=home,focus=0;
 if(mode==='prowl')pose=along(home,prowlEnd,t,3.25,.46);
 if(mode==='step'||mode==='hazy'){
  pose=along(from,warningEnd,t,2.0,-.07);
  focus=smooth((t-.58)/.65);
 }
 if(mode==='clear'){
  pose=along(from,retreatEnd,t,RETREAT_SECONDS,1.85);
  focus=.55*(1-smooth(t/.60));
 }
 const bearing=viewer?Math.atan2(viewer.x-pose.x,viewer.z-pose.z)-pose.yaw:0;
 const relative=Math.atan2(Math.sin(bearing),Math.cos(bearing));
 const watchYaw=Math.max(-.52,Math.min(.52,relative))*(mode==='clear'?0:1);
 return {...pose,focus,watchYaw};
}
function along(from,to,time,duration,bend){
 const q=smooth(time/duration);
 const dx=to.x-from.x,dz=to.z-from.z;
 // Keep the heading continuous at the start, then bank gently as it walks.
 const target=Math.atan2(dx,dz+(1-2*q)*bend);
 const turn=Math.atan2(Math.sin(target-from.yaw),Math.cos(target-from.yaw));
 return {x:mix(from.x,to.x,q),z:mix(from.z,to.z,q)+bend*q*(1-q),yaw:from.yaw+turn*smooth(q/.27)};
}
