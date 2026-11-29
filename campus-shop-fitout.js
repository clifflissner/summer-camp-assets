import {addCollegeDecor} from './campus-college-decor.js?v=213';
import {CAMPUS_SCHOOLS,CAMPUS_NAME_HOODIES,mountSchoolMarks} from './campus-school-marks.js?v=213';
// The photo references inform the fixtures, not the names on the merchandise.
export const CAMPUS_LOFT=Object.freeze({left:-3.38,right:-.72,front:-2.76,back:-6.60,height:2.43,stairX:-2.12,stairWidth:1.52,foot:1.44,steps:14});
const q=CAMPUS_LOFT, stairHalf=q.stairWidth/2;
export function campusFloor(x,z){
 if(z<=q.front&&z>=q.back&&x>=q.left&&x<=q.right)return q.height;
 if(z>q.front&&z<q.foot&&Math.abs(x-q.stairX)<stairHalf)
  return q.height*(q.foot-z)/(q.foot-q.front);
 return 0;
}
export function fitOutCampus(T,scene,put,{width,depth}){
 const ink='#49323e', pine='#b78458', maple='#dab480', cream='#f6ddb3', plum='#765572', blue='#4e7687';
 const hues=['#a04451','#526f96','#d3a15b','#e9debf','#c66e64','#626785','#5c8476'];
 const L=depth/2,solid=[],mark=mountSchoolMarks(T,scene);
 const box=(n,w,h,d,x,y,z,c,a)=>put(n,w,h,d,x,y,z,c,a);
 const coll=(x,z,w,d,level=0)=>solid.push({x,z,w,d,level});
 const top=(name,w,d,x,z,y,c)=>{const o=box(name,w,.078,d,x,y-.039,z,c);return o;};
 function sign(title,subtitle,x,y,z,w=2.4,yaw=0,color=plum){
  const c=globalThis.document?.createElement('canvas');if(!c)return;
  c.width=768;c.height=256;const g=c.getContext('2d');
  if(!g)return;
  const paint=()=>{
   g.clearRect(0,0,768,256);g.beginPath();g.roundRect(14,15,740,226,49);g.fillStyle=color;g.fill();
   g.lineWidth=7;g.strokeStyle=cream;g.stroke();g.fillStyle=cream;g.textAlign='center';g.textBaseline='middle';
   g.font='82px Lobster, Georgia';g.fillText(title,384,112,665);
   g.font='bold 31px Georgia';g.fillText(subtitle,384,183,630);
   for(const a of [69,699]){g.beginPath();g.moveTo(a,50);g.lineTo(a+9,65);g.lineTo(a,80);g.lineTo(a-9,65);g.closePath();g.fill();}
  };
  paint();const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  globalThis.document.fonts?.load('82px Lobster').then(()=>{paint();tex.needsUpdate=true;}).catch(()=>{});
  const o=new T.Mesh(new T.PlaneGeometry(w,w/3),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
  o.name=title+' painted sign';o.position.set(x,y,z);o.rotation.y=yaw;o.userData.softDecal=.13;scene.add(o);
 }
 function orb(n,x,y,z,sx,sy,sz,c){
  const o=new T.Mesh(new T.SphereGeometry(1,9,6),new T.MeshStandardMaterial({color:c,roughness:.85}));o.name=n;o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.userData.softClip=true;scene.add(o);return o;
 }
 function railX(x,z1,z2,y){
  box('Maple loft handrail',.093,.11,z2-z1,x,y+.91,(z1+z2)/2,ink);
  for(let z=z1;z<=z2+.001;z+=.36)box('Loft spindle',.062,.88,.062,x,y+.45,z,pine);
 }
 function railZ(z,x1,x2,y){
  box('Maple loft handrail',x2-x1,.11,.093,(x1+x2)/2,y+.91,z,ink);
  const n=Math.ceil((x2-x1)/.36);
  for(let i=0;i<=n;i++)box('Loft spindle',.062,.88,.062,x1+(x2-x1)*i/n,y+.45,z,pine);
 }
 const lx=(q.left+q.right)/2,lz=(q.front+q.back)/2;
 for(let k=0;k<10;k++){
  const b=(q.right-q.left)/10;
  top('Loft floorboard',b-.008,q.front-q.back,q.left+(k+.5)*b,lz,q.height,k%3?maple:'#cd9e70');
 }
 for(const x of [q.left+.05,q.right-.05]){
  box('Loft support beam',.14,.22,q.front-q.back,x,q.height-.15,lz,ink);
  railX(x,q.back+.04,q.front-.028,q.height);
  for(const z of [q.back+.14,q.front-.15])box('Loft support post',.16,q.height-.18,.16,x,(q.height-.18)/2,z,pine);
 }
 railZ(q.back+.04,q.left+.05,q.right-.05,q.height);
 railZ(q.front-.025,q.left+.05,q.stairX-stairHalf,q.height);
 railZ(q.front-.025,q.stairX+stairHalf,q.right-.05,q.height);
 const run=(q.foot-q.front)/q.steps,rise=q.height/q.steps;
 for(let i=0;i<q.steps;i++){
  const z=q.foot-(i+.5)*run,y=(i+.5)*rise;
  box('Rounded stair tread',q.stairWidth,.112,run+.014,q.stairX,y-.056,z,i%3?maple:'#cf9a6e');
  box('Stair riser',q.stairWidth-.045,rise,.043,q.stairX,y-rise/2,z+run/2-.025,pine);
 }
 for(const s of [-1,1]){
  const x=q.stairX+s*(stairHalf-.035),len=Math.hypot(q.foot-q.front,q.height);
  const o=box('Continuous stair rail',.098,.098,len,x,.90+q.height/2,(q.front+q.foot)/2,ink);
  o.rotation.x=Math.atan2(q.height,q.foot-q.front);
  for(let i=0;i<=q.steps;i+=2){const z=q.foot-i*run,y=i*rise;box('Stair spindle',.064,.90,.064,x,y+.44,z,pine);}
 }
 // Keep the central aisle clear from the porch to the lake deck.
 top('Store runner',1.24,11.8,0,.05,.018,'#708a80').userData.road=-1;
 for(const x of [-.52,.52]){
  const stripe=box('Runner cream pinstripe',.035,.018,11.56,x,.019,.05,cream);stripe.userData.road=-.8;
 }
 sign('Campus Store','CHIPPEWA RANCH CAMP',0,3.22,L-.17,2.83,Math.PI);
 sign('College Gear','HOODIES  •  TEES  •  CREWNECKS',3.42,2.64,.05,2.22,-Math.PI/2,blue);
 box('Loft sign backing',2.25,.72,.12,-2.05,3.80,-6.465,ink);
 sign('The Loft','STAIRS  •  CAMP KEEPSAKES',-2.05,3.80,-6.38,2.28,0);
 sign('Checkout','CAMP FINDS',2.68,2.33,-5.34,1.85,0);
 function fold(x,y,z,c,w=.39,d=.34){box('Folded sweatshirt',w,.087,d,x,y+.0435,z,c);}
 function shirt(x,y,z,c,side,school){
  box('Hanging tee body',.075,.48,.32,x,y,z,c);
  for(const d of [-1,1]){
   const long=school&&school.garment!=='Tee';
   const o=box(long?'Long sleeve':'Tee sleeve',.082,long?.35:.18,long?.107:.139,x,y+(long?.023:.123),z+.193*d,c);o.rotation.x=d*(long?.18:.35);
  }
  if(school?.garment==='Hoodie')box('Fleece hood behind neckline',.102,.16,.19,x+side*.04,y+.235,z,c);
  if(school)mark(school,x,y,z,side);
  else box('Camp emblem patch',.022,.095,.107,x-side*.048,y+.04,z,cream);
  box('Wood coat hanger',.055,.044,.35,x,y+.25,z,ink);
 }
 function rack(x,z,n,side,name,schools=[]){
  const d=n*.59;
  box(name+' base',.65,.22,d+.15,x,.12,z,pine);
  box(name+' lower ledge',.65,.079,d+.15,x,.53,z,maple);
  box(name+' top ledge',.66,.081,d+.15,x,2.04,z,maple);
  box(name+' hanger rod',.052,.061,d,x,1.75,z,ink);
  for(const zz of [z-d/2,z+d/2])box(name+' upright',.082,1.92,.088,x,.99,zz,ink);
  for(let i=0;i<n;i++){
   const zz=z+(i-(n-1)/2)*.59;
   const school=schools[i];
   shirt(x,1.44,zz,school?.color??hues[(i+(side>0?0:3))%hues.length],side,school);
   for(let k=0;k<2+i%2;k++)fold(x,.575+k*.074,zz,hues[(i+k+2)%hues.length]);
   orb('Soft cap crown',x,2.125,zz,.13,.082,.155,hues[(i+4)%hues.length]);
   orb('Soft cap brim',x-side*.108,2.085,zz,.14,.018,.136,hues[(i+4)%hues.length]);
  }
  coll(x,z,.67,d+.17);
 }
 for(let i=0;i<13;i++)box('Maple slatwall board',.081,.17,4.53,4.14,.15+i*.19,.46,i%3?maple:'#cc9a6b');
 rack(3.78,.46,7,1,'Maple team gear wall',CAMPUS_SCHOOLS.slice(0,7));
 rack(-3.77,3.63,5,-1,'Maple tee wall',CAMPUS_SCHOOLS.slice(7,10));
 sign('More College Gear','WILDCATS  •  LONGHORNS  •  GAMECOCKS',-3.45,2.68,3.63,2.29,Math.PI/2,plum);
 rack(-3.77,-.04,CAMPUS_NAME_HOODIES.length,-1,'Campus name hoodie rack',CAMPUS_NAME_HOODIES);
 sign('Campus Hoodies','FIVE NEW SCHOOLS',-3.45,2.68,-.04,2.29,Math.PI/2,blue);
 addCollegeDecor(T,scene,box,depth);
 box('Midfloor display table',1.18,.13,2.28,1.94,.85,1.62,maple);
 for(const x of [1.47,2.41])for(const z of [.64,2.60])box('Table turned foot',.118,.79,.118,x,.41,z,pine);
 coll(1.94,1.62,1.19,2.30);
 for(let i=0;i<4;i++)for(let k=0;k<2+i%2;k++)for(const x of [1.67,2.19])
  fold(x,.92+k*.074,.78+i*.55,hues[(i+k+(x>2?3:0))%hues.length],.40,.36);
 box('Checkout counter',2.21,.88,.82,2.49,.44,-3.78,blue);
 box('Rounded checkout counter top',2.33,.115,.94,2.49,.93,-3.78,maple);
 box('Checkout painted inset',1.91,.24,.05,2.49,.54,-3.356,cream);
 box('Register case',.36,.23,.27,2.98,1.10,-3.84,ink,-.07);
 box('Register display',.27,.079,.02,2.98,1.15,-3.696,'#9db5a1');
 for(let i=0;i<3;i++)fold(1.98,1+i*.075,-3.73,hues[2+i],.45,.36);
 coll(2.49,-3.78,2.33,.94);
 for(const x of [2.2,2.84,3.48]){
  box('Souvenir wall cubby',.56,.86,.46,x,.45,-5.45,pine);
  for(let k=0;k<2;k++)fold(x,.90+k*.077,-5.45,hues[k+1],.44,.32);
  coll(x,-5.45,.56,.46);
 }
 // Upstairs: a patch display and a little padded window-seat nook.
 const y=q.height;
 box('Upstairs window seat base',1.48,.36,.46,-2.08,y+.18,-6.21,pine);
 box('Upstairs soft window seat',1.51,.13,.52,-2.08,y+.41,-6.21,plum);
 for(const [i,x] of [-2.49,-2.05,-1.63].entries())box('Loft seat cushion',.35,.29,.16,x,y+.59,-6.38,hues[i+2],(i-1)*.14);
 coll(-2.08,-6.21,1.51,.52,y);
 top('Woven loft rug',1.46,1.94,-2.03,-4.81,y+.02,'#ad6263').userData.softDepthBias=.015;
 box('Keepsake display',.43,.91,1.22,-3.07,y+.48,-4.82,blue);
 coll(-3.07,-4.82,.43,1.22,y);
 for(let i=0;i<4;i++)orb('Embroidered camp patch',-3.035,y+1.01,-5.27+i*.28,.13,.035,.12,hues[i+2]);
 const lamps=[];
 for(const [i,z] of [4.86,2.14,-.75,-3.2,-5.60].entries()){
  const yy=4.50+(i%2)*.22;
  box('Pendant suspension cord',.024,yy>4.6?2.65:2.88,.024,.34,yy+1.32,z,ink);
  orb('Clay pendant shade',.34,yy,z,.30,.14,.30,[blue,plum,'#ae7774'][i%3]);
  const bulb=orb('Warm pendant globe',.34,yy-.116,z,.20,.075,.20,'#ffe3a6');
  bulb.material.emissive.set('#e7ac58');bulb.material.emissiveIntensity=.30;lamps.push(bulb);
 }
 const light=new T.PointLight('#ffd6a0',18,10,2);light.position.set(.34,3.75,.72);scene.add(light);
 const upper=new T.PointLight('#ffdfb0',8,6,2);upper.position.set(-1.65,y+1.53,-4.65);scene.add(upper);
 return {floor:campusFloor,clear(x,z){
  const level=campusFloor(x,z);
  return !solid.some(s=>Math.abs(level-s.level)<.28&&Math.abs(x-s.x)<s.w/2+.24&&Math.abs(z-s.z)<s.d/2+.24);
 },step(x,z,fromX,fromZ){return Math.abs(campusFloor(x,z)-campusFloor(fromX,fromZ))<=.22;},
 cameraClear(x,z,fromX,fromZ){return Math.abs(campusFloor(x,z)-campusFloor(fromX,fromZ))<.63;},
 animate(t,reduced){for(const [i,l] of lamps.entries())l.material.emissiveIntensity=.30+(reduced?0:.035*Math.sin(t*1.5+i));},
 shopkeeper:{x:2.48,z:-4.52}};
}
