// Reuse one baked procedural sky and small fixed geometry. No render-to-texture
// reflection pass, extra viewport, or per-frame geometry allocation.
export function makeStormSkyTexture(T){
 const w=64,h=32,data=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const v=y/(h-1),u=x/w,i=(y*w+x)*4,cl=Math.sin(u*12.57+v*9.1)*.57+Math.cos(u*31.41-v*14)*.43;
  const glow=Math.exp(-(((v-.57)/.35)**2))*61+cl*9;
  data[i]=52+glow;data[i+1]=67+glow;data[i+2]=86+glow;data[i+3]=255;
 }
 const a=new T.DataTexture(data,w,h,T.RGBAFormat);a.mapping=T.EquirectangularReflectionMapping;a.colorSpace=T.SRGBColorSpace;
 a.magFilter=T.LinearFilter;a.minFilter=T.LinearFilter;a.needsUpdate=true;return a;
}
export const CAMP_SURFACE_DRY_HALF_LIFE=38;
const spots=[[962,490,1],[973,475,1.2],[948,472,1.15],[953,451,.95],[966,416,.90],[976,378,.92],[951,317,.80],
 [911,479,1.45],[901,461,1.16],[917,495,1.26],[656,294,1],[617,317,1],[653,361,1],[615,461,1],[601,550,.90],[117,221,1],[100,255,1],[112,285,1],[78,373,.95],[82,425,1.1]];
const hash=(n)=>.5+.5*Math.sin(n*13.671+.33);
export const WEATHER_WORLD_BUDGET=Object.freeze({landRings:9,waterRings:12,splash:10,nearPools:6});
export function mountWeatherWorld(T,{stage,world,mapUV,shorelineEdge,floor,soft=false,isGround=()=>true}){
 const root=new T.Group();root.name='Reflective rain puddles and water ripples';root.visible=false;stage.add(root);
 const env=soft?null:makeStormSkyTexture(T);
 const mat=new T.MeshStandardMaterial({color:'#748a9c',roughness:.16,metalness:.38,envMap:env,
  envMapIntensity:.83,emissive:'#60778c',emissiveIntensity:.15,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:0});
 mat.userData.weatherWater=true;
 const baseColor=new T.Color('#748a9c'),lit=new T.Color('#d1e7fb');
 const pools=spots.map(([u,v,size],i)=>{
  const [x,z]=world(u,v),g=new T.Group();root.add(g);g.position.set(x,0,z);g.name='Rain puddle '+i;
  const geo=new T.CircleGeometry(1,19).rotateX(-Math.PI/2),a=geo.attributes.position;
  const yaw=i*1.49,c=Math.cos(yaw),s=Math.sin(yaw),w=.80*size,h=.39*size,yd=floor(x,z);
  let ymax=yd,ymin=yd;
  for(let j=0;j<a.count;j++){
   const r=1+.16*Math.sin(j*2.4)+.075*Math.cos(j*4.2);
   const X=a.getX(j)*r*w,Z=a.getZ(j)*r*h;
   const dx=c*X-s*Z,dz=s*X+c*Z,at=floor(x+dx,z+dz);
   ymax=Math.max(ymax,at);ymin=Math.min(ymin,at);a.setXYZ(j,dx,yd,dz);
  }
  const top=Math.min(ymax+.031,yd+.075);
  for(let j=0;j<a.count;j++)a.setY(j,top);
  a.needsUpdate=true;geo.computeVertexNormals();
  const overlay=new T.Mesh(geo,mat);overlay.renderOrder=8;overlay.userData.softGlass=true;overlay.userData.weatherWater=true;g.add(overlay);
  return {g,x,z,top,w,h,c,s,valid:ymax-ymin<.29,dist:0};
 });
 const splashGeo=new T.BufferGeometry();
 {
  const a=[];
  for(let i=0;i<4;i++){
   const x=Math.cos(i*Math.PI/2),z=Math.sin(i*Math.PI/2);
   a.push(x*.12-z*.095,0,z*.12+x*.095,x*.72,.70+(i%2)*.24,z*.72,x*.22+z*.10,.11,z*.22-x*.10);
  }
  splashGeo.setAttribute('position',new T.Float32BufferAttribute(a,3));splashGeo.computeVertexNormals();
 }
 const ringGeo=new T.RingGeometry(.82,1,15);
 function bits(count,geo,name){
  return Array.from({length:count},(_,i)=>{
   const mat=new T.MeshBasicMaterial({color:'#dbeefa',transparent:true,depthWrite:false,side:T.DoubleSide,opacity:0});
   const mesh=new T.Mesh(geo,mat);mesh.renderOrder=10;mesh.userData.softGlass=true;mesh.name=name;root.add(mesh);
   return {mesh,mat,i,slot:-1,valid:false,site:null};
  });
 }
 const splashes=bits(WEATHER_WORLD_BUDGET.splash,splashGeo,'White ground splash');
 const land=bits(WEATHER_WORLD_BUDGET.landRings,ringGeo,'Puddle expanding rain ring');
 const drops=bits(WEATHER_WORLD_BUDGET.waterRings,ringGeo,'Lake rain ring');
 for(const o of [...land,...drops])o.mesh.rotation.x=-Math.PI/2;
 const near=[];
 let wet=0;
 return {root,get wetness(){return wet;},step(dt,t,state,{enabled,x,z,interior,reduced}){
  wet=enabled?wet+(state.intensity-wet)*(1-Math.exp(-dt*(state.intensity>wet?.62:Math.LN2/CAMP_SURFACE_DRY_HALF_LIFE))):0;
  root.visible=enabled&&!interior&&wet>.026;
  if(!root.visible)return;
  const flash=state.flash||0;
  mat.opacity=wet*(.39+flash*.28);mat.color.copy(baseColor).lerp(lit,flash*.72);
  mat.envMapIntensity=.83+flash*.64;mat.emissiveIntensity=.14+flash*.70;
  near.length=0;
  for(const p of pools){
   p.dist=(p.x-x)**2+(p.z-z)**2;
   p.g.visible=p.valid&&p.dist<24*24;
   if(p.g.visible&&p.dist<15*15)near.push(p);
  }
  near.sort((a,b)=>a.dist-b.dist);if(near.length>WEATHER_WORLD_BUDGET.nearPools)near.length=WEATHER_WORLD_BUDGET.nearPools;
  const raining=!reduced&&state.rain>.06;
  for(const o of land){
   const pool=near[o.i%near.length],loop=t*(1.17+.046*(o.i%3))+o.i*.372,slot=Math.floor(loop),age=loop-slot;
   if(raining&&pool&&(o.slot!==slot||o.site!==pool)){
    const a=hash(slot+o.i*51)*Math.PI*2,d=Math.sqrt(hash(slot+o.i*5+2))*.43;
    const dx=Math.cos(a)*pool.w*d,dz=Math.sin(a)*pool.h*d;
    o.mesh.position.set(pool.x+pool.c*dx-pool.s*dz,pool.top+.006,pool.z+pool.s*dx+pool.c*dz);
    o.slot=slot;o.site=pool;
   }
   o.mesh.visible=!!(raining&&pool);
   if(!o.mesh.visible)continue;
   o.mesh.scale.setScalar(.029+age*(.13+(o.i%3)*.016));o.mat.opacity=state.rain*.58*Math.sin(Math.PI*age);
  }
  for(const o of splashes){
   const loop=t*2.7+o.i*.477,slot=Math.floor(loop),age=loop-slot;
   if(raining&&(slot!==o.slot||(o.mesh.position.x-x)**2+(o.mesh.position.z-z)**2>95)){
    const pool=o.i%3===0?near[o.i%near.length]:null;
    const a=hash(slot*8+o.i*13)*Math.PI*2,d=1.30+hash(slot*2+o.i*17)*6;
    const px=pool?pool.x+.31*Math.cos(a):x+Math.cos(a)*d,pz=pool?pool.z+.13*Math.sin(a):z+Math.sin(a)*d;
    o.valid=pool||isGround(px,pz);o.mesh.position.set(px,pool?pool.top+.006:floor(px,pz)+.033,pz);
    o.mesh.rotation.y=a;o.slot=slot;
   }
   o.mesh.visible=!!(raining&&o.valid&&age<.53);
   if(!o.mesh.visible)continue;
   const size=.031+age*.115;
   o.mesh.scale.set(size,.028+.10*Math.sin(age*Math.PI),size);o.mat.opacity=state.rain*.70*(1-age*1.7);
  }
  const [u,v]=mapUV(x,z),lakeNear=raining&&u<shorelineEdge(v)+245;
  for(const o of drops){
   o.mesh.visible=lakeNear;if(!lakeNear)continue;
   const loop=t*.87+o.i*.613,slot=Math.floor(loop),age=loop-slot;
   if(slot!==o.slot||Math.abs(o.v-v)>80){
    const h=(n)=>.5+.5*Math.sin(n*24.746+o.i*9.31);
    o.slot=slot;o.v=v;
    const row=v-130+260*h(slot);
    const [rx,rz]=world(shorelineEdge(row)-11-80*h(slot+3),row);
    o.mesh.position.set(rx,-2.639,rz);
   }
   o.mesh.scale.setScalar(.11+age*(.33+.06*(o.i%3)));o.mat.opacity=state.rain*.66*Math.sin(Math.PI*age);
  }
 }};
}
