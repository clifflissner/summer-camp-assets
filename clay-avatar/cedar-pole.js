// Picker-only slide along the existing menu divider. No physical prop.
export const CEDAR_POLE_Z=.155;
export const CEDAR_POLE_CONTACT=.619;
const unit=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=unit(x);return x*x*(3-2*x);};
const mix=(a,b,t)=>a+(b-a)*t;
export function cedarPoleStage(q,dx,dy,dividerX=.54,carryOut=false){
 const xPole=dividerX,climbHeight=Math.abs(dy)<.45?.62:0;
 const side=Math.sign(carryOut?dx:dividerX)||1;
 const approach=unit(q/.22)*(2-unit(q/.22)),step=unit((q-.60)/.40);
 const depart=q>=1?1:carryOut?step*step*(1.90-.90*step):smooth(step);
 const grab=smooth((q-.09)/.13)*(1-smooth((q-.55)/.083));
 const falling=unit((q-.221)/(CEDAR_POLE_CONTACT-.221)),slide=q>=1?1:falling**1.10;
 const rideZ=-.078,y=dy*slide+climbHeight*approach*(1-slide);
 const readyX=xPole-side*.20,x=mix(mix(0,readyX,approach),dx,depart);
 // Keep his eyes and chest angled in the direction of travel. He never
 // steps back toward the center of a card before heading out to the right.
 const exitHeading=(Math.sign(dx-readyX)||side)*1.43;
 const yaw=mix(side*.70*smooth(q/.20),exitHeading,smooth((q-.52)/.26))*(carryOut?1:1-smooth((q-.92)/.08));
 const speed=q<.23?.80*smooth(q/.046)*(1-smooth((q-.17)/.06)):
  smooth((q-.609)/.097)*(carryOut?1:1-smooth((q-.92)/.08));
 const legGrip=grab*(1-.18*Math.sin(Math.PI*slide));
 return {x,y,z:rideZ*approach*(1-depart),yaw,grip:grab,legGrip,drive:speed,poleX:xPole,poleZ:CEDAR_POLE_Z,
  distance:Math.abs(readyX)*approach+Math.abs(dx-readyX)*depart,slide};
}
