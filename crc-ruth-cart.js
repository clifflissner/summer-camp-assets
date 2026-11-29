import {RoundedBoxGeometry} from './clay-avatar/RoundedBoxGeometry.js';
const clip=(x,a,b)=>Math.min(b,Math.max(a,x));
export const RUTH_CART_ROUTE=Object.freeze([[605,455],[605,479],[605,516],[606,534],[615,543],[624,534],[625,516],[625,479],[624,450],[615,440],[606,450]]);
export function mountRuthCart(T,{stage,world,heightAt,mesh}){
 const root=new T.Group();root.name='Ruth’s purple camp golf cart';stage.add(root);
 const group=(name,p,x=0,y=0,z=0)=>{const g=new T.Group();g.name=name;g.position.set(x,y,z);p.add(g);return g;};
 const mat=new Map(),paint=color=>{if(!mat.has(color))mat.set(color,new T.MeshStandardMaterial({color,roughness:.74,metalness:0}));return mat.get(color);};
 const purple='#684490',bodyPaint='#835daa',edge='#53356f',metal='#463052',rubber='#322d35',wheelWall='#564062',ivory='#ac8cbf',seat='#9574ad',hair='#d5b77f',headColor='#cf9c81',navy='#303747',sand='#bfad86';
 const rounded=(p,color,w,h,d,x,y,z,r=.05)=>{const o=mesh(new RoundedBoxGeometry(w,h,d,2,r),paint(color),x,y,z,p);o.castShadow=o.receiveShadow=true;return o;};
 const geo=new T.SphereGeometry(1,16,10);
 const oval=(p,c,x,y,z,a,b,d)=>{const o=mesh(geo,paint(c),x,y,z,p);o.scale.set(a,b,d);o.userData.claySurface=true;return o;};
 const bar=(p,a,b,r,c)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),dir=B.clone().sub(A),M=A.clone().lerp(B,.5);
  const o=mesh(new T.CylinderGeometry(r,r,dir.length(),9),paint(c),...M.toArray(),p);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return o;};
 rounded(root,metal,1.22,.15,2.04,0,.310,-.015,.060);
 rounded(root,edge,1.21,.11,2.14,0,.406,-.014,.050);
 rounded(root,purple,1.22,.55,.69,0,.584,-.68,.129);
 const hood=rounded(root,bodyPaint,1.20,.27,.71,0,.69,.729,.126);hood.rotation.x=.08;
 rounded(root,purple,1.20,.26,.75,0,.55,.76,.097);
 rounded(root,metal,1.25,.09,.112,0,.365,1.125,.044);
 rounded(root,metal,1.24,.10,.118,0,.365,-1.105,.048);
 rounded(root,metal,1.12,.075,.87,0,.480,.108,.057);
 const floormat=rounded(root,'#3c333e',.987,.020,.72,0,.520,.126,.029);floormat.name='Textured golf cart footwell';
 for(let i=0;i<12;i++)rounded(root,'#493e4a',.946,.004,.010,0,.531,-.187+i*.054,.002);
 const brake=rounded(root,'#65586b',.113,.031,.108,-.363,.558,.466,.013);
 const gas=rounded(root,'#65586b',.058,.031,.117,-.122,.555,.484,.011);
 brake.rotation.x=-.43;gas.rotation.x=-.46;
 const dash=rounded(root,'#433545',1.046,.146,.199,0,.788,.492,.057);
 dash.rotation.x=-.24;
 rounded(root,'#68688b',.142,.071,.042,-.263,.861,.379,.015).rotation.x=-.45;

 rounded(root,seat,1.09,.146,.463,0,.758,-.247,.070);
 const back=rounded(root,ivory,1.08,.40,.14,0,.984,-.454,.065);back.rotation.x=-.14;
 for(const a of [-.380,-.185,.180,.382]){
  const piping=rounded(root,'#59416b',.041,.326,.021,a,1.001,-.374,.009);piping.rotation.x=-.14;
  rounded(root,'#59416b',.046,.014,.405,a,.830,-.24,.008);
 }
 for(const s of [-1,1]){
  bar(root,[s*.547,.74,-.525],[s*.572,.860,-.460],.025,metal);
  bar(root,[s*.572,.860,-.460],[s*.573,.862,-.067],.025,metal);
  bar(root,[s*.573,.862,-.067],[s*.548,.740,.025],.025,metal);
 }
 for(const s of [-1,1]){
  for(const z of [1.092,-1.050])rounded(root,z>0?'#b894d2':'#875274',.190,.103,.045,s*.38,z>0?.640:.572,z,.025);
  bar(root,[s*.53,.68,.77],[s*.49,1.89,.57],.024,metal);
  bar(root,[s*.53,.66,-.80],[s*.50,1.89,-.72],.028,metal);

 }
 rounded(root,purple,1.31,.105,1.79,0,1.909,-.074,.051);
 rounded(root,'#70518c',1.27,.115,1.75,0,1.977,-.076,.056);
 rounded(root,edge,.75,.066,.249,0,.617,1.095,.047);
 const tireGeo=new T.CylinderGeometry(.236,.236,.132,18).rotateZ(Math.PI/2),hubGeo=new T.CylinderGeometry(.110,.110,.142,13).rotateZ(Math.PI/2),wheels=[];
 for(const s of [-1,1])for(const axle of [-1,1]){
  const turn=group('Steering knuckle',root,s*.56,.240,axle*.707),spin=group('Rolling tire',turn);
  mesh(tireGeo,paint(rubber),0,0,0,spin);mesh(hubGeo,paint(wheelWall),0,0,0,spin);
  for(let i=0;i<5;i++){
   const angle=i*2*Math.PI/5;
   rounded(spin,ivory,.040,.027,.034,s*.079,.065*Math.sin(angle),.065*Math.cos(angle),.012);
  }
  wheels.push({turn,spin,front:axle===1});
 }
 const wheel=group('Purple golf cart steering wheel',root,-.278,1.084,.360);
 wheel.rotation.x=-.62;
 const steer=group('Rotating steering wheel and grip',wheel);
 mesh(new T.TorusGeometry(.150,.021,9,22),paint(metal),0,0,0,steer);
 for(const angle of [-Math.PI/2,.53,2.62]){
  const X=Math.cos(angle),Y=Math.sin(angle);
  bar(steer,[X*.019,Y*.019,.006],[X*.134,Y*.134,.009],.018,'#76637e');
 }
 mesh(new T.CylinderGeometry(.043,.047,.021,17).rotateX(Math.PI/2),paint('#5c4566'),0,0,.018,steer);
 bar(root,[-.287,.643,.647],[-.278,1.084,.362],.024,metal);

 const ruth=group('Ruth - stylized portrait driver',root,-.285,.838,-.239);
 oval(ruth,navy,0,.193,-.041,.187,.211,.116);
 oval(ruth,sand,0,.08,.016,.155,.113,.113);
 for(const s of [-1,1]){
  bar(ruth,[s*.078,.013,-.061],[s*.098,-.041,.264],.070,navy);
  bar(ruth,[s*.098,-.041,.264],[s*.105,-.243,.342],.055,navy);
  rounded(ruth,metal,.097,.070,.182,s*.107,-.270,.385,.034);
 }
 const head=group('Ruth’s head and gaze',ruth,0,.472,.005);
 oval(head,headColor,0,0,0,.124,.156,.111);
 const flax='#e2c393',shadowHair='#b79b6e',hairLight='#e9d0a5';
 oval(head,hair,0,.069,-.040,.133,.107,.111);
 const part=oval(head,hairLight,-.045,.098,.037,.086,.057,.065);part.rotation.z=-.47;
 const sweep=oval(head,flax,.066,.085,.035,.081,.068,.068);sweep.rotation.z=.40;
 for(const sign of [-1,1]){
  const wave=oval(head,sign<0?flax:hair,sign*.107,-.064,-.037,.046,.160,.075);wave.rotation.z=sign*.12;
  oval(head,shadowHair,sign*.106,-.153,-.044,.045,.095,.066).rotation.z=sign*.18;
  oval(head,flax,sign*.131,-.190,-.004,.053,.046,.055).rotation.z=-sign*.30;
  oval(head,headColor,sign*.120,-.020,.012,.022,.034,.020);
  oval(head,'#ae7d64',sign*.055,-.041,.093,.022,.019,.015);
  oval(head,'#d6c5a5',sign*.042,.023,.092,.028,.008,.015);
  oval(head,'#ece0cc',sign*.042,.008,.105,.024,.012,.010);
  oval(head,'#5b5049',sign*.041,.008,.114,.011,.012,.007);
  oval(head,'#fff1d7',sign*.041-.003,.011,.119,.003,.003,.003);
 }
 oval(head,headColor,0,-.027,.112,.025,.029,.023);
 bar(head,[-.036,-.063,.102],[0,-.071,.110],.006,'#915d53');
 bar(head,[0,-.071,.110],[.037,-.059,.102],.005,'#915d53');
  const arms=[];
 for(const s of [-1,1]){
  const shoulder=new T.Vector3(-.285+s*.139,1.102,-.265),elbow=new T.Vector3(-.285+s*.178,.969,-.027);
  bar(root,shoulder.toArray(),elbow.toArray(),.045,navy);
  const fore=mesh(new T.CylinderGeometry(.037,.043,1,9),paint(navy),0,0,0,root),hand=oval(root,headColor,0,0,0,.044,.037,.041);
  arms.push({s,elbow,fore,hand});
 }
 const lengthVector=new T.Vector3(),up=new T.Vector3(0,1,0);
 const path=new T.CatmullRomCurve3(RUTH_CART_ROUTE.map(([u,v])=>{const [x,z]=world(u,v);return new T.Vector3(x,0,z);}),true);
 path.arcLengthDivisions=240;
 const length=path.getLength(), at=m=>escape?escape.getPointAt(clip(m/escapeLength,0,1)):path.getPointAt((m/length+2)%1);
 let meters=2.2,speed=0,tire=0,steerAngle=0,dwell=0,lastStop=-1,escape=null,escapeLength=0,hidden=false;
 const heading=m=>{const p=at(m-.24),q=at(m+.31);return Math.atan2(q.x-p.x,q.z-p.z);};
 const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 let yaw=heading(meters);
 const collisionBox=[RUTH_CART_ROUTE[0][0]-4,RUTH_CART_ROUTE[0][1]-7,8,14,0];
 const off=()=>{root.visible=false;collisionBox.splice(0,5,-10000,-10000,0,0,0);return {speed:0,meters,steerAngle,phase:'off-duty'};};
 const actorsNearby=(x,z,p,actors)=>Math.hypot(x-(p?.x??Infinity),z-(p?.z??Infinity))<2.05||
  actors.some(a=>a.rig?.root.visible&&Math.hypot(x-a.rig.root.position.x,z-a.rig.root.position.z)<1.70);
 function update(dt,{player=null,actors=[],clear=()=>true,night=false}={}){
  if(night&&dt===0){hidden=true;return off();}
  if(hidden){
   if(night)return off();
   hidden=false;escape=null;meters=2.2;speed=0;lastStop=-1;dwell=0;yaw=heading(meters);
  }
  root.visible=true;
  let atNow=at(meters);
  if(night&&!escape){
   const [u,v]=[atNow.x/.12+615,atNow.z/.12+190];
   if(u<612&&v>=512&&v<529&&Math.cos(heading(meters))>.75){
    escape=new T.CatmullRomCurve3([atNow,[607,552],[613,576],[617,610],[622,640],[624,683]].flatMap(p=>{
     if(p.isVector3)return [p];const [x,z]=world(...p);return [new T.Vector3(x,0,z)];
    }));
    escape.arcLengthDivisions=140;escapeLength=escape.getLength();meters=0;dwell=0;
   }
  }
  if(escape&&meters>=escapeLength-.012){hidden=true;return off();}
  const look=at(meters+2.2),near=actorsNearby(look.x,look.z,player,actors)||actorsNearby(atNow.x,atNow.z,player,actors);
  if(!escape){
   const stop=Math.floor(meters/(length/2)),mark=stop*length/2;
   if(stop>lastStop&&meters-mark<.62&&mark>0){lastStop=stop;dwell=.90;}
   if(dwell>0)dwell=Math.max(0,dwell-dt);
  }
  const a=heading(meters),b=heading(meters+1.12),curve=delta(b,a),safe=clear(look.x,look.z);
  const want=near||!safe||dwell>0?0:(escape?2.35:1.95)-.7*clip(Math.abs(curve)/.88,0,1);
  speed+=(want-speed)*-Math.expm1(-(want?2.65:8)*dt);
  if(!want&&speed<.025)speed=0;
  const step=speed*dt;meters+=step;tire-=step/.236;
  const p=at(meters);
  root.position.set(p.x,heightAt(p.x,p.z)+.042,p.z);
  yaw+=delta(heading(meters),yaw)*-Math.expm1(-9*dt);root.rotation.y=yaw;
  steerAngle+=(clip(curve*1.4,-.54,.54)-steerAngle)*-Math.expm1(-8*dt);
  steer.rotation.z=-steerAngle*1.1;
  for(const w of wheels){w.spin.rotation.x=tire;if(w.front)w.turn.rotation.y=steerAngle;}
  head.rotation.y=steerAngle*.61;head.rotation.z=-steerAngle*.12;
  const sa=Math.sin(steer.rotation.z),ca=Math.cos(steer.rotation.z),wx=Math.cos(wheel.rotation.x),wz=Math.sin(wheel.rotation.x);
  for(const {s,elbow,fore,hand} of arms){
   const gx=s*.146*ca,gy=s*.146*sa;
   hand.position.set(wheel.position.x+gx,wheel.position.y+gy*wx,wheel.position.z+gy*wz);
   lengthVector.copy(hand.position).sub(elbow);fore.position.copy(elbow).lerp(hand.position,.5);fore.scale.y=lengthVector.length();fore.quaternion.setFromUnitVectors(up,lengthVector.normalize());
  }
  collisionBox[0]=root.position.x/.12+615-5;collisionBox[1]=root.position.z/.12+190-8;
  collisionBox[2]=10;collisionBox[3]=16;collisionBox[4]=yaw;
  return {speed,meters,steerAngle,phase:escape?'returning':'on-duty'};
 }
 update(0);
 return {root,update,collisionBox,routeLength:length};
}
