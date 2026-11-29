// One fitted scalp shell flows into cheek-length framing and soft shoulder
// lengths that drape over both shoulders. The off-center part is a shallow groove, not an opening in the mesh.
const PI=Math.PI, TWO=2*PI;
const unit=(x)=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=unit(x);return x*x*(3-2*x);};
const angle=(a)=>Math.atan2(Math.sin(a),Math.cos(a));
export function longHairPoint(theta,fraction){
 const a=angle(theta),abs=Math.abs(a);
 const t=unit(fraction),side=smooth((abs-.47)/1.13);
 const back=smooth((abs-1.7)/1.26);
 const left=Math.sin(a),part=.19;
 const fringe=.96+.125*Math.sin(a+.24)+.15*Math.exp(-((a+.49)**2)/.16);
 const edge=fringe*(1-side)+(2.12+.20*(1-back)+.075*left)*side;
 const phi=edge*t,lower=smooth((phi-1.44)/.76),crown=Math.cos(phi),radial=Math.sin(phi);
 const wave=Math.sin(a*5.0+t*2.3)*.38+Math.sin(a*8.0-t*3.20)*.22;
 // Sweep the longest locks forward over the shoulders. Behind, leave the
 // center-back hem short enough to sit above the backpack.
 const shoulder=Math.exp(-((abs-1.42)**2)/.40)*side;
 const cascade=smooth((phi-1.48)/.69);
 const ends=.031*Math.sin(6.4*a+.34)+.017*Math.sin(11*a-.85);
 const fall=.128*lower*side*(1-.41*back)*(1+.14*wave+.10*left)
     +cascade*shoulder*(.244+.038*left+ends);
 const wrap=a+.14*Math.sin(phi)*(.42+.58*smooth((phi-.25)/.9))*(1-back)+.097*wave*lower;
 const rootPart=angle(wrap-part);
 const groove=.012*Math.exp(-(rootPart**2)/.015)*Math.sin(Math.PI*Math.min(1,t)*.94)*(1-lower);
 const taper=smooth((t-.78)/.22)*side;
 const rx=.267-(.037+.010*back)*taper+.032*wave*lower;
 const rz=.245-.021*taper+.023*wave*lower;
 const x=Math.sin(wrap)*radial*rx+.012*(1-radial)+.040*left*shoulder*cascade;
 const y=.014+.268*crown-fall-groove;
 const z=-.010+Math.cos(wrap)*radial*rz-.026*lower*side+.212*shoulder*cascade;
 // Match the visible skull's ellipsoid. Leave enough spacing for the
 // polygonal portrait renderer not to interleave skin with the hair shell.
 const r=Math.hypot(x/.247,(y-.016)/.258,(z+.010)/.225);
 const fit=Math.max(1,1.057/r);
 return [x*fit,.016+(y-.016)*fit,-.010+(z+.010)*fit];
}
// Pigment follows the swept locks. Paint it on the same shell instead of
// putting shiny tubes above it: no detached stripes or glitter as it turns.
export function longHairFinish(theta,t){
 const a=theta+.20*Math.sin(t*4.1)+.12*t;
 const atRoot=smooth(t/.28),atTip=smooth((t-.64)/.36),part=angle(theta-.19);
 const locks=.184*Math.sin(7*a)+.062*Math.cos(11*a-.34)+.029*Math.sin(19*a+1.4);
 const grain=.017*Math.cos(29*a+1.2*Math.sin(t*7));
 const crown=.215*Math.exp(-((t-.41)**2)/.047);
 const groove=.15*Math.exp(-(part**2)/.009)*Math.sin(Math.PI*t)**2;
 const v=.92+atRoot*(locks+grain)+crown+.05*atTip-groove;
 return [v+.055*atTip,v-.009*atTip,v-.044*atTip];
}
function applyFinish(T,g,values){
 g.setAttribute('color',new T.Float32BufferAttribute(values,3));
}
function finishedSurface(mesh){
 mesh.userData.softLongHair=true;
 mesh.userData.softStarterSurface=true;
}
export function fittedLongHair(T,locks,{mat,pigment}){
 const u=80,v=20,xyz=[],idx=[],color=[];
 for(let j=0;j<=v;j++)for(let i=0;i<u;i++){const a=i/u*TWO,t=j/v;xyz.push(...longHairPoint(a,j===0?.0002:t));color.push(...longHairFinish(a,t));}
 for(let j=0;j<v;j++)for(let i=0;i<u;i++){
  const a=j*u+i,b=j*u+(i+1)%u,c=a+u,d=b+u;idx.push(a,b,c,b,d,c);
 }
 // Caps the mathematical pole without a duplicate centre ring.
 for(let i=1;i<u-1;i++)idx.push(0,i+1,i);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals();
 // The scalp coverage is one continuous solid outer surface; the inside
 // must not paint over the forehead in the Canvas fallback.
 const probe=new T.Vector3().fromBufferAttribute(g.attributes.normal,Math.floor(v/2)*u+32);
 if(probe.z>0){for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.setIndex(idx);g.computeVertexNormals();}
 applyFinish(T,g,color);
 const finish=mat(pigment);finish.vertexColors=true;finish.roughness=.73;
 const hair=new T.Mesh(g,finish);hair.name='Fitted flowing scalp and drape';hair.castShadow=true;finishedSurface(hair);locks.add(hair);
 // Hat state swaps just the crown. The separate drape starts inside the
 // rear cap band, below the visor, and fans out only beneath the seam.
 const drapeStart=1.02,drapeEnd=TWO-drapeStart,bx=[],bi=[],bc=[],cols=68,rows=12;
 for(let i=0;i<=cols;i++){
  const a=drapeStart+(drapeEnd-drapeStart)*i/cols;
  const frontFade=smooth(Math.min(i,cols-i)/7);
  const drapeTop=.165-.075*smooth((Math.abs(angle(a))-1.19)/1.61);
  let l=0,r=1;
  for(let j=0;j<16;j++){const mid=(l+r)/2;if(longHairPoint(a,mid)[1]>drapeTop)l=mid;else r=mid;}
  for(let j=0;j<=rows;j++){
   const t=j/rows,normal=l+(1-l)*t;
   const [x,y,z]=longHairPoint(a,normal);bc.push(...longHairFinish(a,normal));
   const underBand=1-.032*(1-smooth((drapeTop-y)/.088));
   // Rounded front tips nest behind the cheek rather than crossing it.
   bx.push(x*underBand,y+.049*(1-frontFade)*smooth(t),-.010+(z+.010)*underBand-.011*(1-frontFade));
  }
 }
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  const a=i*(rows+1)+j,b=a+rows+1,c=a+1,d=b+1;
  bi.push(a,b,c,b,d,c);
 }
 const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(bx,3));dg.setIndex(bi);dg.computeVertexNormals();
 const rear=Math.floor(cols/2)*(rows+1)+Math.floor(rows*.45);
 if(dg.attributes.normal.getZ(rear)>0){for(let i=0;i<bi.length;i+=3)[bi[i+1],bi[i+2]]=[bi[i+2],bi[i+1]];dg.setIndex(bi);dg.computeVertexNormals();}
 applyFinish(T,dg,bc);
 const drape=new T.Mesh(dg,hair.material);drape.name='Fitted drape beneath purchased hat';
 drape.userData.showWithPurchasedHat=true;finishedSurface(drape);drape.castShadow=true;drape.visible=false;
 locks.add(drape);
 return hair;
}

// Optional side-swept bangs. Roots nest inside the authored front shell, and
// the loose and tapered edge follows the forehead above the eye region.
export function fittedLongBangs(T,locks,material,enabled=false){
 const across=36,rows=8,pos=[],indices=[],colors=[];
 for(let j=0;j<=rows;j++)for(let i=0;i<=across;i++){
  const u=i/across*2-1,v=j/rows,a=u*.96+.012;
  const [rx,ry,rz]=longHairPoint(a,.78);
  const tipX=Math.sin(a)*.244;
  const tipY=.106+.034*Math.abs(u)**2+.018*Math.sin(1.9*u+.64)+.006*Math.sin(u*Math.PI*4);
  const skinZ=-.010+.225*Math.sqrt(Math.max(0,1-(tipX/.247)**2-((tipY-.016)/.258)**2));
  const x=rx+(tipX-rx)*v,y=ry+(tipY-ry)*v;
  const z=rz+(skinZ+.020-rz)*v+.021*Math.sin(Math.PI*v)*Math.max(.15,1-u*u);
  pos.push(x,y,z);colors.push(...longHairFinish(a,.71+.27*v));
 }
 for(let j=0;j<rows;j++)for(let i=0;i<across;i++){
  const a=j*(across+1)+i,b=a+1,c=a+across+1,d=c+1;
  indices.push(a,c,b,b,c,d);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setIndex(indices);g.computeVertexNormals();applyFinish(T,g,colors);
 const fringe=new T.Mesh(g,material);fringe.name='Soft side-swept bangs';fringe.castShadow=true;
 finishedSurface(fringe);fringe.visible=!!enabled;locks.add(fringe);
 return value=>{const next=!!value;if(fringe.visible===next)return false;fringe.visible=next;return true;};
}
