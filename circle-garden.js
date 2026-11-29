export const CIRCLE_GARDEN_SCALE=.77;
export const fitGarden=(u,v)=>[615+(u-615)*CIRCLE_GARDEN_SCALE,190+(v-190)*CIRCLE_GARDEN_SCALE];
export const GARDEN_CENTER=fitGarden(621,179);
// East-side flower border tip sits just inside the flagstone perimeter.
const postOriginal=[531.4,180];
export const CIRCLE_LAMP_FLOWER_TIP=fitGarden(postOriginal[0]-8.0,postOriginal[1]);
export const CIRCLE_MARKER_POST=fitGarden(...postOriginal);
const bedSpecs=[
 [648,167,25,9,-.40], [643,216,31,10,.31],
 [599,224,22,6,-.52], [592,156,14,6,.43], [565,210,22,8,-.63]
];
export function mountCircleGarden(T,{stage,world,heightAt,mesh,box,surface,blockers,chair,registerLamp=()=>{}}){
 let state=72;const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 const g=new T.Group();g.name='Photo-matched Circle Drive garden and seated entry';stage.add(g);
 const plant=new T.SphereGeometry(1,8,6),stone=new T.IcosahedronGeometry(1,1),wiry=new T.CylinderGeometry(.012,.018,1,4);
 const leafColors=['#425938','#526c34','#65813d','#7a8c3d','#809347'],petals=['#e3bd50','#efd163','#cdaf46','#e5c965'];
 const lump=(geom,color,x,y,z,a,b,d)=>{const o=mesh(geom,color,x,y,z,g);o.scale.set(a,b,d);o.userData.softStarterSurface=true;return o;};
 for(const [k,[u,v,rx,rz,angle]] of [...bedSpecs,[...postOriginal,8.0,5.3,.35]].entries()){
  const vertex=([x,z],lift)=>{
   const [wu,wv]=[u+Math.cos(angle)*x-Math.sin(angle)*z,v+Math.sin(angle)*x+Math.cos(angle)*z];
   const [a,b]=world(...fitGarden(wu,wv));return [a,heightAt(a,b)+lift,b];
  };
  const delta=a=>1+Math.sin(a*3+k)*.17+Math.sin(a*5+.6)*.075;
  const count=k===5?17:25,points=Array.from({length:count},(_,i)=>{
   const a=i*Math.PI*2/count,n=delta(a);return [Math.cos(a)*rx*n,Math.sin(a)*rz*n];
  });
  const pos=[...vertex([0,0],.056),...points.flatMap(p=>vertex(p,.055))],idx=[];
  for(let i=0;i<count;i++)idx.push(0,1+(i+1)%count,1+i);
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setIndex(idx);geom.computeVertexNormals();
  const soil=mesh(geom,surface(geom,'#392c23'),0,0,0,g);soil.name='Curved, dark mulched garden bed';soil.userData.road=6;soil.userData.softStarterSurface=true;
  for(const [i,p] of points.entries()){
   if(k!==5&&i%6===4)continue;
   const [x,y,z]=vertex(p,.047),edge=lump(stone,['#a1957c','#b3a78e','#928a77','#bbb19d'][i%4],x,y,z,.16+random()*.22,.036+random()*.025,.105+random()*.067);
   edge.rotation.y=i*.64+random();
  }
  function shrub(x,y,z,h,i){
   for(let j=0;j<8;j++){
    const theta=j*2.399+i,d=h*(j?.62:.06),l=leafColors[(i+j)%5];
    const o=lump(plant,l,x+Math.cos(theta)*d,y+h*(.38+j%4*.11),z+Math.sin(theta)*d,h*(.55+j%3*.056),h*.46,h*.46);
    o.rotation.y=theta;
   }
  }
  if(k!==5){
   const placements=[[-.62,-.15],[-.28,.36],[.16,-.31],[.54,.19],[.8,-.17]];
   for(const [i,[a,b]] of placements.entries()){
    if((i+k)%5===3)continue;
    const [x,y,z]=vertex([a*rx,b*rz],.06);
    shrub(x,y,z,.20+random()*.36,i+k*2);
   }
   const [x,y,z]=vertex([.33*rx,-.36*rz],.06),s=.23+random()*.17;
   const b=lump(stone,['#766f61','#8a8576','#a29784'][k%3],x,y+s*.24,z,s*1.19,s*.73,s*.84);b.rotation.y=k*.83;
  }
  for(let i=0;i<(k===5?23:17);i++){
   const a=i*2.39996,n=(.29+.57*Math.sqrt((i+.4)/23))*delta(a);
   const [x,y,z]=vertex([Math.cos(a)*rx*n,Math.sin(a)*rz*n],.06),stem=.06+random()*.14;
   const stalk=lump(wiry,leafColors[i%4],x,y+stem/2,z,.84,stem,1);stalk.rotation.z=(random()-.5)*.40;
   lump(plant,leafColors[i%4],x+.027,y+stem*.48,z+.028,.071,.060,.064);
   if(k===5||i%7===1)lump(plant,k===5?petals[i%4]:['#d75139','#dd6c55','#f0c455'][i%3],x,y+stem,z,.040+random()*.018,.026,.045);
  }
 }
 const [pu,pv]=CIRCLE_MARKER_POST,[px,pz]=world(pu,pv),py=heightAt(px,pz);
 box(.25,4.82,.26,'#703f2d',px,py+2.41,pz,g).name='Tall square timber post in small yellow flower island';
 box(.035,4.68,.22,'#8f5940',px-.126,py+2.42,pz,g);
 box(.33,.16,.32,'#795139',px,py+4.82,pz,g);
 box(.39,.06,.08,'#4f4438',px-.22,py+3.93,pz,g);
 const lampFace=new T.MeshStandardMaterial({color:'#9f9476',emissive:'#000000',roughness:.77});
 const head=box(.19,.235,.205,lampFace,px-.37,py+3.79,pz,g);head.name='Circle Drive working light';
 registerLamp(head);
 blockers.push([pu-2,pv-2,4,4]);
 for(const [i,uv] of [[590,212],[634,172],[663,207]].entries()){
  const [u,v]=fitGarden(...uv),[x,z]=world(u,v),y=heightAt(x,z),w=.32+i*.025;
  mesh(new T.CylinderGeometry(w,w*.69,.31,12),'#574638',x,y+.165,z,g).name='Weathered planter pot';
  mesh(new T.CylinderGeometry(w+.020,w+.016,.061,12),'#70604c',x,y+.317,z,g);
  mesh(new T.CylinderGeometry(w*.90,w*.90,.04,12),'#3b3028',x,y+.326,z,g);
  for(let j=0;j<8;j++){
   const a=j*2.399,d=w*(.23+j*.087),s=.069+j%3*.023;
   lump(plant,leafColors[j%5],x+Math.cos(a)*d,y+.38+j%3*.035,z+Math.sin(a)*d,s,s*.82,s);
   if(j%2===0)lump(plant,'#d66045',x+Math.cos(a)*d,y+.46+j%3*.03,z+Math.sin(a)*d,.047,.027,.045);
  }
  blockers.push([u-2.5,v-2.5,5,5]);
 }
 for(const [i,uv] of [[593,173],[597,185],[596,201],[616,212],[635,200],[635,180]].entries()){
  const [u,v]=fitGarden(...uv),[x,z]=world(u,v),a=Math.atan2(GARDEN_CENTER[0]-u,GARDEN_CENTER[1]-v)+.2*(i%2?.75:-.75);
  chair(g,x,heightAt(x,z)+.04,z,a,i%3?'#a97036':'#895127');
  blockers.push([u-3,v-3,6,6]);
 }
 return g;
}
