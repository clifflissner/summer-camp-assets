// A shared gentle shoulder gap for touch and keyboard travel, not a shove.
export const PERSONAL_SPACE=.61;
const SOFT_EDGE=1.19, EPS=1e-7;
const ease=t=>{const n=Math.max(0,Math.min(1,t));return n*n*(3-2*n);};
function sweep(x,z,dx,dz,valid){
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.07));
 for(let i=1;i<=n;i++)if(!valid(x+dx*i/n,z+dz*i/n))return false;
 return true;
}
export function camperContact(x,z,dx,dz,actors,clear,{assist=true}={}){
 const travel=Math.hypot(dx,dz);if(travel<EPS)return {dx,dz};
 const near=actors.filter(a=>Number.isFinite(a.x)&&Math.hypot(x-a.x,z-a.z)<SOFT_EDGE+travel);
 if(!near.length)return {dx,dz};
 const ux=dx/travel,uz=dz/travel,tx=-uz,tz=ux;
 const desired=(X,Z)=>clear(X,Z,x,z)&&near.every(a=>Math.hypot(X-a.x,Z-a.z)>=Math.min(PERSONAL_SPACE,Math.hypot(x-a.x,z-a.z))-EPS);
 const safe=(a,b)=>sweep(x,z,a,b,desired);
 let X=dx,Z=dz,active=false,steered=false;
 for(const a of near){
  const vx=a.x-x,vz=a.z-z,d=Math.hypot(vx,vz),ahead=vx*ux+vz*uz;
  if(d<EPS||ahead<=0)continue;
  const nx=vx/d,nz=vz/d,inward=X*nx+Z*nz,gap=Math.max(0,d-PERSONAL_SPACE);
  if(inward<=0||d-inward>=SOFT_EDGE)continue;
  active=true;
  const eased=Math.min(gap,inward*(.09+.91*ease(gap/(SOFT_EDGE-PERSONAL_SPACE))));
  X+=(eased-inward)*nx;Z+=(eased-inward)*nz;
  const cross=vx*tx+vz*tz;
  if(!assist||steered||Math.abs(cross)>.27)continue;
  const side=Math.abs(cross)>.045?-Math.sign(cross):(a.passSide??-1);
  for(const s of [side,-side]){
   const sideDist=PERSONAL_SPACE+.12+s*cross;
   const shoulderX=tx*sideDist*s,shoulderZ=tz*sideDist*s;
   if(!safe(shoulderX,shoulderZ)||!sweep(x+shoulderX,z+shoulderZ,ux*(ahead+.14),uz*(ahead+.14),desired))continue;
   const bias=travel*.71*ease((SOFT_EDGE-d+travel*.40)/(SOFT_EDGE-PERSONAL_SPACE))*s;
   let qx=X+tx*bias,qz=Z+tz*bias;const k=Math.min(1,travel/Math.max(EPS,Math.hypot(qx,qz)));qx*=k;qz*=k;
   if(!safe(qx,qz))continue;
   X=qx;Z=qz;a.passSide=s;steered=true;break;
  }
 }
 if(!active)return {dx,dz};
 if(safe(X,Z))return {dx:X,dz:Z};
 for(let s=.5;s>=.0625;s*=.5)if(safe(X*s,Z*s))return {dx:X*s,dz:Z*s};
 return {dx:0,dz:0};
}
export function residentStep(fromX,fromZ,targetX,targetZ,dt,speed,player,clear){
 const distance=Math.hypot(targetX-fromX,targetZ-fromZ);
 if(distance<EPS)return {x:fromX,z:fromZ};
 const cap=Math.min(1,Math.max(0,dt)*speed*1.45/distance);
 const dx=(targetX-fromX)*cap,dz=(targetZ-fromZ)*cap;
 const fits=(x,z)=>clear(x,z,fromX,fromZ)&&(!player||Math.hypot(x-player.x,z-player.z)>=Math.min(PERSONAL_SPACE,Math.hypot(fromX-player.x,fromZ-player.z))-EPS);
 for(const f of [1,.5,.25,.125])if(sweep(fromX,fromZ,dx*f,dz*f,fits))return {x:fromX+dx*f,z:fromZ+dz*f};
 return {x:fromX,z:fromZ};
}
// The store gate advances on each axis, so recheck its actual microsteps;
// an axis-aligned route can brush closer to a camper than its diagonal.
export function clearsCamperStep(x,z,fromX,fromZ,actors){
 return actors.every(a=>!Number.isFinite(a.x)||sweep(fromX,fromZ,x-fromX,z-fromZ,(px,pz)=>
  Math.hypot(px-a.x,pz-a.z)>=Math.min(PERSONAL_SPACE,Math.hypot(fromX-a.x,fromZ-a.z))-EPS));
}
