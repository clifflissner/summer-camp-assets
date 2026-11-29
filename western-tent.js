import * as T from 'three';
import {SoftRenderer} from './soft.js?v=164';
const $=id=>document.getElementById(id), stage=$('interior'), P=(x,y,z)=>new T.Vector3(x,y,z);
const world=new T.Scene();world.background=new T.Color(0x94755f);world.userData.flat2D='#95745a';
const camera=new T.PerspectiveCamera(59,1,.045,80);camera.rotation.order='YXZ';
world.add(new T.HemisphereLight(0xffdcc1,0x966947,2.10));
const warm=new T.DirectionalLight(0xffd399,2);warm.position.set(-2,5,-4);world.add(warm);
const light=new T.PointLight(0xffb15e,3,5,1.3);light.position.set(-1.43,.94,-1.65);world.add(light);
const colors=new Map();
function paint(color,basic=false){const key=color+'-'+basic;if(!colors.has(key))colors.set(key,basic?new T.MeshBasicMaterial({color,side:T.DoubleSide}):new T.MeshStandardMaterial({color,roughness:.94,side:T.DoubleSide}));return colors.get(key);}
function add(g,m,x=0,y=0,z=0){const e=new T.Mesh(g,m);e.position.set(x,y,z);e.userData.softClip=true;e.userData.softSurfaceSeam=.68;world.add(e);return e;}
function quad(points,c,road=0){
 const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));m.setIndex(points.length===3?[0,1,2]:[0,1,2,0,2,3]);m.computeVertexNormals();
 const a=add(m,paint(c,true));if(road)a.userData.road=road;return a;
}
function box(x,y,z,w,h,d,c){return add(new T.BoxGeometry(w,h,d),paint(c),x,y,z);}
const oval=new T.SphereGeometry(1,18,12);
function ball(x,y,z,w,h,d,c,basic=false){const e=add(oval,paint(c,basic),x,y,z);e.scale.set(w,h,d);return e;}
function rod(p,q,r,c){const a=P(...p),b=P(...q),v=b.clone().sub(a);const o=add(new T.CylinderGeometry(r,r,v.length(),9),paint(c));o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(P(0,1,0),v.normalize());return o;}
const fl=-3.45,back=3.45,w=2.9,knee=1.16,peak=3.6;
quad([[-w,0,fl],[-w,0,back],[w,0,back],[w,0,fl]],0x976c49,3);
for(let s=0;s<12;s++){
 const z0=fl+(back-fl)*s/12,z1=fl+(back-fl)*(s+1)/12;
 const c=[0xa47152,0xa97555,0xae7e5a,0xa37455][s%4];
 quad([[-w,.002,z0],[-w,.002,z1],[w,.002,z1],[w,.002,z0]],c,4);
}
for(const d of [-1,1]){
 for(let i=0;i<8;i++){const z0=fl+i*(back-fl)/8,z1=fl+(i+1)*(back-fl)/8,a=d*w;
  quad([[a,0,z0],[a,knee,z0],[a,knee,z1],[a,0,z1]],i%2?0xb88c68:0xc1926b,1);
  quad([[a,knee,z0],[0,peak,z0],[0,peak,z1],[a,knee,z1]],i%2?0xd9b58a:0xe0ba8d,1);
  if(i>0){rod([a,.04,z0],[a,knee,z0],.015,0x9e7355);rod([a,knee,z0],[0,peak,z0],.015,0xbc8f69);}
 }
}
quad([[-w,0,back],[w,0,back],[w,knee,back],[-w,knee,back]],0xad805c,1);
quad([[-w,knee,back],[w,knee,back],[0,peak,back]],0xcd9e76,1);
rod([0,peak-.04,fl],[0,peak-.04,back],.043,0x674735);
for(const d of [-1,1]){
 quad([[d*w,0,fl],[d*.81,0,fl],[d*.65,1.72,fl],[d*w,knee,fl]],0xcba479,2);
 quad([[d*w,knee,fl],[d*.65,1.72,fl],[0,2.12,fl],[0,peak,fl]],0xe5bb8a,2);
 rod([d*.82,0,fl+.02],[d*.65,1.73,fl+.02],.037,0x9f6951);
 rod([d*.65,1.73,fl+.02],[0,2.12,fl+.02],.037,0x9f6951);
 ball(d*.83,1.04,fl+.06,.16,.62,.107,0xcea06e);
 rod([d*.68,1.04,fl+.14],[d*.96,1.04,fl+.14],.025,0x6b5039);
}
for(const z of [fl+.06,back-.06])for(const d of [-1,1]){
 rod([d*w-.028*d,0,z],[d*w-.028*d,knee,z],.039,0x6b4e38);
 rod([d*w-.028*d,knee,z],[0,peak,z],.039,0x6b4e38);
}
// Through the open flap: a stylized dusk clearing, behind all interior surfaces.
const skyZ=-14;
quad([[-35,-18,skyZ],[35,-18,skyZ],[35,18,skyZ],[-35,18,skyZ]],0xb7bf9b,.1);
quad([[-30,-2.65,skyZ+.01],[30,-2.65,skyZ+.01],[30,1.10,skyZ+.01],[-30,1.10,skyZ+.01]],0x768960,.2);
for(const [x,z,h,c] of [[-3.7,-9,3,0x517557],[-2.3,-10,2.1,0x587956],[2.0,-8.1,3.3,0x3d654d],[3.5,-10.4,2.8,0x608358],[-5.4,-11.1,3,0x63885e],[.4,-12.7,1.45,0x668961]]){
 const tree=(b,top,r)=>quad([[x-r,b,z],[x+r,b,z],[x,top,z]],c,.4);
 tree(.06,h*.69,h*.31);tree(h*.23,h*.85,h*.26);tree(h*.47,h,h*.22);
}
quad([[-9,-.015,-4],[9,-.015,-4],[9,-.015,-13],[-9,-.015,-13]],0x829067,.3);
// Woven floor mat and folded camp bedding.
const floor=(x,z,x2,z2,c,n=5)=>quad([[x,.035,z],[x2,.035,z],[x2,.035,z2],[x,.035,z2]],c,n);
floor(-1.02,-1.5,1.03,1.76,0xa46050);
floor(-.94,-1.43,.95,1.69,0xd18b65,6);
for(let i=0;i<29;i++){const z=-1.42+i*.107;floor(-.91,z,.92,z+.027,i%4===0?0xf0bf82:i%2===0?0xbb6d59:0xcd825b,7);}
for(const x of [-.86,.83])floor(x,-1.37,x+.079,1.66,0xe1a16d,8);
box(1.92,.095,.42,1.22,.15,2.75,0x544136);
ball(1.91,.19,.30,.62,.12,1.37,0x737e5d);
ball(1.9,.29,.17,.58,.15,1.17,0x829368);
ball(1.89,.27,-.73,.50,.15,.41,0xcdb183);
ball(1.93,.26,.85,.595,.115,.62,0x496d60);
for(let i=0;i<9;i++)rod([1.37,.26,.54+i*.103],[2.48,.26,.54+i*.103],.012,i%3===0?0xa4ac80:0x6d9178);
ball(-1.39,.14,.92,.57,.15,.53,0xc17c68);ball(-1.42,.20,.91,.56,.135,.50,0xdb9271);
for(const [x,z] of [[-1.71,1.10],[-1.19,1.10],[-1.71,.70],[-1.19,.70]])ball(x,.263,z,.026,.014,.026,0x966658);
box(-1.58,.22,-1.54,.80,.42,.59,0x795336);
box(-1.58,.45,-1.54,.91,.104,.65,0x9a7046);
for(const x of [-1.88,-1.29])box(x,.24,-1.23,.075,.41,.040,0xb48758);
const lanternX=-1.58,lanternZ=-1.53;
ball(lanternX,.54,lanternZ,.145,.052,.145,0x493a35);
ball(lanternX,.65,lanternZ,.103,.15,.103,0xffe2a6,true);
ball(lanternX,.795,lanternZ,.132,.047,.132,0x4c3c36);
for(const a of [0,1.57,3.14,4.71])rod([lanternX+.108*Math.cos(a),.56,lanternZ+.108*Math.sin(a)],[lanternX+.09*Math.cos(a),.79,lanternZ+.09*Math.sin(a)],.012,0x6d513a);
rod([lanternX-.042,.81,lanternZ],[lanternX,.91,lanternZ],.014,0x5d4437);
rod([lanternX,.91,lanternZ],[lanternX+.043,.81,lanternZ],.014,0x5d4437);
box(-1.58,.14,2.42,1.38,.27,.56,0xa7764c);box(-1.58,.30,2.42,1.55,.09,.64,0xaf8758);
for(const x of [-2.12,-1.05])box(x,.15,2.12,.10,.27,.041,0x6e4e38);
ball(-1.88,.43,2.44,.42,.13,.24,0x79785b);ball(-1.21,.40,2.39,.22,.088,.22,0xa26752);
// Hanging organizer and stitched pennant give each look direction a landmark.
quad([[-2.85,.47,.15],[-2.85,.47,1.20],[-2.85,1.07,1.20],[-2.85,1.07,.15]],0x6d8060);
rod([-2.83,1.09,.11],[-2.83,1.09,1.24],.025,0x6c4a32);
for(const z of [.34,.68,1.0]){
 ball(-2.82,.65,z,.055,.168,.13,0x87906a);
 rod([-2.76,.72,z-.092],[-2.76,.72,z+.092],.014,0xb6ad79);
}
quad([[2.73,1.31,-.96],[2.73,1.31,-.08],[2.10,1.87,-.08],[2.10,1.87,-.96]],0xb06353);
quad([[2.58,1.45,-.86],[2.58,1.45,-.18],[2.31,1.69,-.39]],0xffc783);
rod([2.07,1.91,-1.02],[2.07,1.91,0],.024,0x775235);
// Low storage and two rolled wool throws at the back.
box(1.25,.14,2.65,.99,.26,.55,0x956646);box(1.25,.29,2.65,1.02,.064,.59,0xb27e53);
for(const [x,z,c] of [[1.08,2.74,0xa46455],[1.42,2.58,0x647c61]]){
 rod([x,.36,z-.24],[x,.36,z+.20],.095,c);
 rod([x,.36,z-.13],[x,.36,z-.10],.099,0xd2a678);
}
const bulbs=[];
for(let j=0;j<9;j++){const z=fl+.54+j*.72,y=peak-.22-.13*Math.sin(j/8*Math.PI);if(j)rod([0,y,z],[0,peak-.22-.13*Math.sin((j-1)/8*Math.PI),z-.72],.009,0x6e4934);rod([0,y,z],[0,y-.081,z],.01,0x7d5736);bulbs.push(ball(0,y-.097,z,.036,.059,.036,0xffda88,true));}
let renderer,soft=false;
try{
 renderer=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.13;
}catch{renderer=new SoftRenderer();soft=true;}
se(renderer);
function se(r){
 const node=r.domElement;node.setAttribute('aria-hidden','true');stage.append(node);
 node.addEventListener('webglcontextlost',e=>{e.preventDefault();if(soft)return;soft=true;node.remove();renderer=new SoftRenderer();se(renderer);resize();});
 node.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};node.setPointerCapture(e.pointerId);});
 node.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;turn((e.clientX-drag.x)*.008,(e.clientY-drag.y)*.006);drag.x=e.clientX;drag.y=e.clientY;});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])node.addEventListener(name,e=>{if(drag?.id===e.pointerId)drag=null;});
}
function resize(){
 const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);camera.aspect=w/h;camera.fov=w<550?73:60;camera.updateProjectionMatrix();renderer.setSize(w,h);
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)'), cap=(v,a,b)=>Math.max(a,Math.min(b,v));
let seated=false,yaw=0,pitch=-.12,actualYaw=0,actualPitch=-.12,drag=null,prev=0,first=true;
let lastRender=[NaN,NaN,NaN,NaN,NaN],needsResize=true;
function turn(dx,dy){yaw+=dx;pitch=cap(pitch+dy,-.70,.55);}
function sit(){seated=!seated;$('sit').textContent=seated?'Stand up':'Sit on the cushion';$('sit').setAttribute('aria-pressed',String(seated));$('status').textContent=seated?'Seated on the cushion. You can still look around.':'Standing inside the tent. Drag or use the arrow keys to look around.';}
function leave(){
 if(parent!==window)parent.postMessage({type:'western-tent-exit'},location.origin);
 else location.assign('./western-front.html');
}
$('leave').onclick=leave;$('sit').onclick=sit;$('left').onclick=()=>turn(.48,0);$('right').onclick=()=>turn(-.48,0);$('center').onclick=()=>{yaw-=Math.atan2(Math.sin(yaw),Math.cos(yaw));pitch=-.12;}; 
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 switch(e.key){
 case 'ArrowLeft':turn(.15,0);break;case 'ArrowRight':turn(-.15,0);break;case 'ArrowUp':turn(0,.11);break;case 'ArrowDown':turn(0,-.11);break;
 case 'Home':$('center').click();break;case 'Escape':leave();break;
 case 's':case 'S':if(!e.repeat)sit();break;default:return;
 }
 e.preventDefault();
});
new ResizeObserver(()=>{needsResize=true;}).observe(stage);
camera.position.set(0,1.56,.96);
function frame(now){
 const dt=Math.min(.055,(now-(prev||now))/1000);prev=now;
 const ease=reduce.matches?1:1-Math.exp(-13*dt);
 actualYaw+=(yaw-actualYaw)*ease;actualPitch+=(pitch-actualPitch)*ease;
 camera.rotation.set(actualPitch,actualYaw,0);const settle=reduce.matches?1:1-Math.exp(-9*dt);
 camera.position.x+=((seated?-.95:0)-camera.position.x)*settle;
 camera.position.y+=((seated?.89:1.56)-camera.position.y)*settle;
 camera.position.z+=(.96-camera.position.z)*settle;
 const values=[actualYaw,actualPitch,camera.position.x,camera.position.y,camera.position.z];
 if(needsResize){resize();needsResize=false;lastRender[0]=NaN;}
 if(!values.every((v,i)=>Math.abs(v-lastRender[i])<.0006)){
  renderer.render(world,camera,undefined,{immediate:true});lastRender=values;
  if(first){$('loading').hidden=true;first=false;}
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
