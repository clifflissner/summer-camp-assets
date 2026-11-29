// Continuous asymmetrical sweatshirt, fitted independently of the upright rig in the hero's rest space.
export function makeBaileyBoatTop(T,torso,{fabric,rib,groove=null}){
 // The real sweatshirt has an open, turned-up hem, not a flat navy
 // disk. The inset roll returns to the waistband and leaves pants visible.
 const sides=84, body=[[.758,.232],[.739,.262],[.729,.281],[.736,.301],[.765,.313],[.830,.315],[.928,.314],[1.055,.319],[1.178,.323]];
 const blend=(a,b,t)=>a+(b-a)*t;
 const clamp=t=>Math.max(0,Math.min(1,t));
 const edge=(angle)=>{
  const c=Math.cos(angle),s=Math.sin(angle);
  // A wide, continuous opening slid toward the right arm. The front
  // edge is one clean diagonal (not a notch between two openings).
  const x=-.066+.157*c;
  // The right edge sits on the round deltoid, not beneath a jutting skin cap.
  // Across the front the opening is still biased left-to-right.
  const drop=Math.max(0,-c);
  return [x,1.329+.047*c-.018*s*s+.027*drop**1.4+.014*Math.max(0,c)**2,.132*s+.003];
 };
 const shoulder=(angle)=>{
  const c=Math.cos(angle),s=Math.sin(angle);
  return [.295*c,1.344-.020*s*s-.055*Math.max(0,-c)**1.65,.204*s];
 };
 const upper=(angle,t)=>{
  const join=[.323*Math.cos(angle),1.178,.323*.77*Math.sin(angle)],mid=shoulder(angle),lip=edge(angle);
  // A cubic Bézier with two shoulder controls wraps cloth around the
  // shoulders, then rolls softly into the exact collar outline.
  const control=mid.map((v,i)=>blend(v,lip[i],.44)+(i===1?.018:0));
  const u=1-t;
  return join.map((v,i)=>v*u**3+3*mid[i]*u*u*t+3*control[i]*u*t*t+lip[i]*t**3);
 };
 function surface(name,material,rows,count,sample){
  const vertices=[],tri=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=count;i++){
   const angle=i/count*Math.PI*2,k=j*(count+1)+i,h=k+count+1;
   vertices.push(...sample(j,angle));
   if(i<count&&j<rows)tri.push(k,h,k+1,k+1,h,h+1);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setIndex(tri);geo.userData.fittedSeamColumns=count+1;geo.computeVertexNormals();
  const n=geo.attributes.normal,a=new T.Vector3(),b=new T.Vector3();
  for(let j=0;j<=rows;j++){
   const first=j*(count+1),last=first+count;
   a.fromBufferAttribute(n,first).add(b.fromBufferAttribute(n,last)).normalize();
   n.setXYZ(first,a.x,a.y,a.z);n.setXYZ(last,a.x,a.y,a.z);
  }
  const mesh=new T.Mesh(geo,material);
  mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;mesh.userData.claySurface=true;
  return mesh;
 }
 const top=surface('Bailey asymmetric EDITED sweatshirt',fabric,body.length+19,sides,(j,a)=>{
  if(j>=body.length)return upper(a,(j-body.length+1)/20);
  const [y,r]=body[j];
  const decay=clamp((1.18-y)/.075);
  const fold=1+Math.sin(a*5+y*16)*.015*(1-Math.max(0,Math.sin(a))**3)*Math.exp(-(((y-.87)/.19)**2))*decay;
  return [r*Math.cos(a)*fold,y,r*.77*Math.sin(a)*fold];
 });
 top.visible=false;top.userData.necklineTilt=-.18;torso.add(top);
 const collar=new T.Group();collar.name='Bailey continuous asymmetric neckline';collar.visible=false;torso.add(collar);
 const band=(a,v)=>{
  const p=upper(a,.926+.074*v),c=Math.cos(a),s=Math.sin(a);
  const relief=.0008*Math.cos(a*54);
  const rolled=.0008+.0009*Math.sin(v*Math.PI)+relief*.40;
  return [p[0]+c*rolled,p[1]+rolled*.92,p[2]+s*rolled];
 };
 const edgeMesh=surface('Continuous navy rib-knit collar',rib,8,108,(j,a)=>band(a,j/8));
 // The lip is a folded facing, not an open paper edge. Return underneath
 // only where the fabric sits, leaving the original bare shoulder above it.
 const facing=surface('Bailey inside neckline facing',rib,8,108,(j,a)=>{
  const t=j/8,c=Math.cos(a),s=Math.sin(a),q=band(a,1);
  const bare=Math.max(0,-c),wrap=(.062+.022*bare)*t;
  return [q[0]-c*wrap,q[1]-.044*t,q[2]-s*wrap*.72];
 });
 // Tilted returns are visible from above even on the far side of the neck.
 facing.material=rib.clone();facing.material.side=T.DoubleSide;
 collar.add(edgeMesh,facing);
 if(groove){
  const v=[],idx=[];
  for(let i=0;i<54;i++){
   const a=(i+.5)*Math.PI*2/54,k=i*4;
   for(const [phi,t] of [[a-.010,.14],[a+.010,.14],[a-.010,.82],[a+.010,.82]]){
    const p=band(phi,t);v.push(p[0]+Math.cos(phi)*.0008,p[1]+.0008,p[2]+Math.sin(phi)*.0008);
   }
   idx.push(k,k+2,k+1,k+1,k+2,k+3);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();
  const stitch=new T.Mesh(g,groove);stitch.name='Soft raised collar ribs';stitch.userData.claySurface=true;collar.add(stitch);
 }
 const angle=-.18,pivot=new T.Vector3(0,1.32,0),axis=new T.Vector3(0,0,1),q=new T.Vector3();
 function setBiasFrame(o){
  o.rotation.z=angle;
  o.position.copy(pivot).sub(pivot.clone().applyAxisAngle(axis,angle));
  o.traverse(mesh=>{
   if(!mesh.isMesh)return;
   const p=mesh.geometry.attributes.position,n=mesh.geometry.attributes.normal;
   for(let i=0;i<p.count;i++){
    q.fromBufferAttribute(p,i).sub(pivot).applyAxisAngle(axis,-angle).add(pivot);p.setXYZ(i,q.x,q.y,q.z);
    q.fromBufferAttribute(n,i).applyAxisAngle(axis,-angle);n.setXYZ(i,q.x,q.y,q.z);
   }
   p.needsUpdate=n.needsUpdate=true;mesh.geometry.computeBoundingSphere();
  });
  o.updateMatrixWorld(true);
 }
 setBiasFrame(top);setBiasFrame(collar);
 return {top,collar};
}

// Join both raglan sleeves to actual armhole vertices on the same garment.
// The boat neck stays a single unbroken ring above these junctions.
export function sewBaileySleeves(T,top,arms,elbows){
 const g=top.geometry,base=g.attributes.position,cols=g.userData.fittedSeamColumns;
 const sides=cols-1,total=base.count,rows=total/cols-1;
 const from=8,to=22,w=8,rings=20,points=[],tri=[];
 const idx=(r,c)=>r*cols+(c+sides)%sides;
 const hole=c=>Math.abs(c+.5-sides/2)<w||Math.min(c+.5,sides-c-.5)<w;
 for(let j=0;j<rows;j++)for(let c=0;c<sides;c++){
  if(j>=from&&j<to&&hole(c))continue;
  const k=idx(j,c),k1=idx(j,c+1),h=idx(j+1,c),h1=idx(j+1,c+1);tri.push(k,h,k1,k1,h,h1);
 }
 const pivots=arms.map((arm,sideIndex)=>{
  const side=sideIndex===0?-1:1,m=side<0?sides/2:0, rim=[];
  const add=(j,c)=>rim.push({k:idx(j,c),angle:Math.atan2((c-m)/w,2*(j-from)/(to-from)-1)});
  for(let c=m-w;c<m+w;c++)add(from,c);
  for(let j=from;j<to;j++)add(j,m+w);
  for(let c=m+w;c>m-w;c--)add(to,c);
  for(let j=to;j>from;j--)add(j,m-w);
  const n=rim.length,begin=total+points.length;
  for(let row=1;row<=rings;row++)for(let i=0;i<n;i++){
   points.push({k:rim[i].k,angle:rim[i].angle,t:row/rings});
   const i1=(i+1)%n,at=begin+(row-1)*n;
   const a=row===1?rim[i].k:at-n+i,b=row===1?rim[i1].k:at-n+i1;
   tri.push(b,a,at+i,b,at+i,at+i1);
  }
  return {side,begin,n,rim,arm,elbow:elbows[sideIndex]};
 });
 const positions=new Float32Array((total+points.length)*3);positions.set(base.array);
 g.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
 g.setIndex(tri);g.userData.baileyBodyVertices=total;
 const rest=new T.Matrix4().copy(top.matrix),inverse=rest.clone().invert();
 const anchor=new T.Vector3(),upper=new T.Vector3(),lower=new T.Vector3(),bend=new T.Matrix4();
 const fair=new Float32Array(positions.length);
 const smooth=T.MathUtils.smoothstep;
 function update(){
  if(!top.visible)return;
  const geo=top.geometry,p=geo.attributes.position,xyz=p.array;
  for(const {side,begin,n,arm,elbow} of pivots){
   arm.updateMatrix();elbow.updateMatrix();bend.multiplyMatrices(arm.matrix,elbow.matrix);
   for(let j=0;j<rings*n;j++){
    const k=begin+j,{k:i,angle,t}=points[k-total],c=Math.cos(angle),s=Math.sin(angle);
    anchor.fromBufferAttribute(p,i).applyMatrix4(rest);
    // Generous bicep ease; the sleeve narrows softly to the existing cuff.
    const u=smooth(t,.02,.80),y=-.105-.346*t;
    const radius=.108-.038*u-.016*smooth(t,.83,1),x=side*c*radius,z=side*s*.89*radius;
    upper.set(x,y,z).applyMatrix4(arm.matrix);
    lower.set(x,y-elbow.position.y,z).applyMatrix4(bend);
    upper.lerp(lower,smooth(elbow.position.y-y,-.095,.10));
    // Strong forward bends need a little extra ease through the sewn
    // shoulder so the sleeve doesn't buckle back into the neckline.
    const flex=smooth(-arm.rotation.x,.30,1.10),fold=flex*Math.sin(Math.PI*Math.min(1,t/.55));
    upper.x+=side*(.021+.021*Math.max(0,c))*fold;
    // Start the roll early and keep the widest part clear of the chest;
    // the old near-zero derivative bunched the first rings against the seam.
    const blend=smooth(t,0,.48)+.15*Math.sin(Math.PI*Math.min(1,t/.48))*(1-smooth(t,.32,.48));
    anchor.lerp(upper,blend).applyMatrix4(inverse);
    p.setXYZ(k,anchor.x,anchor.y,anchor.z);
   }
   // Fair the sewn cap with its neighboring rings, not the external snap
   // points or the free cuff. This removes the inward wrinkle at the cap.
   for(let pass=0;pass<2;pass++){
    for(let row=0;row<10;row++)for(let i=0;i<n;i++){
     const k=begin+row*n+i,j=k*3,up=(row?k-n:points[k-total].k)*3,down=(k+n)*3,
      prev=(begin+row*n+(i+n-1)%n)*3,next=(begin+row*n+(i+1)%n)*3;
     for(let a=0;a<3;a++)fair[j+a]=xyz[j+a]*.54+.14*(xyz[up+a]+xyz[down+a])+.09*(xyz[prev+a]+xyz[next+a]);
    }
    xyz.set(fair.subarray(begin*3,(begin+n*10)*3),begin*3);
   }
  }
  p.needsUpdate=true;geo.computeVertexNormals();
  const norm=geo.attributes.normal;
  for(let j=0;j<=rows;j++){
   const a=j*cols,b=a+sides;
   anchor.fromBufferAttribute(norm,a).normalize();
   norm.setXYZ(a,anchor.x,anchor.y,anchor.z);norm.setXYZ(b,anchor.x,anchor.y,anchor.z);
  }
  norm.needsUpdate=true;geo.computeBoundingSphere();
 }
 return {update};
}
