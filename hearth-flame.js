export function hearthFlame(T,{phase,radius,height,color}){
 const rings=9,sides=8,positions=new Float32Array((rings+1)*sides*3),colors=[],faces=[];
 const shade=new T.Color(color);
 for(let r=0;r<=rings;r++)for(let i=0;i<sides;i++){
  const q=r/rings,c=shade.clone().lerp(new T.Color(r<3?'#fff1ab':'#ec5244'),r<3?.42*(1-q):.16*q);
  colors.push(c.r,c.g,c.b);
  if(r<rings){const a=r*sides+i,b=r*sides+(i+1)%sides;faces.push(a,a+sides,b,b,a+sides,b+sides);}
 }
 const geometry=new T.BufferGeometry();
 const attr=new T.BufferAttribute(positions,3);attr.setUsage(T.DynamicDrawUsage);
 geometry.setAttribute('position',attr);geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.setIndex(faces);
 const material=new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,toneMapped:false,side:T.DoubleSide,transparent:true,opacity:.88,depthWrite:false});
 const o=new T.Mesh(geometry,material);o.frustumCulled=false;
 function update(t){
  const speed=2.7+phase*.21,breath=1+.12*Math.sin(t*speed+phase)+.07*Math.sin(t*(speed+2)+phase*.7);
  for(let r=0;r<=rings;r++){
   const q=r/rings,swirl=phase+q*2.15+t*(1.3+.2*Math.cos(phase));
   const x=.26*q*q*Math.sin(swirl)+.06*q*Math.sin(t*3.4+phase);
   const z=.24*q*q*Math.cos(swirl)+.05*q*Math.cos(t*2.9+phase);
   const w=radius*Math.max(.025,(.48+.9*Math.sin(Math.PI*q))*(1-q));
   for(let i=0;i<sides;i++){
    const a=i/sides*2*Math.PI,k=(r*sides+i)*3;
    positions[k]=x+w*Math.cos(a);positions[k+1]=q*height*breath;positions[k+2]=z+w*.8*Math.sin(a);
   }
  }
  attr.needsUpdate=true;
 }
 update(0);
 return {o,update};
}
