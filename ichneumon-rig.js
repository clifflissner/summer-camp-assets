import * as T from 'three';
import {smooth,mix,TAU,footfall} from './ichneumon-motion.js?v=120';
export function makeIchneumon(scene){
const P=(x,y,z)=>new T.Vector3(x,y,z);
let seed=517;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const material=(color,props={})=>new T.MeshStandardMaterial({color,roughness:.84,metalness:0,...props});
const clay=material(0xa46c45),coat=material(0xffffff,{vertexColors:true}),cream=material(0xd5a878),warm=material(0xc79357),muzzle=material(0xdcbc89),ridge=material(0x442b38),ridgeTip=material(0x6d4140),toe=material(0x604038),nose=material(0x351f27),black=material(0x20171d),eye=material(0xe6ae54,{emissive:0x513113,emissiveIntensity:.39}),shine=material(0xffedbc,{emissive:0xa37950,emissiveIntensity:.45});
const sph=new T.SphereGeometry(1,24,16),lowBall=new T.IcosahedronGeometry(1,1);
function mesh(parent,geo,mat){const o=new T.Mesh(geo,mat);parent.add(o);return o;}
function ball(parent,mat,x,y,z,sx,sy,sz,geo=sph){
 const o=mesh(parent,geo,mat);o.userData.claySurface=true;o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;return o;
}
function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;}
function strand(parent,points,widths,mat,{rings=24,sides=9}={}){
 const curve=new T.CatmullRomCurve3(points.map(a=>P(...a))),frame=curve.computeFrenetFrames(rings,false),vs=[],ix=[];
 for(let i=0;i<=rings;i++){
  const t=i/rings,q=t*(widths.length-1),k=Math.min(widths.length-2,Math.floor(q)),w=mix(widths[k],widths[k+1],q-k);
  for(let j=0;j<=sides;j++){
   const a=j/sides*TAU,p=curve.getPointAt(t).addScaledVector(frame.normals[i],w*Math.cos(a)).addScaledVector(frame.binormals[i],w*Math.sin(a));vs.push(...p.toArray());
   if(i<rings&&j<sides){const x=i*(sides+1)+j,y=x+sides+1;ix.push(x,x+1,y,y,x+1,y+1);}
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setIndex(ix);geo.computeVertexNormals();
 const nor=geo.attributes.normal,u=P(0,0,0),v=P(0,0,0);
 for(let i=0;i<=rings;i++){const l=i*(sides+1),r=l+sides;u.fromBufferAttribute(nor,l).add(v.fromBufferAttribute(nor,r)).normalize();nor.setXYZ(l,u.x,u.y,u.z);nor.setXYZ(r,u.x,u.y,u.z);}
 const o=mesh(parent,geo,mat);o.userData.claySurface=true;o.castShadow=true;return o;
}
// Hand-painted rosettes are baked into the clay surface rather than floating decals.
function spotted(parent,x,y,z,sx,sy,sz,amount){
 const geo=new T.SphereGeometry(1,56,38),p=geo.attributes.position,clr=[],spots=[];
 for(let i=0;i<amount;i++){
  const yaw=rand()*TAU,h=mix(-.37,.91,rand()),r=Math.sqrt(1-h*h),width=mix(.086,.17,rand());
  spots.push({q:P(r*Math.sin(yaw),h,r*Math.cos(yaw)),width,seed:rand()*TAU});
 }
 const top=new T.Color(0xad784c),bottom=new T.Color(0xe5bd85),saddle=new T.Color(0x805038),edges=new T.Color(0x4d2c30),centers=new T.Color(0x895641),rgb=new T.Color();
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),v=P(x,y,z);
  rgb.copy(top).lerp(bottom,smooth((-y+.38)/1.32)*.69).lerp(saddle,smooth((y-.2)/.75)*.57);
  for(const s of spots){
   const distance=Math.hypot(v.x-s.q.x,v.y-s.q.y,(v.z-s.q.z)*1.40)*(1+.075*Math.sin(17*x+12*z+s.seed));
   if(distance>s.width)continue;
   rgb.lerp(edges,.98*(1-smooth((distance/s.width-.78)/.21)));
   rgb.lerp(centers,.63*(1-smooth((distance/s.width-.21)/.34)));
  }
  rgb.multiplyScalar(.97+.03*Math.sin(x*45+z*39+y*13));clr.push(rgb.r,rgb.g,rgb.b);
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(clr,3));
 const o=ball(parent,coat,x,y,z,sx,sy,sz,geo);o.userData.softVertexPaint=true;return o;
}
const animal=group(scene),spine=group(animal,0,.78,0);animal.name='Ichneumon';
const torso=spotted(spine,0,.015,-.034,.391,.310,.965,62);
const shoulders=ball(spine,clay,0,.012,.392,.297,.229,.47);
const rump=ball(spine,clay,0,-.008,-.545,.295,.212,.404);
const belly=ball(spine,cream,0,-.133,.09,.336,.200,.604);
const head=group(animal,0,.815,.783);head.name='Ichneumon head';
const cranium=spotted(head,0,.018,.117,.275,.282,.344,25);
ball(head,muzzle,0,-.084,.364,.182,.111,.279).rotation.x=.17;
ball(head,cream,0,.013,.388,.153,.081,.266).rotation.x=.12;
ball(head,nose,0,-.019,.641,.078,.049,.051);
ball(head,shine,-.018,.012,.674,.022,.013,.012);
strand(head,[[-.163,-.087,.402],[-.092,-.111,.52],[0,-.104,.568],[.091,-.11,.52],[.162,-.086,.402]],[.006,.009,.008,.009,.006],nose);
const ears=[],eyes=[];
for(const d of [-1,1]){
 const e=group(head,d*.194,.238,.124);e.rotation.z=-d*.27;
 ball(e,ridge,0,.008,0,.101,.128,.061);ball(e,ridgeTip,0,.007,.042,.066,.086,.029);ears.push(e);
 const g=group(head,d*.207,.071,.282);g.rotation.y=d*.61;
 ball(g,ridge,0,0,0,.082,.049,.032).rotation.z=d*.15;
 ball(g,eye,0,0,.026,.059,.032,.020).rotation.z=d*.15;
 ball(g,black,.008,-.001,.046,.021,.026,.011);
 ball(g,shine,-.01,.013,.051,.011,.009,.006);eyes.push(g);
 ball(head,warm,d*.204,.116,.276,.092,.040,.054).rotation.z=d*.31;
 for(let i=0;i<3;i++)strand(head,[[d*.101,-.057-i*.019,.504],[d*.173,-.049-i*.02,.508],[d*(.247+i*.019),-.062-i*.025,.449-i*.018]],[.0045,.004,.0016],muzzle,{rings:9,sides:5});
}
const mane=group(spine);
for(let i=0;i<11;i++){
 const t=i/10,z=mix(.85,-.39,t),y=.242,h=.09+.193*Math.sin((.18+t*.78)*Math.PI);
 for(const d of [-1,1]){
  const x=d*(.037+.043*rand()),w=.067-.026*t;
  strand(mane,[[x,y,z],[x+d*.044,y+h*.56,z-.046],[x+d*.062,y+h,z-.226],[x+d*.079,y+h*.73,z-(.315+.032*Math.cos(i*5+d))]],[w,w*.83,w*.44,.004],i%3===1?ridgeTip:ridge,{rings:14,sides:9});
 }
}
const tail=group(spine,0,.012,-.77);
strand(tail,[[0,0,0],[.036,-.052,-.28],[.203,-.065,-.63],[.368,.041,-.92],[.345,.265,-1.085],[.184,.386,-1.09],[-.007,.344,-.989]],[.125,.107,.087,.068,.051,.033,.006],clay,{rings:40,sides:16});
strand(tail,[[.357,.17,-1.04],[.326,.29,-1.09],[.196,.387,-1.092],[.061,.373,-1.045],[-.022,.342,-.976]],[.063,.056,.045,.031,.004],ridge,{rings:24,sides:13});

const legs=[];
for(const [front,z,offset] of [[true,.512,0],[false,-.576,.19]])for(const d of [-1,1]){
 const leg=group(animal,d*(front?.253:.263),0,z);
 const upper=ball(leg,front?clay:warm,0,0,0,front?.118:.141,.27,front?.128:.149);
 const lower=ball(leg,toe,0,0,0,.073,.25,.079);
 const paw=group(leg);paw.name=(front?'Front':'Hind')+(d<0?' left':' right')+' paw';
 ball(paw,toe,0,0,.035,.105,.068,.145);
 for(let i=0;i<3;i++)ball(paw,cream,(i-1)*.044,-.003,.144,.019,.020,.023);
 legs.push({front,d,leg,upper,lower,paw,offset:offset+(d>0?.5:0)});
}
const axis=P(0,1,0);
function link(mesh,a,b){
 const v=b.clone().sub(a);
 mesh.position.copy(a).lerp(b,.5);
 mesh.scale.y=v.length()*.64;
 mesh.quaternion.setFromUnitVectors(axis,v.normalize());
}
let distance=0,lookYaw=0;
function move(st,mode,t,clock,prev,dt,ground=null){
 const speed=Math.min(2.3,Math.hypot(st.x-prev.x,st.z-prev.z)/Math.max(dt,.001));if(dt>0)distance+=speed*dt;
 const gait=distance/.985,walk=smooth(speed/.52),bob=walk*.017*Math.cos(gait*2*TAU)+.009*Math.sin(clock*3.1),breathe=1+Math.sin(clock*3.0)*.016;
 animal.position.set(st.x,0,st.z);animal.rotation.y=st.yaw;
 spine.position.y=.655+bob;
 spine.rotation.set(.021*Math.cos(gait*TAU)*walk,.061*Math.sin(gait*TAU)*walk,.034*Math.sin(gait*TAU)*walk);
 torso.scale.x=.391*breathe;shoulders.scale.x=.297*breathe;belly.scale.y=.200*breathe;rump.rotation.z=-spine.rotation.z*.76;
 head.position.y=.706+bob-.085*st.focus+.021*Math.sin(clock*2.0);
 head.rotation.x=.065*Math.sin(gait*2*TAU)*walk+.19*st.focus;
 if(st.watchYaw!=null){
  lookYaw=mix(lookYaw,st.watchYaw*(1-.65*walk),dt>0?1-Math.exp(-6*dt):0);
  head.rotation.y=lookYaw+.042*Math.sin(clock*1.7);
 }else head.rotation.y=mode==='watch'?(1-smooth(t/3))*.22*Math.sin(clock*1.7):-st.focus*.26+.077*Math.sin(clock*1.7);
 head.rotation.z=.026*Math.sin(clock*1.77+1);
 const blink=Math.pow(Math.max(0,Math.cos((clock-1.04)*1.45)),260);
 for(let i=0;i<2;i++){eyes[i].scale.y=1-.95*blink;ears[i].rotation.x=.11*Math.sin(clock*2.9+i*1.2)+.23*st.focus;ears[i].rotation.y=.23*Math.sin(clock*1.44+i);}
 tail.rotation.set(.066*Math.sin(clock*2.7)+.085*walk*Math.sin(gait*TAU-.8),.103*Math.sin(clock*1.63)+.221*walk*Math.sin(gait*TAU-.7),-.064*Math.sin(clock*2.38-.65));mane.rotation.x=.022*Math.sin(clock*3.07)+.023*walk*Math.sin(gait*TAU);
 const sin=Math.sin(st.yaw),cos=Math.cos(st.yaw);
 for(const {front,d,leg,upper,lower,paw,offset} of legs){
  const f=footfall(gait,offset,speed);
  const top=P(0,(front?.642:.614)+bob,d*spine.rotation.y*.25);
  const foot=P(d*.015,.069+f.lift,f.z+(front?.082:-.039));
  if(ground){
   const x=leg.position.x+foot.x,z=leg.position.z+foot.z;
   const elevation=ground(st.x+x*cos+z*sin,st.z-x*sin+z*cos);
   foot.y+=Math.max(-.22,Math.min(.22,elevation));
  }
  const mid=P(d*.018,mix(top.y,foot.y,.51)+(front?.015:.044),mix(top.z,foot.z,.53)+(front?-.068:.123));
  link(upper,top,mid);link(lower,mid,foot);
  paw.position.copy(foot);paw.rotation.x=-f.lift*.60;
 }
 return st;
}

return {animal,move,resetDistance(){distance=0;lookYaw=0;}};
}
