import {CAMPER_EYE} from './camper-finish.js?v=164';
import {faceFront} from './face-sculpt.js?v=271';
// The playable camper eyes are shallow inlays on the sculpted cheek/brow
// surface, not scaled spheres. Inlay geometry is also used in Canvas mode.
const LOOKS={
 bob:   [.106,.013,.050,.043,.032,.006,.034,0x4d3426],
 blond: [.113,.013,.056,.033,.027,.0015,.031,0x56a873],
 waves: [.102,-.002,.060,.0235,.0235,.0032,.0285,0x6eada0],
 coils: [.110,.007,.056,.034,.027,.002,.032,0x52362a],
 pony:  [.110,.014,.058,.039,.032,.0028,.034,0x528ec4],
 youngLondon:[.116,.015,.058,.047,.042,.005,.041,0x623a23],
 braids:[.110,.014,.058,.041,.032,.007,.034,0x503322]
};
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));

// Invert the exact sculpt used by hero.js at the eye height.
export function camperEyeSurface(x,y,profile){
 return faceFront(x,y,profile);
}

export function makeCamperEyes(T,head,materials){
 const root=new T.Group();root.name='Sculpted camper eyes';head.add(root);
 const material=col=>new T.MeshStandardMaterial({color:col,roughness:.74,metalness:0,side:T.FrontSide});
 const optical=color=>new T.MeshPhysicalMaterial({color,...CAMPER_EYE});
 const cream=optical(0xe8d4b9),liner=material(0x392723),dark=optical(0x251c19),iris=optical(0x4d3426);
 const glint=new T.MeshBasicMaterial({color:0xffe5c6});
 const limbal=optical(0x264b76);
 const crease=material(0xb18160);crease.roughness=.89;
 const specs=[
  ['Camper warm sclera',cream,.0042,18,5],
  ['Camper iris',iris,.0059,16,5],
  ['Camper pupil',dark,.0074,12,4],
  ['Camper catchlight',glint,.009,8,3],
  ['Camper upper lid',liner,.0062,18,2],
  ['Camper lower lid',materials.lower,.0052,18,2]
 ];
 const part=(d,[name,mat,raise,n,m],j)=>{
  const geo=new T.BufferGeometry(), p=new T.BufferAttribute(new Float32Array((n+1)*(m+1)*3),3);
  p.setUsage(T.DynamicDrawUsage);geo.setAttribute('position',p);
  const indices=[];
  for(let i=0;i<n;i++)for(let k=0;k<m;k++){const a=i*(m+1)+k,b=a+m+1;indices.push(a,b,a+1,b,b+1,a+1);}
  geo.setIndex(indices);
  const normals=new T.BufferAttribute(new Float32Array(p.count*3),3);normals.setUsage(T.DynamicDrawUsage);geo.setAttribute('normal',normals);
  const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.name=name;mesh.userData.softInk=true;
  mesh.userData.softDepthBias=.010+j*.0027;root.add(mesh);
  return {mesh,raise,n,m,p,normals,d,j};
 };
 const parts=[-1,1].map(d=>specs.map((spec,j)=>part(d,spec,j)));
 let folds=null,zoeParts=null;
 let look=LOOKS.bob,last=[],profile;
 const surface=(x,y)=>camperEyeSurface(x,y,profile);
 function update(blink=0,gx=0,gy=0){
  const b=clamp(blink,0,1), amount=1-b;
  gx=clamp(gx,-.01,.01);gy=clamp(gy,profile==='waves'?-.016:-.007,profile==='waves'?.021:.007);
  if(last.length&&Math.abs(last[0]-b)<.012&&Math.abs(last[1]-gx)<.0004&&Math.abs(last[2]-gy)<.0004)return;
  last=[b,gx,gy];
  const [spread,y0,w,upper,lower,tilt,r]=look;
  for(const eye of parts)for(const {mesh,p,normals,n,m,d,j,raise} of eye){
   const shut=b>.89,suki=profile==='braids',zoe=profile==='pony',cedar=profile==='blond',bailey=profile==='waves';
   const fold=j===6||j===9;
   mesh.visible=fold?(j===6?suki:zoe||cedar||bailey)&&b<.70:j===7||j===8?(zoe||cedar||bailey)&&!shut:j===10?zoe&&b<.70:!shut||j===4;
   if(!mesh.visible)continue;
   const sculpted=!!profile;
   const cx=d*spread,mid=y0-.008*b, ix=zoe?cx:cx-d*.002+gx,iy=mid+.003+(zoe?0:gy);
   const rr=j===1?r:j===2?r*(zoe?.53:cedar?.39:bailey?.51:.83):j===7?r+.0024:j===8?.0023:zoe||bailey?.0056:.0070;
   const px=j===3?ix-(zoe?.008:.007):j===8?ix+.008:ix,py=j===3?iy+(zoe?.011:.010):j===8?iy-.007:iy;
   const disc=j>=1&&j<=3||j===7||j===8;
   const left=disc?Math.max(cx-w,px-rr):cx-w*(fold?.79:1),right=disc?Math.min(cx+w,px+rr):cx+w*(fold?.79:1);
   for(let i=0;i<=n;i++){
    const x=left+(right-left)*i/n,u=clamp((x-cx)/w,-1,1),a=Math.max(0,1-u*u)**(zoe?.69:suki?.76:bailey?.74:cedar?.65:.58);
    const center=mid+d*u*tilt-.006*a*b;
    // Natural blink: the upper lid does most of the closing movement.
    const top=center+upper*a*amount,bottom=center-lower*a*(sculpted?Math.sqrt(amount)*(.99-.19*b):amount);
    let hi=top,lo=bottom;
    if(disc){const h=Math.sqrt(Math.max(0,rr*rr-(x-px)**2))*((j===1||j===2||j===7)?(zoe?1.07:1.15):1);lo=clamp(py-h,bottom,top);hi=clamp(py+h,bottom,top);}
    if(j===4){lo=top-(zoe?.0018:.0020)*a;hi=top+(zoe||bailey?.00195+.0007*b:.0036+.0004*b)*a;}
    if(j===5){lo=bottom-.0030*a;hi=bottom+.0008*a;}
    if(j===10){
     // Five small tapered outer lash clusters, blended into the upper lid.
     const outer=d*u,spike=Math.max(0,Math.sin((outer-.28)*Math.PI*17))**2;
     lo=top+.0008;hi=lo+Math.max(0,outer-.28)*spike*.0075*amount;
    }
    if(fold){
     const soft=Math.sin(Math.PI*i/n)**.78;
     const fold=top+.002+.0095*soft*(1-.57*b);
     lo=fold;hi=fold+.0019*soft;
    }
    for(let k=0;k<=m;k++){
     const y=lo+(hi-lo)*k/m,z=surface(x,y)+raise,idx=i*(m+1)+k;
     p.setXYZ(idx,x,y,z);
     const nx=(surface(x-.001,y)-surface(x+.001,y))/.002;
     const ny=(surface(x,y-.001)-surface(x,y+.001))/.002;
     const len=Math.hypot(nx,ny,1);normals.setXYZ(idx,nx/len,ny/len,1/len);
    }
   }
   p.needsUpdate=true;normals.needsUpdate=true;
  }
 }
 function select(id,lowerHex,skinHex=lowerHex){
  profile=id;
  if(id==='braids'&&!folds){
   folds=[-1,1].map((d,i)=>{
    const fold=part(d,['Suki soft upper-lid crease',crease,.0049,16,2],6);
    parts[i].push(fold);return fold;
   });
  }
  if((id==='pony'||id==='blond'||id==='waves')&&!zoeParts){
   zoeParts=[-1,1].map((d,i)=>{
    const rim=part(d,['Zoe blue limbal ring',limbal,.0052,20,5],7);
    rim.mesh.userData.softDepthBias=.0118;
    const glimmer=part(d,['Zoe pin catchlight',glint,.00905,8,3],8);
    const fold=part(d,['Zoe soft upper-lid crease',crease,.0049,16,2],9);
    const lashes=part(d,['Zoe defined upper eyelashes',liner,.0067,46,2],10);
    parts[i].push(rim,glimmer,fold,lashes);
    return [rim,glimmer,fold];
   });
  }
  crease.color.setHex(skinHex).lerp(new T.Color(0x694330),id==='waves'?.16:.23);
  look=Object.hasOwn(LOOKS,id)?LOOKS[id]:LOOKS.bob;
  iris.color.setHex(look[7]);limbal.color.setHex(id==='blond'?0x2d6a54:id==='waves'?0x355f59:0x264b76);materials.lower.color.setHex(lowerHex);
  cream.color.setHex(id==='waves'?0xf3ebe3:id==='pony'||id==='blond'?0xfff7ef:0xe8d4b9);
  liner.color.setHex(id==='waves'?0x634e45:id==='pony'?0x372a31:0x392723);
  dark.color.setHex(id==='pony'?0x211a24:0x251c19);
  glint.color.setHex(id==='pony'||id==='blond'||id==='waves'?0xfffdfa:0xffe5c6);
  root.userData.camperFace=id;last=[];update();
 }
 return {root,select,update};
}
