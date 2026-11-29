// Approximate waterfront placement. The reference fixes facing and landmarks,
// not a surveyed pin. Preserve the beach, swim dock and existing trees.
export const PODIUM=Object.freeze({u:128,v:-72,yaw:Math.PI/2});
export const CANOES=Object.freeze([[13,-6,1.59],[9,3,1.55],[6,12,1.52]]);
export function mountWaterfrontPodium(T,{stage,world,heightAt,mesh,box,blockers}){
 const [x,z]=world(PODIUM.u,PODIUM.v),p=new T.Group(),y=heightAt(x,z);
 p.name='Fire Circle carved wood podium';p.position.set(x,y,z);p.rotation.y=PODIUM.yaw;p.userData.staticWorld=true;stage.add(p);
 const rings=16,profiles=[[0,.405],[.155,.356],[.49,.298],[.92,.272],[1.34,.306]],points=[],idx=[];
 for(let j=0;j<profiles.length;j++)for(let i=0;i<=rings;i++){
  const [Y,r]=profiles[j],a=i/rings*Math.PI*2,b=1+.11*Math.cos(a*5+.32)+.049*Math.sin(a*8+j*.5);
  points.push(Math.cos(a)*r*b+.015*j,Y+.019*(j?Math.sin(a*3):0),Math.sin(a)*r*b);
  if(j<profiles.length-1&&i<rings){const n=j*(rings+1)+i,m=n+rings+1;idx.push(n,m,n+1,n+1,m,m+1);}
 }
 const trunk=new T.BufferGeometry();trunk.setAttribute('position',new T.Float32BufferAttribute(points,3));trunk.setIndex(idx);trunk.computeVertexNormals();
 mesh(trunk,'#86563b',0,0,0,p).name='Tapered live-edge cedar trunk pedestal';
 function rod(points,r,c){
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),12,r,6,false);
  return mesh(g,c,0,0,0,p);
 }
 for(const a of [-1.5,-.92,-.48,.08,.61,1.01,1.55,2.05,2.64,3.12,3.68,4.13]){
  const sign=Math.cos(a*17)>0?1:-1;
  rod(profiles.map(([v,r],i)=>[Math.cos(a+.022*i*sign)*r*1.033+.015*i,v+.025,Math.sin(a+.022*i*sign)*r*1.025]),.009,iColor(sign));
 }
 function iColor(s){return s>0?'#684635':'#a97454';}
 const irregular=new T.Shape(),coords=[[-.52,-.34],[-.12,-.39],[.32,-.40],[.51,-.30],[.54,.14],[.33,.30],[-.13,.35],[-.52,.29],[-.56,-.03]];
 coords.forEach(([a,b],i)=>i?irregular.lineTo(a,b):irregular.moveTo(a,b));irregular.closePath();
 const slab=new T.ExtrudeGeometry(irregular,{depth:.104,bevelEnabled:true,bevelThickness:.022,bevelSize:.018,bevelSegments:2,steps:1});
 const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.88}),color=new Float32Array(slab.attributes.position.count*3);
 for(const group of slab.groups){
  const base=new T.Color(group.materialIndex===0?'#9e744c':'#674b36');
  for(let i=group.start;i<group.start+group.count;i++)color.set(base.toArray(),i*3);
 }
 slab.setAttribute('color',new T.BufferAttribute(color,3));
 const cap=mesh(slab,paint,0,1.326,-.012,p);cap.userData.softVertexPaint=true;cap.userData.softSurfaceSeam=.56;
 cap.rotation.x=-1.42;cap.name='Broad slanted bark-edged podium slab';
 // Render the small speaker step behind the lectern on both backends.
 for(const dx of [-.38,.38])box(.10,.19,.58,'#61432e',dx,.108,-.64,p);
 box(.89,.105,.62,'#815d42',0,.209,-.64,p).name='Low wood speaker step behind the podium';
 // Map south is negative world Z. Wrap the little chipmunk carving onto
 // the wood's curved south side rather than stamping the audience face.
 const centerAngle=Math.atan2(-Math.cos(PODIUM.yaw),Math.sin(PODIUM.yaw));
 const carved=(pts,w=.007)=>{
  const vertices=pts.map(([horizontal,v])=>{
   const a=centerAngle-horizontal/.304;
   let j=profiles.findIndex(([height])=>height>=v);j=Math.max(1,j);
   const [lo,r0]=profiles[j-1],[hi,r1]=profiles[j],t=(v-lo)/(hi-lo);
   const r=(r0+(r1-r0)*t)*(1+.11*Math.cos(a*5+.32)+.049*Math.sin(a*8+(j-1+t)*.5))+.013;
   return [Math.cos(a)*r+.015*(j-1+t),v,Math.sin(a)*r];
  });
  const ink=rod(vertices,w,'#4d3024');ink.name='South-facing incised chipmunk carving';
 };
 // Curled tail, perched body, ear, nose and the little pale stripes down its back.
 carved([[-.035,.78],[-.102,.775],[-.167,.828],[-.184,.924],[-.159,1.024],[-.111,1.049],[-.074,1.002],[-.092,.937],[-.133,.893],[-.111,.838],[-.067,.825]],.010);
 carved([[-.091,.770],[-.043,.813],[.023,.866],[.067,.918],[.098,.963],[.107,1.003],[.132,.981],[.154,.953],[.189,.931],[.207,.909],[.169,.885],[.111,.881],[.105,.851],[.150,.829],[.117,.811],[.038,.794],[.016,.749],[.056,.730],[-.019,.722],[-.068,.735],[-.091,.770]],.009);
 carved([[.144,.936],[.151,.935]],.009);
 carved([[.172,.912],[.190,.907]],.005);
 carved([[-.074,.777],[-.033,.824],[.022,.874],[.063,.913]],.006);
 carved([[-.056,.757],[-.019,.804],[.038,.852],[.084,.900]],.005);
 blockers.push([PODIUM.u-3.1,PODIUM.v-3.5,6.2,7,PODIUM.yaw]);
 const canoe=(u,v,yaw,c)=>{
  const [x,z]=world(u,v),g=new T.Group();g.name='Canoe pulled up on shore';g.position.set(x,heightAt(x,z)+.036,z);g.rotation.y=yaw;g.userData.staticWorld=true;stage.add(g);
  const stations=[[-1.78,.035],[-1.49,.27],[-.89,.398],[0,.436],[.89,.398],[1.49,.27],[1.78,.035]],s=stations.length,verts=[],indices=[];
  for(const [z,w] of stations)for(const [a,Y] of [[-1,.225],[-.72,.060],[0,.020],[.72,.06],[1,.225]]){
   verts.push(w*a,Y+.100*(Math.abs(z)/1.78)**4,z);
  }
  for(let r=0;r<s-1;r++)for(let j=0;j<4;j++){const a=r*5+j,b=a+5;indices.push(a,b,a+1,a+1,b,b+1);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
  mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.84,side:T.DoubleSide}),0,0,0,g);
  for(const side of [-1,1]){
   const rail=new T.CatmullRomCurve3(stations.map(([z,w])=>new T.Vector3(side*w,.239+.100*(Math.abs(z)/1.78)**4,z)));
   mesh(new T.TubeGeometry(rail,21,.025,6,false),'#b38a55',0,0,0,g);
  }
  for(const z of [-.92,.74])box(.72,.037,.128,'#b88a59',0,.199,z,g);
  const floor=box(.45,.022,1.82,'#9a7451',0,.053,0,g);
  floor.name='Canoe slat footwell';return g;
 };
 const boats=CANOES.map(([a,b,c],i)=>canoe(a,b,c,['#58755b','#9a5142','#b19b60'][i]));
 return {podium:p,canoes:boats};
}
