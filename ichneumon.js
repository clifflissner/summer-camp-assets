import * as T from 'three';
import {makeIchneumon} from './ichneumon-rig.js';
import {SoftRenderer} from './soft.js?v=164';
import {smooth,mix,TAU,SCENE_TEXT,profile,footfall,stageAfter} from './ichneumon-motion.js?v=1';
const $=id=>document.getElementById(id);
if(new URLSearchParams(location.search).get('from')==='western'){
 const back=$('back');back.textContent='‹ Back to the Western Front';back.href='./western-front.html';
 if(parent!==window)back.onclick=e=>{e.preventDefault();parent.postMessage({type:'western-clearing-exit'},location.origin);};
}
const P=(x,y,z)=>new T.Vector3(x,y,z);
let seed=517;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const material=(color,props={})=>new T.MeshStandardMaterial({color,roughness:.84,metalness:0,...props});
const cream=material(0xd5a878),toe=material(0x604038),nose=material(0x351f27);
const terrain=material(0x323e35,{vertexColors:true}),stem=material(0x323936),pines=[0x253b34,0x345047,0x426051,0x3d514b].map(x=>material(x)), stones=[0x546256,0x414e4b,0x626454].map(x=>material(x));
const scene=new T.Scene();scene.background=new T.Color(0x53645f);scene.fog=new T.FogExp2(0x566861,.079);
scene.add(new T.HemisphereLight(0xb3c6dc,0x6f5e48,2.0));
const sun=new T.DirectionalLight(0xffd192,3.0);sun.position.set(-3,6,5);scene.add(sun);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-6,near:.1,far:24});sun.shadow.normalBias=.039;
const rim=new T.DirectionalLight(0xa6d4c8,1.22);rim.position.set(3,3,-6);scene.add(rim);
const camera=new T.PerspectiveCamera(36,1,.05,72);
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
const {animal,move,resetDistance}=makeIchneumon(scene);
function moveAnimal(mode,t,clock,prev,dt){return move(profile(mode,t),mode,t,clock,prev,dt);}

// A small, self-contained test clearing. It has no effect on the camp map.
const ground=new T.PlaneGeometry(80,76,42,39);ground.rotateX(-Math.PI/2);
const gp=ground.attributes.position,gc=[];
for(let i=0;i<gp.count;i++){
 const x=gp.getX(i),z=gp.getZ(i),edge=smooth((Math.abs(z)-2)/6);
 gp.setY(i,-.011+edge*(.23*Math.sin(x*.40)+.24*Math.cos(z*.52+x*.33)));
 const shade=.73+.27*(Math.sin(x*11+z*7.2)*.5+.5);gc.push(shade,shade,shade);
}
ground.setAttribute('color',new T.Float32BufferAttribute(gc,3));ground.computeVertexNormals();
const meadow=mesh(scene,ground,terrain);meadow.receiveShadow=true;meadow.userData.road=1;meadow.userData.softClip=true;meadow.userData.softSurfaceSeam=.85;
const path=material(0x596049);
const trail=ball(scene,path,0,-.044,.05,6.15,.038,2.23);trail.castShadow=false;trail.userData.road=2;trail.userData.softSurfaceSeam=.6;
const contactColor=material(0x282e29,{transparent:true,opacity:.30,depthWrite:false});
const contact=ball(scene,contactColor,0,.012,0,.42,.012,1.23,lowBall);contact.castShadow=false;contact.userData.softGlass=true;contact.userData.road=3;
const grainColor=[0x4b5140,0x586047,0x62634d,0x6e7052].map(c=>material(c));
for(let i=0;i<88;i++){
 let x=mix(-6.0,6.0,rand()),z=mix(-2.1,2.1,rand());
 if((x/6.12)**2+(z/2.17)**2>1)continue;
 const piece=ball(scene,grainColor[i%4],x,.022,z,.014+rand()*.063,.006,.022+rand()*.068,lowBall);piece.castShadow=false;piece.userData.road=4;
}
function tree(x,z,height,i){
 const tr=group(scene,x,0,z);tr.userData.staticWorld=true;const sway=(rand()-.5)*.09;tr.rotation.z=sway;
 const bark=mesh(tr,new T.CylinderGeometry(.075*height,.114*height,height*.80,8),stem);bark.position.y=height*.40;
 const sections=[[0,.18],[.295,.20],[.345,.245],[.306,.30],[.239,.47],[.257,.443],[.280,.455],[.234,.53],[.162,.646],[.177,.629],[.206,.646],[.155,.736],[.094,.826],[.106,.814],[.125,.834],[.078,.916],[.027,1.025],[0,1.05]];
 const canopy=new T.LatheGeometry(sections.map(([r,y])=>P(height*r,height*y,0)),16);
 const crown=mesh(tr,canopy,pines[i%pines.length]);crown.castShadow=i<12;crown.userData.claySurface=true;crown.userData.softSurfaceSeam=.77;

}
for(let i=0;i<23;i++){
 const x=(i<5?(i-2)*4.1:mix(-22,22,rand())),z=i<5?-5.5-rand()*1.8:mix(-30,-8,rand());
 tree(x,z,mix(2.5,5.6,rand()),i);
}
tree(-5.3,-.2,4.6,1);tree(5.7,-1.1,4.1,2);tree(-6.9,2.4,4.2,3);
for(let i=0;i<40;i++){
 const x=mix(-13,13,rand()),z=mix(-13,8,rand());
 if(Math.abs(z)<2&&Math.abs(x)<4.8)continue;
 let r=mix(.065,.285,rand());
 ball(scene,stones[i%3],x,r*.35,z,r,r*.69,r*.91,lowBall).rotation.y=rand()*TAU;
}
const fern=material(0x667a51),mushroom=material(0xb38756);
for(let i=0;i<30;i++){
 const x=(i%2?1:-1)*mix(2.1,10,rand()),z=mix(-8,5,rand());if(Math.abs(x)<4.8&&Math.abs(z)<1.7)continue;
 const g=group(scene,x,0,z);
 if(i%7===0){
  for(let j=0;j<3;j++){const p=j*.19,y=.12+rand()*.12;ball(g,cream,p,y*.48,0,.029,y*.56,.029);ball(g,mushroom,p,y,0,.105,.055,.093);}
 }else{
  for(let k=0;k<6;k++){
   const a=k/6*TAU,q=.34+rand()*.21;
   const blade=ball(g,fern,.14*Math.sin(a),q*.32,.14*Math.cos(a),.048,q*.48,.018);blade.rotation.set(.60*Math.cos(a),0,-.60*Math.sin(a));blade.castShadow=false;
  }
 }
}
const glow=new T.MeshBasicMaterial({color:0xf7d6a0}),flies=[];
for(let i=0;i<30;i++){const o=ball(scene,glow,mix(-7,7,rand()),mix(.3,2.4,rand()),mix(-6,3,rand()),.018,.018,.018);o.castShadow=false;flies.push({o,x:o.position.x,y:o.position.y,z:o.position.z,ph:rand()*TAU});}
const spores=[],purple=new T.MeshBasicMaterial({color:0xc89cf0});
for(let i=0;i<19;i++){const o=ball(scene,purple,0,0,0,.038,.038,.038);o.castShadow=false;o.visible=false;spores.push({o,a:rand()*TAU,f:rand()});}
const lamp=group(scene,2.35,0,2.33);ball(lamp,toe,0,.14,0,.11,.24,.10);
ball(lamp,glow,0,.39,0,.12,.15,.11);ball(lamp,nose,0,.55,0,.14,.053,.13);
const lampGlow=new T.PointLight(0xffb968,2.5,3.6,1.65);lampGlow.position.y=.48;lamp.add(lampGlow);

let renderer,software=false;
try{renderer=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(1.75,devicePixelRatio||1));renderer.shadowMap.enabled=true;contact.visible=false;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;}
catch{renderer=new SoftRenderer();software=true;}
const canvas=renderer.domElement;$('wood').append(canvas);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let mode='idle',elapsed=0,clock=0,paused=reduce.matches,orbit=0,angle=0,prev=profile(mode,0),last=performance.now(),phone=false;
function size(){const w=$('wood').clientWidth,h=$('wood').clientHeight;phone=w<740;camera.aspect=w/h;camera.fov=phone?49:36;camera.updateProjectionMatrix();renderer.setSize(w,h);}
addEventListener('resize',size);size();
const skyNormal=['#283c45','#485b55','#4e5e51'];
const skyHazy=['#3e3758','#5c5571','#636577'];
function controls(){
 const fresh=mode==='idle',spell=mode==='hazy';
 $('watch').disabled=!fresh;$('step').disabled=!fresh;
 $('watch').hidden=!fresh;$('step').hidden=!fresh;$('remedy').hidden=!spell;$('reset').hidden=fresh;
 $('story').textContent=SCENE_TEXT[mode];
 $('pause').textContent=paused?'Resume motion':'Pause motion';$('pause').setAttribute('aria-pressed',String(paused));
}
function set(next){
 mode=next;elapsed=0;
 if(next==='idle'){resetDistance();prev=profile(mode,0);}
 if(paused&&next==='step'){mode='hazy';elapsed=2.35;}
 if(paused&&next==='clear')elapsed=3.7;
 if(paused&&next==='watch')elapsed=2.9;
 controls();
}
$('watch').onclick=()=>set('watch');$('step').onclick=()=>{set('step');$('reset').focus();};
$('remedy').onclick=()=>{set('clear');$('reset').focus();};$('reset').onclick=()=>{set('idle');$('watch').focus();};
$('left').onclick=()=>orbit-=.43;$('right').onclick=()=>orbit+=.43;
$('pause').onclick=()=>{paused=!paused;controls();};
let drag=null;
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag={id:e.pointerId,x:e.clientX};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;orbit+=(e.clientX-drag.x)*.009;drag.x=e.clientX;});
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>{if(drag?.id===e.pointerId)drag=null;});
const background=new T.Color(0x53645f),fog=new T.Color(0x566861),spellColor=new T.Color(0x746784);
function frame(now){
 const real=Math.max(0,Math.min(.5,(now-last)/1000));last=now;
 if(!paused){clock+=real;elapsed+=real;}
 const after=stageAfter(mode,elapsed);
 if(after!==mode){mode=after;controls();}
 const a=moveAnimal(mode,elapsed,clock,prev,paused?0:real);prev=a;
 contact.position.x=a.x;contact.position.z=a.z;contact.rotation.y=a.yaw;
 const focusX=Math.max(-1.10,Math.min(3.2,a.x*.80)),focusZ=a.z*.54,originY=phone?-.78:.35,radius=phone?Math.max(9.3,4.60/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2))*camera.aspect)):5.8;
 angle=paused?orbit:mix(angle,orbit,1-Math.exp(-real*8.5));
 camera.position.set(focusX+radius*Math.sin(angle),phone?2.0:2.7,focusZ+radius*Math.cos(angle));camera.lookAt(focusX,originY,focusZ);
 scene.background.copy(background).lerp(spellColor,a.haze*.46);scene.fog.color.copy(fog).lerp(spellColor,a.haze*.66);scene.fog.density=.079+.029*a.haze;
 lampGlow.intensity=2.5+(mode==='clear'?(1-smooth(elapsed/2.1))*4.2:0);
 for(const {o,x,y,z,ph} of flies){o.position.set(x+.15*Math.sin(clock*.75+ph),y+.19*Math.sin(clock*1.3+ph),z+.16*Math.cos(clock*.59+ph));o.scale.setScalar(.012+.009*(.5+.5*Math.sin(clock*2+ph)));}
 for(const {o,a:ang,f} of spores){
  o.visible=a.haze>.03;const t=(elapsed*.43+f)%1,r=.20+t*.62;
  o.position.set(.77+Math.cos(ang)*r+t*.36,.29+f*.68+t*.26,.74+Math.sin(ang)*r+t*.86);
  o.scale.setScalar((.013+.035*(1-t))*a.haze);
 }
 if(mode==='watch'||mode==='clear'){animal.visible=mode==='watch'?elapsed<5.1:elapsed<3.65;}else animal.visible=true;
 contact.visible=software&&animal.visible;if(software)scene.userData.sky2D=a.haze>.22?skyHazy:skyNormal;
 renderer.render(scene,camera);$('loader').hidden=true;requestAnimationFrame(frame);
}
controls();requestAnimationFrame(frame);
