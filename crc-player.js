import {bindLocalZoe} from './local-zoe-player.js';
import {makeCampRest} from './crc-idle-rest.js?v=236';
import {camperMoisture,makeCamperWaterFinish} from './crc-wet-camper.js?v=164';
import * as T from 'three';
import {makeHero,travelMeters} from './clay-avatar/hero.js?v=271';
import {makeMovement,turnToward} from './clay-avatar/movement.js?v=165';
import {WALK_SPEED,RUN_SPEED,DEFAULT_JOG} from './clay-avatar/gait.js?v=crc-sprint1';
import {makeCameraInput} from './clay-avatar/camera-input.js';

const tau=Math.PI*2,ease=(rate,dt)=>-Math.expm1(-rate*dt);
export function createCrcPlayer(stage,{soft=false,effects=null}={}){
 const hero=makeHero({detail:soft?'soft':'full'});
 hero.root.name='Player • Glossy Clay camper';
 hero.root.userData.playerCamper=true;
 const alternate=bindLocalZoe(hero.root,!soft);
 // The map’s sun atlas is precomputed. A moving soft contact shadow stays
 // under the camper instead of stamping their previous position into the road.
 hero.root.traverse(o=>{if(o.isMesh)o.castShadow=false;});
 const shadowG=new T.CircleGeometry(1,36).rotateX(-Math.PI/2);
 const shadowC=document.createElement('canvas');shadowC.width=shadowC.height=64;
 const paint=shadowC.getContext('2d'),r=paint.createRadialGradient(32,34,3,32,34,31);
 r.addColorStop(0,'rgba(53,34,33,.45)');r.addColorStop(.58,'rgba(53,34,33,.24)');r.addColorStop(1,'rgba(53,34,33,0)');
 paint.fillStyle=r;paint.fillRect(0,0,64,64);
 const material=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadowC),transparent:true,depthWrite:false});
 const shadow=new T.Mesh(shadowG,material);shadow.renderOrder=4;
 shadow.name='Camper soft contact shadow';shadow.userData.softContact=shadowC;shadow.userData.road=91;
 const weatherFinish=makeCamperWaterFinish(T,hero.root);let damp=0;
 const rest=makeCampRest();let moveIntent=false,restSafe=false,stepCheck={x:Infinity,z:Infinity,t:0,sloped:false};
 const movement=makeMovement(),orbit=makeCameraInput(),aim=new T.Vector3(),goal=new T.Vector3(),shot=new T.Vector3();
 const torso=hero.root.getObjectByName('Camper torso'),head=hero.root.getObjectByName('Vinyl toy head');
 let brace=0,impactReady=true,lastPitch=0,lastRoll=0,lastTilt=0;
 let facing=0,phase=0,stride=0,runMix=0,jumpHeight=0,vertical=0,wantsJump=false,clock=0,snap=true,distanceNow=0,closeView=false;
 function mount(scene){scene.add(shadow,hero.root);}
 mount(stage);
 function reset(yaw,pitch=-.11,scene=stage){
  if(hero.root.parent!==scene)mount(scene);
  unbrace();brace=0;impactReady=true;movement.reset();rest.reset();moveIntent=false;restSafe=false;stepCheck.x=Infinity;facing=yaw+Math.PI;phase=stride=runMix=jumpHeight=vertical=0;wantsJump=false;snap=true;distanceNow=0;closeView=false;
  orbit.reset(yaw,pitch,scene===stage?4.65:3.5);hero.resetPose();
 }
 function unbrace(){
  if(torso){torso.rotation.x-=lastPitch;torso.rotation.z-=lastRoll;}
  if(head)head.rotation.x-=lastTilt;
  lastPitch=lastRoll=lastTilt=0;
 }
 function drive(a,b,yaw,run,dt){
  moveIntent=Math.hypot(a,b)>.08;
  if(moveIntent&&rest.resting)rest.wake();
  const move=movement.step(a,b,yaw,run,dt),scale=rest.movementScale;
  return scale<1?{...move,dx:move.dx*scale,dz:move.dz*scale}:move;
 }
 function update({dt,x,z,movedX=0,movedZ=0,wantedX=0,wantedZ=0,targetFacing=null,run=false,floorAt,cam,interior=false,jumpAllowed=!interior,landingMaterial='hard',cameraClear,wetSeconds=dt,wetExposure=0,weatherEnabled=true,contact=null,restAllowed=true,restVisible=true,reduceRest=false}){
  const travel=Math.hypot(movedX,movedZ);
  if(contact){
   movement.reject(contact.nx,contact.nz,Math.min(1,contact.pressure*.92));
   if(contact.hit&&impactReady){
    brace=Math.max(brace,Math.min(1,contact.speed/(contact.run?6.1:8.5))*(contact.run?1:.53));
    impactReady=false;
   }
  }else{
   impactReady=true;
   // Legacy indoor/nearby NPC block. World solids use their true normal.
   if(Math.abs(wantedX)>.003&&Math.abs(movedX)<.0001)movement.blockX();
   if(Math.abs(wantedZ)>.003&&Math.abs(movedZ)<.0001)movement.blockZ();
  }
  if(travel>.001&&targetFacing!==null){
   const next=contact&&travel>.018?Math.atan2(movedX,movedZ):targetFacing;
   facing=turnToward(facing,next,dt);
  }
  const speed=run?RUN_SPEED:WALK_SPEED,mix=Math.min(1,travel/Math.max(.001,speed*dt));
  stride+=(mix-stride)*ease(mix>.02?15:23,dt);
  runMix+=((run?1:DEFAULT_JOG)*Math.min(1,mix*1.45)-runMix)*ease(20,dt);
  phase=(phase+tau*travel/travelMeters(runMix))%tau;
  const engaged=moveIntent||travel>.003||Math.hypot(wantedX,wantedZ)>.006||wantsJump;
  if(restAllowed&&!engaged&&(Math.hypot(stepCheck.x-x,stepCheck.z-z)>.06||clock-stepCheck.t>.6)){
   const sloped=Math.abs(floorAt(x+.40,z)-floorAt(x-.40,z))>.22||Math.abs(floorAt(x,z+.47)-floorAt(x,z-.47))>.22;
   stepCheck={x,z,sloped,t:clock};
  }
  const sloped=stepCheck.sloped;
  restSafe=restAllowed&&!sloped&&!vertical&&!jumpHeight&&!engaged;
  rest.step(dt,{eligible:restAllowed&&!sloped&&!vertical&&!jumpHeight,engaged,visible:restVisible,reduced:reduceRest});
  if(wantsJump&&rest.amount<.12){
   if(jumpAllowed&&vertical===0&&jumpHeight===0)vertical=3.12;
   wantsJump=false;
  }
  if(vertical||jumpHeight){vertical-=9.8*dt;jumpHeight+=vertical*dt;if(jumpHeight<0){jumpHeight=vertical=0;effects?.play(landingMaterial==='wood'?'landWood':'land');}}
  const floor=floorAt(x,z),sn=Math.sin(facing),cs=Math.cos(facing);
  hero.root.position.set(x,floor+jumpHeight,z);hero.root.rotation.y=facing;
  unbrace();
  alternate.beforePose();
  hero.pose(phase,stride,runMix,clock+=dt,jumpHeight>.024,
   (lx,lz)=>floorAt(x+cs*lx+sn*lz,z-sn*lx+cs*lz)-floor,dt,{x,z,angle:facing},false,0,null,0,rest.amount>.002?.103*Math.sin(Math.PI*rest.progress):0,0,0,rest.amount,undefined,0,0,0,null,null,null,rest.progress);
  if(brace>.002&&torso&&head){
   const lateral=contact?contact.nx*cs-contact.nz*sn:0;
   lastPitch=-.072*brace;lastRoll=.051*brace*lateral;lastTilt=.063*brace;
   torso.rotation.x+=lastPitch;torso.rotation.z+=lastRoll;head.rotation.x+=lastTilt;
  }
  brace*=Math.exp(-8.5*dt);
  stepWet(wetSeconds,wetExposure,weatherEnabled);
  alternate.afterPose({dt,run,moving:stride>.07,airborne:jumpHeight>.026});
  const shadowSize=1+jumpHeight*.36;
  shadow.scale.set(.48*shadowSize,1,.42*shadowSize);shadow.position.set(x+.09+jumpHeight*.1,floor+(interior?.011:.096),z+.07);
  shadow.material.opacity=1/(1+2.5*jumpHeight);shadow.userData.softContactAlpha=shadow.material.opacity;
  return {floor,position:hero.root.position};
 }
 function camera(cam,{x,z,floor,dt,yaw,pitch,distance,interior=false,clear,floorAt}){
  const dx=Math.sin(yaw),dz=Math.cos(yaw),ideal=distance*(cam.aspect<.8?1.09:1);
  let safe=ideal;
  for(let i=.30;i<ideal;i+=.14){
   const xx=x+dx*i,zz=z+dz*i;
   if(!clear(xx,zz)){safe=Math.max(.33,i-.23);break;}
  }
  distanceNow=snap?safe:Math.min(safe,distanceNow+(safe-distanceNow)*ease(11,dt));
  const minBoom=interior?1.70:1.15;
  // Hysteresis prevents the whole camper from flashing in/out at a rounded
  // corner when the collision probe falls either side of the same step.
  closeView=closeView?distanceNow<minBoom+.20:distanceNow<minBoom;
  if(closeView){
   // At tight thresholds, look into the room instead of zooming into the
   // camper's head. The full follow camera returns as the aisle opens.
   shot.set(x,floor+(interior?1.61:1.79)+jumpHeight*.68,z);
   cam.position.copy(shot);
   aim.set(x-dx*3.5,shot.y+Math.sin(pitch)*2.45,z-dz*3.5);
   cam.lookAt(aim);hero.root.visible=false;snap=false;return;
  }
  const cx=x+dx*distanceNow,cz=z+dz*distanceNow;
  const lift=(interior?1.63:1.91)-rest.amount*.19;
  goal.set(cx,Math.max(floorAt(cx,cz)+.39,floor+jumpHeight*.60+lift-Math.sin(pitch)*distanceNow),cz);
  // Smooth boom extension (above) and camera height, not the world-space
  // horizontal target. The old world-space lag let the camera fall behind
  // the allowed boom, so normal forward travel repeatedly snapped it ahead.
  // The collision sample and final camera now use the same horizontal ray.
  const y=snap||!hero.root.visible?goal.y:Math.max(floorAt(cx,cz)+.39,shot.y+(goal.y-shot.y)*ease(17,dt));
  shot.set(cx,y,cz);
  aim.set(x,floor+jumpHeight+(.99-.36*rest.amount)*hero.root.scale.y,z);
  cam.position.copy(shot);cam.lookAt(aim);
  // Right up against a wall, use an unobstructed over-the-shoulder view.
  hero.root.visible=true;
  snap=false;
 }
 function stepWet(dt,exposure,enabled){damp=camperMoisture(damp,exposure,dt,enabled);weatherFinish(damp);}
 return {hero,shadow,orbit,get resting(){return rest.resting;},get restAmount(){return rest.amount;},get jumpHeight(){return Math.max(0,jumpHeight);},reset,drive,update,camera,testRest(){return rest.toggle(restSafe);},jump(){rest.wake();wantsJump=true;},stop(){moveIntent=false;movement.reset();},focus:()=>hero.root};
}
