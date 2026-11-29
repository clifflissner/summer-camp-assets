import {faceFront} from './face-sculpt.js?v=250';

// All coordinates are in head space. Swept ribbons grow out of a continuous
// scalloped cap, so the blonde fringe stays connected when the player turns.
export function makeCedarHair(T,group){
 const m=new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.44,clearcoat:.26,clearcoatRoughness:.54});
 const deep=new T.Color(0x42291c),honey=new T.Color(0xa67443),sun=new T.Color(0xdab076),shade=new T.Color();
 function mesh(label,p,c,tri){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(tri);g.computeVertexNormals();
  const o=new T.Mesh(g,m);o.name=label;o.userData.softVertexPaint=true;group.add(o);return o;
 }
 const p=[],c=[],ind=[],N=24,M=64;
 for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
  const a=i/M*Math.PI*2,f=Math.cos(a),t=j/N,phi=.001+t*(1.73-.48*Math.max(0,f)+.42*Math.max(0,-f)+.055*Math.sin(4*a+1)+.045*Math.cos(9*a));
  const groove=Math.sin(17*a+4*phi+.55*Math.sin(3*a)),wave=Math.sin(5*a+4*phi),r=.014*groove*Math.sin(phi)*Math.sin(.55+t*2.4)+.012*wave*Math.sin(phi);
  const x=(.309+r)*Math.sin(phi)*Math.sin(a),y=(.345+r)*Math.cos(phi)+.026,z=(.266+r)*Math.sin(phi)*f+.008;
  p.push(x,y,z);shade.copy(deep).lerp(honey,.44+.17*groove+.13*wave);c.push(shade.r,shade.g,shade.b);
  if(i&&j){const k=j*(M+1)+i;ind.push(k-M-2,k-1,k-M-1,k-M-1,k-1,k);}
 }
 mesh('Cedar rooted honey-blond crown',p,c,ind);
 const locks=[
  [[-.205,.268,-.057],[-.249,.247,.080],[-.271,.150,.162],[-.294,.092,.175]],
  [[-.132,.322,-.078],[-.208,.307,.079],[-.237,.229,.200],[-.197,.128,.222],[-.251,.099,.198]],
  [[-.038,.348,-.073],[-.154,.352,.013],[-.195,.281,.158],[-.127,.174,.251],[-.179,.108,.224]],
  [[.085,.333,-.108],[-.043,.379,.014],[-.099,.322,.173],[-.049,.241,.244],[-.105,.139,.248],[-.176,.113,.205]],
  [[.115,.347,-.044],[.020,.387,.074],[.015,.304,.224],[.077,.210,.259],[.030,.129,.271],[-.077,.082,.240]],
  [[.164,.316,-.095],[.130,.376,.043],[.184,.314,.162],[.143,.218,.245],[.081,.179,.266],[.050,.115,.252]],
  [[.200,.276,-.119],[.240,.326,.016],[.254,.244,.141],[.207,.138,.211],[.225,.103,.190]],
  [[.261,.187,-.090],[.295,.215,-.011],[.285,.142,.095],[.268,.085,.140],[.283,.046,.101]],
  [[-.267,.169,-.095],[-.290,.155,-.004],[-.281,.085,.082],[-.275,.040,.055]],
  [[-.173,.276,-.117],[-.239,.242,-.156],[-.266,.146,-.128],[-.252,.078,-.098]],
  [[.050,.314,-.209],[.139,.262,-.255],[.183,.170,-.218],[.228,.075,-.139]],
  [[.085,.326,-.178],[-.022,.312,-.270],[-.126,.212,-.248],[-.131,.130,-.209]]
 ];
 locks.forEach((points,l)=>{
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),V=[],C=[],F=[],rows=26,cols=14;
  for(let j=0;j<=rows;j++){
   const t=j/rows,center=curve.getPoint(t),tangent=curve.getTangent(t);
   // Seat the temple and rear sweeps into the crown, leaving no open loops.
   if(l>=6){center.x*=.965;center.y-=.011*Math.sin(Math.PI*t);center.z*=.96;}
   if(l<6)center.y-=.009*Math.sin(Math.PI*t);
   const outward=new T.Vector3(center.x,(center.y-.012)*.82,center.z*1.04).normalize();
   const side=new T.Vector3().crossVectors(tangent,outward).normalize(),normal=new T.Vector3().crossVectors(side,tangent).normalize();
   const plump=Math.sin(Math.PI*t)**.63,w=.005+(.044+(l%3)*.007)*plump,d=.003+(.015+(l%2)*.005)*plump;
   for(let i=0;i<=cols;i++){
    const a=i/cols*2*Math.PI,facet=Math.cos(6*a+t*5);
    const q=center.clone().addScaledVector(side,w*Math.cos(a)).addScaledVector(normal,d*Math.sin(a)*(1+.10*facet));
    if(q.z>.18&&Math.abs(q.x)<.255)q.z=Math.max(q.z,faceFront(q.x,q.y,'blond')+.002);
    V.push(q.x,q.y,q.z);const gloss=Math.max(0,Math.sin(a));
    shade.copy(deep).lerp(honey,.20+.46*gloss+.11*plump).lerp(sun,gloss*(.30+.31*facet)*(.25+.59*t));
    C.push(shade.r,shade.g,shade.b);
    if(i<cols&&j<rows){const k=j*(cols+1)+i,h=k+cols+1;F.push(k,k+1,h,k+1,h+1,h);}
   }
  }
  mesh('Cedar tousled gold wave '+(l+1),V,C,F);
 });
}

// Flat pigment is projected onto the sculpt. Different sizes and irregular
// spacing read as freckles, not scattered beads or a stippled overlay.
export function makeCedarFreckles(T,head){
 const pos=[],rgb=[],indices=[],pigment=new T.Color(),light=new T.Color(0xbf8b70),dark=new T.Color(0x8d5137);
 let seed=42113;const next=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<108;i++){
  const x=(next()*2-1)*.184,y=-.052+((next()+next()-1)*.086)-.045*Math.abs(x)/.184;
  if(y>-.036&&Math.abs(x)>.055)continue;
  const r=.0010+.0020*next()**1.7,start=pos.length/3;
  pigment.copy(light).lerp(dark,.12+.71*next());
  const add=(a,b)=>{pos.push(a,b,faceFront(a,b,'blond')+.0023);rgb.push(...pigment.toArray());};
  add(x,y);
  for(let j=0;j<7;j++){const a=j/7*2*Math.PI;add(x+r*Math.cos(a),y+r*.8*Math.sin(a));indices.push(start,start+1+j,start+1+(j+1)%7);}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(indices);geo.computeVertexNormals();
 const n=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.95}));n.name='Cedar warm bridge and cheek freckles';n.visible=false;n.userData.noShadow=true;n.userData.softInk=true;n.userData.softVertexPaint=true;n.userData.softDepthBias=.009;head.add(n);return n;
}
