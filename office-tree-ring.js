import {FLUSH_BORDER_LIFT} from './main-street-grade.js?v=200';
// Keep the surveyed granite, flagstone and boulder, but do not instantiate
// the office tree the owner marked for removal. This site is static.
export const OFFICE_GRANITE='#aa947a';
export const OFFICE_TREE_RING=Object.freeze({
 removedTree:[515,371], ring:[517.5,371], spread:[1.10,.88],
 inRing:[522,372.1],
});
export function mountOfficeTreeRing(T,{stage,world,heightAt,mesh,surface,blockers,scale}){
 const {ring,spread,inRing}=OFFICE_TREE_RING;
 const [cx,cz]=world(...ring);
 const n=48,verts=[],tri=[];
 const rim=a=>1+.044*Math.sin(a*3+.7)+.037*Math.sin(a*7-.3);
 const outline=(a,k=1)=>[cx+Math.cos(a)*spread[0]*rim(a)*k,cz+Math.sin(a)*spread[1]*rim(a)*k];
 for(let j=0;j<=4;j++)for(let i=0;i<=n;i++){
  const [x,z]=outline(i/n*Math.PI*2,j/4);
  verts.push(x,heightAt(x,z)+FLUSH_BORDER_LIFT+.0015,z);
  if(j<4&&i<n){const a=j*(n+1)+i,b=a+n+1;tri.push(a,a+1,b,a+1,b+1,b);}
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(tri);g.computeVertexNormals();
 const fill=mesh(g,surface(g,OFFICE_GRANITE),0,0,0);
 fill.name='Rotten granite ring at the office tree';fill.userData.road=7;fill.userData.softStarterSurface=true;
 for(let i=0;i<17;i++){
  const a=2*Math.PI*(i+.27)/17,[x,z]=outline(a),r=.13+.031*(1+Math.sin(i*3.83));
  const stone=mesh(new T.DodecahedronGeometry(r,0),['#a69f8e','#b3aa99','#bdb4a5','#8e897e'][i%4],x,heightAt(x,z)+FLUSH_BORDER_LIFT-.013,z);
  stone.name='Low irregular flagstone edging around office tree';
  stone.scale.set(1.13+Math.sin(i*2.3)*.14,.19,.61+Math.cos(i*2.1)*.16);
  stone.rotation.y=-a+Math.PI*.5+.29*Math.sin(i*3.0);
 }
 function obstacle([u,v],rx,rz){blockers.push([u-rx/scale,v-rz/scale,2*rx/scale,2*rz/scale]);}
 for(const [i,uv] of [inRing].entries()){
  const [x,z]=world(...uv),[sx,sy,sz]=i?[.69,.60,.59]:[.53,.38,.42];
  const geom=new T.IcosahedronGeometry(1,1),p=geom.attributes.position;
  const rgb=[],c=new T.Color();
  for(let j=0;j<p.count;j++){
   const a=p.getX(j),b=p.getY(j),d=p.getZ(j),noise=.92+.09*Math.sin(9*a+4*b+7*d);
   p.setXYZ(j,a*noise,(.92+.09*Math.sin(6*a+5*d))*b,d*noise);
   c.setHex(i?0x8d8b7a:0x9a8f83).multiplyScalar(.89+.21*Math.sin(a*17+d*9+b*27)**2);
   rgb.push(c.r,c.g,c.b);
  }
  geom.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geom.computeVertexNormals();
  const rock=mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:.97}),x,heightAt(x,z)+(i?.42:.30),z);
  rock.scale.set(sx,sy,sz);rock.rotation.y=i?-.71:.39;
  rock.name=i?'Large office boulder across the path':'Large boulder inside the office tree ring';
  rock.userData.softVertexPaint=true;rock.userData.softStarterSurface=true;
  obstacle(uv,sx*.83,sz*.84);
 }
 return {fill};
}
