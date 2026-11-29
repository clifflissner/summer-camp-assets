import {WALK_SPEED,RUN_SPEED} from './gait.js?v=crc-sprint1';

export function makeMovement(){
 let x=0,z=0;
 return {
  reset(){x=z=0;},
  reject(nx,nz,pressure=1){
   // Remove only velocity entering the surface. On the next update a
   // released or reversed input can immediately leave the wall.
   const inward=Math.min(0,x*nx+z*nz)*pressure;
   x-=nx*inward;z-=nz*inward;
  },
  blockX(){x=0;},
  blockZ(){z=0;},
  step(vx,vz,yaw,run,dt){
   const magnitude=Math.hypot(vx,vz),norm=Math.max(1,magnitude);
   const speed=run?RUN_SPEED:WALK_SPEED, c=Math.cos(yaw),s=Math.sin(yaw);
   const targetX=(c*vx-s*vz)*speed/norm,targetZ=(-s*vx-c*vz)*speed/norm;
   const rate=magnitude>.02?27:34, change=-Math.expm1(-rate*dt), glide=change/rate;
   const dx=targetX*dt+(x-targetX)*glide,dz=targetZ*dt+(z-targetZ)*glide;
   x+=(targetX-x)*change;z+=(targetZ-z)*change;
   if(magnitude<=.02&&Math.hypot(x,z)<.005)x=z=0;
   return {dx,dz,facing:magnitude>.02?Math.atan2(targetX,targetZ):null};
  }
 };
}
export function turnToward(angle,target,dt){
 const diff=Math.atan2(Math.sin(target-angle),Math.cos(target-angle));
 return angle+diff*-Math.expm1(-23*dt);
}
