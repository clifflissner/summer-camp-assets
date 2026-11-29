// An additive reaction to being highlighted. This clock never affects
// the scripted scene clock or the action that confirms Play.
const unit=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=unit(x);return x*x*(3-2*x);};
export function updateCardAttention(state,active,now){
 const duration=state.active?385:460;
 const level=state.from+(Number(state.active)-state.from)*smooth((now-state.at)/duration);
 if(state.active===active)return state;
 return {active,at:now,from:level,brush:active};
}
export function readCardAttention(s,now){
 const age=Math.max(0,now-s.at),q=smooth(age/(s.active?385:460));
 const attention=s.from+(Number(s.active)-s.from)*q;
 // The standing envelope is slower than the gaze; hold each direction
 // through short taps and allow the exiting card to lower smoothly.
 let stand=s.standFrom??0;
 const standingAge=age/(s.active?780:875);
 stand+=(Number(s.active)-stand)*smooth(standingAge);
 const pass=(a,b,c,d)=>smooth((age-a)/(b-a))*(1-smooth((age-c)/(d-c)));
 const brush=s.active&&s.brush?pass(800,970,1220,1450)+.78*pass(1460,1590,1720,1880):
  (s.brushFrom??0)*(1-smooth(age/180));
 const sweep=s.active?(age>=1460?unit((age-1460)/330):unit((age-820)/515)):(s.sweepFrom??0);
 const wristCheck=s.active?pass(1940,2230,2500,2820):0;
 return {attention,stand,brush,sweep,wristCheck,age};
}
export function retargetCardAttention(s,active,now){
 if(s.active===active)return s;
 const {stand,brush,sweep}=readCardAttention(s,now);
 return {...updateCardAttention(s,active,now),standFrom:stand,brushFrom:brush,sweepFrom:sweep};
}
