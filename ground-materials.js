// Original seamless textures at walking scale. No additional terrain geometry.
// Canvas fallback and WebGL use the same palette and world-space repeat.
export const GROUND_KINDS={
 grass:{size:3.7,count:3100,contrast:.22},
 riverstone:{size:1.94,count:255,contrast:.46},
 gravel:{size:2.6,count:2300,contrast:.36},
 'packed-camp-gravel':{size:2.05,count:3350,contrast:.20},
 'sandy-camp-verge':{size:3.1,count:2730,contrast:.19},
 'fine-civic-gravel':{size:1.65,count:2420,contrast:.23},
 'play-chips':{size:2.35,count:2550,contrast:.84},
 chips:{size:2.15,count:1100,contrast:.31},
 'split-flagstone':{size:3.85,count:2850,contrast:.19},
 'aged-paving':{size:1.72,count:3450,contrast:.13},
 flagstone:{size:2.4,count:1850,contrast:.21},
 concrete:{size:3.8,count:2000,contrast:.13},
 stamped:{size:3.05,count:1850,contrast:.105},
 decomposed:{size:2.65,count:3300,contrast:.39},
 soil:{size:3.2,count:2200,contrast:.18},
 sand:{size:2.9,count:2600,contrast:.18},
};
const FINER=new Set(['packed-camp-gravel','fine-civic-gravel','split-flagstone','aged-paving']);
export function groundTile(kind,color,createCanvas=()=>document.createElement('canvas')){
 const N=FINER.has(kind)?256:192, packed=kind==='packed-camp-gravel',gravel=packed||kind==='gravel'||kind==='fine-civic-gravel';
 const {size,count,contrast}=GROUND_KINDS[kind],canvas=createCanvas(),base=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
 canvas.width=canvas.height=N;
 const c=canvas.getContext('2d');
 let s=4317+kind.charCodeAt(0)*235;
 const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
 const shade=(a,bias=0)=>'rgb('+base.map((v,i)=>Math.max(0,Math.min(255,Math.round(v*(1+a)+bias*(i===0?1:i===2?-1:0))))).join(',')+')';
 c.fillStyle=color;c.fillRect(0,0,N,N);
 const repeat=(x,y,r,draw)=>{
  draw(x,y);if(x<r)draw(x+N,y);if(x>N-r)draw(x-N,y);
  if(y<r){draw(x,y+N);if(x<r)draw(x+N,y+N);if(x>N-r)draw(x-N,y+N);}
  if(y>N-r){draw(x,y-N);if(x<r)draw(x+N,y-N);if(x>N-r)draw(x-N,y-N);}
 };
 if(kind==='split-flagstone'){
  c.fillStyle=shade(-.14);c.fillRect(0,0,N,N);
  const at=(x,y)=>{
   const k=(x%5+5)%5,l=(y%5+5)%5,shift=Math.sin(k*12.17+l*76.94+3.38);
   return [x*N/5+shift*14,y*N/5+Math.sin(k*93.22+l*13.71)*13];
  };
  for(let y=-1;y<=5;y++)for(let x=-1;x<=5;x++){
   let p=(x+y)%2===0?[at(x,y),at(x+1,y),at(x+1,y+1),at(x,y+1)]:[at(x,y),at(x+1,y),at(x+1,y+1),at(x,y+1)];
   const a=p[0],b=p[1],d=p[3],q=(Math.cos(x*5.81+y*9.36)+1)*.5;
   const cells=q>.63?[[a,b,p[2]],[a,p[2],d]]:[p];
   for(const [j,poly] of cells.entries()){
    const cx=poly.reduce((n,v)=>n+v[0],0)/poly.length,cy=poly.reduce((n,v)=>n+v[1],0)/poly.length;
    c.beginPath();
    poly.forEach(([u,v],i)=>{const X=cx+(u-cx)*.955,Y=cy+(v-cy)*.955;i?c.lineTo(X,Y):c.moveTo(X,Y);});
    c.closePath();c.fillStyle=shade(-.065+.14*q-j*.027);c.fill();
    c.strokeStyle=shade(.045+.09*q);c.lineWidth=.46;c.stroke();
   }
  }
 }
 if(kind==='flagstone'||kind==='stamped'){
  const stamped=kind==='stamped';
  c.fillStyle=shade(stamped?-.075:-.19);c.fillRect(0,0,N,N);
  const bw=N/3,bh=N/4;
  for(let row=0;row<4;row++)for(let j=-1;j<4;j++){
   const x=j*bw+(row%2)*bw/2,y=row*bh;
   const gap=stamped?.85:1.5;
   c.fillStyle=shade(((j+11+row*7)%3-1)*(stamped?.028:.047));c.fillRect(x+gap,y+gap,bw-gap*2,bh-gap*2);
   c.fillStyle=shade(stamped?.035:.074);c.fillRect(x+2,y+2,bw-4,stamped?.58:1);
  }
 }
 if(kind==='sandy-camp-verge'){
  // Leave sand showing between irregular low moss and sparse grass.
  for(let i=0;i<133;i++){
   const x=rnd()*N,y=rnd()*N,r=3+rnd()*19, color=['#74864cb8','#687746a2','#8a9255b0','#9a935aa3','#9b9b697a'][i%5];
   repeat(x,y,r,(x,y)=>{const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(.55,color);g.addColorStop(1,'#00000000');
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
   });
  }
 }
 if(kind==='grass'||kind==='soil'||kind==='sand'){
  for(let i=0;i<120;i++){
   const x=rnd()*N,y=rnd()*N,r=8+rnd()*17;
   repeat(x,y,r,(x,y)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,i%2?'#1117081b':'#ffef9d15');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);});
  }
 }
 for(let i=0;i<count;i++){
  const x=rnd()*N,y=rnd()*N,p=rnd();
  const n=(rnd()-.46)*contrast*(gravel?1.18:1),a=rnd()*Math.PI;
  if(kind==='sandy-camp-verge'&&p>.89){
   const w=.7+p*2.3;
   repeat(x,y,4,(x,y)=>{
    c.strokeStyle=p>.985?'#546b40':'#78854d';c.lineWidth=.46;
    for(const dir of [-1,1]){
     c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dir*w*.5,y-w*.8,x+dir*w,y-w);c.stroke();
    }
   });
   continue;
  }
  if(packed){
   const r=.29+p*p*1.61,q=r*(.59+p*.23);
   // Real packed gravel reads as dusty ground with small embedded grey
   // and tan grains, not a yellow field of pale or white dots.
   const tone=p>.84?-.16+n*1.35:p<.29?.071+n*.34:-.027+n*.59;
   repeat(x,y,r+1,(x,y)=>{
    c.fillStyle=shade(tone,1.25*Math.sin(p*54));
    c.beginPath();c.ellipse(x,y,r,q,a,0,Math.PI*2);c.fill();
   });
   continue;
  }
  const r=kind==='riverstone'?2.3+p*4.4:kind==='chips'?1.6+p*3.75:gravel?.40+p*p*2.05:kind==='decomposed'?.34+p*p*1.57:kind==='grass'?.30+p*1.42:.33+p*1.12;
  const q=kind==='riverstone'?r*(.62+.28*p):kind==='chips'?r*(.26+p*.16):gravel?r*(.62+p*.28):kind==='grass'?r*.41:r*.63;
  if(kind==='grass'&&p>.47){
   const len=1.4+2.9*p;
   repeat(x,y,5,(x,y)=>{
    c.strokeStyle=shade(n*.84,(p-.48)*13);c.lineWidth=.46+p*.36;
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*len*.45,y-len*.52,x+Math.cos(a)*len*.7,y-len*.72);c.stroke();
   });continue;
  }
  if(kind==='play-chips'){
   const length=1.10+7.6*p,width=.51+2.8*p;
   repeat(x,y,length+2,(tx,ty)=>{
    c.save();c.translate(tx,ty);c.rotate(a);
    c.beginPath();c.moveTo(-length*.56,-width*.32);c.lineTo(-length*.25,-width*.62);c.lineTo(length*.52,-width*.13);c.lineTo(length*.46,width*.36);c.lineTo(-length*.43,width*.57);c.closePath();
    c.fillStyle=shade(n,(p-.36)*34);c.fill();
    if(p>.48){c.beginPath();c.moveTo(-length*.42,-width*.18);c.lineTo(length*.35,-width*.02);c.strokeStyle=shade(n+.19,8);c.lineWidth=.38;c.stroke();}
    c.restore();
   });continue;
  }
  repeat(x,y,Math.max(2,r+1),(x,y)=>{
   c.fillStyle=shade(n,kind==='chips'?(p-.35)*13:kind==='decomposed'?(p-.55)*17:0);
   c.beginPath();c.ellipse(x,y,r,q,a,0,Math.PI*2);c.fill();
   if(kind==='decomposed'&&p>.90){c.fillStyle=shade(n+.16,6);c.fillRect(x-r*.30,y-r*.46,r*.56,.47);}if(kind==='riverstone'){c.strokeStyle=shade(n-.23);c.lineWidth=.7;c.stroke();}if(gravel&&p>.72){c.fillStyle=shade(n+(kind==='fine-civic-gravel'?.09:.18));c.fillRect(x-r*.44,y-r*.42,r*.65,.66);}
  });
 }
 return {canvas,size};
}
export function applyGround(T,g,kind,color,cache,offsetX=0,offsetZ=0){
 if(!kind)return null;
 const key=kind+color;
 if(!cache.has(key)){
  const {canvas,size}=groundTile(kind,color),map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;
  const material=new T.MeshStandardMaterial({map,roughness:1});
  material.userData.projectedGround=canvas;
  material.userData.fallbackColor=new T.Color(color);
  cache.set(key,{material,size});
 }
 const {material,size}=cache.get(key),p=g.attributes.position,uv=[];
 for(let i=0;i<p.count;i++)uv.push((p.getX(i)+offsetX)/size,1-(p.getZ(i)+offsetZ)/size);
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 return material;
}
