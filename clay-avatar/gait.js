// Original authored motion, informed by Rancho Los Amigos gait events.
// Values are in radians/meters and are not sampled from motion capture.
// https://www.ouhsc.edu/bserdac/dthompso/web/gait/terms.htm
const slope=(a,b)=>a*b<=0?0:2*a*b/(a+b);
export function curve(keys,loop=false){
 const last=keys.length-1,sec=keys.slice(1).map(([x,y],i)=>(y-keys[i][1])/(x-keys[i][0]));
 const tangents=keys.map((_,i)=>i===0||i===last?loop?slope(sec[last-1],sec[0]):0:slope(sec[i-1],sec[i]));
 return p=>{
  if(loop)p=(p%1+1)%1;
  if(p<=0)return keys[0][1];
  if(p>=1)return keys[last][1];
  let i=0;while(keys[i+1][0]<p)i++;
  const [x,y]=keys[i],[x1,y1]=keys[i+1],h=x1-x,t=(p-x)/h,t2=t*t,t3=t2*t;
  return (2*t3-3*t2+1)*y+(t3-2*t2+t)*h*tangents[i]+(-2*t3+3*t2)*y1+(t3-t2)*h*tangents[i+1];
 };
}
const repeating=k=>curve(k,true);
export const WALK_SPEED=3.65,RUN_SPEED=5.9,DEFAULT_JOG=.65;
export const stanceShare=run=>.613-.108*run;
export const swingTravel=curve([[0,0],[.085,.007],[.23,.103],[.41,.388],[.61,.755],[.81,.949],[1,1]]);
export const swingLift=curve([[0,0],[.07,.0038],[.16,.014],[.29,.032],[.44,.029],[.63,.020],[.82,.011],[.94,.0035],[1,0]]);
export const stanceRoll=curve([[0,-.112],[.045,-.098],[.16,0],[.57,0],[.73,.028],[.87,.073],[1,.141]]);
export const swingRoll=curve([[0,.141],[.14,.129],[.32,.074],[.51,-.008],[.71,-.066],[.90,-.101],[1,-.112]]);
export const loading=repeating([[0,.0],[.065,-.044],[.12,-.023],[.24,.010],[.32,.018],[.41,.014],[.49,.002],[.56,-.041],[.615,-.021],[.74,.011],[.82,.016],[.92,.008],[1,.0]]);
export const weight=repeating([[0,.22],[.08,.76],[.22,1],[.34,.87],[.44,.31],[.52,-.31],[.61,-.81],[.72,-1],[.84,-.77],[.94,-.23],[1,.22]]);
export const pelvicTurn=repeating([[0,.055],[.09,.043],[.24,.007],[.35,-.029],[.48,-.054],[.58,-.050],[.74,-.007],[.87,.037],[.95,.051],[1,.055]]);
export const chestTurn=repeating([[0,-.065],[.09,-.061],[.21,-.029],[.35,.027],[.48,.062],[.58,.065],[.71,.033],[.85,-.030],[1,-.065]]);
export const chestPitch=repeating([[0,.045],[.085,.073],[.19,.060],[.31,.032],[.44,.039],[.53,.050],[.62,.068],[.74,.054],[.84,.034],[1,.045]]);
export const shoulder=repeating([[0,.095],[.12,.186],[.21,.173],[.36,.058],[.51,-.093],[.64,-.204],[.73,-.182],[.86,-.065],[1,.095]]);
export const elbow=repeating([[0,-.17],[.15,-.087],[.24,-.073],[.39,-.115],[.53,-.20],[.67,-.337],[.76,-.315],[.90,-.229],[1,-.17]]);
export const wrist=repeating([[0,-.024],[.17,-.040],[.30,-.028],[.49,.005],[.67,.031],[.81,.023],[.93,-.011],[1,-.024]]);
export const idle=repeating([[0,0],[.12,.62],[.26,1],[.38,.84],[.49,.31],[.62,-.44],[.77,-1],[.90,-.62],[1,0]]);
export const breath=repeating([[0,-.15],[.19,.28],[.41,1],[.56,.79],[.79,-.61],[.91,-.47],[1,-.15]]);

// A fast traversal pace needs a real flight interval; squeezing more walk
// steps into a second is what made the earlier version look like a shuffle.
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp01=t=>Math.max(0,Math.min(1,t));
export const strideProfile=blend=>{
 const jog=clamp01(blend/DEFAULT_JOG),sprint=clamp01((blend-DEFAULT_JOG)/(1-DEFAULT_JOG));
 const ease=t=>t*t*(3-2*t);
 return {
  nominal:1.04+.30*blend,
  // Physical root travel per two steps includes the distance covered in flight.
  ground:lerp(lerp(1.04,2.23,ease(jog)),3.04,sprint),
  stance:lerp(lerp(.613,.343,ease(jog)),.255,sprint)
 };
};
export const jogRise=repeating([[0,-.006],[.07,-.011],[.16,0],[.27,.013],[.40,.024],[.50,-.006],[.57,-.011],[.66,0],[.78,.013],[.90,.023],[1,-.006]]);

// Sprint-only recovery and flight. Default jog keeps its original curves.
export const sprintRecovery=curve([[0,0],[.10,.045],[.24,.17],[.42,.153],[.65,.048],[.85,.012],[1,0]]);
export const sprintToe=curve([[0,0],[.20,.31],[.38,.26],[.62,.04],[.86,-.05],[1,0]]);
export const sprintFlight=repeating([[0,0],[.14,0],[.25,0],[.36,.080],[.50,0],[.64,0],[.75,0],[.86,.080],[1,0]]);
