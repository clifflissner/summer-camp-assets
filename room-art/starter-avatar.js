import {makeSalonHair} from './salon-hair-shapes.js?v=distinct-cuts1';
import {bindLongHairLength} from './long-hair-length.js';
import {fittedLongHair,fittedLongBangs} from './fitted-long-hair.js?v=long-finish1';
/** One original starter, built on the same runtime joints used on the trail. */
import {addAthleticPrint} from './starter-print.js?v=96-clear-straps';
import {tailor} from './meadow-avatar.js?v=roster-polish1';

export const STARTER_PROFILE=Object.freeze({
 id:'starter-one',publicId:'starter-one',label:'Starter',skin:0x875038,hair:0x462c25,
 hairStyle:'side-sweep',faceStyle:2,proofStyle:'starter-one'
});
export const DEFAULT_STARTER_PROFILE=Object.freeze({
 id:'starter-default',publicId:'starter-default',label:'Starter',skin:0xa36749,hair:0x3c2a23,
 hairStyle:'short',faceStyle:2,starterVariant:'short'
});
const print=(text,ink,lines=[text])=>Object.freeze({text,ink,lines:Object.freeze(lines)});
export const STARTER_TEAMS=Object.freeze([
 {id:'tan',label:'Tan',color:0xb52424,front:print('YES WE CAN',0x110d11,['YES WE','CAN']),back:print('GO TAN',0x110d11)},
 {id:'white',label:'White',color:0xf4f3ea,front:print('WE’VE GOT THE MIGHT',0x23202a,['WE’VE GOT','THE MIGHT']),back:print('GO WHITE',0x23202a)},
 {id:'neutral',label:'Neutral',color:0xe98ba9,front:print('NEUTRAL',0x171218),back:null},
 {id:'hunters',label:'Hunters',color:0x211e24,front:print('HUNTER',0xffd449),back:null}
].map(Object.freeze));
const teeRows=[[.785,.202,.141],[.802,.215,.148],[.835,.219,.152],[.905,.224,.158],[1.025,.228,.167],[1.140,.227,.170],[1.191,.207,.158],[1.229,.174,.132],[1.260,.125,.091],[1.277,.088,.077]];
export function dressStarter(T,rig){
 const {body,head,arms,legs,skin,teamColor,starterVariant,starterNeutralPreview,starterHair,starterHatColor,starterHairLengthPct,starterHairBangs,starterEyeColor,hairColor,townWardrobe,townPants,elbows,chibiStarter,softwarePortraitHead,fittedHairPrototype,townFace}=rig;
 const {mat,group,rings,line,bootSole,fit,hair,face,skinM}=tailor(T,rig);
 const team=starterNeutralPreview?{id:'preview',color:teamColor,front:null,back:null}:STARTER_TEAMS.find(t=>t.color===teamColor)??STARTER_TEAMS[0];
 const fabric=mat(team.color),shirtHem=mat(new T.Color(team.color).multiplyScalar(.83));
 const blackKit=team.id==='hunters',short=starterVariant==='short';
 const modern=Boolean(townWardrobe),longSleeves=['guard','farmer','hoodie','market'].includes(townWardrobe);
 const pantsColor=new T.Color(townPants??0x394650);
 const pants=mat(modern?pantsColor:blackKit?0x25242a:0x45444d),cuffs=mat(modern?pantsColor.clone().multiplyScalar(.76):blackKit?0x211f24:0x3f3d45),thread=mat(modern?pantsColor.clone().multiplyScalar(1.32):blackKit?0x36333b:0x55545e),lace=mat(blackKit?0x39343d:0xd4ccb9);
 const sole=mat(blackKit?0x171519:0x302a2b),soleEdge=mat(blackKit?0x231f26:short?0xe7e5df:0x695b50),shoe=mat(blackKit?0x26242a:short?0x254051:0x797169),toe=mat(blackKit?0x2d2b32:short?0x30586d:0xaaa08a);
 const dark=mat(0x432a26),brown=mat(0x604033),warm=mat(0x704b3b);
 const ox=mat(0x472923),liner=mat(0x552b2d),rose=mat(0xc9887e),lip=mat(0x984c52),eyeWhite=mat(0xfff3dd),eyeHazel=mat(0x85502e),eyeDepth=mat(0x302023),gleam=mat(0xfff5e3);
 const tint=(v,t)=>mat(new T.Color(skin).lerp(new T.Color(v),t));
 const cheek=tint(0xc76a60,.29),rise=tint(0xbd856b,.19),ear=tint(0x723a35,.27);
 for(const m of [skinM,cheek,rise,ear])m.emissive.copy(m.color).multiplyScalar(.18);
 const smooth=new T.SphereGeometry(1,24,16),small=new T.SphereGeometry(1,12,9);
 const ell=(p,m,x,y,z,a,b,c,r=0,geo=smooth)=>{
  const q=new T.Mesh(geo,m);q.position.set(x,y,z);q.scale.set(a,b,c);q.rotation.z=r;p.add(q);return q;
 };
 for(const n of [...fit.children])n.visible=false;
 for(const q of head.children)if(q.name==='Rounded avatar head'||q.isMesh&&!q.name)q.visible=false;
 for(const a of arms)for(const o of a.children)if(o.isMesh)o.visible=false;
 head.scale.set(chibiStarter?1.12*.94:1,chibiStarter?1.08*.94:1,chibiStarter?1.10*.94:1);
 if(chibiStarter)head.position.y-=.055; // Keep the smaller head seated on its existing neck.
 const shirtRows=short?teeRows.map(([y,x,z])=>[y+(chibiStarter?.078*Math.max(0,(1.05-y)/.265):0),x,z*(1-.085*Math.max(0,1-Math.abs(y-1.075)/.19))]):teeRows;
 const tee=group(fit,'Simple crew tee');
 rings(tee,fabric,shirtRows,{n:24,power:.86,cap:true,name:'Team shirt'});
 rings(tee,shirtHem,[[1.261,.085,.079],[1.277,.088,.079],[1.287,.083,.075]],{n:20,power:.90});
 ell(tee,skinM,0,1.313,0,.068,.085,.063);
 // Black lettering on red gets a very thin warm edge for small-screen contrast.
 if(team.id==='tan'){addAthleticPrint(T,tee,team.front,true,shirtRows,0xe8b086);addAthleticPrint(T,tee,team.back,false,shirtRows,0xe8b086);}
 addAthleticPrint(T,tee,team.front,true,shirtRows);addAthleticPrint(T,tee,team.back,false,shirtRows);
 if(modern){
  const wardrobe=group(tee,'Modern town wardrobe: '+townWardrobe);
  const color=new T.Color(teamColor),detail=mat(color.clone().multiplyScalar(.69)),trim=mat(color.clone().multiplyScalar(1.40)),fog=mat(0xc1bbb0);
  if(townWardrobe==='hoodie'){
   // Hood rests behind the collar; nothing wraps or hangs across the neck.
   ell(wardrobe,detail,0,1.219,-.105,.121,.109,.082,0,small).name='Hood folded on back';
   ell(wardrobe,fabric,0,1.175,-.139,.094,.082,.062,0,small);
   line(wardrobe,trim,[[-.090,1.105,.152],[-.064,1.028,.169],[-.054,.990,.170],[.054,.990,.170],[.064,1.028,.169],[.090,1.105,.152]],.008).name='Hoodie pouch seam';
   for(const x of [-.039,.039])line(wardrobe,fog,[[x,1.232,.119],[x*1.11,1.181,.153],[x*1.45,1.152,.160]],.005);
  }else if(townWardrobe==='baker'){
   const linen=mat(0xcca980),binding=mat(0x8d674a);
   rings(wardrobe,linen,[[.831,.179,.146],[.982,.165,.175],[1.091,.131,.176],[1.205,.102,.155]],
     {start:-1.39,end:1.39,n:22,name:'Jen linen bib apron'});
   for(const side of [-1,1])line(wardrobe,binding,[[side*.073,1.207,.138],[side*.075,1.254,.100],[side*.080,1.265,.014],
      [side*.091,1.237,-.095],[side*.121,1.119,-.161]],.015);
   line(wardrobe,binding,[[-.094,1.010,.156],[-.055,.981,.179],[0,.977,.183],[.050,.978,.178],[.092,1.001,.154]],.007).name='Apron pocket seam';
  }else if(townWardrobe==='market'){
   const cream=mat(0xe3d6c2),binding=mat(0xd0b58d),gold=mat(0xdabb7b);
   rings(wardrobe,cream,[[.868,.172,.147],[1.018,.175,.179],[1.13,.151,.185],[1.216,.106,.158]],{start:-.65,end:.65,n:16,name:'Lisa cream top'});
   for(const side of [-1,1])line(wardrobe,binding,[[side*.084,1.220,.128],[side*.115,1.124,.170],[side*.113,1.020,.173],[side*.096,.883,.147]],.013).name='Cardigan trim';
   line(wardrobe,gold,[[-.057,1.237,.126],[-.026,1.207,.161],[.004,1.201,.177],[.049,1.232,.144]],.0045).name='Delicate necklace';
  }else if(townWardrobe==='guard'){
   line(wardrobe,fog,[[0,.865,.149],[0,.995,.166],[0,1.129,.182],[0,1.216,.149]],.006).name='Guard jacket zipper';
   ell(wardrobe,mat(0xc2a756),-.087,1.133,.167,.030,.032,.008,.07,small).name='Guard jacket badge';
   for(const x of [-.102,.102])line(wardrobe,trim,[[x*.72,1.020,.167],[x,.993,.155],[x*1.36,.975,.144]],.007);
  }else if(townWardrobe==='farmer'){
   line(wardrobe,detail,[[0,.864,.156],[0,1.029,.173],[0,1.163,.181],[0,1.225,.143]],.007).name='Farmer canvas overshirt placket';
   for(const x of [-.089,.089]){
    line(wardrobe,trim,[[x-.034,1.132,.171],[x-.029,1.068,.168],[x+.023,1.068,.172],[x+.036,1.132,.171]],.006).name='Farmer utility pockets';
    ell(wardrobe,mat(0xa58750),x,1.122,.172,.008,.008,.007,0,small);
   }
  }else{
   line(wardrobe,trim,[[-.157,1.097,.134],[-.085,1.110,.165],[0,1.114,.176],[.085,1.110,.165],[.157,1.097,.134]],.010).name='Colorblocked modern tee';
  }
  // Fit every front layer to the same shortened crew-shirt surface. The
  // previous apron/cardigan used unrelated ellipses and cut through it.
  // Include the shirt's own row breaks so the cloth cannot bridge inward
  // across the belly between widely spaced design rows.
  const shirtSurface=(x,y)=>{
   if(y<shirtRows[0][0]||y>shirtRows.at(-1)[0])return null;
   let i=1;while(i<shirtRows.length-1&&shirtRows[i][0]<y)i++;
   const a=shirtRows[i-1],b=shirtRows[i],f=(y-a[0])/(b[0]-a[0]);
   const rx=a[1]+(b[1]-a[1])*f,rz=a[2]+(b[2]-a[2])*f;
   return Math.abs(x)<rx?rz*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/rx,2/.86)),.86/2):null;
  };
  for(const name of ['Jen linen bib apron','Lisa cream top']){
   const panel=wardrobe.getObjectByName(name);if(!panel)continue;
   const src=panel.geometry.attributes.position,ys=[...new Set(Array.from({length:src.count},(_,i)=>src.getY(i)))].sort((a,b)=>a-b);
   const lo=ys[0],hi=ys.at(-1),count=src.count/ys.length;
   const levels=[...new Set([...ys,...shirtRows.map(r=>r[0]).filter(y=>y>lo&&y<hi)])].sort((a,b)=>a-b);
   const p=[],ix=[];
   for(const y of levels){
    let j=1;while(j<ys.length-1&&ys[j]<y)j++;
    const f=(y-ys[j-1])/(ys[j]-ys[j-1]);
    for(let k=0;k<count;k++){
     const x=src.getX((j-1)*count+k)*(1-f)+src.getX(j*count+k)*f;
     const z=shirtSurface(x,y);p.push(x,y,z===null?src.getZ((j-1)*count+k)*(1-f)+src.getZ(j*count+k)*f:z+.018);
    }
   }
   for(let j=0;j<levels.length-1;j++)for(let k=0;k<count-1;k++){const a=j*count+k,b=a+count;ix.push(a,a+1,b+1,a,b+1,b);}
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();panel.geometry.dispose();panel.geometry=g;panel.userData.softStarterSurface=true;
  }
  wardrobe.traverse(o=>{
   const p=o.geometry?.attributes.position;if(!p||['Jen linen bib apron','Lisa cream top'].includes(o.name))return;
   // Details are in wardrobe-local space except the tiny badge/buttons.
   o.updateMatrix();const inv=o.matrix.clone().invert(),v=new T.Vector3();
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(o.matrix);if(v.z<.06)continue;
    const z=shirtSurface(v.x,v.y);if(z!==null&&v.z<z+.024){v.z=z+.024;v.applyMatrix4(inv);p.setXYZ(i,v.x,v.y,v.z);}
   }
   p.needsUpdate=true;o.geometry.computeVertexNormals();o.geometry.computeBoundingSphere();
  });
 }
 for(const [i,a] of arms.entries()){
  const s=i?1:-1;
  // A soft set-in/drop shoulder, with no separate round shoulder cap.
  // The wide top is tucked into the torso; the lower sleeve follows the arm.
  const sleeve=rings(a,fabric,[[-.135,.068,.071],[-.110,.074,.079],[-.067,.078,.084],[-.031,.079,.084],[-.002,.073,.076],[.016,.058,.062]],{n:20,power:.78,cap:true,name:'Relaxed tee sleeve'});
  const p=sleeve.geometry.attributes.position;
  for(let n=0;n<p.count;n++){
   const y=p.getY(n),t=(y+.135)/.151;p.setX(n,p.getX(n)-s*.037*Math.max(0,t)**1.35);
  }
  sleeve.geometry.computeVertexNormals();
  rings(a,shirtHem,[[-.143,.068,.071],[-.130,.069,.073]],{n:20,power:.79,name:'Sleeve hem'});
  if(chibiStarter&&elbows?.[i]){
   const elbow=elbows[i],capsule=(p,name,r,span,x,y)=>{
    const q=new T.Mesh(new T.CapsuleGeometry(r,span,5,12),skinM);
    q.name=name;q.position.set(x,y,.003);p.add(q);return q;
   };
   capsule(a,'Chibi constant-volume upper arm',.044,.100,s*.047,-.178);
   capsule(elbow,'Chibi constant-volume lower arm',.044,.149,0,-.101);
   if(longSleeves){
    rings(a,fabric,[[-.210,.050,.055],[-.150,.068,.069],[-.106,.074,.078]],{cap:true,n:16,name:'Modern long sleeve upper'});
    rings(elbow,fabric,[[-.183,.046,.047],[-.144,.054,.056],[-.056,.055,.058],[.013,.050,.055]],{cap:true,n:16,name:'Modern long sleeve lower'});
    rings(elbow,shirtHem,[[-.189,.047,.048],[-.174,.049,.050]],{n:16,name:'Jacket cuff'});
   }
   // A single open two-prong toy grip. Cant the plane so the opening
   // reads both straight on and in profile; no solid palm behind the hole.
   const grip=group(elbow,'Chibi open C toy grip');
   grip.position.set(s*.002,-.253,.018);
   grip.rotation.y=s*.71;
   const profile=class extends T.Curve{
    getPoint(t,out=new T.Vector3()){
     const angle=(-Math.PI/2+.79)+t*(Math.PI*2-1.58);
     return out.set(.048*Math.cos(angle),.055*Math.sin(angle),0);
    }
   };
   const path=new profile(),arc=new T.Mesh(new T.TubeGeometry(path,18,.016,8,false),skinM);
   arc.name='Chibi open two-prong arc';grip.add(arc);
   for(const t of [0,1]){
    const tip=path.getPoint(t);
    ell(grip,skinM,tip.x,tip.y,0,.016,.016,.016,0,small).name='Rounded C grip tip';
   }
  }else ell(a,skinM,s*.016,-.149,.001,.052,.041,.051);
  if(short&&!chibiStarter){
   // The short Starter has rigid arms rather than legacy dangling elbow children.
   const forearm=rings(a,skinM,[[-.337,.032,.033],[-.311,.032,.032],[-.275,.037,.035],[-.219,.043,.043],[-.162,.046,.047],[-.135,.044,.045]],{n:20,power:.88,cap:true,name:'Starter rigid forearm'});
   forearm.position.set(s*.025,0,.005);
   const hand=group(a,'Starter hand');hand.position.set(s*.027,-.354,.014);
   rings(hand,skinM,[[-.040,.026,.022],[-.030,.037,.030],[-.008,.039,.031],[.010,.034,.027],[.030,.028,.023]],{n:16,power:.69,cap:true,name:'Soft squared palm'});
  }
 }
 // Route the actual worn bag's leather shoulder straps over the jersey.
 // Keeping them on the bag hides both pieces together when equipment changes.
 const bag=body.getObjectByName('Default drawstring bag');
 if(short&&bag){
  const leather=mat(0x533729),stitch=mat(0x947154);
  for(const sign of [-1,1]){
   const straps=group(bag,sign<0?'Left backpack strap':'Right backpack strap');
   const path=[[.108,1.092,-.224],[.132,1.187,-.150],[.135,1.248,-.080],[.132,1.270,-.010],[.133,1.248,.080],[.136,1.204,.139],[.143,1.126,.165],[.143,1.018,.169],[.145,.959,.155]].map(([x,y,z])=>[sign*x,y,z]);
   line(straps,leather,path,.016);
   line(straps,stitch,path.slice(5).map(([x,y,z])=>[x-sign*.005,y,z+.015]),.003);
  }
 }
 const waist=group(fit,'Loose charcoal sweatpants');
 rings(waist,pants,(chibiStarter?[[.711,.145,.103],[.752,.167,.114],[.830,.171,.132],[.875,.166,.119]]:[[.699,.150,.107],[.735,.183,.126],[.798,.183,.133],[.834,.173,.117]]),{n:22,power:.81,cap:true});
 for(const {thigh,shin,boot,s} of legs){
  thigh.material=pants;shin.material=pants;
  rings(thigh,pants,[[-.52,.474,.471],[-.33,.550,.542],[-.04,.588,.562],[.24,.577,.535],[.49,.530,.482]],{n:18,power:.85,cap:true});
  rings(shin,pants,[[-.53,.461,.453],[-.36,.523,.552],[-.05,.540,.551],[.24,.497,.506],[.53,.472,.472]],{n:18,power:.86,cap:true});
  rings(shin,cuffs,[[-.555,.461,.454],[-.524,.483,.479],[-.460,.494,.497]],{n:18,power:.86});
  line(thigh,thread,[[s*.46,.280,.333],[s*.55,.063,.387],[s*.51,-.264,.407]],.009);
  for(const n of boot.children)n.visible=false;
  bootSole(boot,sole,.80);
  rings(boot,soleEdge,[[-.002,.087,.120,.025],[.012,.084,.118,.024]],{n:20,power:.80});
  rings(boot,shoe,[[.005,.083,.116,.023],[.024,.082,.111,.023],[.047,.074,.098,.020],[.072,.059,.081,-.011],[.108,.056,.051,-.032]],{n:20,power:.80,cap:true});
  ell(boot,toe,0,.039,.090,.070,.025,.058,0,small);
  if(short)for(const x of [-.069,.069])line(boot,soleEdge,[[x,.048,-.049],[x*1.08,.040,.013],[x,.043,.063]],.0048);
  for(const z of [-.009,.012,.032])line(boot,lace,[[-.030,.065,z],[0,.072,z+.007],[.029,.065,z]],.0032);
 }
 // Rounded apple-shaped face (no decal, no cutout eyeballs). All expression uses small real objects.
 const skull=ell(head,skinM,0,.016,-.010,.247,.258,.225);skull.name='Rounded starter face';
 const wearsFittedLong=short&&chibiStarter&&starterHair==='long'&&fittedHairPrototype;
 const portraitSkin=chibiStarter&&softwarePortraitHead;
 if(portraitSkin)skull.userData.softPortraitSkin=true;
 for(const s of [-1,1]){
  if(!wearsFittedLong){
  const outer=ell(head,skinM,s*.236,-.001,-.012,.040,.063,.036,-s*.12);
  const inner=ell(head,ear,s*.255,-.001,.011,.022,.041,.016,-s*.12,small);
  if(portraitSkin){outer.userData.softPortraitSkin=true;inner.userData.softPortraitSkin=true;}
  }
  if(!short)ell(face,cheek,s*.126,-.053,.181,.052,.026,.012,s*.16);
 }
 const gaze=group(face,short?'Calm small starter eyes':'Bright friendly eyes');
 const pupils=[];
 // Only specifically authored town walkers use these silhouettes. All
 // player avatars and unassigned roles retain their exact eye geometry.
 const townLooks={
  lisa:{eyeW:.90,eyeH:.61,spread:1.03,iris:0x615747,mouth:1.14,lift:.008,curve:1.17,slant:-.004},
  restful:{eyeW:.91,eyeH:.64,spread:.98,iris:0x695442,mouth:.86,lift:.005,curve:.71,slant:.004},
  bright:{eyeW:.94,eyeH:.77,spread:1.045,iris:0x4c654b,mouth:1.23,lift:.001,curve:1.33,slant:-.003},
  knowing:{eyeW:.84,eyeH:.70,spread:1.10,iris:0x59486b,mouth:1.04,lift:-.003,curve:1.02,slant:.015}
 };
 const npcFace=modern&&Object.hasOwn(townLooks,townFace)?townLooks[townFace]:null;
 if(chibiStarter){
  const eye=mat(0x2c2227),white=mat(0xfffaf0),iris=mat(starterEyeColor??npcFace?.iris??0x806349),pupil=mat(0x201d23),shine=mat(0xfff9ef),softShine=mat(0xcfbdac);
  white.roughness=.48;iris.roughness=.48;white.emissive.copy(white.color).multiplyScalar(.23);
  shine.emissive.copy(shine.color).multiplyScalar(.34);
  // Paint on the rounded surface itself, not protruding eyeballs.
  const skinZ=(x,y)=>-.010+.225*Math.sqrt(Math.max(.01,1-(x/.247)**2-((y-.016)/.258)**2));
  function paintOval(mat,x,y,rx,ry,lift,name,parent=gaze){
   const g=new T.CircleGeometry(1,20),p=g.getAttribute('position');
   for(let i=0;i<p.count;i++){
    const eyeMark=parent===gaze&&npcFace;
    const side=x<0?-1:1,eyeCenter=side*.094;
    const u=eyeMark?eyeCenter*npcFace.spread+(x-eyeCenter+p.getX(i)*rx)*npcFace.eyeW:x+p.getX(i)*rx;
    const v=eyeMark ? .041+(y-.041+p.getY(i)*ry)*npcFace.eyeH : y+p.getY(i)*ry;

    p.setXYZ(i,u,v,skinZ(u,v)+lift);
   }
   g.computeVertexNormals();
   const o=new T.Mesh(g,mat);o.name=name;
   // The Canvas painter sorts by triangle average depth. Give the close-up
   // eye layers stable near-surface order without changing WebGL depth.
   o.userData.softInk=true;o.userData.softDepthBias=.012+(lift-.0075)*5;
   parent.add(o);return o;
  }
  for(const s of [-1,1]){
   const x=s*.094;
   paintOval(eye,x,.041,.053,.050,.0075,'Chibi matte oval eye');
   paintOval(white,x,.040,.048,.044,.0095,'Chibi rounded sclera');
   pupils.push(paintOval(iris,x,.039,.027,.030,.013,'Chibi warm iris reflection'));
   pupils.push(paintOval(pupil,x,.040,.0145,.019,.015,'Chibi dark pupil'));
   pupils.push(paintOval(shine,x-.009,.053,.0073,.008,.018,'Chibi main eye catchlight'));
   pupils.push(paintOval(softShine,x+.009,.029,.0036,.004,.018,'Chibi secondary eye catchlight'));
   if(portraitSkin)paintOval(cheek,s*.112,-.029,.025,.012,.007,'Chibi cheek tint',face);
   else ell(face,cheek,s*.112,-.029,.200,.025,.012,.0035,s*.12,small);
  }
 }else if(short){
  for(const s of [-1,1]){
   const x=s*.082,tilt=-s*.035;
   ell(gaze,ox,x,.035,.199,.048,.027,.015,tilt,small);
   ell(gaze,eyeWhite,x,.034,.203,.043,.021,.014,tilt,small);
   pupils.push(ell(gaze,eyeHazel,x+s*.001,.034,.214,.023,.019,.008,tilt,small));
   pupils.push(ell(gaze,eyeDepth,x+s*.001,.034,.220,.013,.014,.004,tilt,small));
   pupils.push(ell(gaze,gleam,x-.005,.041,.224,.0046,.005,.002,0,small));
   line(face,dark,[[x-s*.036,.096,.187],[x-s*.014,.103,.196],[x+s*.013,.103,.193],[x+s*.043,.092,.180]],.0065);
  }
 }else{
 for(const s of [-1,1]){
  const x=s*.088;
  ell(gaze,ox,x,.040,.201,.063,.048,.023,-s*.10);
  ell(gaze,eyeWhite,x,.036,.212,.056,.040,.021,-s*.10);
  pupils.push(ell(gaze,eyeHazel,x+.004,.037,.229,.034,.035,.011,-s*.06));
  pupils.push(ell(gaze,eyeDepth,x+.004,.038,.239,.021,.025,.007));
  pupils.push(ell(gaze,gleam,x-.004,.049,.245,.0075,.009,.004,0,small));
  line(face,dark,[[x-s*.043,.115,.175],[x-s*.022,.128,.189],[x+s*.010,.131,.186],[x+s*.046,.119,.171]],.0092);
 }
 }
 if(short){
  if(!chibiStarter)ell(face,rise,0,-.014,.205,.019,.025,.017,0,small);
  const smilePath=[[-.045,-.075,.199],[-.023,-.085,.203],[0,-.089,.205],[.023,-.085,.203],[.045,-.075,.199]];
  const quietSmile=npcFace?smilePath.map(([x,y,z])=>{
   const u=x*npcFace.mouth,v=-.089+(y+.089)*npcFace.curve+npcFace.lift+x/.09*npcFace.slant;
   return [u,v,-.010+.225*Math.sqrt(Math.max(.01,1-(u/.247)**2-((v-.016)/.258)**2))+.0085];
  }):smilePath;
  if(chibiStarter){
   const mouth=group(face,'Starter subtle smile');
   mouth.position.set(0,-.084,.205);
   line(mouth,liner,quietSmile.map(([x,y,z])=>[x,y+.084,z-.205]),.0068);
   gaze.userData.setSmile=value=>{
    const q=Math.max(0,Math.min(1,value));
    mouth.scale.set(1+.085*q,1+.23*q,1);
    mouth.position.y=-.084+.0015*q;
    mouth.position.z=.205+.0015*q;
   };
  }else line(face,liner,quietSmile,.0068);
 }else{
 ell(face,rise,0,-.017,.214,.024,.035,.028);
 ell(face,rose,0,-.044,.237,.017,.009,.005,0,small);
 const smile=[[-.059,-.075,.208],[-.038,-.088,.218],[0,-.096,.221],[.035,-.088,.218],[.056,-.073,.208]];
 line(face,liner,smile,.0102);
 line(face,eyeWhite,[[-.025,-.087,.226],[0,-.090,.229],[.025,-.085,.225]],.0035);
 line(face,lip,[[-.024,-.105,.223],[0,-.108,.225],[.023,-.104,.222]],.0045);
 for(const s of [-1,1])ell(face,cheek,s*.063,-.073,.208,.013,.011,.005,s*.08,small);
 }
 if(short&&starterHair==='none'){
  // Explicitly bare head for unselected starter; legacy calls keep the old crop.
 }else if(short&&starterHair==='team-hat'){
  const hat=group(hair,'Starter team hat');
  const color=new T.Color(Number.isFinite(starterHatColor)?starterHatColor:0x777a7d);
  const main=mat(color),band=mat(color.clone().multiplyScalar(.70)),seam=mat(color.clone().multiplyScalar(1.19));
  // The rear hem sits lower and farther out than the front brim. Give
  // the canted scalp enough clearance even when canvas sorting uses triangle depth.
  function hatBand(material,rows,label,cap=false){
   const mesh=rings(hat,material,rows,{cap,n:36,name:label}),g=mesh.geometry,p=g.getAttribute('position');
   const count=rows.length*37;
   for(let i=0;i<count;i++){
    const y=p.getY(i),angle=Math.PI*2*(i%37)/36,back=Math.max(0,-Math.cos(angle));
    const taper=Math.max(0,Math.min(1,(.237-y)/.107));
    p.setY(i,y-.067*back*taper);
    p.setZ(i,p.getZ(i)-.016*back*taper);
   }
   g.computeVertexNormals();
   return mesh;
  }
  const panels=[[.115,.258,.237,-.009],[.139,.267,.244,-.009],
    [.190,.264,.246,-.011],[.241,.236,.215,-.014],[.275,.187,.171,-.019],
    [.298,.117,.113,-.022],[.316,.035,.039,-.025]];
  hatBand(main,panels,'Team hat crown',true);
  hatBand(band,[[.112,.255,.236,-.010],[.123,.263,.244,-.010],[.132,.266,.245,-.010]],'Cap lower piping');
  // Softball-style curved visor, with six depth strips and a sewn solid edge.
  // Wide at the roots, narrowing like a rounded peak out in front of the face.
  const across=20,depth=6,stride=across+1,points=[];
  function visor(u,t,bottom=false){
   const w=Math.abs(u),flange=(.231+.018*Math.sin(t*Math.PI)-.052*t*t)*u;
   return [flange,(.158-.025*t)-.037*w*w*(.40+.60*t)-(bottom?.019:0),
    .240+.183*t-(.063+.015*t)*w*w-(.102*t)*w**5];
  }
  for(const bottom of [false,true])for(let j=0;j<=depth;j++)for(let i=0;i<=across;i++)
   points.push(...visor(i/across*2-1,j/depth,bottom));
  const offset=(depth+1)*stride,upper=[],under=[],edge=[];
  for(let j=0;j<depth;j++)for(let i=0;i<across;i++){
   const a=j*stride+i,b=a+stride;
   upper.push(a,b,a+1,a+1,b,b+1);
   under.push(a+offset,a+1+offset,b+offset,a+1+offset,b+1+offset,b+offset);
  }
  const contour=[];
  for(let i=0;i<=across;i++)contour.push(i);
  for(let j=1;j<=depth;j++)contour.push(j*stride+across);
  for(let i=across-1;i>=0;i--)contour.push(depth*stride+i);
  for(let j=depth-1;j>0;j--)contour.push(j*stride);
  for(let i=0;i<contour.length;i++){
   const a=contour[i],b=contour[(i+1)%contour.length];edge.push(a,b,a+offset,b,b+offset,a+offset);
  }
  function capSurface(label,faces,material){
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
   geo.setIndex(faces);geo.computeVertexNormals();
   const item=new T.Mesh(geo,material);item.name=label;hat.add(item);return item;
  }
  capSurface('Rounded visor',upper,main);
  capSurface('Shaded underside of visor',under,mat(color.clone().multiplyScalar(.54)));
  const rim=seam.clone();rim.side=T.DoubleSide;
  capSurface('Stitched visor edge',edge,rim);
  line(hat,seam,Array.from({length:13},(_,i)=>visor(i/6-1,.92).map((v,k)=>v+(k===1?.002:0))),.0037).name='Visor stitching';
  // Six subtle seam lines ascend from the fitted base to a fabric top button.
  for(const theta of [0,Math.PI/3,2*Math.PI/3,Math.PI,4*Math.PI/3,5*Math.PI/3]){
   const sin=Math.sin(theta),cos=Math.cos(theta),back=Math.max(0,-cos);
   const trace=panels.slice(1).map(([y,x,z,o])=>{
    const taper=Math.max(0,Math.min(1,(.237-y)/.107));
    return [sin*(x+.0015),y-.067*back*taper+.0017,o+cos*(z+.0024)-.016*back*taper];
   });
   trace.push([0,.321,-.025]);
   line(hat,seam,trace,.0034).name='Stitched crown panel';
  }
  ell(hat,band,0,.321,-.025,.020,.009,.021,0,small).name='Cap top button';
 }else if(short&&['curls','waves','braid','fade'].includes(starterHair)){
  const label={curls:'Starter short curls',waves:'Starter shoulder waves',braid:'Starter tucked braid',fade:'Starter close fade'}[starterHair];
  const styleRoot=group(hair,label);styleRoot.userData.tuckForPurchasedHat=true;
  const pigment=new T.Color(Number.isFinite(hairColor)?hairColor:0x3c2a23);
  makeSalonHair(T,styleRoot,{style:starterHair,mat,pigment,skin:new T.Color(skin)});
 }else if(short&&starterHair==='long'){
  const locks=group(hair,'Long starter sweep');
  const pigment=new T.Color(Number.isFinite(hairColor)?hairColor:0x3c2a23);
  if(wearsFittedLong){
   const shell=fittedLongHair(T,locks,{mat,pigment});
   gaze.userData.setLongHairBangs=fittedLongBangs(T,locks,shell.material,starterHairBangs);
   gaze.userData.setLongHairLength=bindLongHairLength(locks,starterHairLengthPct);
  }
  else {
  const base=mat(pigment),shade=mat(pigment.clone().multiplyScalar(.76)),light=mat(pigment.clone().multiplyScalar(1.35));
  // Mid-length tucked locks: a clean forehead and face, long silhouette behind
  // the ears, with the tips ending above the shoulder and drawstring bag.
  rings(locks,base,[[.146,.251,.218,-.010],[.193,.254,.231,-.010],
   [.246,.218,.194,-.014],[.289,.143,.126,-.020],[.308,.068,.065,-.025],
   [.320,.018,.021,-.027]],{cap:true,n:32,name:'Side-part crown'});
  // Match the head surface parametrically, then move well outside it. The
  // extra clearance also keeps the canvas painter's averaged depths in order.
  rings(locks,base,[[-.137,.141,.091,-.157],[-.115,.192,.155,-.079],
   [-.082,.233,.209,-.034],[-.036,.274,.242,-.014],[.028,.283,.260,-.011],
   [.091,.281,.256,-.010],[.154,.260,.228,-.010],[.171,.250,.223,-.010]],
   {start:1.13,end:2*Math.PI-1.13,n:32,name:'Continuous tucked rear hair'});
  for(const side of [-1,1]){
   // Tapered continuous sweep skims the far side of each ear. Visible from
   // the front as a long outline; no isolated sideburn spheres.
   line(locks,shade,[[side*.229,.150,.101],[side*.254,.090,.106],
    [side*.261,.025,.106],[side*.241,-.038,.083],[side*.209,-.078,.046],
    [side*.173,-.104,-.023]],.012);
   line(locks,light,[[side*.218,.197,.112],[side*.253,.133,.113],
    [side*.263,.072,.122],[side*.263,.009,.099],[side*.231,-.052,.062],
    [side*.211,-.075,.032]],.005);
   // Longer tips flow from behind the ears. Their bottom tucks behind
   // the shoulder, while the middle back hem remains above the backpack.
   const tail=[[side*.238,.048,-.080],[side*.256,-.023,-.118],[side*.251,-.091,-.173],
    [side*.247,-.148,-.211],[side*.242,-.198,-.239],[side*.235,-.219,-.241]];
   line(locks,base,tail,.019).name='Extended long side lock';
   line(locks,light,tail.map(([x,y,z])=>[x+side*.013,y,z+.011]),.005).name='Long side lock sheen';
   line(locks,light,[[side*.132,.162,-.205],[side*.168,.090,-.217],
    [side*.170,.028,-.226],[side*.151,-.034,-.228],[side*.121,-.087,-.221],
    [side*.073,-.130,-.227]],.0048);
  }
  line(locks,light,[[-.041,.319,-.014],[-.080,.301,.067],[-.137,.273,.118],
   [-.174,.234,.142],[-.221,.172,.121]],.006);
  line(locks,shade,[[-.040,.321,-.025],[-.001,.317,.044],[.061,.293,.108],
   [.145,.244,.144],[.208,.186,.139]],.0048);
  }
 }else if(short||starterHair==='short'){
  const crown=group(hair,'Short starter crop');
  const chosen=starterHair==='short'&&Number.isFinite(hairColor)?new T.Color(hairColor):null;
  const cocoa=mat(chosen??0x483128),soft=mat(chosen?chosen.clone().multiplyScalar(1.24):0x573a2e),sheen=mat(chosen?chosen.clone().multiplyScalar(1.62):0x664639);
  // Broad cap and low brushed waves; keep nape close, ears clear and no ponytail.
  ell(crown,cocoa,0,.150,-.056,.244,.168,.193,0);
  ell(crown,soft,-.031,.223,-.042,.206,.099,.168,.07);
  for(const side of [-1,1]){
   ell(crown,cocoa,side*.198,.116,-.057,.049,.105,.132,side*.13);
  }
  ell(crown,cocoa,0,.073,-.136,.202,.066,.082);
  ell(crown,soft,-.064,.191,.093,.152,.064,.128,.16);
  ell(crown,cocoa,.091,.179,.098,.108,.066,.080,-.24);
  ell(crown,sheen,-.051,.222,.081,.128,.023,.081,.10);
  ell(crown,soft,-.135,.155,.112,.061,.046,.063,.47);
  ell(crown,soft,.132,.128,.107,.058,.040,.058,-.49);
 }else{
 const salonPigment=starterHair==='long'&&Number.isFinite(hairColor)?new T.Color(hairColor):null;
 const dye=[dark,brown,warm].map((m,i)=>salonPigment?mat(salonPigment.clone().multiplyScalar([.84,1,1.4][i])):m);
 const hairFront=group(hair,'Swept chestnut fringe and tied back');
 ell(hairFront,dye[0],0,.125,-.082,.244,.192,.180);
 ell(hairFront,dye[1],-.030,.190,-.072,.236,.151,.177,.13);
 ell(hairFront,dye[0],-.163,.106,-.097,.102,.147,.140,.23);
 ell(hairFront,dye[0],.162,.087,-.093,.100,.146,.131,-.23);
 ell(hairFront,dye[1],-.048,.193,.107,.204,.071,.124,.27);
 ell(hairFront,dye[2],-.090,.198,.126,.148,.055,.095,.38);
 ell(hairFront,dye[1],.125,.175,.082,.120,.060,.143,-.45);
 line(hairFront,dye[2],[[-.230,.135,.107],[-.190,.195,.158],[-.137,.229,.196],[-.059,.251,.174],[.057,.249,.109]],.0064);
 ell(hairFront,dye[0],.071,-.053,-.221,.124,.184,.103,.23);
 ell(hairFront,dye[1],.113,-.133,-.245,.103,.154,.083,.33);
 ell(hairFront,dye[2],.062,.015,-.244,.059,.024,.092,.16);
 line(hairFront,dye[2],[[.094,-.018,-.305],[.155,-.072,-.316],[.164,-.151,-.318],[.138,-.222,-.310]],.0049);
 }
 const eyeAnchors=pupils.map(eye=>({eye,x:eye.position.x,y:eye.position.y}));
 gaze.userData.setPreviewGaze=(x,y)=>{
  for(const {eye,x:ox,y:oy} of eyeAnchors){
   eye.position.x=ox+Math.max(-1,Math.min(1,x))*(chibiStarter?.009:.006);
   eye.position.y=oy+Math.max(-1,Math.min(1,y))*(chibiStarter?.006:.004);
  }
 };
 return gaze;
}
