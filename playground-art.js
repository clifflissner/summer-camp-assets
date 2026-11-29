import {FLUSH_BORDER_LIFT} from './main-street-grade.js?v=200';
import {MAIN_STREET_EDGES,PLAYGROUND_PLOT} from './municipal-junction.js?v=209';
// Measured placements live in map UV, with the artwork scaled in metres.
export const PLAY_CHIPS='#9e794e';
export const PLAYGROUND_ROTATION=Math.PI/2;
const bounds=[409,555,450,501];
// The slide faces +U. Position its exit, rather than the ladder, five feet
// back from the road-side timber. Keep the swings' approved width.
export const PLAYGROUND_SCALE=Object.freeze({swings:1.25,slide:1.35,spinner:2.06});
export const PLAYGROUND_POS=Object.freeze({
 swings:[546,508],slide:[MAIN_STREET_EDGES[0]-(1.524+2.693*PLAYGROUND_SCALE.slide)/.12,468],spinner:[529,417.3]
});
const groundPoint=(u,v)=>[
 PLAYGROUND_PLOT.u+PLAYGROUND_PLOT.w*(v-bounds[2])/(bounds[3]-bounds[2]),
 PLAYGROUND_PLOT.v+PLAYGROUND_PLOT.h*(bounds[1]-u)/(bounds[1]-bounds[0]),
];
export const PLAYGROUND_EDGE=Object.freeze([[409,450],[555,450],[555,501],[409,501]].flatMap((A,i,p)=>{const B=p[(i+1)%4];return Array.from({length:14},(_,j)=>groundPoint(...A.map((v,k)=>v+(B[k]-v)*j/14)));}));
export function mountPlaygroundGround(T,{stage,world,heightAt,mesh,surface}){
 const p=[],ids=[],[a,b,c,d]=bounds,n=24,m=11;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const [x,z]=world(...groundPoint(a+(b-a)*i/n,c+(d-c)*j/m));
  p.push(x,heightAt(x,z)+FLUSH_BORDER_LIFT,z);
  if(i&&j){const k=j*(n+1)+i;ids.push(k-n-2,k-1,k-n-1,k-n-1,k-1,k);}
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));geometry.setIndex(ids);geometry.computeVertexNormals();
 const base=mesh(geometry,surface(geometry,PLAY_CHIPS),0,0,0,stage);
 base.userData.road=5;base.userData.softStarterSurface=true;base.name='Playground wood chips at the Municipal junction';
 return base;
}
export function mountPlayground(T,{stage,world,heightAt,mesh,box,blockers}){
 const put=(id,name)=>{const g=new T.Group(),[x,z]=world(...PLAYGROUND_POS[id]);g.name=name;g.position.set(x,heightAt(x,z)+FLUSH_BORDER_LIFT,z);stage.add(g);g.rotation.y=PLAYGROUND_ROTATION;g.scale.setScalar(PLAYGROUND_SCALE[id]);return g;};
 const fir='#214948',rail='#2d4642',metal='#354649',post='#624c38',nails='#9d937a';
 const pipe=(g,a,b,r,c)=>{
  const start=new T.Vector3(...a),end=new T.Vector3(...b),d=end.clone().sub(start);
  const o=mesh(new T.CylinderGeometry(r,r,d.length(),8),c,...start.lerp(end,.5).toArray(),g);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;
 };
 const tube=(g,pts,r,c)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),pts.length*3,r,7),c,0,0,0,g);
 const slide=put('slide','Playground dark teal wave slide');
 const track=q=>[.48*Math.sin(q*Math.PI*.88)**2,.19+2.87*(1-q*q*(3-2*q)),.15+q*2.50];
 const points=[],idx=[],edges=[[],[]],n=26,row=6;
 for(let j=0;j<=n;j++){
  const q=j/n,[x,y,z]=track(q);
  for(let i=0;i<=row;i++){
   const u=2*i/row-1,rim=Math.abs(u),shelf=.16*rim**5*(.80+.25*Math.sin(Math.PI*q));
   points.push(x+u*(.32+.065*q),y+shelf,z);
   if(i===0||i===row)edges[i===0?0:1].push([x+u*(.32+.065*q),y+shelf,z]);
   if(j&&i){const a=j*(row+1)+i;idx.push(a,a-1,a-row-1,a-1,a-row-2,a-row-1);}
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx);g.computeVertexNormals();
 mesh(g,new T.MeshStandardMaterial({color:fir,roughness:.52,side:T.DoubleSide}),0,0,0,slide);
 slide.children.at(-1).name='Curved U-channel slide';slide.children.at(-1).userData.softVaultSurface=true;
 for(const edge of edges)tube(slide,edge,.043,'#39625a');
 for(const x of [-.39,.39])for(const z of [-.61,.13])pipe(slide,[x,-.14,z],[x,3.78,z],.057,post);
 box(.87,.12,.80,'#5d4a35',0,2.99,-.23,slide);
 for(const x of [-.37,.37]){
  pipe(slide,[x,.09,-2.31],[x,3.0,-.61],.057,post);
  pipe(slide,[x,.69,-2.22],[x,3.53,-.62],.037,rail);
  pipe(slide,[x,1.61,-1.42],[x,2.01,-1.42],.035,rail);
  pipe(slide,[x,3.54,-.58],[x,3.54,.13],.039,rail);
 }
 for(let i=0;i<10;i++){const q=(i+1)/11;box(.79,.067,.21,'#68543e',0,.12+2.80*q,-2.32+1.68*q,slide);}
 const swings=put('swings','Playground four-seat swings');
 const poleTop=2.66;
 for(const x of [-2.37,0,2.37]){pipe(swings,[x,-.17,0],[x,poleTop+.055,0],.087,post);box(.14,.091,.15,nails,x,poleTop-.12,0,swings);}
 pipe(swings,[-2.43,poleTop,0],[2.43,poleTop,0],.052,fir);
 for(const x of [-1.83,-.57,.57,1.83]){
  for(const sign of [-1,1])pipe(swings,[x+sign*.26,.57,.02],[x+sign*.25,poleTop-.05,0],.014,'#7e847e');
  tube(swings,[[x-.25,.60,.015],[x-.13,.48,.02],[x+.13,.48,.02],[x+.25,.60,.015]],.066,'#29423c').name='Dark-green curved swing seat';
 }
 const spinner=put('spinner','Green playground roundabout');
 mesh(new T.CylinderGeometry(.24,.29,.48,10),'#34443a',0,.20,0,spinner);
 mesh(new T.CylinderGeometry(.93,.93,.105,22),'#a0a998',0,.43,0,spinner).name='Low round spinning deck';
 mesh(new T.TorusGeometry(.90,.040,7,28),'#234c46',0,.49,0,spinner).rotation.x=Math.PI/2;
 for(let a=0;a<6;a++){
  const theta=a*Math.PI/3,px=Math.cos(theta),pz=Math.sin(theta),tx=-pz,tz=px;
  const verts=[[.51*px,.51,.51*pz],[.57*px-.14*tx,.87,.57*pz-.14*tz],[.67*px,.98,.67*pz],[.57*px+.14*tx,.87,.57*pz+.14*tz],[.51*px,.51,.51*pz]];
  tube(spinner,verts,.043,'#275849');
  const seat=box(.37,.074,.16,'#43604e',.68*px,.59,.68*pz,spinner);seat.rotation.y=-theta+Math.PI/2;
 }
 // Keep the timber visibly embedded, without a raised wooden curb.
 const edging=new T.Group();edging.name='Wood chip bed border';stage.add(edging);
 const edgePath=[[409,501],[555,501],[555,450],[409,450],[409,501]];
 for(let i=1;i<edgePath.length;i++){
  const A=edgePath[i-1],B=edgePath[i],n=Math.ceil(Math.hypot(A[0]-B[0],A[1]-B[1])/10);
  for(let j=0;j<n;j++){
   const a=groundPoint(...A.map((v,k)=>v+(B[k]-v)*j/n)),b=groundPoint(...A.map((v,k)=>v+(B[k]-v)*(j+1)/n));
   const mid=(a[0]+b[0])/2;
   const [x,z]=world(mid-(mid>=PLAYGROUND_PLOT.u+PLAYGROUND_PLOT.w-1e-4?.48:0),(a[1]+b[1])/2),y=heightAt(x,z)+FLUSH_BORDER_LIFT-.013;
   const board=box(Math.hypot(b[0]-a[0],b[1]-a[1])*.12,.040,.105,'#907451',x,y,z,edging);
   board.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);
  }
 }
 for(const [key,w,d] of [['swings',40,10],['slide',10,41],['spinner',16,16]]){
  const [u,v]=PLAYGROUND_POS[key],s=PLAYGROUND_SCALE[key];blockers.push([u-w*s/2,v-d*s/2,w*s,d*s,PLAYGROUND_ROTATION]);
 }
 return {slide,swings,spinner};
}
