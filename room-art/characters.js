import {wearCanonicalStarter} from './starter-runtime.js?v=long-finish1';
/** Original Chippindel girls: town adventurer and villagers. All coordinates are in scene units; forward is +Z. */
const kit = new WeakMap(), faceKit=new WeakMap();
function roundedBlock(T,r=.20){
 const g=new T.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position;
 const v=new T.Vector3(),core=new T.Vector3(),d=new T.Vector3(),limits=.5-r,min=new T.Vector3(-limits,-limits,-limits),max=new T.Vector3(limits,limits,limits);
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i);core.copy(v).clamp(min,max);d.subVectors(v,core).normalize();core.addScaledVector(d,r);p.setXYZ(i,core.x,core.y,core.z);
 }
 g.computeVertexNormals();return g;
}
function drawnFace(T,skin,variant,selected=false,features=null){
 if(typeof document==='undefined')return null;
 let faces=faceKit.get(T);if(!faces){faces=new Map();faceKit.set(T,faces);}
 const key=skin+':'+variant+(selected?':preset':'')+(features===null?'':':style'+features);if(faces.has(key))return faces.get(key);
 const art=document.createElement('canvas');art.width=256;art.height=224;const c=art.getContext('2d');if(!c)return null;
 const oval=(x,y,a,b,fill)=>{c.fillStyle=fill;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill();};
 if(features===null){
 for(const s of [-1,1]){
  const x=128+s*52;
  if(selected)oval(x,94,21.6,27.2,'#a86455');
  oval(x,94,20,26,'#2b2529');oval(x-5,85,selected?7.4:6.5,selected?7.9:7,'#fff4e4');oval(x+6,103,2.6,2.8,'#c8afb1');
  oval(x+s*14,143,14,7,'#bc597743');
  c.strokeStyle='#473439';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x-13,55);c.quadraticCurveTo(x,44+(variant%2)*3,x+13,54);c.stroke();
 }
 c.lineWidth=5;c.strokeStyle='#673b44';c.lineCap='round';c.beginPath();c.moveTo(110,146);c.quadraticCurveTo(128,166+(variant%2)*4,146,146);c.stroke();
 }else{
  // Matte almond eyes with a tiny subdued catchlight, and a warm open
  // expression. No dark moustache-shaped stroke or glossy marble rings.
  const pigment=(tone,mix)=>'#'+new T.Color(skin).lerp(new T.Color(tone),mix).getHexString();
  const brow=pigment(0x261a1c,.84),rim=pigment(0x382724,.79),iris=pigment(0x3e2c29,.78);
  const eyeWhite=pigment(0xead5b9,.73),smile=pigment(0x883b42,.63),cheek=pigment(0xcf7763,.31)+'58';
  const gap=[48,52,54,49,52,51,53,50][features]??52;
  const size=[9,10,10,8,10,10,10,9][features]??9;
  for(const d of [-1,1]){
   const x=128+d*gap,y=96;
   c.fillStyle=rim;c.beginPath();c.moveTo(x-20,y+3);
   c.quadraticCurveTo(x-12,y-11,x+1,y-10);c.quadraticCurveTo(x+15,y-9,x+20,y+1);
   c.quadraticCurveTo(x+11,y+10,x-1,y+10);c.quadraticCurveTo(x-13,y+9,x-20,y+3);c.fill();
   c.fillStyle=eyeWhite;c.beginPath();c.moveTo(x-16,y+3);c.quadraticCurveTo(x-8,y-7,x+1,y-6);
   c.quadraticCurveTo(x+11,y-6,x+16,y+1);c.quadraticCurveTo(x+9,y+8,x-1,y+8);c.quadraticCurveTo(x-11,y+7,x-16,y+3);c.fill();
   oval(x+1,y+.2,size,8.1,iris);oval(x+1,y+.2,4.1,5.2,'#332627');
   oval(x-1.3,y-3.6,1.6,1.4,'#d5baa6');
   c.strokeStyle=brow;c.lineWidth=4.1;c.lineCap='round';c.beginPath();c.moveTo(x-14,y-25);
   c.quadraticCurveTo(x-4,y-32+(features%3),x+13,y-25+d*1.8);c.stroke();
   oval(x+d*8,126,14,4.5,cheek);
   if(features===1||features===5)for(let j=0;j<3;j++)oval(x+d*(4+j*6),121+j%2*4,1.75,1.55,'#814e3c86');
  }
  c.fillStyle=smile;c.beginPath();c.moveTo(114,143);c.quadraticCurveTo(127,148,142,142);
  c.quadraticCurveTo(133,158,125,155);c.quadraticCurveTo(118,153,114,143);c.fill();
  c.strokeStyle=pigment(0xe0927a,.35);c.lineWidth=2.1;c.beginPath();c.moveTo(121,153);
  c.quadraticCurveTo(128,157,135,151);c.stroke();
 }
 const map=new T.CanvasTexture(art);map.colorSpace=T.SRGBColorSpace;
 const mat=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.08,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});faces.set(key,mat);return mat;
}
function geometry(T) {
  if (kit.has(T)) return kit.get(T);
  const result = {
    soft:roundedBlock(T,.23),
    headBlock:roundedBlock(T,.28),
    oval: new T.SphereGeometry(1, 7, 4),
    head: new T.SphereGeometry(1, 10, 7),
    bead: new T.SphereGeometry(1, 6, 3),
    tiny: new T.OctahedronGeometry(1, 0),
    boot: new T.BoxGeometry(1, 1, 1),
    coat: new T.CylinderGeometry(.85, 1, 1, 8, 1),
    limb: new T.CylinderGeometry(.85, 1, 1, 6, 1),
    hood: new T.SphereGeometry(1, 9, 5, 0, Math.PI * 2, 0, Math.PI * .65),
    smile: new T.TubeGeometry(new T.CatmullRomCurve3([
      new T.Vector3(-.034,-.102,.176), new T.Vector3(-.018,-.111,.183),
      new T.Vector3(0,-.114,.185), new T.Vector3(.018,-.111,.183),
      new T.Vector3(.034,-.102,.176),
    ]), 8, .0049, 5, false),
  };
  kit.set(T, result);
  return result;
}

/** speed: world units per second; time: elapsed seconds. */
export function makeCharacter(T, options = {}) {
  const G = geometry(T);
  const chibiStarter=options.chibiStarter===true&&options.starterKit===true&&options.starterVariant==='short'&&(options.townWardrobe||!options.titleCast&&!options.titleShoes);
  const {coat=0x607a62, hair=0x543b2c, skin=0xd79b76, scarf=0xe2a04c, player=false} = options;
  const variant = ((coat >>> 0) + (hair >>> 8) + (scarf >>> 0)) % 3;
  const styles = ['braids','buns','bob','short'];
  const paletteHash = ((Math.imul(coat >>> 0, 31) ^ (hair >>> 0) ^ Math.imul(scarf >>> 0, 17)) >>> 0);
  const customHair = ['cropped-curls','side-sweep','shoulder-waves','close-cut','loose-braids','chin-bob','high-puff','tied-knot'].includes(options.hairStyle);
  const style = customHair||styles.includes(options.hairStyle) ? options.hairStyle :
    player ? 'braids' : styles[(paletteHash ^ (paletteHash >>> 11)) & 3];
  const tint = (value, scale) => new T.Color(value).multiplyScalar(scale);
  const mat = color => new T.MeshStandardMaterial({color, roughness: .88});
  const colors = {
    coat: mat(coat), seam: mat(tint(coat,.47)), sleeve: mat(tint(coat,.82)),
    hair: mat(hair), strand: mat(tint(hair,1.19)), skin: mat(skin),
    blush: mat(tint(skin,.78).lerp(new T.Color(0xc66352),.33)),
    smile: mat(new T.Color(skin).lerp(new T.Color(0xab615c),.50)),
    scarf: mat(scarf), scarfShade: mat(tint(scarf,.65)), boot: mat(0x3e302d),
    sole: mat(0x302521), satchel:mat(options.satchelColor??0x392b27), satchelFold:mat(tint(options.satchelColor??0x392b27,.73)), pants: mat(options.pants??0x3b4754), eye: mat(0x2c2824),
    light: mat(0xfff1d5), button: mat(0xd69c57),
  };
  if(customHair){
    // A little diffuse bounce in the same pigment keeps features legible
    // at dusk; it is not a different/lighter skin swatch.
    colors.skin.emissive.copy(colors.skin.color).multiplyScalar(.17);
    colors.strand.emissive.copy(colors.strand.color).multiplyScalar(.12);
  }
  const group = new T.Group();
  const pivot = (parent,x=0,y=0,z=0) => {
    const g=new T.Group(); g.position.set(x,y,z); parent.add(g); return g;
  };
  const put = (parent, kind, shade, x,y,z, sx,sy,sz) => {
    const m=new T.Mesh(G[kind],colors[shade]);
    m.position.set(x,y,z);m.scale.set(sx,sy,sz);
    parent.add(m);return m;
  };
  const body = pivot(group),tee=Boolean(options.tee);body.name='Avatar torso rig';
  if(tee){
    const jersey=put(body,'soft','coat',0,1.062,0,.413,.497,.286);
    put(body,'oval','coat',0,1.220,0,.224,.073,.147);
    put(body,'oval','seam',0,1.263,.012,.095,.016,.067);
    if(options.teeText&&typeof document!=='undefined'){
      const canvas=document.createElement('canvas');canvas.width=256;canvas.height=128;
      const ctx=canvas.getContext('2d');
      if(ctx){
        if(!customHair){ctx.fillStyle='#'+coat.toString(16).padStart(6,'0');ctx.fillRect(0,0,256,128);}
        ctx.fillStyle=options.teeInk||'#f7eddc';ctx.font='900 47px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillText(options.teeText,128,64,232);
        const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
        const ink=new T.MeshBasicMaterial({map,side:T.FrontSide,...(customHair?{transparent:true,alphaTest:.15,depthWrite:false}:{}),polygonOffset:true,polygonOffsetFactor:-1});
        for(const side of [-1,1]){
          const print=new T.Mesh(new T.PlaneGeometry(.303,.152),ink);
          print.position.set(0,1.097,side*.147);
          if(side<0)print.rotation.y=Math.PI;
          body.add(print);
        }
        jersey.material.depthWrite=true;
      }
    }
  }else{
  put(body,'coat','coat',0,1.038,0,.238,.47,.164);
  put(body,'oval','coat',0,1.21,0,.226,.114,.162);
  put(body,'boot','seam',0,.996,.166,.024,.36,.016);
  for (const y of [.96,1.065]) put(body,'tiny','button',.064,y,.17,.020,.020,.012);
  }
  const collar = tee?null:put(body,'oval','scarf',0,1.292,.012,.178,.078,.146);
  if(!tee)put(body,'bead','scarfShade',.106,1.274,.151,.067,.054,.042);
  const tail = tee?null:put(body,'boot','scarf',.118,1.173,.158,.085,.155,.034);
  if(tail)tail.rotation.z=.19;
  if (player&&(!tee||options.satchel)) {
    const bag=pivot(body);bag.name='Default drawstring bag';
    put(bag,'oval','satchel',0,1.020,-.199,.172,.185,.111);
    put(bag,'oval','satchelFold',0,1.131,-.206,.121,.079,.076);
    put(bag,'bead','button',0,1.175,-.231,.074,.037,.067);
    put(bag,'tiny','button',0,1.162,-.288,.028,.020,.014);
    for (const s of [-1,1]) {
      const cord=put(bag,'boot','button',s*.036,1.116,-.286,.013,.099,.013);
      cord.rotation.z=s*.44;
    }
    if(!tee)for (const s of [-1,1]) put(body,'boot','boot',s*.145,1.09,.146,.035,.23,.026).rotation.z=s*.10;
  }
  const arms = [], elbows=[], legs=[];
  let workHand;
  const down=new T.Vector3(0,-1,0), direction=new T.Vector3();
  for (const s of [-1,1]) {
    const a=pivot(body,s*(chibiStarter?.238:.221),1.215,0), l=pivot(group,s*.111,.030,.063);
    l.name=s<0?'Left boot':'Right boot';
    put(a,'soft','sleeve',s*.021,tee?-.077:-.148,0,.142,tee?.156:.300,.132);
    let elbow=null;
    if(chibiStarter){
      elbow=pivot(a,s*.047,-.217,0);elbow.name=s<0?'Chibi left elbow':'Chibi right elbow';
    }else if(options.townNpcAnatomy){
      elbow=pivot(a,s*.027,-.154,0);elbow.name=s<0?'Left town elbow':'Right town elbow';
      const forearm=put(elbow,'soft',tee?'skin':'sleeve',s*.012,-.092,.008,.093,.214,.093);
      forearm.name='Town tapered forearm';
      const hand=put(elbow,'soft','skin',s*.014,-.205,.013,.082,.077,.076);
      hand.name='Town distinct hand';
    }else if(customHair){
      elbow=pivot(a,s*.027,-.155,0);elbow.name=s<0?'Left elbow':'Right elbow';
      if(tee)put(elbow,'soft','skin',s*.009,-.066,.005,.116,.209,.112);
      put(elbow,'soft','skin',s*.028,-.189,.009,.114,.116,.116);
    }else{
      if(tee)put(a,'soft','skin',s*.036,-.221,.005,.116,.209,.112);
      if(!tee)put(a,'bead','scarfShade',s*.057,-.291,.002,.069,.040,.070);
      put(a,'soft','skin',s*.055,-.344,.009,.114,.116,.116);
    }
    const thigh=put(group,'soft','pants',s*.111,.62,0,.154,.42,.148);
    const shin=put(group,'soft','pants',s*.111,.22,0,.140,.43,.140);
    if(chibiStarter){
      thigh.scale.x*=1.135;thigh.scale.z*=1.10;
      shin.scale.x*=1.15;shin.scale.z*=1.10;
      l.scale.x=1.045;
    }
    if(options.titleShoes){
      // One rounded fitted profile from contact patch to upper. The bottom
      // remains at -.027 in the foot frame, same planted baseline as gameplay.
      const points=[],faces=[],bands=[[-.027,.071,.107],[-.019,.086,.124],[.006,.091,.128],[.043,.081,.120],[.086,.069,.096],[.106,.053,.065]];
      const n=16;
      for(const [y,wx,lz] of bands)for(let j=0;j<n;j++){
        const a=j/n*Math.PI*2,tip=Math.cos(a);
        points.push(Math.sin(a)*wx*(1+.085*tip),y,tip*lz+.031);
      }
      for(let ring=1;ring<bands.length;ring++)for(let j=0;j<n;j++){
        const a=(ring-1)*n+j,b=(ring-1)*n+(j+1)%n;faces.push(a,b,a+n,b,b+n,a+n);
      }
      for(let j=1;j<n-1;j++){faces.push(0,j+1,j);const e=(bands.length-1)*n;faces.push(e,e+j,e+j+1);}
      const shape=new T.BufferGeometry();shape.setAttribute('position',new T.Float32BufferAttribute(points,3));shape.setIndex(faces);shape.computeVertexNormals();
      const shoe=new T.Mesh(shape,colors.boot);shoe.name='Rounded title shoe (single sole profile)';l.add(shoe);
      for(const z of [.041,.063])put(l,'oval','sole',0,.084,z,.046,.007,.009);
    }else{
      put(l,'oval','boot',0,.063,-.011,.101,.084,.156);
      put(l,'boot','sole',0,0,0,.183,.054,.249);
    }
    if(s===1){workHand=elbow?pivot(elbow,s*.028,-.195,.085):pivot(a,s*.055,-.35,.085);}
    elbows.push(elbow);arms.push(a);legs.push({boot:l,thigh,shin,s,source:null,lock:null,stance:false});
  }
  const head = pivot(body,0,1.554,.017);head.name='Avatar head rig';
  const skull=put(head,'headBlock','skin',0,.012,-.005,.487,.485,.419);
  skull.name='Rounded avatar head';
  const faceMat=drawnFace(T,skin,options.characterPreset?0:variant,Boolean(options.characterPreset),Number.isInteger(options.faceStyle)?options.faceStyle:null);
  if(faceMat){
   const face=new T.Mesh(new T.PlaneGeometry(.365,.323),faceMat);face.name='Original illustrated face';face.userData.softDecal=.23;face.position.set(0,-.021,.218);head.add(face);
  }
  // Only the title cast opts into these expression accents; saved avatars never do.
  const titleFace=options.titleCast?pivot(head,0,0,.231):null;
  let titleMouth,titleSmile,titleBrows=[];
  if(titleFace){
    titleFace.name='Title-only raised brows and open smile';titleFace.visible=false;
    const ink=new T.MeshBasicMaterial({color:0x3e2530}),tooth=new T.MeshBasicMaterial({color:0xfff0d4});
    const accent=(material,x,y,z,sx,sy,sz)=>{const m=new T.Mesh(G.oval,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);titleFace.add(m);return m;};
    titleMouth=accent(ink,0,-.101,.010,.043,.025,.014);
    titleSmile=accent(tooth,0,-.091,.021,.032,.007,.007);
    titleBrows=[-.082,.082].map(x=>accent(ink,x,.066,.011,.032,.007,.010));
  }
  for(const side of [-1,1])put(head,'bead','skin',side*.225,-.005,-.006,.049,.068,.047);
  const sways=[];
  if(customHair){
    const shaping=[[.955,1.024,1.01],[1.015,1.02,1],[.98,.985,1.025],[1.045,.964,.992],[.98,1.024,1],[1.025,.961,1],[1.012,.976,1.01],[.955,1.040,.985]];
    head.scale.set(...(shaping[options.faceStyle]??[1,1,1]));
    const hairRoot=pivot(head);hairRoot.name='Avatar hairstyle: '+style;
    const hair=(shape,ink,x,y,z,sx,sy,sz,tilt=0,parent=hairRoot)=>{
      const part=put(parent,shape,ink,x,y,z,sx,sy,sz);part.rotation.z=tilt;return part;
    };
    const cap=(y=.173,front=-.032,height=.198)=>hair('soft','hair',0,y,front,.491,height,.437);
    const nape=(y=.066,h=.305)=>hair('soft','hair',0,y,-.165,.476,h,.185);
    if(style==='cropped-curls'){
      cap(.194,-.040,.144);nape(.129,.175);
      for(let i=0;i<12;i++){
        const a=2*Math.PI*i/12;
        hair('bead',i%4===0?'strand':'hair',Math.sin(a)*.188,.219+.019*Math.sin(i*2.4),Math.cos(a)*.175-.025,
          .052+.007*(i%3),.047+.005*(i%2),.052);
      }
      for(const x of [-.092,.025,.113])hair('bead','hair',x,.257,-.039,.081,.042,.094);
      for(const [i,x] of [-.165,-.095,-.025,.050,.122,.174].entries())
        hair('head',i%3===0?'strand':'hair',x,.223+(i%2)*.023,.150-Math.abs(x)*.12,.050+(i%2)*.005,.053,.050);
    }else if(style==='side-sweep'){
      cap(.191,-.029,.175);nape(.092,.265);
      hair('oval','hair',-.014,.225,.121,.229,.086,.103,.17);
      hair('oval','strand',-.115,.194,.170,.137,.050,.053,.49);
      hair('oval','hair',-.169,.150,.158,.100,.044,.068,.61);
      hair('oval','hair',.155,.236,.100,.097,.081,.095,-.39);
    }else if(style==='shoulder-waves'){
      cap(.180,-.024,.206);nape(.045,.369);
      hair('oval','strand',-.102,.192,.162,.134,.051,.060,.31);
      hair('oval','hair',.103,.203,.151,.133,.054,.061,-.37);
      for(const d of [-1,1]){
        // Keep the soft wavy silhouette over the back, clear of both temples.
        const lock=pivot(hairRoot,d*.145,.041,-.171);lock.name='Shoulder waves behind ear';lock.rotation.z=d*.17;sways.push([lock,d]);
        hair('oval','hair',d*.006,-.10,-.015,.084,.198,.105,-d*.08,lock);
        hair('oval','strand',d*.027,-.143,-.054,.073,.162,.067,d*.24,lock);
        hair('oval','hair',d*.017,-.213,-.037,.073,.106,.080,-d*.23,lock);
      }
    }else if(style==='close-cut'){
      // A clearly shorter silhouette, no borrowed fringe or braid geometry.
      hair('soft','hair',0,.218,-.028,.454,.098,.398);
      hair('oval','strand',-.022,.239,.033,.167,.036,.140,-.10);
      nape(.168,.120);
      for(const d of [-1,1])hair('oval','hair',d*.211,.151,-.033,.028,.089,.125,d*.12);
    }else if(style==='loose-braids'){
      cap(.172,-.034,.194);nape(.079,.285);
      hair('oval','strand',-.096,.183,.160,.133,.047,.053,.29);
      hair('oval','hair',.080,.186,.163,.129,.053,.051,-.27);
      for(const d of [-1,1]){
        // Two gathered back braids, not rows of loose temple segments.
        const braid=pivot(hairRoot,d*.108,.122,-.220);braid.name='Gathered back braid';braid.rotation.z=d*.17;sways.push([braid,d]);
        hair('oval','hair',0,-.112,-.014,.055,.151,.057,0,braid);
        hair('oval','hair',d*.010,-.232,-.032,.049,.138,.051,d*.09,braid);
        for(let j=0;j<5;j++){
          hair('oval',j%2?'strand':'hair',d*(.007+j*.003),-.063-j*.050,-.043-j*.004,.047-j*.002,.050,.041-j*.002,d*(j%2?.36:-.32),braid);
        }
        hair('tiny','button',d*.021,-.319,-.050,.036,.020,.036,0,braid);
        hair('oval','hair',d*.020,-.340,-.050,.036,.042,.040,d*.15,braid);
      }
    }else if(style==='chin-bob'){
      cap(.179,-.025,.186);nape(.017,.340);
      hair('oval','hair',-.113,.168,.168,.143,.049,.057,.29);
      hair('oval','strand',.089,.172,.170,.139,.045,.051,-.17);
      hair('oval','hair',-.183,-.035,-.078,.081,.157,.121,-.13);
      hair('oval','strand',.189,-.044,-.073,.084,.158,.112,.11);
      hair('oval','hair',.165,-.133,-.080,.085,.075,.097,-.23);
    }else if(style==='high-puff'){
      cap(.171,-.051,.180);nape(.110,.229);
      hair('oval','hair',0,.279,-.112,.148,.078,.141);
      hair('head','hair',0,.350,-.119,.147,.100,.128);
      for(let i=0;i<8;i++){
        const a=2*Math.PI*i/8;
        hair('bead',i%3===1?'strand':'hair',Math.sin(a)*.123,.352+.033*Math.sin(i*1.85),Math.cos(a)*.094-.114,.049,.052,.051);
      }
      hair('oval','strand',-.150,.160,.153,.088,.026,.057,.52);
    }else{
      cap(.186,-.036,.188);nape(.101,.234);
      hair('oval','strand',.020,.208,.149,.166,.040,.074,-.13);
      hair('oval','hair',.151,.145,.141,.081,.034,.064,-.48);
      hair('oval','hair',-.065,.255,-.127,.091,.067,.100,-.17);
      hair('oval','hair',-.113,.302,-.118,.099,.063,.090,.35);
      hair('oval','strand',-.125,.315,-.118,.075,.031,.075,.35);
    }
  }else{
  // Classic identities retain their original style family and saved IDs.
  put(head,'soft','hair',0,.170,-.038,.502,.220,.474);
  put(head,'soft','hair',0,.045,-.155,.505,.411,.217);
  put(head,'oval','hair',0,.187,.122,.235,.081,.101);
  put(head,'oval','strand',-.074,.157,.184,.136,.054,.047).rotation.z=.32;
  put(head,'oval','hair',.091,.171,.184,.119,.040,.048).rotation.z=-.18;
  if (style === 'braids') {
    for (const d of [-1,1]) {
      const p=pivot(head,d*.114,.084,-.225);
      p.name='Classic back braid';p.rotation.z=d*.17;
      sways.push([p,d]);
      put(p,'oval','hair',0,-.087,-.018,.064,.144,.067);
      put(p,'oval','strand',d*.008,-.174,-.048,.051,.112,.051);
      put(p,'oval','hair',d*.008,-.237,-.043,.051,.103,.055);
      put(p,'tiny','button',d*.009,-.312,-.052,.040,.024,.042);
    }
  } else if (style === 'buns') {
    for (const d of [-1,1]) {
      put(head,'oval','hair',d*.155,.237,-.094,.104,.105,.104);
      put(head,'bead','strand',d*.172,.255,-.031,.067,.068,.046);
    }
  } else if (style === 'bob') {
    put(head,'oval','hair',0,-.059,-.132,.219,.178,.112);
    for (const d of [-1,1]) {
      put(head,'oval',d===-1?'strand':'hair',d*.180,-.037,-.078,.083,.154,.112).rotation.z=d*-.10;
    }
  } else {
    put(head,'oval','hair',.114,.166,.091,.129,.104,.107).rotation.z=-.35;
    put(head,'oval','hair',0,.013,-.115,.205,.141,.102);
  }
  }
  // Retain the second outfit's headband without hiding its wearer's hairstyle.
  if (variant===1&&!tee) {
    put(head,'boot','scarf',0,.136,.164,.279,.028,.069).rotation.z=-.083;
    put(head,'tiny','button',.120,.142,.202,.023,.022,.011);
  }
  const clamp = v => Math.max(0,Math.min(1,v));
  let last=null,lastX=0,lastZ=0,cycle=.24,rest=.4,paceBlend=0,jogArmSwing=0,scoopedLastFrame=false;
  const springJog=options.starterVariant==='short';
  const legShorten=springJog?(chibiStarter?.250:.14):0;
  if(chibiStarter)body.scale.y=.92; // Cosmetic height only; preserve foot contacts and jog cadence.
  function bone(m,ax,ay,az,bx,by,bz){
    direction.set(bx-ax,by-ay,bz-az);
    m.position.set((ax+bx)*.5,(ay+by)*.5,(az+bz)*.5);
    m.scale.y=Math.max(.06,direction.length()+.035);
    m.quaternion.setFromUnitVectors(down,direction.normalize());
  }
  function pose(speed=0,time=0,{airborne=false,reduced=false,groundAt,workReach=0,feedScoop=null,titlePose=null,previewPose=false}={}) {
    if(!Number.isFinite(speed)||!Number.isFinite(time))return;
    const px=group.position.x,pz=group.position.z;
    const dt=last===null?0:Math.max(0,Math.min(.12,time-last));
    const dx=px-lastX,dz=pz-lastZ;
    const distance=Math.hypot(dx,dz), paced=last!==null&&!airborne&&Math.abs(speed)>.28&&distance>.001&&distance<.86;
    last=time;lastX=px;lastZ=pz;
    const run=clamp((Math.abs(speed)-2.1)/4.4);
    const step=springJog?.55+.91*run:customHair?.52+.40*run:.50+.47*run;
    const instant=paced?clamp(Math.abs(speed)/1.3):0;
    if(customHair||springJog)paceBlend+=(instant-paceBlend)*(dt?1-Math.exp(-dt*(paced?17:21)):1);
    const move=customHair||springJog?paceBlend:instant;
    const launching=paced&&rest>.16;
    if(paced){if(launching)cycle=.24;cycle+=distance/(2*step);rest=0;}else rest+=dt;
    const gait=Math.sin(cycle*2*Math.PI),idle=reduced?0:Math.sin(time*2.6);
    const c=Math.cos(group.rotation.y),s=Math.sin(group.rotation.y);
    const fwX=paced?dx/distance:s,fwZ=paced?dz/distance:c;
    const contact=.065+(chibiStarter?Math.min(.365,step*.34):springJog?Math.min(.575,step*.48):step*.48);
    const bob=reduced?0:(springJog?.016+.039*run:customHair?.017+.041*run:.019+.073*run)*move*(1-Math.cos(cycle*4*Math.PI))*.5;
    const lean=springJog?(reduced?.068:.209)*run*move:0;
    if(springJog){body.rotation.x=lean;body.position.z=-.80*Math.sin(lean);}
    else if(customHair)body.rotation.x=(reduced?.024:.055)*run*move;
    body.position.y=.006*idle*(1-move)+bob-legShorten+(springJog?.80*(1-Math.cos(lean)):0);
    body.rotation.z=(reduced?0:springJog?.006+.006*run:.035+.026*run)*gait*move;
    head.rotation.y=(reduced?0:.10*Math.sin(time*.74))*(1-move);
    head.rotation.x=(reduced?0:.038*Math.sin(time*1.8))*(1-move)-.03*move+(reduced?0:(springJog?.013:.035)*Math.sin(cycle*4*Math.PI)*move)-lean*.86;
    for(const [braid,d] of sways)braid.rotation.z=d*.17+(reduced?0:.045)*gait*move;
    if(collar)collar.rotation.y=.035*idle;
    if(tail)tail.rotation.x=.07*idle+(reduced?0:.11*Math.sin(cycle*4*Math.PI))*move;
    // Presentation pose only. Normal gameplay never supplies titlePose.
    const joy=titlePose?.mode==='cheer'?clamp(titlePose.amount):0;
    const ride=titlePose?.mode==='sit',benchSit=titlePose?.mode==='bench-sit',curious=titlePose?.mode==='wonder'?clamp(titlePose.amount):0;
    if(titleFace){
      const expression=Math.max(joy,curious*.82);
      titleFace.visible=expression>.08;
      titleMouth.scale.y=.012+expression*.023;titleMouth.scale.x=.022+joy*.030;
      titleSmile.visible=joy>.34;
      titleBrows.forEach((b,i)=>{b.position.y=.061+expression*(i?.030:.024);b.rotation.z=(i?1:-1)*(.12+curious*.21);});
    }
    if(curious>0){head.rotation.x=.34*curious;head.rotation.y=.16*curious;head.rotation.z=-.11*curious;body.rotation.x=.17*curious;body.position.y-=curious*.07;}
    else if(titleFace)head.rotation.z=joy*.075;
    if(joy>0){head.rotation.x=-.19*joy;head.rotation.y=.08*joy;body.rotation.x=-.055*joy;}
    if(ride){body.rotation.x=.17;head.rotation.x=-.10;}
    if(benchSit){body.rotation.x=.08;body.position.y=-.25;body.position.z=.040;head.rotation.x=-.025;}
    // Opening portrait only: planted feet, shoulders at ease, chin up.
    if(previewPose){
      const breath=reduced?0:Math.sin(time*1.9);
      body.rotation.x=-.035;body.rotation.z=.012+.008*breath;
      body.position.y=-legShorten+.0025*(1+breath);
      head.rotation.x=-.070+.012*breath;head.rotation.y=-.095+(reduced?0:.026*Math.sin(time*.90));
      head.rotation.z=-.033;
    }
    const feedDip=feedScoop?.dip??0,feedLift=feedScoop?.lift??0;
    if(feedScoop){
      body.rotation.x=.53*feedDip;
      body.position.z=-.64*Math.sin(body.rotation.x);
      body.position.y-=.24*feedDip;
      head.rotation.x=.18*feedDip-.12*feedLift;
      head.rotation.y=-.14*feedDip;
    }else if(scoopedLastFrame&&!springJog){
      body.position.z=0;
      if(!customHair&&!titlePose&&!previewPose)body.rotation.x=0;
    }
    scoopedLastFrame=Boolean(feedScoop);
    for(let i=0;i<2;i++){
      const {boot,thigh,shin,s:side}=legs[i],leg=legs[i],hx=side*.111;
      const f=(cycle+i*.5)%1,stanceEnd=springJog?.51-.10*run:customHair?.51-.070*run:.5,stance=f<stanceEnd;
      const target=[px+hx*c+contact*fwX,pz-hx*s+contact*fwZ];
      let x=hx,z=.063,y=.030,heel=0;
      if(paced){
        if(!leg.source)leg.source=[px-dx+boot.position.x*c+boot.position.z*s,pz-dz-boot.position.x*s+boot.position.z*c];
        let point;
        if(stance){
          if(!leg.lock)leg.lock=leg.stance||launching?leg.source:target;
          point=leg.lock;leg.source=point;
        }else{
          if(leg.stance)leg.lock=null;
          const q=(f-stanceEnd)/(1-stanceEnd),k=q*q*(3-2*q);
          point=[leg.source[0]+(target[0]-leg.source[0])*k,leg.source[1]+(target[1]-leg.source[1])*k];
          // Lift the heel first, clearly showing a loose trailing foot at
          // speed; then return flat before the next planted stance.
          if(springJog){
           y+=Math.pow(Math.sin(Math.PI*q),1.10)*(chibiStarter?((reduced?.045:.062)+.046*run):((reduced?.062:.095)+.109*run));
           heel=-(.14+.31*run)*Math.sin(Math.PI*Math.min(1,q/.82))*(reduced?.62:1);
          }else if(customHair){
           y+=Math.pow(Math.sin(Math.PI*q),1.14)*((reduced?.073:.125)+.15*run);
           heel=-(.19+.47*run)*Math.sin(Math.PI*Math.min(1,q/.76))*(reduced?.64:1);
          }else{
           y+=Math.pow(Math.sin(Math.PI*q),.85)*((reduced?.085:.148)+.18*run);
           heel=-(.19+.56*run)*Math.sin(Math.PI*Math.min(1,q/.79))*(reduced?.55:1);
          }
        }
        const wx=point[0]-px,wz=point[1]-pz;
        x=wx*c-wz*s;z=wx*s+wz*c;
        const reach=Math.hypot(x-hx,z-.06),reachLimit=chibiStarter?.44:.65;
        if(reach>reachLimit){x=hx+(x-hx)*reachLimit/reach;z=.06+(z-.06)*reachLimit/reach;}
        leg.stance=stance;
      }else{
        leg.lock=null;leg.source=null;leg.stance=false;
        const ease=1-Math.exp(-dt*(rest>.24?22:12));
        x=boot.position.x+(x-boot.position.x)*ease;
        const lastY=boot.position.y-(leg.terrainDelta??0);
        y=lastY+(y-lastY)*ease;
        z=boot.position.z+(z-boot.position.z)*ease;
        if(airborne){y=.07;x=hx;z=.063+side*.055;}
      }
      if(groundAt){
        const terrain=groundAt(px+x*c+z*s,pz-x*s+z*c),delta=terrain-group.position.y;
        // Grounded planted feet follow each rock independently; a jump never
        // gets pulled down to the ground but the sole still clears a rock.
        leg.terrainDelta=airborne?Math.max(0,delta):delta;
        if(terrain>0)heel=0;
      }else leg.terrainDelta=0;
      y+=leg.terrainDelta;
      if(ride){x=side*.48;z=.29;y=.19;heel=.20;}
      if(benchSit){x=side*.145;z=.41;y=.027;heel=0;}
      if(previewPose){x=hx*1.25;z=side<0?.093:.017;y=.030;heel=0;}
      if(joy>0){x+=side*.13*joy;if(airborne)y+=.10*joy;z-=side*.08*joy;}
      if(options.titleShoes&&!airborne&&!paced){y=.030;heel=0;}
      boot.position.set(x,y,z);boot.rotation.x=heel;
      const hip=benchSit?.53:.817+bob-legShorten-(chibiStarter?.041:0),kneeX=ride?side*.44:(hx+x)*.5,kneeY=benchSit?.474:ride?.60-legShorten:(hip+y+.10)*.5,kneeZ=benchSit?.38:ride?.47:chibiStarter?z*.40+.041+Math.max(0,y-.03)*.29:customHair?z*.45+.054+Math.max(0,y-.03)*.53:z*.53+.045+Math.max(0,y-.03)*.4;
      bone(thigh,hx,hip-.24*feedDip,0,kneeX,kneeY-.12*feedDip,kneeZ+.17*feedDip);
      bone(shin,kneeX,kneeY-.12*feedDip,kneeZ+.17*feedDip,x,y+.101,z-.035);
    }
    if(springJog){
      const lead=(legs[0].boot.position.z-legs[1].boot.position.z);
      const wanted=.66*Math.tanh(lead*2.2)*move;
      jogArmSwing+=(wanted-jogArmSwing)*(dt?1-Math.exp(-dt*44):1);
    }
    if(!previewPose&&chibiStarter)starter?.setSmile?.(reduced||airborne||speed>.45?0:.31*Math.max(0,Math.sin(time*.82-.7))**4);
    for(let i=0;i<2;i++){
      const side=legs[i].s;
      arms[i].rotation.x=(springJog?(i===0?1:-1)*jogArmSwing:-side*(customHair?.46+.16*run:.53+.20*run)*gait*move)+.035*idle*(1-move);
      if(elbows[i])elbows[i].rotation.x=chibiStarter?-(.11+(.30+.26*run+Math.max(0,side*gait)*.15)*move):springJog?-(.065+.065*run)*move:-(.11+.31*run+Math.max(0,side*gait)*.18)*move;
      arms[i].rotation.z=side*(springJog?.085+.032*move:.13+.06*move);
      if(i===1&&workReach>0){arms[i].rotation.x-=workReach;arms[i].rotation.z*=1-.50*Math.min(1,workReach);}
      if(feedScoop){
        if(i===1){
         arms[i].rotation.x=-.54-.43*feedDip-.30*feedLift;
         arms[i].rotation.z=.09+.05*feedDip;
         if(elbows[i])elbows[i].rotation.x=-.14-.93*feedLift;
         else arms[i].rotation.x-=.56*feedLift;
        }else{
         arms[i].rotation.x=.11*feedDip;arms[i].rotation.z=-.17-.14*feedDip;
         if(elbows[i])elbows[i].rotation.x=-.22*feedDip;
        }
      }
      if(curious>0){arms[i].rotation.x-=curious*(i===0?.79:.34);if(elbows[i])elbows[i].rotation.x-=curious*(i===0?.95:.57);}
      if(joy>0){arms[i].rotation.x-=1.96*joy;arms[i].rotation.z+=side*1.04*joy;if(elbows[i])elbows[i].rotation.x=-.28*joy;}
      if(previewPose){
        arms[i].rotation.x=i===0?-.13:.07;arms[i].rotation.z=side*(i===0?.090:.064);
        if(elbows[i])elbows[i].rotation.x=i===0?-.27:-.20;
      }
      if(ride){arms[i].rotation.x=-1.32;arms[i].rotation.z=side*.36;if(elbows[i])elbows[i].rotation.x=-.50;}

    }
  }
  const starter=options.starterKit?wearCanonicalStarter(T,{body,head,arms,elbows,legs,skin,teamColor:coat,starterVariant:options.starterVariant,starterNeutralPreview:options.starterNeutralPreview,starterHair:options.starterHair,starterHatColor:options.starterHatColor,starterHairLengthPct:options.starterHairLengthPct,starterHairBangs:options.starterHairBangs,starterEyeColor:options.starterEyeColor,hairColor:hair,townWardrobe:options.townWardrobe,townFace:options.townFace,townPants:options.pants,chibiStarter,softwarePortraitHead:options.softwarePortraitHead===true,fittedHairPrototype:options.prototypeFittedLongHair!==false},{softwareLOD:options.softwareLOD===true}):null;
  pose();
  return {group,pose,workHand,arms,legs,...(starter??{})};
}
