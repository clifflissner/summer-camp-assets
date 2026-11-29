/** Original overalls and broad, wrist-free gestures on the established Realm rig. */
export function tailor(T,{body,head,arms,legs,skin=0xd2a084,teamColor=0xb52424}){
 const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.94});
 const shade=(c,t)=>mat(new T.Color(skin).lerp(new T.Color(c),t));
 const group=(p,name)=>{const g=new T.Group();g.name=name;p.add(g);return g;};
 const fit=group(body,'Tailored outfit'),hair=group(head,'Sculpted hair'),face=group(head,'Matte expression');
 for(const o of body.children)if(o!==fit&&(o.isMesh||o.name==='Default drawstring bag'))o.visible=false;
 for(const o of head.children)if(o.name?.startsWith('Avatar hairstyle:')||o.name==='Original illustrated face')o.visible=false;
 for(const a of arms)if(a.children[0]?.isMesh)a.children[0].visible=false;
 for(const {boot} of legs)for(const o of boot.children)o.visible=false;
 const sphere=new T.SphereGeometry(1,9,6),small=new T.SphereGeometry(1,6,4),cube=new T.BoxGeometry(1,1,1);
 const add=(p,g,m,name='')=>{const o=new T.Mesh(g,m);o.name=name;p.add(o);return o;};
 const stamp=(g)=>(p,m,x,y,z,w,h,d,r=0)=>{const o=add(p,g,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=r;return o;};
 const ball=stamp(sphere),dot=stamp(small),box=stamp(cube);
 const line=(p,m,coords,r=.004)=>add(p,new T.TubeGeometry(new T.CatmullRomCurve3(coords.map(c=>new T.Vector3(...c))),coords.length*2,r,4),m);
 function rings(p,m,rows,{start=0,end=2*Math.PI,n=14,power=1,cap=false,name=''}={}){
  const v=[],ix=[],q=n+1;
  for(const [y,x,z,d=0] of rows)for(let i=0;i<=n;i++){const a=start+(end-start)*i/n,u=Math.sin(a),b=Math.cos(a);v.push(x*Math.sign(u)*Math.abs(u)**power,y,d+z*Math.sign(b)*Math.abs(b)**power);}
  for(let k=0;k<rows.length-1;k++)for(let i=0;i<n;i++){const a=k*q+i,b=a+q;ix.push(a,a+1,b+1,a,b+1,b);}
  if(cap)for(const k of [0,rows.length-1]){
   const d=v.length/3;v.push(0,rows[k][0],rows[k][3]??0);
   for(let i=0;i<n;i++)k===0?ix.push(d,k*q+i+1,k*q+i):ix.push(d,k*q+i,k*q+i+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return add(p,g,m,name);
 }
 const team=mat(teamColor),skinM=mat(skin);skinM.emissive.copy(skinM.color).multiplyScalar(.16);
 rings(fit,team,[[.808,.174,.116],[.93,.197,.139],[1.06,.211,.151],[1.17,.214,.146],[1.226,.174,.128],[1.258,.111,.091]],{cap:true,name:'Team shirt'});
 ball(fit,skinM,0,1.306,-.001,.075,.086,.062);
 for(const [i,a] of arms.entries()){const s=i===0?-1:1;ball(a,team,s*.016,-.057,0,.077,.090,.078,-s*.08);ball(a,skinM,s*.027,-.135,.005,.053,.047,.052);}
 function expression({freckles=false,brow=0x54362a,iris=0x584232,w=.030,curve=.075}={}){
  const rim=shade(0x36241c,.75),paper=shade(0xe8cca1,.65),black=mat(0x352821),eye=mat(iris),br=mat(brow),lips=shade(0x773c3f,.70),cheek=shade(0xbc7265,.21);
  const speck=shade(0x744733,.53);
  for(const s of [-1,1]){
   ball(face,rim,s*.084,.013,.202,w,.018,.010,-s*.07);
   ball(face,paper,s*.084,.013,.210,w*.87,.012,.008,-s*.07);
   ball(face,eye,s*.085,.014,.216,.013,.013,.006);
   dot(face,black,s*.085,.014,.221,.008,.009,.003);
   line(face,br,[[s*.056,.054,.201],[s*.082,.060,.206],[s*.108,.052,.204]],.0047);
   ball(face,cheek,s*.114,-.031,.195,.036,.010,.006,s*.09);
   if(freckles)for(const [x,y,z] of [[.067,-.014,.211],[.077,-.022,.213],[.090,-.013,.212],[.100,-.023,.210],[.119,-.014,.203],[.131,-.025,.200]])dot(face,speck,s*x,y,z,.0035,.003,.0027);
  }
  ball(face,skinM,0,-.025,.203,.022,.021,.021);
  line(face,lips,[[-.034,-.066,.208],[-.017,-curve,.216],[.005,-curve-.003,.217],[.020,-curve+.001,.215],[.033,-.066,.207]],.0038);
 }
 function bootSole(p,m,power=.78){
  return rings(p,m,[[-.027,.076,.108,.023],[-.023,.084,.118,.025],[-.014,.086,.121,.025],[-.002,.085,.119,.025],[.009,.079,.114,.024]],{cap:true,power,name:'Rounded molded outsole'});
 }
 return {mat,group,ball,dot,box,line,rings,expression,bootSole,fit,hair,face,team,skinM};
}
export function dressMeadow(T,rig){
 const {mat,group,ball,dot,box,line,rings,expression,bootSole,fit,hair}=tailor(T,rig);
 const denim=mat(0x726d89),mid=mat(0x847f96),light=mat(0xa69db1),edge=mat(0x56536a),thread=mat(0xbcb1bb),brass=mat(0xbda16c);
 const leather=mat(0x795847),ochre=mat(0xb08558),paint=mat(0xc79875),dark=mat(0x332f38),shoe=mat(0x564e5e),toe=mat(0x685f70);
 rings(fit,denim,[[.790,.183,.128],[.835,.193,.140],[.897,.187,.145],[.945,.180,.142]],{cap:true});
 const bib=group(fit,'Rounded bib with patch pocket and brass loops');
 ball(bib,edge,0,1.014,.135,.146,.137,.035);ball(bib,mid,0,1.021,.153,.138,.121,.034);
 box(bib,edge,0,1.005,.183,.133,.079,.013);ball(bib,denim,0,1.002,.192,.063,.037,.013);
 line(bib,light,[[-.058,1.040,.194],[0,1.042,.206],[.058,1.040,.194]],.0048);
 for(const s of [-1,1]){
  line(fit,denim,[[s*.106,1.07,.168],[s*.124,1.148,.148],[s*.137,1.227,.106],[s*.130,1.253,.001],[s*.122,1.213,-.093],[s*.145,1.084,-.140]],.024);
  line(fit,light,[[s*.121,1.101,.162],[s*.134,1.188,.126],[s*.147,1.235,.072]],.004);
  dot(fit,brass,s*.104,1.092,.185,.015,.013,.006);
 }
 ball(bib,paint,-.033,1.008,.206,.009,.006,.003);ball(bib,ochre,.034,.992,.207,.012,.007,.003);
 const pouch=group(fit,'Side paint pouch with tucked brush');pouch.position.set(-.167,.862,-.042);pouch.rotation.y=-1.14;
 ball(pouch,leather,0,0,.004,.072,.085,.045);ball(pouch,ochre,0,.022,.027,.070,.053,.032);
 line(pouch,brass,[[-.042,.010,.051],[0,-.002,.060],[.045,.008,.048]],.004);
 line(pouch,leather,[[.029,.04,.028],[.043,.107,.025],[.048,.134,.023]],.008);
 ball(pouch,dark,.049,.137,.022,.011,.016,.010);
 for(const {boot,thigh,shin,s} of rig.legs){
  thigh.material=denim;shin.material=denim;
  rings(thigh,mid,[[-.48,.49,.49],[-.25,.53,.52],[.05,.52,.55],[.43,.43,.47]],{power:.77,n:10,cap:true});
  line(thigh,thread,[[s*.46,-.36,.35],[s*.48,-.08,.37],[s*.46,.23,.36]],.018);
  rings(shin,edge,[[.24,.50,.48],[.43,.53,.52]],{power:.70,n:10});
  bootSole(boot,dark);
  rings(boot,shoe,[[.006,.079,.115,.025],[.023,.079,.115,.026],[.046,.074,.106,.026],[.074,.058,.074,-.013],[.104,.055,.048,-.037]],{cap:true,power:.83});
  ball(boot,toe,0,.039,.077,.073,.026,.062);
  for(const z of [-.003,.022,.047])line(boot,thread,[[-.037,.065,z],[0,.073,z+.013],[.038,.066,z]],.0038);
 }
 const copper=mat(0x895446),ash=mat(0xa46b54),low=mat(0x71493d);
 ball(hair,low,0,.093,-.079,.238,.196,.170);
 ball(hair,copper,-.032,.173,-.096,.239,.151,.159,-.12);
 ball(hair,ash,-.073,.181,.097,.193,.067,.111,.26);
 ball(hair,copper,-.158,.131,.145,.107,.043,.079,.41);
 // A single jaw-length silhouette curves behind the exposed ear, without loose temple locks.
 ball(hair,low,-.189,.023,-.103,.092,.168,.111,-.10);
 ball(hair,copper,-.170,-.074,-.116,.101,.118,.098,-.38);
 ball(hair,copper,-.204,-.062,-.056,.055,.094,.064,-.34);
 line(hair,ash,[[-.239,.052,-.099],[-.244,.013,-.103],[-.237,-.055,-.101],[-.198,-.121,-.098]],.005);
 ball(hair,ash,.180,.123,.036,.077,.074,.111,-.61);
 ball(hair,copper,.188,.017,-.105,.077,.121,.108,-.11);
 ball(hair,low,.150,-.059,-.135,.098,.103,.091,.19);
 line(hair,ash,[[-.152,.192,.178],[-.104,.242,.147],[-.015,.263,.072],[.090,.230,-.007]],.0045);
 dot(hair,brass,.217,.044,.025,.013,.010,.006);
 expression({freckles:true,brow:0x805141,iris:0x51482f,w:.030,curve:.078});
 return fit;
}
