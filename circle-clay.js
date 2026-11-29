import {SCENERY_SHADOW_LAYER} from './clay-avatar/zoe-vinyl.js';
// Visual treatment only: the survey-inspired trace, walking surfaces and colliders stay put.
const tau=2*Math.PI;
const hash=n=>{let k=Math.imul((n|0)^0x61ac3f,0x45d9f3b);k=Math.imul(k^(k>>>16),0x45d9f3b);return ((k^(k>>>16))>>>0)/4294967296;};
export const vergeWobble=a=>.21*Math.sin(5*a+.3)+.13*Math.sin(9*a+1.7)+.075*Math.sin(17*a+.5);
export function circleSkin(T,{inner,outer,cx,cz,heightAt,y,feather}){
 const p=[],indices=[],rgba=[],segments=128,core=inner>.001?8:12;
 const rows=[...Array.from({length:core+1},(_,i)=>[i/core,-feather,1]),
  [1,-feather*.55,.63],[1,-feather*.23,.23],[1,0,0]];
 for(const [t,offset,alpha] of rows){
  for(let i=0;i<=segments;i++){
   const a=i*tau/segments,r=inner+t*(outer+offset+vergeWobble(a)-inner);
   const x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;
   p.push(x-cx,heightAt(x,z)+y,z-cz);rgba.push(1,1,1,alpha);
  }
 }
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<segments;i++){
  const a=j*(segments+1)+i,b=a+segments+1;
  indices.push(a,a+1,b,a+1,b+1,b);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgba,4));g.setIndex(indices);g.computeVertexNormals();
 return g;
}
export function scatterCircleVerge(T,{mesh,cx,cz,outer,heightAt,reject}){
 const pebble=new T.IcosahedronGeometry(1,1),blades=new T.CapsuleGeometry(.038,.16,2,5);
 for(let i=0;i<112;i++){
  const a=(i+hash(i+17)*.85)*tau/112;
  const b=outer+vergeWobble(a),grass=hash(i+81)>.43;
  const d=b+(grass?.05+hash(i+53)*.60:-.35+hash(i+53)*.43);
  // Cull generated props in place; don't relocate them or touch planted beds.
  // Leave room for their entire footprint beyond the loose gravel shoulder.
  if(d<b+(grass?.30:.27))continue;
  const x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;
  if(reject(x,z,grass?.14:.13)||hash(i+611)<.24)continue;
  const y=heightAt(x,z);
  if(grass){
   const tint=['#708953','#869857','#8e9d61','#9ba468'][i%4];
   for(let k=-1;k<=1;k++){
    const h=.64+hash(i*3+k+147)*.58;
    const tuft=mesh(blades,tint,x+k*.048,y+.08*h,z+(1-Math.abs(k))*.044);
    tuft.name='Low clay grass at the Circle Drive verge';tuft.rotation.z=-k*.32;
    tuft.rotation.y=a;tuft.scale.set(.86,h,.85);
   }
  }else{
   const r=.050+hash(i+75)*.071;
   const stone=mesh(pebble,['#a18a71','#ab947f','#bca689','#959081'][i%4],x,y+.045,z);
   stone.name='Rounded clay pebble at the Circle Drive verge';stone.scale.set(r,r*.44,r*.75);
   stone.rotation.y=i*2.39;
  }
 }
}
// Preserve fog, weather palettes, and time-of-day endpoints. Only change the
// balance of the clear-weather key/fill that the storm controller works from.
export function campLightingProfile(day){
 return {...day,sky:'#fff0e0',ground:'#c5a992',sun:'#ffe3be',
  ambientIntensity:day.ambientIntensity*.83,sunIntensity:day.sunIntensity*1.105};
}
export function campPlayerRim(T){
 // A view-dependent edge fill in player materials, not a scene spotlight.
 // Nearby walls no longer inherit a moving pool of the camper's rim light.
 const patched=new WeakSet();
 const strength={value:0},tint={value:new T.Color('#ffe1be')};
 const side={value:new T.Vector3(.54,.82,.18).normalize()};
 const warm=new T.Color('#ffe1be'),cloud=new T.Color('#c7dcff'),moon=new T.Color('#dfd0c3');
 function install(material){
  if(!material?.isMeshStandardMaterial||patched.has(material))return;
  const before=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,renderer){
   before.call(this,shader,renderer);
   shader.uniforms.realmRimStrength=strength;
   shader.uniforms.realmRimTint=tint;
   shader.uniforms.realmRimSide=side;
   shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
    uniform float realmRimStrength;
    uniform vec3 realmRimTint;
    uniform vec3 realmRimSide;`).replace('#include <opaque_fragment>',`
    float realmEdgeDot = max(0.0, dot(normal, normalize(vViewPosition)));
    float realmEdge = pow(1.0 - min(1.0, realmEdgeDot), 2.45);
    float realmShoulder = 0.22 + 0.78 * max(0.0, dot(normal, realmRimSide));
    outgoingLight += realmRimTint * realmRimStrength * realmEdge * realmShoulder *
      (0.37 + 0.63 * sqrt(max(diffuseColor.rgb, vec3(0.0))));
    #include <opaque_fragment>`);
  };
  material.customProgramCacheKey=()=>key+'|realm-avatar-rim';
  material.needsUpdate=true;
  patched.add(material);
 }
 return (rig,_camera,_ts,{active=true,night=false,storm=0,sheltered=false}={})=>{
  if(!active||!rig?.visible){strength.value=0;return;}
  const wet=Math.max(0,Math.min(1,Number.isFinite(storm)?storm:0));
  strength.value=(night?.11+.055*wet:.16+.075*wet)*(sheltered?.80:1);
  tint.value.copy(night?moon:warm).lerp(cloud,wet*(night?.25:.38));
  // Outfit and wet-weather materials can be swapped by player animation.
  // Visit visible pieces; each distinct material is patched only once.
  rig.traverseVisible(o=>{if(o.isMesh){if(Array.isArray(o.material))o.material.forEach(install);else install(o.material);}});
 };
}
export function warmSunShadows(T,renderer,stage,sun,cx,cz,offset=[-32,35,-43]){
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
 renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=Number(T.REVISION)<187?T.PCFSoftShadowMap:T.PCFShadowMap;
 // Vendored Three r187 uses the softer PCF kernel; PCFSoftShadowMap is removed.
 sun.position.set(cx+offset[0],offset[1],cz+offset[2]);sun.target.position.set(cx,0,cz);stage.add(sun.target);
 sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 sun.shadow.camera.layers.set(SCENERY_SHADOW_LAYER);sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true;
 Object.assign(sun.shadow.camera,{left:-39,right:39,top:41,bottom:-41,near:1,far:117});
 sun.shadow.camera.updateProjectionMatrix();
 sun.shadow.normalBias=.040;sun.shadow.bias=-.00019;sun.shadow.radius=4.2;sun.shadow.intensity=.84;
 const center=new T.Vector3();
 stage.updateMatrixWorld(true);
 stage.traverse(o=>{
  const mat=o.material;
  if(!o.isMesh||!mat?.isMeshStandardMaterial) return;
  o.receiveShadow=true;
  if(o.userData.road||mat.transparent||o.geometry.type==='PlaneGeometry'||o.geometry.type==='CircleGeometry'||o.geometry.type==='RingGeometry')return;
  const ref=o.isInstancedMesh?o:o.geometry;
  if(!ref.boundingSphere)ref.computeBoundingSphere();
  const bounds=ref.boundingSphere;if(!bounds)return;
  center.copy(bounds.center).applyMatrix4(o.matrixWorld);
  const radius=bounds.radius*o.matrixWorld.getMaxScaleOnAxis();
  o.castShadow=center.y+radius>.26&&radius>.115;
  if(o.castShadow)o.layers.enable(SCENERY_SHADOW_LAYER);
 });
 // Scroll the shadow atlas in stable, coarse steps, never on camera turns.
 renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 let X=cx,Z=cz,last=-Infinity;
 return (x,z,now,day)=>{
  if(!day){sun.castShadow=false;return;}
  const wake=!sun.castShadow;sun.castShadow=true;
  if(!wake&&(now-last<160||Math.abs(x-X)<9&&Math.abs(z-Z)<9))return;
  X=Math.round(x/4)*4;Z=Math.round(z/4)*4;last=now;
  sun.position.set(X+offset[0],offset[1],Z+offset[2]);sun.target.position.set(X,0,Z);
  sun.shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true;
 };
}

// The no-WebGL walkthrough casts static silhouettes onto the same terrain
// using the real scene meshes and the same sun direction. One small map is
// baked at startup; the Canvas painter only projects the visible ground cells.
export function bakeCircleSun(T,stage,{cx,cz,heightAt,sunOffset=[-32,35,-43]}){
 const side=768,x0=cx-33,x1=cx+35,z0=cz-29,z1=cz+40,spanX=x1-x0,spanZ=z1-z0;
 const mask=document.createElement('canvas');mask.width=mask.height=side;
 const raw=mask.getContext('2d'),v=new T.Vector3(),center=new T.Vector3();
 if(!raw)return;
 stage.updateMatrixWorld(true);
 stage.traverse(o=>{
  const ma=o.material,g=o.geometry;
  if(!o.isMesh||!o.visible||!ma?.isMeshStandardMaterial||ma.transparent||o.userData.road||g.type==='PlaneGeometry'||g.type==='CircleGeometry'||g.type==='RingGeometry')return;
  if(!g.boundingSphere)g.computeBoundingSphere();
  center.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);
  const radius=g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis(),y=heightAt(center.x,center.z);
  if(center.y+radius-y<.42||center.x-radius>x1||center.z-radius>z1||center.x+radius<x0-28||center.z+radius<z0-36)return;
  const points=[],pos=g.attributes.position,ix=g.index;
  for(let i=0;i<pos.count;i++){
   v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld);
   const h=Math.max(0,v.y-heightAt(v.x,v.z)),a=v.x-h*sunOffset[0]/sunOffset[1],b=v.z-h*sunOffset[2]/sunOffset[1];
   points.push([(a-x0)*side/spanX,(b-z0)*side/spanZ]);
  }
  // Rasterize in a single winding direction (ground projection flips some faces).
  raw.beginPath();
  for(let i=0;i<(ix?.count??pos.count);i+=3){
   const a=points[ix?ix.getX(i):i],b=points[ix?ix.getX(i+1):i+1],c=points[ix?ix.getX(i+2):i+2];
   const area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(area)<.03)continue;
   raw.moveTo(...a);raw.lineTo(...(area>0?b:c));raw.lineTo(...(area>0?c:b));raw.closePath();
  }
  raw.fill();
 });
 const tile=document.createElement('canvas');tile.width=tile.height=side;
 const painter=tile.getContext('2d');painter.filter='blur(5px)';painter.drawImage(mask,0,0);painter.filter='none';
 painter.globalCompositeOperation='source-in';painter.fillStyle='#665145';painter.fillRect(0,0,side,side);
 painter.globalCompositeOperation='destination-in';
 // Fade out the boundary of the bounded bake, so it never shows as a square.
 for(const horiz of [true,false]){
  const grad=painter.createLinearGradient(0,0,horiz?side:0,horiz?0:side);
  grad.addColorStop(0,'transparent');grad.addColorStop(.055,'black');grad.addColorStop(.945,'black');grad.addColorStop(1,'transparent');
  painter.fillStyle=grad;painter.fillRect(0,0,side,side);
 }
 const pos=[],uv=[],ix=[],n=30;
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const x=x0+spanX*i/n,z=z0+spanZ*j/n;
  pos.push(x,heightAt(x,z)+.092,z);uv.push(i/n,1-j/n);
  if(j&&i){const d=j*(n+1)+i,a=d-(n+2);ix.push(a,a+n+1,a+1,a+1,a+n+1,d);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 const o=new T.Mesh(g,new T.MeshBasicMaterial({color:0x000000}));
 o.userData.road=90;o.userData.softShadow=tile;o.name='Soft sunlight silhouettes in compatibility view';
 stage.add(o);
}
