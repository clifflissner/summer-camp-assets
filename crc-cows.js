// Original pasture art: a dairy-cow silhouette with a mottled, matte coat.
export function mountPastureCows(T,stage,heightAt,x,z){
 const joint=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;};
 const fur=new T.MeshStandardMaterial({vertexColors:true,roughness:.94});
 const colors=new Map(),plain=c=>{if(!colors.has(c))colors.set(c,new T.MeshStandardMaterial({color:c,roughness:.82}));return colors.get(c);};
 const ball=new T.SphereGeometry(1,16,12),ivory=new T.Color('#f4ecdd'),black=new T.Color('#2a2424');
 function ell(p,x,y,z,a,b,c,mat,tilt=0,seed=0){
  let geo=ball;
  if(mat===fur){
   geo=new T.SphereGeometry(1,24,16);const p=geo.getAttribute('position'),rgb=[];
   for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getY(i),w=p.getZ(i);
    const X=x+a*u,Y=y+b*v,Z=z+c*w;
    const m=Math.sin(X*3.7+Z*3+seed)*.58+Math.cos(Y*5.2-X*1.7+seed*.31)*.43+Math.sin(Z*7.3+X*6.1)*.17;
    const noise=.94+.065*Math.sin(u*239+v*347+w*97)*Math.cos(w*311-u*181);
    const color=ivory.clone().lerp(black,Math.max(0,Math.min(1,(m-.06)*6))).multiplyScalar(noise);rgb.push(color.r,color.g,color.b);
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  }
  const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.z=tilt;o.userData.softVertexPaint=mat===fur;o.userData.softSurfaceSeam=.58;o.castShadow=o.receiveShadow=true;p.add(o);return o;
 }
 const dark=plain('#3a302c'),pink=plain('#b88277'),nostril=plain('#4a3231'),eye=plain('#251b18'),light=plain('#e6ddc8'),white=plain('#fff2de');
 const herd=[];
 for(let i=0;i<3;i++){
  const a=x+i*3,b=z+(i%2)*2.3,root=joint(stage,a,heightAt(a,b),b);
  root.name='Holstein dairy cow '+(i+1);root.rotation.y=[.33,-.65,.17][i];root.scale.setScalar([.98,.86,.92][i]);
  const torso=joint(root,0,1.12,0),sid=i*1.61;
  const main=ell(torso,0,0,0,.99,.45,.37,fur,0,sid);
  ell(torso,-.58,-.015,0,.40,.39,.325,fur,-.18,sid);
  ell(torso,.58,.001,0,.40,.41,.33,fur,.21,sid);
  ell(root,-.44,.72,0,.235,.15,.21,pink);
  const legs=[];
  for(const side of [-1,1])for(const fore of [-1,1]){
   const leg=joint(root,fore*.61,.94,side*.245);legs.push(leg);
   ell(leg,fore<0?-.024:0,-.13,0,fore<0?.17:.115,.29,.105,fur,fore<0?-.22:.02,sid);
   ell(leg,fore<0?-.063:.019,-.38,0,.085,.22,.071,fur,fore<0?.35:-.04,sid);
   ell(leg,fore<0?-.035:.022,-.65,0,.063,.24,.063,light,fore<0?-.18:0);
   for(const toe of [-1,1])ell(leg,.024,-.875,toe*.033,.087,.066,.034,dark,.04);
  }
  const neck=joint(root,.68,1.16,0);
  ell(neck,.11,.03,0,.45,.257,.238,fur,.49,sid);
  const face=joint(neck,.42,.23,0);
  ell(face,.115,.006,0,.273,.235,.177,fur,-.22,sid);
  ell(face,.326,-.121,0,.161,.110,.175,pink,-.14);
  const ears=[];
  for(const sign of [-1,1]){
   ell(face,.21,.039,sign*.151,.056,.045,.027,eye,.06);
   ell(face,.225,.050,sign*.173,.013,.012,.006,white);
   ell(face,.452,-.101,sign*.088,.018,.025,.031,nostril,-.45);
   const ear=joint(face,.026,.079,sign*.142);ears.push(ear);
   ell(ear,-.03,.018,sign*.109,.099,.047,.14,fur,-.2,sid);
   ell(ear,.022,.018,sign*.123,.033,.031,.095,pink,.03);
  }
  const tail=joint(root,-.875,1.26,0);
  const path=new T.CatmullRomCurve3([[0,0,0],[-.16,-.19,.04],[-.16,-.39,.075],[-.10,-.58,.075],[-.13,-.82,.12]].map(v=>new T.Vector3(...v)));
  const rope=new T.Mesh(new T.TubeGeometry(path,12,.029,6,false),dark);tail.add(rope);
  ell(tail,-.133,-.82,.12,.074,.117,.060,dark,-.32);
  herd.push({root,neck,face,tail,ears,main,legs,i,a,b});
 }
 return {herd,update(t){
  for(const {root,neck,face,tail,ears,main,legs,i,a,b} of herd){
   const age=t+i*4.17,phase=age%30,forward=phase>=9&&phase<13,back=phase>=23&&phase<27,walk=forward||back;
   const ease=q=>(q=Math.min(1,Math.max(0,q)),q*q*(3-2*q)),heading=[.33,-.65,.17][i];
   const travel=(ease((phase-9)/4)-ease((phase-23)/4))*.72;
   const turn=ease((phase-20)/3)+ease((phase-27)/3);
   root.rotation.y=heading+Math.PI*turn;
   const dx=Math.cos(heading)*travel,dz=-Math.sin(heading)*travel;
   root.position.set(a+dx,heightAt(a+dx,b+dz),b+dz);
   const graze=.5+.5*Math.sin(age*.46);
   neck.rotation.z=walk?-.065:-1.12*Math.max(0,graze-.19)**1.6;
   face.rotation.z=-.08+.026*Math.sin(age*2.65)+(walk?-.05:.08)*graze;
   tail.rotation.x=.40*Math.sin(age*1.87)+.30*Math.sin(age*4.12)**7;
   tail.rotation.z=.06*Math.sin(age*1.19);
   main.scale.y=.45+.011*Math.sin(age*1.7);
   for(let j=0;j<2;j++)ears[j].rotation.x=(j?1:-1)*(.12+.31*Math.sin(age*(j?2.6:1.9))**9);
   const step=phase-(forward?9:23);
   for(let j=0;j<4;j++)legs[j].rotation.z=walk?.23*Math.sin(step*Math.PI*2/1.69+(j===0||j===3?0:Math.PI))*Math.sin(step*Math.PI/4):0;
  }
 }};
}
