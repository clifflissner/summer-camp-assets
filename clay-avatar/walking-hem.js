// A sewn hem has one length. Keep the relaxed lower cut in the rest
// geometry and let strides flex its width/depth, never its vertical edge.
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function makeWalkingHems(T,torso){
 const entries=new WeakMap();let active=new Set();
 const p=new T.Vector3(),q=new T.Vector3(),f=new T.Vector3();
 function add(mesh){
  if(!mesh.isMesh||!mesh.geometry?.attributes.position)return null;
  const existing=entries.get(mesh);
  if(existing?.geometry===mesh.geometry)return existing;
  const transform=new T.Matrix4();
  for(let o=mesh;o&&o!==torso;o=o.parent){o.updateMatrix();transform.premultiply(o.matrix);}
  const inv=transform.clone().invert(),source=mesh.geometry.attributes.position,terms=[];
  for(let i=0;i<(mesh.geometry.userData.baileyBodyVertices??source.count);i++){
   p.fromBufferAttribute(source,i).applyMatrix4(transform);
   const gain=1-smooth((p.y-.758)/.193);
   if(gain<.001)continue;
   const rear=smooth((-.009-p.z)/.170),edge=smooth((Math.abs(p.x)-.092)/.14);
   const drop=(.077+.065*rear+.009*edge)*gain;
   const spread=.012*edge*gain,depth=.010*(1-rear)*gain;
   // The skirt follows the thigh without pulling tight over the waistband.
   const cedar=mesh.name==='Cedar washed charcoal tee shell',lennox=mesh.name==='Lennox oversized plain tee';
   const bailey=mesh.name==='Bailey navy EDITED crewneck'||mesh.name==='Bailey asymmetric EDITED sweatshirt';
   const ease=gain*(cedar?.050:lennox?.025:0);
   const side=Math.sign(p.x)*(spread+ease*.55);
   // Trim only the rear drape. Keep the chest, shoulder fit and hem length.
   const back=Math.sign(p.z)*(depth+ease*(.65+.30*rear))+.031*rear*gain;
   q.copy(p);q.x+=side;q.y-=drop;q.z+=back;q.applyMatrix4(inv);
   // A tilted off-shoulder shader may have rotated local axes. Convert
   // the sideways flex separately so it still has no vertical component.
   f.set(p.x+side,p.y,p.z+back).applyMatrix4(inv);
   const x=source.getX(i),y=source.getY(i),z=source.getZ(i);
   // Gather the oversized tee over a crouched hip. Side and rear panels
   // roll upwards instead of forming a long flat shelf below the seat.
   const gather=cedar?(.046+.080*rear+.034*edge)*gain**1.7:
    mesh.name==='Cream jersey body'?(.044+.024*(1-rear))*gain**2:
    bailey?(.067+.044*rear)*gain**1.28:0;
   terms.push(i,x,y,z,q.x-x,q.y-y,q.z-z,f.x-x,f.y-y,f.z-z,rear,edge,gather);
  }
  if(!terms.length){const result={geometry:mesh.geometry,terms:[],amount:0,wiggle:0};entries.set(mesh,result);return result;}
  const geometry=mesh.geometry=mesh.geometry.clone();
  geometry.attributes.position.setUsage(T.DynamicDrawUsage);
  geometry.computeBoundingSphere();geometry.boundingSphere.radius+=.16;
  const result={geometry,terms,amount:0,wiggle:0,bailey:/^Bailey (navy EDITED crewneck|asymmetric EDITED sweatshirt)$/.test(mesh.name)};entries.set(mesh,result);return result;
 }
 function write(entry,strength,pulse,gather=0){
  if(!entry?.terms.length||Math.abs(strength-entry.amount)<.004&&Math.abs(pulse-entry.wiggle)<.025&&Math.abs(gather-(entry.gather??0))<.009)return;
  entry.amount=strength;entry.wiggle=pulse;entry.gather=gather;
  const a=entry.terms,data=entry.geometry.attributes.position;
  for(let i=0;i<a.length;i+=13){
   const [k,x,y,z]=[a[i],a[i+1],a[i+2],a[i+3]],rear=a[i+10],side=a[i+11];
   const w=strength*.048*pulse*(.55+.45*side)*(rear>.1?1:.8)*Math.sign(x||1);
   const tuck=entry.bailey?Math.max(0,gather-1)*a[i+12]:0;
   data.setXYZ(k,x+a[i+4]*strength+a[i+7]*w-Math.sign(x)*tuck*.42*side,
    y+a[i+5]*strength+a[i+8]*w+a[i+12]*gather,z+a[i+6]*strength+a[i+9]*w+tuck*1.24*rear);
  }
  data.needsUpdate=true;
 }
 return (amount,pulse,items,gather)=>{
  if(amount<=.003&&active.size===0)return;
  const next=new Set();
  if(amount>.003)for(const piece of items)if(piece?.visible)piece.traverseVisible(mesh=>{
   const entry=add(mesh);if(entry?.terms.length){next.add(entry);write(entry,amount,pulse,gather);}
  });
  for(const entry of active)if(!next.has(entry))write(entry,0,0);
  active=next;
 };
}
