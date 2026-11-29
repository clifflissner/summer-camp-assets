// First butterfly: an eye-led reaction, not a step.
const sat=x=>Math.min(1,Math.max(0,x));
const ease=x=>{x=sat(x);return x*x*(3-2*x);};
const ramp=(t,a,b)=>ease((t-a)/(b-a));
export const ZOE_SHOT_START=3.7,ZOE_SHOT_END=8.45;
// The butterfly moves; Zoe's mark, shoulders and feet do not.
export function zoePickerShot(time){
 const t=time-ZOE_SHOT_START;if(t<0||time>=ZOE_SHOT_END)return null;
 const look=ramp(t,.36,.86)*(1-ramp(t,2.86,3.54));
 const cue=zoeShotFlutter(time);
 const heading=Math.atan2(cue?.x??1.10,.85),height=(cue?.y??1.70)-1.54;
 return {look,headY:Math.max(-.48,Math.min(.50,heading))*look,
  headX:-Math.atan2(height,.88)*.61*look,roll:-.065*look,smile:.18+.27*look};
}
export function zoeShotFlutter(time){
 const t=time-ZOE_SHOT_START;
 if(t<.36||t>3.08)return null;
 const q=sat((t-.36)/2.72);
 return {x:-1.14+2.38*q,y:1.31+.57*Math.sin(q*Math.PI*.79)+.055*Math.sin(q*24),
  z:.54,flutter:t*63,bank:.24*Math.sin(q*27),heading:.92};
}
