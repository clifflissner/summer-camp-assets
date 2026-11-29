// Deliberately irregular repeat: long rests, then two quick double blinks.
const runs=[3.28,7.46,11.15,11.37,15.69,19.22,23.68,23.90,27.36];
const glances=[[1.25,.009,.002,.62],[5.62,-.012,.003,.87],[9.58,.008,-.004,.54],[13.52,-.009,.001,.62],[18.11,.011,.004,.81],[22.02,-.010,-.003,.66],[26.12,.007,.003,.55]];
const repeat=(time,period)=>(time%period+period)%period;
const unit=x=>Math.max(0,Math.min(1,x));
const smooth=t=>t*t*(3-2*t);
export function blinkAt(time){
 const t=repeat(time,30.8);
 for(const b of runs){
  const age=t-b;
  if(age>=0&&age<.15){
   if(age<.050)return smooth(age/.050);
   if(age<.073)return 1;
   return 1-smooth((age-.073)/.077);
  }
 }
 return 0;
}
export function glanceAt(time){
 const t=repeat(time,30.8);
 for(const [start,x,y,hold] of glances){
  const age=t-start;
  if(age>=0&&age<hold+.31){
   const f=smooth(unit(age/.12))*smooth(unit((hold+.31-age)/.19));
   return {x:x*f,y:y*f};
  }
 }
 return {x:0,y:0};
}

// Per-avatar timing, independent of frame rate and of neighboring campers.
export const NATURAL_BLINK_SECONDS=.19;
export function makeIdleBlink(rng=Math.random){
 const wait=()=>3+2*unit(rng());
 let next=wait(),seen=0,active=-Infinity;
 return {get next(){return next;},update(time){
  if(!Number.isFinite(time))return 0;
  if(time<seen-.20){next=time+wait();active=-Infinity;}
  seen=time;
  if(time>=next){
   if(time-next<.35){active=next;next=active+wait();}
   else{active=-Infinity;next=time+wait();}
  }
  const age=time-active;
  if(age<0||age>=NATURAL_BLINK_SECONDS)return 0;
  return age<.058?smooth(age/.058):age<.091?1:1-smooth((age-.091)/.099);
 }};
}
