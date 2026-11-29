// Silent facial motion only. Humming runs only after a stretch of standing still.
const waits=[9.2,10.8,8.8,11.3],unit=x=>Math.max(0,Math.min(1,x));
const ease=x=>{const t=unit(x);return t*t*(3-2*t);};
function hummingAt(age){
 let n=0;
 while(age>=waits[n%waits.length]+1.08){age-=waits[n%waits.length]+1.08;n++;}
 const t=age-waits[n%waits.length];
 if(t<0||t>1.08)return 0;
 const beat=(start,rise,end,amp)=>amp*ease((t-start)/rise)*ease((end-t)/.12);
 return Math.max(beat(0,.115,.31,1),beat(.32,.10,.65,.84),beat(.67,.104,1.04,.60));
}
export function makeMouthMotion(){
 let idleSince=null,previous=null,opening=.17,reacting=0;
 return {
  reset(){idleSince=previous=null;opening=.17;reacting=0;},
  update(time,move,air,breathe,dt){
   if(previous!==null&&time<previous)idleSince=null;
   previous=time;
   if(air||move>.055)idleSince=null;
   else idleSince??=time;
   const hum=idleSince===null?0:hummingAt(time-idleSince);
   const rest=(.15+.047*breathe)*(1-move)+.17*move;
   const want=air?1:rest+.31*hum;
   const factor=rate=>dt>0?-Math.expm1(-rate*dt):1;
   opening+=(want-opening)*factor(air?26:hum>0?20:11);
   reacting+=((air?1:0)-reacting)*factor(air?23:10);
   return {opening,reacting,hum};
  }
 };
}
