// Native seamless paint over timber. Shared materials add no extra model
// passes; both rendering backends share the same tile and restrained palette.
const woodCache=new Map();
export function paintedWood(T,base,horizontal=false){
 if(typeof document==='undefined')return base;
 const key=base+':'+horizontal;
 if(woodCache.has(key))return woodCache.get(key);
 const c=document.createElement('canvas');c.width=c.height=224;
 const p=c.getContext('2d');if(!p)return base;
 let state=9421;const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 const baseC=new T.Color(base);
 p.fillStyle=base;p.fillRect(0,0,224,224);
 if(horizontal){p.translate(224,0);p.rotate(Math.PI/2);}
 const color=(v,a)=>v?'rgba(246,211,177,'+a+')':'rgba(26,21,19,'+a+')';
 for(let i=0;i<76;i++){
  const u=random()*224,len=18+random()*113,from=random()*224,phase=random()*Math.PI*2;
  const sway=.4+random()*1.08,drift=Math.sin(i*8.31)*3.3;
  p.strokeStyle=color(i%3===0,.043+random()*.119);p.lineWidth=.28+random()*.91;
  for(const du of [-224,0,224])for(const dv of [-224,0,224]){
   p.beginPath();
   for(let j=0;j<=7;j++){
    const t=j/7,v=from+t*len,x=u+du+drift*t+Math.sin(phase+v*.069)*sway;
    j?p.lineTo(x,v+dv):p.moveTo(x,v+dv);
   }
   p.stroke();
  }
 }
 for(let j=0;j<3;j++){
  const u=22+random()*172,v=22+random()*175;
  for(let k=1;k<6;k++){
   p.strokeStyle=color(k%4===0,.045+k%2*.08);p.lineWidth=.63;
   p.beginPath();p.ellipse(u,v,k*1.04,k*2.5+.7,j*.06,0,6.3);p.stroke();
  }
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(horizontal?3:5,3);map.anisotropy=2;
 const m=new T.MeshStandardMaterial({map,roughness:1});
 m.userData.projectedGround=c;m.userData.fallbackColor=baseC;m.userData.woodUVScale=[horizontal?3:5,3];
 woodCache.set(key,m);return m;
}
