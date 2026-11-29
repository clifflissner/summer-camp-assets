import {whiteUV} from './white-layout.js?v=210';

// Photos 33 and 36 fix the side of Tri Cabin and the relationship to the
// field. This is a photo-estimated map position, not a survey coordinate.
export const COLT_TOWER=Object.freeze({uv:Object.freeze(whiteUV(787,742)),height:15.24,footprint:3.35});
export function mountColtTower(T,{stage,box,mesh,groundPoint,blockers,scale}){
 const {uv,height,footprint}=COLT_TOWER, [u,v]=uv;
 const tower=new T.Group();tower.name='Colt Village climbing tower';tower.userData.staticWorld=true;
 tower.position.copy(groundPoint(u,v));stage.add(tower);
 const bodyHeight=height-.88,p=[],col=[],indices=[];
 const n=12,rows=26,palette=[0xb8b8b1,0xc3c3bb,0xb3b5af,0xc0bfba].map(c=>new T.Color(c));
 for(let j=0;j<=rows;j++)for(let i=0;i<=n;i++){
  const q=j/rows,a=i/n*Math.PI*2;
  const radius=(1.36-.35*q)*(1+.037*Math.cos(i*2.6+1.3*j));
  const x=Math.cos(a),z=Math.sin(a),s=1/Math.max(Math.abs(x),Math.abs(z));
  p.push(x*s*radius,q*bodyHeight,z*s*radius);
  col.push(...palette[(i%12*3+j*7+Math.floor(j/3))%palette.length].toArray());
  if(i<n&&j<rows){const k=j*(n+1)+i,b=k+n+1;indices.push(k,k+1,b,b,k+1,b+1);}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(indices);geo.computeVertexNormals();
 const material=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.97,side:T.DoubleSide});
 const wall=mesh(geo,material,0,0,0,tower);
 wall.name='Pale cast-stone vertical climbing wall';wall.userData.softVertexPaint=true;wall.userData.softClip=true;
 wall.userData.weatherWetSurface=.5;wall.castShadow=true;wall.receiveShadow=true;
 // Shallow relief, combined into one mesh for tablet performance.
 const relief=new T.IcosahedronGeometry(1,0),a=relief.attributes.position,pp=[],cc=[];
 const shades=[0xc7c6be,0xccccc5,0xbfc0ba,0xb5b7b1].map(c=>new T.Color(c));
 for(let face=0;face<4;face++)for(let j=0;j<25;j++)for(let i=0;i<3;i++){
  const key=face*13+j*11+i*16,y=.32+j*.547+.10*Math.sin(key*2.1);
  const radius=1.36-.35*y/bodyHeight,offset=(i-1)*radius*.61+.08*Math.sin(key);
  const depth=radius-.035,sz=.17+.083*(.5+.5*Math.sin(key*1.386)),sx=.32+.081*Math.cos(key*.67);
  for(let k=0;k<a.count;k++){
   const h=offset+a.getX(k)*sx,Y=y+a.getY(k)*sz,d=depth+a.getZ(k)*(.10+.025*Math.sin(key));
   pp.push(...[[h,Y,d],[d,Y,-h],[-h,Y,-d],[-d,Y,h]][face]);
   cc.push(...shades[key%shades.length].toArray());
  }
 }
 relief.dispose();
 const reliefMesh=new T.BufferGeometry();
 reliefMesh.setAttribute('position',new T.Float32BufferAttribute(pp,3));reliefMesh.setAttribute('color',new T.Float32BufferAttribute(cc,3));reliefMesh.computeVertexNormals();
 const stone=mesh(reliefMesh,material,0,0,0,tower);stone.name='Cast-stone shallow climbing texture';stone.userData.softVertexPaint=true;stone.userData.softClip=true;
 box(footprint,.13,footprint,'#ada493',0,.055,0,tower).name='Climbing tower square footing';
 box(2.20,.18,2.20,'#87938f',0,bodyHeight+.05,0,tower).name='Tower top deck';
 // Flat platform and the open gray railing visible in both reference views.
 for(const x of [-1,1])for(const z of [-1,1]){
  box(.075,.87,.075,'#636e70',x,bodyHeight+.44,z,tower).name='Tower rail upright';
 }
 for(const x of [-1,1])box(.07,.06,2.06,'#636e70',x,bodyHeight+.85,0,tower).name='Tower side rail';
 for(const z of [-1,1]){
  box(2.06,.06,.06,'#636e70',0,bodyHeight+.85,z,tower).name='Tower top rail';
  box(2.06,.042,.047,'#81898a',0,bodyHeight+.54,z,tower).name='Tower middle rail';
 }
 const half=footprint/(2*scale);
 blockers.push([u-half,v-half,half*2,half*2]);
 return tower;
}
