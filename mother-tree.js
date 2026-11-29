// Old lakeshore pine, built from Cliff's east-facing original and his roof angle.
// Local east is -X; negative Z is the right of the east-facing camera.
export const MOTHER_STEMS=[
 [[0,0,0],[.06,1.7,.04],[-.05,4.15,.15],[-.20,6.9,.31],[.12,9.35,.56],[.24,12.7,1.03],[.18,15.42,1.44],[-.10,17.12,1.29]],
 [[-.05,4.15,.15],[-.14,5.25,-.66],[-.35,7.3,-1.70],[-.19,10.4,-2.62],[.39,13.7,-3.00],[.92,15.65,-3.76]],
 [[-.20,6.9,.31],[.27,8.35,1.28],[.60,10.06,2.43],[.34,12.04,3.63],[.43,14.02,4.10]],
];
const RADII=[[.67,.54,.46,.36,.28,.19,.10,.023],[.28,.26,.20,.15,.095,.024],[.22,.19,.14,.085,.021]];
// Explicit elevation and reach per branch: varied gaps and forks rather than rings.
const LIMBS=[
 [0,2,.51,[-2.0,.75,4.6],.21],[0,2,.88,[1.60,.47,-4.60],.185],
 [0,3,.37,[-1.0,.85,6.2],.215],[1,1,.88,[-2.42,.37,-5.8],.181],
 [0,3,.78,[3.30,.62,2.40],.166],[1,2,.51,[.25,1.6,-7.2],.175],
 [0,4,.02,[-2.56,.53,-2.25],.177],[2,1,.53,[1.0,.58,6.1],.154],
 [0,4,.42,[-.32,1.1,5.95],.174],[1,3,.17,[2.2,.98,-7.35],.151],
 [0,4,.84,[3.03,.75,-3.3],.159],[2,2,.55,[-1.8,.72,6.65],.134],
 [1,3,.73,[-1.86,1.48,-7.05],.137],[0,5,.13,[-2.32,1.20,2.8],.119],
 [0,5,.47,[2.4,1.84,3.75],.121],[2,3,.47,[.82,1.58,5.59],.104],
 [1,4,.28,[1.94,1.28,-6.44],.104],[0,5,.81,[-1.19,1.38,4.60],.108],
 [1,4,.71,[-.30,1.19,-5.3],.085],[0,6,.1,[1.95,1.45,-1.30],.084],
 [0,6,.46,[-.87,.90,3.22],.069],[0,6,.73,[.98,.83,.30],.058],
];
export function makeMotherTree(T,mesh,group){
 const bark=['#4c4438','#544735','#605141','#403b32'],pine=['#294936','#35543b','#3b5940','#415e43','#47654b'];
 const v=a=>new T.Vector3(...a), up=new T.Vector3(0,1,0);
 function twig(a,b,r0,r1,shade,name,sides=7){
  const d=b.clone().sub(a),m=a.clone().lerp(b,.5);
  const o=mesh(new T.CylinderGeometry(r1,r0,d.length()+r1*.22,sides),shade,m.x,m.y,m.z,group);
  o.quaternion.setFromUnitVectors(up,d.normalize());o.name=name;o.userData.softStarterSurface=true;return o;
 }
 MOTHER_STEMS.forEach((stem,j)=>stem.slice(1).forEach((b,i)=>twig(v(stem[i]),v(b),RADII[j][i],RADII[j][i+1],bark[(i+j)%3],j?'Mother Tree fork':'Mother Tree leader',11)));
 for(let j=0;j<7;j++){
  const a=j*2.40,r=.69+.13*(j%3);
  twig(v([Math.cos(a)*r,-.07,Math.sin(a)*r]),v([Math.cos(a)*.27,.64,Math.sin(a)*.27]),.09,.20,bark[j%4],'Mother Tree root flare');
 }
 // Narrow angled bark seams give the massive low trunk scale without texture assets.
 for(let j=0;j<16;j++){
  const a=j*2.39996,y=.15+(j%5)*.55,r=.66-y*.074,c=Math.cos(a),s=Math.sin(a);
  twig(v([c*r,y,s*r]),v([c*(r-.065)+.035,y+.68+(j%4)*.16,s*(r-.065)+.04]),.033,.015,bark[j%2?2:3],'Mother Tree bark furrow',4);
 }
 // Uneven pointed needles grouped along several offshoots per bough. Silhouette
 // comes from taper and spacing, never from stacked huge spheres or cones.
 const tuftGeo=new T.IcosahedronGeometry(1,0);
 const positions=tuftGeo.attributes.position;
 for(let k=0;k<positions.count;k++){
  const x=positions.getX(k),y=positions.getY(k),z=positions.getZ(k),p=Math.sin(x*91+y*57+z*32)*.085+1;
  positions.setXYZ(k,x*p,y*p,z*p);
 }
 tuftGeo.computeVertexNormals();
 LIMBS.forEach(([j,s,part,[x,dy,z],r],i)=>{
  const stem=MOTHER_STEMS[j],a=v(stem[s]).lerp(v(stem[s+1]),part);
  const tip=v([x,a.y+dy,z]),d=tip.clone().sub(a),mid=a.clone().addScaledVector(d,.48),upper=a.clone().addScaledVector(d,.77);
  mid.y-=.15+(i%3)*.14;upper.y-=.13;
  const name='Mother Tree tapered bough';
  twig(a,mid,r,r*.52,bark[i%3],name);twig(mid,upper,r*.54,r*.24,bark[i%3],name);twig(upper,tip,r*.25,.014,bark[(i+1)%3],name);
  const flat=new T.Vector3(d.x,0,d.z).normalize(),flank=new T.Vector3(-flat.z,0,flat.x);
  for(let k=0;k<7;k++){
   const t=.34+k*.105,p=t<.48?a.clone().lerp(mid,t/.48):mid.clone().lerp(tip,(t-.48)/.52);
   const reach=(.44+(.18*((i+k)%4)))*(1.22-t*.51),b=p.clone().addScaledVector(flat,.51+(.09*(i%3))).addScaledVector(flank,(k%2?-1:1)*reach);
   b.y+=.16+.085*((i*3+k)%4);
   twig(p,b,r*(.25-.13*t),.009,bark[i%4],'Mother Tree needle twig',5);
   for(let n=0;n<3;n++){
    const pos=p.clone().lerp(b,.41+n*.34).addScaledVector(flat,n*.24);
    pos.y+=.12+.14*Math.sin(i*11+k*7+n*3);
    const o=mesh(tuftGeo,pine[(i*3+k+n)%pine.length],pos.x,pos.y,pos.z,group);
    const size=(1.04-t*.37)*(.89+(i%4)*.101);
    o.scale.set(size*(1.19-n*.17),size*(.49+n*.044),size*(.75-n*.14));
    o.rotation.y=-Math.atan2(flat.z,flat.x)+(k%2?-.38:.47);
    o.rotation.z=.08+.12*Math.sin(i*3+k);o.name='Mother Tree irregular needle spray';
    o.userData.softStarterSurface=true;
   }
  }
  // Dense inner sprays sit above and around forks, retaining the irregular
  // old-pine profile and open lower trunk instead of a single solid sphere.
  for(const [k,t] of [.48,.61,.74,.87].entries()){
   const p=a.clone().lerp(tip,t).addScaledVector(flank,(k%2?1:-1)*(.36+(i%3)*.16));
   p.y+=.25+.38*Math.sin(k*1.2+i*.76)**2;
   const o=mesh(tuftGeo,pine[(i+k+2)%pine.length],p.x,p.y,p.z,group),q=.70+.18*(i%4);
   o.scale.set(1.26*q,.59*q,.82*q);o.rotation.y=-Math.atan2(flat.z,flat.x)+.25*k;o.rotation.z=-.13+.18*Math.sin(i+k);
   o.name='Mother Tree inner needle spray';o.userData.softStarterSurface=true;
  }
 });
}
