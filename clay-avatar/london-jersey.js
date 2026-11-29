// London’s starter jersey is fitted to the actual rig, including its
// printed number, sleeve bands and waist. No image of the reference person
// is bundled into the game.
export function makeLondonJersey(T,{torso,arms,clay,form,adjustForward,detail}){
 const cocoa=clay(0x624033,.9,0),cream=clay(0xf1e6cc,.91,0),ink=clay(0x503429,.90,0);
 const top=new T.Group();top.name='London oversized 91 jersey';torso.add(top);top.visible=false;
 // Open, softly rolled hem. Keep the arc of the oversize shirt above it.
 const profile=[[.723,.260],[.718,.271],[.724,.282],[.748,.294],[.778,.294],[.817,.289],[.843,.289],[.987,.281],[1.109,.282],[1.229,.285],[1.269,.267],[1.298,.241],[1.316,.204],[1.321,.169],[1.323,.133],[1.324,.107],[1.324,.091],[1.324,.083]];
 const pts=[];
 for(let i=0;i<profile.length-1;i++){
  for(let j=0;j<3;j++){const t=j/3;pts.push([T.MathUtils.lerp(profile[i][0],profile[i+1][0],t),T.MathUtils.lerp(profile[i][1],profile[i+1][1],t)]);}
 }
 pts.push(profile.at(-1));
 const fabric=form(top,cream,pts,.74);
 const geo=fabric.geometry,p=geo.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),fall=Math.exp(-(((y-.80)/.13)**2));
  // A little hip ease keeps the cream hem outside the cargo waistband.
  const roll=T.MathUtils.smoothstep(y,.711,.751)*(1-T.MathUtils.smoothstep(y,.863,.974));
  const fold=1+.090*roll+fall*(.021*Math.cos(7*a+5*y)+.015*Math.cos(4*a-7*y));
  p.setXYZ(i,x*fold,y+fall*.015*Math.cos(a*2)+.008*fall*Math.sin(a*3),z*fold);
 }
 p.needsUpdate=true;geo.computeVertexNormals();
 const rows=pts.length,idx=geo.index.array,white=[],dark=[];
 for(let i=0;i<idx.length;i+=3){
  const r=Math.min(idx[i]%rows,idx[i+1]%rows,idx[i+2]%rows);
  (pts[r][0]>=1.189?dark:white).push(idx[i],idx[i+1],idx[i+2]);
 }
 fabric.geometry=geo.clone();fabric.geometry.setIndex(white);fabric.name='Cream jersey body';
 const yoke=new T.Mesh(geo.clone(),cocoa);yoke.geometry.setIndex(dark);yoke.scale.copy(fabric.scale);top.add(yoke);yoke.name='Brown jersey yoke';
 for(const o of [fabric,yoke]){adjustForward(o);o.userData.claySurface=true;}
 const neckTrim=form(top,cream,[[1.322,.113],[1.325,.114],[1.329,.106],[1.330,.095],[1.327,.087]],.76);
 neckTrim.name='Cream ribbed crew collar';neckTrim.position.z=.001;
 const digit9=[[0,.61],[0,.87],[.13,1],[.64,1],[.79,.86],[.79,.13],[.65,0],[.12,0],[.015,.12],[.015,.27],[.24,.27],[.24,.19],[.54,.19],[.56,.48],[.14,.48]];
 const hole9=[[.23,.65],[.23,.81],[.28,.86],[.52,.86],[.57,.80],[.57,.65],[.53,.61],[.28,.61]];
 const digit1=[[0,.80],[.22,.98],[.54,.98],[.54,.205],[.77,.205],[.77,0],[0,0],[0,.205],[.29,.205],[.29,.72],[.14,.64],[0,.64]];
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,0,-1),0,3);
 const fitted=new T.Mesh(fabric.geometry,fabric.material);fitted.scale.copy(fabric.scale);fitted.updateMatrixWorld(true);
 function lettering(points,holes,xShift,scale,raise,paint,name){
  function contour(out,ps){out.moveTo(...ps[0]);for(const v of ps.slice(1))out.lineTo(...v);out.closePath();return out;}
  const shape=contour(new T.Shape(),points);for(const h of holes)shape.holes.push(contour(new T.Path(),h));
  const flat=new T.ShapeGeometry(shape),at=flat.attributes.position,ix=flat.index.array,xyz=[];
  function project(x,y){
   const X=xShift+(x-.39)*.212*scale,Y=.990+(y-.5)*.299*scale;
   ray.ray.origin.set(X,Y,1);const hit=ray.intersectObject(fitted,false)[0];xyz.push(X,Y,(hit?.point.z??.16)+raise);
  }
  function split(a,b,c,depth){
   if(!depth){project(...a);project(...b);project(...c);return;}
   const mid=(x,y)=>[(x[0]+y[0])/2,(x[1]+y[1])/2],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);
   split(a,ab,ca,depth-1);split(ab,b,bc,depth-1);split(ca,bc,c,depth-1);split(ab,bc,ca,depth-1);
  }
  for(let i=0;i<ix.length;i+=3)split(...[ix[i],ix[i+1],ix[i+2]].map(k=>[at.getX(k),at.getY(k)]),2);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.computeVertexNormals();
  const mesh=new T.Mesh(geo,paint);mesh.name=name;top.add(mesh);mesh.userData.claySurface=true;mesh.userData.softInk=true;mesh.userData.softDepthBias=.040+(raise-.003)*3;
 }
 for(const [digit,h,x,n] of [[digit9,[hole9],-.100,'9'],[digit1,[],.102,'1']]){
  lettering(digit,h,x,1.115,.003,ink,'London jersey outline '+n);
  lettering(digit,h,x,1.030,.005,cream,'London jersey cream keyline '+n);
  lettering(digit,h,x,.940,.007,cocoa,'London jersey digit '+n);
 }
 const sleeves=arms.map(arm=>{
  const g=new T.Group();g.name='London striped elbow-length jersey sleeve';g.visible=false;arm.add(g);
  form(g,cocoa,[[-.204,0],[-.207,.082],[-.197,.108],[-.171,.114],[-.120,.117],[-.069,.116],[.005,.090],[.045,.061],[.065,0]],.94);
  form(g,cream,[[-.196,.110],[-.190,.112],[-.183,.115]],.947);
  form(g,cream,[[-.172,.116],[-.166,.117],[-.159,.118]],.946);
  g.traverse(o=>{if(o.isMesh)o.userData.claySurface=true;});return g;
 });
 return {top,sleeves,setVisible(x){top.visible=x;for(const s of sleeves)s.visible=x;}};
}
