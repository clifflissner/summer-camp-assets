import {motherBermRocks} from './crc-mother-berm.js';
import {makeWaterfrontSwing} from './waterfront-swing.js';
// Bearings reconciled from downhill, shoreline, Daisy, and water-facing references.
// Not survey coordinates. Boat dimensions are approximately the RS Zest spec.
export const DAISY={u:20,v:49,w:7.5,d:7.5};
export const DAISY_SWING=[52,46];
export const WATER_FEATURES={slide:[-95,162],blob:[-97,220],court:[12,127],boats:[[-140,51],[-120,89],[-132,132],[-111,252],[-145,300],[-120,363]]};
const STEP_Z=-2.05,DECK_TOP=.56;
export function daisySurface(x,z,world,heightAt){
 const [px,pz]=world(DAISY.u,DAISY.v),a=x-px,b=z-pz,top=heightAt(px,pz)+DECK_TOP;
 if(Math.abs(a)<=DAISY.w/2&&Math.abs(b)<=DAISY.d/2)return Math.max(0,top-heightAt(x,z));
 if(a>DAISY.w/2&&a<DAISY.w/2+1.32&&Math.abs(b-STEP_Z)<.81)
  return Math.max(0,top-(1+Math.floor((a-DAISY.w/2)/.33))*.133-heightAt(x,z));
 return 0;
}
export function mountWaterfrontLandmarks(T,{stage,world,heightAt,mesh,box,chair,blockers}){
 const colors={pale:'#c39867',light:'#d5a474',dark:'#99724d',rail:'#bd8a55',red:'#93362f',blue:'#224b8b',yellow:'#f1c625'};
 const water=-2.67;
 const at=(name,u,v,level=heightAt(...world(u,v)))=>{const g=new T.Group(),[x,z]=world(u,v);g.name=name;g.position.set(x,level,z);stage.add(g);return g;};
 const bar=(g,a,b,r,color)=>{
  const from=new T.Vector3(...a),to=new T.Vector3(...b),v=to.clone().sub(from);
  const o=mesh(new T.CylinderGeometry(r,r,v.length(),8),color,...from.lerp(to,.5).toArray(),g);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;
 };
 const panel=(g,points,color)=>{
  const p=new T.BufferGeometry();
  p.setAttribute('position',new T.Float32BufferAttribute((points.length===3?points:[points[0],points[1],points[2],points[0],points[2],points[3]]).flat(),3));
  p.computeVertexNormals();
  return mesh(p,new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.83}),0,0,0,g);
 };
 const deck=at('Daisy viewing deck with red Adirondack chairs',DAISY.u,DAISY.v,heightAt(...world(DAISY.u,DAISY.v))+DECK_TOP);
 const {w,d}=DAISY;
 for(let z=-d/2+.085;z<d/2;z+=.173)box(w,.088,.167,z<0?colors.pale:colors.light,0,-.046,z,deck);
 for(const x of [-w/2+.22,w/2-.22])for(const z of [-d/2+.23,0,d/2-.23]){
  box(.23,.70,.24,colors.dark,x,-.35,z,deck);
  box(.12,1.01,.12,colors.rail,x,.50,z,deck);
 }
 for(const level of [.27,.55,.91]){
  box(.11,.11,d,colors.rail,-w/2+.19,level,0,deck);
  for(const z of [-d/2+.22,d/2-.22])box(w-.29,.11,.11,colors.rail,0,level,z,deck);
  for(const [a,b] of [[-d/2+.18,STEP_Z-.80],[STEP_Z+.80,d/2-.18]])box(.10,.11,b-a,colors.rail,w/2-.16,level,(a+b)/2,deck);
 }
 for(const [x,z,a] of [[-1.37,-2.43,-1.57],[-1.37,-.84,-1.57],[-1.37,.84,-1.57],[-1.37,2.43,-1.57],[1,2.43,-2.32],[1,-2.43,-.86]]){
  chair(deck,x,.01,z,a,colors.red);
 }
 for(let i=0;i<4;i++){
  box(.33,.105,1.59,colors.pale,w/2+.165+i*.33,-.1855-i*.133,STEP_Z,deck);
 }
 for(const z of [STEP_Z-.80,STEP_Z+.80]){
  bar(deck,[w/2,.82,z],[w/2+1.21,.35,z],.051,colors.rail);
  for(const [x,y] of [[w/2,.36],[w/2+1.16,-.070]])box(.105,.98,.105,colors.rail,x,y,z,deck);
 }
 const fence=(x0,x1,z0,z1)=>blockers.push([DAISY.u+x0/.12,DAISY.v+z0/.12,(x1-x0)/.12,(z1-z0)/.12]);
 fence(-w/2,-w/2+.12,-d/2,d/2);
 fence(-w/2,w/2,-d/2,-d/2+.12);fence(-w/2,w/2,d/2-.12,d/2);
 fence(w/2-.13,w/2,-d/2,STEP_Z-.81);fence(w/2-.13,w/2,STEP_Z+.81,d/2);
 const swing=makeWaterfrontSwing(T,{stage,world,heightAt,mesh,box,u:DAISY_SWING[0],v:DAISY_SWING[1],yaw:-Math.PI/2+.08});
 swing.name='Second honey-colored swing behind the Daisy';
 blockers.push([DAISY_SWING[0]-5.8,DAISY_SWING[1]-6.2,11.6,12.4]);
 if(typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=344;c.height=94;
  const a=c.getContext('2d');
  if(a){
   a.fillStyle='#b48c5b';a.fillRect(0,0,344,94);a.strokeStyle='#896034';a.lineWidth=3;a.strokeRect(4,4,336,86);
   a.font='bold 42px Georgia';a.fillStyle='#624c36';a.textAlign='center';a.textBaseline='middle';a.fillText('THE DAISY',172,49);
   const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
   const plaque=mesh(new T.PlaneGeometry(1.03,.282),new T.MeshBasicMaterial({map:tex,toneMapped:false}),w/2-.151,.89,-1.96,deck);
   plaque.rotation.y=Math.PI/2;plaque.name='The Daisy rail plaque';plaque.userData.softDecal=.64;
  }
 }
 const swimDock=at('Light tan floating composite EZ Dock',15,204,water+.15);
 const docks=['#c2b89b','#c8bea4','#c4baa0'],slot='#b1a589';
 const span=(x,z,w,d)=>{
  const nx=Math.round(w/1.20),nz=Math.round(d/1.12),dx=w/nx,dz=d/nz;
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const a=x+(i+.5)*dx-w/2,b=z+(j+.5)*dz-d/2;
   box(dx-.018,.160,dz-.018,docks[(i+2*j)%3],a,-.076,b,swimDock);
   box(dx-.11,.005,dz-.11,slot,a,.006,b,swimDock);
   box(dx-.142,.007,dz-.146,docks[(i+2*j)%3],a,.010,b,swimDock).userData.weatherWetSurface=.82;
   for(const p of [-1,1])box(.11,.009,.071,slot,a+p*(dx/2-.063),.018,b,swimDock);
  }
 };
 span(-2.7,-5.2,8.6,1.14);span(-2.7,5.2,8.6,1.14);span(-7.72,.03,1.44,11.55);
 for(const x of [-7.6,-3.3,1.4])for(const z of [-5.67,5.67])box(.099,.89,.10,'#a3aeb0',x,.055,z,swimDock);
 // Stone facing runs down the lakeward face of the new tree berm.
 const rocks=new T.IcosahedronGeometry(1,1),shoreRock=['#756f62','#888176','#a09988','#685f50','#938977'];
 for(const [i,[u,v,s]] of motherBermRocks().entries()){
  const [x,z]=world(u,v);
  const rock=mesh(rocks,shoreRock[i%5],x,heightAt(x,z)+s*.28,z,stage);
  rock.rotation.y=i*2.39;rock.scale.set(s*1.22,s*.69,s*1.30);rock.name='Lake-facing Mother Tree berm rock';
 }
 const slide=at('Waterfront blue and yellow inflatable slide',...WATER_FEATURES.slide,water);
 slide.rotation.y=-Math.PI/2+.06;
 const ramp=[[-.52,3.57],[-.14,3.52],[.37,2.64],[.95,1.51],[1.60,.71],[2.24,.26],[2.91,.18]];
 for(const s of [-1,1]){
  const x=s*1.05;
  panel(slide,[[x,.30,-1.64],[x,3.50,-.52],[x,.22,1.97]],colors.yellow);
  bar(slide,[x,.29,-1.64],[x,3.63,-.54],.17,colors.blue);
  for(let i=1;i<ramp.length;i++){const [z0,y0]=ramp[i-1],[z,y]=ramp[i];bar(slide,[x,y0+.10,z0],[x,y+.09,z],.145,colors.blue);}
 }
 for(let i=1;i<ramp.length;i++){const [z0,y0]=ramp[i-1],[z,y]=ramp[i];panel(slide,[[-1.03,y0,z0],[1.03,y0,z0],[1.03,y,z],[-1.03,y,z]],i===1?'#b8c9cf':'#adc0c9');}
 bar(slide,[-1.10,3.71,-.52],[1.10,3.71,-.52],.147,colors.blue);
 bar(slide,[-1.13,.24,-1.53],[1.13,.24,-1.53],.26,colors.blue);
 const blob=at('AquaGlide Blob water trampoline',...WATER_FEATURES.blob,water);
 const torus=mesh(new T.TorusGeometry(1.87,.35,9,16),colors.blue,0,.32,0,blob);torus.rotation.x=-Math.PI/2;
 mesh(new T.CylinderGeometry(1.82,1.82,.08,24),'#263e48',0,.471,0,blob);
 for(let i=0;i<4;i++){const a=i*Math.PI/2,o=mesh(new T.TorusGeometry(1.872,.36,9,5,.48),colors.yellow,0,.32,0,blob);o.rotation.x=-Math.PI/2;o.rotateZ(a-.12);}
 box(1.17,.27,.63,colors.yellow,0,.19,2.34,blob);
 const boats=WATER_FEATURES.boats.map(([u,v],i)=>{
  const boat=at('RS Zest sailboat '+(i+1),u,v,water+.018);boat.rotation.y=[-.5,-.90,-1.15,.46,.39,.65][i];
  const pale='#eef1e8',rail='#afc7c6',green=i%2?'#a9d536':'#97d331',yellow=i%2?'#f4e424':'#eddb31';
  const rows=[[-1.78,.05],[-1.35,.55],[-.53,.736],[.72,.73],[1.57,.46],[1.78,.11]];
  for(let j=1;j<rows.length;j++){const [z0,w0]=rows[j-1],[z1,w1]=rows[j];
   panel(boat,[[-w0,.27,z0],[w0,.27,z0],[w1,.27,z1],[-w1,.27,z1]],j===2||j===3?rail:pale);
   for(const s of [-1,1])panel(boat,[[s*w0,.27,z0],[s*w1,.27,z1],[s*w1*.60,.035,z1],[s*w0*.60,.035,z0]],pale);
  }
  bar(boat,[0,.25,-.56],[0,4.95,-.56],.027,'#384047');
  bar(boat,[0,.95,-.56],[.06,.95,1.47],.027,'#384047');
  panel(boat,[[0,4.75,-.55],[.05,2.67,.22],[.09,1.03,.74],[0,1.03,-.55]],green);
  panel(boat,[[0,4.75,-.55],[.06,4.70,-.31],[.13,2.98,.76],[.05,2.67,.22]],yellow);
  panel(boat,[[.05,2.67,.22],[.13,2.98,.76],[.07,1.03,1.49],[.09,1.03,.74]],yellow);
  return boat;
 });
 const court=at('Sand volleyball court east of the Dev Team building',...WATER_FEATURES.court);
 for(const x of [-2.21,2.21])box(.038,.028,9.4,'#d9b379',x,.054,0,court);
 for(const z of [-4.7,4.7])box(4.45,.028,.038,'#d9b379',0,.054,z,court);
 for(const x of [-2.66,2.66])box(.055,2.38,.065,'#dbd7ca',x,1.19,0,court);
 for(const y of [1.54,1.69,1.84,1.99,2.14,2.29])box(5.34,y===2.29?.059:.011,.018,'#ded9cd',0,y,0,court);
 for(let x=-2.60;x<=2.61;x+=.15)box(.011,.74,.015,'#a5a39a',x,1.92,0,court);
 for(const s of [-1,1]){
  const u=WATER_FEATURES.court[0]+s*2.66/.12,v=WATER_FEATURES.court[1];
  blockers.push([u-.4,v-.4,.8,.8]);
 }
 return {deck,swimDock,slide,blob,boats,court,swing};
}
