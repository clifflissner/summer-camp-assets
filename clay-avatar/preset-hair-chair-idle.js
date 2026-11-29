import {makeCedarHair} from './cedar-look.js?v=164';
import {CAMPER_HAIR} from './camper-finish.js?v=164';
import {faceDepth,faceFront,faceHalfWidth,faceHeight} from './face-sculpt.js?v=271';
// Sculpted silhouette study. Style pieces live beneath the existing animated head;
// add-ons do not move facial rig, body collision or feet.
export function makePresetHair(T,head,{ball,cord,clay,cap,crop,tail,hair,capMat,hairHi,hairLow}){
 const readingLocks=[],cuts={},ponies={},baseCap=cap.geometry,authoredColor=new WeakMap();let ponySwing,flutedCap,portraitTailFinish;const group=(name)=>{const g=new T.Group();g.name=name;head.add(g);return g;};
 const trim=group('Camper pink hair clip'), band=group('Camper bandana'), frames=group('Camper glasses'),hoops=group('Suki small gold hoops');
 const gold=clay(0xbe9157,.61,.06);
 for(const d of [-1,1]){
  const loop=new T.Mesh(new T.TorusGeometry(.032,.0049,7,16),gold);
  loop.position.set(d*.271,-.103,.073);loop.rotation.y=d*.37;loop.scale.y=1.12;hoops.add(loop);
 }
 const berry=clay(0xa685c5,.55,.12), coral=clay(0xb9583c,.76,.08), cream=clay(0xf2c794,.78,.04), plum=clay(0x65455f,.47,.20);
 // Open frames, not a solid face-covering lens. The arms arc outside the temples.
 for(const d of [-1,1]){
  const rim=new T.Mesh(new T.TorusGeometry(.092,.012,8,24),plum);rim.position.set(d*.126,.013,.293);rim.rotation.y=d*.15;rim.scale.y=.92;frames.add(rim);
  cord(frames,plum,[[d*.214,.030,.284],[d*.282,.041,.242],[d*.313,.043,.127],[d*.306,.017,.013]],.011,14);
 }
 cord(frames,plum,[[-.036,.015,.293],[0,.038,.300],[.036,.015,.293]],.010,10);
 const strip=Array.from({length:23},(_,i)=>{const a=Math.PI*2*i/22;return [.302*Math.sin(a),.163+.050*Math.cos(a),.264*Math.cos(a)+.010];});
 cord(band,coral,strip,.032,34);
 for(const d of [-1,1])for(let i=0;i<2;i++){
  const a=d*(.36+i*.63);ball(band,cream,[.305*Math.sin(a),.166+.049*Math.cos(a),.286*Math.cos(a)+.017],[.014,.010,.012],.3);
 }
 ball(band,coral,[.15,.123,-.238],[.078,.035,.050],.46);
 cord(trim,berry,[[-.247,.188,.159],[-.228,.193,.190],[-.193,.200,.214]],.013,10);
 function makeCut(c,portrait=false){
  const g=group('Camper haircut: '+c);
  const b=(i,p,s,r=0)=>ball(g,i%3===1?hairHi:i%3===2?hairLow:hair,p,s,r,true);
  if(c==='cedarToss'){
   makeCedarHair(T,g);
   g.traverse(o=>{if(o.isMesh)o.material.userData.hairDonor='blond';});
  }else if(c==='taper'){
   // Low connected cap. At the temple hairline, gradually thin the
   // shell and taper it toward the ears instead of overhanging the sides.
   const N=25,M=64,verts=[],idx=[],rgb=[];
   for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
    const a=i/M*Math.PI*2,cs=Math.cos(a),front=Math.max(0,cs),back=Math.max(0,-cs),side=Math.abs(Math.sin(a))**6;
    const t=j/N,p=.001+t*(1.54-.42*front+.34*back-.14*side+.045*Math.sin(2*a+.3));
    const cy=.309*Math.cos(p),s=Math.sin(p),roll=Math.cos(a*19-p*6+.85*Math.sin(a));
    // Sculpt one connected side-swept forelock into the cap, rather than
    // sitting separate round locks on top of the tapered silhouette.
    const forelock=Math.exp(-(((t-.53)/.24)**2))*front**3;
    const swoop=.57+.43*Math.cos(13*a+7*t+.65*Math.sin(2*a));
    const h=.005+.016*(1-t)**1.9+.003*Math.max(0,roll)*s*(1-t*.65)+forelock*(.015+.013*swoop);
    const x=(faceHalfWidth(cy,'blond')+h)*s*Math.sin(a);
    verts.push(x,cy+(h+.006)*Math.cos(p)+.008,(.236+h)*s*cs+.009);
    const shade=.84+.135*(1-t)+.02*roll;
    rgb.push(shade,shade,shade);
    if(i&&j){const k=j*(M+1)+i;idx.push(k-M-2,k-1,k-M-1,k-M-1,k-1,k);}
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(idx);geo.computeVertexNormals();
   const normal=geo.attributes.normal,n1=new T.Vector3(),n2=new T.Vector3();
   for(let j=0;j<=N;j++){const i=j*(M+1);n1.fromBufferAttribute(normal,i).add(n2.fromBufferAttribute(normal,i+M)).normalize();for(const k of [i,i+M])normal.setXYZ(k,n1.x,n1.y,n1.z);}
   const shell=hair.clone();shell.vertexColors=true;shell.userData.followCamperPigment=true;
   const cropped=new T.Mesh(geo,shell);cropped.name='Cedar blended low taper shell';g.add(cropped);
  }else if(c==='pixie'){
   // A close, cropped back. The hairline comes up above the ears.
   const cropP=[],cropI=[],N=22,M=64;
   for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
    const a=i/M*Math.PI*2,front=Math.max(0,Math.cos(a)),back=Math.max(0,-Math.cos(a));
    const t=j/N,f=.001+t*(1.41-.38*front+.40*back+.043*Math.sin(2*a));
    const rim=Math.sin(f), grain=.004*Math.sin(17*a-3*f)*rim;
    cropP.push((.287+grain)*rim*Math.sin(a),.319*Math.cos(f)+.012,(.246+grain)*rim*Math.cos(a)+.009);
    if(i&&j){const k=j*(M+1)+i;cropI.push(k-M-2,k-1,k-M-1,k-M-1,k-1,k);}
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(cropP,3));geo.setIndex(cropI);geo.computeVertexNormals();
   const no=geo.attributes.normal,nn=new T.Vector3(),nn2=new T.Vector3();
   for(let j=0;j<=N;j++){const i=j*(M+1);nn.fromBufferAttribute(no,i).add(nn2.fromBufferAttribute(no,i+M)).normalize();for(const k of [i,i+M])no.setXYZ(k,nn.x,nn.y,nn.z);}
   const crop=new T.Mesh(geo,hairLow);crop.name='Pixie fitted short nape and temples';g.add(crop);
   // Shallow overlapping ribbons fall across the brow from an off-center part.
   // They read as cut clay locks, not freestanding spikes.
   b(0,[.006,.277,-.044],[.208,.076,.135],-.06);
   b(0,[-.014,.279,.064],[.215,.079,.153],-.10);
   const locks=[
    {p:[[.190,.249,.104],[.124,.309,.141],[.037,.281,.183],[-.102,.202,.221],[-.191,.123,.185]],w:[.023,.064,.074,.066,.005],d:[.015,.026,.030,.024,.005]},
    {p:[[.160,.271,.051],[.090,.325,.085],[-.002,.321,.138],[-.153,.254,.176],[-.217,.175,.149]],w:[.023,.069,.078,.062,.006],d:[.012,.026,.029,.024,.004]},
    {p:[[.161,.221,.089],[.180,.235,.139],[.195,.183,.175],[.213,.116,.156]],w:[.025,.055,.059,.006],d:[.015,.023,.021,.004]},
    {p:[[.101,.327,-.047],[.040,.351,-.016],[-.070,.342,.022],[-.173,.284,.077],[-.232,.211,.089]],w:[.026,.066,.072,.057,.005],d:[.017,.022,.024,.019,.004]}
   ];
   locks.forEach(({p,w,d},l)=>{
    const path=new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a))),v=[],idx=[],n=26,m=24;
    const sample=(a,t)=>{const x=t*(a.length-1),i=Math.min(a.length-2,Math.floor(x));return T.MathUtils.lerp(a[i],a[i+1],x-i);};
    for(let i=0;i<=n;i++){
     const t=i/n,pt=path.getPoint(t),tan=path.getTangent(t);
     const side=new T.Vector3(tan.y,-tan.x,0).normalize(),norm=new T.Vector3().crossVectors(tan,side).normalize();
     for(let j=0;j<=m;j++){
      const a=j/m*Math.PI*2,q=pt.clone().addScaledVector(side,Math.cos(a)*sample(w,t)).addScaledVector(norm,Math.sin(a)*sample(d,t)*(1+.08*Math.cos(5*a+3*t)));
      if(l<3&&t>.44)q.z=Math.max(q.z,faceFront(q.x,q.y,'bob')+.003);
      v.push(q.x,q.y,q.z);
      if(i<n&&j<m){const k=i*(m+1)+j,h=k+m+1;idx.push(k,k+1,h,h,k+1,h+1);}
     }
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals();
    const no=geo.attributes.normal,a=new T.Vector3(),b=new T.Vector3();
    for(let i=0;i<=n;i++){const k=i*(m+1),h=k+m;a.fromBufferAttribute(no,k).add(b.fromBufferAttribute(no,h)).normalize();for(const j of [k,h])no.setXYZ(j,a.x,a.y,a.z);}
    const lock=new T.Mesh(geo,l===1?hairHi:hair);lock.name='Pixie side-swept fringe '+(l+1);g.add(lock);
   });
  }else if(c==='sweep'){
   // Short textured crop: a low rounded crown and five soft swept-over locks.
   for(let i=0;i<5;i++){
    const x=-.176+i*.080;
    b(i,[x*.85,.265-.018*Math.abs(i-2),.112],[.083,.103,.087],-.49);
    b(i,[x,.303-.013*Math.abs(i-2),.016],[.085,.079,.125],-.43);
    b(i,[x*.80,.242,-.109],[.086,.082,.100],-.35);
   }
   for(const d of [-1,1])for(let i=0;i<3;i++){
    b(i,[d*(.274-.013*i),.062+i*.066,.092-i*.055],[.036,.056,.079],d*.28);
   }
  }else if(c==='coils'){
   // The high fade hugs the scalp, while the compact crown above it
   // is a connected volume with small, rooted coil tips and no ball clumps.
   const rows=36,cols=72,positions=[],colors=[],triangles=[],tau=2*Math.PI;
   const ease=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x);};
   const fadeEdge=a=>{const c=Math.cos(a),back=Math.max(0,-c);
    return 1.49-.40*Math.max(0,c)**2+.37*back**1.66-.045*Math.abs(Math.sin(a))**10;};
   const crownEdge=a=>.97-.08*Math.max(0,Math.cos(a))+.105*Math.max(0,-Math.cos(a));
   function sample(a,phi){
    const sp=Math.sin(phi),cp=Math.cos(phi),ux=sp*Math.sin(a),uz=sp*Math.cos(a);
    const y=faceHeight(.309*cp,'coils'),x=faceHalfWidth(y,'coils')*ux,z=faceDepth(x,y,ux,uz,'coils');
    const grain=(Math.sin(139*ux+108*uz+57*cp)+Math.sin(-118*ux+133*uz-46*cp)+Math.sin(45*ux+170*uz+119*cp))/3;
    const edge=crownEdge(a)+.020*Math.cos(9*a+.8)+.015*Math.cos(17*a-.5);
    const dense=1-ease((phi-edge+.22)/.335),fade=1-ease((phi-fadeEdge(a)+.31)/.31);
    const loft=(.047+.034*Math.max(0,cp)+.013*Math.max(0,uz)) * dense;
    const h=.0048+fade*(.006+grain*.0029)+loft+dense*.009*grain;
    return {p:new T.Vector3(x+ux*h,y+cp*h,z+uz*h),n:new T.Vector3(ux,cp,uz),grain,dense,fade};
   }
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const a=i/cols*tau,t=j/rows,phi=.0006+(fadeEdge(a)-.0006)*t;
    const {p,grain,dense,fade}=sample(a,phi);
    positions.push(p.x,p.y,p.z);
    const value=.95+.23*(1-fade)**1.45+.12*grain-.11*dense;
    const opacity=ease(fade*1.13)*(1+.13*grain*(1-fade));colors.push(value,value*.98,value*.96,Math.min(1,opacity));
    if(j&&i){const k=j*(cols+1)+i;triangles.push(k-cols-2,k-1,k-cols-1,k-cols-1,k-1,k);}
   }
   const make=(positions,colors,triangles,name,fade=false)=>{
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,fade?4:3));
    geo.setIndex(triangles);geo.computeVertexNormals();
    const finish=hair.clone();finish.vertexColors=true;finish.userData.followCamperPigment=true;
    if(fade){finish.transparent=true;finish.alphaTest=.035;}
    const mesh=new T.Mesh(geo,finish);mesh.name=name;mesh.userData.softPaintMultiply=true;mesh.userData.softVertexPaint=true;
    if(fade){mesh.userData.softGroundEdge=true;mesh.userData.softInk=true;mesh.userData.softDepthBias=.004;}g.add(mesh);return geo;
   };
   const geo=make(positions,colors,triangles,'Lennox continuous crown and high fade',true);
   const normal=geo.attributes.normal,n=new T.Vector3(),e=new T.Vector3();
   for(let j=0;j<=rows;j++){
    const l=j*(cols+1),r=l+cols;n.fromBufferAttribute(normal,l).add(e.fromBufferAttribute(normal,r)).normalize();
    for(const k of [l,r])normal.setXYZ(k,n.x,n.y,n.z);
   }
   const curlP=[],curlC=[],curlI=[],N=12,M=5;
   for(const [row,count] of [[0,6],[1,10],[2,15],[3,21],[4,25]]){
    for(let i=0;i<count;i++){
     const seed=1+(row*37+i)*2.39996323,a=(i+.34*row+.17*Math.sin(seed*3.23))/count*tau;
     const phi=[.143,.315,.498,.68,.823][row]+.032*Math.sin(seed*3.5)+(row===4?.09*Math.max(0,-Math.cos(a)):0);
     const {p,n}=sample(a,phi),u=new T.Vector3(Math.cos(a),0,-Math.sin(a)),w=new T.Vector3().crossVectors(n,u).normalize();
     const spin=seed%tau,turn=i%3===0?-1:1,reach=.015+.007*(.5+.5*Math.sin(seed*1.73));
     const height=.012+.011*(.5+.5*Math.sin(seed*4.32));
     const wrap=t=>{const k=spin+turn*t*tau*(.94+.19*Math.sin(seed));
      const r=reach*(1-.40*t),lift=-.011+height*Math.sin(Math.PI*t)**.83+.019*t;
      return p.clone().addScaledVector(u,r*Math.cos(k)).addScaledVector(w,r*Math.sin(k)).addScaledVector(n,lift);};
     const first=curlP.length/3;
     for(let j=0;j<=N;j++){
      const t=j/N,pt=wrap(t),tangent=wrap(Math.min(1,t+.007)).sub(wrap(Math.max(0,t-.007))).normalize();
      const across=new T.Vector3().crossVectors(tangent,n).normalize(),depth=new T.Vector3().crossVectors(tangent,across).normalize();
      const r=(.004+.0035*(.5+.5*Math.cos(seed*2.15)))*Math.sin(Math.PI*(.13+.87*t))**.46+.00055;
      const value=.86+.30*(.5+.5*Math.sin(seed*3.24+t*3))+.095*t;
      for(let k=0;k<M;k++){
       const angle=k/M*tau,v=pt.clone().addScaledVector(across,r*Math.cos(angle)).addScaledVector(depth,r*Math.sin(angle));
       curlP.push(v.x,v.y,v.z);curlC.push(value,value*.99,value*.97);
       if(j<N){const f=first+j*M+k,q=first+j*M+(k+1)%M;curlI.push(f,q,f+M,q,q+M,f+M);}
      }
     }
    }
   }
   make(curlP,curlC,curlI,'Lennox staggered miniature curl tips');
  }else if(c==='curls'){
   for(const [row,n] of [[0,4],[1,9],[2,13],[3,14]]){
    const angle=[.15,.45,.75,1.04][row];
    for(let i=0;i<n;i++){
     const a=(i+.39*row)/n*Math.PI*2,r=.075*(1+.13*Math.cos(i*2.63+row));
     b(i+row,[.284*Math.sin(angle)*Math.sin(a),.326*Math.cos(angle)+.021,.25*Math.sin(angle)*Math.cos(a)+.011],[r,r*.8,r],a*.20);
    }
   }
  }else if(c==='ponytail'){
   function blendSeam(geometry,n,m){
    const normal=geometry.attributes.normal,a=new T.Vector3(),b=new T.Vector3();
    for(let i=0;i<=n;i++){
     const l=i*(m+1),r=l+m;a.fromBufferAttribute(normal,l).add(b.fromBufferAttribute(normal,r)).normalize();
     for(const j of [l,r])normal.setXYZ(j,a.x,a.y,a.z);
    }
   }
   if(portrait){
    // Three overlapping silky locks, sculpted as curved tapered sheets rather
    // than plain oval chunks. The deep left hand swoop breaks the flat brow bar.
    function swept(name,controls,widths,depths,mat,clearCheek=false,flutes=false){
     const path=new T.CatmullRomCurve3(controls.map(p=>new T.Vector3(...p))),N=30,M=24,verts=[],indices=[];
     const value=(values,t)=>{const u=t*(values.length-1),k=Math.min(values.length-2,Math.floor(u));return values[k]+(values[k+1]-values[k])*(u-k);};
     for(let i=0;i<=N;i++){
      const t=i/N,P=path.getPoint(t),tangent=path.getTangent(t),n=new T.Vector3(tangent.y,-tangent.x,0).normalize(),z=new T.Vector3().crossVectors(tangent,n).normalize();
      const wm=value(widths,t),dm=value(depths,t);
      for(let j=0;j<=M;j++){
       const a=j/M*Math.PI*2;
       const r=flutes?1+.13*Math.cos(7*a+.65*Math.sin(t*2.8))*Math.sin(Math.PI*t)**.62:1;
       const p=P.clone().addScaledVector(n,Math.cos(a)*wm).addScaledVector(z,Math.sin(a)*dm*r);
       if(clearCheek){
        // Carry the whole ribbon outside the face so the tip cannot disappear
        // into the skin and re-emerge as a detached speck.
        const clear=faceFront(p.x,p.y,true)+.009;
        const f=Math.max(0,Math.min(1,(t-.14)/.24));
        p.z+=Math.max(0,clear-p.z)*f*f*(3-2*f);
       }
       verts.push(...p.toArray());
       if(i<N&&j<M){const a=i*(M+1)+j,b=a+M+1;indices.push(a,a+1,b,b,a+1,b+1);}
      }
     }
     const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
     blendSeam(geo,N,M);
     const mesh=new T.Mesh(geo,mat);mesh.name=name;g.add(mesh);
    }
    // Two broad ribbons overlap at a slight off-center part. Shallow
    // depth keeps the ends against the forehead rather than perched above it.
    swept('Zoe wide left leaf sweep',[[.010,.328,.133],[-.049,.279,.203],[-.122,.219,.225],[-.194,.165,.207],[-.240,.125,.166],[-.262,.085,.136]],
     [.047,.094,.108,.075,.042,.004],[.015,.024,.026,.023,.019,.004],hair,true,true);
    swept('Zoe wide right leaf sweep',[[.021,.325,.124],[.081,.274,.203],[.148,.211,.214],[.204,.162,.202],[.243,.107,.167],[.249,.072,.139]],
     [.041,.083,.085,.064,.035,.004],[.015,.023,.025,.022,.019,.004],hairHi,true,true);
    for(const d of [-1,1]){
     swept('Zoe pointed temple lock',[[d*.212,.181,.176],[d*.235,.103,.169],[d*.254,.012,.149],[d*.252,-.111,.173],[d*.192,-.229,.152]],[.055,.051,.043,.030,.003],[.038,.033,.028,.021,.003],d<0?hair:hairLow,true);
    }
   }else{
   // Standard salon ponytail for other campers.
   const smooth=(m,p,s,r)=>ball(g,m,p,s,r);
   smooth(hair,[-.101,.235,.145],[.119,.154,.075],-.75);
   smooth(hairHi,[.005,.252,.173],[.098,.130,.067],-.72);
   smooth(hair,[.139,.208,.150],[.085,.116,.062],.58);
   for(const d of [-1,1]){
    smooth(hair,[d*.235,.096,.130],[.052,.129,.063],d*.13);
    smooth(hairLow,[d*.249,-.048,.136],[.027,.099,.028],-d*.16);
   }
   }
   const pony=new T.Group(),root=portrait?[-.101,.279,-.224]:[-.112,.305,-.204];
   pony.name='Sculpted ponytail follow-through';pony.position.set(...root);g.add(pony);ponies[portrait?'zoePortrait':c]=pony;
   if(!portrait)ball(g,cream,root,[.082,.045,.081],.35);
   const spline=portrait?[[.004,.026,-.021],[-.065,.091,-.088],[-.134,.041,-.150],[-.170,-.148,-.187],[-.180,-.337,-.179],[-.210,-.508,-.118],[-.169,-.645,-.063]]:[[0,.044,-.039],[-.043,.075,-.106],[-.119,-.064,-.177],[-.173,-.237,-.175],[-.190,-.460,-.141],[-.168,-.637,-.111],[-.121,-.741,-.060]];
   const path=new T.CatmullRomCurve3(spline.map(p=>new T.Vector3(...p)));
   const n=portrait?44:32,m=portrait?42:12,radius=portrait?[.106,.137,.147,.143,.123,.080,.001]:[.062,.095,.105,.107,.089,.063,.004],frames=path.computeFrenetFrames(n,false);
   const points=[],index=[],uv=[];
   const at=(i,k,raise=0)=>{
    const t=i/n,a=k/m*Math.PI*2,b=Math.min(radius.length-2,Math.floor(t*(radius.length-1))),f=t*(radius.length-1)-b;
    const capF=portrait&&b===radius.length-2?1-Math.sqrt(Math.max(0,1-f*f)):f;
    const r=(radius[b]*(1-capF)+radius[b+1]*capF+raise)*(1+(portrait?.102:.055)*Math.cos(a*(portrait?7:3)+(portrait?.90:.5)*t)+(portrait?.031*Math.sin(a*3-5.2*t):0));
    return path.getPointAt(t).addScaledVector(frames.normals[i],Math.cos(a)*r).addScaledVector(frames.binormals[i],Math.sin(a)*r*.89);
   };
   // Extend the moving tube into the scalp itself. Its hidden closed root
   // covers the old open first ring even when the ponytail springs on a turn.
   const join=portrait?12:0,first=path.getPointAt(0),inside=new T.Vector3(.046,-.046,.115);
   const ring=(i,j,raise=0)=>{
    if(i>=0)return at(i,j,raise);
    const t=1+i/join,center=inside.clone().lerp(first,t);
    const neck=t<.25?.008+.215*t:t<.60?.062+.019*(t-.25):.069+.093*(t-.60);
    const shape=at(0,j).sub(first).normalize();
    return center.addScaledVector(shape,neck+raise);
   };
   for(let i=-join;i<=n;i++)for(let j=0;j<=m;j++){
    const p=ring(i,j);points.push(...p.toArray());uv.push((i+join)/(n+join),j/m);
    if(i<n&&j<m){const a=(i+join)*(m+1)+j,b=a+m+1;index.push(a,a+1,b,b,a+1,b+1);}
   }
   const locks=new T.BufferGeometry();locks.setAttribute('uv',new T.Float32BufferAttribute(uv,2));locks.setAttribute('position',new T.Float32BufferAttribute(points,3));locks.setIndex(index);locks.computeVertexNormals();blendSeam(locks,n+join,m);
   let ponyFinish=hair;
   if(portrait){
    const rgb=[];
    for(let i=-join;i<=n;i++)for(let j=0;j<=m;j++){
     const t=Math.max(0,i/n),a=j/m*Math.PI*2,warm=.81+.15*(.5+.5*Math.cos(a*7+.90*t))+.06*Math.cos(a-1.25)*Math.sin(t*Math.PI);
     rgb.push(warm,warm,warm);
    }
    locks.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    ponyFinish=hair.clone();ponyFinish.vertexColors=true;portraitTailFinish=ponyFinish;
   }
   const body=new T.Mesh(locks,ponyFinish);body.name='Continuous swept ponytail';body.userData.clayTint=portrait;pony.add(body);
   if(portrait){
    const ringPoints=Array.from({length:m+1},(_,j)=>ring(-3,j,.002).toArray());
    const tie=cord(pony,clay(0x966d7b,.83,0),ringPoints,.0072,40);
    tie.name='Zoe thin muted rose elastic';tie.userData.clayTint=true;
   }
   for(const ring of portrait?[]:[1.25,4.65,7.4,10]){
    const points=Array.from({length:16},(_,i)=>at(2+i*2,ring+Math.sin(i*.18)*1.3,-.0004).toArray());
    cord(pony,ring>7?hairLow:hairHi,points,.0062,25);
   }
  }else if(c==='frenchCurls'){
   // Fit the hair to London's head with actual side and nape panels rather
   // than relying on scaled-down crown pieces to cover her scalp.
   const scalp=(a,p)=>{
    const sin=Math.sin(p),y=.309*Math.cos(p),x=Math.sin(a);
    return [(faceHalfWidth(y,'braids')+.015)*sin*x,y+.017,
      (.243+.006*Math.max(0,-Math.cos(a)))*sin*Math.cos(a)+.010];
   };
   const ends=[];
   for(const d of [-1,1]){
    const verts=[],colors=[],indices=[],N=52,M=25;
    for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
     const f=i/N,t=j/M,a0=f*Math.PI;
     const front=Math.max(0,Math.cos(a0)),back=Math.max(0,-Math.cos(a0)),side=Math.abs(Math.sin(a0))**6;
     const end=1.78-.62*front+.47*back-.32*side;
     const p=t*end+.002;
     // Open a nearly hairline-width center part, only across the upper crown.
     const a=d*(.003+a0+.004*Math.max(0,1-p/.91)*(1-2*f));
     const q=scalp(a,p);
     q[0]+=d*.0027*(1-t*.32)*(1-f)*Math.min(1,t*22);
     const grain=Math.cos(25*a0-9*p+1.4*Math.sin(p*2));
     q[2]+=.0031*grain*Math.cos(a)*Math.sin(p);
     q[1]+=.0024*grain*Math.max(0,Math.cos(p));
     verts.push(...q);
     const shade=.91+.061*grain+.019*Math.sin(a0*7+p*10);
     colors.push(shade,shade*.99,shade*.97);
     if(i&&j){
      const k=j*(N+1)+i,l=k-N-2,r=k-N-1;
      if(d>0)indices.push(l,k-1,r,r,k-1,k);else indices.push(l,r,k-1,r,k,k-1);
     }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals();
    const surface=hair.clone();surface.vertexColors=true;surface.userData.followCamperPigment=true;
    const shell=new T.Mesh(geo,surface);shell.name='Full swept scalp panel '+d;g.add(shell);
    const nape=[d*.137,-.135,-.190];
    const braid=new T.CatmullRomCurve3([
      [d*.076,.310,.143],[d*.108,.315,.068],[d*.139,.300,-.028],
      [d*.165,.258,-.111],[d*.173,.179,-.190],[d*.163,.064,-.235],nape
    ].map(p=>new T.Vector3(...p)));
    const tailGroup=new T.Group();tailGroup.name='London independent braid end '+d;
    tailGroup.position.set(...nape);g.add(tailGroup);ends.push(tailGroup);
    const tailPath=new T.CatmullRomCurve3([
      [0,0,0],[d*.060,-.081,-.048],[d*.109,-.178,-.077],[d*.134,-.273,-.091]
    ].map(p=>new T.Vector3(...p)));
    function strands(parent,path,segments,turns,free){
     const frames=path.computeFrenetFrames(segments,false);
     for(let k=0;k<3;k++){
      const pts=Array.from({length:segments+1},(_,i)=>{
       const t=i/segments,f=t*turns*Math.PI*2+Math.PI*2*k/3,amp=free?.025*(1-.59*t):.014+.014*Math.sin(Math.PI*t*.88);
       return path.getPointAt(t).addScaledVector(frames.normals[i],amp*Math.cos(f)).addScaledVector(frames.binormals[i],amp*.77*Math.sin(f)).toArray();
      });
      cord(parent,k===1?hairHi:k===2?hairLow:hair,pts,free?.020:.024,segments).name=free?'Free woven French braid':'Scalp-woven French braid';
     }
    }
    strands(g,braid,52,3.7,false);strands(tailGroup,tailPath,32,2,true);
    const tip=tailPath.getPointAt(.97);
    ball(tailGroup,clay(0xa67a97,.81,0),tip.toArray(),[.030,.017,.031],d*.27);
    for(let k=0;k<3;k++){
     const pts=Array.from({length:26},(_,i)=>{
      const t=i/25,a=t*Math.PI*3.8+k*2.09,r=.029*(1-t*.73);
      return [tip.x+d*.018*t+r*Math.cos(a),tip.y-.119*t+.004*k,tip.z+r*Math.sin(a)];
     });
     cord(tailGroup,k===1?hairHi:hair,pts,.014-k*.0016,28).name='Loose curl at braid end';
    }
   }
   ponies[c]=ends;
  }else if(c==='curlPony'){
   // Sculpt several broad, interlocking waves over a fitted scalp. Keep
   // the little lifted ends tucked into the crown rather than at the ears.
   for(const [i,x,y,z,rx,ry,rz,r] of [
    [0,-.142,.226,.159,.115,.091,.110,-.44],[1,-.153,.274,.064,.112,.085,.124,-.34],
    [2,-.155,.258,-.056,.120,.075,.140,-.21],[3,-.126,.177,-.161,.113,.093,.118,-.37],
    [4,.039,.263,.124,.117,.091,.133,.58],[5,.118,.258,.087,.137,.097,.122,.52],
    [6,.155,.225,-.018,.107,.083,.124,.33],[7,.125,.190,-.145,.114,.104,.116,.47],
    [8,.025,.291,-.046,.112,.062,.132,.23],[9,-.008,.124,-.221,.141,.111,.064,.12],
   ])b(i,[x,y,z],[rx,ry,rz],r);
   const braid=new T.Group();braid.name='London low braided ponytail';braid.position.set(.030,-.139,-.241);g.add(braid);ponies[c]=braid;
   const center=t=>[.232*t+.018*Math.sin(t*6),-.430*t,-.160*Math.sin(Math.PI*t*.57)-.021*t];
   for(let k=0;k<3;k++){
    const path=Array.from({length:42},(_,i)=>{
     const t=i/41,a=t*Math.PI*7.2+2*Math.PI*k/3+Math.sin(t*9)*.22,amp=.050*(1-.67*t);
     const [x,y,z]=center(t);
     return [x+amp*Math.cos(a),y+amp*.27*Math.sin(a),z+amp*.79*Math.sin(a)];
    });
    cord(braid,k===1?hairHi:k===2?hairLow:hair,path,.036-k*.002,42).name='Woven ponytail strand';
   }
   const [tx,ty,tz]=center(.91);
   ball(braid,clay(0xb787a9,.83,0),[tx,ty,tz],[.046,.026,.049],.42);
   for(let k=0;k<3;k++){
    const [x,y,z]=center(1);
    const path=Array.from({length:24},(_,i)=>{
     const t=i/23,a=t*Math.PI*3.65+k*1.9,r=.042-.025*t;
     return [x+(k-1)*.014+Math.cos(a)*r,y-.147*t+.006*k,z+Math.sin(a)*r];
    });
    cord(braid,k===1?hairHi:hair,path,.0175-k*.0015,24).name='Loose curled braid end';
   }
  }else if(c==='curlyPuffs'){
   // Full nape and a fitted crown keep the puffs from reading as two pieces
   // stuck onto a bald scalp. Varied shallow curls share one rounded silhouette.
   const base=ball(g,hair,[0,.139,-.083],[.259,.195,.200]);base.name='London continuous curly crown';
   // A thin stylized center part runs away from the face between two
   // contiguous slicked sections, covering the dome even from above.
   for(const d of [-1,1]){
    const cols=24,rows=15,vertices=[],index=[];
    for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
     const t=k/cols,w=j/rows;
     const axial=1.035-w*2.83-.22*t;
     const side=.013+t*(1.46+.18*Math.sin(w*Math.PI));
     const x=(.271+.004*Math.cos(t*63+w*4))*Math.sin(side);
     const sh=Math.cos(side);
     vertices.push(d*x,.321*Math.cos(axial)*sh+.006,(.251+.004*Math.cos(t*59+w*6))*Math.sin(axial)*sh+.008);
     if(j&&k){const a=j*(cols+1)+k,b=a-cols-1,tri=[b-1,b,a-1,b,a,a-1];index.push(...(d===1?tri:tri.reverse()));}
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(index);geo.computeVertexNormals();
    const mat=hair.clone();mat.side=T.DoubleSide;mat.userData.followCamperPigment=true;
    const mesh=new T.Mesh(geo,mat);mesh.name='London fitted scalp panel '+d;g.add(mesh);
   }
   for(const d of [-1,1]){
    ball(g,hair,[d*.181,.146,.052],[.093,.152,.130],-d*.36);
    const puff=new T.Group();g.add(puff);puff.position.set(d*.252,.270,-.079);
    // One soft, lightly irregular mass per puff. The small curl pattern
    // is shallow surface relief, not oversize spheres stuck to the shape.
    const geo=new T.SphereGeometry(1,72,36),ps=geo.attributes.position,rgb=[];
    for(let i=0;i<ps.count;i++){
     const x=ps.getX(i),y=ps.getY(i),z=ps.getZ(i),seed=d*.78;
     const lobe=.034*Math.sin(9*x-5*z+1.8*y+seed)*Math.sin(7*z-3*y)
      +.032*Math.sin(8*y+5*z+seed)*Math.cos(6*x+2*z)
      +.036*Math.sin(7*x+4*y-3*z);
     const coil1=Math.sin(40*x+31*z+2.4*Math.sin(10*y-7*z+seed)+3*y);
     const coil2=Math.sin(-34*x+39*y+2.1*Math.sin(11*z+6*x-seed)+6*z);
     const coil3=Math.cos(43*z+19*y+2.4*Math.sin(9*x-4*y+seed)-19*x);
     const curl=.55*coil1*coil2+.30*coil3+.15*coil2;
     const root=1-.13*Math.max(0,-d*x)**2*Math.max(0,-y)**.55;
     const r=(1+lobe+.022*curl)*root;
     ps.setXYZ(i,x*.224*r,y*.221*r,z*.198*r);
     const value=.96+.078*curl+.065*lobe+.039*Math.sin(7*x+8*z+seed);
     rgb.push(value,value*.995,value*.985);
    }
    ps.needsUpdate=true;geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();
    const no=geo.attributes.normal,n1=new T.Vector3(),n2=new T.Vector3();
    for(let j=1;j<36;j++){
     const a=j*73,b=a+72;
     n1.fromBufferAttribute(no,a).add(n2.fromBufferAttribute(no,b)).normalize();
     for(const k of [a,b])no.setXYZ(k,n1.x,n1.y,n1.z);
    }
    const puffCloth=hair.clone();puffCloth.vertexColors=true;puffCloth.userData.followCamperPigment=true;
    const mass=new T.Mesh(geo,puffCloth);mass.name='London soft curly puff';mass.position.set(d*.027,.034,-.014);
    mass.rotation.z=d*.24;mass.userData.softVertexPaint=true;mass.userData.softPaintMultiply=true;puff.add(mass);
    for(let j=0;j<4;j++){
     const pts=Array.from({length:27},(_,i)=>{
      const t=i/26,w=t*10+j*.84,x=d*(.076+.044*j+.043*t);
      return [x+.018*Math.sin(w),.275-.114*t-.014*j+.015*Math.cos(w),.145+.071*t+.009*Math.cos(w)];
     });
     cord(g,j===2?hairHi:hair,pts,.016-j*.001,22).name='London loose forehead curl';
    }
   }
  }else if(c==='sukiPony'){
   // Chestnut panels follow a shallow part into a ponytail at the back.
   // The tail travels to one side so it reads even from the front.
   const bound=(pts)=>pts.map(p=>new T.Vector3(...p));
   for(const d of [-1,1]){
    const N=27,M=32,v=[],idx=[],colors=[];
    for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
     const t=j/N,a=i/M*Math.PI,ca=Math.cos(a),sa=Math.sin(a),front=Math.max(0,ca);
     const p=.025+t*(1.57-.565*front**4+.39*Math.max(0,-ca));
     const grain=.0036*Math.sin(a*29+t*8+d*.61)*Math.sin(p);
     const x=d*(.0033+(.285+grain)*Math.sin(p)*sa)-.025*front*(1-t*.30);
     v.push(x,.324*Math.cos(p)+.010+grain*.7,(.252+grain)*Math.sin(p)*ca+.005);
     const shade=.84+.11*Math.sin(a*13+t*6)**2; colors.push(shade,shade*.985,shade*.96);
     if(j<N&&i<M){const k=j*(M+1)+i,h=k+M+1;idx.push(k,k+1,h,k+1,h+1,h);}
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals();
    const mat=hair.clone();mat.vertexColors=true;mat.side=T.DoubleSide;mat.userData.followCamperPigment=true;
    const scalp=new T.Mesh(geo,mat);scalp.name='Suki sculpted side part panel '+d;scalp.userData.softPaintMultiply=true;g.add(scalp);
    cord(g,d<0?hairHi:hair,[[-.024,.323,.085],[d*.073,.288,.168],[d*.173,.215,.189],[d*.237,.115,.128],[d*.258,.027,.060]],.014,21).name='Suki swept temple hair '+d;
   }
   cord(g,clay(0x87624e,.80,0),[[-.021,.332,.036],[-.024,.321,.092],[-.026,.298,.141],[-.027,.259,.174],[-.026,.222,.198]],.0044,22).name='Suki visible hair part';
   const tailGroup=new T.Group();tailGroup.name='Suki swept chestnut ponytail';tailGroup.position.set(.052,.177,-.229);g.add(tailGroup);ponies[c]=tailGroup;
   ball(tailGroup,clay(0x7b5374,.68,.12),[0,0,-.033],[.063,.034,.045],-.24).name='Suki ponytail elastic';
   const main=new T.CatmullRomCurve3(bound([[0,.012,-.031],[.084,.044,-.116],[.232,-.037,-.149],[.300,-.187,-.116],[.280,-.345,-.103],[.330,-.490,-.094]]));
   for(let lane=0;lane<6;lane++){
    const end=.91+.018*lane,rail=new T.CatmullRomCurve3(Array.from({length:32},(_,i)=>{
     const q=i/31*end,a=lane*Math.PI/3+q*.71,r=.048*(1-.79*q)*Math.sin(Math.PI*(.15+.81*q))+.004;
     const dir=main.getTangentAt(q),normal=new T.Vector3(dir.y,-dir.x,0).normalize(),bin=new T.Vector3().crossVectors(dir,normal).normalize();
     return main.getPointAt(q).addScaledVector(normal,r*Math.cos(a)).addScaledVector(bin,r*Math.sin(a));
    }));
    const N=31,M=11,frame=rail.computeFrenetFrames(N,false),verts=[],tri=[];
    for(let j=0;j<=N;j++)for(let k=0;k<=M;k++){
     const t=j/N,a=k/M*2*Math.PI,pt=rail.getPointAt(t);
     const taper=(.037-lane*.0013)*(.44+.56*Math.sin(Math.PI*Math.min(1,t*1.23)))*(1-.995*T.MathUtils.smoothstep(t,.70,1));
     verts.push(...pt.addScaledVector(frame.normals[j],Math.cos(a)*taper).addScaledVector(frame.binormals[j],Math.sin(a)*taper*.81).toArray());
     if(j<N&&k<M){const n=j*(M+1)+k,m=n+M+1;tri.push(n,m,n+1,n+1,m,m+1);}
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(tri);geo.computeVertexNormals();
    const lock=new T.Mesh(geo,lane%3===0?hairHi:lane%3===1?hair:hairLow);
    lock.name='Suki flowing ponytail lock '+lane;tailGroup.add(lock);
   }
  }else if(c==='longRinglets'||c==='sukiRinglets'){
   const suki=c==='sukiRinglets';
   // Two low-volume swept roots, a fine center part and full length
   // asymmetrical ringlets. Keep the eye, cheek and glasses area open.
   for(const d of [-1,1]){
    for(const layer of [0,1,2]){
     const q=layer/2;
     const lock=ball(g,layer===1?hairHi:hair,[d*(.091+.087*q),.242-.099*q,-.022+.009*q],[.144-.023*q,.104+.078*q,.208-.047*q],d*.38);
     lock.name='London swept curly crown';
    }
    for(let k=0;k<8;k++){
     const t0=k/7,a=d*(.99+t0*2.18),x=Math.sin(a),z=Math.cos(a);
     const leftLong=d>0?(suki?.165:.095):0,len=(suki?.645:.57)+leftLong+.09*Math.cos(k*.74)-(suki&&k===7?.07:0);
     const path=Array.from({length:41},(_,i)=>{
      const t=i/40,r=(.034+.011*Math.sin(k*2.3))*(.8+.24*Math.sin(t*3)),w=t*(suki?20.8:16.9)+k*2.1;
      return [
       (.244+.088*Math.sin(t*2.37))*x+d*.029*t+r*Math.cos(w)*Math.sin(t*Math.PI*.84),
       .218-.090*t0-len*t+.015*Math.sin(w+.55),
       (.221+.031*Math.sin(t*2))*z-.022+(d>0&&k<2?(suki?.235:.148)*t:.028*t)+r*.82*Math.sin(w)*Math.sin(t*Math.PI*.84)
      ];
     });
     cord(g,k%4===2?hairHi:k%3===0?hairLow:hair,path,.040-.006*t0,39).name=suki?'Suki side-draped glossy-clay curl':'London falling sculpted ringlet';
    }
   }
  }else if(c==='frizz'){
   // Free curls across the crown and around the temples; no separate hairline band.
   for(const [row,n] of [[0,5],[1,9],[2,13],[3,16],[4,16]]){
    const polar=[.12,.39,.68,.96,1.21][row];
    for(let i=0;i<n;i++){
     const a=(i+.45*row)/n*Math.PI*2,shade=i+2*row,j=.50+.50*Math.sin(i*2.399+row*1.25);
     if(row===4&&Math.cos(a)>.66)continue;
     const r=.048+.021*j;
     b(shade,[(.267+.012*j)*Math.sin(a)*Math.sin(polar),.304*Math.cos(polar)+.046+.013*j,(.240+.017*j)*Math.cos(a)*Math.sin(polar)+.011],[r,r*(.92+.28*j),r*.93],a*.57);
    }
   }
   for(let i=0;i<17;i++){
    const a=.86+i*(Math.PI*2-1.72)/16;
    for(let j=0;j<5;j++){
     const t=j/4,w=.057-.011*t+.010*Math.sin(i*1.34+j*2.1);
     if(j===4&&i%3===0)continue;
     b(i+2*j,[.275*Math.sin(a)*(1+.15*t)+.012*Math.sin(2.4*j+i),.133-.307*t+.017*Math.cos(i*2.2+j),.233*Math.cos(a)-.033-.033*t],[w,w*1.22,w*.94],.26*Math.sin(i+j));
    }
   }
  }else if(c==='baileyWheat'){
   const zoe=c==='zoeWaves',layered=c==='baileyLayers',wheat=c==='baileyWheat';
   const darkHair=zoe?clay(0x14151a,.32,.45,{vertexColors:true,side:T.DoubleSide,specularColor:new T.Color(0xd8e2fa)}):null;
   if(darkHair){darkHair.userData.zoeFinish='satin';darkHair.userData.hairDonor='pony';}
   const softHair=layered||wheat?clay(0xffffff,.42,.32,{vertexColors:true,side:T.DoubleSide,
    clearcoatRoughness:.32,specularColor:new T.Color(0xffd8ac)}):
    new T.MeshStandardMaterial({vertexColors:true,roughness:.84,side:T.DoubleSide});
   softHair.userData.hairDonor='waves';
   const brown=new T.Color(wheat?'#9d7846':layered?'#493023':'#584035'),
    mid=new T.Color(wheat?'#c4a370':layered?'#765238':'#937150'),
    honey=new T.Color(wheat?'#e2c38c':layered?'#a5744b':'#d5ac73'),
    glow=new T.Color(wheat?'#f2deb0':layered?'#d0a171':'#e6c393'),paint=new T.Color();
   function tint(rgb,travel,grain=0,bright=0){
    const step=(a,b,x)=>{const q=T.MathUtils.clamp((x-a)/(b-a),0,1);return q*q*(3-2*q);};
    if(zoe){const a=.84+grain*.074+.24*Math.max(0,bright);rgb.push(a,a*.985,Math.min(1,a*1.085));return;}
    paint.copy(brown).lerp(mid,step(.05,.7,travel)).lerp(honey,step(.35,1,travel)).lerp(glow,Math.max(0,bright)*.30).multiplyScalar(1+grain*.12);
    rgb.push(paint.r,paint.g,paint.b);
   }
   function mesh(name,verts,rgb,idx){
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(idx);geo.computeVertexNormals();
    const o=new T.Mesh(geo,darkHair??softHair);o.name=name;o.userData.softVertexPaint=true;g.add(o);return o;
   }
   if(zoe||layered||wheat){
    // A recessed curtain connects the nape and temple layers while leaving
    // all the original outer S-waves and the exposed center part in place.
    const p=[],rgb=[],idx=[],rows=26,cols=48;
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
     const t=j/rows,a=(.426+1.148*i/cols)*Math.PI,rear=Math.max(0,-Math.cos(a)),side=Math.sin(a);
     const hem=(wheat?-.525:layered?-.322:-.363)-.080*rear-(layered?.026:.037)*Math.sin(a*6+.42)+(zoe?.024*side:0),y=.181+(hem-.181)*t;
     const r=(wheat?.270:.252)+.025*Math.sin(Math.PI*t*.88)+.009*Math.cos(a*11+t*5)*Math.sin(Math.PI*t)-(zoe?.024*Math.sin(Math.PI*t)**1.2*(1-rear):0);
     const concealed=wheat?1-T.MathUtils.smoothstep(t,0,.30):0;
     const x=(r+.018*(1-rear)-.034*concealed)*side;
     const z=((wheat?.249:.237)+.013*Math.sin(Math.PI*t*.81)+.010*Math.cos(a*13+t*6))*Math.cos(a)*(1-.14*concealed)-.010+.020*t*t;
     p.push(x,y,z);tint(rgb,t,.48*Math.cos(a*15+t*7),0);
     if(i<cols&&j<rows){const k=j*(cols+1)+i,h=k+cols+1;idx.push(k,k+1,h,k+1,h+1,h);}
    }
    const curtain=mesh(zoe?'Zoe connected back and temple underlayer':'Bailey layered nape and temple underlayer',p,rgb,idx);
    if(wheat){
     const base=curtain.geometry.attributes.position.array.slice();
     curtain.userData.readingMotion={base,target:base,d:0,n:rows,m:cols,last:-1,curtain:true};
     readingLocks.push(curtain);
    }
   }
   const baileyPart=z=>-.006+.010*Math.sin(17*z+.24)+.003*Math.sin(36*z-.71);
   const wheatCrown=.313,wheatDepth=.253,wheatFront=.748;
   const easedForehead=(x,y,z)=>wheat?.027*T.MathUtils.smoothstep(y,.141,.235)*T.MathUtils.smoothstep(z,.055,.142)*T.MathUtils.smoothstep(Math.abs(x),.033,.122)*(1-.38*T.MathUtils.smoothstep(Math.abs(x),.191,.268)):0;
   const lowerFront=(y,z)=>wheat?.009*T.MathUtils.smoothstep(y,.137,.215)*T.MathUtils.smoothstep(z,.093,.164):0;
   // These hidden backing surfaces stop pinholes at grazing angles. The
   // visible part comes from two masses of hair sweeping away from the root.
   for(const d of [-1,1]){
    // Separate scalp panels expose a thin natural part. Groove color and
    // relief are integrated into the clay, not loose strands or a headband.
    const v=[],rgb=[],tri=[],N=22,M=40;
    for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
     const u=j/N,a=i/M*Math.PI,ca=Math.cos(a),sa=Math.sin(a),front=Math.max(0,ca),back=Math.max(0,-ca);
     // Bring Bailey’s front edge forward while leaving her part and eyes exposed.
     const edge=wheat?1.55-(1.57-wheatFront)*front**1.32+.37*back:1.55-(zoe?.66:layered?.65:.54)*front**(zoe?3.1:4)+.37*back;
     const p=.020+u*edge;
     const sweep=54*(u-.27*sa)+d*.34+1.7*Math.sin(a*1.8),flow=Math.cos(sweep)+.33*Math.sin(sweep*1.91+.4);
     const ridge=zoe?(.0065*flow)*Math.sin(p)*(.55+.45*front):(wheat?.0047:layered?.0055:.004)*Math.cos(a*27-u*7)*Math.sin(p),part=(zoe?-.0008:wheat?.0005:layered?-.004:-.007)*(.8+.2*front);
     const overlap=d>0&&!wheat?.0025*(1-T.MathUtils.smoothstep(sa,0,.11)):0;
     const x=d*(part+(.291+ridge)*Math.sin(p)*sa)+(wheat?baileyPart(wheatDepth*Math.sin(p)*ca+.003)*(1-.84*sa):layered?.021:0);
     const y=((wheat?wheatCrown:layered?.336:.321)+ridge+overlap)*Math.cos(p)+.009;
     let z=((wheat?wheatDepth:.252)+ridge+overlap)*Math.sin(p)*ca+.003;
     if((layered||wheat)&&ca>0&&y>.170&&z>.04)z=Math.max(z,faceFront(x,y,'waves')+(wheat?.005:.014));
     const root=zoe?T.MathUtils.smoothstep(y,.175,.302):0,ax=Math.abs(x);
     const rise=zoe?root*(.026*Math.exp(-(((ax-.072)/.058)**2))-.013*(1-T.MathUtils.smoothstep(ax,.003,.036))):0;
     const crown=zoe?y+rise-.008*T.MathUtils.smoothstep(y,.247,.325)*T.MathUtils.smoothstep(Math.abs(x),.015,.19):y;
     // The forehead edge belongs to the two long sweeps, not their backing.
     if(wheat)z-=.020*T.MathUtils.smoothstep(front,.32,.86)*T.MathUtils.smoothstep(z,.049,.148);
     v.push(x,crown-easedForehead(x,crown,z)-lowerFront(crown,z),z);
     tint(rgb,.11+u*.47,zoe?flow*.83:Math.cos(a*22-u*6),.38*front*u);
     if(j<N&&i<M){const k=j*(M+1)+i,h=k+M+1;tri.push(k,k+1,h,k+1,h+1,h);}
    }
    const panels=mesh((zoe?'Zoe sculpted temple sweep ':'Bailey center-part scalp panel ')+d,v,rgb,tri);
    if(zoe){panels.material=darkHair.clone();panels.material.roughness=.52;panels.material.clearcoat=.15;}
    if(wheat){
     // A continuous swept volume, not separate tubes stacked on a cap.
     // Its fine relief follows the path from the part through the lengths.
     const v=[],rgb=[],tri=[],rows=44,cols=54;
     for(let j=0;j<=cols;j++){
      const f=j/cols,a=.801-1.411*f+.011*Math.sin(f*9+.27),z=.255*Math.sin(a),y=.318*Math.cos(a)+.008;
      const front=1-f;
      const path=new T.CatmullRomCurve3([
       new T.Vector3(baileyPart(z)+d*(.00055+.00030*Math.sin(f*12.0)**2),y,z),
       new T.Vector3(d*(.064+.028*front),y+.004-.017*front,z+.024*front),
       new T.Vector3(d*(.145+.025*front),.195+.122*f,z*.83+.103),
       new T.Vector3(d*(.225+.036*f),.151+.056*f,.222-.251*f),
       new T.Vector3(d*(.254+.061*f),.020,.215-.267*f),
       new T.Vector3(d*(.252+.077*f),-.155,.237-.280*f),
       new T.Vector3(d*(.281+.055*f),-.337,.231-.305*f),
       new T.Vector3(d*(.305+.034*f),-.511-.088*f,.188-.306*f),
      ]);
      for(let i=0;i<=rows;i++){
       const t=i/rows,q=path.getPoint(t),wave=Math.sin(3.8*Math.PI*t+f*2.2),fold=Math.sin(f*79+t*3.2)+.48*Math.sin(f*143-t*3+d);
       const bloom=T.MathUtils.smoothstep(t,0,.30),tail=T.MathUtils.smoothstep(t,.33,1);
       q.x+=d*(.014*wave*tail+.0034*fold*bloom);
       // Shared root coordinates let the actual edge make the part.
       // Fine relief starts farther out instead of cutting across its seam.
       const rootRelief=T.MathUtils.smoothstep(t,0,.14);
       q.y+=.0014*fold*(1-bloom)*rootRelief+.005*wave*tail;
       q.z+=.0011*fold*rootRelief+.008*wave*tail;
       q.y-=easedForehead(q.x,q.y,q.z)+lowerFront(q.y,q.z);
       if(q.y>.11&&q.z>.05)q.z=Math.max(q.z,faceFront(q.x,q.y,'waves')+.009);
       if(q.y<.12&&q.y>-.131&&q.z>0)q.x=d*Math.max(.198,Math.abs(q.x));
       v.push(q.x,q.y,q.z);tint(rgb,.20+.38*T.MathUtils.smoothstep(t,0,.34)+t*.38,.35*fold*rootRelief,.27+.18*Math.sin(f*29+t*5)*rootRelief);
       if(i<rows&&j<cols){const n=j*(rows+1)+i,k=n+rows+1;tri.push(n,n+1,k,n+1,k+1,k);}
      }
     }
     const piece=mesh('Bailey continuous crown-to-length sweep '+d,v,rgb,tri),p=piece.geometry.attributes.position;
     const base=p.array.slice(),target=p.array.slice();
     for(let j=0;j<=cols;j++)for(let i=0;i<=rows;i++){
      const at=(j*(rows+1)+i)*3,w=T.MathUtils.smoothstep(i/rows,.39,.94),wrap=Math.sin(w*Math.PI*.56);
      target[at]+=d*.047*wrap;target[at+1]+=.03*w;target[at+2]+=.154*wrap;
     }
     piece.userData.readingMotion={base,target,d,n:cols,m:rows,last:-1};readingLocks.push(piece);
    }
    const locks=[
     [[.021,.316,.038],[.101,.285,.131],[.194,.209,.171],[.242,.082,.177],[.275,-.090,.159],[.235,-.235,.184],[.281,-.414,.139]],
     [[.048,.304,-.055],[.152,.266,.034],[.238,.186,.083],[.284,.062,.081],[.322,-.114,.045],[.285,-.271,.081],[.324,-.400,.037]],
     [[.074,.278,-.135],[.166,.221,-.118],[.261,.112,-.092],[.285,-.028,-.108],[.304,-.161,-.144],[.273,-.300,-.111],[.298,-.397,-.127]],
     [[.021,.201,-.206],[.114,.129,-.222],[.170,.006,-.231],[.190,-.125,-.206],[.195,-.246,-.173],[.214,-.377,-.160]],
     [[.018,.167,-.231],[.057,.044,-.250],[.080,-.089,-.241],[.098,-.232,-.211],[.089,-.392,-.184]]
    ];
    if(wheat)locks.splice(0,locks.length,
     [[.037,.324,.048],[.128,.298,.101],[.206,.246,.136],[.244,.161,.150],[.246,-.060,.162],[.281,-.273,.126],[.304,-.502,.115],[.290,-.583,.090]],
     [[.039,.309,-.036],[.156,.269,.048],[.233,.190,.095],[.276,.053,.079],[.280,-.132,.062],[.313,-.304,.070],[.327,-.508,.083],[.316,-.666,.031]],
     [[.065,.295,-.101],[.189,.236,-.075],[.259,.146,-.068],[.289,-.035,-.077],[.287,-.199,-.071],[.318,-.355,-.078],[.306,-.520,-.069],[.326,-.647,-.064]],
     [[.057,.252,-.161],[.157,.179,-.180],[.222,.064,-.199],[.246,-.105,-.184],[.245,-.280,-.203],[.237,-.471,-.238],[.248,-.657,-.213]],
     [[.027,.188,-.219],[.102,.104,-.257],[.129,-.051,-.256],[.143,-.195,-.259],[.124,-.371,-.265],[.149,-.558,-.250],[.111,-.649,-.229]],
     [[.021,.174,-.246],[.059,.054,-.273],[.069,-.082,-.274],[.077,-.235,-.269],[.070,-.391,-.277],[.055,-.538,-.268],[.051,-.639,-.232]]);
    if(wheat)for(let strand=0;strand<7;strand++){
     // Fine rooted locks sit over the main mass; the first three drape
     // forward by the temples, the others carry the texture around the head.
     const choice=[0,0,1,1,2,3,4][strand],source=locks[choice];
     locks.push(source.map(([x,y,z],i)=>{
      const t=i/(source.length-1),flow=Math.sin(t*Math.PI*.68),
       wave=Math.sin(t*14+strand*1.71+d*.32)*.011*flow;
      return [x+(strand===0?-.018:strand===1?.021:strand===2?-.021:.017)*flow+wave,
       y+(i===0?(strand%2?.001:-.005):0)+.015*t*(strand%3+1),
       z+(choice<2?.053:choice===2?.013:-.029)*flow+.007*Math.sin(22*t+strand)*flow];
     }));
    }
    if(wheat)locks.push([[.008,.280,.154],[.061,.265,.172],[.123,.226,.207],[.180,.167,.194],[.207,.078,.171],[.224,-.018,.159],[.251,-.143,.176],[.254,-.260,.157],[.277,-.431,.104]]);
    if(layered)locks.splice(0,locks.length,
     [[.027,.332,.046],[.125,.312,.122],[.218,.253,.177],[.248,.172,.199],[.282,.083,.182],[.274,-.004,.175],[.244,-.117,.175]],
     [[.043,.320,-.033],[.146,.289,.071],[.242,.204,.141],[.302,.120,.129],[.277,.054,.160],[.258,-.052,.150],[.299,-.135,.125],[.262,-.228,.164],[.284,-.364,.147]],
     [[.057,.312,-.099],[.180,.250,-.009],[.284,.142,.063],[.312,.049,.079],[.287,-.046,.078],[.322,-.137,.065],[.337,-.229,.076],[.277,-.316,.090],[.316,-.390,.076]],
     [[.081,.285,-.143],[.208,.211,-.111],[.289,.116,-.090],[.296,.031,-.115],[.330,-.073,-.104],[.292,-.132,-.096],[.271,-.215,-.095],[.333,-.298,-.090]],
     [[.072,.263,-.172],[.203,.196,-.171],[.232,.061,-.164],[.256,-.038,-.172],[.214,-.133,-.176],[.266,-.249,-.175],[.241,-.375,-.163]],
     [[.034,.239,-.212],[.110,.147,-.232],[.152,.014,-.232],[.169,-.089,-.220],[.128,-.197,-.205],[.182,-.321,-.190]],
     [[.024,.192,-.237],[.066,.068,-.252],[.072,-.065,-.245],[.097,-.159,-.238],[.064,-.258,-.225],[.091,-.382,-.194]]);
    if(zoe)for(let i=0;i<5;i++){
     const side=d,seed=i*.83+d*.60, y=.085-i*.066, x=.271+.014*Math.sin(seed);
     const pts=Array.from({length:14},(_,j)=>{
      const t=j/13,arc=Math.sin(Math.PI*t);
      return [side*(x+(.025+i*.002)*arc+.009*Math.sin(t*6+seed)*arc),y-.122*t,.127-i*.026+.026*Math.sin(t*5.8+seed)*arc];
     });
     cord(g,i%2?hair:hairHi,pts,.0025+i*.00010,14).name='Zoe soft flyaway '+d+':'+i;
    }
    if(zoe)locks.push([[.026,.286,.144],[.093,.270,.183],[.164,.209,.198],[.228,.127,.182],[.260,.043,.160],[.263,-.064,.162],[.273,-.203,.146],[.297,-.346,.140],[.292,-.463,.132]]);
    locks.forEach((line,k)=>{
     const framing=zoe&&k===locks.length-1,baileyFraming=wheat&&k===locks.length-1;
     const fine=wheat&&k>=6,frontLock=wheat&&(k<3||(k>=6&&k<10)||baileyFraming);
     const points=line.map(([x,y,z],i)=>{
      const t=i/(line.length-1);
      // For Zoe, a long S-wave down the front on one side, tucked behind
      // the ear on the other. Rear locks overlap and drape over the back.
      const flow=zoe&&!framing?Math.max(0,t-.35):0;
      const tuck=zoe&&d>0&&k<2?.097*Math.sin(Math.PI*t*.84)**2:0;
      const wave=zoe?.030*Math.sin(t*3.1*Math.PI+k*.37+(d>0?.43:0))*Math.sin(Math.PI*t)**2:wheat?.009*Math.sin(t*5.7*Math.PI+k*.77+d*.3)*Math.sin(Math.PI*t):0;
      return new T.Vector3((x+wave+(zoe&&k<2?.018*flow:0))*d+(layered?.021*(1-t)+.012*Math.sin(t*8+k)*t:0),y-(wheat?.035*T.MathUtils.smoothstep(t,.50,1):0)-flow*(k>=2?.292+d*.029:d<0?.259:.196)-(d<0&&i===line.length-1?.017:0)+(layered?.044*d*t*t*Math.sin(k*.94+.87):0),z-tuck-(zoe&&k>=2?.050*flow:0)+(layered?.019*d*t*Math.sin(3*k+3*t):0));
     });
     const path=new T.CatmullRomCurve3(points),p=[],rgb=[],idx=[],n=fine?23:27,m=fine?10:18;
     for(let i=0;i<=n;i++){
      const t=i/n,pt=path.getPoint(t),tan=path.getTangent(t);
      const across=new T.Vector3(tan.y,-tan.x,0).normalize(),surface=new T.Vector3().crossVectors(tan,across).normalize();
      const rootWidth=.17+.83*T.MathUtils.smoothstep(t,0,.19);
      const w=(baileyFraming?.024+.010*Math.sin(t*Math.PI):framing?.037+.015*Math.sin(t*Math.PI):fine?(.015+.003*Math.sin(t*14+k)):wheat?(.052+.009*Math.sin(t*8+k))*(k===0?.62+.38*T.MathUtils.smoothstep(t,.29,.61):1):layered?.038+.010*Math.sin(t*8+k):.059+.016*Math.sin(t*Math.PI))*rootWidth*(1-.98*Math.max(0,(t-.83)/.17)**2);
      const spread=(baileyFraming?.009+.008*Math.sin(t*Math.PI):framing?.015+.010*Math.sin(t*Math.PI):fine?.006+.004*Math.sin(t*Math.PI):wheat?.017+.012*Math.sin(t*Math.PI):layered?.023+.016*Math.sin(t*Math.PI):.029+.024*Math.sin(t*Math.PI))*(1-.96*Math.max(0,(t-.87)/.13)**2);
      for(let j=0;j<=m;j++){
       const a=j/m*Math.PI*2,ridge=Math.cos(4*a+t*9);
       const q=pt.clone().addScaledVector(across,Math.cos(a)*w).addScaledVector(surface,Math.sin(a)*spread*(1+(wheat?.18:.10)*ridge));
       if(zoe&&k<3){
        // Widen the side locks, not the center part or the roots.
        const f=T.MathUtils.smoothstep(t,.19,.43),near=T.MathUtils.smoothstep(q.y,-.34,-.22)*(1-T.MathUtils.smoothstep(q.y,.14,.22));
        q.x+=d*.015*f;
        if(q.z>-.065&&near>0&&t>.24&&Math.abs(q.x)>.150){
         // Find the outside of the head's cheek/temple section in X;
         // keep the nearest edge of the strand out of the skin, including
         // at quarter turns where a front-only offset would show triangles.
         let low=Math.abs(q.x),high=.319;
         for(let h=0;h<12;h++){
          const x=(low+high)*.5;
          if(faceFront(x,q.y,'pony')>Math.max(.009,q.z-.009))low=x;else high=x;
         }
         q.x=d*(Math.abs(q.x)+Math.max(0,high+.005-Math.abs(q.x))*near);
        }
       }else if(framing){
        if(q.y<.113&&q.y>-.15&&q.z>0)q.x=d*Math.max(.202,Math.abs(q.x));
        if(q.y>.11&&q.z>.07)q.z=Math.max(q.z,faceFront(q.x,q.y,'pony')+.008);
       }else if((layered&&k<3||frontLock)&&t>.23&&q.y>-.235&&q.z>0){
        // Keep the outer face-framing pieces out of cheeks and off the eyes.
        q.x=d*Math.max(Math.abs(q.x),.174+.052*Math.max(0,1-Math.abs(q.y-.055)/.28));
        if(Math.abs(q.x)<.285)q.z=Math.max(q.z,faceFront(q.x,q.y,'waves')+.014);
       }else if(!zoe&&!layered&&!wheat&&k===0&&t<.75&&q.z>0)q.z=Math.max(q.z,faceFront(q.x,q.y,'waves')+.005);
       if(baileyFraming&&q.z>0&&q.y<.13&&q.y>-.115)q.x=d*Math.max(.182,Math.abs(q.x));
       if(frontLock&&q.y<-.11){
        const drape=T.MathUtils.smoothstep(-q.y,.11,.59);
        q.x+=d*.036*drape;
        q.z+=(fine?.078:.071+.022*k)*drape;
       }
       if(wheat&&k===0&&q.y<.105&&q.y>-.18&&q.z>0){
        q.x=d*Math.max(.193,Math.abs(q.x)-.021*Math.sin(Math.PI*T.MathUtils.smoothstep(-q.y,-.105,.18)));
       }
       // No forward lock may cross the open forehead. The transition
       // from crown to temple is part of the silhouette, not a fringe.
       if(wheat&&q.z>.085&&q.y>.092&&q.y<.245){
        const frontEdge=.112+.075*(1-T.MathUtils.smoothstep(q.y,.10,.245));
        q.x=d*Math.max(Math.abs(q.x),frontEdge);
       }
       if(wheat&&q.y>.223){
        // Root ribbons lie against the swept crown rather than lifting
        // into distinct peaks. Temple and reading drape stay unchanged.
        q.y-=.030*T.MathUtils.smoothstep(q.y,.223,.343)*(1-.35*T.MathUtils.smoothstep(Math.abs(q.x),.135,.248));
       }
       if(wheat){
        const settle=easedForehead(q.x,q.y,q.z);
        q.y-=settle+lowerFront(q.y,q.z);
        if(settle>.003)q.z=Math.max(q.z-.017*(settle/.027),faceFront(q.x,q.y,'waves')+.008);
       }
       p.push(q.x,q.y,q.z);tint(rgb,t,ridge,fine?.37+.41*Math.cos(a+t*3+k*.65):k<2?.5+.34*Math.cos(a+t*1.8):.06);
       if(i<n&&j<m){const k=i*(m+1)+j,h=k+m+1;idx.push(k,k+1,h,k+1,h+1,h);}
      }
     }
     const lock=mesh((baileyFraming?'Bailey inward temple layer ':framing?'Zoe extra face-framing lock ':zoe?'Zoe long S-wave lock ':layered?'Bailey caramel-layered S-wave lock ':wheat?(fine?'Bailey fine honey strand ':'Bailey long wheat-blonde lock '):'Bailey flowing honey-blonde lock ')+d+':'+k,p,rgb,idx);
     if(wheat){
      const rest=lock.geometry,position=rest.attributes.position.clone();
      for(let i=0;i<=n;i++){
       const t=i/n,w=T.MathUtils.smoothstep(t,.39,.94),wrap=Math.sin(w*Math.PI*.56);
       for(let j=0;j<=m;j++){
        const at=i*(m+1)+j;
        position.setXYZ(at,position.getX(at)+d*(frontLock?.059+.008*Math.min(k,2):.015)*wrap,
          position.getY(at)+(frontLock?.036:.015)*w,position.getZ(at)+(frontLock?.158+.059*Math.min(k,2):.036)*wrap);
       }
      }
      const base=rest.attributes.position.array.slice(),target=position.array.slice();
      // The software renderer reads base attributes directly. Update the
      // real vertices so the same hair motion is visible in both renderers.
      lock.userData.readingMotion={base,target,d,n,m,last:-1};
      readingLocks.push(lock);
     }
    });
   }
  }else if(c==='honeyWaves'||c==='zoeWaves'||c==='baileyLayers'||c==='baileyWheat'){
   const zoe=c==='zoeWaves',layered=c==='baileyLayers',wheat=c==='baileyWheat';
   const darkHair=zoe?clay(0x14151a,.32,.45,{vertexColors:true,side:T.DoubleSide,specularColor:new T.Color(0xd8e2fa)}):null;
   if(darkHair){darkHair.userData.zoeFinish='satin';darkHair.userData.hairDonor='pony';}
   const softHair=layered||wheat?clay(0xffffff,.42,.32,{vertexColors:true,side:T.DoubleSide,
    clearcoatRoughness:.32,specularColor:new T.Color(0xffd8ac)}):
    new T.MeshStandardMaterial({vertexColors:true,roughness:.84,side:T.DoubleSide});
   softHair.userData.hairDonor='waves';
   const brown=new T.Color(wheat?'#9d7846':layered?'#493023':'#584035'),
    mid=new T.Color(wheat?'#c4a370':layered?'#765238':'#937150'),
    honey=new T.Color(wheat?'#e2c38c':layered?'#a5744b':'#d5ac73'),
    glow=new T.Color(wheat?'#f2deb0':layered?'#d0a171':'#e6c393'),paint=new T.Color();
   function tint(rgb,travel,grain=0,bright=0){
    const step=(a,b,x)=>{const q=T.MathUtils.clamp((x-a)/(b-a),0,1);return q*q*(3-2*q);};
    if(zoe){const a=.84+grain*.074+.24*Math.max(0,bright);rgb.push(a,a*.985,Math.min(1,a*1.085));return;}
    paint.copy(brown).lerp(mid,step(.05,.7,travel)).lerp(honey,step(.35,1,travel)).lerp(glow,Math.max(0,bright)*.30).multiplyScalar(1+grain*.12);
    rgb.push(paint.r,paint.g,paint.b);
   }
   function mesh(name,verts,rgb,idx){
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(idx);geo.computeVertexNormals();
    const o=new T.Mesh(geo,darkHair??softHair);o.name=name;o.userData.softVertexPaint=true;g.add(o);return o;
   }
   if(zoe||layered||wheat){
    // A recessed curtain connects the nape and temple layers while leaving
    // all the original outer S-waves and the exposed center part in place.
    const p=[],rgb=[],idx=[],rows=26,cols=48;
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
     const t=j/rows,a=(.426+1.148*i/cols)*Math.PI,rear=Math.max(0,-Math.cos(a)),side=Math.sin(a);
     const hem=(wheat?-.525:layered?-.322:-.363)-.080*rear-(layered?.026:.037)*Math.sin(a*6+.42)+(zoe?.024*side:0),y=.181+(hem-.181)*t;
     const r=(wheat?.270:.252)+.025*Math.sin(Math.PI*t*.88)+.009*Math.cos(a*11+t*5)*Math.sin(Math.PI*t)-(zoe?.024*Math.sin(Math.PI*t)**1.2*(1-rear):0);
     const x=(r+.018*(1-rear))*side;
     const z=((wheat?.249:.237)+.013*Math.sin(Math.PI*t*.81)+.010*Math.cos(a*13+t*6))*Math.cos(a)-.010+.020*t*t;
     p.push(x,y,z);tint(rgb,t,.48*Math.cos(a*15+t*7),0);
     if(i<cols&&j<rows){const k=j*(cols+1)+i,h=k+cols+1;idx.push(k,k+1,h,k+1,h+1,h);}
    }
    const curtain=mesh(zoe?'Zoe connected back and temple underlayer':'Bailey layered nape and temple underlayer',p,rgb,idx);
    if(wheat){
     const base=curtain.geometry.attributes.position.array.slice();
     curtain.userData.readingMotion={base,target:base,d:0,n:rows,m:cols,last:-1,curtain:true};
     readingLocks.push(curtain);
    }
   }
   if(zoe){
    // A fine, tapered root reveal along the reference's center part.
    // It meets the front hairline and disappears into the crown waves.
    const verts=[],faces=[],rgb=[];
    for(let i=0;i<=20;i++){
     const t=i/20,p=.055+.954*t,y=.343*Math.cos(p)+.022,z=.260*Math.sin(p)+.005;
     const w=.0012+.0034*Math.sin(Math.PI*t)**.73+.002*t;
     const center=-.002*Math.sin(t*Math.PI);
     verts.push(center-w,y,z,center+w,y,z);
     for(let k=0;k<2;k++)rgb.push(.48+.17*t,.30+.14*t,.26+.15*t);
     if(i>0){const j=i*2;faces.push(j-2,j,j-1,j,j+1,j-1);}
    }
    const line=mesh('Zoe visible center part',verts,rgb,faces);
    line.material=new T.MeshStandardMaterial({vertexColors:true,color:0xc09684,roughness:.89,side:T.DoubleSide});
    line.userData.noShadow=true;
   }
   const baileyPart=z=>-.006+.010*Math.sin(17*z+.24)+.003*Math.sin(36*z-.71);
   if(wheat){
    // Follow the crease all the way to the pulled-back front edge.
    // Only this narrow root reveal contrasts with the blonde panels.
    const pos=[],rgb=[],idx=[];
    for(let i=0;i<=20;i++){
     const t=i/20,a=-.255+.843*t,y=.316*Math.cos(a)+.008,z=.247*Math.sin(a)+.003,x=baileyPart(z);
     const width=.0028+.0019*Math.sin(Math.PI*t)+.00075*t;
     pos.push(x-width,y,z,x+width,y,z);
     tint(rgb,.065,.10,0);tint(rgb,.065,.10,0);
     if(i){const j=i*2;idx.push(j-2,j,j-1,j,j+1,j-1);}
    }
    const seam=mesh('Bailey narrow natural root part',pos,rgb,idx);
    seam.material=new T.MeshStandardMaterial({color:0xd4a77e,roughness:.92,side:T.DoubleSide});
    seam.userData.noShadow=true;
   }
   for(const d of [-1,1]){
    // Separate scalp panels expose a thin natural part. Groove color and
    // relief are integrated into the clay, not loose strands or a headband.
    const v=[],rgb=[],tri=[],N=22,M=40;
    for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
     const u=j/N,a=i/M*Math.PI,ca=Math.cos(a),sa=Math.sin(a),front=Math.max(0,ca),back=Math.max(0,-ca);
     // High, curved hairline for the wheat cut. Move the actual
     // front edge of the scalp panel up, not only the loose strands.
     const edge=wheat?1.55-.973*front**1.32+.37*back:1.55-(layered?.65:.54)*front**4+.37*back;
     const p=.020+u*edge;
     const ridge=(wheat?.0019:layered?.0055:.004)*Math.cos(a*27-u*7)*Math.sin(p),part=(zoe?.0034:wheat?.0042:layered?-.004:-.007)*(.8+.2*front);
     const overlap=d>0&&!wheat?.0025*(1-T.MathUtils.smoothstep(sa,0,.11)):0;
     const x=d*(part+(.291+ridge)*Math.sin(p)*sa)+(wheat?baileyPart(.247*Math.sin(p)*ca+.003)*(1-.84*sa):layered?.021:0);
     const y=((wheat?.316:layered?.336:.321)+ridge+overlap)*Math.cos(p)+.009;
     let z=((wheat?.247:.252)+ridge+overlap)*Math.sin(p)*ca+.003;
     if((layered||wheat)&&ca>0&&y>.170&&z>.04)z=Math.max(z,faceFront(x,y,'waves')+(wheat?.005:.014));
     const rise=zoe?.036*(1-T.MathUtils.smoothstep(Math.abs(x),.027,.150))*T.MathUtils.smoothstep(y,.175,.302):0;
     const crown=zoe?y+rise-.008*T.MathUtils.smoothstep(y,.247,.325)*T.MathUtils.smoothstep(Math.abs(x),.015,.19):y;
     v.push(x,crown,z);
     tint(rgb,.11+u*.47,Math.cos(a*22-u*6),.38*front*u);
     if(j<N&&i<M){const k=j*(M+1)+i,h=k+M+1;tri.push(k,k+1,h,k+1,h+1,h);}
    }
    mesh((zoe?'Zoe':'Bailey')+' center-part scalp panel '+d,v,rgb,tri);
    const locks=[
     [[.021,.316,.038],[.101,.285,.131],[.194,.209,.171],[.242,.082,.177],[.275,-.090,.159],[.235,-.235,.184],[.281,-.414,.139]],
     [[.048,.304,-.055],[.152,.266,.034],[.238,.186,.083],[.284,.062,.081],[.322,-.114,.045],[.285,-.271,.081],[.324,-.400,.037]],
     [[.074,.278,-.135],[.166,.221,-.118],[.261,.112,-.092],[.285,-.028,-.108],[.304,-.161,-.144],[.273,-.300,-.111],[.298,-.397,-.127]],
     [[.021,.201,-.206],[.114,.129,-.222],[.170,.006,-.231],[.190,-.125,-.206],[.195,-.246,-.173],[.214,-.377,-.160]],
     [[.018,.167,-.231],[.057,.044,-.250],[.080,-.089,-.241],[.098,-.232,-.211],[.089,-.392,-.184]]
    ];
    if(wheat)locks.splice(0,locks.length,
     [[.037,.324,.048],[.128,.298,.101],[.206,.246,.136],[.244,.161,.150],[.246,-.060,.162],[.281,-.273,.126],[.304,-.502,.115],[.290,-.583,.090]],
     [[.039,.309,-.036],[.156,.269,.048],[.233,.190,.095],[.276,.053,.079],[.280,-.132,.062],[.313,-.304,.070],[.327,-.508,.083],[.316,-.666,.031]],
     [[.065,.295,-.101],[.189,.236,-.075],[.259,.146,-.068],[.289,-.035,-.077],[.287,-.199,-.071],[.318,-.355,-.078],[.306,-.520,-.069],[.326,-.647,-.064]],
     [[.057,.252,-.161],[.157,.179,-.180],[.222,.064,-.199],[.246,-.105,-.184],[.245,-.280,-.203],[.237,-.471,-.238],[.248,-.657,-.213]],
     [[.027,.188,-.219],[.102,.104,-.257],[.129,-.051,-.256],[.143,-.195,-.259],[.124,-.371,-.265],[.149,-.558,-.250],[.111,-.649,-.229]],
     [[.021,.174,-.246],[.059,.054,-.273],[.069,-.082,-.274],[.077,-.235,-.269],[.070,-.391,-.277],[.055,-.538,-.268],[.051,-.639,-.232]]);
    if(wheat)for(let strand=0;strand<7;strand++){
     // Fine rooted locks sit over the main mass; the first three drape
     // forward by the temples, the others carry the texture around the head.
     const choice=[0,0,1,1,2,3,4][strand],source=locks[choice];
     locks.push(source.map(([x,y,z],i)=>{
      const t=i/(source.length-1),flow=Math.sin(t*Math.PI*.68),
       wave=Math.sin(t*14+strand*1.71+d*.32)*.011*flow;
      return [x+(strand===0?-.018:strand===1?.021:strand===2?-.021:.017)*flow+wave,
       y+(i===0?(strand%2?.001:-.005):0)+.015*t*(strand%3+1),
       z+(choice<2?.053:choice===2?.013:-.029)*flow+.007*Math.sin(22*t+strand)*flow];
     }));
    }
    if(layered)locks.splice(0,locks.length,
     [[.027,.332,.046],[.125,.312,.122],[.218,.253,.177],[.248,.172,.199],[.282,.083,.182],[.274,-.004,.175],[.244,-.117,.175]],
     [[.043,.320,-.033],[.146,.289,.071],[.242,.204,.141],[.302,.120,.129],[.277,.054,.160],[.258,-.052,.150],[.299,-.135,.125],[.262,-.228,.164],[.284,-.364,.147]],
     [[.057,.312,-.099],[.180,.250,-.009],[.284,.142,.063],[.312,.049,.079],[.287,-.046,.078],[.322,-.137,.065],[.337,-.229,.076],[.277,-.316,.090],[.316,-.390,.076]],
     [[.081,.285,-.143],[.208,.211,-.111],[.289,.116,-.090],[.296,.031,-.115],[.330,-.073,-.104],[.292,-.132,-.096],[.271,-.215,-.095],[.333,-.298,-.090]],
     [[.072,.263,-.172],[.203,.196,-.171],[.232,.061,-.164],[.256,-.038,-.172],[.214,-.133,-.176],[.266,-.249,-.175],[.241,-.375,-.163]],
     [[.034,.239,-.212],[.110,.147,-.232],[.152,.014,-.232],[.169,-.089,-.220],[.128,-.197,-.205],[.182,-.321,-.190]],
     [[.024,.192,-.237],[.066,.068,-.252],[.072,-.065,-.245],[.097,-.159,-.238],[.064,-.258,-.225],[.091,-.382,-.194]]);
    if(zoe)for(let i=0;i<5;i++){
     const side=d,seed=i*.83+d*.60, y=.085-i*.066, x=.271+.014*Math.sin(seed);
     const pts=Array.from({length:14},(_,j)=>{
      const t=j/13,arc=Math.sin(Math.PI*t);
      return [side*(x+(.025+i*.002)*arc+.009*Math.sin(t*6+seed)*arc),y-.122*t,.127-i*.026+.026*Math.sin(t*5.8+seed)*arc];
     });
     cord(g,i%2?hair:hairHi,pts,.0025+i*.00010,14).name='Zoe soft flyaway '+d+':'+i;
    }
    locks.forEach((line,k)=>{
     const fine=wheat&&k>=6,frontLock=wheat&&(k<3||(k>=6&&k<10));
     const points=line.map(([x,y,z],i)=>{
      const t=i/(line.length-1);
      // For Zoe, a long S-wave down the front on one side, tucked behind
      // the ear on the other. Rear locks overlap and drape over the back.
      const flow=zoe?Math.max(0,t-.35):0;
      const tuck=zoe&&d>0&&k<2?.097*Math.sin(Math.PI*t*.84)**2:0;
      const wave=zoe?.030*Math.sin(t*3.1*Math.PI+k*.37+(d>0?.43:0))*Math.sin(Math.PI*t)**2:wheat?.009*Math.sin(t*5.7*Math.PI+k*.77+d*.3)*Math.sin(Math.PI*t):0;
      return new T.Vector3((x+wave+(zoe&&k<2?.018*flow:0))*d+(layered?.021*(1-t)+.012*Math.sin(t*8+k)*t:0),y-(wheat?.035*T.MathUtils.smoothstep(t,.50,1):0)-flow*(k>=2?.292+d*.029:d<0?.259:.196)-(d<0&&i===line.length-1?.017:0)+(layered?.044*d*t*t*Math.sin(k*.94+.87):0),z-tuck-(zoe&&k>=2?.050*flow:0)+(layered?.019*d*t*Math.sin(3*k+3*t):0));
     });
     const path=new T.CatmullRomCurve3(points),p=[],rgb=[],idx=[],n=fine?23:27,m=fine?10:18;
     for(let i=0;i<=n;i++){
      const t=i/n,pt=path.getPoint(t),tan=path.getTangent(t);
      const across=new T.Vector3(tan.y,-tan.x,0).normalize(),surface=new T.Vector3().crossVectors(tan,across).normalize();
      const rootWidth=.17+.83*T.MathUtils.smoothstep(t,0,.19);
      const w=(fine?(.011+.003*Math.sin(t*14+k)):wheat?(.040+.007*Math.sin(t*8+k))*(k===0?.62+.38*T.MathUtils.smoothstep(t,.29,.61):1):layered?.038+.010*Math.sin(t*8+k):.059+.016*Math.sin(t*Math.PI))*rootWidth*(1-.98*Math.max(0,(t-.83)/.17)**2);
      const spread=(fine?.006+.004*Math.sin(t*Math.PI):wheat?.017+.012*Math.sin(t*Math.PI):layered?.023+.016*Math.sin(t*Math.PI):.029+.024*Math.sin(t*Math.PI))*(1-.96*Math.max(0,(t-.87)/.13)**2);
      for(let j=0;j<=m;j++){
       const a=j/m*Math.PI*2,ridge=Math.cos(4*a+t*9);
       const q=pt.clone().addScaledVector(across,Math.cos(a)*w).addScaledVector(surface,Math.sin(a)*spread*(1+(wheat?.18:.10)*ridge));
       if(zoe&&k<3){
        // Widen the side locks, not the center part or the roots.
        const f=T.MathUtils.smoothstep(t,.19,.43),near=T.MathUtils.smoothstep(q.y,-.34,-.22)*(1-T.MathUtils.smoothstep(q.y,.14,.22));
        q.x+=d*.015*f;
        if(q.z>-.065&&near>0&&t>.24&&Math.abs(q.x)>.150){
         // Find the outside of the head's cheek/temple section in X;
         // keep the nearest edge of the strand out of the skin, including
         // at quarter turns where a front-only offset would show triangles.
         let low=Math.abs(q.x),high=.319;
         for(let h=0;h<12;h++){
          const x=(low+high)*.5;
          if(faceFront(x,q.y,'pony')>Math.max(.009,q.z-.009))low=x;else high=x;
         }
         q.x=d*(Math.abs(q.x)+Math.max(0,high+.005-Math.abs(q.x))*near);
        }
       }else if((layered&&k<3||frontLock)&&t>.23&&q.y>-.235&&q.z>0){
        // Keep the outer face-framing pieces out of cheeks and off the eyes.
        q.x=d*Math.max(Math.abs(q.x),.174+.052*Math.max(0,1-Math.abs(q.y-.055)/.28));
        if(Math.abs(q.x)<.285)q.z=Math.max(q.z,faceFront(q.x,q.y,'waves')+.014);
       }else if(!zoe&&!layered&&!wheat&&k===0&&t<.75&&q.z>0)q.z=Math.max(q.z,faceFront(q.x,q.y,'waves')+.005);
       if(frontLock&&q.y<-.11){
        const drape=T.MathUtils.smoothstep(-q.y,.11,.59);
        q.x+=d*.036*drape;
        q.z+=(fine?.078:.071+.022*k)*drape;
       }
       if(wheat&&k===0&&q.y<.105&&q.y>-.18&&q.z>0){
        q.x=d*Math.max(.193,Math.abs(q.x)-.021*Math.sin(Math.PI*T.MathUtils.smoothstep(-q.y,-.105,.18)));
       }
       // No forward lock may cross the open forehead. The transition
       // from crown to temple is part of the silhouette, not a fringe.
       if(wheat&&q.z>.085&&q.y>.092&&q.y<.245){
        const frontEdge=.148+.043*(1-T.MathUtils.smoothstep(q.y,.10,.245));
        q.x=d*Math.max(Math.abs(q.x),frontEdge);
       }
       p.push(q.x,q.y,q.z);tint(rgb,t,ridge,fine?.37+.41*Math.cos(a+t*3+k*.65):k<2?.5+.34*Math.cos(a+t*1.8):.06);
       if(i<n&&j<m){const k=i*(m+1)+j,h=k+m+1;idx.push(k,k+1,h,k+1,h+1,h);}
      }
     }
     const lock=mesh((zoe?'Zoe long S-wave lock ':layered?'Bailey caramel-layered S-wave lock ':wheat?(fine?'Bailey fine honey strand ':'Bailey long wheat-blonde lock '):'Bailey flowing honey-blonde lock ')+d+':'+k,p,rgb,idx);
     if(wheat){
      const rest=lock.geometry,position=rest.attributes.position.clone();
      for(let i=0;i<=n;i++){
       const t=i/n,w=T.MathUtils.smoothstep(t,.39,.94),wrap=Math.sin(w*Math.PI*.56);
       for(let j=0;j<=m;j++){
        const at=i*(m+1)+j;
        position.setXYZ(at,position.getX(at)+d*(frontLock?.059+.008*Math.min(k,2):.015)*wrap,
          position.getY(at)+(frontLock?.036:.015)*w,position.getZ(at)+(frontLock?.158+.059*Math.min(k,2):.036)*wrap);
       }
      }
      const base=rest.attributes.position.array.slice(),target=position.array.slice();
      // The software renderer reads base attributes directly. Update the
      // real vertices so the same hair motion is visible in both renderers.
      lock.userData.readingMotion={base,target,d,n,m,last:-1};
      readingLocks.push(lock);
     }
    });
   }
  }else if(c==='braids'){
   for(const d of [-1,1])for(let i=0;i<4;i++){
    const x=d*(.092+i*.048),z=-.245+i*.036;
    for(let j=0;j<11;j++){
     const t=j/10,w=(.043-.011*t)*(1+((i+j)%2)*.1);
     b(j,[x*(.65+.53*Math.sin(t*1.8))+d*.011*Math.sin(j*2.4),.235-t*(.61-.047*i),z-.049*Math.sin(t*2.2)], [w,.050,w*.90],(j%2?.24:-.24)*d);
    }
   }
  }else if(c==='bob'){
   // A stronger sweeping part and softly rolled chin-length edge, as in the
   // lilac portrait. Flat rooted tresses describe one silhouette, not sticks.
   for(const d of [-1,1])for(let i=0;i<5;i++){
    const a=d*(1.02+i*.47), x=.249*Math.sin(a),z=.227*Math.cos(a)-.020;
    b(i,[x*.78,.161,z*.78],[.094,.148,.086],d*.20);
    b(i+1,[x*1.04,-.014-i*.003,z],[.089,.180,.081],d*(.22-.027*i));
    b(i,[x*.97,-.147-i*.005,z-.008],[.085,.091,.082],-d*.25);
   }
   b(0,[-.111,.235,.162],[.107,.145,.054],-.59);
   b(1,[.042,.229,.185],[.091,.130,.055],-.62);
   b(2,[.125,.196,.175],[.069,.128,.048],.30);
  }else{
   const wavy=c==='waves';
   for(let i=0;i<11;i++){
    const a=1.0+i*(Math.PI*2-2.0)/10, x=.235*Math.sin(a), z=.222*Math.cos(a)-.023;
    const outside=Math.abs(Math.sin(a)), y=.011+.037*Math.cos(a);
    b(i,[x*.90,.153,z*.91],[.078,.143,.068],.20*Math.sin(a));
    b(i,[x*1.10,y,z],[.073,wavy?.172:.139,.069],wavy?.26*Math.sin(i*2.43):.11*Math.sin(a));
    if(wavy){
     b(i,[x*1.19,-.159+(i%3)*.018,z-.026],[.071,.130,.064],-.25*Math.sin(i*2.43));
     b(i,[x*1.05,-.281+(i%3)*.015,z-.039],[.054,.089,.056],.24*Math.sin(i*2.43));
    }else b(i,[x*1.02,-.060-.048*(1-outside),z],[.069,.082,.064],.12*Math.sin(a));
   }
  }
  g.traverse(o=>{if(o.isMesh){o.castShadow=portrait;o.userData.softWarmToy=portrait;o.userData.claySurface=true;}});
  return cuts[portrait?'zoePortrait':c]=g;
 }
 function preservePigment(o,profile,base){
  const donor=o.material?.userData.hairDonor,a=o.geometry?.attributes.color;
  if(!donor||!a)return;
  let original=authoredColor.get(o.geometry);
  if(!original){
   const source=a.array.slice(),neutral=source.slice();
   const reference={blond:.273,waves:.251,pony:.90}[donor];
   for(let i=0;i<source.length;i+=3){
    const y=source[i]*.2126+source[i+1]*.7152+source[i+2]*.0722;
    const shade=Math.max(.66,Math.min(1.24,.89+.22*(y/reference-1)));
    neutral[i]=neutral[i+1]=neutral[i+2]=shade;
   }
   original={source,neutral,initial:donor==='pony'?0x14151a:0xffffff,profile:null};
   authoredColor.set(o.geometry,original);
  }
  if(original.profile!==profile.id){
   a.array.set(profile.id===donor?original.source:original.neutral);a.needsUpdate=true;
   original.profile=profile.id;
  }
  if(profile.id===donor)o.material.color.setHex(original.initial);
  else o.material.color.copy(base);
  o.userData.softPaintMultiply=profile.id!==donor||donor==='pony';
 }
 function set(c,p){
  const portrait=p.id==='pony'&&c==='ponytail',key=portrait?'zoePortrait':c;
  if(!cuts[key])makeCut(c,portrait);
  for(const [id,mesh] of Object.entries(cuts))mesh.visible=id===key;
  ponySwing=ponies[key];
  hair.color.setHex(p.id==='waves'&&c==='baileyLayers'?0xa98560:p.pigment);capMat.color.copy(hair.color);if(portrait)portraitTailFinish?.color.copy(hair.color);
  if(c==='sukiPony'||c==='frenchCurls'||c==='taper'||c==='curlyPuffs'||c==='coils')cuts[key].traverse(o=>{if(o.material?.userData.followCamperPigment)o.material.color.copy(hair.color);});
  const black=p.id==='pony';
  hairHi.color.copy(hair.color).multiplyScalar(black?1.19:1.22);hairLow.color.copy(hair.color).multiplyScalar(.82);
  const satin=m=>{
   Object.assign(m,CAMPER_HAIR);
   m.specularColor.setHex(0xd8e2fa);m.userData.zoeFinish='satin';return m;
  };
  for(const m of [hair,hairHi,hairLow,capMat,portraitTailFinish].filter(Boolean))satin(m);
  cuts[key].traverse(o=>{
   if(!o.isMesh||!o.material||o.material===cream||/elastic|bead|accessory/i.test(o.name))return;
   const m=o.material;
   if(m.isMeshPhysicalMaterial)satin(m);
   else{
    const upgraded=new T.MeshPhysicalMaterial();
    T.MeshStandardMaterial.prototype.copy.call(upgraded,m);
    upgraded.defines={...upgraded.defines,STANDARD:'',PHYSICAL:''};
    o.material=satin(upgraded);
   }
   preservePigment(o,p,hair.color);
   if(c==='coils'){o.material.roughness=.81;o.material.clearcoat=.14;}
   if(c==='curlyPuffs'&&o.name==='London soft curly puff'){o.material.roughness=.80;o.material.clearcoat=.10;}
  });
  if(portrait&&!flutedCap){
   flutedCap=baseCap.clone();const p=flutedCap.attributes.position;
   const cols=baseCap.userData.capCols,rows=baseCap.userData.capRows;
   for(let i=0;i<p.count;i++){
    const row=Math.floor(i/(cols+1))/rows,j=i%(cols+1),a=j/cols*Math.PI*2;
    const flute=(.48+.52*Math.cos(a*12+row*2.25))**2*.018*Math.sin(row*Math.PI*.94)**.65;
    p.setXYZ(i,p.getX(i)*(1+flute*3.2),p.getY(i)+flute*(1-row*.85),p.getZ(i)*(1+flute*3.2));
   }
   flutedCap.computeVertexNormals();
   const normals=flutedCap.attributes.normal,a=new T.Vector3(),b=new T.Vector3();
   for(let i=0;i<=rows;i++){const l=i*(cols+1),r=l+cols;a.fromBufferAttribute(normals,l).add(b.fromBufferAttribute(normals,r)).normalize();for(const k of [l,r])normals.setXYZ(k,a.x,a.y,a.z);}
  }
  cap.geometry=portrait?flutedCap:baseCap;
  cap.visible=c!=='pixie'&&c!=='sukiPony'&&c!=='frenchCurls'&&c!=='taper'&&c!=='curlyPuffs'&&c!=='honeyWaves'&&c!=='baileyLayers'&&c!=='baileyWheat'&&c!=='zoeWaves'&&c!=='cedarToss'&&c!=='coils';cap.scale.setScalar(c==='curlPony'?.92:c==='frizz'?.87:c==='taper'?.89:1);cap.position.y=c==='frizz'?-.012:0;crop.visible=false;tail.visible=false;
  hoops.visible=!!p.hoops;frames.visible=!!p.glasses;band.visible=!!p.bandana;trim.visible=false;
 }
 for(const g of [frames,band,trim,hoops]){g.visible=false;g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.userData.claySurface=true;}});}
 const aPoint=new T.Vector3(),bPoint=new T.Vector3(),down=new T.Vector3(),hinge=new T.Vector3(),hanging=new T.Vector3();
 const hairToBody=new T.Matrix4(),bodyToHair=new T.Matrix4(),worldToHair=new T.Matrix4();
 function poseReading(amount,{drop=0,torso=null,chair=null,organic=false}={}){
  for(const lock of readingLocks){
   const q=lock.userData.readingMotion,attr=lock.geometry.attributes.position;
   if(!amount&&!q.last)continue;
   lock.updateWorldMatrix(true,false);
   if(torso){torso.updateWorldMatrix(true,false);hairToBody.copy(torso.matrixWorld).invert().multiply(lock.matrixWorld);bodyToHair.copy(hairToBody).invert();}
   worldToHair.copy(lock.matrixWorld).invert();
   down.set(0,-1,0).transformDirection(worldToHair);
   const sweep=organic&&lock.name.startsWith('Bailey continuous crown-to-length');
   const rootRow=Math.round(q.n*.36),h0=rootRow*(q.m+1)*3,h1=h0+(q.m>>1)*3;
   hinge.fromArray(q.base,h0).lerp(bPoint.fromArray(q.base,h1),.5);
   for(let row=0;row<=q.n;row++){
    for(let i=0;i<=q.m;i++){
     const t=sweep?i/q.m:row/q.n,w=T.MathUtils.smoothstep(t,organic?.32:.40,1);
     const index=row*(q.m+1)+i,j=index*3;
     aPoint.fromArray(q.base,j);bPoint.fromArray(q.target,j);aPoint.lerp(bPoint,amount);
     if(drop&&w>0){
      if(sweep)hinge.fromArray(q.base,(row*(q.m+1)+Math.round(q.m*.34))*3);
      else if(q.curtain)hinge.fromArray(q.base,h0+i*3);
      const travel=Math.max(0,hinge.y-aPoint.y);
      hanging.copy(hinge).addScaledVector(down,travel);
      hanging.x+=q.d*(.021+.033*w)+(q.curtain?0:.014)*Math.sin(i/q.m*2*Math.PI);
      hanging.z+=(q.curtain?0:.014)*Math.cos(i/q.m*2*Math.PI);
      aPoint.lerp(hanging,Math.min(1,drop)*w*(organic?.67:.86));
     }
     if(torso&&w>.001){
      bPoint.copy(aPoint).applyMatrix4(hairToBody);
      const atShoulder=T.MathUtils.smoothstep(bPoint.y,.86,.99)*(1-T.MathUtils.smoothstep(bPoint.y,1.39,1.52));
      if(bPoint.z>-.12&&Math.abs(bPoint.x)<.42){
       const front=.204*Math.sqrt(Math.max(0,1-(bPoint.x/.395)**2))+.049;
       if(bPoint.z<front){
        bPoint.z+=(front-bPoint.z)*atShoulder*T.MathUtils.smoothstep(w,0,.75)*(organic?.73:1);
        aPoint.copy(bPoint).applyMatrix4(bodyToHair);
       }
      }
     }
     if(torso&&(chair||drop>.001)&&w>.01){
      bPoint.copy(aPoint).applyMatrix4(lock.matrixWorld);
      let changed=false;
      if(drop>.001&&bPoint.y<.040){bPoint.y=.040;bPoint.z+=.075*w;changed=true;}
      if(chair){
       const railY=.820*.435/.38, railZ=chair.z-.318;
       if(Math.abs(bPoint.x-chair.x)<.335&&Math.abs(bPoint.y-railY)<.067&&bPoint.z>railZ-.075&&bPoint.z<railZ+.048){
        bPoint.z=railZ+.048;changed=true;
       }
      }
      if(changed)aPoint.copy(bPoint).applyMatrix4(worldToHair);
     }
     attr.setXYZ(index,aPoint.x,aPoint.y,aPoint.z);
    }
   }
   q.last=amount;attr.needsUpdate=true;lock.geometry.computeVertexNormals();lock.geometry.computeBoundingSphere();
  }
 }
 return {set,poseReading,poseTail:(roll,pitch,yaw=0)=>{if(ponySwing){if(Array.isArray(ponySwing)){ponySwing.forEach((p,i)=>{p.rotation.set(pitch*.47, yaw*.32,roll*.63+(i?1:-1)*pitch*.21);});}else ponySwing.rotation.set(pitch,yaw,roll);}}};
}
