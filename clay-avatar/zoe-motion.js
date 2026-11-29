const tau=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const angle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export function zoeAccent(phase,time,move,idleGain=1){
 const idle=(1-move)*idleGain,t=time*tau/5.6;
 return {
  shift:.013*Math.sin(phase-.23)*move+.012*Math.sin(t)*idle,
  hipRoll:.011*Math.sin(phase-.15)*move,
  chestYaw:-.046*Math.sin(phase-.46)*move+.012*Math.sin(t-.32)*idle,
  chestRoll:-.024*Math.sin(phase-.39)*move-.009*Math.sin(t-.38)*idle,
  chestPitch:(.044+.013*Math.sin(phase*2-.79))*move,
 };
}
export function makePonySpring(){
 const p=[0,0,0],vel=[0,0,0];let prev=null;
 return {reset(){p.fill(0);vel.fill(0);prev=null;},
  step({phase,time,move,lean,roll,yaw,air,dt}){
   dt=clamp(dt,0,.08);const idle=1-move,t=time*tau/4.8;
   const speed=(a,b)=>prev&&dt>0?clamp(angle(a,b)/dt,-5,5):0;
   const pitchRate=speed(lean,prev?.lean),rollRate=speed(roll,prev?.roll),turnRate=speed(yaw,prev?.yaw);
   prev={lean,roll,yaw};
   const aim=[
    .084*Math.sin(phase*2-.95)*move+.019*Math.sin(t-.45)*idle-.043*pitchRate+(air?.07:0),
    .051*Math.sin(phase-.72)*move-.068*turnRate,
    .111*Math.sin(phase-.80)*move+.022*Math.sin(t-.64)*idle-.046*rollRate-.025*turnRate
   ].map(v=>clamp(v,-.35,.35));
   for(let remaining=dt;remaining>1e-6;){
    const h=Math.min(remaining,1/180);remaining-=h;
    for(let i=0;i<3;i++){vel[i]+=(145*(aim[i]-p[i])-15*vel[i])*h;p[i]+=vel[i]*h;}
   }
   return p;
  }};
}
