// Fictional camp-town jail. Physical masonry relief reads in both renderers.
export function makeChippinJail(T,{group,W,D,box,mesh,label}){
 const H=2.76,F=D/2,stone='#a99882',cream='#eee6d7',iron='#394047';
 const bricks=['#934f46','#a25b4c','#8f4c42','#a05a50','#915349'], slate=['#686771','#72707b','#6a6571'];
 const part=(name,w,h,d,c,x,y,z,p=group,bias=.12)=>{
  const m=box(w,h,d,c,x,y,z,p);m.name=name;m.userData.softInk=true;m.userData.softDepthBias=bias;return m;
 };
 const face=(x,z,theta)=>{
  const g=new T.Group();g.position.set(x,0,z);g.rotation.y=theta;group.add(g);return g;
 };
 part('Jail dark recessed mortar body',W-.02,H,D-.02,'#6c4a42',0,H/2,0,group,-.48);
 for(const [idx,[x,z,yaw,span]] of [[0,F,0,W],[0,-F,Math.PI,W],[W/2,0,Math.PI/2,D],[-W/2,0,-Math.PI/2,D]].entries()){
  const g=face(x,z,yaw);
  part('Raised limestone base course',span+.035,.28,.13,stone,0,.14,.059,g);
  for(let row=0;row<9;row++){
   const y=.38+row*.26;
   for(let j=0,left=-span/2-(row%2)*.29;left<span/2;j++,left+=.58){
    const a=Math.max(-span/2,left)+.017,b=Math.min(span/2,left+.58)-.017;if(b-a<.06)continue;
    part('Staggered matte clay brick',b-a,.224,.084,bricks[(row*3+j+idx)%bricks.length],(a+b)/2,y,.045+(j%3)*.003,g,-.1);
   }
  }
  for(const s of [-1,1])for(let row=0;row<6;row++)part('Limestone corner quoin',row%2?.35:.48,.344,.148,row%2?cream:stone,
   s*(span/2-(row%2?.18:.235)),.48+row*.395,.105,g,.24);
  part('Limestone eave band',span+.11,.16,.16,stone,0,H-.046,.08,g,.26);
  const cell=(a)=>{
   part('Dressed stone cell-window surround',.99,1.10,.108,stone,a,1.67,.108,g,.38);
   part('Dark recessed cell window',.76,.85,.05,'#30373e',a,1.67,.175,g,.50);
   part('Stone cell-window sill',1.04,.112,.24,cream,a,1.164,.142,g,.56);
   for(const d of [-.30,-.15,0,.15,.30])part('Forged vertical jail bar',.041,.84,.053,iron,a+d,1.67,.220,g,.64);
   part('Forged horizontal grille strap',.76,.055,.056,iron,a,1.67,.239,g,.67);
  };
  for(const s of [-1,1])cell(s*span*(idx===0?.315:.26));
 }
 part('Cream plank jamb',1.45,2.35,.14,cream,0,1.175,F+.105,group,.49);
 part('White jail door lower planks',1.16,1.43,.051,'#e5ddd1',0,.775,F+.192,group,.63);
 part('Recessed upper jail door grille',1.16,.70,.064,'#30373e',0,1.84,F+.198,group,.65);
 for(const x of [-.42,-.28,-.14,0,.14,.28,.42]){
  part('Iron jail door bar',.039,.695,.05,iron,x,1.84,F+.251,group,.86);
  part('White door plank joint',.014,1.27,.024,'#c9bbab',x,.788,F+.226,group,.77);
 }
 part('Heavy jail door iron strap',1.15,.078,.041,iron,0,1.46,F+.251,group,.90);
 part('Iron latch plate',.117,.23,.061,iron,.41,1.07,F+.247,group,.85);
 part('Brass ring latch',.07,.066,.078,'#bd985e',.41,1.07,F+.29,group,.95);
 part('Stone threshold',1.59,.106,.60,stone,0,.008,F+.30,group,.32);
 label('Chippin Jail',1.91,0,2.49,F+.255,group,'jail-shield').userData.softDecal=.44;
 const rise=1.47,span=W+.48,slope=Math.atan2(rise,span/2),len=Math.hypot(rise,span/2),length=D+.57;
 for(const f of [-1,1]){
  const slab=part('Jail slate roof deck',len,.13,length,slate[0],f*span/4,H+rise/2,0);slab.rotation.z=-f*slope;
  for(let row=0;row<14;row++){
   const t=(row+.5)/14,xx=f*span/2*t,y=H+rise*(1-t)+.080;
   for(let j=0,left=-length/2-(row%2)*.31;left<length/2;left+=.62,j++){
    const a=Math.max(-length/2,left)+.010,b=Math.min(length/2,left+.62)-.010;if(b-a<.055)continue;
    const tile=part('Individual clay slate tile',len/14-.008,.027,b-a,slate[(row+j+f+4)%3],xx,y,(a+b)/2,group,.20);
    tile.rotation.z=-f*slope;
   }
  }
 }
 part('Jail rounded slate ridge',.16,.12,length,slate[1],0,H+rise+.065,0);
 for(const f of [-1,1]){
  const g=face(0,f*F,f===1?0:Math.PI);
  const fill=new T.Shape();fill.moveTo(-W/2,0);fill.lineTo(W/2,0);fill.lineTo(0,rise);fill.closePath();
  const backing=mesh(new T.ShapeGeometry(fill),cream,0,H,.041,g);
  backing.name='Solid cedar gable backing';backing.userData.softInk=true;backing.userData.softDepthBias=-.18;
  for(let j=0;j<9;j++){
   const y=j*rise/9,top=(j+1)*rise/9,spanAt=W*(1-top/rise);
   if(spanAt<.05)continue;
   const n=Math.max(1,Math.ceil(spanAt/.32));
   for(let i=0;i<n;i++)part('White cedar gable shake',spanAt/n-.012,top-y+.024,.071,
    (i+2*j)%3===0?'#dcd1c1':cream,-spanAt/2+(i+.5)*spanAt/n,H+(y+top)/2,.052,g,.15);
  }
 }
}
