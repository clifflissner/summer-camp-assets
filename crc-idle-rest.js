export const CAMP_REST_DELAY=45;
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>x*x*(3-2*x);
// x footprint is signed by leg; z is forward from the hips. The avatar
// always keeps its collision origin instead of teleporting to a rest spot.
export const CAMP_REST_POSES=Object.freeze({
 pony:{kind:'low-knees',hip:.238,teamHip:.216,back:-.350,x:[.140,.148],z:[-.384,-.379],pitch:[-2.96,-2.98],lean:.09,neck:-.04},
 waves:{kind:'one-knee',hip:.237,back:-.134,x:[.138,.141],z:[-.178,.354],pitch:[.18,0],lean:.35,neck:-.14},
 blond:{kind:'low-knees',hip:.245,back:-.350,x:[.145,.152],z:[-.388,-.383],pitch:[-2.84,-2.88],lean:.10,neck:-.05},
 youngLondon:{kind:'close-hug',hip:.183,back:-.158,x:[.126,.128],z:[.322,.346],pitch:[0,0],lean:.30,neck:.19},
 coils:{kind:'one-leg-tucked',hip:.194,back:-.131,x:[.09,.192],z:[.22,.343],pitch:[0,0],lean:.20,neck:.09},
 braids:{kind:'one-knee',hip:.224,back:-.173,teamBack:-.153,x:[.138,.153],z:[-.178,.410],pitch:[.18,0],lean:.25,neck:-.10},
});
export function campRestFoot(progress,leg){
 // Move feet one at a time, with a small arc between planted endpoints.
 // On standing the same anchors are followed in reverse, before walking.
 const a=leg===0?.08:.47,b=leg===0?.43:.82;
 const q=clamp((progress-a)/(b-a)), lift=Math.sin(Math.PI*q);
 return {blend:smooth(q),lift:(leg===0?.052:.043)*lift*lift};
}
export function makeCampRest(delay=CAMP_REST_DELAY){
 let idle=0,progress=0,requested=false;
 const api={
  get amount(){return smooth(progress);},
  get progress(){return progress;},
  get seated(){return progress>=.995;},
  get resting(){return requested||progress>.002;},
  get idleSeconds(){return idle;},
  get movementScale(){return 1-smooth(clamp(progress/.082));},
  step(dt,{eligible=true,engaged=false,visible=true,reduced=false}={}){
   if(!visible)return api.amount;
   dt=Number.isFinite(dt)?Math.max(0,dt):0;
   if(!eligible||engaged){idle=0;requested=false;}
   else if(!requested){idle+=dt;if(idle+1e-8>=delay)requested=true;}
   const target=requested&&eligible&&!engaged;
   const frame=Math.min(.12,dt);
   progress=reduced?Number(target):clamp(progress+(target?frame/.70:-frame/.33));
   return api.amount;
  },
  toggle(eligible){
   if(api.resting){idle=0;requested=false;return true;}
   if(!eligible)return false;
   requested=true;return true;
  },
  reset(){idle=0;progress=0;requested=false;},
  wake(){idle=0;requested=false;}
 };
 return api;
}
