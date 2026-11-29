import {makeChippinJail} from './crc-jail.js?v=1';
import {paintedWood} from './painted-wood.js';
import {makeBeckeryFrontSign} from './room-art/beckery-front-sign.js';
import {mountStorefrontSign,OFFICE_ROOF} from './crc-storefront-signs.js';
import * as T from 'three';
import {CAMPUS_WALL,streetWall} from './street-palette.js';
import {devChairLocal,devHouseDeckDatum,DEV_DECK,DEV_LATTICE_HEIGHT,DEV_ROOF_DORMERS,DEV_NORTH_STAIRS,devNorthApproach} from './dev-lake-landing.js?v=four-north-steps1';
import {RESTAURANT_STEPS,CENTRAL_DOOR_OFFSET,CIVIC_DOOR_OFFSET,CIVIC_RAMP,CIVIC_NORTH,civicNorthLayout,BUILDINGS,SCALE,world,heightAt} from './layout.js?v=art39-north-deck';
// Rebuilt from Cliff's private original photographs. No original pixels are shipped.
// Lot footprint/compass/entry routing remain controlled by layout.js.
export const BLACK_NP_SIDING='#373a3b';
export const PHOTO_BUILDINGS=Object.freeze(['campus','civic','witch','beckery','central','refresh','apartment','gold','gear','theater','restaurant','dev','adler','animal-hospital','farmers-market','white-apts-pasture','white-apts-woods','white-apts-gold','shared']);
export const PHOTO_EVIDENCE=Object.freeze({
 campus:['IMG_2132.jpeg','IMG_2133(1).jpeg','IMG_3758.jpeg','IMG_5616.jpeg','IMG_8656.jpeg','IMG_5015.jpeg'],
 civic:['IMG_2127(1).jpeg','IMG_6059.jpeg','IMG_1433.jpeg','IMG_7167.jpeg'],witch:['IMG_2130(1).jpeg','IMG_0430.jpeg'],
 beckery:['IMG_0392(1).jpeg','IMG_7440.jpeg'],central:['IMG_0392.jpeg'],refresh:['IMG_1214.jpeg'],gold:['IMG_7006.jpeg','IMG_6754.jpeg'],gear:['IMG_7006.jpeg','IMG_6754.jpeg'],
 apartment:['IMG_2665.jpeg','IMG_8763.jpeg'],
 theater:['IMG_2136.jpeg','IMG_7923.jpeg'],restaurant:['IMG_2137.jpeg','IMG_7923.jpeg','IMG_6683.jpeg'],dev:['IMG_2128.jpeg','IMG_0422.jpeg','IMG_8730.jpeg','5B8DA5BB-340B-47D1-A97B-36DCE351A86C_1_102_o.jpeg'],
 adler:['IMG_1384.jpeg','IMG_9439.jpeg','IMG_5021.jpeg','IMG_5020.jpeg'],
 'animal-hospital':['IMG_8336.jpeg','IMG_4296.jpeg','IMG_2659.jpeg'],
 'farmers-market':['View recent photos(6).jpeg','Screenshot 2026-11-24 at 9.45.09 AM.jpeg'],
 'white-apts-pasture':['IMG_6219.jpeg','IMG_6713.jpeg','IMG_1765.jpeg','IMG_0096.jpeg'],
 'white-apts-woods':['IMG_2660.jpeg','IMG_4475.jpeg','6E0D3238-86DA-4925-A75A-7C29F380D71D.jpeg'],
 'white-apts-gold':['IMG_4475.jpeg','6E0D3238-86DA-4925-A75A-7C29F380D71D.jpeg'],
 shared:['IMG_2946.jpeg','View recent photos(7).jpeg']
});
export function photoBuilding({id,name,W,D,group,box,mesh,label,PORCH,CAMPUS_DORMERS}){
 if(id==='jail'){makeChippinJail(T,{group,W,D,box,mesh,label});return true;}
 if(!PHOTO_BUILDINGS.includes(id))return false;
 group.userData.photoEvidence=PHOTO_EVIDENCE[id];
 group.userData.photoBuilt=true;
 const white='#e7e5d8',red=CAMPUS_WALL.body,redLight=CAMPUS_WALL.battens,redDark=CAMPUS_WALL.seams,glass='#344b4c',F=D/2;
 const B=(w,h,d,c,x,y,z,p=group)=>box(w,h,d,c,x,y,z,p);
 const M=(g,c,x,y,z,p=group)=>mesh(g,c,x,y,z,p);
 const G=(x=0,y=0,z=0,yaw=0,p=group)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=yaw;p.add(g);return g;};
 function beam(a,b,width,color,p=group){const q=new T.Vector3(...a),r=new T.Vector3(...b),v=r.clone().sub(q),o=B(width,v.length(),width,color,...q.add(r).multiplyScalar(.5).toArray(),p);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;}
 function segmentRake(o){
  const {width,height,depth}=o.geometry.parameters;if(!o.userData.sharedGeometry)o.geometry.dispose();
  delete o.userData.sharedGeometry;
  o.geometry=new T.BoxGeometry(width,height,depth,Math.ceil(width/.28),Math.ceil(height/.28),1);
  o.userData.softInk=true;o.userData.softDepthBias=.22;return o;
 }
 function gable(w,rise,y,z,color,p=group){
  // Tessellate the elevation so the painter fallback cannot sort one huge
  // triangle over upper windows or the entrance.
  const positions=[],n=Math.max(3,Math.ceil(rise/.45));
  for(let j=0;j<n;j++){
   const y0=rise*j/n,y1=rise*(j+1)/n,a=w/2*(1-j/n),b=w/2*(1-(j+1)/n);
   const seg=Math.max(1,Math.ceil(2*a/.65));
   for(let i=0;i<seg;i++){
    const x0=-a+2*a*i/seg,x1=-a+2*a*(i+1)/seg,q0=-b+2*b*i/seg,q1=-b+2*b*(i+1)/seg;
    positions.push(x0,y0,0,x1,y0,0,q0,y1,0,x1,y0,0,q1,y1,0,q0,y1,0);
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.computeVertexNormals();
  const mat=new T.MeshStandardMaterial({color,roughness:1,side:T.DoubleSide});const o=M(geo,mat,0,y,z,p);o.userData.softInk=true;o.userData.softDepthBias=-.45;o.userData.softStarterSurface=true;return o;
 }
 function siding(w,h,d,p=group,color=red,horizontal=false,skipWest=false){
  const first=p.children.length,carve=color===red?redDark:'#'+new T.Color(color).offsetHSL(0,0,-.10).getHexString(), batten=color===red?redLight:'#'+new T.Color(color).offsetHSL(0,0,-.045).getHexString();
  const bodyGeometry=new T.BoxGeometry(w,h,d,Math.ceil(w/1.4),Math.ceil(h/1.1),Math.ceil(d/1.4));
  if(skipWest){
   const omit=bodyGeometry.groups.find(g=>g.materialIndex===0);
   bodyGeometry.setIndex(Array.from(bodyGeometry.index.array).slice(omit.start+omit.count));bodyGeometry.clearGroups();
   // The Canvas renderer batches pairs of triangles only for intact boxes.
   bodyGeometry.type='BufferGeometry';
  }
  const body=M(bodyGeometry,['civic','gold','dev'].includes(id)?paintedWood(T,color,horizontal):color,0,h/2,0,p);body.name='Photo siding body';
  for(const f of [-1,1]){
   const side=G(0,0,f*d/2,f===-1?Math.PI:0,p);
   if(horizontal&&!(skipWest&&f===1)){const n=Math.ceil(w/1.3);for(let y=.10;y<h;y+=.25)for(let i=0;i<n;i++)B(w/n,.035,.045,carve,-w/2+(i+.5)*w/n,y,.022,side);}
   else if(!horizontal)for(let x=-w/2+.12;x<w/2;x+=.29){const reach=id==='civic'?h-.105:h;B(.027,reach,.055,batten,x,reach/2,.024,side);}
   if(skipWest&&f===1)continue;
   const end=G(f*w/2,0,0,f*Math.PI/2,p);
   if(horizontal){const n=Math.ceil(d/1.3);for(let y=.10;y<h;y+=.25)for(let i=0;i<n;i++)B(d/n,.035,.045,carve,-d/2+(i+.5)*d/n,y,.022,end);}
   else for(let x=-d/2+.12;x<d/2;x+=.29){const reach=id==='civic'?h-.105:h;B(.027,reach,.055,batten,x,reach/2,.024,end);}
  }
  for(const o of p.children.slice(first))o.traverse(q=>{if(q.isMesh){q.userData.softInk=true;q.userData.softDepthBias=q===body?-.68:-.34;q.userData.softStarterSurface=true;}});
 }
 // Layered shingle courses, staggered tabs, separate rakes and fascia. Real relief
 // remains visible in the canvas fallback rather than relying on a GPU-only map.
 function roof(w,d,y,rise,color='#515d4d',trim=white,p=group,closed=true,gableColor=red,shingled=false){
  const rw=w+.42,rd=d+.48,L=Math.hypot(rw/2,rise),pitch=Math.atan2(rise,rw/2);
  if(closed)for(const f of [-1,1])gable(w,rise,y,f*d/2,gableColor,p);
  for(const f of [-1,1]){
   const finish=typeof color==='string'?color:color[f];
   const slab=id==='civic'||id==='dev'?M(new T.BoxGeometry(L,.11,rd,Math.ceil(L/.72),1,Math.ceil(rd/.62)),finish,f*rw/4,y+rise/2,0,p):B(L,.11,rd,finish,f*rw/4,y+rise/2,0,p);slab.rotation.z=-f*pitch;
   slab.name='Pitched roof slope';slab.userData.roofFace=f;slab.userData.roofFinish=finish;
   if(id==='dev'){slab.userData.softInk=true;slab.userData.softDepthBias=-.04;slab.userData.softStarterSurface=true;}
   const rows=Math.ceil(L/(shingled?id==='dev'&&f===1?.165:.24:.25)), shades=(shingled?id==='dev'&&f===1?[-.019,.007,-.008,.019]:[-.043,.004,-.020,.032]:[-.018,.008,-.032,.025]).map(v=>'#'+new T.Color(finish).offsetHSL(0,0,v).getHexString());
   if(shingled){
    const tiles=shades.map(()=>[]), w=id==='dev'&&f===1?.39:.70, step=L/rows, nrm=.075;
    const point=(along,z)=>[f*(rw/2*along/L+nrm*Math.sin(pitch)),y+rise*(1-along/L)+nrm*Math.cos(pitch),z];
    for(let i=0;i<rows;i++){
     const a=i*step+.013,b=(i+1)*step-.010;let col=0;
     for(let z=-rd/2-(i%2)*w/2;z<rd/2;z+=w,col++){
      const l=Math.max(-rd/2,z)+.012,r=Math.min(rd/2,z+w)-.012;if(r-l<.022)continue;
      const p0=point(a,l),p1=point(a,r),p2=point(b,l),p3=point(b,r);
      const tris=f===1?[p0,p1,p2,p1,p3,p2]:[p0,p2,p1,p1,p2,p3];
      tiles[(i+3*col+f+4)%shades.length].push(...tris.flat());
     }
    }
    for(const [i,vertices] of tiles.entries()){
     const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.computeVertexNormals();
     const o=M(g,new T.MeshStandardMaterial({color:shades[i],roughness:.94}),0,0,0,p);
     o.name='Campus individual staggered shingles';o.userData.roofFace=f;o.userData.roofFinish=finish;o.userData.softInk=true;o.userData.softDepthBias=.10;
    }
   }else for(let i=0;i<rows;i++){
    const t=(i+.5)/rows,strip=B(L/rows+.012,.024,rd,shades[i%4],f*rw/2*t,y+rise*(1-t)+.065,0,p);strip.rotation.z=-f*pitch;
    for(let z=-rd/2+.25+(i%2)*.33;z<rd/2;z+=.95){const joint=B(L/rows*.83,.009,.014,'#354239',f*rw/2*t,y+rise*(1-t)+.082,z,p);joint.rotation.z=-f*pitch;}
   }
   for(const e of [-1,1]){const rake=B(L+.08,.17,.14,trim,f*rw/4,y+rise/2,e*rd/2,p);rake.rotation.z=-f*pitch;if((p.name==='Campus main pitched roof'&&e===-1)||(id==='beckery'&&shingled)||id==='civic'){segmentRake(rake).name='Continuous cream roof rake';if(id==='beckery')rake.userData.softDepthBias=.68;}}
   if(id==='civic')M(new T.BoxGeometry(.12,.20,rd,1,1,Math.ceil(rd/.48)),trim,f*(rw/2+.07),y-.028,0,p).name='Municipal uninterrupted eave fascia';
   else B(.14,.20,rd,trim,f*rw/2,y-.025,0,p);
  }
  B(.15,.10,rd,typeof color==='string'?color:'#71594b',0,y+rise+.065,0,p);
 }
 function window(w,h,x,y,z,p=group,cols=2,rows=1,trim=white){
  const first=p.children.length;
  B(w+.18,h+.18,.105,trim,x,y,z+.04,p).name='Photo exterior window frame';B(w,h,.045,'#1d302f',x,y,z+.108,p);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const pw=w/cols-.045,ph=h/rows-.045;B(pw,ph,.018,(i+j)%3===0?'#4d6566':glass,x-w/2+w*(i+.5)/cols,y-h/2+h*(j+.5)/rows,z+.14,p);
  }
  for(let i=1;i<cols;i++)B(.045,h,.034,trim,x-w/2+w*i/cols,y,z+.163,p);
  for(let j=1;j<rows;j++)B(w,.045,.034,trim,x,y-h/2+h*j/rows,z+.163,p);
  B(w+.27,.075,.23,trim,x,y-h/2-.10,z+.105,p);
  for(const o of p.children.slice(first)){o.userData.softInk=true;o.userData.softDepthBias=.28;}
 }
 function pictureWindow(w,h,x,y,z,p=group){
  const first=p.children.length,trim='#efeee4',pieces=[[-.355,.257],[0,.438],[.355,.257]];
  B(w+.18,h+.18,.105,trim,x,y,z+.04,p).name='Dev picture window casing';
  for(const [i,[cx,wide]] of pieces.entries())B(w*wide,h,.035,'#405451',x+cx*w,y,z+.109,p).name=i===1?'Dev wide center pane':'Dev narrow vertical sidelight';
  for(const side of [-1,1])B(.051,h+.03,.054,trim,x+side*w*.216,y,z+.14,p).name='Dev picture window vertical mullion';
  B(w+.24,.072,.19,trim,x,y-h/2-.09,z+.12,p);
  for(const o of p.children.slice(first)){o.userData.softInk=true;o.userData.softDepthBias=.36;}
 }
 function door(x,z,p=group,{width=1.28,height=2.52,double=false,solid=false,brown=false,screen=false,frameColor=null}={}){
  const threshold=G(x,0,z,0,p);threshold.name='Photo exterior door';const first=p.children.length;const frame=frameColor??(brown?'#594638':white);B(width+.19,height+.13,.12,frame,x,height/2,z+.045,p);
  const n=double?2:1;
  for(let i=0;i<n;i++){
   const dw=width/n-.045,xx=x-width/2+width*(i+.5)/n;B(dw,height-.09,.057,frame,xx,height/2,z+.12,p);
   if(!solid)window(dw-.19,screen?height-.31:height*.51,xx,screen?height*.50:height*.66,z+.14,p,screen?1:2,screen?2:3,frame);
   for(const yy of screen?[]:solid?[height*.24,height*.63,height*.89]:[height*.18]){
    B(dw-.17,solid?(yy>height*.8?.26:height*.27):height*.21,.025,brown?'#40372e':'#c8cbbf',xx,yy,z+.16,p);
    B(dw-.24,solid?(yy>height*.8?.20:height*.23):height*.17,.025,frame,xx,yy,z+.182,p);
   }
   B(.055,.055,.075,'#b79a59',xx+(i===0?1:-1)*(dw/2-.10),1.04,z+.21,p);
  }
  for(const o of p.children.slice(first)){o.userData.softInk=true;o.userData.softDepthBias=.28;}
 }
 function plaque(text,w,x,y,z,p=group,vertical=1){if(/^NP Apartment/i.test(text))return;const sign=label(text,w,x,y,z,p);sign.scale.y=vertical;sign.userData.softDecal=.08;}
 function sideWindows(side,positions,width=1.6,height=1.6,y=1.9,cols=2,rows=1,trim=white){const g=G(side*W/2,0,0,side*Math.PI/2);for(const t of positions)window(width,height,t,y,0,g,cols,rows,trim);}
 function vent(w,h,x,y,z,p=group){B(w+.14,h+.14,.08,white,x,y,z,p);B(w,h,.05,'#59615a',x,y,z+.06,p);for(let t=-h/2+.05;t<h/2;t+=.10)B(w,.035,.06,white,x,y+t,z+.10,p);}
 if(id==='dev'){
  const foundation=M(new T.BoxGeometry(W-.20,1.015,D-.12,Math.ceil(W/.55),2,Math.ceil(D/.55)),'#82775f',-.07,-.515,0,group);
  foundation.userData.softInk=true;foundation.userData.softDepthBias=-.4;
 }else if(id!=='refresh'&&id!=='civic'&&id!=='restaurant')B(W,.70,D,'#635f52',0,-.38,0);
 if(id==='campus'){
  const peak=W*1.13,bodyD=D-1.7;
  const mainRoof=G(0,0,-.85);mainRoof.name='Campus main pitched roof';roof(W,bodyD,0,peak,'#697c5c',white,mainRoof,false,red,true);
  // West entry is the small red vestibule, not a glazed generic triangle.
  const end=F-1.7;gable(W,peak,0,end,redDark);
  window(1.15,1.32,0,peak*.67,end,group,2,1);
  const bumpHeight=3.51,bumpPeak=.68,bumpW=W*.47;
  const vestibule=G(0,0,F-1.15);vestibule.name='Campus bathroom bump-out';
  siding(bumpW,bumpHeight,2.30,vestibule);roof(bumpW,2.3,bumpHeight,bumpPeak,'#697c5c',white,vestibule,true,red,true);
  door(0,1.15,vestibule,{width:1.17,height:2.52,screen:true});const opening=G(0,3.39,1.30,0,vestibule);opening.name='Campus bump-out upper opening';vent(.30,.49,0,0,0,opening);
  const sx=0,sy=peak-.36,anchor=F-1.73,arm=F+.61,R=.91,iron='#313a32';
  B(.19,.56,.09,iron,sx,sy,anchor+.06).name='Campus sign wall plate';
  const hinge=M(new T.CylinderGeometry(.08,.08,.29,12),iron,sx,sy,anchor+.17);
  hinge.name='Campus round sign wall hinge';
  B(.105,.11,arm-anchor+.25,iron,sx,sy,(arm+anchor+.25)/2).name='Campus sign projecting arm';
  beam([sx,sy+.23,anchor+.13],[sx,sy+.01,arm-.31],.052,iron);
  const signY=sy-R-.18;
  for(const dz of [-.38,.38])B(.054,.28,.054,iron,sx,sy-.15,arm+dz);
  const disc=M(new T.CylinderGeometry(R,R,.115,44), '#283e34',sx,signY,arm);disc.rotation.z=Math.PI/2;
  disc.name='Double-sided round Campus Store hanging sign';
  for(const a of [-1,1]){
   const face=label('Campus Store',R*2-.06,sx+a*.062,signY,arm,group,'campus-round');
   if(face?.rotation)face.rotation.y=a*Math.PI/2;
  }
  // White corner boards and handrails match the photographed west porch.
  for(const a of [-1,1])B(.13,bumpHeight,.13,white,a*bumpW/2,bumpHeight/2,F+.02);
  const {depth,run,top,rise,halfWidth,stepHalf,stepCenter}=PORCH;
  // IMG_5616, straight on: compact white landing, front guard, and
  // two visible lower treads off the right side of the viewer.
  for(let n=0;n<7;n++){
   const w=halfWidth*2/7;
   B(w-.012,.145,depth,white,-halfWidth+(n+.5)*w,-.0725,F+depth/2);
  }
  for(const a of [-halfWidth+.07,halfWidth-.07]){
   B(.13,.98,.13,white,a,.39,F+depth-.065);
   B(.12,top-.11,.12,white,a,-(top+.11)/2,F+.15);
  }
  B(.13,.96,.13,white,-halfWidth+.064,.39,F+.065);
  for(const y of [.35,.78]){
   B(halfWidth*2,.105,.115,white,0,y,F+depth-.065);
   B(.115,.105,depth,white,-halfWidth+.064,y,F+depth/2);
  }
  for(let i=0;i<PORCH.steps;i++){
   const ht=top-rise*(i+1);
   B(run,ht,stepHalf*2,'#d5d5c9',halfWidth+(i+.5)*run,-top+ht/2,F+stepCenter);
  }
  // Lake photo: warm cream mullions around blue/charcoal glass, and a
  // centered white storm door over its clearly solid white lower kick panel.
  const east=G(0,0,-F,Math.PI),gw=W*.87,gh=peak*.925,cream='#d6c6a6',doorWhite='#e7e9dd';
  east.name='Campus lake glass gable';
  // Close the real see-through gap between the glazing's smaller pitched
  // perimeter and the roof rake. These narrow returns meet the underside
  // of the roof and lap behind the existing frame, never across a pane.
  const returns=[],bands=Math.ceil(peak/.41),outer=(y)=>(W+.42)/2*(1-y/peak),
   inner=(y)=>Math.max(0,gw/2*(1-Math.max(0,y-.03)/gh)-.045),returnZ=.041;
  for(const side of [-1,1])for(let j=0;j<bands;j++){
   const y0=j*peak/bands,y1=(j+1)*peak/bands;
   const a=side*inner(y0),b=side*outer(y0),c=side*inner(y1),d=side*outer(y1);
   returns.push(a,y0,returnZ,b,y0,returnZ,c,y1,returnZ,b,y0,returnZ,d,y1,returnZ,c,y1,returnZ);
  }
  const rakeSeal=new T.BufferGeometry();rakeSeal.setAttribute('position',new T.Float32BufferAttribute(returns,3));rakeSeal.computeVertexNormals();
  const returnSeal=M(rakeSeal,new T.MeshStandardMaterial({color:'#526349',side:T.DoubleSide,roughness:.93}),0,0,0,east);
  returnSeal.name='Closed lake gable rake returns';returnSeal.userData.softInk=true;returnSeal.userData.softDepthBias=-.66;
  // Deep blue reflections are modeled within the glazing boundaries in both
  // renderers. No private photo pixels or painted foreground trees are shipped.
  const tints=['#25323a','#27353e','#283640','#293743','#2d3b46','#30404b','#334452'];
  const fields=tints.map(()=>[]),parts=Math.ceil(gh/.45);
  for(let j=0;j<parts;j++){
   const y0=gh*j/parts,y1=gh*(j+1)/parts,lo=gw/2*(1-j/parts),hi=gw/2*(1-(j+1)/parts),n=Math.max(1,Math.ceil(2*lo/.43));
   for(let i=0;i<n;i++){
    const a=-lo+2*lo*i/n,b=-lo+2*lo*(i+1)/n,c=-hi+2*hi*i/n,d=-hi+2*hi*(i+1)/n,cy=(y0+y1)/2,cx=(a+b+c+d)/4;
    const k=Math.max(0,Math.min(tints.length-1,Math.round(2.7+1.8*Math.sin(cx*2.4+cy*.65)*Math.cos(cy*1.39)+.95*Math.cos(cx*4.1-cy*2.4)+.36*Math.sin(i*21.19+j*94.09))));
    fields[k].push(a,y0+.03,.052,b,y0+.03,.052,c,y1+.03,.052,b,y0+.03,.052,d,y1+.03,.052,c,y1+.03,.052);
   }
  }
  for(let i=0;i<fields.length;i++){
   const positions=fields[i];if(!positions.length)continue;
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.computeVertexNormals();
   const pane=M(g,tints[i],0,0,0,east);pane.name='Lake glass reflections';pane.userData.softInk=true;pane.userData.softDepthBias=-.81;pane.userData.softStarterSurface=true;
  }
  // The lower and middle panes align with the door head and wider upper cells.
  const threshold=G(0,0,.20,0,east);threshold.name='Photo exterior door';
  const storm=G(0,0,.20,0,east);storm.name='White lake storm door';
  const faceDetail=(o,name,bias=.73)=>{o.name=name;o.userData.softInk=true;o.userData.softDepthBias=bias;return o;};
  for(const sign of [-1,1])faceDetail(B(.134,2.525,.092,doorWhite,sign*.602,1.263,.077,storm),'Lake door stile');
  faceDetail(B(1.073,.138,.093,doorWhite,0,2.457,.077,storm),'Lake door head');
  faceDetail(B(1.073,.721,.093,'#e0e1d5',0,.361,.077,storm),'Lake door solid kick panel');
  faceDetail(B(1.071,.815,.031,'#405963',0,1.131,.09,storm),'Lake door glass',.63);
  faceDetail(B(1.071,.800,.031,'#49616a',0,1.970,.09,storm),'Lake door glass',.63);
  faceDetail(B(1.076,.045,.036,doorWhite,0,1.549,.146,storm),'Lake door crossbar',.86);
  faceDetail(B(.058,.14,.052,'#b2a58c',.57,1.08,.16,storm),'Lake handle',.86);
  for(const x of [-gw*.29,-gw*.151,0,gw*.151,gw*.29]){
   const low=x===0?2.51:.03,top=gh*(1-Math.abs(x)/(gw/2));
   faceDetail(B(x===0?.095:.085,top-low,.087,cream,x,(top+low)/2,.13,east),'Lake glazing mullion');
  }
  for(const y of [2.54,5.47]){
   const wide=gw*(1-y/gh);faceDetail(B(wide,.097,.09,cream,0,y,.15,east),'Lake glazing transom');
  }
  for(const side of [-1,1])faceDetail(segmentRake(beam([side*gw/2,.03,.149],[0,gh+.03,.149],.113,cream,east)),'Angled cream glazing frame',.26);
  B(gw,.086,.14,cream,0,.045,.12,east);
  // Actual dormers: narrow red cheeks, white gabled caps, two stacked panes.
  for(const {side,along} of CAMPUS_DORMERS){
   const xx=W*.30,yy=peak*(1-2*xx/(W+.42));
   const dorm=G(side*xx,yy-.28,along*bodyD-.85,side*Math.PI/2);
   siding(1.25,1.45,1.50,dorm);roof(1.25,1.5,1.45,.56,'#697c5c',white,dorm,true,red,true);
   window(.77,1.04,0,.79,.75,dorm,1,2);
  }
  // South is local +X on this east/west-facing building. Rails lie
  // alongside the bump-out wall; rungs run across local Z, never into siding.
  const edgeX=(bumpW+.42)/2,topX=edgeX+.055,topY=bumpHeight-.036,cz=F-1.02,ladderLean=.076;
  const ladder=G(0,0,0);ladder.name='Campus emergency ladder';ladder.userData.facing='south';
  const railAt=(q,z)=>[topX+(1-q)*ladderLean,-.38+q*(topY+.38),z];
  for(const zz of [-.24,.24])beam(railAt(0,cz+zz),railAt(1,cz+zz),.078,'#f0efe7',ladder);
  for(let q=.081;q<.97;q+=.079){
   const [x,y,z]=railAt(q,cz);
   B(.098,.070,.53,'#f0efe7',x+.045,y,z,ladder).name='South-facing emergency ladder rung';
  }
  G(topX,topY,cz,0,ladder).name='Campus ladder top';
  G(edgeX,topY,cz).name='Campus bump-out roof ladder contact';
 }
 if(id==='beckery'){
  const h=3.1,doors=W*.43,doorH=2.65,sideSites=[-D*.19,D*.22];
  const paint='#f3f2e8',rail='#dddcd1',trim='#ecece0';
  B(W,h,D,BLACK_NP_SIDING,0,h/2,0).name='Black NP-matched wall';
  const logCourse=(from,to,y,face,side=false,color=BLACK_NP_SIDING)=>{
   if(to-from<.04)return;
   const len=to-from,mid=(from+to)/2;
   const log=M(new T.CylinderGeometry(.17,.17,len,8),color,side?face*W/2:mid,y,side?-mid:face*F);
   log.name=side?'Beckery side log course':'Beckery end log course';
   if(side)log.rotation.x=Math.PI/2;else log.rotation.z=Math.PI/2;
  };
  for(let y=.20,i=0;y<h;y+=.31,i++)for(const f of [-1,1]){
   const a=-W/2-.17,b=W/2+.17,cut=doors/2+.065;
   if(f===1&&y<doorH+.15){logCourse(a,-cut,y,f,false,i%3===0?'#3e4346':BLACK_NP_SIDING);logCourse(cut,b,y,f,false,i%3===0?'#3e4346':BLACK_NP_SIDING);}
   else logCourse(a,b,y,f,false,i%3===0?'#3e4346':BLACK_NP_SIDING);
   const sideColor=i%3===0?'#3c4042':BLACK_NP_SIDING;
   let at=-D/2-.17;const end=D/2+.17;
   if(f===1&&Math.abs(y-1.76)<.85){
    for(const x of sideSites){logCourse(at,x-.91,y,f,true,sideColor);at=x+.91;}
   }
   logCourse(at,end,y,f,true,sideColor);
   for(const x of [-1,1]){const cap=M(new T.CylinderGeometry(.13,.13,.025,8),'#494d4e',x*(W/2+.18),y,f*F);cap.rotation.z=Math.PI/2;}
  }
  // A west-facing front rotates local negative x toward map south (Gold Center).
  roof(W,D,h,2.04,{'-1':OFFICE_ROOF,1:'#4c634f'},paint,group,true,BLACK_NP_SIDING,true);
  // Photos show two painted doors with shallow, small three-lite rows, not
  // the previous full-height decorative windows protruding in front of them.
  const threshold=G(0,0,F+.19);threshold.name='Photo exterior door';
  const faceDecor=(...args)=>{const part=B(...args);part.userData.softInk=true;part.userData.softDepthBias=.27;return part;};
  faceDecor(doors+.18,doorH+.13,.070,trim,0,doorH*.5,F+.041).name='Beckery white door casing';
  for(const side of [-1,1]){
   const x=side*doors/4,dw=doors/2-.038;
   faceDecor(dw,doorH-.05,.048,paint,x,doorH*.5,F+.100).name='Beckery white front door leaf';
   const paneY=doorH*.775,liteW=dw*.58,liteH=.323;
   const stop=faceDecor(liteW+.103,liteH+.092,.018,rail,x,paneY,F+.130);stop.name='Beckery shallow door window stop';stop.userData.softDepthBias=.55;
   for(let i=0;i<3;i++){
    const lite=faceDecor(liteW/3-.025,liteH,.014,'#405554',x+(i-1)*liteW/3,paneY,F+.140);lite.name='Beckery recessed door glass';lite.userData.softDepthBias=.85;
   }
   for(const [py,ph] of [[doorH*.23,.71],[doorH*.535,.48]]){
    faceDecor(dw*.72,ph,.013,rail,x,py,F+.127).name='Beckery door panel recess';
    faceDecor(dw*.72-.088,ph-.088,.015,paint,x,py,F+.139).name='Beckery raised white door panel';
   }
   faceDecor(.055,.085,.067,'#646960',x-side*(dw/2-.15),1.17,F+.141).name='Beckery door handle';
  }
  sideWindows(1,sideSites,1.62,1.39,1.76,3,3);
  // Stand just forward of the .17-radius upper log to prevent plaque/log shimmer.
  makeBeckeryFrontSign(T,M,label,group,F);
  // Fit each alternating course to the actual triangular fascia. The last
  // piece in each row is cut on the roof slope instead of ending in a stair.
  const top=h+2.04,shakeBottom=h+.065,peak=top-h;
  const colors=[paint,'#f1f1e9',paint,'#eeeee6'],halfAt=y=>Math.max(0,W/2*(top-y)/peak-.010);
  const clip=(poly,inside)=>poly.flatMap((end,i)=>{
   const start=poly[(i+poly.length-1)%poly.length],a=inside(start),b=inside(end);
   const cut=()=>{const q=a/(a-b);return [start[0]+q*(end[0]-start[0]),start[1]+q*(end[1]-start[1])];};
   return b>=0?(a>=0?[end]:[cut(),end]):a>=0?[cut()]:[];
  });
  for(let row=0,y=shakeBottom;y<top-.008;y+=.166,row++){
   const max=halfAt(y),step=.288,y1=Math.min(top-.006,y+.166);
   for(let col=0,left=-W/2-(row%2)*step/2;left<max;left+=step,col++){
    const right=left+step;
    if(right < -max) continue;
    let poly=[[left,y],[right,y],[right,y1],[left,y1]];
    for(const side of [-1,1])poly=clip(poly,([x,Y])=>halfAt(Y)-side*x);
    if(poly.length<3)continue;
    const shape=new T.Shape();poly.forEach(([x,Y],i)=>i?shape.lineTo(x,Y):shape.moveTo(x,Y));shape.closePath();
    const sh=M(new T.ShapeGeometry(shape),colors[(row*3+col)%colors.length],0,0,F+.024);
    sh.name='Beckery white cedar shake above plaque';sh.userData.softInk=true;sh.userData.softDepthBias=.56;sh.userData.softStarterSurface=true;
   }
  }

 }
 if(id==='apartment'){
  const h=2.56,rise=.97,paint='#843e35';
  siding(W,h,D,group,paint);
  roof(W,D,h,rise,'#596b55','#e8e7db',group,true,paint,true);
  door(0,F+.033,group,{width:1.06,height:2.23,screen:true,frameColor:'#e7e5d8'});
  for(const x of [-W*.29,W*.29])window(1.10,1.08,x,1.56,F+.035,group,2,2);
  for(const f of [-1,1])sideWindows(f,[-D*.30,0,D*.30],1.08,1.04,1.53,2,2);
  sillBase(W,D);
 }
 if(id==='central'){
  const h=2.80,peak=1.38,timber='#833b32',dark='#71352d',trim='#f3f2e9';
  const first=group.children.length,dx=CENTRAL_DOOR_OFFSET,win=.98;
  siding(W,h,D,group,timber);
  group.children[first].name='Central main red T1-11 siding';
  for(const side of [-1,1]){
   const g=G(0,0,side*F,side===1?0:Math.PI);
   for(let x=-W/2+.14;x<W/2-.08;x+=.26)if(side<0||Math.abs(x-dx)>.82)
    B(.023,h-.18,.016,dark,x,h/2,.063,g).name='Central vertical T1-11 channel';
  }
  roof(W,D,h,peak,'#4f6351','#e5e2d4',group,true,timber,true);
  const edge=(name,w,h,d,c,x,y,z,bias=.40)=>{const p=B(w,h,d,c,x,y,z);p.name=name;p.userData.softInk=true;p.userData.softDepthBias=bias;return p;};
  edge('Central single standard white door frame',1.24,2.54,.07,trim,dx,1.27,F+.052);
  edge('Central single standard white door leaf',1.05,2.38,.04,'#eae9e0',dx,1.21,F+.108,.61);
  edge('Central white door window',.72,.91,.016,'#415655',dx,1.77,F+.14,.83);
  edge('Central single dark door knob',.062,.061,.05,'#635647',dx+.42,1.1,F+.147,.84);
  window(1.45,1.23,win,1.72,F+.026,group,2,1,trim);
  plaque('Central Therapeutics',1.66,.71,2.64,F+.204);
 }
 if(id==='witch'){
  const h=3.35; siding(W,h,D);
  // Broad front eave, small raised clerestory ribbon, tiny louvered cupola.
  const r=G(0,0,0,Math.PI/2);roof(D,W,h,1.50,'#4b5c49',white,r);
  door(0,F,group,{width:1.30,height:2.6,frameColor:'#e9e7dd'});
  const westLanding=B(1.50,.087,1.27,'#b5a084',0,.027,F+.659);
  westLanding.name='Tavern centered door landing';westLanding.userData.road=4;
  for(let i=0;i<6;i++){
   const seam=B(1.47,.007,.015,'#8e7b65',0,.075,F+.139+i*.210);
   seam.name='Tavern landing board seam';seam.userData.road=4;
  }
  for(const x of [-W*.30,W*.30])window(W*.205,1.48,x,2.0,F,group,2,1);
  const cler=G(0,3.35,F-.58);siding(W*.59,.70,1.85,cler);B(W*.63,.12,1.98,white,0,.77,0,cler);
  window(W*.48,.40,0,.37,.93,cler,9,1);
  const cup=G(0,h+1.42,-D*.12);siding(.60,.72,.60,cup,'#d9d9c7');
  for(const f of [-1,1]){vent(.37,.40,0,.39,f*.34,cup);}
  roof(.65,.65,.72,.37,red,red,cup);
  sideWindows(-1,[-D*.27,D*.26],1.50,1.44,1.92);
  // Author the plaque against bare siding, between centered entry and left
  // glazing. A slim backing stands proud, so no part shares the siding plane.
  const tavernSign=B(.91,.47,.055,'#6f4930',-1.272,2.37,F+.085);
  tavernSign.name='Tavern plaque standoff';
  tavernSign.userData.softInk=true;tavernSign.userData.softDepthBias=.03;
  plaque('Witch’s Tavern',.84,-1.272,2.37,F+.124,group,2.24);
 }
 if(id==='refresh'){
  // IMG_1214: cream-white board siding and fascia, distinct blue corner
  // boards and casings, a white six-lite door and very blue glazing.
  const field='#e5dfd0',trim='#eae6d9',blue='#4388aa',light='#65a3c0',sash='#e9e4cc',h=2.62,dx=-.88,wx=1.10;
  B(W,.106,D,'#756f61',0,-.035,0).name='Ice Cube low sill';
  const first=group.children.length;
  siding(W,h,D,group,field);
  group.children[first].name='Ice Cube white board siding';
  const slope=G(0,0,0,Math.PI/2);roof(D,W,h,.66,'#596269',trim,slope,true,field);
  for(const a of [-1,1])for(const f of [-1,1]){
   B(.145,h,.115,blue,a*(W/2-.055),h/2,f*(F+.02)).name='Ice Cube blue corner trim';
   B(.105,h,.154,blue,a*(W/2+.014),h/2,f*(F-.048)).name='Ice Cube blue return trim';
  }
  B(W+.46,.124,.081,trim,0,h+.016,F+.24).name='Ice Cube white fascia';
  B(W+.42,.079,.39,trim,0,h-.052,F+.125).name='Ice Cube white soffit';
  const badge=(o,name,bias=.66)=>{o.name=name;o.userData.softInk=true;o.userData.softDepthBias=bias;return o;};
  const threshold=G(dx,0,F);threshold.name='Decorative Ice Cube photo door';
  badge(B(1.21,2.27,.115,blue,dx,1.145,F+.058),'Ice Cube blue door casing');
  badge(B(1.055,2.15,.059,light,dx,1.097,F+.120),'Ice Cube inner door casing');
  badge(B(.955,2.05,.065,trim,dx,1.076,F+.156),'Ice Cube white door');
  badge(B(.645,1.03,.056,sash,dx,1.472,F+.202),'Ice Cube door lite casing',.73);
  for(let col=0;col<2;col++)for(let row=0;row<3;row++){
   badge(B(.268,.300,.025,row%2?'#364bc8':'#2534bb',dx+(col-.5)*.292,.994+(row+.5)*.32,F+.240),'Ice Cube blue door lite',.83);
  }
  for(const a of [-1,1]){
   badge(B(.33,.45,.025,'#c2c4b7',dx+a*.193,.48,F+.204),'Ice Cube door panel relief',.74);
   badge(B(.283,.394,.022,trim,dx+a*.193,.48,F+.227),'Ice Cube raised white door panel',.78);
  }
  badge(B(.055,.055,.041,'#666c63',dx+.365,1.053,F+.236),'Ice Cube door hardware');
  badge(B(1.19,.092,.216,blue,dx,.059,F+.145),'Ice Cube blue threshold');
  B(1.30,.108,.65,'#8d877d',dx,.015,F+.335).name='Ice Cube preserved approach';
  const wy=1.77;
  badge(B(1.25,1.20,.106,blue,wx,wy,F+.056),'Ice Cube blue window casing');
  badge(B(1.08,1.038,.068,light,wx,wy,F+.113),'Ice Cube inner window casing');
  badge(B(.961,.917,.051,sash,wx,wy,F+.159),'Ice Cube ivory sash');
  badge(B(.813,.396,.026,'#3535b4',wx,wy-.202,F+.196),'Ice Cube blue lower sash glass',.83);
  for(let col=0;col<3;col++)for(let row=0;row<2;row++){
   badge(B(.25,.169,.026,(col+row)%2?'#6853c6':'#4f45bc',wx+(col-1)*.272,wy+.11+row*.187,F+.196),'Ice Cube blue upper sash lite',.83);
  }
  for(const x of [dx,wx])B(.141,.031,.105,'#f3d9a3',x,h-.100,F+.154).name='Ice Cube soffit lamp';
  const sign=label('The Ice Cube',.56,.11,1.61,F+.102,group,'ice');sign.name='Ice Cube blue and white plaque';
 }
 if(id==='civic'){
  // The Circle Drive photos show the long eave on the chair wall and
  // the working south entrance beneath the gable, not a gable facing the chairs.
  const h=3.34, whiteCasing='#efeee3', officeRed='#863c34', fascia='#652e27';
  B(W-.13,.60,D-.15,'#653a31',0,-.15,0).name='Office recessed red foundation skirt';
  siding(W,h,D,group,officeRed);
  const roofAxis=G(0,0,0,Math.PI/2);roofAxis.name='Municipal long ridge over true south gable';
  roof(D+.58,W+1.45,h-.04,2.62,OFFICE_ROOF,whiteCasing,roofAxis,false,officeRed,true);
  // The sloped surfaces are foremost at the eave. Canvas paints by average
  // triangle depth, so give roof-only faces a small priority over the filler.
  for(const o of roofAxis.children){o.userData.softInk=true;o.userData.softDepthBias=o.name==='Municipal uninterrupted eave fascia'?1.73:.82;}

  const gableRise=2.62*D/(D+1),gableBase=h-.04+2.62-gableRise;
  const gableFront=gable(D,gableRise+.033,gableBase,W/2,officeRed,roofAxis);gableFront.name='Municipal south closed red gable';gableFront.userData.softDepthBias=-.86;
  gable(D,gableRise+.033,gableBase,-W/2,officeRed,roofAxis);
  // Close the entire sidewall-to-gable joint with a flush structural band.
  const joint=B(D-.06,gableBase-h+.034,.061,officeRed,0,(h+gableBase)/2,W/2-.016,roofAxis);
  joint.name='Municipal continuous south wall-to-gable closure';
  joint.userData.softInk=true;joint.userData.softDepthBias=-.24;
  B(D,gableBase-h+.03,.066,officeRed,0,(h+gableBase)/2,-W/2,roofAxis);
  B(D-.22,.071,.075,fascia,0,h+.02,W/2+.026,roofAxis).name='Municipal south siding break';
  for(const z of [-W*.38,W*.38])for(const f of [-1,1]){
   const a=[f*(D+.58)/2,h-.14,z],b=[0,h+2.38,z];
   beam(a,b,.092,'#734637',roofAxis);
  }
  B(.14,.39,.13,'#d7d9d0',D*.24,h+1.60,-W*.23,roofAxis).name='Municipal small roof vent pipe';
  B(.27,.033,.25,'#45392c',D*.24,h+1.81,-W*.23,roofAxis);
  for(const x of [-W*.36,-W*.12,W*.12,W*.36])
   window(1.25,1.24,x,1.97,F,group,2,1,whiteCasing);
  const back=G(0,0,-F,Math.PI);
  for(const x of [-W*.29,W*.05,W*.37])
   window(1.30,1.23,x,2.0,0,back,2,2,whiteCasing);
  sideWindows(-1,[-D*.25,D*.15,D*.36],1.39,1.38,2.06,2,2,whiteCasing);
  const entry=G(W/2,0,0,Math.PI/2);entry.name='Municipal true south entrance';
  const doorOffset=-CIVIC_DOOR_OFFSET,doorMount=G(doorOffset,0,0,0,entry);
  doorMount.name='Marked left-hand Municipal door';
  const detail=(name,w,h,d,c,x,y,z,bias=.4,p=doorMount)=>{
   const m=B(w,h,d,c,x,y,z,p);m.name=name;m.userData.softInk=true;m.userData.softDepthBias=bias;return m;
  };
  const threshold=G(0,0,.08,0,doorMount);threshold.name='Photo exterior door';
  detail('Municipal continuous white door frame',1.30,2.54,.075,whiteCasing,0,1.27,.084,.42);
  detail('Municipal continuous white door leaf',1.103,2.40,.048,'#e9e9e2',0,1.23,.124,.57);
  detail('Municipal door unbroken glass',.692,1.145,.017,'#465959',0,1.64,.151,.86);
  detail('Municipal single horizontal door window rail',.721,.036,.019,whiteCasing,0,1.63,.168,.94);
  detail('Municipal door lower recess',.721,.52,.016,'#d7d8cf',0,.493,.153,.78);
  detail('Municipal solid door hardware',.064,.09,.061,'#ad8954',.443,1.04,.166,.94);
  for(const x of [-D*.321,D*.208,D*.366]){
   detail('Municipal floor-to-ceiling window casing',1.86,2.82,.082,whiteCasing,x,1.57,.054,.51,entry);
   detail('Municipal floor-to-ceiling plate glass',1.69,2.66,.036,'#678487',x,1.57,.111,.83,entry);
   detail('Municipal broad continuous glass sill',2.0,.091,.21,whiteCasing,x,.211,.153,.92,entry);
   detail('Municipal soft glazed lower tone',1.65,.74,.016,'#576f74',x,.627,.137,.92,entry);
   const reflection=new T.Shape();
   reflection.moveTo(-.81,1.03);reflection.lineTo(.81,.53);reflection.lineTo(.81,.81);reflection.lineTo(-.81,1.27);reflection.closePath();
   const sheen=M(new T.ShapeGeometry(reflection),new T.MeshBasicMaterial({color:'#93acaa',side:T.DoubleSide}),x,1.57,.150,entry);
   sheen.name='Municipal pale sky reflection';sheen.userData.softInk=true;sheen.userData.softDepthBias=.95;
  }
  plaque('Municipal Building',1.40,0,2.76,.165,doorMount,.84);
  B(.16,.25,.14,'#282a27',.70,2.94,.198,doorMount).name='Municipal door-mounted lantern, daylight off';
  B(.20,.043,.18,'#332921',.70,3.11,.198,doorMount);
  B(.13,.12,.016,'#b39761',.70,2.95,.275,doorMount);
  B(.50,.36,.29,'#743b30',1.29,.98,.16,entry).name='Office wood drop box';
  // Full south gable walkway: exterior handrail stops for the entry path
  // and returns along both open edges. Near-grade slope at the ends.
  const landing=G(0,0,0,0,entry);landing.name='Municipal full south timber walkway';
  const deckWidth=D-.06,deckDepth=1.66,num=Math.ceil(deckWidth/.154),tread=deckWidth/num;
  for(let i=0;i<num;i++){
   const x=-deckWidth/2+(i+.5)*tread,grade=CIVIC_RAMP.rise-.020;
   B(tread-.008,.040,deckDepth,['#a29277','#928369','#aa9a80'][i%3],x,grade,deckDepth/2,landing);
  }
  const rampX=-CIVIC_RAMP.offset,rampLength=CIVIC_RAMP.depth,half=CIVIC_RAMP.width/2;
  const grayWood=['#92836c','#9f9077','#a5967e'];
  const rampRise=CIVIC_RAMP.rise-CIVIC_RAMP.toe,treads=13,run=rampLength/treads;
  // Straight out through the marked gap: no turn, no rail across the opening,
  // and neither of the two pieces Cliff crossed out survives.
  for(let j=0;j<treads;j++){
   const t=(j+.5)/treads,z=deckDepth+run*(j+.5),y=CIVIC_RAMP.toe+rampRise*(1-t)-.027;
   const p=B(CIVIC_RAMP.width,.054,run-.004,grayWood[j%3],rampX,y,z,landing);
   p.rotation.x=Math.atan2(rampRise,rampLength);
   p.name='Straight south Municipal entry ramp tread';
  }
  for(const [left,right] of [[-deckWidth/2,rampX-half],[rampX+half,deckWidth/2]]){
   const n=Math.max(1,Math.ceil((right-left)/.16));
   for(let i=0;i<=n;i++){
    const x=left+(right-left)*i/n;
    B(.041,.65,.047,'#88795f',x,CIVIC_RAMP.rise+.326,deckDepth-.034,landing).name='Continuous Municipal front handrail picket';
   }
   B(right-left+.018,.075,.078,'#8c7d61',(left+right)/2,CIVIC_RAMP.rise+.68,deckDepth-.034,landing).name='Municipal handrail stops at the straight ramp opening';
  }
  // Close both dead ends without spanning the actual ramp opening.
  const returnFrom=.06,returnTo=deckDepth-.034,returnLength=returnTo-returnFrom;
  for(const [side,end] of [[-1,'west'],[1,'east']]){
   const returnX=side*deckWidth/2;
   B(.078,.075,returnLength+.018,'#8c7d61',returnX,CIVIC_RAMP.rise+.68,(returnFrom+returnTo)/2,landing).name='Municipal '+end+' deck return handrail';
   for(let i=0;i<10;i++){
    const z=returnFrom+(i+.22)*returnLength/10;
    B(.047,.65,.041,'#88795f',returnX,CIVIC_RAMP.rise+.326,z,landing).name='Municipal '+end+' deck return spindle';
   }
  }
  // Full ground-to-joist timber legs. Sink each one into the actual local
  // terrain instead of letting the downhill side hang in the air.
  const [,,officeU,officeV,officeW,officeD]=BUILDINGS.find(e=>e[0]==='civic');
  const centerU=officeU+officeW/2,base=heightAt(...world(centerU,officeV+officeD/2));
  function support(x,z,top,name){
   const floor=heightAt(...world(centerU-x/SCALE,officeV-z/SCALE))-base-.065;
   const h=Math.max(.10,top-floor);
   B(.122,h,.132,'#72624e',x,top-h/2,z,landing).name=name;
  }
  for(let j=0;j<9;j++){
   const x=(j/8-.5)*(deckWidth-.30);
   support(x,deckDepth-.13,CIVIC_RAMP.rise-.029,'Grounded Municipal deck support post');
  }
  for(const side of [-1,1]){
   support(rampX+side*(half-.11),deckDepth+.17,CIVIC_RAMP.rise-.078,'Grounded Municipal ramp support post');
  }
  const north=G(-W/2,0,0,-Math.PI/2);north.name='Municipal north door by Memorial Hospital approach';
  const northDoor=G(0,CIVIC_NORTH.rise,0,0,north);
  detail('Municipal north white door frame',1.30,2.54,.075,whiteCasing,0,1.27,.084,.42,northDoor);
  detail('Municipal north white door leaf',1.103,2.40,.048,'#e9e9e2',0,1.23,.124,.57,northDoor);
  detail('Municipal north door unbroken glass',.692,1.145,.017,'#465959',0,1.64,.151,.86,northDoor);
  detail('Municipal north door glass cross rail',.721,.036,.019,whiteCasing,0,1.63,.168,.94,northDoor);
  detail('Municipal north door lower recess',.721,.52,.016,'#d7d8cf',0,.493,.153,.78,northDoor);
  detail('Municipal north door hardware',.064,.09,.061,'#ad8954',.443,1.04,.166,.94,northDoor);
  // The north entry is a long walk along the wall, not a straight-out stub.
  const N=CIVIC_NORTH, NL=civicNorthLayout(), left=-D/2+N.endInset,right=D/2,zOuter=N.width-.055,span=right-left;
  B(span+.015,.095,N.width+.015,'#7e705d',(left+right)/2,N.rise-.075,N.width/2,north).name='North deck continuous stringer';
  for(let j=0;j<9;j++){
   const run=N.width/9;
   B(span,.057,run-.008,grayWood[j%3],(left+right)/2,N.rise-.028,(j+.5)*run,north).name='North wall-parallel walkway boards';
  }
  const end=heightAt(...world(NL.toe,(NL.edge+NL.outer)/2))-base+.012;
  for(let j=0;j<20;j++){
   const len=N.rampDepth/20,t=(j+.5)/20,y=N.rise+(end-N.rise)*t-.026;
   const plank=B(len-.005,.052,N.width,grayWood[j%3],right+(j+.5)*len,y,N.width/2,north);
   plank.rotation.z=Math.atan2(end-N.rise,N.rampDepth);
   plank.name='North ramp aligned along office wall';
  }
  const railHeight=.73,railColor='#76664c';
  B(span+.075,.077,.103,'#88765a',(left+right)/2,N.rise+railHeight,zOuter,north).name='North walkway long outer handrail';
  for(let j=0,n=Math.ceil(span/.14);j<=n;j++){
   const x=left+span*j/n;
   B(.051,railHeight+.026,.047,railColor,x,N.rise+railHeight/2,zOuter,north).name='North walkway spindle';
  }
  const northPost=(x,z,at)=>{
   const ground=heightAt(...world(centerU+x/SCALE,officeV+officeD+z/SCALE))-base-.054;
   const postH=at-ground;
   B(.119,postH,.117,'#77664f',x,ground+postH/2,z,north).name='Grounded north walkway post';
  };
  for(let j=0;j<7;j++)northPost(left+j*span/6,zOuter,N.rise+railHeight+.025);
  for(const f of [-1,1])northPost(right+N.rampDepth*.32,N.width*.5+f*N.width*.38,N.rise+(end-N.rise)*.32-.043);
  B(.085,.074,N.width,'#88765a',left,N.rise+railHeight,N.width/2,north);
  for(let j=1;j<=8;j++)B(.050,railHeight,.050,railColor,left,N.rise+railHeight/2,j*N.width/9,north);
  B(W*.82,.10,1.87,'#b4aaa0',0,.015,F+.89).name='Municipal west concrete chair apron';
  for(const x of [-1.73,1.72]){
   B(.56,.055,.56,whiteCasing,x,.47,F+1.02).name='White side table on chair apron';
   for(const a of [-1,1])for(const b of [-1,1])B(.051,.45,.051,whiteCasing,x+a*.22,.245,F+1.02+b*.21);
  }
  for(const [i,x] of [-W*.24,0,W*.24].entries()){
   const z=F+.15,y=1.79;
   beam([x,y+.31,z-.14],[x,y+.02,z],.018,'#646050',group);
   M(new T.CylinderGeometry(.14,.083,.107,10),'#574939',x,y-.015,z,group).name='West wall hanging basket';
   for(let k=0;k<16;k++){
    const a=k*2.399,r=.065+.04*(k%3),dx=Math.cos(a)*r,dz=Math.sin(a)*r;
    const leaf=M(new T.IcosahedronGeometry(.068,0),['#627540','#788a48','#455933'][k%3],x+dx,y+.015+(k%3)*.026,z+dz,group);
    leaf.scale.set(.91,1.13,.90);
    if(k%4===1) M(new T.IcosahedronGeometry(.033,0),i%2?'#d49aab':'#c75772',x+dx,y+.11,z+dz,group);
   }
  }
  for(const [i,x] of [-2.60,-.88,.88,2.60].entries())
   adirondack(x,.065,F+1.03,(i%2?-.08:.08),'Municipal white Adirondack chair');
 }
 function adirondack(x,y,z,yaw,name,parent=group){
  const c=G(x,y,z,yaw,parent);c.name=name;
  const seat=B(.71,.095,.70,white,0,.42,0,c);seat.rotation.x=-.13;
  for(let i=-2;i<=2;i++)B(.128,.91-Math.abs(i)*.043,.065,white,i*.138,.85,-.37,c).rotation.x=-.21;
  for(const a of [-1,1]){
   B(.080,.43,.088,white,a*.29,.215,.26,c).name='Adirondack front leg';
   B(.085,.42,.095,white,a*.29,.209,-.29,c).rotation.x=.16;
   B(.118,.075,.74,white,a*.375,.65,-.04,c);B(.066,.31,.066,white,a*.345,.48,.26,c);
  }
  return c;
 }
 if(id==='gold'||id==='gear'){
  const gold=id==='gold',h=3.7;siding(W,h,D);
  const r=G(0,0,0,Math.PI/2);roof(D,W,h,1.45,OFFICE_ROOF,white,r);
  if(gold){
   const wing=G(-W*.31,0,0);roof(W*.27,D+.2,h,1.8,OFFICE_ROOF,white,wing);
   gable(W*.27,1.8,h,F+.14,red,wing);
  }
  // Use the same material and portico language on the much smaller Gear shop.
  // Its shallow porch cannot touch the gravel strip.
  const rm=-W*.40;
  for(let y=.18;y<1.02;y+=.19)for(let x=-W/2+.25;x<W/2;x+=.73){
   if(Math.abs(x)<(gold?2.3:1.4)||(gold&&Math.abs(x-rm)<.95))continue;
   B(.69,.16,.13,['#6c7065','#777b70','#555e55'][(Math.round(x*7)+Math.round(y*9)+400)%3],x,y,F+.05);
  }
  const port=G(0,0,F+(gold?1.6:.75)),postX=gold?3.2:1.96,postZ=gold?1.68:1.22;
  port.name='Gold-style timber portico';
  roof(gold?8.1:5.1,gold?4.3:2.40,h+.07,gold?1.90:1.42,OFFICE_ROOF,white,port,false);
  if(gold){
   // Close only the house-facing end. The existing rake and roof cantilever
   // keep the same silhouette; the entrance remains entirely open below the eave.
   // Set the gable into both the main roof and the portico roof, so daylight
   // cannot show through the rear throat as you approach the front doors.
   const tie=gable(8.52,1.90,h+.07,-2.02,red,port);
   B(8.52,.20,.13,red,0,h-.005,-2.02,port).name='Gold Center canopy wall plate';
   tie.name='Gold Center canopy rear gable tie-in';
  }
  for(const x of [-postX,postX])for(const z of [-.9,postZ])B(.32,h+.08,.34,'#66513e',x,(h+.08)/2,z,port);
  for(const x of [-postX,postX])beam([x,2.65,postZ],[x+(x>0?-1:1)*.65,3.65,postZ],.20,'#71563e',port);
  door(0,F+.12,group,{width:2.45,height:2.85,double:true,brown:true});
  plaque(gold?'Gold Center':'Chippewa Gear',2.3,0,3.29,F+.20);
  const bays=gold?[-.27,-.16,.18,.31,.42]:[-.33,.33];
  for(const x of bays)window(1.96,1.88,x*W,2.08,F,group,3,3);
  if(gold){
   // One opening changes: the former far-left window is now its own door.
   const room=G(rm,0,F);room.name='Room 46 exterior';
   const threshold=G(0,0,.08,0,room);threshold.name='Photo exterior door';
   const first=room.children.length,trim='#514336',leaf='#705843',mullions='#543f30';
   // Build one self-contained door rather than putting an exterior window
   // unit (with a projecting sill) inside the door leaf.
   B(1.30,2.64,.14,trim,0,1.32,.12,room).name='Room 46 exterior jamb';
   B(1.12,2.49,.078,'#352b22',0,1.253,.205,room).name='Room 46 narrow reveal';
   B(1.065,2.44,.064,leaf,0,1.26,.248,room).name='Room 46 inset door leaf';
   for(const side of [-1,1]){
    B(.039,1.20,.028,trim,-.018+side*.341,1.72,.316,room).name='Room 46 flush window trim';
    B(.68,.039,.028,trim,-.018,1.72+side*.579,.316,room).name='Room 46 flush window trim';
   }
   for(let i=0;i<2;i++)for(let j=0;j<3;j++)
    B(.300,.357,.026,(i+j)%3===0?'#4d6566':glass,-.018+(i-.5)*.347,1.72+(j-1)*.375,.309,room).name='Room 46 divided glazing';
   B(.037,1.12,.030,mullions,-.018,1.72,.332,room);
   for(const j of [-1,1])B(.668,.034,.030,mullions,-.018,1.72+j*.1875,.332,room);
   B(.69,.47,.029,trim,0,.47,.292,room).name='Room 46 lower solid panel frame';
   B(.60,.38,.019,'#634e3b',0,.47,.315,room);
   B(.074,.18,.025,'#473b2c',.445,1.07,.298,room);
   B(.098,.050,.088,'#bba46d',.408,1.08,.345,room).name='Room 46 exposed handle';
   for(const o of room.children.slice(first)){o.userData.softInk=true;o.userData.softDepthBias=o.name.includes('glazing')?.63:o.name.includes('handle')?.89:o.name.includes('trim')?.74:!o.name?.startsWith('Room 46')?.80:.32;}
   plaque('Room 46',1.46,0,2.94,.11,room,.83);
   B(1.57,.10,.59,'#9e9c8f',0,.015,.37,room);
   // Three clear pairs, with four physical legs under every slatted seat.
   for(const midpoint of [-W*.205,W*.215,W*.365]){
    const pair=G(midpoint,0,F+1.3);pair.name='Gold chair pair';
    for(const s of [-1,1]){
     const c=G(s*.72,0,0,s*.09,pair);c.name='Gold Adirondack chair';
     const seat=B(.71,.095,.70,white,0,.42,0,c);seat.rotation.x=-.13;
     for(let i=-2;i<=2;i++){const back=B(.128,.91-Math.abs(i)*.043,.065,white,i*.138,.85,-.37,c);back.rotation.x=-.21;}
     for(const a of [-1,1]){
      const f=B(.080,.43,.088,white,a*.29,.215,.26,c);f.name='Gold chair leg';
      const b=B(.085,.42,.095,white,a*.29,.209,-.29,c);b.rotation.x=.16;b.name='Gold chair leg';
      B(.118,.075,.74,white,a*.375,.65,-.04,c);B(.066,.31,.066,white,a*.345,.48,.26,c);
     }
    }
   }
  }
 }
 if(id==='theater'){
  const h=3.8;siding(W,h,D,group,red,true);siding(W,h,.11,G(0,0,F),red,false);roof(W,D,h,2.30,'#53634e',white);
  // Two double doors flank the projecting central ticket booth. No center door.
  for(const x of [-W*.30,W*.30])door(x,F+.12,group,{width:2.05,height:2.65,double:true,solid:true});
  const booth=G(0,0,F+.30);siding(W*.29,3.88,.65,booth);window(1.20,1.05,0,1.83,.325,booth,1,1);
  B(W*.83,.17,1.06,white,0,3.94,F+.34);
  const canopy=B(W*.83,.11,1.12,'#54624d',0,4.03,F+.28);canopy.rotation.x=.13;
  for(const [x,y,smile] of [[-.30,3.42,true],[.30,3.15,false]]){
   const mask=new T.Shape();mask.moveTo(-.19,.25);mask.quadraticCurveTo(0,.12,.19,.25);mask.lineTo(.15,-.08);mask.quadraticCurveTo(0,-.35,-.15,-.08);mask.closePath();
   for(const ex of [-.075,.075]){const eye=new T.Path();eye.absellipse(ex,.045,.031,.025,0,Math.PI*2,true);mask.holes.push(eye);}
   const mouth=new T.Path();mouth.moveTo(-.075,-.11);mouth.quadraticCurveTo(0,smile?-.23:-.06,.075,-.11);mouth.quadraticCurveTo(0,smile?-.14:-.01,-.075,-.11);mask.holes.push(mouth);
   M(new T.ShapeGeometry(mask),white,x,y,F+.72);
  }
  plaque('Little Theater',1.46,0,2.72,F+.74);vent(.68,.90,0,4.83,F+.09);
  for(const s of [-1,1])sideWindows(s,[-D*.36,-D*.12,D*.12,D*.36],1.76,1.30,1.98,3,2);
 }
 if(id==='restaurant'){
  // Cooking Academy, not Adler & Vine. Keep the courtyard's real doorway at
  // x=0 and preserve its shared step physics; match the photo from that corner.
  const trim='#eeeae0',wood='#8b7966',wall='#923f36',roofColor='#5c6b51';
  const h=3.43,peak=1.36,{half,deck,run,rise}=RESTAURANT_STEPS,stepTop=3*rise;
  const wingW=W*.155,mainW=W-wingW,eaveEnd=W/2-wingW;
  const main=G(-wingW/2,0,0);main.name='Cooking Academy main red volume';
  siding(mainW,h,D,main,wall);
  const mainRoof=G(0,0,0,Math.PI/2,main);mainRoof.name='Cooking Academy shallow gray-green roof';
  roof(D,mainW,h,peak,roofColor,trim,mainRoof,true,wall,true);
  const wing=G(eaveEnd+wingW/2,0,-D*.16);wing.name='Cooking Academy low adjoining wing';
  siding(wingW,2.82,D*.68,wing,wall,true);
  roof(D*.68,wingW,2.82,.65,roofColor,trim,G(0,0,0,Math.PI/2,wing),true,wall,true);
  for(const x of [-W*.45,-W*.20,W*.20,W*.42])for(const z of [-F+.33,F-.26]){
   const pier=B(.23,.39,.23,'#654c41',x,-.18,z);pier.name='Cooking Academy visible foundation pier';
  }
  for(const x of [-W*.405,-W*.235,W*.172,W*.285])
   window(.77,1.34,x,1.80,F+.012,group,2,3,trim);
  for(const x of [-mainW*.44,-mainW*.245,-mainW*.05,mainW*.19]){
   const g=G(x,0,-F,Math.PI);window(.88,1.20,0,1.79,0,g,2,3,trim);
  }
  const rightEnd=G(W/2,0,-D*.16,Math.PI/2);
  for(const x of [-D*.20,D*.09])window(.92,.54,x,1.89,0,rightEnd,2,1,trim);
  function ink(o,n,b=.35){o.name=n;o.userData.softInk=true;o.userData.softDepthBias=b;return o;}
  const entry=G(0,stepTop,0);entry.name='Cooking Academy courtyard entry';
  door(0,F,entry,{width:2.21,height:2.55,double:true,screen:true,frameColor:trim});
  for(const i of [-1,1]){
   const leafX=i*.553;
   for(const q of [-.115,.115])ink(B(.027,2.14,.024,trim,leafX+q,1.27,F+.319,entry),'Academy French door slender vertical muntin',.66);
   for(const y of [.56,.89,1.27,1.66,1.99])ink(B(.86,.023,.024,trim,leafX,y,F+.320,entry),'Academy French door slender horizontal muntin',.67);
  }
  for(const x of [-half,half]){
   ink(B(.091,3.00,.10,trim,x,1.73,F+.67),'Academy canopy cream post');
   for(const z of [.25,deck+2.67*run])B(.085,.88,.085,wood,x,.57,F+z);
   const rail=B(.078,.075,deck+2.45*run,wood,x,1.03,F+(deck+2.78*run)/2);rail.rotation.x=.17;
   for(const n of [0,1,2])B(.044,.55,.044,wood,x,.61-n*.068,F+deck+.15+n*.25);
  }
  B(half*2,stepTop,deck,wood,0,stepTop/2,F+deck/2).name='Academy real courtyard landing';
  for(let i=0;i<3;i++){
   const ht=rise*(3-i);
   B(half*2,ht,run,wood,0,ht/2,F+deck+(i+.5)*run).name='Academy step on authored rise';
  }
  const canopy=B(half*2+.19,.11,.99,roofColor,0,3.47,F+.32);canopy.rotation.x=.08;
  ink(B(half*2+.20,.12,.11,trim,0,3.43,F+.81),'Academy cream porch fascia',.25);
  // The cookie is a true notched solid, not a full disc with a painted bite.
  // It stands up at the porch roofline and reads from the courtyard.
  const cookie=G(0,3.94,F+.86);cookie.name='Academy roofline cookie';
  const r=.73,shape=new T.Shape(),start=.98,end=5.99;
  shape.absarc(0,0,r,start,end,false);
  shape.quadraticCurveTo(.54,-.22,.53,-.036);
  shape.quadraticCurveTo(.36,-.024,.39,.154);
  shape.quadraticCurveTo(.22,.172,.30,.343);
  shape.quadraticCurveTo(.20,.451,r*Math.cos(start),r*Math.sin(start));
  shape.closePath();
  const cookieGeo=new T.ExtrudeGeometry(shape,{depth:.085,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:1,curveSegments:20});
  ink(M(cookieGeo,'#bd8147',0,0,0,cookie),'Academy carved bite cookie sign',.56);
  ink(B(.109,.34,.11,'#614b39',0,-.57,-.115,cookie),'Academy cookie mounting tongue',.29);
  for(const [x,y,rad] of [[-.34,.29,.066],[-.16,.48,.039],[-.48,.03,.052],[-.33,-.33,.067],[-.01,-.46,.060],[.26,-.35,.056],[.40,-.13,.036],[-.33,.09,.039]]){
   const chip=M(new T.CircleGeometry(rad,7),'#66422e',x,y,.113,cookie);chip.rotation.z=1.6+x;
   ink(chip,'Academy chocolate chip',.68);
  }
  plaque('Cooking Academy',1.05,-.042,-.03,.13,cookie,.60);
 }
 if(id==='dev'){
  const h=3.72,rise=3.40,warmRoof='#84634d';
  siding(W,h,D,group,red,true,true);roof(W,D,h,rise,warmRoof,white,group,true,'#f1eee2',true);
  // White dormers on both slopes. On the uphill photo the glazing starts
  // below a taller triangular lap-sided header and ends above a white skirt.
  sideWindows(-1,[-D*.40,-D*.27,-D*.135,0,D*.135,D*.27,D*.40],1.87,1.56,2.05,2,2);
  for(const side of [-1,1])for(const t of DEV_ROOF_DORMERS){
   const a=W*.30,frontX=a+2.65/2,y=h+rise*(1-2*frontX/(W+.42)),west=side===1;
   const d=G(side*a,y-.14,(west?-t:t)*D,side*Math.PI/2);
   d.name=west?'Dev west uphill roof dormer':'Dev east lake roof dormer';
   const color=west?'#eee9dc':'#dddccd';
   siding(west?2.86:2.58,1.70,2.65,d,color,true);
   roof(west?2.86:2.58,2.65,1.70,west?.91:1.01,warmRoof,white,d,true,color,west);
   if(west){
    for(let k=1;k<6;k++){
     const yy=.145*k,span=2.86*(1-yy/.91);
     B(span,.025,.028,'#d6d0c0',0,1.7+yy,1.342,d).name='Dev rear dormer gable lap joint';
    }
    pictureWindow(1.75,.93,0,.91,1.325,d);
    B(2.87,.13,.09,'#e9e3d6',0,.16,1.355,d).name='Dev rear dormer white baseboard';
   }else pictureWindow(1.87,1.20,0,.94,1.325,d);
  }
  for(const [x,z,yaw,y] of devChairLocal(W,D))adirondack(x,y,z,yaw,'Dev lake-facing white Adirondack chair');
  const stoneColors=['#726553','#82705a','#9e8c70','#665b4d','#8d806e','#a09279'];
  const stoneGeo=new T.IcosahedronGeometry(1,0);
  for(const [i,t] of [.12,-.38].entries()){
   const chimney=G(W*(i===0?.132:.051),h+(i===0?2.00:2.47),t*D);
   chimney.name=i===0?'Dev rear stone chimney between dormers':'Dev rear stone chimney by right gable';
   B(.64,2.77,.68,'#746857',0,1.37,0,chimney);
   for(let row=0;row<12;row++)for(let col=0;col<3;col++)for(const side of [-1,1]){
    const a=(col-1)*.213+((row%2)*2-1)*.032,yy=.13+row*.221,ri=(row*3+col+side+i+6)%stoneColors.length,rr=.105+.024*Math.sin(row*4+col);
    for(const turn of [0,1]){
     const spot=M(stoneGeo,stoneColors[(ri+turn)%stoneColors.length],turn?side*.317:a,yy,turn?a:side*.337,chimney);
     spot.scale.set(turn?.073:rr,.094,turn?rr:.073);spot.rotation.y=(row+col)*.82;
    }
   }
   B(.78,.105,.81,'#5e5650',0,2.76,0,chimney).name='Dev chimney dark cap';
  }
  const west=G(W/2,0,0,Math.PI/2);west.name='Dev House west uphill rear elevation';
  const rearRed='#9d4840',dev=BUILDINGS.find(e=>e[0]==='dev'),[,,du,dv,dw,dd]=dev;
  const setback=devHouseDeckDatum(dev)-heightAt(...world(du+dw/2,dv+dd/2));
  const wall=M(new T.BoxGeometry(D,h+setback,.032,Math.ceil(D/.49),9,1),paintedWood(T,rearRed,false),0,(h-setback)/2,.019,west);
  wall.name='Dev rear muted red vertical boards';wall.userData.softStarterSurface=true;wall.userData.softSurfaceSeam=1.45;wall.userData.softClip=true;wall.userData.softNoProjectedTexture=true;
  for(let x=-D/2+.22;x<D/2;x+=.31){
   const join=B(.012,h+setback-.29,.026,'#884036',x,(h-setback)/2+.076,.027,west);join.userData.softStarterSurface=true;
  }
  const sill=M(new T.BoxGeometry(D+.03,.26,.106,Math.ceil(D/.60),1,1),'#e9e3d3',0,.065-setback,.059,west);
  sill.name='Dev rear white foundation band';sill.userData.softStarterSurface=true;sill.userData.softInk=true;sill.userData.softDepthBias=.12;
  // The west-facing glazing and glazed door are mounted on the full West Wing face.
  for(const face of [-1,1]){
   const end=G(0,0,face*F,face===1?0:Math.PI);
   end.name=face===1?'Dev House north gable':'Dev House south gable';
   const rise=3.40;
   for(let off=.13,j=0;off<rise-.14;off+=.145,j++){
    const hw=W/2*(1-off/rise)-.028;
    for(let x=-hw+(j%2?.13:0);x<hw-.12;x+=.29){
     const line=B(.018,.108,.023,'#dddace',x,h+off-.055,.018,end);
     line.name='Dev House white cedar shake seam';line.userData.softInk=true;line.userData.softDepthBias=.48;
    }
   }
   if(face<0){
    const foot=M(new T.BoxGeometry(W-.02,.82,.11,Math.ceil(W/.60),2,1),'#d5d1c5',0,-.40,.022,end);
    foot.name='Dev southwest painted foundation wrap';foot.userData.softInk=true;foot.userData.softDepthBias=-.02;foot.userData.softSurfaceSeam=1.16;
    for(const x of [-W*.28,W*.28])window(1.52,1.71,x,1.97,.03,end,2,2);
    const pier=G(0,0,.0,0,end);pier.name='Dev south tapered stone chimney';
    const ground=heightAt(...world(du+dw/2,dv-6))-devHouseDeckDatum(dev)-.12,top=h+rise+.81;
    const chimneyWidth=y=>y<1.02?2.03:2.03-.96*Math.min(1,(y-1.02)/4.82);
    const chimneyDepth=y=>.66+.46*(chimneyWidth(y)-1.07)/.96;
    const courses=[ground,1.02,2.45,4.22,5.84,top];
    const shell=[];
    const corners=y=>{
     const w=chimneyWidth(y)/2,d=chimneyDepth(y);
     return [[-w,y,.018],[w,y,.018],[w,y,d],[-w,y,d]];
    };
    for(let i=0;i<courses.length-1;i++){
     const a=corners(courses[i]),b=corners(courses[i+1]);
     for(let f=0;f<4;f++){const k=(f+1)%4;shell.push(...[a[f],a[k],b[k],a[f],b[k],b[f]].flat());}
    }
    const core=new T.BufferGeometry();core.setAttribute('position',new T.Float32BufferAttribute(shell,3));core.computeVertexNormals();
    const mortar=M(core,new T.MeshStandardMaterial({color:'#746858',side:T.DoubleSide,roughness:.98}),0,0,0,pier);
    mortar.name='Chimney tapered mortar core';mortar.userData.softInk=true;mortar.userData.softDepthBias=-.08;
    for(let row=0,y=ground+.13;y<top-.08;row++,y+=.239){
     const w=chimneyWidth(y),dep=chimneyDepth(y),cols=Math.ceil(w/.37);
     for(let n=0;n<cols;n++){
      const x=w*((n+.5)/cols-.5),lump=M(stoneGeo,stoneColors[(n+row*3)%stoneColors.length],x,y,dep-.023,pier);
      lump.name='Rounded fieldstone on south chimney';lump.scale.set(w/cols*.59,.123,.105);lump.rotation.y=(row+n)*.56;
     }
     for(const side of [-1,1])for(let n=0;n<3;n++){
      const lump=M(stoneGeo,stoneColors[(n+row*3+side+6)%stoneColors.length],side*(w/2-.027),y,dep*(n+.54)/3,pier);
      lump.name='Stone wrapped around chimney shoulder';lump.scale.set(.105,.123,dep*.205);lump.rotation.y=(row+n)*.64;
     }
    }
    B(1.27,.145,.89,'#685b50',0,top,.37,pier).name='South stone chimney cap';
    // The marked little woodshed fronts the chimney base, not a freestanding building.
    const store=G(0,ground+.07,chimneyDepth(ground)-.087,0,pier),ww=1.95,dep=1.18,hh=1.16;
    store.name='Dev south chimney-base woodshed';
    const shedWood=['#866349','#9d7455','#916a4d','#a9815c'],shedRoof=['#776153','#886f59','#7b6150'];
    B(ww+.09,.083,dep+.08,'#72604d',0,.067,dep*.50,store).name='Woodshed timber sill';
    for(const s of [-1,1]){
     for(let i=0;i<7;i++)B(.083,hh,.154,shedWood[(i+4)%4],s*ww/2,hh/2,.09+i*.168,store).name='Woodshed vertical plank';
     for(const z of [.055,dep-.054])B(.117,hh,.117,'#745337',s*(ww/2-.06),hh/2,z,store).name='Woodshed post';
    }
    gable(ww,.68,hh,dep+.018,'#785a43',store).name='Woodshed timber gable';
    for(const side of [-1,1]){
     const r=ww/2+.12,rise=.72,theta=Math.atan2(rise,r),len=Math.hypot(r,rise);
     const slab=B(len,.087,dep+.27,shedRoof[0],side*r/2,hh+rise/2,dep/2,store);slab.rotation.z=-side*theta;
     for(let i=0;i<8;i++){
      const d=(i+.5)/8,slat=B(len/8-.009,.031,dep+.275,shedRoof[i%3],side*r*d,hh+rise*(1-d)+.058,dep/2,store);
      slat.name='Woodshed little roof shingle';slat.rotation.z=-side*theta;
     }
    }
    B(ww-.2,hh-.12,.085,'#624932',0,.60,.095,store).name='Woodshed shadowed back';
    const endGrain=['#cfac7c','#b99160','#d2aa78','#b88755'];
    for(let j=0;j<4;j++)for(let i=0;i<5;i++){
     const x=(i-2)*.303+(j%2?.13:0),y=.237+j*.216,z=dep*.67+(i%2)*.04;
     const log=M(new T.CylinderGeometry(.118-(i%3)*.008,.132,.71,9),'#80583a',x,y,z,store);log.rotation.x=Math.PI/2;log.name='Stacked split firewood';
     const cut=M(new T.CylinderGeometry(.103,.105,.023,9),endGrain[(i+j)%4],x,y,z+.352,store);
     cut.rotation.x=Math.PI/2;cut.name='Woodshed cut wood end';
    }

    continue;
   }
   for(let y=h+.145;y<h+rise-.16;y+=.145){
    const wide=W*(1-(y-h)/rise);
    const seam=B(wide-.12,.014,.035,'#cfcfc1',0,y,.037,end);
    seam.name='Dev north cedar shake horizontal edge';seam.userData.softInk=true;seam.userData.softDepthBias=.38;
   }
   const ventY=h+2.69;
   B(.34,.30,.07,'#d9d8c9',0,ventY,.065,end).name='North gable louver casing';
   B(.25,.223,.05,'#545f52',0,ventY,.12,end).name='Dev north gable vent';
   for(let j=-2;j<=2;j++)B(.25,.016,.027,'#9d9c8e',0,ventY+j*.039,.153,end);
   const upper=G(0,h+1.12,.055,0,end);upper.name='Dev north paired upper sash';
   window(1.64,1.12,0,0,.025,upper,2,3,'#eeece0');
   const logs=N=>{for(let j=0;j<12;j++){
    const yy=.14+j*.306,seg=Math.ceil(N/.78);
    for(let k=0;k<seg;k++){
     const item=B(N/seg+.012,.272,.13,['#8e4337','#884034','#8b4235'][j%3],-N/2+N*(k+.5)/seg,yy,.054,end);
     item.name='Dev north rounded red log courses';item.userData.softStarterSurface=true;
    }
   }};
   logs(W-.045);
   const bay=G(-W*.025,1.64,.175,0,end);bay.name='Dev north red-board picture bay';
   B(2.76,2.86,.15,'#793d34',0,-.20,.018,bay);
   for(let q=-1.30;q<1.32;q+=.20)B(.026,2.80,.037,'#9c5142',q,-.19,.102,bay);
   const prev=bay.children.length;
   window(2.34,1.48,0,.24,.145,bay,4,3,'#e8eadf');
   const lit=bay.children.slice(prev).filter(o=>o.material?.color?.getHex()===0x4d6566||o.material?.color?.getHex()===0x344b4c);
   for(const o of lit){o.material=o.material.clone();o.userData.dayGlass=o.material.color.getHex();}
   group.userData.setStorefrontNight=on=>{for(const [j,o] of lit.entries()){
    o.material.color.setHex(on?0x9d7543:o.userData.dayGlass);
    o.material.emissive.set(on?j%3?'#eab670':'#f7cd88':'#000000');o.material.emissiveIntensity=on?.52:0;
   }};
   const sideWindow=G(W*.305,1.76,.193,0,end);sideWindow.name='Dev north paired lower white casement';
   window(1.65,1.83,0,0,0,sideWindow,2,3,'#e8eadf');
  }
  const x=-W*.32,entry=G(x,0,F);entry.name='Dev House northeast entry and white deck';
  door(0,.055,entry,{width:1.18,height:2.45,screen:true,frameColor:'#efefe6'});
  const half=DEV_DECK.width/2,front=DEV_DECK.depth,beg=DEV_DECK.entryGap;
  const deck=B(DEV_DECK.width,.132,front-beg,'#eeeae1',0,-.066,(front+beg)/2,entry);
  deck.name='Dev House small white northeast landing';
  const plan=devNorthApproach(),stairs=G(0,0,front,0,entry);stairs.name='Four front steps to Dev House northeast landing';
  for(const [i,step] of plan.steps.entries()){
   const z=(i+.5)*DEV_NORTH_STAIRS.run,top=step.top-plan.deckTop,base=plan.grade-plan.deckTop-.031;
   B(DEV_NORTH_STAIRS.width-.026,top-base,.285,'#d8d4ca',0,(top+base)/2-.013,z,stairs).name='Dev House stair riser '+(i+1);
   B(DEV_NORTH_STAIRS.width,.044,.290,'#ede9df',0,top-.022,z+.002,stairs).name='Dev House stair tread '+(i+1);
  }
  // Retain the small level doorstep and its supports, not the marked rail.
  for(const dx of [-half+.12,half-.12])
   B(.112,DEV_LATTICE_HEIGHT,.105,'#eeeade',dx,-DEV_LATTICE_HEIGHT/2,front-.12,entry).name='Northeast deck ground support';
  plaque('Dev Team · Realmventory',2.15,-W*.18,3.29,F+.20);
  function lattice(name,a,b,height=DEV_LATTICE_HEIGHT){
   const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),lx=dx/L,lz=dz/L;
   const g=G(a[0],0,a[1],0);g.name=name;
   const point=(q,y)=>[lx*q,y,lz*q];
   // Each slat is clipped to its frame. Nothing sticks past the corner.
   for(const d of [-1,1])for(let k=-height;k<L+height;k+=.235){
    const rate=d*1.02;
    const ends=[0,L,k,k-height/rate].filter(q=>q>=0&&q<=L).map(q=>[q,rate*(q-k)]).filter(([,y])=>y<=.0001&&y>=-height-.0001).sort((a,b)=>a[0]-b[0]);
    if(ends.length<2)continue;const [u0,y0]=ends[0],[u1,y1]=ends.at(-1);
    if(u1-u0>.012)beam(point(u0,y0),point(u1,y1),.040,'#eae5d8',g).name='Clipped diagonal white lattice slat';
   }
   for(const y of [-.018,-height+.028])beam(point(0,y),point(L,y),.074,'#ede9dc',g).name='White lattice frame rail';
   for(let q=0;q<L+.001;q+=L/(Math.ceil(L/1.6)))beam(point(q,-height+.038),point(q,-.023),.061,'#e9e6d8',g).name='White lattice frame stile';
   return g;
  }
  lattice('Dev lakeside three-foot white lattice',[-W/2-.047,-F],[-W/2-.047,F+.063]);
  lattice('White lattice wraps the northeast corner',[-W/2-.047,F+.063],[x+half,F+.063]);
  lattice('White lattice under the east side of the deck',[x-half,F+.063],[x-half,F+front-.035]);

 }
 // The following models preserve their exact plan bounds. Openings on the NP
 // blocks are exterior art only; decks and occupancy remain owned by the site.
 const timber='#935e36',woodSash='#4c5049';
 function logs(w,h,d,p=group,color=timber){
  const dark='#'+new T.Color(color).offsetHSL(0,.01,-.035).getHexString(),light='#'+new T.Color(color).offsetHSL(0,.015,.032).getHexString();
  const shell=M(new T.BoxGeometry(w,h,d,Math.ceil(w/1.05),3,Math.ceil(d/1.05)),dark,0,h/2,0,p);
  shell.userData.softStarterSurface=true;shell.userData.softInk=true;shell.userData.softDepthBias=-.54;
  for(const [width,z,yaw] of [[w,d/2,0],[w,d/2,Math.PI],[d,w/2,Math.PI/2],[d,w/2,-Math.PI/2]]){
   const f=G(Math.sin(yaw)*z,0,Math.cos(yaw)*z,yaw,p),count=Math.ceil(width/1.26);
   for(let y=.135,j=0;y<h;y+=.245,j++)for(let i=0;i<count;i++){
    const log=M(new T.CylinderGeometry(.124,.124,width/count+.01,7),[color,light,color,dark,color][j%5],width*((i+.5)/count-.5),y,.012,f);
    log.rotation.z=Math.PI/2;log.userData.softInk=true;log.userData.softDepthBias=-.29;
   }
  }
 }
 function sillBase(w,d,y=.15,p=group,color='#5d584a'){B(w+.03,.19,d+.03,color,0,y-.10,0,p);}
 function slabCanopy(w,depth,y,z,p=group,color='#526052',cedar='#584334'){
  const top=B(w,.13,depth,color,0,y,z,p);top.rotation.x=.075;
  for(const x of [-w*.42,w*.42]){
   B(.17,y,.18,cedar,x,y/2,z+depth*.39,p);
   beam([x,y-.62,z+depth*.39],[x+(x<0?.51:-.51),y-.10,z+depth*.39],.11,cedar,p);
  }
  B(w,.13,.14,cedar,0,y-.10,z+depth*.40,p);
 }
 function deckRails(center,width,depth,p){
  const rail='#8d7963',half=width/2,gap=1.08;
  // Leave the already-walkable center run and both stair widths intact.
  for(const f of [-1,1]){
   const beamW=half-gap;
   if(beamW>0)B(beamW,.08,.095,rail,center+f*(half+gap)/2,.81,depth-.045,p);
   B(.09,.08,depth,rail,center+f*(half-.05),.81,depth/2,p);
   for(let x=gap+.03;x<half;x+=.14)B(.041,.74,.046,rail,center+f*x,.42,depth-.045,p);
   for(const z of [.11,depth-.07])B(.10,.81,.10,rail,center+f*(half-.05),.40,z,p);
  }
 }
 function gableCourses(w,rise,y,z,p,color){
  for(let j=.13;j<rise;j+=.245){const span=w*(1-j/rise);const n=Math.ceil(span/1.4);for(let i=0;i<n;i++){
   const a=B(span/n,.035,.045,color,span*((i+.5)/n-.5),y+j,z,p);a.userData.softInk=true;a.userData.softDepthBias=-.20;
  }}
 }
 if(id==='adler'){
  const h=3.98,rise=3.05; logs(W,h,D,group,'#ab733f');roof(W,D,h,rise,'#424742','#3f382d',group,true,'#a97340');
  gableCourses(W,rise,h,F+.038,group,'#9c6235');
  // The recognizable facade is one low black canopy, two oak panel doors,
  // and four broad dark-framed window groups around the centered threshold.
  for(const x of [-W*.357,-W*.168,W*.17,W*.36])window(W*.152,1.90,x,2.11,F+.035,group,3,2,'#4e3b2f');
  door(0,F+.045,group,{width:2.49,height:2.75,double:true,solid:true,frameColor:'#a26f43'});
  slabCanopy(W*.37,1.55,3.20,F+.54,group,'#424641');sillBase(W,D);
  const edge=G(W/2,0,0,Math.PI/2);door(D*.18,0,edge,{width:1.15,height:2.40,frameColor:'#594738'});window(.83,1.1,D*.31,2.03,0,edge,1,2);
  const ventG=G(0,0,F);B(.59,.87,.12,'#584331',0,h+rise*.57,.085,ventG);for(let y=-.34;y<.36;y+=.085)B(.47,.030,.13,'#776048',0,h+rise*.57+y,.11,ventG);
  plaque(name,2.12,0,4.69,F+.19);
 }
 if(id==='animal-hospital'){
  const h=3.20,rise=1.92,mat=BLACK_NP_SIDING,deck='#8c775d';siding(W,h,D,group,mat);roof(W,D,h,rise,'#55544e',white,group,true,'#b9b2a0');
  for(const f of [-1,1]){
   const end=G(0,0,f*F,f===1?0:Math.PI);gableCourses(W,rise,h,.033,end,'#928c7f');
   for(let y=.12,j=0;y<rise-.08;y+=.245,j++){
    const w=W*(1-(y+.07)/rise);for(let x=-w/2+.20+(j%2)*.10;x<w/2;x+=.44){
     const joint=B(.022,.122,.027,'#9f9888',x,h+y,.039,end);joint.userData.softInk=true;joint.userData.softDepthBias=-.17;
    }
   }
  }
  for(const p of [-W*.31,-W*.12,W*.28])window(.91,1.51,p,1.94,F,group,1,2,white);
  door(0,F,group,{width:1.22,height:2.41,screen:true});
  plaque('Animal Hospital',1.68,W*.145,2.58,F+.25,group,.67);
  // Existing approach remains centered and at grade. The photographed plain
  // timber landing, rail and porch canopy straddle but do not block it.
  B(W*.72,.13,1.53,deck,-W*.07,.005,F+.73);
  slabCanopy(W*.74,1.72,2.90,F+.58,group,'#53574d',deck);
  for(const s of [-1,1]){
   const inner=s*1.06,outer=s*W*.31,l=Math.abs(outer-inner),mid=(inner+outer)/2;
   B(l,.087,.092,deck,mid,.91,F+1.48);
   for(let t=.0;t<=l;t+=.16)B(.045,.84,.05,deck,inner+s*t,.49,F+1.48);
  }
  sideWindows(1,[-D*.26,D*.26],.92,1.51,1.86,1,2);
 }
 if(id==='farmers-market'){
  const h=3.18,rise=1.58;logs(W,h,D,group,'#8b532e');
  const length=G(0,0,0,Math.PI/2);roof(D,W,h,rise,'#5f6754','#403e31',length,true,'#88532f');
  door(0,F+.05,group,{width:2.20,height:2.48,double:true,frameColor:'#62462f'});
  // Rear window bays come from the southwest photo; spruce-obscured bays
  // are intentionally sparse. The front is a restrained continuity inference.
  for(const x of [-W*.24,W*.23])window(2.56,1.33,x,1.77,F+.045,group,4,2,'#594537');
  const back=G(0,0,-F,Math.PI);window(3.17,1.46,-W*.32,1.79,.06,back,4,3,'#594537');
  for(const s of [-1,1]){const e=G(s*W/2,0,0,s*Math.PI/2);gableCourses(D,rise,h,.033,e,'#6a442b');}
  plaque('Farmers Market',3.36,0,2.86,F+.21);sillBase(W,D);
 }
 if(id==='white-apts-pasture'){
  const h=2.62,rise=1.33;logs(W,h,D,group,'#9b6236');
  const axis=G(0,0,0,Math.PI/2);roof(D,W,h,rise,'#59645a','#48453a',axis,true,'#96603a');
  for(const [i,x] of [-W*.25,0,W*.25].entries()){
   const deck=G(x,.28,F);door(0,.045,deck,{width:.93,height:2.20,screen:true,frameColor:woodSash});
   for(const j of [-1,1])window(1.34,1.09,x+j*1.82,1.53,F+.055,group,2,1,woodSash);
  }
  const rear=G(0,0,-F,Math.PI);
  for(const x of [-W*.40,-W*.15,W*.13,W*.37])door(x,.035,rear,{width:.91,height:2.23,screen:true,frameColor:woodSash});
  for(const [i,frac] of [-.461,-.327,-.244,-.04,.052,.22,.291,.44].entries())window(i===0||i>=5?.87:1.85,1.20,W*frac,1.49,.045,rear,i===0||i>=5?1:4,2,woodSash);
  // East and opposite gables: two short windows and one screen/service door.
  for(const s of [-1,1]){
   const e=G(s*W/2,0,0,s*Math.PI/2);gableCourses(D,rise,h,.04,e,'#734c30');
   for(const x of [-D*.33,-D*.16])window(.86,.73,x,1.74,.045,e,1,1,woodSash);
   door(D*.19,.055,e,{width:.95,height:2.23,screen:true,frameColor:woodSash});
  }
  for(const x of [-W*.33,W*.33]){B(.44,.91,.49,'#8c8b7b',x,h+rise+.26,0);B(.54,.095,.57,'#716e64',x,h+rise+.73,0);}
  sillBase(W,D);
 }
 if(id==='white-apts-woods'){
  const h=2.64,rise=1.38;logs(W,h,D,group,'#9c663a');roof(W,D,h,rise,'#5b645b','#503b2f',group,true,'#9c663a');
  const front=G(0,.28,F);deckRails(0,4.5,2.1,front);door(0,.04,front,{width:.95,height:2.17,screen:true,frameColor:'#4c5550'});
  for(const x of [-W*.26,W*.26])window(.92,.96,x,1.46,0,front,1,2,white);
  vent(.55,.52,0,h+rise*.53-.28,.08,front);
  for(const f of [-1,1])sideWindows(f,[-D*.28,D*.25],.87,.83,1.57,1,2,white);
  const back=G(0,0,-F,Math.PI);for(const x of [-W*.26,W*.26])window(.84,.83,x,1.54,0,back,1,2,white);
 }
 if(id==='white-apts-gold'){
  const h=2.72,rise=1.51,color=BLACK_NP_SIDING;siding(W,h,D,group,color);
  const axis=G(0,0,0,Math.PI/2);roof(D,W,h,rise,'#575c56',white,axis,true,'#acaf9d');
  // Existing NP5 landing is fixed by the approved compass deck, off center.
  const south=G(-W/2,.28,0,-Math.PI/2),offset=D*.29;deckRails(offset,2.6,1.65,south);
  door(offset,0,south,{width:.99,height:2.26,screen:true,frameColor:'#bfc2b0'});
  for(const x of [-D*.43,-D*.11,D*.15,D*.40])window(1.04,1.18,x,1.48,0,south,1,2,white);
  door(0,F+.045,group,{width:.94,height:2.29,screen:true,frameColor:'#bfc2b0'});
  for(const f of [-1,1])window(.96,1.11,f*W*.24,1.66,F+.045,group,1,2,white);
 }
 if(id==='shared'){
  const h=3.46,rise=1.99;siding(W,h,D,group,streetWall(id,'#963d32'),true);
  const aisle=G(0,0,0,Math.PI/2);roof(D,W,h,rise,'#666452',white,aisle,true,'#e1e0d8');
  for(const x of [-W*.245,W*.245])door(x,F+.04,group,{width:3.21,height:2.57,double:true,solid:true});
  plaque('Sam & Ella’s Bloodthorn Butchers',W*.416,-W*.245,3.04,F+.26,group,.36);
  plaque('Nightfall Munitions',W*.39,W*.245,3.04,F+.26,group,.39);
  for(const x of [-W*.431,0,W*.431])window(1.44,1.36,x,1.64,F+.04,group,3,2,white);
  const g=G(W/2,0,0,Math.PI/2);
  window(1.75,1.36,-D*.24,1.75,0,g,3,2);door(D*.20,0,g,{width:1.00,height:2.39});
  vent(.49,.57,0,h+rise*.58,.13,g);
  for(let x=-W/2+.18;x<W/2;x+=.45)B(.07,.12,.23,white,x,h-.02,F+.10);
 }
 const sign=mountStorefrontSign(T,{id,W,F,group,mesh,box});
 if(sign)group.userData.setStorefrontNight=sign.userData.setNight;
 return true;
}
