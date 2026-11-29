import {faceFront,BAILEY_MOUTH_LIFT} from './face-sculpt.js?v=271';

// One continuous sculpted lip surface. The seam, upper bow, lower lip and
// under-lip warmth are bands in the mesh, not stacked floating strokes.
export function makeZoeLips(T,head,profile='pony'){
 const cedar=profile==='blond',bailey=profile==='waves';
 const n=36, rows=8, indices=[],colors=[];
 const geo=new T.BufferGeometry();
 const pos=new T.BufferAttribute(new Float32Array((n+1)*rows*3),3).setUsage(T.DynamicDrawUsage);
 geo.setAttribute('position',pos);
 const shades=(cedar?[0xc3987d,0xaf7963,0xa26955,0x825046,0xb27a67,0xc28d76,0xc99880,0xd0a58a]:bailey?[0xe5b99f,0xce9789,0xc0847b,0xa56d66,0xc98e85,0xd19b8c,0xdeac99,0xe2b6a0]:[0xeccbca,0xd8a0a3,0xc58a94,0xaa707b,0xcc959c,0xe1aeaf,0xe8c0bf,0xf2d4d2]).map(c=>new T.Color(c));
 const skin=new T.Color(cedar?0xd6a07c:bailey?0xe3b99a:0xf3d8d5),c=new T.Color();
 for(let j=0;j<=n;j++){
  const u=j/n*2-1,alpha=(1-u*u)**.54;
  for(let k=0;k<rows;k++){
   c.copy(skin).lerp(shades[k],Math.min(1,alpha*1.7));colors.push(c.r,c.g,c.b);
   if(j<n&&k<rows-1){const a=j*rows+k,b=a+rows;indices.push(a,a+1,b,a+1,b+1,b);}
  }
 }
 geo.setIndex(indices);geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const material=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.71,clearcoat:.07,clearcoatRoughness:.62});
 const lips=new T.Mesh(geo,material);lips.name=cedar?'Cedar softly sculpted mouth':bailey?'Bailey softly sculpted mouth':'Zoe sculpted rose lips';lips.visible=false;lips.frustumCulled=false;
 lips.castShadow=false;lips.userData.noShadow=true;lips.userData.softInk=true;lips.userData.softDepthBias=.014;lips.userData.softVertexPaint=true;
 head.add(lips);
 let last=-1;
 function update(smile=0){
  if(Math.abs(smile-last)<.006)return;last=smile;
  for(let j=0;j<=n;j++){
   const u=j/n*2-1,a=Math.abs(u),w=1-u*u,edge=w**.68,x=u*((cedar?.069:bailey?.084:.064)+.005*smile);
   const mid=(cedar?-.160:bailey?-.156+BAILEY_MOUTH_LIFT:-.151)+(cedar?.009:bailey?.006:.018)*a**1.72+(bailey?.017:.008)*smile*a-(bailey?.0025:0)*smile*(1-a);
   const cup=(bailey?.014:.010)*edge+(bailey?.0072:.0050)*Math.exp(-(((a-.31)/.21)**2))*edge;
   const band=[cup+.005*edge,cup,.0040*edge,0,-(bailey?.0105:.0075)*edge,-(bailey?.016:.0125)*edge,-.020*edge,-.026*edge];
   const emboss=bailey?[0,.0038,.0066,.0039,.0127,.0110,.0036,0]:[0,.0038,.0066,.0039,.0086,.0070,.0022,0];
   for(let k=0;k<rows;k++){
    const lowerDip=bailey?(k===4?.0024:k===5?.004:k===6?.0023:0)*edge**2:0;
    const y=mid+band[k]-lowerDip,z=faceFront(x,y+lowerDip,profile)+.0025+edge*emboss[k]*(cedar?.76:1);
    pos.setXYZ(j*rows+k,x,y,z);
   }
  }
  pos.needsUpdate=true;geo.computeVertexNormals();
 }
 update();
 return {mesh:lips,update};
}
