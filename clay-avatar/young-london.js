// London’s playable starter and shared character study.
export const YOUNG_LONDON=Object.freeze({
 id:'youngLondon',label:'London · sage sweats and headphones',skin:65,pigment:0x39251d,
 shirt:0x86a986,pants:0x678569,cut:'curlyPuffs',starter:'youngLondon'
});
export function makeYoungLondon(T,{torso,head,clay,form,round,cord,ball,adjustForward}){
 const orange=clay(0xbe683f,.87,0),sage=clay(0x86a986,.94,0),sageRib=clay(0x759574,.94,0),stitch=clay(0xd8e7cd,.92,0);
 const ink=clay(0x552f25,.88,0),pad=clay(0x382b2b,.91,0),silver=clay(0xe3d8c5,.67,0);
 const top=new T.Group();top.name='London sage green sweatsuit hoodie';torso.add(top);top.visible=false;
 const shirt=form(top,sage,[[.747,0],[.747,.231],[.753,.248],[.766,.260],[.797,.272],[.839,.278],[.900,.280],[1.005,.282],[1.105,.288],[1.19,.297],[1.283,.272],[1.343,.212],[1.385,.111],[1.393,0]],.734);
 adjustForward(shirt);shirt.userData.softStarterSurface=true;
 shirt.name='London sage hoodie shell';
 // Ease the front into the waistband, not out into a rigid panel.
 // The hem color is part of the hoodie shell, not a second floating ring.
 const vertices=shirt.geometry.attributes.position,colors=new Float32Array(vertices.count*3);
 const white=new T.Color(0xffffff),hemTint=new T.Color(0xd7e4d8),tint=new T.Color();
 for(let i=0;i<vertices.count;i++){
  const y=vertices.getY(i),z=vertices.getZ(i),fade=Math.max(0,Math.min(1,(1.12-y)/.29));
  if(z>0)vertices.setZ(i,z*(1-.23*fade*fade));
  tint.copy(white).lerp(hemTint,1-Math.max(0,Math.min(1,(y-.766)/.027)));
  colors.set([tint.r,tint.g,tint.b],i*3);
 }
 vertices.needsUpdate=true;shirt.geometry.computeVertexNormals();shirt.geometry.computeBoundingSphere();
 shirt.geometry.setAttribute('color',new T.BufferAttribute(colors,3));
 shirt.material=sage.clone();shirt.material.vertexColors=true;
 const hood=ball(top,sage,[0,1.322,-.094],[.163,.063,.101]);hood.rotation.x=-.33;
 const localShell=new T.Mesh(shirt.geometry,shirt.material);localShell.scale.copy(shirt.scale);localShell.updateMatrixWorld(true);
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,0,-1),0,4);
 // The pocket exists only as two small sewn openings, with no front panel.
 const front=(x,y)=>{
  ray.ray.origin.set(Math.abs(x)<.00001?.00005:x,y,1);
  return ray.intersectObject(localShell,false)[0]?.point.z??.095;
 };
 const collar=cord(top,sageRib,[[-.131,1.328],[-.079,1.295],[0,1.273],[.079,1.295],[.131,1.328]]
  .map(([x,y])=>[x,y,front(x,y)+.0018]),.007,21);
 collar.name='London sewn front neckline';
 const pocket=new T.Group();pocket.name='London sage kangaroo pocket';top.add(pocket);
 for(const d of [-1,1]){
  const slit=cord(pocket,sageRib,[[d*.073,.913],[d*.087,.890],[d*.102,.867]]
   .map(([x,y])=>[x,y,front(x,y)+.0007]),.00155,10);
  slit.name='London kangaroo pocket opening';
 }

 const glyphs=[[[1,1],[0,1],[0,.52],[1,.52],[1,0],[0,0]],[[0,0],[.45,1],[.55,1],[1,0]],[[.20,0],[.20,1]],[[0,0],[0,1],[1,0],[1,1]],[[0,1],[1,1]]];
 const point=(i,[x,y])=>{
  const xx=(i-2)*.037+(x-.5)*.026,yy=1.103+y*.036;
  return [xx,yy,front(xx,yy)+.004];
 };
 const decorative=(i,pts)=>{const t=cord(top,stitch,pts.map(q=>point(i,q)),.0024,Math.max(4,pts.length*3));t.userData.softInk=true;t.userData.softDepthBias=.042;t.name='London small SAINT embroidery';};
 glyphs.forEach((coords,i)=>{for(let j=1;j<coords.length;j++)decorative(i,[coords[j-1],coords[j]]);});
 decorative(1,[[.19,.39],[.81,.39]]);decorative(4,[[.50,1],[.50,0]]);
 function phones(g,isHead){
  const y=isHead?.015:1.291,x=isHead?.305:.165,z=isHead?.009:.108;
  const pts=Array.from({length:21},(_,i)=>{
   const a=i*Math.PI/20;
   return isHead?[x*Math.cos(a),y+.354*Math.sin(a),z+.029*Math.sin(a)]:[x*Math.cos(a),y+.106*Math.sin(a),z-.159*Math.sin(a)];
  });
  cord(g,ink,pts,isHead?.024:.018,25);
  cord(g,orange,pts.map(([x,y,z])=>[x,y+.016,z+.008]),isHead?.012:.009,24);
  for(const d of [-1,1]){
   const cup=new T.Group();g.add(cup);cup.position.set(d*x,y,z);
   cup.rotation.set(isHead?-.10:.38,0,isHead?d*.15:d*.28);
   const oval=isHead?1:.83;
   ball(cup,pad,[0,0,0],[.034*oval,.106*oval,.075*oval]);
   ball(cup,silver,[d*.031*oval,0,0],[.031*oval,.096*oval,.068*oval]);
   ball(cup,orange,[d*.055*oval,0,0],[.014*oval,.074*oval,.051*oval]);
   round(cup,ink,.028*oval,.071*oval,.025*oval,d*.013*oval,.093*oval,-.002,.012);
  }
  g.traverse(o=>{if(o.isMesh){o.userData.claySurface=true;o.receiveShadow=true;}});
 }
 const over=new T.Group();head.add(over);over.name='London headphones on ears';phones(over,true);
 const neck=new T.Group();torso.add(neck);neck.name='London headphones around neck';phones(neck,false);
 over.visible=neck.visible=false;
 return {top,over,neck,sageRib,show(active,picker){over.visible=active&&picker;neck.visible=active&&!picker;}};
}
