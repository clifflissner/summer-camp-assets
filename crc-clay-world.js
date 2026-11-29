// Keep photo-blockout dimensions and UVs. These are artwork meshes, not colliders.
const roundedCache=new Map();
export function clayBox(T,w,h,d){
 const dims=[w,h,d],min=Math.min(...dims);
 if(min<.072||(min<.16&&Math.max(...dims)/min>6)||Math.max(...dims)>38)return new T.BoxGeometry(w,h,d);
 const k=dims.map(n=>n.toFixed(4)).join('/');
 if(roundedCache.has(k))return roundedCache.get(k);
 const r=Math.min(.105,min*.195),half=dims.map(n=>n/2),core=half.map(n=>n-r);
 const vertices=[],uvs=[],ns=[],faces=[];
 const put=(pts,normal)=>{
  const base=vertices.length/3;
  const ax=Math.abs(normal[0])>.5?1:0,bx=ax===1?2:Math.abs(normal[1])>.5?2:1;
  for(const p of pts){vertices.push(...p);ns.push(...normal);uvs.push(.5+p[ax]/dims[ax],.5+p[bx]/dims[bx]);}
  const [a,b,c]=pts,U=b.map((v,i)=>v-a[i]),V=c.map((v,i)=>v-a[i]);
  const f=(U[1]*V[2]-U[2]*V[1])*normal[0]+(U[2]*V[0]-U[0]*V[2])*normal[1]+(U[0]*V[1]-U[1]*V[0])*normal[2]>0;
  faces.push(base,base+(f?1:2),base+(f?2:1));
  if(pts.length===4)faces.push(base,base+(f?2:3),base+(f?3:2));
 };
 for(let a=0;a<3;a++)for(const sign of [-1,1]){
  const b=(a+1)%3,c=(a+2)%3,v=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([B,C])=>{
   const p=[0,0,0];p[a]=sign*half[a];p[b]=B*core[b];p[c]=C*core[c];return p;
  });
  const n=[0,0,0];n[a]=sign;put(v,n);
 }
 for(let a=0;a<3;a++){
  const b=(a+1)%3,c=(a+2)%3;
  for(const B of [-1,1])for(const C of [-1,1]){
   const v=[[-1,0],[1,0],[1,1],[-1,1]].map(([A,t])=>{
    const p=[0,0,0];p[a]=A*core[a];p[b]=B*(t?core[b]:half[b]);p[c]=C*(t?half[c]:core[c]);return p;
   });
   const n=[0,0,0];n[b]=B*Math.SQRT1_2;n[c]=C*Math.SQRT1_2;put(v,n);
  }
 }
 for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){
  const s=[x,y,z];put(s.map((_,j)=>s.map((n,i)=>n*(i===j?half[i]:core[i]))),s.map(n=>n/Math.sqrt(3)));
 }
 const g=new T.BufferGeometry();g.type='ClayBeveledBox';g.parameters={width:w,height:h,depth:d};
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(faces);g.userData.sharedClay=true;
 // Keep uncommon architectural dimensions from increasing the long-lived cache.
 if(roundedCache.size<560)roundedCache.set(k,g);
 return g;
}
export function clayPine(T,r=1,h=1,segments=9){
 const profile=[[0,-.44],[.64,-.44],[.93,-.36],[1,-.25],[.84,-.073],[.56,.17],[.26,.38],[.064,.50],[0,.53]];
 const g=new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a*r,b*h)),segments);
 g.userData.softClayScenery=true;return g;
}
export function claySky(T,scene){
 const material=new T.ShaderMaterial({
  uniforms:{sky:{value:new T.Color('#aec7d4')},peach:{value:new T.Color('#F7E6D4')},sun:{value:new T.Color('#FFE8C8')}},
  vertexShader:'varying vec3 arc; void main(){arc=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 arc; uniform vec3 sky; uniform vec3 peach; uniform vec3 sun;
   void main(){vec3 v=normalize(arc); float y=clamp(v.y,0.,1.);
   vec3 color=mix(peach,sky,smoothstep(-.04,.55,y));float halo=pow(max(0.,dot(v,normalize(vec3(-.54,.24,-.71)))),9.);
   gl_FragColor=vec4(mix(color,sun,halo*.48),1.);
   #include <colorspace_fragment>
  }`,
  side:T.BackSide,depthWrite:false,fog:false
 });
 const globe=new T.Mesh(new T.SphereGeometry(167,22,12),material);globe.name='Painted warm-to-blue camp sky';globe.renderOrder=-300;scene.add(globe);
 const drySky=new T.Color('#aec7d4'),dryHaze=new T.Color('#F7E6D4'),drySun=new T.Color('#FFE8C8'),cool=new T.Color('#bdd9fa');
 return {place(cam){globe.position.copy(cam.position);globe.visible=!scene.userData.night;},
  weather(cloud,flash,tints){
   material.uniforms.sky.value.copy(drySky).lerp(tints[0],cloud).lerp(cool,flash*.46);
   material.uniforms.peach.value.copy(dryHaze).lerp(tints[2],cloud).lerp(cool,flash*.63);
   material.uniforms.sun.value.copy(drySun).lerp(tints[1],cloud).lerp(cool,flash*.24);
  }};
}

export function paintCampMark(c,style,x,y,ink){
 c.save();c.translate(x,y);c.fillStyle=c.strokeStyle=ink;c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
 c.beginPath();
 if(style==='castle-crest'){
  c.moveTo(-23,19);c.lineTo(-21,-13);c.lineTo(-14,-13);c.lineTo(-14,-21);c.lineTo(-7,-21);c.lineTo(-7,-13);c.lineTo(7,-13);c.lineTo(7,-21);c.lineTo(14,-21);c.lineTo(14,-13);c.lineTo(21,-13);c.lineTo(23,19);c.closePath();c.stroke();c.beginPath();c.moveTo(-7,19);c.lineTo(-7,7);c.quadraticCurveTo(0,-3,7,7);c.lineTo(7,19);c.stroke();
 }else if(style==='jail-shield'){
  c.moveTo(0,-23);c.bezierCurveTo(9,-17,19,-16,24,-16);c.bezierCurveTo(24,4,17,17,0,24);c.bezierCurveTo(-17,17,-24,4,-24,-16);c.quadraticCurveTo(-9,-16,0,-23);c.stroke();c.beginPath();c.moveTo(-10,0);c.lineTo(0,11);c.lineTo(13,-6);c.stroke();
 }else if(style==='hospital-cross'){
  c.roundRect(-6,-22,12,44,3);c.roundRect(-22,-6,44,12,3);c.fill();
 }else if(style==='vial-mark'){
  c.moveTo(-8,-17);c.lineTo(8,-17);c.lineTo(7,-5);c.quadraticCurveTo(25,11,12,20);c.quadraticCurveTo(0,23,-12,20);c.quadraticCurveTo(-25,12,-7,-5);c.closePath();c.stroke();
  c.beginPath();c.moveTo(-15,10);c.quadraticCurveTo(-3,3,14,11);c.stroke();
 }else{
  c.ellipse(0,10,13,10,0,0,2*Math.PI);c.fill();
  for(const [a,b] of [[-16,-3],[-7,-13],[6,-14],[16,-5]]){c.beginPath();c.ellipse(a,b,4.8,6.7,a*.025,0,2*Math.PI);c.fill();}
 }
 c.restore();
}
