import {MAIN_STREET_FENCE_U,mainStreetSurfaceSpan} from './municipal-junction.js?v=209';
import {MAIN_STREET_LIFT} from './main-street-grade.js?v=200';
export const MAIN_STREET_CHIP_COLOR='#a78a6b';
// The three recent additions were called out on the next playtest.
export const PHOTO_STREET_TREES=Object.freeze([]);
const stoneRows=[
 // v, offset outside the lane, width, height, depth and yaw
 [324,.80,.61,.55,-.31],[342,.66,.49,.49,.46],
 [354,.55,.42,.45,-.58],[383,.47,.35,.36,.91],
 [417,.42,.34,.40,.23],
];
export const PHOTO_STREET_ROCKS=Object.freeze(stoneRows.map(([v,...shape])=>Object.freeze([MAIN_STREET_FENCE_U+5.8,v,...shape])));
const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t);};
export function streetPhotoVerges(){
 const out=[];
 // Leaf litter at the west storefronts. A faded edge allows the existing
 // mixed moss/grass/soil patch left of the bakery to read at the very front.
 const west=[];
 for(let v=307;v<=540;v+=2){
  const [ ,edge]=mainStreetSurfaceSpan(v);
  const far=Math.max(edge+15,Math.min(704,704-35*Math.exp(-((v-321)**2)/580)));
  west.push([v,edge-.55+.32*Math.sin(v*.16),far]);
 }
 out.push({name:'Photo-aligned wood chips along the bakery shoulder',rows:west,
  fade:(v,u)=>ease(Math.min((v-307)/31,(539-v)/33,u*28,(1-u)*9))});
 return out;
}
export function mountMainStreetPhoto(T,{stage,world,heightAt,mesh,blockers,scale}){
 const trees=[],stones=[];
 const block=(u,z,rx,rz)=>blockers.push([u-rx/scale,z-rz/scale,rx*2/scale,rz*2/scale]);
 for(const [i,[u,row,sx,sy,sz,yaw]] of PHOTO_STREET_ROCKS.entries()){
  const [x,z]=world(u,row),g=new T.DodecahedronGeometry(1,1),p=g.attributes.position,colors=[];
  const c=new T.Color(),pigment=['#858988','#777b79','#8b8c88','#777e7e','#808683'][i];
  for(let j=0;j<p.count;j++){
   const a=p.getX(j),b=p.getY(j),d=p.getZ(j),n=.93+.09*Math.sin(8*a+4*b+7*d);
   p.setXYZ(j,a*n,b*(.92+.08*Math.sin(6*a+4*d)),d*n);
   const vein=Math.max(0,1-14*Math.abs(Math.sin(a*3.5+b*7.4+d*4.7)));
   c.set(pigment).multiplyScalar(.86+.18*Math.sin(7*a-6*b+9*d)**2+.19*vein);
   colors.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  const rock=mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.96}),x,heightAt(x,z)+MAIN_STREET_LIFT+sy*.48,z,stage);
  rock.name='Main Street photo roadside boulder '+(i+1);rock.rotation.y=yaw;rock.scale.set(sx,sy,sz);rock.userData.softVertexPaint=true;stones.push(rock);
  block(u,row,sx*.81,sz*.85);
 }
 return {trees,stones};
}
