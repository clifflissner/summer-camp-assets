// Original Realm World cue. Score time starts on Play, not on browsing.
export const REVEAL_PICKUP=.145;
export const REVEAL_PAYOFF=.465;
export const REVEAL_SCORE_RATE=24000;

export function renderRevealScore(rate=REVEAL_SCORE_RATE){
 const frame=t=>Math.round(t*rate),tau=2*Math.PI;
 const dry=new Float32Array(frame(1.66));
 const sat=x=>Math.min(1,Math.max(0,x));
 let seed=53027;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;};
 function voice(start,length,generate){
  const begin=frame(start),count=Math.min(dry.length-begin,frame(length));
  for(let n=0;n<count;n++)dry[begin+n]+=generate(n/rate,n/count);
 }
 // One ascending string figure, overlapping, rather than isolated dings.
 function strings(at,hz,amp,length,short=false){
  voice(at,length,(t,q)=>{
   const p=t*tau*hz+.052*Math.sin(tau*5.6*t);
   const swell=sat(t/(short?.042:.075))*sat((1-q)/(short?.14:.24));
   return amp*swell*(.64*Math.sin(p)+.31*Math.sin(2*p)+.20*Math.sin(3*p+.51)+
    .10*Math.sin(4*p+.88)+.070*Math.sin(5*p+1.7)+.17*Math.sin(p*1.002+.56));
  });
 }
 for(const [at,hz,amp,length] of [[.145,261.626,.145,.155],[.215,329.628,.125,.168],
  [.282,391.995,.145,.185],[.350,523.251,.163,.165],[.401,659.255,.116,.112]])
  strings(at,hz,amp,length,true);
 let swish=0,air=0;
 voice(.210,.253,(t,q)=>{
  swish+=(rand()-swish)*.55;air+=(swish-air)*.117;
  return .21*(swish-air)*q**2*sat((1-q)*25);
 });
 function drum(at,hz,amp){
  let p=0,b=0,c=0;
  voice(at,.54,(t,q)=>{
   p+=tau*(hz+106*Math.exp(-39*t))/rate;
   b+=(rand()-b)*.21;c+=(b-c)*.026;
   return amp*sat(t*850)*(1-q)*(.81*Math.sin(p)*Math.exp(-t*10.4)+.35*(b-c)*Math.exp(-t*15));
  });
 }
 drum(REVEAL_PAYOFF,74,.52);
 drum(REVEAL_PAYOFF+.112,108,.15);
 let top=0,body=0;
 voice(REVEAL_PAYOFF,.73,(t,q)=>{
  top+=(rand()-top)*.57;body+=(top-body)*.12;
  // A fast crash that opens out and leaves space for the held chord.
  return .55*sat(t*480)*Math.exp(-t*5.8)*(1-q)*(.78*(top-body)+.37*body);
 });
 // A full sustained ensemble on the reveal, with a short two-note tag.
 for(const [hz,amp,len,offset] of [[130.813,.075,.87,0],[195.998,.08,.90,.006],
  [261.626,.092,.89,.009],[329.628,.125,.94,.010],[391.995,.122,.94,.012],
  [523.251,.161,.84,.007],[783.991,.070,.51,.021],[587.33,.083,.28,.35],[659.255,.107,.36,.48]])
  strings(REVEAL_PAYOFF+offset,hz,amp,len);
 const reflections=[[.035,.20],[.067,.102],[.105,.056],[.151,.028]].map(([t,k])=>[frame(t),k]);
 return dry.map((v,i)=>{
  for(const [d,k] of reflections)if(i>=d)v+=dry[i-d]*k;
  return .76*Math.tanh(1.36*v);
 });
}
