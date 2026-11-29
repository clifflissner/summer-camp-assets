// Shared closed scalp coverage, with different cut silhouettes rather than
// the same bowl cap with a few decorations. Pigment is painted into the mesh.
const TAU=Math.PI*2,clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export function salonHairPoint(style,a,t){
 const s=Math.sin(a),c=Math.cos(a),side=smooth((Math.abs(Math.atan2(s,c))-.58)/.82);
 const back=smooth((-c-.12)/.70);
 const edge=1.01*(1-side)+(style==='fade'?1.73+.22*back:style==='curls'?1.97+.12*back:style==='braid'?2.12:2.22-.17*back)*side;
 const phi=t*edge,low=smooth((phi-1.20)/.96),sin=Math.sin(phi);
 let swell=.012,drop=0,flare=0;
 if(style==='waves'||style==='braid')swell+=.036*Math.exp(-((phi-1.64)**2)/.13)*Math.exp(-((Math.abs(Math.atan2(s,c))-1.57)**2)/.25);
 if(style==='curls')swell+=.036+.016*Math.sin(12*a+1.6*Math.sin(phi*9))*Math.sin(phi*15)+.013*Math.cos(9*a-phi*8)*sin;
 if(style==='waves'){
  swell+=.016+low*.023*Math.sin(5*a+phi*6);drop=.10*low*side*(1-back);
  flare=.032*low*side;
 }
 if(style==='braid')swell+=.006+.0035*Math.cos(15*a-phi*8)*sin;
 if(style==='fade')swell+=.023*(1-low)+.003*Math.sin(7*a+phi*3)*sin;
 let x=s*sin*(.247+swell+flare),y=.016+(.258+swell)*Math.cos(phi)-drop,z=-.010+c*sin*(.225+swell);
 if(style==='waves'){x+=s*.032*low*Math.sin(phi*9+a*2)*side;z+=.018*low*Math.sin(phi*8+a*3)*side;}
 const radius=Math.hypot(x/.247,(y-.016)/.258,(z+.010)/.225),fit=Math.max(1,1.06/radius);
 return [x*fit,.016+(y-.016)*fit,-.010+(z+.010)*fit];
}
function pigmentAt(style,a,t){
 const strand=style==='curls'?.115*Math.cos(a*12+t*24)*Math.sin(t*18):style==='waves'?.12*Math.sin(a*6+t*7):style==='braid'?.07*Math.sin(15*a-t*8):.018*Math.sin(43*a+t*40);
 const sheen=.15*Math.exp(-(((t-.39)/.19)**2));
 const v=.91+strand+sheen;
 return [v,v*.985,v*.965];
}
export function makeSalonHair(T,root,{style,mat,pigment,skin}){
 const u=72,v=26,xyz=[],color=[],idx=[];
 for(let j=0;j<=v;j++)for(let i=0;i<u;i++){
  const a=i/u*TAU,t=j/v;xyz.push(...salonHairPoint(style,a,j===0?.0001:t));const ink=pigmentAt(style,a,t);
  if(style==='fade'&&skin){const blend=.86*smooth((t-.60)/.40)*smooth((Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))-.60)/.8);const channels=['r','g','b'];for(let c=0;c<3;c++)ink[c]=pigmentAt(style,a,t)[c]*(1-blend)+skin[channels[c]]/Math.max(.0001,pigment[channels[c]])*blend;}
  color.push(...ink);
 }
 for(let j=0;j<v;j++)for(let i=0;i<u;i++){const a=j*u+i,b=j*u+(i+1)%u,c=a+u,d=b+u;idx.push(a,c,b,b,c,d);}
 for(let i=1;i<u-1;i++)idx.push(0,i,i+1);
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(idx);g.computeVertexNormals();
 const m=mat(pigment);m.vertexColors=true;m.roughness=style==='curls'?.86:style==='fade'?.91:.74;
 const shell=new T.Mesh(g,m);shell.name='Salon crown';shell.castShadow=true;shell.userData.softStarterSurface=true;shell.userData.softLongHair=true;root.add(shell);
 const shade=mat(pigment.clone().multiplyScalar(.83)),light=mat(pigment.clone().multiplyScalar(1.13));
 function tube(name,points,r,material=shade){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  const mesh=new T.Mesh(new T.TubeGeometry(curve,Math.max(18,points.length*3),r,7,false),material);
  mesh.name=name;mesh.castShadow=true;mesh.userData.softStarterSurface=true;root.add(mesh);return mesh;
 }
 if(style==='braid'){
  // Three woven bundles run behind the right ear and tuck above the bag.
  const guide=t=>new T.Vector3(.105+.139*Math.sin(t*1.25),.020-.186*t,-.224+.077*t);
  for(let n=0;n<3;n++){
   const points=Array.from({length:37},(_,i)=>{const t=i/36,p=guide(t),a=t*Math.PI*9+n*TAU/3,r=.021*(1-.58*t);p.x+=r*Math.cos(a);p.z+=r*Math.sin(a);return p.toArray();});
   tube('Woven braid bundle '+n,points,.017,n===1?light:m);
  }
  const tie=new T.Mesh(new T.TorusGeometry(.023,.006,7,16),mat(0x593d47));tie.name='Braid tie';tie.position.copy(guide(.97));tie.rotation.x=Math.PI/2;root.add(tie);
 }else if(style==='curls'){
  // Small curved crest locks connect into the rounded shell instead of a
  // row of independent spheres sitting on a straight cap brim.
  for(const [n,a] of [0,.8,1.6,2.4,3.2,4,4.8,5.6].entries()){
   const pts=Array.from({length:14},(_,i)=>{const t=.28+i/13*.26,aa=a+.10*Math.sin(i/13*TAU);const p=salonHairPoint(style,aa,t);p[1]+=.007;return p;});
   tube('Connected curl crest '+n,pts,.006,n%3===0?light:m);
  }
 }else{
  // Subtle cut lines follow the actual curved surface, never detached
  // shiny pipes. Short fade stays close; waves have longer S-shaped folds.
  for(const side of [-1,1]){
   const pts=Array.from({length:22},(_,i)=>{const t=.17+i/21*.78,a=side*(style==='waves'?1.46+.105*Math.sin(t*7):1.8);const p=salonHairPoint(style,a,t);p[0]*=1.012;p[2]=-.01+(p[2]+.01)*1.012;return p;});
   tube(style==='waves'?'Soft wave ridge':'Close fade edge',pts,style==='waves'?.004:.0025,light);
  }
 }
 return shell;
}
