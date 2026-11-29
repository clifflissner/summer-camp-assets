// Root-space smooth leg skin. Blend the thigh and knee transforms across the
// joint so the surface bends as a single piece, not two hinged cylinders.
export function makeCamperLeg(T,root,{skin,sock,thigh,knee,trousers=false,relaxed=false,loungewear=false,stoneCamo=false,baggy=false,flare=false,rearDrape=false,straightHem=false,heather=false,smilePatches=false,waistTuck=0,waistRise=0,hemTaper=0,hipEase=0,pelvis=null,hipSide=0}){
 const sides=stoneCamo?40:loungewear?32:heather?22:14,span=stoneCamo?58:loungewear?46:heather?32:22,split=17,a=new T.Vector3(),b=new T.Vector3(),anchor=new T.Vector3();
 const N1=new T.Vector3(),N2=new T.Vector3();
 const centerA=new T.Vector3(),centerB=new T.Vector3(),radial=new T.Vector3(),curveQ=new T.Quaternion();
 const p=new T.BufferAttribute(new Float32Array((span+1)*(sides+1)*3),3);
 p.setUsage(T.DynamicDrawUsage);
 const tri=[];for(let j=0;j<span;j++)for(let i=0;i<sides;i++){
  const a=j*(sides+1)+i,b=a+1,c=a+sides+1;tri.push(a,b,c,b,c+1,c);
 }
 // The compatibility scene uses separate single-material groups. Share the
 // animated positions, but do not render the same triangles twice.
 const makeSurface=(start,end,material,name)=>{
  const sub=new T.BufferGeometry();sub.setAttribute('position',p);sub.setIndex(tri.slice(start*sides*6,end*sides*6));
  const surface=new T.Mesh(sub,material);surface.name=name;surface.frustumCulled=false;surface.castShadow=false;surface.userData.claySurface=true;
  root.add(surface);return surface;
 };
 const leg=makeSurface(0,trousers?span:split,skin,loungewear?'Wearable lounge pants continuous fleece':trousers?'Continuous camper trousers':'Continuous camper leg');
 leg.userData.softMatteFabric=trousers;
 let activePlaid;
 function setPlaid(palette){
  if(!loungewear||activePlaid===palette&&leg.geometry.attributes.color)return;
  activePlaid=palette;
  const colors=[],options=palette?.map(c=>new T.Color(c)),paint=new T.Color();
  const band=(u,lo,hi)=>u<lo?1:Math.max(0,1-(u-lo)/(hi-lo));
  for(let j=0;j<=span;j++)for(let i=0;i<=sides;i++){
   const side=Math.cos(i/sides*Math.PI*2),fold=.96+.021*Math.cos(j*.68+i*.44);
   const tone=(j>=span-2?.82:Math.abs(side)>.996?.92:fold);
   if(!options){colors.push(tone,tone,tone);continue;}
   const x=(i/sides*6+.71)%1,y=(j/span*5+.17)%1;
   const dark=Math.min(.91,.55*(band(x,.18,.28)+band(y,.21,.30)));
   const line=.43*band(Math.abs(x-.64),.032,.094)+.47*band(Math.abs(y-.57),.031,.083);
   paint.copy(options[0]).lerp(options[1],dark).lerp(options[2],line).multiplyScalar(tone);
   colors.push(paint.r,paint.g,paint.b);
  }
  leg.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));leg.userData.softVertexPaint=!!palette;
 }
 if(loungewear)setPlaid(null);
 if(stoneCamo){
  const colors=[],base=new T.Color(0xe4dfce),sand=new T.Color(0xb3aea0),pale=new T.Color(0xf3edde),linen=new T.Color(0xd3cabc),paint=new T.Color();
  for(let j=0;j<=span;j++)for(let i=0;i<=sides;i++){
   const u=i/sides*Math.PI*2,y=j/span,seed=hipSide*.87;
   const phase=4*u+12*y+.82*Math.sin(3*u-19*y+seed)+.46*Math.cos(u*7+14*y);
   const branches=Math.sin(phase)+.44*Math.cos(11*u+13*y+seed)+.27*Math.sin(15*u-34*y);
   const shapes=Math.min(1,Math.max(0,(branches-.13)*1.35));
   const flecks=.5+.5*Math.cos(26*u+42*y+2.8*Math.sin(3*phase));
   paint.copy(base).lerp(sand,shapes*.91).lerp(pale,Math.max(0,-branches)*.48).lerp(linen,.20*flecks*shapes);
   paint.multiplyScalar(.975+.021*Math.sin(15*u-4*y+seed)+.012*Math.cos(5*u+10*y));
   colors.push(paint.r,paint.g,paint.b);
  }
  leg.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));leg.userData.softVertexPaint=true;
 }
 if(heather){
  const rgb=[];
  for(let j=0;j<=span;j++)for(let i=0;i<=sides;i++){
   const a=i/sides*Math.PI*2,stitch=Math.abs(Math.sin(a))<.08?.955:1;
   const c=stitch*(.986+.034*Math.sin(j*12.89+i*24.06)*Math.cos(j*20.2-i*8.1));
   rgb.push(c,c,c);
  }
  leg.material=skin.clone();leg.material.vertexColors=true;leg.material.roughness=.94;leg.material.clearcoat=0;
  leg.geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3));leg.userData.softStarterSurface=true;
 }

 let decal,uv;
 if(smilePatches){
  const c=[],pairs=[],yellow=new T.Color('#e5b448'),black=new T.Color('#513c29');
  const tri=(a,b,d,paint,raise)=>{pairs.push([...a,raise],[...b,raise],[...d,raise]);for(let i=0;i<3;i++)c.push(paint.r,paint.g,paint.b);};
  const disc=(u,t,ru,rt,color,raise,n=22)=>{const point=a=>[u+ru*Math.cos(a),t+rt*Math.sin(a)];for(let k=0;k<n;k++)tri([u,t],point(k/n*2*Math.PI),point((k+1)/n*2*Math.PI),color,raise);};
  for(const t of [.45,.625,.80]){
   const u=.46,U=.065,V=.066;
   disc(u,t,U,V,yellow,.0035);
   for(const d of [-1,1])disc(u+d*U*.31,t-V*.23,U*.12,V*.16,black,.005,9);
   for(let i=0;i<10;i++){
    const a=.15+i*.284,b=a+.284,f=(x,r)=>[u+Math.cos(x)*U*.54*r,t+Math.sin(x)*V*.47*r];
    tri(f(a,1),f(b,1),f(a,.72),black,.005);tri(f(a,.72),f(b,1),f(b,.72),black,.005);
   }
  }
  uv=pairs;
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(uv.length*3),3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.Float32BufferAttribute(c,3));
  decal=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.9}));
  decal.name='Zoe yellow smileys on outer heather leg';decal.frustumCulled=false;decal.userData.softVertexPaint=true;
  leg.add(decal);
 }
 const cuff=trousers?null:makeSurface(split,span,sock,'Continuous camper hiking sock');
 const sat=x=>Math.min(1,Math.max(0,x)), smooth=x=>x*x*(3-2*x);
 // One open-bottom extruded profile, with a linear taper before skinning.
 // Garment ease is independent of ankle size: keep the hem over the shoe.
 const wide=trousers&&(heather||baggy||flare),top=stoneCamo?.130:heather?.120:baggy||flare?.116:relaxed?.108:.102;
 const hem=stoneCamo?.120:heather?.108:loungewear?.099:baggy?.102:flare?.109:straightHem?.092:.071;
 const taper=trousers?hem-top-hemTaper:-.025;
 const rest=Array.from({length:span+1},(_,j)=>{
  const t=j/span,hidden=1-smooth(sat(t/.31)),s=(trousers?(pelvis?-.104+.813*t:-.047+.756*t):.210+.492*t)+(waistTuck-waistRise)*hidden;
  const r=((trousers?top:.073)+t*taper+hipEase*(1-smooth(sat(t/.33))))*(1-waistTuck*4.3*hidden);
  return {t,s,r,blend:smooth(sat((s-.239)/.249)),drape:smooth(sat((t-.76)/.24)),rootHold:1-smooth(sat(t/(waistTuck?.37:.25)))};
 });
 const trig=Array.from({length:sides+1},(_,i)=>{const ang=i/sides*Math.PI*2;return {ang,sine:Math.sin(ang),cosine:Math.cos(ang)};});
 function update(supportFloor=0,sitting=false,clearanceGuard=null,kneeContact=0,groundedKneel=false){
  thigh.updateMatrix();knee.updateMatrix();if(trousers&&pelvis)pelvis.updateMatrix();
  // Keep the cloth cross-section from collapsing inside a deeply flexed
  // human knee. Blend the two centers, but rotate the cross-section instead
  // of averaging opposite radial vectors. The skeleton and floor/seat
  // constraints stay authoritative; shallow gait geometry is unchanged.
  const kneeFlex=2*Math.acos(sat(Math.abs(knee.quaternion.w)));
  const volume=smooth(sat((kneeFlex-1.1)/.9))*.66;
  for(let j=0;j<=span;j++){
   const {t,s,r,blend,drape,rootHold}=rest[j];
   const roundKnee=volume>0&&blend>.01&&blend<.99;
   if(roundKnee)curveQ.identity().slerp(knee.quaternion,blend).premultiply(thigh.quaternion);
   for(let i=0;i<=sides;i++){
    const {ang,sine,cosine}=trig[i],rear=Math.max(0,-sine),front=Math.max(0,sine);
    // The inner thighs don't meet. A little drape belongs to the hem, not
    // the knee or calf, which are intentionally free of radius changes.
    const inward=hipSide?Math.max(0,-hipSide*cosine):0;
    const clearance=trousers?(.014-.012*smooth(sat((t-.72)/.26)))*inward**2:0;
    const x=r*cosine+hipSide*clearance;
    const edge=straightHem?(heather?.021:.016)*(1-.49*front**2)+.003*Math.sin(ang*2+hipSide*.7):0;
    const tail=((flare?.061:rearDrape?.050:0)*rear**1.5+edge-(heather?.016*front**2:0))*drape;
    const crease=stoneCamo?.010*Math.sin(ang*4+t*15)*drape:wide?.006*Math.sin(ang*3+t*13)*drape*(1-.55*drape):0;
    const z=(r*.90+crease)*sine-(rearDrape?.021:flare?.023:0)*rear*drape;
    a.set(x,-s-tail,z).applyMatrix4(thigh.matrix);
    b.set(x,-s-tail+.366,z).applyMatrix4(knee.matrix).applyMatrix4(thigh.matrix);
    a.lerp(b,blend);
    if(roundKnee){
     // 'tail' is only nonzero at the hem; these are the two actual leg
     // segment centers, with the same joint offset as the skinned base.
     centerA.set(0,-s-tail,0).applyMatrix4(thigh.matrix);
     centerB.set(0,-s-tail+.366,0).applyMatrix4(knee.matrix).applyMatrix4(thigh.matrix);
     radial.set(x,0,z).applyQuaternion(curveQ).add(centerA.lerp(centerB,blend));
     const contactY=a.y;
     a.lerp(radial,volume);
     // Keep the floor-contact underside from floating back upward.
     if(groundedKneel&&a.y>contactY)a.y=contactY+(a.y-contactY)*smooth(sat((contactY-supportFloor-.012)/.028));
    }
    if(trousers&&pelvis){
     const trim=.72+.28*smooth(sat(t/.12));
     anchor.set(hipSide*.111+x*trim,-s,z*trim).applyMatrix4(pelvis.matrix);
     a.lerp(anchor,rootHold);
    }
    if(clearanceGuard)clearanceGuard.fit(a,t);
    if(trousers&&(drape>0||sitting||kneeContact>.16)){
     const floor=supportFloor+(groundedKneel?.002:.009)+(drape>0?.004:0)+(groundedKneel?0:.024)*kneeContact;
     const lower=a.y-floor;
     // Preserve a rounded fabric silhouette at a planted knee, rather than
     // slicing a whole row of vertices flush along the ground plane.
     const curve=(groundedKneel?(loungewear?.064:.035):.042)*kneeContact;
     // Smooth contact without flattening a strip of dark cloth into one
     // upward-facing, differently lit band along the planted knee.
     a.y=curve>1e-4?floor+.5*(lower+Math.hypot(lower,curve)):Math.max(floor,a.y);
     if(groundedKneel&&kneeContact>.16)a.y=Math.max(floor,a.y-.0035*(1-smooth(sat((a.y-floor)/.070))));
    }
    p.setXYZ(j*(sides+1)+i,a.x,a.y,a.z);
   }
  }
  p.needsUpdate=true;
  if(decal){
   const dst=decal.geometry.attributes.position;
   for(let i=0;i<uv.length;i++){
    const [u,t,raise]=uv[i],U=u*sides,V=t*span,a=Math.min(sides-1,Math.floor(U)),b=Math.min(span-1,Math.floor(V)),f=U-a,g=V-b;
    const k=b*(sides+1)+a,l=k+sides+1;
    const sample=get=>(get.call(p,k)*(1-f)+get.call(p,k+1)*f)*(1-g)+(get.call(p,l)*(1-f)+get.call(p,l+1)*f)*g;
    dst.setXYZ(i,sample(p.getX)+Math.cos(u*2*Math.PI)*raise,sample(p.getY),sample(p.getZ)+Math.sin(u*2*Math.PI)*raise);
   }
   dst.needsUpdate=true;decal.geometry.computeVertexNormals();
  }
  for(const o of cuff?[leg,cuff]:[leg]){
   o.geometry.computeVertexNormals();
   const norm=o.geometry.attributes.normal;
   for(let i=0;i<=span;i++){
    const a=i*(sides+1),b=a+sides;N1.fromBufferAttribute(norm,a).add(N2.fromBufferAttribute(norm,b)).normalize();
    norm.setXYZ(a,N1.x,N1.y,N1.z);norm.setXYZ(b,N1.x,N1.y,N1.z);
   }
   o.geometry.computeBoundingSphere();
  }
 }
 return {leg,cuff,update,setPlaid,setVisible(visible){leg.visible=visible;if(cuff)cuff.visible=visible;}};
}
