// Each actual post gets its own luminous lens and baked-style pool. There
// are no new (per-pixel or shadow-casting) scene lights on a mobile GPU.
const TAU=Math.PI*2;
export function makeNightLamps(T,stage,initialFloor){
 const pools=new T.Group();pools.name='Night street-lamp ground pools';pools.visible=false;stage.add(pools);
 const lampMaterial=new T.MeshBasicMaterial({color:'#ffdfa6',toneMapped:false});
 const poolMaterial=new T.MeshBasicMaterial({vertexColors:true,transparent:true,toneMapped:false,depthWrite:false,
  side:T.DoubleSide,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 const glowColors=['#ffba68','#ffb26b','#cc6936','#934a23'].map(c=>new T.Color(c));
 const lamps=[];let on=false,floor=initialFloor;
 function updateGrade(o){
  const p=o.geometry.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,floor(o.position.x+p.getX(i),o.position.z+p.getZ(i))+.095);
  p.needsUpdate=true;o.geometry.computeBoundingSphere();
 }
 function register(lens,{radius=2.55,heat=1}={}){
  const center=lens.getWorldPosition(new T.Vector3()), pos=[0,0,0],first=glowColors[0];
  const rgba=[first.r,first.g,first.b,.37*heat],idx=[],edges=24;
  const spans=[.27,.51,.77,1],alpha=[.29,.15,.056,0];
  for(const [row,r] of spans.entries())for(let i=0;i<edges;i++){
   const a=i/edges*TAU,rad=radius*r*(.97+.025*Math.sin(a*3+.72)+.014*Math.cos(5*a));
   pos.push(rad*Math.cos(a),0,rad*Math.sin(a));
   const col=glowColors[row],value=alpha[row]*heat;rgba.push(col.r,col.g,col.b,value);
   const a0=1+row*edges+i,b0=1+row*edges+(i+1)%edges;
   if(row===0)idx.push(0,b0,a0);
   else idx.push(a0-edges,b0-edges,b0,a0-edges,b0,a0);
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
   .setAttribute('color',new T.Float32BufferAttribute(rgba,4)).setIndex(idx);
  const pool=new T.Mesh(geo,poolMaterial);pool.position.set(center.x,0,center.z);pool.renderOrder=3;
  pool.name='Warm pool under '+lens.name;pool.userData.softLampPool=true;pool.userData.softVertexPaint=true;pool.userData.softGroundEdge=true;pool.userData.road=90;
  pools.add(pool);updateGrade(pool);
  const entry={lens,dry:lens.material,pool};lamps.push(entry);
  lens.material=on?lampMaterial:entry.dry;
  lens.userData.nightLamp=true;
 }
 return {register,setFloor(fn){floor=fn;for(const e of lamps)updateGrade(e.pool);},
  setNight(value){on=!!value;pools.visible=on;for(const e of lamps)e.lens.material=on?lampMaterial:e.dry;},
  get count(){return lamps.length;}};
}
