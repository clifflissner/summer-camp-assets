// Exterior stage: shapes still belong to the map. Only the response to their
// existing clearance/step predicate is changed here.
const STEP=.055,EPS=1.e-7,TAU=Math.PI*2;
const ring=Array.from({length:16},(_,i)=>[Math.cos(i*TAU/16),Math.sin(i*TAU/16)]);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function boundary(x,z,dx,dz,clear){
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/STEP));let previous=0;
 for(let i=1;i<=n;i++){
  const t=i/n;
  if(!clear(x+dx*t,z+dz*t,x+dx*previous,z+dz*previous)){
   let lo=previous,hi=t;
   for(let k=0;k<7;k++){
    const m=(lo+hi)*.5;
    if(clear(x+dx*m,z+dz*m,x+dx*lo,z+dz*lo))lo=m;else hi=m;
   }
   return {lo,hi};
  }
  previous=t;
 }
 return null;
}
function surfaceNormal(x,z,dx,dz,hit,clear){
 const [px,pz]=[x+dx*hit.lo,z+dz*hit.lo];let nx=0,nz=0;
 for(const r of [.030,.070])for(const [a,b] of ring){
  if(!clear(px+a*r,pz+b*r,px,pz)){nx-=a;nz-=b;}
 }
 const len=Math.hypot(nx,nz),speed=Math.hypot(dx,dz);
 if(len>EPS&&nx*dx+nz*dz<-.04*len*speed)return {x:nx/len,z:nz/len};
 return {x:-dx/speed,z:-dz/speed};
}
export function moveWithSolidContact(x,z,dx,dz,clear,{dt,run=false}){
 const length=Math.hypot(dx,dz);
 if(length<EPS)return {x,z,path:[],contact:null};
 const speed=length/Math.max(.001,dt);
 // Probe ahead in the actual direction of travel rather than separately
 // clamping X/Z: the tangent remains available on rotated decks and walls.
 const cushion=clamp(speed*(run?.076:.051),.08,run?.53:.23),probe=(length+cushion)/length;
 const anticipated=boundary(x,z,dx*probe,dz*probe,clear);
 if(!anticipated)return {x:x+dx,z:z+dz,path:[[x+dx,z+dz]],contact:null};
 const n=surfaceNormal(x,z,dx*probe,dz*probe,anticipated,clear);
 const inward=Math.max(0,-dx*n.x-dz*n.z),gap=anticipated.lo*probe*inward;
 const ratio=clamp(gap/cushion,0,1),compression=1-ratio*ratio*(3-2*ratio);
 const wantedNormal=Math.min(gap,inward*(1-(run?.76:.60)*compression));
 let tx=dx+n.x*inward,tz=dz+n.z*inward;
 // Prevent small normal-estimation errors from making a head-on stop
 // redirect a camper sideways when the player hasn't asked to turn.
 if(Math.hypot(tx,tz)<(run?.09:.065)*length)tx=tz=0;
 const goalX=tx-n.x*wantedNormal,goalZ=tz-n.z*wantedNormal;
 const hit=boundary(x,z,goalX,goalZ,clear),path=[];
 let X=x+goalX*(hit?.lo??1),Z=z+goalZ*(hit?.lo??1);
 if(X!==x||Z!==z)path.push([X,Z]);
 if(hit){
  const at=surfaceNormal(x,z,goalX,goalZ,hit,clear);
  const restX=goalX*(1-hit.lo),restZ=goalZ*(1-hit.lo);
  const loss=Math.min(0,restX*at.x+restZ*at.z);
  const slideX=restX-loss*at.x,slideZ=restZ-loss*at.z;
  if(Math.hypot(slideX,slideZ)>EPS){
   const cut=boundary(X,Z,slideX,slideZ,clear)?.lo??1;
   if(cut>EPS){X+=slideX*cut;Z+=slideZ*cut;path.push([X,Z]);}
  }
 }
 // A held key against the same obstacle does not carry velocity into it;
 // the measured direction and impact stay separate from tangential motion.
 const applied=Math.max(0,-((X-x)*n.x+(Z-z)*n.z));
 const pressure=inward>EPS?Math.max(0,1-applied/inward):0;
 return {x:X,z:Z,path,contact:pressure>.02?{nx:n.x,nz:n.z,pressure,speed:inward/Math.max(.001,dt),hit:gap<inward+.052,run}:null};
}
