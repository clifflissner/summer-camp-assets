// One screen canvas, with actual projected world-space streaks in a box
// around the game camera. No DOM drops or per-drop Three objects.
const COUNT=208, XZ=18, Y=14;
const mod=(x,n)=>x-n*Math.floor(x/n);
export const RAIN_LIMITS=Object.freeze({touch:126,desktop:192});
export function rainSegment(seed,t,camera,out){
 const [x,y,z,speed,len]=seed;
 out[0]=camera.x-XZ/2+mod(x-t*(2+speed*.25)-camera.x+XZ/2,XZ);
 out[1]=camera.y-5+mod(y-t*speed-camera.y+5,Y);
 out[2]=camera.z-XZ/2+mod(z-t*.8-camera.z+XZ/2,XZ);
 out[3]=out[0]+len*.25;out[4]=out[1]+len;out[5]=out[2]+len*.093;
 return out;
}
export function mountStormRain(T,canvas,{budget=RAIN_LIMITS.desktop}={}){
 const c=canvas?.getContext?.('2d');
 if(!c)return {draw(){}};
 let rng=3824,last=0,lastW=0,lastH=0,cleared=true;
 const rnd=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296);
 const seeds=Array.from({length:COUNT},()=>[rnd()*XZ,rnd()*Y,rnd()*XZ,14+rnd()*9,.23+rnd()*.44]);
 const near=new T.Vector3(),far=new T.Vector3(),eye=new T.Vector3(),vp=new T.Matrix4(),line=new Float64Array(6);
 function clear(){if(!cleared){c.clearRect(0,0,lastW,lastH);cleared=true;}}
 return {draw(t,cam,state,{enabled=true,reduced=false}={}){
  if(!enabled||reduced||state.rain<.02){clear();last=0;return;}
  if(t-last<1/39)return;
  last=t;
  const cssW=canvas.clientWidth||1,cssH=canvas.clientHeight||1,scale=Math.min(1,920/cssW,670/cssH);
  const w=Math.ceil(cssW*scale),h=Math.ceil(cssH*scale);
  if(w!==lastW||h!==lastH){canvas.width=lastW=w;canvas.height=lastH=h;}
  c.clearRect(0,0,w,h);cleared=false;
  cam.updateMatrixWorld();vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  const count=Math.min(seeds.length,Math.ceil(budget*(.54+state.rain*.46)));
  c.lineCap='round';
  for(let layer=0;layer<2;layer++){
   c.beginPath();
   for(let i=0;i<count;i++){
    rainSegment(seeds[i],t,cam.position,line);
    near.set(line[0],line[1],line[2]);far.set(line[3],line[4],line[5]);
    const d=-eye.copy(near).applyMatrix4(cam.matrixWorldInverse).z;
    if(d<1.5||d>13||(d<4.3)!==(layer===1)||eye.copy(far).applyMatrix4(cam.matrixWorldInverse).z>-.8)continue;
    near.applyMatrix4(vp);far.applyMatrix4(vp);
    if(Math.abs(near.x)>1.16||Math.abs(near.y)>1.16)continue;
    if(Math.abs(near.x)<.19&&near.y<.07&&near.y>-.48&&i%3!==0)continue;
    const x=(near.x+1)*w/2,y=(1-near.y)*h/2;
    const ex=(far.x+1)*w/2,ey=(1-far.y)*h/2,dx=ex-x,dy=ey-y,len=Math.hypot(dx,dy);
    if(len<2)continue;
    const k=Math.min(1,(layer?29:19)/len);
    c.moveTo(x,y);c.lineTo(x+dx*k,y+dy*k);
   }
   c.lineWidth=(layer?1.02:.69)*Math.max(.78,scale);
   c.strokeStyle='rgba(222,241,255,'+(state.rain*(layer?.31:.36))+')';c.stroke();
  }
 }};
}
