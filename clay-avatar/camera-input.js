const limit=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
export const dampFactor=(rate,dt)=>-Math.expm1(-rate*dt);
export function makeCameraInput(){
 let yaw=0,pitch=0,distance=4.4,goalYaw=yaw,goalPitch=pitch,goalDistance=distance;
 return {
  reset(y,p,d){yaw=goalYaw=y;pitch=goalPitch=p;distance=goalDistance=d;},
  turn(radians){goalYaw+=radians;},
  drag(dx,dy){goalYaw-=dx*.0057;goalPitch=limit(goalPitch-dy*.0049,-.53,.50);},
  scroll(dx,dy,mode,minDistance,pinch=false){
   const scale=mode===1?16:mode===2?320:1;
   if(!pinch)goalYaw-=limit(dx*scale,-240,240)*.0036;
   goalDistance=limit(goalDistance*Math.exp(limit(dy*scale,-240,240)*.0016),minDistance,6.9);
  },
  step(dt){
   const rotation=dampFactor(19,dt);
   yaw+=(goalYaw-yaw)*rotation;
   pitch+=(goalPitch-pitch)*rotation;
   distance+=(goalDistance-distance)*dampFactor(13,dt);
   return {yaw,pitch,distance};
  }
 };
}
