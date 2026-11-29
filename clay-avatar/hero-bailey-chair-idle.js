import {cedarDrawing,londonPaperReaction,makeCrayonProps,makeLooseSketch} from './picker-crayon.js?v=263';
import {lennoxWatchCue,makePickerWatch,sukiPhoneCue,makePickerPhone} from './picker-props.js?v=241';
import {portraitBailey} from './picker-portrait.js?v=239';
import {makeTeamShirtPrint} from './team-shirt-print.js?v=213';
import {butterflyAt} from './picker-butterfly.js?v=221';
import {CAMP_REST_POSES,campRestFoot} from '../crc-idle-rest.js?v=236';
import {makeWalkingHems} from './walking-hem.js?v=236';
import {fitTrouserClearance} from './trouser-clearance.js?v=173';
import {rainCamper,makePickerRainProps,cedarDryFrog,baileyChairStage,baileyChairFeet,BAILEY_CHAIR_HEIGHT} from './picker-rain.js?v=265';
import {makeCedarFreckles} from './cedar-look.js?v=164';
import {CAMPER_SKIN} from './camper-finish.js?v=164';
import {makeZoeLips} from './zoe-lips.js?v=271';
import {fitCamperPackCords} from './camper-pack-cords.js?v=164';
import {makeZoeFleecePrint} from './zoe-fleece-print.js?v=164';
import {pickerGesture,camperIdle,pickerOpening} from './picker-motion.js?v=241';
import {zoeAccent,makePonySpring} from './zoe-motion.js?v=222';
import {makeZoeVinyl} from './zoe-vinyl.js?v=164';
import {makeCamperEyes} from './camper-eyes.js?v=271';
import {faceDepth,faceHalfWidth,faceFront,faceHeight,faceExpression,BAILEY_MOUTH_LIFT} from './face-sculpt.js?v=271';
import {makeTorsoTailor,fitTorsoPoint,SHOULDER_FIT} from './camper-torso.js?v=164';
import {makeCamperSleeve} from './camper-sleeve.js?v=252';
import {makeCamperLeg} from './camper-leg.js?v=219';
import {makeYoungLondon,YOUNG_LONDON} from './young-london.js?v=223';
import {makeLondonJersey} from './london-jersey.js?v=172';
import {makePresetHair} from './preset-hair-chair-idle.js?v=1';
import * as T from 'three';
import * as G from './gait.js?v=crc-sprint1';
import {DEFAULT_SKIN,DEFAULT_HAIR,SKIN_STOPS,sliderUnit} from './avatar-look.js';
import {blinkAt,glanceAt} from './expression.js';
import {makeMouthMotion} from './mouth.js';
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js';
const sgeo=new T.SphereGeometry(1,24,18), small=new T.SphereGeometry(1,12,9), v=(x,y,z)=>new T.Vector3(x,y,z);
export const clay=(color,roughness=.38,coat=.28,extra={})=>new T.MeshPhysicalMaterial({color,roughness,clearcoat:coat,clearcoatRoughness:roughness*.9,metalness:0,...extra});
export function ball(root,mat,p,s,rot=0,mini=false){
 const o=new T.Mesh(mini?small:sgeo,mat);o.position.set(...p);o.scale.set(...s);o.rotation.z=rot;root.add(o);o.castShadow=o.receiveShadow=true;return o;
}
export function round(root,mat,w,h,d,x,y,z,rad=.08,segments=3){
 const o=new T.Mesh(new RoundedBoxGeometry(w,h,d,segments,rad),mat);o.position.set(x,y,z);root.add(o);o.castShadow=o.receiveShadow=true;return o;
}
export function cord(root,mat,points,width=.015,steps=18){
 const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>v(...p))),steps,width,7,false),mat);
 root.add(o);o.castShadow=o.receiveShadow=true;return o;
}
function form(root,mat,profile,depth=1){
 const o=new T.Mesh(new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),30),mat);
 o.scale.z=depth;o.castShadow=o.receiveShadow=true;root.add(o);return o;
}
const craftBall=ball,craftRound=round,craftCord=cord,craftForm=form;
const liteBall=new T.SphereGeometry(1,8,6),softBall=new T.SphereGeometry(1,14,10);
const smoothStep=a=>a*a*(3-2*a);
const unit=x=>Math.min(1,Math.max(0,x));
const mix=(a,b,t)=>a+(b-a)*t;
const smoothMin=(a,b,k)=>Math.min(a,b)-Math.max(0,k-Math.abs(a-b))**2/(4*k);
export const cycleMeters=run=>G.strideProfile(run).nominal;
export const travelMeters=run=>G.strideProfile(run).ground;
const BAILEY_CHAIR_POSE=Object.freeze({kind:'chair-hug',hip:.609,back:-.115,
 x:[.193,.206],z:[.018,.014],pitch:[0,0],lean:.82,neck:.075});
const BAILEY_CHAIR_UPRIGHT=Object.freeze({...BAILEY_CHAIR_POSE,lean:.122,neck:-.067});
const PICKER_GROUND_REST=Object.freeze({
 blond:{...CAMP_REST_POSES.blond,hip:.322,back:-.329,x:[.165,.153],z:[-.416,-.414],lean:.051},
 youngLondon:{...CAMP_REST_POSES.youngLondon,hip:.121,back:-.174,lean:.254},
 braids:{...CAMP_REST_POSES.braids,hip:.211,back:-.207,x:[.096,.165],z:[-.148,.337],lean:.187,neck:-.08},
});
export function makeHero({detail='full',shirt=null,strap=null,pants=null,shoes=null,bag=true}={}){
 const smallMode=detail==='npc',simple=detail!=='full';
 const ball=(root,mat,p,s,rot=0,mini=false)=>{
  const o=craftBall(root,mat,p,s,rot,mini);
  if(simple)o.geometry=smallMode||mini?liteBall:softBall;
  return o;
 };
 const round=(root,mat,w,h,d,x,y,z,rad=.08,segments=3)=>craftRound(root,mat,w,h,d,x,y,z,rad,simple?1:segments);
 const cord=(root,mat,points,width=.015,steps=18)=>{
  if(!simple)return craftCord(root,mat,points,width,steps);
  const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>v(...p))),Math.max(4,Math.round(steps*(smallMode?.45:.65))),width,smallMode?4:5,false),mat);
  root.add(o);return o;
 };
 const form=(root,mat,profile,depth=1)=>{
  if(!simple)return craftForm(root,mat,profile,depth);
  const o=new T.Mesh(new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),smallMode?10:17),mat);
  o.scale.z=depth;root.add(o);return o;
 };
 const root=new T.Group(), torso=new T.Group(), head=new T.Group();root.add(torso);torso.position.z=0;torso.add(head);head.position.set(0,1.679,0);head.scale.setScalar(1.15);head.name="Vinyl toy head";torso.name="Camper torso";
 const tailored=makeTorsoTailor(T,torso),hangWalkingHems=makeWalkingHems(T,torso);
 let shoulderLift=0;
 const fitShoulder=smallMode?{x:.240,y:1.268}:SHOULDER_FIT;
 const skin=clay(0xd99062,.48,.19,{sheen:.21,sheenColor:new T.Color(0xf4ab7e),sheenRoughness:.71});
 const blush=clay(0xbf7966,.68,.05);
 const warm=clay(0xd17a60,.57,.16), freckle=clay(0xa25c41,.58,.10);
 const brow=clay(0x472719,.44,.22),hair=clay(0x65351e,.72,.075),hairHi=clay(0x794226,.74,.06),hairLow=clay(0x573120,.77,.055);
 const brick=clay(shirt??0x657858,.55,.24,{sheen:.26,sheenColor:new T.Color(0xb7bd85),sheenRoughness:.72});
 const terracotta=clay(strap??0x465b44,.52,.20), thread=clay(0xc0cba3,.54,.12), grey=clay(pants??0x908778,.57,.21),greyDark=clay(0x746c61,.56,.19);
 const dark=clay(0x41251b,.34,.54),leather=clay(0x633823,.36,.51),piping=clay(0x9e5a36,.39,.37);
 const brass=clay(0xe0af62,.26,.48,{metalness:.57}),sock=clay(0xebd9c0,.54,.18),sole=clay(0xa18765,.52,.25),shoe=clay(shoes??0xe9d8b7,.48,.25);
 const white=clay(0xffeadb,.32,.26),iris=clay(0x79502c,.34,.37),black=clay(0x2d1b18,.24,.47),ink=clay(0x69322a,.56,.10);
 const highlight=new T.MeshBasicMaterial({color:0xfff6e3});
 const crewneck=form(torso,brick,[[.765,0],[.765,.20],[.79,.254],[.87,.283],[1.01,.296],[1.17,.301],[1.25,.291],[1.30,.270],[1.326,.235],[1.345,.189],[1.360,.147],[1.369,.113],[1.371,.088]],.72);
 crewneck.name='Oversized moss camp crewneck';

 const standardNeck=form(torso,skin,[[1.270,0],[1.287,.105],[1.319,.106],[1.350,.090],[1.379,.078],[1.408,.076],[1.460,.078],[1.500,.074],[1.531,0]],.85);
 standardNeck.name='Standard camper neck';
 const baileyNeck=form(torso,skin,[[1.270,0],[1.287,.105],[1.319,.099],[1.342,.087],[1.361,.079],[1.381,.074],[1.405,.071],[1.430,.069],[1.462,.068],[1.496,.067],[1.527,0]],.85);
 baileyNeck.name='Bailey recessed neck';baileyNeck.visible=false;
 const neckPts=baileyNeck.geometry.attributes.position;
 for(let i=0;i<neckPts.count;i++){
  const y=neckPts.getY(i);
  neckPts.setZ(i,neckPts.getZ(i)-.043*T.MathUtils.smoothstep(y,1.32,1.46));
 }
 neckPts.needsUpdate=true;baileyNeck.geometry.computeVertexNormals();baileyNeck.geometry.computeBoundingSphere();

 const zoeNeck=form(torso,skin,[[1.310,0],[1.322,.103],[1.346,.095],[1.366,.081],[1.386,.071],[1.416,.063],[1.447,.060],[1.478,.061],[1.508,.068],[1.527,.055],[1.539,0]],.88);
 zoeNeck.name='Zoe slender neck';zoeNeck.visible=false;
 const knit=form(torso,terracotta,[[1.361,.125],[1.369,.124],[1.378,.113],[1.382,.104]],.76);
 knit.name='Rounded knit collar';
 const fleece=form(torso,brick,[[.768,.203],[.767,.233],[.776,.246],[.789,.254],[.818,.266],[.867,.282],[.945,.295],[1.035,.302],[1.121,.310],[1.249,.301],[1.305,.268],[1.354,.198],[1.363,.133],[1.355,.120]],.74);
 fleece.name='Zoe oversized fleece sweatshirt';fleece.visible=false;
 // Broad fabric folds near the waistband, fading into the soft chest.
 const fp=fleece.geometry.attributes.position;
 for(let i=0;i<fp.count;i++){
  const [x,y,z]=[fp.getX(i),fp.getY(i),fp.getZ(i)],angle=Math.atan2(z,x);
  const hem=Math.exp(-(((y-.861)/.088)**2)), side=Math.exp(-(((y-1.02)/.17)**2));
  const wave=hem*(.017*Math.cos(angle*8+y*31)+.012*Math.sin(angle*5-y*18))+side*.012*Math.sin(angle*4+y*17);
  // A draped fleece front blends into the waist without a hard lower panel.
  const front=z>0?1-.205*(1-smoothStep(unit((y-.785)/.455))):1;
  fp.setXYZ(i,x*(1+wave),y,z*(1+wave)*front);
 }
 fp.needsUpdate=true;fleece.geometry.computeVertexNormals();
 const rib=clay(0x858992,.91,0),zoeBlue=clay(0xa5c2de,.91,0);
 const zoeSmoothCloth=clay(0x969ba3,.94,0),zoeHeather=clay(0x969ba3,.94,0,{vertexColors:true}),zoePants=clay(0x90949b,.94,0);
 function marl(mesh,m,amp=.09){
  const g=mesh.geometry,a=g.attributes.position,c=[];
  for(let i=0;i<a.count;i++){
   const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
   const v=1+amp*(.56*Math.sin(x*247+y*377+z*155)*Math.cos(y*531-z*130)+.44*Math.sin(x*69+z*121));
   c.push(v,v,v);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));mesh.material=m;
  mesh.userData.softStarterSurface=true;
 }
 marl(fleece,zoeHeather);
 // The knitted band is a color in the same cloth surface, not a raised ring.
 const fc=fleece.geometry.attributes.color;
 for(let i=0;i<fc.count;i++){
  const y=fp.getY(i),a=Math.atan2(fp.getX(i),fp.getZ(i));
  const knit=(1-smoothStep(unit((y-.783)/.028)))*(.14+.024*Math.cos(a*34));
  fc.setXYZ(i,fc.getX(i)*(1-knit),fc.getY(i)*(1-knit),fc.getZ(i)*(1-knit));
 }
 fleece.name='Zoe oversized grey fleece crewneck';
 const zoeCollar=form(torso,rib,[[1.346,.123],[1.353,.130],[1.357,.133],[1.359,.122],[1.353,.116]],.75);
 zoeCollar.name='Zoe ribbed crewneck';zoeCollar.visible=false;
 const blueNeckInset=form(torso,zoeBlue,[[1.331,.139],[1.344,.126],[1.352,.108],[1.356,.093],[1.353,.075]],.74);
 blueNeckInset.name='Zoe light-blue collar underlayer';blueNeckInset.visible=false;
 const patch=round(torso,thread,.093,.071,.019,0,1.138,.217,.018);
 patch.rotation.z=.07;patch.name='Embroidered camp pennant patch';
 const patchStitch=cord(torso,terracotta,[[-.034,1.124,.228],[-.011,1.152,.229],[.006,1.133,.229],[.018,1.145,.229],[.038,1.123,.228]],.004,8);
 const everydayPack=new T.Group();everydayPack.name='Original leather backpack';torso.add(everydayPack);
 const standardStraps=new T.Group(),roomyStraps=new T.Group();everydayPack.add(standardStraps,roomyStraps);roomyStraps.visible=false;
 if(bag){
 const pack=round(everydayPack,dark,.460,.488,.244,0,1.075,-.224,.095);
 pack.rotation.x=-.07;
 round(everydayPack,leather,.434,.243,.122,0,1.213,-.346,.085);
 round(everydayPack,leather,.320,.189,.099,-.025,1.011,-.365,.058);
 round(everydayPack,piping,.054,.19,.027,0,1.145,-.418,.014);
 round(everydayPack,brass,.071,.050,.018,0,1.088,-.443,.015);
 for(const d of [-1,1]){
  cord(standardStraps,dark,[[d*.165,1.245,-.245],[d*.175,1.357,-.106],[d*.218,1.35,.032],[d*.205,1.214,.160],[d*.192,1.072,.176],[d*.232,.971,.143],[d*.281,.928,-.026],[d*.228,.932,-.163],[d*.196,.935,-.231]],.025);
  cord(standardStraps,piping,[[d*.172,1.341,.008],[d*.214,1.262,.128],[d*.206,1.155,.173]],.008);
  cord(roomyStraps,dark,[[d*.165,1.245,-.245],[d*.175,1.357,-.108],[d*.211,1.358,.041],[d*.213,1.234,.201],[d*.205,1.096,.216],[d*.226,.962,.178],[d*.286,.918,-.016],[d*.241,.932,-.155],[d*.196,.935,-.231]],.024);
  cord(roomyStraps,piping,[[d*.194,1.346,.039],[d*.214,1.260,.179],[d*.207,1.138,.227]],.005);
 }
 const compass=new T.Group();compass.position.set(.13,1.025,-.418);everydayPack.add(compass);
 ball(compass,brass,[0,0,0],[.060,.067,.018],0,true);
 ball(compass,sock,[0,0,-.016],[.046,.052,.010],0,true);
 cord(compass,brow,[[-.012,-.031,-.027],[.007,.008,-.027],[.013,.034,-.027]],.006,8);
 cord(everydayPack,brass,[[.136,1.163,-.393],[.16,1.113,-.414],[.13,1.080,-.425]],.008,12);
 }
 // Campers carry a gathered red drawstring sack, not the old leather pack.
 // Keep the legacy packs in the wardrobe art, with their meshes turned off.
 everydayPack.visible=false;
 const drawstringBag=new T.Group();drawstringBag.name='Chippewa red drawstring backpack';torso.add(drawstringBag);
 drawstringBag.visible=bag;
 // The charcoal cords are fitted against the clothes after the sack is seated.
 let pouch;
 const packCordMaterial=bag?clay(0x1e1e24,.86,0):null;
 if(bag){
  const nylon=clay(0xa93442,.86,.025,{vertexColors:true});
  const sack=form(drawstringBag,nylon,[[.853,0],[.857,.102],[.872,.185],[.910,.211],[.980,.212],[1.079,.188],[1.180,.152],[1.277,.108],[1.347,.072],[1.380,.048],[1.390,.010],[1.390,0]],.42);
  pouch=sack;sack.name='Gathered lightweight red fabric pouch';sack.position.z=0;sack.scale.x=.88;
  const e=sack.geometry.attributes.position,colors=[];
  for(let i=0;i<e.count;i++){
   const x=e.getX(i),y=e.getY(i),z=e.getZ(i),a=Math.atan2(z,x),t=unit((y-.85)/.54);
   const fold=Math.sin(a*6+t*5)*.022+Math.cos(a*9-t*6)*.012;
   e.setXYZ(i,x*(1+fold),y+(1-t)*.006*Math.sin(a*3),z*(1+fold)+t*.043);
   const f=.83+.17*Math.sin(a*5+t*3)**2;
   colors.push(f,f,f);
  }
  e.needsUpdate=true;sack.geometry.computeVertexNormals();sack.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));sack.userData.clayTint=true;sack.userData.claySurface=true;

 }
 // Continuous face surface; narrower jaw, cheek volume and brow ridge are sculpted into the mesh.
 function sculptFace(zoe=false){
  const g=new T.SphereGeometry(1,zoe==='waves'&&!smallMode?92:zoe?48:smallMode?15:simple?24:40,zoe==='waves'&&!smallMode?72:zoe?36:smallMode?11:simple?17:28),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const ux=p.getX(i),y=faceHeight(p.getY(i)*.309,zoe),uz=p.getZ(i),x=ux*faceHalfWidth(y,zoe,ux);
   const z=faceDepth(x,y,ux,uz,zoe);
   // Roll the lower face up and back behind the chin. Leave the crown,
   // lips and forward chin pad at their existing height.
   const turn=zoe==='waves'?T.MathUtils.smoothstep(-y,.235,.277)*T.MathUtils.smoothstep(z,.014,.137):0;
   // Lift the low rear return above the front rim's silhouette. The
   // front chin pad and separate recessed neck keep their world heights.
   const hidden=zoe==='waves'?T.MathUtils.smoothstep(-y,.238,.286)*(1-T.MathUtils.smoothstep(z,.106,.221)):0;
   const roundedRim=zoe==='waves'?.008*Math.exp(-((x/.112)**2+((y+.248)/.033)**2))*T.MathUtils.smoothstep(z,.10,.181):0;
   const hiddenCorners=zoe==='waves'?.031*T.MathUtils.smoothstep(Math.abs(x),.045,.118)*T.MathUtils.smoothstep(-y,.188,.260)*(1-T.MathUtils.smoothstep(z,.093,.168)):0;
   const polish=zoe==='waves'?Math.exp(-((x/.114)**2+((y+.235)/.038)**2))*T.MathUtils.smoothstep(z,.088,.183):0;
   p.setXYZ(i,x,y+.010*turn+.056*hidden+hiddenCorners-roundedRim+.003*polish,z-.034*turn-.018*hidden-.005*polish);
  }
  g.computeVertexNormals();g.computeBoundingSphere();
  if(zoe){
   const c=[],g2=(x,y,a,b)=>Math.exp(-((x/a)**2+(y/b)**2));
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(x),front=unit(z/.185);
    const suki=zoe==='braids',warm=g2(a-(suki?.137:.121),y+(suki?.082:.103),suki?.071:.063,.057)*front;
    const occlusion=.075*g2(a-.184,y-.147,.116,.060)*front
      +(zoe==='waves'?.019:.09)*g2(a-.088,y+.233,.151,.061)*front
      +.038*g2(x,y+.080,.055,.026)*front
      +(zoe==='waves'?.13*g2(a-.023,y+.085,.012,.011)*front:0);
    const portrait=zoe==='pony',bailey=zoe==='waves';
    const variation=bailey?.013*g2(a-.137,y+.111,.081,.073)*front:0;
    c.push(1-occlusion+warm*(portrait?.021:bailey?.024:0)+variation,1-occlusion-warm*(portrait?.165:suki?.071:bailey?.115:.059)-variation*.24,1-occlusion-warm*(portrait?.100:suki?.093:bailey?.112:.103)-variation*.40);
   }
   g.setAttribute('color',new T.Float32BufferAttribute(c,3));
  }
  return g;
 }
 const toySkin=new T.MeshPhysicalMaterial({color:skin.color,...CAMPER_SKIN,metalness:0,vertexColors:true,emissive:0x79402c,emissiveIntensity:.075});
 const porcelain=clay(0xf3d8d5,.55,.105,{vertexColors:true,sheen:.35,sheenColor:new T.Color(0xffd6dc),sheenRoughness:.72,emissive:0x29151e,emissiveIntensity:.075});
 porcelain.userData.zoeFinish='porcelain';
 const faceG=sculptFace(),face=new T.Mesh(faceG,skin),profileFaces=new Map();
 head.add(face);face.castShadow=true;face.name="Warm skin";face.userData.softPortraitSkin=true;
 const styleZoe=makeZoeVinyl(T,root,face),ponySpring=makePonySpring();
 const faceDelta=(x,y)=>faceFront(x,y,activeSculpt)-faceFront(x,y);
 const sukiNoseMat=toySkin.clone();sukiNoseMat.vertexColors=false;
 const sukiNose=ball(head,sukiNoseMat,[0,-.062,faceFront(0,-.062,'braids')-.007],[.025,.018,.020]);
 sukiNose.name='Suki small rounded button nose';sukiNose.visible=false;
 sukiNose.userData.softPortraitSkin=true;sukiNose.userData.toyFace=true;
 const faceMarks=[],plainEars=[],toyEars=[];
 // Tiny inset pigment dots along the sculpted nose, not raised cheek beads.
 const zoeFreckles=[[-.036,-.032,.0031],[-.021,-.019,.0038],[-.008,-.034,.0030],[.007,-.025,.0034],[.023,-.031,.0036],[.035,-.020,.0026]].map(([x,y,r])=>{
  const dot=ball(head,freckle,[x,y,faceFront(x,y,'pony')+.0008],[r,r*.84,.0034],0,true);
  dot.name='Zoe nose bridge freckle';dot.visible=false;dot.userData.noShadow=true;
  dot.userData.softInk=true;dot.userData.softDepthBias=.008;
  return dot;
 });

 const fill=new T.PointLight(0xffc89a,.19,.92,2);fill.position.set(.04,.20,.48);fill.visible=false;head.add(fill);
 const faceParts=[];
 const baileyBrow=brow.clone();baileyBrow.vertexColors=true;baileyBrow.roughness=.81;
 for(const d of [-1,1]){
  plainEars.push(ball(head,skin,[d*.266,-.038,.002],[.063,.082,.040],-d*.15));
  plainEars.push(ball(head,warm,[d*.290,-.040,.031],[.028,.047,.010],-d*.17,true));
  const ear=new T.Group();ear.name='Zoe rounded clay ear';ear.position.set(d*.259,-.036,.018);ear.rotation.y=d*.26;ear.visible=false;head.add(ear);toyEars.push(ear);
  const bowl=craftBall(ear,warm,[d*.027,0,0],[.045,.059,.028],-d*.15);bowl.name='Soft recessed ear bowl';
  const rim=Array.from({length:16},(_,i)=>{const a=-1.97+i/15*4.21;return [d*(.020+.036*Math.cos(a)),.050*Math.sin(a),.017+.006*Math.cos(a)];});
  const curl=craftCord(ear,skin,rim,.017,18);curl.name='Rounded C-shaped ear rim';
  for(const o of [bowl,curl]){o.userData.claySurface=true;o.userData.softWarmToy=true;o.castShadow=false;}

  const eye=new T.Group();eye.name=d===-1?"Left recessed eye":"Right recessed eye";eye.position.set(d*.115,.009,.203);eye.rotation.y=d*.20;eye.scale.set(.93,.88,.89);head.add(eye);
  ball(eye,skin,[0,.006,.005],[.082,.061,.030],d*.08);
  const lids=new T.Group();lids.name='Blink aperture';eye.add(lids);
  ball(lids,brow,[0,.001,.021],[.073,.052,.021],d*.13);
  ball(lids,white,[0,-.003,.029],[.067,.046,.020],d*.10);
  const gaze=new T.Group();gaze.name='Glancing iris';lids.add(gaze);
  ball(gaze,iris,[-d*.005,-.001,.046],[.034,.038,.011],0,true);
  ball(gaze,black,[-d*.003,-.001,.055],[.019,.025,.007],0,true);
  ball(gaze,highlight,[-.010,.017,.062],[.010,.010,.005],0,true);
  ball(gaze,highlight,[.012,-.011,.062],[.004,.004,.003],0,true);
  cord(lids,skin,[[-.066,-.014,.023],[-.036,-.044,.041],[.026,-.045,.043],[.064,-.013,.026]],.008,12);
  const closed=cord(eye,brow,[[-.061,-.002,.033],[-.032,-.009,.043],[.033,-.009,.044],[.060,-.002,.035]],.0045,13);
  closed.name='Closed eyelid';closed.visible=false;
  const browMesh=cord(head,brow,[[d*.054,.101,.222],[d*.088,.111,.228],[d*.134,.111,.213],[d*.171,.100,.195]],.010,13);
  browMesh.name='Expressive brow';faceParts.push({lids,gaze,closed,browMesh,d});
  const cheek=ball(head,blush,[d*.149,-.079,.200],[.040,.023,.013],-d*.16,true);
  cheek.rotation.y=d*.40;cheek.name='Tone-matched blush';faceMarks.push([cheek,cheek.position.z]);
  for(let j=0;j<4;j++){
    const a=d*(.105+(j%3)*.028), y=-.065-Math.floor(j/3)*.023+(j%3)*.009;
    const z=.009+.234*Math.sqrt(Math.max(.1,1-(a/.276)**2-(y/.309)**2))+.014;
    const dot=ball(head,freckle,[a,y,z-.002],[.0038+(j%2)*.0007,.0032,.0028],0,true);
    dot.name='Soft freckle';dot.userData.noShadow=true;faceMarks.push([dot,dot.position.z]);
  }
 }
 const portraitTeeth=cord(head,clay(0xeed5ac,.76,.03),[[-.043,-.150,.230],[-.020,-.153,.238],[.008,-.154,.239],[.036,-.148,.234]],.0038,13);
 portraitTeeth.name='Zoe small smile highlight';portraitTeeth.visible=false;portraitTeeth.castShadow=false;portraitTeeth.userData.softInk=true;portraitTeeth.userData.softDepthBias=.045;
 const buttonNose=ball(head,skin,[0,-.052,.236],[.031,.029,.028],0,true);buttonNose.name="Clay button nose";
 const smile=new T.Group();smile.name='Warm smile';smile.position.set(0,-.146,.229);head.add(smile);
 const zoeSmileInk=clay(0xa76170,.89,.015);
 const smileLine=cord(smile,ink,[[-.082,.012,-.020],[-.057,-.001,-.007],[0,-.011,0],[.052,-.002,-.003],[.086,.019,-.017]],.007,20);
 let zoeFit=false,activeSculpt=false;
 const mouthMotion=makeMouthMotion(), mouthShape=new T.Shape();
 mouthShape.moveTo(-.073,.006);
 mouthShape.bezierCurveTo(-.044,.000,.004,-.011,.045,.001);
 mouthShape.quadraticCurveTo(.064,.004,.075,.013);
 mouthShape.bezierCurveTo(.073,-.010,.048,-.037,.013,-.043);
 mouthShape.bezierCurveTo(-.029,-.050,-.062,-.020,-.073,.006);
 const mouthG=new T.ShapeGeometry(mouthShape,18), mouthP=mouthG.attributes.position;
 const updateMouthDepth=(width,opening)=>{
  for(let i=0;i<mouthP.count;i++){
   const x=mouthP.getX(i)*width,y=mouthP.getY(i)*opening;
   // The cavity follows the face rather than hovering as a flat sticker.
   mouthP.setZ(i,-.018*(Math.abs(x)/.075)**2+Math.min(0,y+.002)*.64+(activeSculpt?faceDelta(x,y-.151+(activeSculpt==='waves'?BAILEY_MOUTH_LIFT:0)):0));
  }
  mouthP.needsUpdate=true;
 };
 mouthP.setUsage(T.DynamicDrawUsage);
 updateMouthDepth(.98,1);
 mouthG.computeBoundingSphere();mouthG.boundingSphere.radius*=1.26;
 updateMouthDepth(.98,.17);
 mouthG.computeVertexNormals();
 const mouthInner=new T.Mesh(mouthG,clay(0x49231f,.92,.015));
 mouthInner.name='Breathing mouth opening';mouthInner.position.set(0,-.151,.234);mouthInner.scale.set(.98,.17,1);
 mouthInner.castShadow=false;head.add(mouthInner);
 // Keep the widened corners wrapping back onto her cheeks in profile.
 const smileP=smileLine.geometry.attributes.position, smileRest=smileP.array.slice();
 smileP.setUsage(T.DynamicDrawUsage);
 smileLine.geometry.computeBoundingSphere();smileLine.geometry.boundingSphere.radius*=1.2;
 let lastSmile=-1,pickerSmile=0,pickerAnnoyed=0;
 let zoeLips,cedarLips,baileyLips,cedarFreckles;
 const lip=cord(head,warm,[[-.048,-.172,.214],[0,-.182,.215],[.049,-.168,.216]],.007,12);
 const mappedCords=[portraitTeeth,lip,...faceParts.map(p=>p.browMesh)].map(o=>[o,o.geometry.attributes.position,o.geometry.attributes.position.array.slice()]);
 function fitFace(profile){
  activeSculpt=profile;
  const zoe=profile==='pony',cedar=profile==='blond',bailey=profile==='waves';
  mouthInner.position.y=-.151+(bailey?BAILEY_MOUTH_LIFT:0);
  if(!profileFaces.has(profile))profileFaces.set(profile,sculptFace(profile));
  if(zoe)zoeLips??=makeZoeLips(T,head);
  if(zoeLips)zoeLips.mesh.visible=zoe;
  if(cedar){cedarLips??=makeZoeLips(T,head,'blond');cedarFreckles??=makeCedarFreckles(T,head);}
  if(cedarLips)cedarLips.mesh.visible=cedar;
  if(cedarFreckles)cedarFreckles.visible=cedar;
  if(bailey)baileyLips??=makeZoeLips(T,head,'waves');
  if(baileyLips)baileyLips.mesh.visible=bailey;
  smileLine.visible=!zoe&&!cedar&&!bailey;
  face.geometry=profileFaces.get(profile);face.material=zoe?porcelain:toySkin;face.userData.zoeRosyVertex=zoe;
  face.receiveShadow=true;face.userData.toyFace=true;face.userData.claySurface=profile!=='braids';smileLine.material=zoe?zoeSmileInk:ink;
  Object.assign(skin,CAMPER_SKIN);skin.userData.zoeFinish=zoe?'porcelain':null;
  for(const [mat,base,coat] of [[brick,.55,.24],[grey,.57,.21],[shoe,.48,.25]]){
   mat.roughness=zoe?.76:base;mat.clearcoat=zoe?.05:coat;
  }
  for(const [o,z] of faceMarks){
   o.visible=false; // Cheek shading is part of the face mesh.
   o.position.z=faceFront(o.position.x,o.position.y,profile)+.0015;
  }
  const [, , , , , arch,outer]=faceExpression(profile);
  for(const [o,p,rest] of mappedCords){
   for(let i=0;i<p.count;i++){
    const j=i*3;
    const x=rest[j],y0=rest[j+1],t=unit((Math.abs(x)-.054)/.116);
    const browLine=o.name==='Expressive brow', newX=x-(browLine&&bailey?Math.sign(x)*.008:0);
    const originalY=browLine&&bailey?.106+.55*(y0-.106):y0;
    const y=originalY+(browLine?Math.sin(t*Math.PI)*arch+t*outer:0)-(browLine&&profile==='braids'?.32*(y0-.101):0)+(browLine&&zoe?.008*(1-t)-.003*t:0)-(browLine&&bailey?.048-.002*t:0);
    p.setXYZ(i,newX,y,rest[j+2]+faceFront(newX,y,profile)-faceFront(x,y0));
   }
   p.needsUpdate=true;
   if(o.name==='Expressive brow'){
    o.material=bailey?baileyBrow:brow;
    if(bailey&&!o.geometry.attributes.color){
     const grain=[];
     for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),q=.95+.095*Math.sin(355*x-207*y)+.037*Math.cos(593*x+123*y);
      grain.push(q,q*.992,q*.984);
     }
     o.geometry.setAttribute('color',new T.Float32BufferAttribute(grain,3));
    }
   }
  }
  brow.color.setHex(zoe?0x3a2a30:profile==='braids'?0x392a23:cedar?0x72503b:profile==='waves'?0xa28463:0x472719);
  if(bailey)baileyBrow.color.copy(brow.color).lerp(new T.Color(0xb69a7a),.23);
  updateMouthDepth(mouthInner.scale.x,mouthInner.scale.y);lastSmile=-1;
 }

 // Sculpt one outward-facing shell rather than letting the bangs and a second cap
 // intersect on the forehead. In front, the shell stays above the eyebrows.
 const capP=[],capI=[],capTint=[],lo=smallMode?24:simple?44:64,hi=smallMode?12:simple?21:28;
 const colorH=new T.Color(),darkHair=new T.Color(0xcaa493),lightHair=new T.Color(0xffe9cc);
 for(let j=0;j<=hi;j++)for(let i=0;i<=lo;i++){
  const a=i/lo*Math.PI*2,front=Math.max(0,Math.cos(a)),back=Math.max(0,-Math.cos(a));
  const side=Math.abs(Math.sin(a))**5;
  const end=1.79-.685*front+.47*back+.086*Math.sin(2*a+1.66)*front-.19*side;
  const b=.002+j/hi*end,fac=Math.sin(b),grain=Math.cos(12*a-3.7*b+1.05*Math.sin(2*a));
  const sweep=.050*front*Math.exp(-((b-.72)**2)*4.6)*(.61+.39*Math.sin(2*a+.88)),ridge=.011*fac**.7*grain;
  // The side edge tapers into the scalp above each ear, without a hard strip.
  const rim=side*smoothStep(unit((j/hi-.75)/.25));
  capP.push((.302+ridge)*fac*Math.sin(a)*(1-.12*rim),.341*Math.cos(b)+.032+sweep*.35-.010*rim,
   ((.270+.014*back*Number(simple))*fac*Math.cos(a)+sweep+ridge*front)*(1-.073*rim)+.010);
  colorH.copy(darkHair).lerp(lightHair,.54+.19*grain*fac+.16*Math.sin(3*a-b)*fac);
  capTint.push(colorH.r,colorH.g,colorH.b);
  if(i&&j){const k=j*(lo+1)+i;capI.push(k-lo-2,k-1,k-lo-1,k-lo-1,k-1,k);}
 }
 const capG=new T.BufferGeometry();capG.userData.capCols=lo;capG.userData.capRows=hi;
 capG.setAttribute('position',new T.Float32BufferAttribute(capP,3));capG.setAttribute('color',new T.Float32BufferAttribute(capTint,3));
 capG.setIndex(capI);capG.computeVertexNormals();
 // Longitude endpoints are the same place: average normals to remove a lighting seam.
 const at=capG.attributes.normal,nA=new T.Vector3(),nB=new T.Vector3();
 for(let j=0;j<=hi;j++){
  const l=j*(lo+1),r=l+lo;nA.fromBufferAttribute(at,l).add(nB.fromBufferAttribute(at,r)).normalize();
  at.setXYZ(l,nA.x,nA.y,nA.z);at.setXYZ(r,nA.x,nA.y,nA.z);
 }
 const capMat=hair.clone();capMat.vertexColors=true;const cap=new T.Mesh(capG,capMat);cap.name='Single matte hairline shell';cap.userData.clayTint=true;head.add(cap);
 // Hair grows in three overlapping portions: fitted fuzz, a shaped crop,
 // and sculpted loose locks. The face and eye rig never change with length.
 const crop=new T.Group();crop.name='Tousled crop';head.add(crop);
 const tufts=[
  [[-.190,.254,.109],[-.146,.326,.161],[-.087,.325,.191],[-.032,.270,.231]],
  [[-.097,.291,.152],[-.046,.357,.173],[.021,.345,.192],[.074,.273,.220]],
  [[.003,.290,.152],[.061,.349,.161],[.126,.321,.169],[.163,.252,.193]],
  [[.110,.265,.102],[.178,.300,.114],[.205,.264,.136],[.218,.210,.153]]
 ];
 for(let j=0;j<tufts.length;j++){
  const points=tufts[j];
  cord(crop,j===1?hairHi:hair,points,.038-j*.002,18);
  ball(crop,j===1?hairHi:hair,points.at(-1),[.035,.030,.026],-.35,true);
 }
 const tail=new T.Group();tail.name='Ponytail follow-through';tail.position.set(0,.216,-.028);head.add(tail);
 for(const d of [-1,1])for(let i=0;i<4;i++){
  const x=d*(.184+i*.025),z=-.194+i*.059;
  const points=[[x*.65,.041,z-.046],[x*.86,-.126,z-.018],[x*1.05,-.383-i*.016,z-.020],[x*.83,-.594-i*.017,z-.041]];
  cord(tail,i%2===0?hair:hairHi,points,.057-i*.006,20);
  ball(tail,i%2===0?hair:hairHi,points.at(-1),[.049-i*.004,.051,.042-i*.003],d*.14,true);
 }
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.092,z=-.244+Math.abs(x)*.12;
  const points=[[x*.9,.02,z],[x,-.16,z-.004],[x*1.12,-.364,z-.037],[x*.87,-.612+Math.abs(x)*.30,z-.006]];
  cord(tail,i%2===0?hairLow:hair,points,.058,20);
  ball(tail,hair,points.at(-1),[.046,.059,.043],i*.08,true);
 }
 const skinPalette=SKIN_STOPS.map(c=>new T.Color(c)), cheekTint=new T.Color(), lipTint=new T.Color(), cheekWarmth=new T.Color(0xa9514a);
 const lightness=c=>.2126*c.r+.7152*c.g+.0722*c.b;
 const sukiGold=new T.Color(0xd2a372);
 function setSkin(value,undertone=null){
  const p=sliderUnit(value)*(skinPalette.length-1),i=Math.min(skinPalette.length-2,Math.floor(p));
  skin.color.copy(skinPalette[i]).lerp(skinPalette[i+1],p-i);
  if(undertone==='sukiGold')skin.color.lerp(sukiGold,.52);
  if(undertone==='cedarSun')skin.color.setHex(0xd6a07c);
  const baileyTone=undertone==='baileyFair';
  if(baileyTone){
   skin.color.lerp(new T.Color(0xf0c5a8),.34);
   skin.color.r*=.953;skin.color.g*=1.003;skin.color.b*=.939;
  }
  if(undertone==='zoePorcelain')skin.color.copy(porcelain.color);
  toySkin.color.copy(skin.color);
  if(baileyTone)skin.roughness=CAMPER_SKIN.roughness+.045;
  toySkin.roughness=baileyTone?CAMPER_SKIN.roughness+.045:CAMPER_SKIN.roughness;
  toySkin.emissive.copy(skin.color).lerp(new T.Color(0xc76841),.38);
  sukiNoseMat.color.copy(skin.color);sukiNoseMat.emissive.copy(toySkin.emissive);
  cheekTint.copy(skin.color).multiplyScalar(.86).lerp(cheekWarmth,.13);
  cheekTint.multiplyScalar(Math.min(1,.90*lightness(skin.color)/lightness(cheekTint)));
  blush.color.copy(cheekTint);warm.color.copy(skin.color).lerp(cheekTint,.58);
  freckle.color.copy(skin.color).lerp(cheekTint,.63).multiplyScalar(.86);
  lipTint.copy(skin.color).multiplyScalar(.29).lerp(cheekWarmth,.23);
  lipTint.multiplyScalar(Math.min(1,.52*lightness(skin.color)/lightness(lipTint)));
  ink.color.copy(lipTint);
  if(undertone==='zoePorcelain'){skin.sheenColor.setHex(0xffd6dc);freckle.color.setHex(0xad7674);}
  else skin.sheenColor.copy(skin.color).lerp(new T.Color(0xf4ab7e),.26);
  toySkin.sheenColor.copy(skin.sheenColor);sukiNoseMat.sheenColor.copy(skin.sheenColor);
 }
 function setHair(value){
  const n=sliderUnit(value),volume=smoothStep(unit((n-.027)/.35)),length=smoothStep(unit((n-.43)/.57));
  cap.visible=n>.02;cap.scale.setScalar(.93+.07*volume);
  cap.position.y=-.004*(1-volume);
  crop.visible=n>.135;crop.scale.set(.76+.24*volume,.81+.19*volume,.84+.16*volume);
  tail.visible=n>.43;tail.scale.set(.88+.12*length,.14+.86*length,.91+.09*length);
 }
 setSkin(DEFAULT_SKIN);setHair(DEFAULT_HAIR);
 let camperHair,camperEyes,wardrobe,bobFit=false,shortFit=false,londonFit=false,bobLegs,zoeLegs,otherLegs,cedarLegs,sageLegs,plaidLegs,baggyLegs,londonCargo,londonJersey,youngLondon,youngFit=false,presetFit=null,presetReady=false;
 const starterPlaid=Object.freeze([0x476080,0x253750,0xa9c3dc]);
 const pajamaMat=clay(0xffffff,.91,0,{vertexColors:true});
 const teeForm=form(torso,brick,[[.737,0],[.740,.253],[.761,.302],[.818,.318],[1.02,.334],[1.174,.331],[1.269,.310],[1.326,.267],[1.371,.166],[1.391,.101],[1.393,0]],.72);
 teeForm.name='Lennox oversized plain tee';teeForm.visible=false;
 const teeRib=form(torso,brick,[[1.365,.087],[1.371,.104],[1.378,.103],[1.380,.087]],.77);
 teeRib.name='Lennox plain tee crew collar';teeRib.visible=false;
 // Both sleeves attach to the same covered, symmetric crewneck shape.
 const knitEdge=clay(0x273a58,.86,.02);
 const baileyTop=form(torso,brick,[[.736,.204],[.731,.218],[.745,.252],[.776,.273],[.830,.288],
  [.947,.298],[1.074,.304],[1.18,.309],[1.266,.294],[1.320,.254],
  [1.347,.204],[1.364,.151],[1.372,.118],[1.373,.085]],.73);
 baileyTop.name='Bailey navy EDITED crewneck';baileyTop.visible=false;
 const baileyCollar=form(torso,knitEdge,[[1.363,.125],[1.369,.131],[1.377,.126],[1.380,.109],[1.371,.091]],.79);
 baileyCollar.name='Bailey continuous navy crew collar';baileyCollar.visible=false;
 // Flatten the forward bulge without scaling the whole figure or moving shoulders.
 const relaxChest=(o,tuck)=>{
  const p=o.geometry.attributes.position;
  for(let i=0;i<p.count;i++){
   const z=p.getZ(i),y=p.getY(i);
   if(z>0)p.setZ(i,z*(1-tuck*Math.exp(-(((y-1.17)/.205)**2))));
  }
  p.needsUpdate=true;o.geometry.computeVertexNormals();
 };
 relaxChest(crewneck,.17);relaxChest(fleece,.12);relaxChest(teeForm,.22);relaxChest(baileyTop,.25);
 relaxChest(baileyCollar,.19);
 // Reshape only the forward chest, in torso coordinates. Move garment
 // details and drawcords with it so they don't float above the new silhouette.
 const adjustForward=(o,factor=1,frame=o)=>{
  if(!o.isMesh)return;
  frame.updateMatrix();
  const inv=frame.matrix.clone().invert(),p=(o.geometry=o.geometry.clone()).attributes.position,local=new T.Vector3();
  for(let i=0;i<p.count;i++){
   local.fromBufferAttribute(p,i).applyMatrix4(frame.matrix);
   const front=Math.max(0,local.z-.028);
   if(front){
    // Even the whole front wall, not just the chest. A single bell
    // left the lower sweatshirt fuller than the newly flattened upper panel.
    const low=smoothStep(unit((local.y-.63)/.215)),high=1-smoothStep(unit((local.y-1.20)/.20));
    const taper=(.31+.12*Math.exp(-(((local.y-1.09)/.29)**2)))*low*high;
    local.z-=front*taper*factor;
    local.applyMatrix4(inv);p.setXYZ(i,local.x,local.y,local.z);
   }
  }
  p.needsUpdate=true;o.geometry.computeVertexNormals();o.geometry.computeBoundingSphere();
 };
 for(const o of [crewneck,fleece,baileyTop,teeForm,patch,patchStitch])adjustForward(o);
 adjustForward(baileyCollar);

 // The narrow collar is rolled in the same bias frame as the sweatshirt.
 const londonTank=clay(0xc291aa,.88,0),londonBinding=clay(0xdab5c8,.9,0);
 const activeTop=new T.Group();activeTop.name='London cropped performance tank';torso.add(activeTop);activeTop.visible=false;
 const activeWaist=form(activeTop,skin,[[.795,0],[.803,.198],[.852,.213],[.899,.221],[.954,.229],[.983,0]],.68);
 activeWaist.name='London skin between the two athletic garments';
 const tankBody=form(activeTop,londonTank,[[.918,0],[.918,.231],[.923,.256],[.947,.268],[.989,.265],[1.102,.273],[1.177,.263],[1.244,.239],[1.293,.208],[1.331,.173],[1.353,.096],[1.357,0]],.71);
 const tankP=tankBody.geometry.attributes.position;
 for(let i=0;i<tankP.count;i++){
  const x=tankP.getX(i),y=tankP.getY(i),z=tankP.getZ(i);
  const rim=smoothStep(unit((y-1.205)/.128));
  tankP.setXYZ(i,x,y-rim*(.049*Math.exp(-((x/.102)**2))*(z>0?1:.48)),z);
 }
 tankP.needsUpdate=true;tankBody.geometry.computeVertexNormals();
 cord(activeTop,londonBinding,[[-.116,1.341,.080],[-.088,1.319,.113],[-.047,1.296,.128],[0,1.288,.132],[.047,1.296,.128],[.088,1.319,.113],[.116,1.341,.080]],.009,18);
 for(const d of [-1,1])cord(activeTop,londonBinding,[[d*.145,1.340,.073],[d*.177,1.312,.105],[d*.211,1.270,.109],[d*.243,1.220,.089]],.0065,11);
 form(activeTop,londonBinding,[[.918,.248],[.920,.260],[.933,.262]],.71).name='London tank hem binding';
 for(const o of activeTop.children)adjustForward(o);

 // Two-layer starter outfit. Coat and lining have an actual opening; sleeves
 // are mounted on the same upper arm and elbow pivots as the body rig.
 let winter,zoeLayer,baileyLetters,zoeFleecePrint,cedarStarterTee,trouserGuard;
 function makeZoeLayer(){
  const g=new T.Group();g.name='Zoe visible light-blue undershirt';torso.add(g);
  const hem=form(g,zoeBlue,[[.722,.174],[.712,.199],[.719,.224],[.732,.234],[.750,.230],[.781,.213],[.800,.192],[.804,0]],.67);
  hem.name='Zoe light-blue curved shirt tail';
  const hp=hem.geometry.attributes.position;
  for(let i=0;i<hp.count;i++){
   const x=hp.getX(i),y=hp.getY(i),z=hp.getZ(i),near=unit((.760-y)/.1);
   const rear=smoothStep(unit((.025-z)/.11));
   const front=z>0?.99-.47*smoothStep(unit((y-.722)/.055)):1;
   // Keep a narrow flash of blue under the fleece, but lift the center
   // and tuck the rear so it cannot drop into the gap between her legs.
   hp.setXYZ(i,x*(.96-.102*rear),y+.010+near*.016*(1-unit(Math.abs(x)/.235))+.068*rear,z*(.965-.21*rear)*front);
  }
  hp.needsUpdate=true;hem.geometry.computeVertexNormals();adjustForward(hem,.22);
  return g;
 }
 const cedarIvory=clay(0xebdfcb,.92,.02),cedarCharcoal=clay(0x645f5c,.93,0,{vertexColors:true}),cedarRib=clay(0x565250,.91,0);
 function makeCedarTee(){
  const g=new T.Group();g.name='Cedar layered vintage tee';torso.add(g);
  const main=form(g,cedarCharcoal,[[.778,.223],[.764,.233],[.766,.247],[.775,.271],[.812,.304],[.910,.317],[1.021,.308],[1.168,.316],[1.240,.311],[1.293,.283],[1.334,.216],[1.359,.150],[1.368,.114],[1.367,0]],.753);
  main.name='Cedar washed charcoal tee shell';
  const p=main.geometry.attributes.position,colors=[];
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),lower=1-unit((y-.77)/.46);
   const crease=Math.sin(5*a-21*y)+.38*Math.cos(9*a+11*y);
   p.setXYZ(i,x*(1+.018*crease*lower),y+lower*.012*Math.cos(3*a+.8),z*(1+.036*crease*lower));
   const worn=.81+.10*Math.sin(a*6-y*14)*Math.cos(a*3+y*30)+.074*Math.sin(a*12+y*46)**2;
   colors.push(worn,worn,worn);
  }
  p.needsUpdate=true;main.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));main.geometry.computeVertexNormals();main.userData.softVertexPaint=true;
  form(g,cedarRib,[[1.359,.128],[1.363,.125],[1.370,.113]],.79).name='Cedar charcoal crew binding';
  for(const o of g.children)adjustForward(o);
  return g;
 }
 function makeEdited(g,garment,tint){
  const letter=clay(tint,.82,0);
  const fitSurface=new T.Mesh(garment.geometry,garment.material);
  fitSurface.scale.copy(garment.scale);fitSurface.position.copy(garment.position);fitSurface.rotation.copy(garment.rotation);fitSurface.updateMatrixWorld(true);
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,0,-1),0,2);
  const glyphs={
   E:[[0,0],[.9,0],[.9,.26],[.65,.26],[.65,.20],[.28,.20],[.28,.43],[.65,.43],[.65,.59],[.28,.59],[.28,.8],[.65,.8],[.65,.74],[.9,.74],[.9,1],[0,1],[0,.82],[.095,.82],[.095,.18],[0,.18]],
   D:[[0,0],[.67,0],[.93,.19],[.93,.81],[.67,1],[0,1],[0,.80],[.10,.80],[.10,.20],[0,.20]],
   I:[[0,0],[.64,0],[.64,.19],[.43,.19],[.43,.81],[.64,.81],[.64,1],[0,1],[0,.81],[.20,.81],[.20,.19],[0,.19]],
   T:[[0,1],[1,1],[1,.70],[.79,.70],[.79,.80],[.61,.80],[.61,.18],[.74,.18],[.74,0],[.26,0],[.26,.18],[.39,.18],[.39,.80],[.21,.80],[.21,.70],[0,.70]]
  };
  function poly(target,points){target.moveTo(...points[0]);for(const v of points.slice(1))target.lineTo(...v);target.closePath();return target;}
  const letterWidth={E:.034,D:.036,I:.021,T:.036},maxX={E:.9,D:.93,I:.64,T:1},gap=.0055;
  let start=-.5*([...'EDITED'].reduce((a,c)=>a+letterWidth[c],0)+5*gap);
  for(const [i,c] of [...'EDITED'].entries()){
   const shape=poly(new T.Shape(),glyphs[c]);
   if(c==='D')shape.holes.push(poly(new T.Path(),[[.31,.23],[.60,.23],[.69,.33],[.69,.67],[.60,.77],[.31,.77]].reverse()));
   const flat=new T.ShapeGeometry(shape),p=flat.attributes.position,ix=flat.index.array,verts=[];
   const point=(x,y)=>{
    const xx=start+x*letterWidth[c]/maxX[c],yy=1.104-.026*(xx/.18)**2+y*.076;
    ray.ray.origin.set(xx,yy,1);
    const hit=ray.intersectObject(fitSurface,false)[0];
    verts.push(xx,yy,(hit?.point.z??.136)+.0038);
   };
   const half=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
   const project=(a,b,c,n)=>{
    if(!n){point(...a);point(...b);point(...c);return;}
    const ab=half(a,b),bc=half(b,c),ca=half(c,a);
    project(a,ab,ca,n-1);project(ab,b,bc,n-1);project(ca,bc,c,n-1);project(ab,bc,ca,n-1);
   };
   for(let k=0;k<ix.length;k+=3)project(...[ix[k],ix[k+1],ix[k+2]].map(j=>[p.getX(j),p.getY(j)]),2);
   flat.dispose();
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals();
   start+=letterWidth[c]+gap;
   const m=new T.Mesh(geo,letter);m.name='EDITED chest graphic '+i;m.userData.softInk=true;m.userData.softDepthBias=.025;m.userData.noShadow=true;m.castShadow=false;g.add(m);
  }
  return g;
 }
 function makeLennoxWinter(){
  const shell=clay(0x252627,.76,.04),binding=clay(0x161718,.90,0),tan=clay(0xc3a484,.96,0),cargo=clay(0x2d2d30,.92,0);
  const torsoLayer=new T.Group();torso.add(torsoLayer);
  torsoLayer.name='Lennox open quilted puffer and sherpa lining';
  const profile=[[.776,.254],[.793,.296],[.827,.312],[.857,.315],[.879,.309],[.908,.326],[.958,.330],[.977,.320],[1.014,.333],[1.062,.331],[1.081,.319],[1.118,.325],[1.164,.327],[1.182,.316],[1.216,.318],[1.259,.311],[1.288,.277],[1.329,.229],[1.363,.181],[1.379,.152]];
  const opening=y=>.405+.26*unit((y-1.22)/.15);
  const arc=(offset,mat,inset)=>{
   const n=smallMode?16:36,geo=new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r-inset,y)),n),pos=geo.attributes.position;
   for(let i=0;i<pos.count;i++){
    const [y,r]=profile[i%profile.length],phi=opening(y)+offset+(Math.PI*2-2*(opening(y)+offset))*Math.floor(i/profile.length)/n;
    const depth=.69-.07*Math.exp(-(((y-1.16)/.19)**2));
    pos.setXYZ(i,(r-inset)*Math.sin(phi),y,(r-inset)*Math.cos(phi)*depth);
   }
   pos.needsUpdate=true;geo.computeVertexNormals();
   const mesh=new T.Mesh(geo,mat);mesh.castShadow=mesh.receiveShadow=true;
   mesh.userData.claySurface=true;torsoLayer.add(mesh);
  };
  arc(0,shell,0);
  for(const d of [-1,1]){
   const pts=profile.filter((_,i)=>i%2===0||i===profile.length-1).map(([y,r])=>[d*(r-.004)*Math.sin(opening(y)),y,(r-.004)*Math.cos(opening(y))*(.69-.07*Math.exp(-(((y-1.16)/.19)**2)))+.005]);
   cord(torsoLayer,tan,pts,.016,23).name='Soft rolled tan lining at jacket opening';
   cord(torsoLayer,binding,pts.map(([x,y,z])=>[x+d*.022,y,z-.001]),.005,23);
   const flap=round(torsoLayer,binding,.089,.021,.023,d*.199,.946,.163,.010);flap.rotation.z=d*.25;
  }
  cord(torsoLayer,tan,[[-.15,1.318,.077],[-.114,1.346,-.046],[0,1.352,-.101],[.114,1.346,-.046],[.15,1.318,.077]],.006,24).name='Lennox low rolled jacket collar';
  const upper=[],lower=[],cuffs=[],pockets=[];
  for(const [i,s] of sleeves.entries()){
   upper.push(form(s.upper.parent,shell,[[-.276,.075],[-.247,.105],[-.223,.117],[-.207,.112],[-.175,.127],[-.141,.131],[-.124,.124],[-.089,.133],[-.045,.131],[.021,.103],[.061,.062],[.074,0]],.90));
   lower.push(form(s.lower.parent,shell,[[-.200,.068],[-.173,.084],[-.156,.095],[-.136,.090],[-.096,.104],[-.066,.106],[-.047,.099],[-.016,.108],[.026,.090],[.050,.067]],.87));
   cuffs.push(form(s.lower.parent,binding,[[-.207,.063],[-.211,.074],[-.180,.078],[-.169,.072]],.90));
   const d=s.side,pocket=new T.Group();thighs[i].add(pocket);pockets.push(pocket);pocket.name='Lennox thigh cargo pocket';
   round(pocket,cargo,.037,.142,.131,d*.102,-.206,-.004,.015);
   round(pocket,binding,.042,.035,.135,d*.112,-.146,-.004,.012);
  }
  for(const o of torsoLayer.children)adjustForward(o);
  return {torsoLayer,upper,lower,cuffs,pockets,shell};
 }
 let shopHat,shopHood,collegePrint,realmTunic,realmPrint,realmTrim,teamLinen,teamLowerHem,teamHemMat,teamBandana,teamEyePaint,kitLegs,shopLegs,shopWaist,lennoxWhiteWaist,shopCuff,shopItems={},baseShopTop=null;
 const kitPants=new Map();
 const lounge=clay(0x6e869e,.91,0,{vertexColors:true});
 // Seat the pouch against the active clothing silhouette on outfit changes.
 const fitRay=new T.Raycaster(),fitOrigin=v(0,0,0),fitIn=v(0,0,0);
 let packFitKey=null;
 function seatDrawstringBag(){
  if(!pouch)return;
  const gear=shopItems.top?.id??'starter',key=(root.userData.camperPreset??'default')+':'+gear;
  if(key===packFitKey)return;packFitKey=key;
  const outer=[crewneck,fleece,teeForm,baileyTop,cedarStarterTee,londonJersey?.top,youngLondon?.top,activeTop,winter?.torsoLayer,shopHood,realmTunic].filter(o=>o?.visible);
  const shells=[];
  for(const part of outer)part.traverseVisible(o=>{
   if(o.isMesh&&o.geometry.type!=='TubeGeometry'&&!/digit|outline|keyline|graphic|letter|collar|pocket|hem|flap/i.test(o.name))shells.push(o);
  });
  root.updateMatrixWorld(true);
  function shot(a,b,meshes){
   torso.localToWorld(fitOrigin.set(...a));torso.localToWorld(fitIn.set(...b));
   const delta=fitIn.sub(fitOrigin);fitRay.far=delta.length();
   fitRay.set(fitOrigin,delta.normalize());
   const hit=fitRay.intersectObjects(meshes,false)[0];
   return hit?torso.worldToLocal(hit.point):null;
  }
  const data=pouch.geometry.attributes.position;
  // Fit a short, shallow pouch to the actual upper back. Probe the
  // garment rather than assuming one depth for every sweatshirt and jersey.
  const rows=pouch.geometry.parameters.points.length;
  const base=pouch.userData.restSurface??=data.array.slice();
  const front=new Float32Array(rows).fill(-Infinity);
  for(let i=0;i<data.count;i++)front[i%rows]=Math.max(front[i%rows],base[i*3+2]);
  const ys=[.85,.93,1.02,1.11,1.19,1.25,1.285],xs=[0,.082,.158,.195];
  const backs=ys.map(y=>xs.map(x=>{const px=x||.0005;return shot([px,y,-.49],[px,y,0],shells)?.z;}));
  for(let j=0;j<ys.length;j++){
   const line=backs[j];
   line[0]??=backs[Math.max(0,j-1)][0]??-.178;
   for(let k=1;k<xs.length;k++)line[k]??=line[k-1]+.026;
  }
  function backAt(x,y){
   x=Math.abs(x);
   let j=0,i=0;while(j+1<ys.length&&ys[j+1]<=y)j++;while(i+1<xs.length&&xs[i+1]<=x)i++;
   const k=Math.min(j+1,ys.length-1),l=Math.min(i+1,xs.length-1);
   const u=l===i?0:unit((x-xs[i])/(xs[l]-xs[i])),t=k===j?0:unit((y-ys[j])/(ys[k]-ys[j]));
   return mix(mix(backs[j][i],backs[j][l],u),mix(backs[k][i],backs[k][l],u),t);
  }
  const overlap=.012,depth=pouch.scale.z;
  for(let i=0;i<data.count;i++){
   const [x,y0,z]=[base[3*i],base[3*i+1],base[3*i+2]];
   const y=.889+.733*(y0-.853);
   const back=backAt(x*pouch.scale.x,y);
   data.setXYZ(i,x,y,(back+overlap)/depth+(z-front[i%rows])*.45);
  }
  data.needsUpdate=true;pouch.geometry.computeVertexNormals();pouch.geometry.computeBoundingSphere();pouch.geometry.computeBoundingBox();
  pouch.userData.seatedOverlap=overlap;
  pouch.updateMatrixWorld(true);
  if(presetReady&&!smallMode)fitCamperPackCords(T,drawstringBag,pouch,shells,shot,packCordMaterial,simple,false,['braids','waves'].includes(root.userData.camperPreset));

 }
 function applyShopFit(items={}){
  if(baseShopTop!==null){brick.color.setHex(baseShopTop);baseShopTop=null;}
  shopItems=items;
  roomyStraps.visible=presetFit==='baggy'||!!items.top;standardStraps.visible=!roomyStraps.visible;
  if(items.hat&&!shopHat){
   shopHat=new T.Group();shopHat.name='Wearable Lakeside Dad Cap';head.add(shopHat);
   const cloth=clay(0x58736c,.85,0),brim=clay(0x49675a,.87,0);
   form(shopHat,cloth,[[.242,0],[.243,.312],[.268,.330],[.324,.321],[.382,.28],[.431,.20],[.455,.105],[.461,0]],.93);
   const peak=ball(shopHat,brim,[0,.262,.270],[.233,.025,.188]);peak.rotation.x=.13;
   round(shopHat,clay(0xe7cb9c,.90,0),.108,.063,.018,0,.334,.294,.015);
  }
  if(shopHat)shopHat.visible=!!items.hat;
  const cold=presetFit==='baggy',winterTop=cold&&!items.top;
  if(cold)winter??=makeLennoxWinter();
  if(winter){
   winter.torsoLayer.visible=winterTop;
   for(const part of [...winter.upper,...winter.lower])part.visible=winterTop&&smallMode;
   for(const cuff of winter.cuffs)cuff.visible=winterTop;
   for(const sleeve of winter.upper)sleeve.scale.set(.86,1,.77);
   for(const pocket of winter.pockets)pocket.visible=cold&&!items.pants;
  }
  if(items.top&&!shopHood){
   shopHood=new T.Group();shopHood.name='Wearable Bonfire Hoodie details';torso.add(shopHood);
   const rib=shopCuff=clay(0x69466c,.89,0),draw=clay(0xe4c5a2,.91,0);
   const pullover=form(shopHood,brick,[[.748,0],[.749,.242],[.770,.271],[.813,.294],[.880,.303],[1.023,.314],[1.160,.316],[1.242,.305],[1.314,.264],[1.365,.198],[1.386,.09],[1.39,0]],.765);
   pullover.name='Relaxed pullover fleece shell';relaxChest(pullover,.15);
   form(shopHood,rib,[[.75,.239],[.758,.265],[.782,.278],[.808,.290]],.765).name='Ribbed fleece waistband';
   const backHood=ball(shopHood,rib,[0,1.305,-.075],[.148,.066,.101]);backHood.rotation.x=-.30;backHood.name='Soft folded hood';
   cord(shopHood,rib,[[-.151,1.307,.082],[-.105,1.353,.005],[0,1.354,-.088],[.105,1.353,.005],[.151,1.307,.082]],.014,17);
   round(shopHood,rib,.241,.112,.039,0,.934,.230,.036).name='Hoodie kangaroo pocket';
   for(const d of [-1,1])cord(shopHood,draw,[[d*.094,.963,.252],[d*.109,.921,.249]],.0038,8);
   for(const d of [-1,1])cord(shopHood,draw,[[d*.053,1.346,.155],[d*.063,1.281,.231],[d*.079,1.168,.237]],.010,12);
   for(const o of shopHood.children)adjustForward(o);
  }
  const team=!!items.top?.realm;
  const lennoxWhite=root.userData.camperPreset==='coils'&&items.top?.id==='realm-kit-white'&&items.pants?.id==='realm-trousers-white';
  const tailoredTeam=team&&['blond','coils'].includes(root.userData.camperPreset)&&
   ['realm-kit-white','realm-kit-hunter','realm-kit-neutral'].includes(items.top.id);
  const cedarTeam=team&&root.userData.camperPreset==='blond';
  if(team&&!realmTunic){
   realmTunic=new T.Group();realmTunic.name='Team gear tee';torso.add(realmTunic);
   realmTrim=clay(0xba8f55,.87,0);teamBandana=clay(0xbd8a55,.90,0);
   const linen=form(realmTunic,brick,[[.732,.222],[.736,.252],[.759,.281],[.827,.294],[.938,.281],[1.083,.291],[1.227,.302],[1.303,.263],[1.353,.143],[1.370,.115]],.73);
   linen.name='Team short-sleeve shirt shell';teamLinen=linen;
   form(realmTunic,realmTrim,[[1.347,.143],[1.359,.140],[1.368,.129],[1.371,.116]],.76).name='Team shirt neckline';
   cord(realmTunic,teamBandana,[[-.123,1.364,.038],[-.114,1.332,.106],[0,1.305,.155],[.112,1.337,.106],[.126,1.368,.034]],.022,20).name='Team bandana neck wrap';
   const patchGeo=new T.BufferGeometry();
   patchGeo.setAttribute('position',new T.Float32BufferAttribute([
    -.114,1.333,.105,0,1.321,.179,-.020,1.192,.232,
    0,1.321,.179,.115,1.336,.111,-.020,1.192,.232
   ],3));patchGeo.computeVertexNormals();
   const cloth=new T.Mesh(patchGeo,teamBandana);teamBandana.side=T.DoubleSide;
   cloth.name='Team bandana folded point';realmTunic.add(cloth);
   for(const o of realmTunic.children)adjustForward(o);
   if(!smallMode)tailored(realmTunic);
   realmPrint=makeTeamShirtPrint(T,realmTunic,linen);
   // A short finished hem sits over, not flush with, the trouser line.
   // Its separate fold stays readable in Hunter's black-on-black outfit.
   teamHemMat=clay(0x1d1b20,.96,0);
   teamLowerHem=form(realmTunic,teamHemMat,[[.793,.244],[.796,.280],[.804,.289],[.813,.285],[.820,.278]],.73);
   teamLowerHem.name='Team tee turned bottom hem';
   adjustForward(teamLowerHem);
   if(!smallMode)tailored(teamLowerHem);
   for(const [i,s] of sleeves.entries()){
    const short=form(arms[i],brick,[[-.181,.084],[-.175,.098],[-.146,.111],[-.068,.115],[.023,.086],[.050,.044],[.051,0]],.92);
    short.name='Team jersey short sleeve';s.teamShort=short;
   }
   const black=new T.MeshStandardMaterial({color:0x302829,roughness:.97,side:T.DoubleSide});
   teamEyePaint=[-1,1].map(d=>{
    const geo=new T.BufferGeometry(),points=new Float32Array(39);
    geo.setAttribute('position',new T.BufferAttribute(points,3));
    geo.setIndex(Array.from({length:12},(_,i)=>[0,1+i,1+(i+1)%12]).flat());
    const paint=new T.Mesh(geo,black);paint.name='Team eye black';paint.userData.softInk=true;paint.userData.softDepthBias=.023;head.add(paint);return [paint,d];
   });
  }
  if(realmTunic){
   realmTunic.visible=team;
   // Fit changes rebuild the static shape, never accumulate the seated drape.
   drapeLennoxWhiteTee(0);
   const hemShape=cedarTeam?'cedar drape':lennoxWhite?'lennox white tee':tailoredTeam?'short':'standard';
   teamLowerHem.visible=tailoredTeam||cedarTeam;
   teamLowerHem.position.y=cedarTeam?-.124:lennoxWhite?.025:0;
   if(teamLinen.userData.hemShape!==hemShape){
    const geo=teamLinen.geometry,pos=geo.attributes.position;
    // The low-hanging Cedar jersey keeps a separate, flared drape over the
    // waistband. All the changes taper away below the team lettering.
    const base=teamLinen.userData.baseHem??=pos.array.slice();
    for(let i=0;i<pos.count;i++){
     const j=i*3,y=base[j+1],rise=1-smoothStep(unit((y-.732)/.202));
     const flare=cedarTeam?.045*rise:(lennoxWhite?.084:tailoredTeam?.132:0)*rise;
     const length=cedarTeam?-.068*rise:(lennoxWhite?.086:tailoredTeam?.064:0)*rise;
     pos.setXYZ(i,base[j]*(1+flare),y+length,base[j+2]*(1+flare));
    }
    pos.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();geo.computeBoundingBox();
    teamLinen.userData.hemShape=hemShape;
   }
   if(tailoredTeam||cedarTeam)teamHemMat.color.setHex(items.top.color).multiplyScalar(cedarTeam?.83:lennoxWhite?.82:items.top.id==='realm-kit-hunter'?.54:.73);
   if(team){realmPrint.set(items.top);realmTrim.color.setHex(items.top.trim);teamBandana.color.setHex(items.top.bandana??items.top.trim);}
   for(const s of sleeves)s.teamShort.visible=team;
   for(const [paint,d] of teamEyePaint){
    paint.visible=team&&items.top.id!=='realm-kit-neutral';
    if(!paint.visible)continue;
    const attr=paint.geometry.attributes.position;
    for(let i=0;i<attr.count;i++){
     const a=(i-1)*Math.PI/6,x=d*.126+(i?Math.cos(a)*.048:0);
     const y=-.061+(i?Math.sin(a)*.011+.11*d*(x-d*.126):0);
     attr.setXYZ(i,x,y,faceFront(x,y,activeSculpt)+.0025);
    }
    attr.needsUpdate=true;paint.geometry.computeVertexNormals();paint.geometry.computeBoundingSphere();
   }
  }
  if(shopHood)shopHood.visible=!!items.top&&!items.top.realm;
  if(zoeFit)zoeLayer??=makeZoeLayer();
  if(zoeLayer)zoeLayer.visible=zoeFit&&!items.top;
  if(zoeFleecePrint)zoeFleecePrint.visible=zoeFit&&!items.top;
  blueNeckInset.visible=zoeFit&&!items.top;
  if(presetFit==='plaid'&&!baileyLetters){
   baileyLetters=new T.Group();baileyLetters.name='Bailey EDITED sweatshirt lettering';torso.add(baileyLetters);
   if(!smallMode)tailored(baileyTop,baileyCollar);
   makeEdited(baileyLetters,baileyTop,0xf3cd69);
  }
  if(baileyLetters)baileyLetters.visible=presetFit==='plaid'&&!items.top;
  zoeCollar.visible=zoeFit&&!items.top;
  const jersey=londonFit&&!items.top,youngTop=youngFit&&!items.top,cedar=root.userData.camperPreset==='blond';activeTop.visible=false;
  if(youngLondon)youngLondon.top.visible=youngTop;
  londonJersey?.setVisible(jersey);
  if(cedar&&!cedarStarterTee)cedarStarterTee=makeCedarTee();
  if(cedarStarterTee)cedarStarterTee.visible=cedar&&!items.top;
  for(const bit of legClothes){
   if(cedar)bit.cedarShoes??=bit.makeCedarShoes();
   if(bit.cedarShoes)bit.cedarShoes.visible=cedar&&!team;
   bit.stockSock.visible=team||(!zoeFit&&!cedar&&!shortFit);
   bit.trainers.visible=team||!zoeFit&&!cedar;bit.slides.visible=zoeFit&&!team;
  }
  crewneck.visible=!cedar&&!zoeFit&&!jersey&&!presetFit&&!items.top;fleece.visible=zoeFit&&!items.top;
  baileyTop.visible=baileyCollar.visible=presetFit==='plaid'&&!items.top;
  baileyNeck.visible=activeSculpt==='waves';
  standardNeck.visible=!zoeFit&&!baileyNeck.visible;
  basePelvis.visible=!presetReady&&!items.pants;
  londonSeat.visible=false;
  coveredHip.visible=presetReady||!!items.pants;
  coveredHip.position.y=!items.pants?(jersey?-.024:youngFit?.044:0):0;
  coveredHip.scale.x=!items.pants?(jersey?.95:youngFit?1.025:1):1;
  coveredHip.scale.z=youngTop&&!items.pants?.3549:.455; // keep the inset liner inside the flatter street hoodie
  coveredHip.material.color.setHex(items.pants?(items.pants.plaid?.[0]??items.pants.color):youngFit?YOUNG_LONDON.pants:londonFit?0x6e4b39:zoeFit?0x90949b:presetFit==='plaid'?starterPlaid[0]:grey.color.getHex());
  teeForm.visible=teeRib.visible=presetFit==='baggy'&&!items.top;
  teeForm.scale.set(winterTop?.72:1,1,winterTop?.57:.72);teeRib.scale.set(winterTop?.84:1,1,winterTop?.69:.77);
  knit.visible=!zoeFit&&!youngTop&&!jersey&&!teeForm.visible&&!baileyTop.visible&&!items.top;
  if(cedar)knit.visible=false;
  knit.position.y=cedar?-.016:0;
  knit.scale.x=cedar?.92:1;
  knit.scale.z=cedar?.72:.78;
  for(const s of sleeves){
   const layered=cedar&&!items.top,tee=presetFit==='baggy'&&!items.top,shoulder=presetFit==='plaid'&&!items.top;
   s.upper.visible=!team&&!jersey&&!winterTop&&!tee;
   s.lower.visible=s.cuff.visible=!team&&!jersey&&!winterTop&&!tee;
   const upperFit=zoeFit&&!items.top?1.02:youngTop?1.02:shoulder?.885:presetReady?.90:1;
   s.upper.scale.set(upperFit,1,.89*upperFit);
   s.shoulder.scale.set(shoulder?.89:1,1,.89*(shoulder?.89:1));
   s.upper.parent.position.z=presetReady?(shoulder?-.004:-.012):.013;
   s.tee.visible=tee&&!winterTop;s.shoulder.visible=false;
   s.skinA.visible=team||jersey||tee&&!winterTop;s.skinB.visible=team||jersey||tee&&!winterTop;
   if(layered&&!s.cedarTee){
    s.cedarTee=makeCamperSleeve(T,torso,{arm:s.upper.parent,elbow:s.lower.parent,material:cedarCharcoal,profile:'cedarTee',side:s.side});
    s.cedarTee.mesh.name=(s.side<0?'Left':'Right')+' Cedar washed short sleeve';
   }
   s.cedarTee?.setVisible(layered);
   if(s.smooth){
    const active=team||jersey||!tee||winterTop;
    const mode=team||jersey?'bare':winterTop?'puffer':cedar&&!items.top?'cedar':items.top?'hoodie':zoeFit?'zoeDefined':'crew';
    const mat=team||jersey?skin:winterTop?winter.shell:layered?cedarIvory:zoeFit&&!items.top?zoeSmoothCloth:brick;
    s.sleeveMode=mode;s.sleeveMat=mat;s.smooth.mesh.name=(s.side<0?'Left':'Right')+' continuous camper sleeve';s.smooth.setVisible(active);
    if(active){s.upper.visible=s.lower.visible=s.shoulder.visible=false;if(team||jersey)s.skinA.visible=s.skinB.visible=false;}
   }
  }
  for(const sleeve of sleeves){
   sleeve.cuff.material=items.top?shopCuff:cedar?cedarIvory:zoeFit?rib:youngTop?youngLondon.sageRib:baileyTop.visible?knitEdge:terracotta;
   sleeve.blueCuff.visible=zoeFit&&!items.top;
   sleeve.upper.material=sleeve.lower.material=zoeFit&&!items.top?zoeHeather:brick;
  }
  if(items.top){
   baseShopTop=brick.color.getHex();brick.color.setHex(items.top.color);
   shopCuff.color.setHex(items.top.trim??0x69466c);
   const shell=shopHood.getObjectByName('Relaxed pullover fleece shell');
   shell?.material.color.setHex(items.top.color);
  }
  patch.visible=patchStitch.visible=!cedar&&!jersey&&!zoeFit&&!bobFit&&!presetFit&&!items.top;
  if(items.pants){
   if(items.pants.realm){
    const loose=!!items.pants.loose;
    const cut=tailoredTeam?'relaxed straight':loose;
    if(!kitPants.has(cut)){
     const material=clay(items.pants.color,.92,0);
     const pair=thighs.map((thigh,i)=>makeCamperLeg(T,root,{skin:material,sock,thigh,knee:knees[i],trousers:true,relaxed:true,baggy:loose,straightHem:true,rearDrape:loose || tailoredTeam,hemTaper:tailoredTeam?-.012:0,hipEase:tailoredTeam?.008:0,waistTuck:tailoredTeam?.009:0,pelvis,hipSide:i===0?-1:1}));
     for(const leg of pair)leg.leg.name=loose?'Roomy team sweatpants':'Straight-cut team sweatpants';
     kitPants.set(cut,pair);
    }
    kitLegs=kitPants.get(cut);
    for(const leg of kitLegs)leg.leg.material.color.setHex(items.pants.color);
   }else{
    lounge.color.setHex(items.pants.plaid?0xffffff:items.pants.color);
    shopLegs??=thighs.map((thigh,i)=>makeCamperLeg(T,root,{skin:lounge,sock,thigh,knee:knees[i],trousers:true,relaxed:true,loungewear:true,pelvis,hipSide:i===0?-1:1}));
    for(const legs of shopLegs){legs.leg.material.color.copy(lounge.color);legs.setPlaid(items.pants.plaid??null);}
   }
   if(!shopWaist){
    shopWaist=new T.Group();shopWaist.name='Lounge pants elastic waist and drawcord';pelvis.add(shopWaist);
    const hem=clay(0x617689,.93,0),draw=clay(0xded0b5,.9,0);
    form(shopWaist,hem,[[.021,.204],[.032,.218],[.068,.215],[.075,.194]],.448);
    for(const d of [-1,1])cord(shopWaist,draw,[[d*.030,.056,.127],[d*.047,.014,.135],[d*.050,-.025,.141]],.006,9);
   }
  }
  if(shopWaist)shopWaist.visible=!!items.pants&&!items.pants.realm;
  // A true elastic waist under the White tee makes it read as two garments.
  // Follow the moving pelvis, not the shirt; deliberately overlap the top
  // of both legs and keep the matte ribbing inside the finished tee edge.
  if(lennoxWhite&&!lennoxWhiteWaist){
   const rib=clay(0x3c3d40,.97,0);
   lennoxWhiteWaist=new T.Group();lennoxWhiteWaist.name='Lennox White Gear elastic trouser waistband';pelvis.add(lennoxWhiteWaist);
   form(lennoxWhiteWaist,rib,[[.016,.221],[.022,.232],[.037,.238],[.052,.235],[.055,.229]],.58);
   const draw=clay(0x98999d,.94,0);
   cord(lennoxWhiteWaist,draw,[[-.024,.031,.139],[-.032,.006,.144],[-.043,-.037,.139]],.0055,8);
   cord(lennoxWhiteWaist,draw,[[.023,.031,.139],[.034,-.003,.147],[.041,-.028,.142]],.0055,8);
  }
  if(lennoxWhiteWaist)lennoxWhiteWaist.visible=lennoxWhite;
  for(const pair of kitPants.values())for(const leg of pair)leg.setVisible(!!items.pants?.realm&&pair===kitLegs);
  for(let i=0;i<2;i++){
   for(const p of legClothes[i].trousers)p.visible=smallMode&&!presetReady&&!items.pants;
   defaultPants?.[i].setVisible(!presetReady&&!items.pants);
   legClothes[i].shorts.visible=false;legClothes[i].track.visible=false;
   londonCargo?.[i].setVisible(londonFit&&!items.pants);
   bobLegs?.[i].setVisible(shortFit&&!items.pants);zoeLegs?.[i].setVisible(zoeFit&&!items.pants);
   sageLegs?.[i].setVisible(youngFit&&!items.pants);
   cedarLegs?.[i].setVisible(cedar&&!items.pants);
   otherLegs?.[i].setVisible(!cedar&&presetReady&&!londonFit&&!shortFit&&!zoeFit&&!presetFit&&!items.pants);
   plaidLegs?.[i].setVisible(presetFit==='plaid'&&!items.pants);
   baggyLegs?.[i].setVisible(presetFit==='baggy'&&!items.pants);
   shopLegs?.[i].setVisible(!!items.pants&&!items.pants.realm);
  }
  if(!smallMode)tailored(winter?.torsoLayer,...(shopHood?.children.filter(o=>o!==collegePrint?.mesh)??[]),cedarStarterTee,zoeLayer,londonJersey?.top,youngLondon?.top,...Object.values(wardrobe??{}));
  const campusPrint=items.top?.print&&!team;
  if(campusPrint){
   collegePrint??=makeTeamShirtPrint(T,shopHood,shopHood.getObjectByName('Relaxed pullover fleece shell'),{name:'Wearable campus hoodie lettering',bottom:1.020,height:.137,width:.355});
   collegePrint.set(items.top);
  }
  if(collegePrint)collegePrint.mesh.visible=!!campusPrint;
  settleShirtHems();
  if(zoeFit&&!items.top&&!zoeFleecePrint){
   if(!smallMode)tailored(fleece,zoeCollar,blueNeckInset);
   zoeFleecePrint=makeZoeFleecePrint(T,torso,fleece);
  }
  trouserGuard=undefined;
  seatDrawstringBag();
  root.userData.campusOutfit=Object.fromEntries(Object.entries(items).map(([k,v])=>[k,v.id]));
 }

 function camperLayers(){
  const pieces={},layer=(key)=>{const a=new T.Group();a.name='Starter clothing: '+key;torso.add(a);pieces[key]=a;return a;};
  const sand=clay(0xdccba4,.73,.08),blue=clay(0x3a5072,.72,.1),mustard=clay(0xb4782d,.73,.08),moss=clay(0x424f35,.73,.1),lilac=clay(0xb398cc,.72,.1),teal=clay(0x355e62,.74,.1);
  const a=layer('bob');
  const oxford=clay(0xece1cc,.88,0),navyRib=clay(0x202c43,.89,0);
  form(a,oxford,[[1.356,.074],[1.365,.109],[1.395,.106],[1.421,.08]],.90).name='White oxford collar stand';
  for(const d of [-1,1]){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([d*.069,1.409,.076,d*.144,1.374,.099,d*.103,1.317,.171,d*.040,1.359,.149],3)).setIndex([0,1,2,0,2,3]);
   g.computeVertexNormals();const point=new T.Mesh(g,oxford);point.material.side=T.DoubleSide;a.add(point);
   const tails=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([d*.015,.788,.179,d*.173,.792,.163,d*.145,.725,.134,d*.050,.741,.157],3)).setIndex([0,1,2,0,2,3]);
   tails.computeVertexNormals();a.add(new T.Mesh(tails,oxford));
  }
  cord(a,navyRib,[[-.145,1.359,.108],[-.092,1.342,.147],[0,1.302,.178],[.092,1.342,.147],[.145,1.359,.108]],.012,16).name='Reign navy V-neck knit trim';
  const b=layer('blond');
  for(const d of [-1,1])cord(b,sand,[[d*.052,1.35,.13],[d*.059,1.25,.201],[d*.083,1.16,.228]],.009,10);
  const c=layer('waves');round(c,teal,.213,.095,.026,0,.920,.201,.025);
  const d=layer('coils');round(d,sand,.103,.544,.025,0,1.105,.216,.035);
  for(const x of [-.079,.079])cord(d,mustard,[[x,1.367,.14],[x,1.20,.221],[x,.891,.217]],.012,14);
  const e=layer('pony');
  const cloth=clay(0xb49265,.72,.08),flap=clay(0xbfa279,.72,.10),strapCanvas=clay(0xb3946d,.74,.07),stitch=clay(0xcab38b,.74,.06);
  if(bag){
   const expeditionBag=new T.Group();expeditionBag.name='Zoe tan canvas backpack and rolled blanket';e.add(expeditionBag);expeditionBag.visible=false;
   const shell=round(expeditionBag,cloth,.443,.465,.258,0,1.105,-.224,.122);
   shell.rotation.x=-.07;
   const lid=round(expeditionBag,flap,.415,.204,.121,0,1.236,-.351,.064);
   lid.rotation.x=-.11;
   round(expeditionBag,flap,.304,.159,.107,0,1.012,-.362,.054);
   for(const d of [-1,1]){
    cord(expeditionBag,strapCanvas,[[d*.173,1.233,-.279],[d*.169,1.366,-.091],[d*.180,1.362,.040],[d*.155,1.260,.164],[d*.152,1.146,.226],[d*.177,1.022,.199],[d*.235,.957,.094],[d*.256,.968,-.116],[d*.188,.966,-.240]],.030,22);
    cord(expeditionBag,stitch,[[d*.196,1.342,-.041],[d*.193,1.318,.107],[d*.173,1.236,.198],[d*.164,1.152,.246]],.004,13);
   }
   const bedroll=new T.Mesh(new T.CylinderGeometry(.101,.102,.398,22),flap);
   bedroll.rotation.z=Math.PI/2;bedroll.position.set(0,1.390,-.325);expeditionBag.add(bedroll);
   for(const d of [-1,1]){
    const points=Array.from({length:31},(_,i)=>{const t=i/30,a=t*Math.PI*4.4,r=.011+.077*t;return [d*.201,1.390+Math.cos(a)*r,-.325+Math.sin(a)*r];});
    cord(expeditionBag,strapCanvas,points,.006,30);
    const band=new T.Mesh(new T.TorusGeometry(.101,.010,6,18),strapCanvas);
    band.position.set(d*.128,1.390,-.325);band.rotation.y=Math.PI/2;expeditionBag.add(band);
   }
  }
  layer('braids');
  for(const g of Object.values(pieces))g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.userData.claySurface=true;}});
  for(const g of Object.values(pieces))for(const o of g.children)if(o.isMesh)adjustForward(o);
  return pieces;
 }
 function setCamper(profile,cut){
  if(!profile)return;
  if(baseShopTop!==null){brick.color.setHex(baseShopTop);baseShopTop=null;}
  styleZoe(false);
  bobFit=profile.id==='bob';londonFit=profile.id==='braids';shortFit=false;zoeFit=profile.id==='pony';presetFit=profile.starter??null;presetReady=true;ponySpring.reset();
  youngFit=profile.starter==='youngLondon';
  shoulderLift=profile.id==='waves'?.038:profile.id==='pony'?.016:(profile.id==='blond'||profile.id==='coils'||youngFit)?.024:0;
  for(const arm of arms)arm.position.y=fitShoulder.y+shoulderLift;
  root.scale.set(youngFit?.94:1,youngFit?.816:1,youngFit?.94:1);
  if(youngFit)youngLondon??=makeYoungLondon(T,{torso,head,clay,form,round,cord,ball,adjustForward});
  youngLondon?.show(youngFit,false);
  const softer=bobFit||zoeFit||youngFit;
  if(profile.id==='waves')head.position.y=1.663;
  else if(activeSculpt==='waves')head.position.y=1.679;
  fitFace(profile.id);buttonNose.visible=false;sukiNose.visible=profile.id==='braids';sukiNose.userData.claySurface=false;
  for(const o of plainEars)o.visible=false;
  const earsCovered=profile.id==='waves'&&['baileyLayers','baileyWheat'].includes(cut??profile.cut);
  for(const o of toyEars)o.visible=!earsCovered;
  fill.visible=zoeFit;
  if(zoeFit)head.scale.set(.805,.955,.865);else if(profile.id==='waves')head.scale.set(.690,.925,.840);else if(profile.id==='braids')head.scale.set(.855,1.007,.900);else if(profile.id==='blond')head.scale.set(.902,.974,.904);else if(youngFit)head.scale.set(1.01,1.08,.975);else {
   // A narrower Zoe-like proportion for the roster, not a copied face:
   // their fitted eye surfaces, brows, curls, accessories and pigments stay distinct.
   head.scale.set(bobFit?.90:profile.id==='coils'?.867:.915,profile.id==='coils'?1.016:bobFit?.987:.976,bobFit?.87:.900);
  }
  baileyNeck.visible=activeSculpt==='waves';
  knit.visible=crewneck.visible=!zoeFit;standardNeck.visible=!zoeFit&&!baileyNeck.visible;
  zoeNeck.visible=zoeCollar.visible=fleece.visible=zoeFit;
  everydayPack.visible=false;portraitTeeth.visible=false;lip.visible=mouthInner.visible=false;
  patch.visible=!zoeFit;
  patchStitch.visible=!zoeFit;
  if(shortFit)bobLegs??=thighs.map((thigh,i)=>makeCamperLeg(T,root,{skin,sock,thigh,knee:knees[i]}));
  if(zoeFit)zoeLegs??=thighs.map((thigh,i)=>makeCamperLeg(T,root,{skin:zoePants,sock,thigh,knee:knees[i],trousers:true,relaxed:true,baggy:true,rearDrape:true,straightHem:true,heather:true,waistTuck:.020,smilePatches:i===0,pelvis,hipSide:i===0?-1:1}));
  const sew=(m,{loungewear=false,stoneCamo=false,baggy=false,rearDrape=false,straightHem=true,waistTuck=0,waistRise=0,hemTaper=0,hipEase=0}={})=>thighs.map((thigh,i)=>makeCamperLeg(T,root,{skin:m,sock,thigh,knee:knees[i],trousers:true,relaxed:true,pelvis,hipSide:i===0?-1:1,loungewear,stoneCamo,baggy,rearDrape,straightHem,waistTuck,waistRise,hemTaper,hipEase}));
  if(presetFit==='plaid'&&!plaidLegs){plaidLegs=sew(pajamaMat,{loungewear:true,baggy:true,rearDrape:true});for(const leg of plaidLegs){leg.leg.name='Bailey loose blue flannel pajamas';leg.setPlaid(starterPlaid);}}
  if(presetFit==='baggy'&&!baggyLegs){baggyLegs=sew(grey,{baggy:true,rearDrape:true,waistTuck:.050});for(const leg of baggyLegs)leg.leg.name='Lennox loose black cargos';}
  if(londonFit&&!londonCargo){
   londonJersey=makeLondonJersey(T,{torso,arms,clay,form,adjustForward,detail});
   const canvas=clay(0x6e4b39,.92,0),pocketCloth=clay(0x775240,.91,0),welt=clay(0x604134,.93,0);
   londonCargo=sew(canvas,{baggy:true,rearDrape:true,straightHem:true,waistTuck:.034});
   londonCargo.forEach((leg,i)=>{
    leg.leg.name='London straight-leg brown cargo pants';
    const d=i===0?-1:1,g=new T.Group();g.name='London outer cargo patch pockets';thighs[i].add(g);
    g.position.set(d*.111,-.227,.015);g.rotation.y=d*Math.PI/2;
    round(g,pocketCloth,.112,.137,.018,0,0,.006,.012);
    round(g,welt,.121,.030,.023,0,.061,.008,.009);
    const toggle=leg.setVisible;leg.setVisible=visible=>{toggle(visible);g.visible=visible;};
   });
  }
  if(youngFit&&!sageLegs){
   sageLegs=sew(grey,{waistRise:.082,hemTaper:.004,hipEase:.010});
   for(const p of sageLegs)p.leg.name='London tapered sage pants';
  }
  if(profile.id==='blond'&&!cedarLegs){
   cedarLegs=sew(clay(0xffffff,.93,0,{vertexColors:true}),{stoneCamo:true,baggy:true,rearDrape:true,hipEase:.004,waistRise:-.010,waistTuck:.072,hemTaper:0});
   for(const item of cedarLegs)item.leg.name='Cedar relaxed stone-camo trousers';
  }
  if(!londonFit&&!shortFit&&!zoeFit&&!presetFit&&profile.id!=='blond')otherLegs??=sew(grey);
  for(let i=0;i<2;i++){
   const bit=legClothes[i];for(const item of bit.trousers)item.visible=!bobFit&&!zoeFit;
   bit.shorts.visible=false;bit.track.visible=false;bit.stockSock.visible=!shortFit&&!zoeFit;bit.trainers.visible=!zoeFit;bit.slides.visible=zoeFit;bit.canvasToe.visible=bobFit;bit.canvasTongue.visible=bobFit;bit.sportHeel.visible=false;
   const sleeve=sleeves[i];sleeve.lower.scale.x=zoeFit?1.02:1;
   sleeve.cuff.material=zoeFit?rib:terracotta;
   bobLegs?.[i].setVisible(shortFit);zoeLegs?.[i].setVisible(zoeFit);
  }

  for(const n of ['Left recessed eye','Right recessed eye'])head.getObjectByName(n).visible=false;
  camperEyes??=makeCamperEyes(T,head,{lower:clay(0x925e47,.71,.01)});
  buttonNose.scale.set(softer?.019:.023,softer?.014:.019,softer?.013:.019);buttonNose.position.z=softer?.229:.231;white.color.setHex(softer?0xe4ceb2:0xffeadb);
  for(const o of head.children)if(o.name==='Tone-matched blush')o.scale.set(.034,.018,.007);
  wardrobe??=camperLayers();
  for(const [id,g] of Object.entries(wardrobe))g.visible=id===profile.id&&id!=='coils'&&id!=='waves'&&id!=='blond';

  shoe.color.setHex(youngFit?0xf3e7cf:bobFit?0x222635:londonFit?0xf9f3eb:profile.id==='coils'?0xf0eee7:(shoes??0xe9d8b7));sole.color.setHex(youngFit?0xe3d9bb:bobFit?0xe8dece:londonFit?0xeae5e6:profile.id==='coils'?0xcac8c1:0xa18765);
  setSkin(profile.skin,zoeFit?'zoePorcelain':profile.id==='braids'?'sukiGold':profile.id==='blond'?'cedarSun':profile.id==='waves'?'baileyFair':null);camperEyes.select(profile.id,skin.color.clone().lerp(new T.Color(0x542e25),.18).getHex(),skin.color.getHex());brick.color.setHex(profile.shirt);grey.color.setHex(profile.pants);
  for(const dot of zoeFreckles)dot.visible=zoeFit;
  head.traverse(o=>{if(o.name==='Soft freckle')o.visible=!zoeFit&&profile.id!=='blond'&&!!profile.freckles;});
  camperHair??=makePresetHair(T,head,{ball,cord,clay,cap,crop,tail,hair,capMat,hairHi,hairLow});
  camperHair.set(cut,profile);face.receiveShadow=true;
  root.userData.camperPreset=profile.id;root.userData.camperCut=cut;
  applyShopFit(shopItems);
  if(zoeFit)styleZoe(true);
 }

 const thighs=[],knees=[],ankles=[],arms=[],elbows=[],wrists=[],thumbs=[],legClothes=[],sleeves=[];
 const suede=clay(0xaa7954,.86,0),shearling=clay(0xe8d6b6,.88,0),slipSole=clay(0x987455,.85,0);
 const feet=[{},{}];let hasPose=false,lastDrive=0,expression=0,pickerSeat=0,selectionSeat=0,pickerKneel=0,selectionKneel=0,selectionRest=0,selectionChair=0,selectionTuck=0;
 const waist=v(0,.87,0),waistRotated=v(0,0,0),spineOffset=v(0,0,0);
 const pelvis=new T.Group();pelvis.name='Rolling pelvis';
 // A shallow tapered waistband bridges the two skinned leg openings
 // and sits inside the moving shirt hem; no round seat bulging through.
 const waistRings=[[-.060,0],[-.057,.110],[-.042,.187],[-.015,.208],[.032,.219],[.074,.219],[.105,.210],[.115,.182],[.116,0]];
 const basePelvis=form(pelvis,grey,waistRings,.455);basePelvis.position.z=-.008;
 basePelvis.name='Legacy base pelvis';
 // The pink shorts have their own moving seat. Hide the general-purpose
 // base layer, which otherwise pushes through the two leg panels on turns.
 const londonPink=londonTank,londonTrim=londonBinding;
 const londonSeat=form(pelvis,londonPink,[[-.102,0],[-.096,.121],[-.080,.185],[-.045,.231],[-.007,.249],[.045,.244],[.079,.223],[.096,.222],[.101,0]],.62);
 londonSeat.name='London matching bike shorts seat';londonSeat.visible=false;
 const seatPos=londonSeat.geometry.attributes.position;
 for(let i=0;i<seatPos.count;i++){
  const [x,y,z]=[seatPos.getX(i),seatPos.getY(i),seatPos.getZ(i)];
  if(z>0){
   const center=(1-smoothStep(unit(Math.abs(x)/.145)))*(1-smoothStep(unit((y+.012)/.070)));
   seatPos.setZ(i,mix(z,Math.min(z,.171),center));
  }else if(z<0){
   const ease=1-smoothStep(unit((y+.009)/.065));
   seatPos.setZ(i,z*(1-.145*ease));
  }
 }
 seatPos.needsUpdate=true;londonSeat.geometry.computeVertexNormals();
 form(londonSeat,londonTrim,[[.071,.224],[.078,.229],[.095,.224]],1).name='London continuous athletic waistband';
 const coveredHip=form(pelvis,clay(0x476080,.90,0),waistRings,.455);coveredHip.position.z=-.008;
 coveredHip.name='Fabric-matched waistband liner';coveredHip.visible=false;
 const soleEuler=new T.Euler(),soleTarget=new T.Quaternion(),ankleQ=new T.Quaternion(),legQ=new T.Quaternion(),xAxis=v(1,0,0);
 for(const d of [-1,1]){
  const arm=new T.Group();arm.rotation.order="YXZ";arm.name=d<0?'Left shoulder joint':'Right shoulder joint';arm.position.set(d*fitShoulder.x,fitShoulder.y,.013);torso.add(arm);arms.push(arm);
  const a=form(arm,brick,[[-.272,0],[-.275,.068],[-.241,.096],[-.149,.114],[-.054,.115],[.033,.081],[.061,0]],.90);
  a.name='Camper upper arm sleeve';
  const fore=new T.Group();fore.position.set(0,-.249,.004);arm.add(fore);elbows.push(fore);
  const sleeve=form(fore,brick,[[-.198,0],[-.209,.065],[-.173,.088],[-.077,.094],[.009,.090],[.040,.059],[.043,0]],.86);
  sleeve.name='Camper forearm sleeve';
  const wristCuff=form(fore,terracotta,[[-.219,0],[-.216,.062],[-.174,.076],[-.161,.06],[-.162,0]],.90);
  const skinA=form(arm,skin,[[-.275,0],[-.272,.051],[-.221,.075],[-.111,.083],[-.025,.088],[.041,.063],[.055,0]],.9);
  const skinB=form(fore,skin,[[-.215,0],[-.201,.053],[-.145,.064],[-.053,.069],[.024,.067],[.041,0]],.91);
  const short=form(arm,brick,[[-.182,0],[-.177,.110],[-.157,.120],[-.073,.128],[.028,.097],[.061,0]],.94);
  short.name='Lennox short loose sleeve';
  const open=form(arm,brick,[[-.277,0],[-.274,.068],[-.237,.103],[-.155,.121],[-.093,.114],[-.077,.109],[-.067,.105],[-.061,.100],[-.059,.094]],.93);
  open.name=smallMode?'Bailey full sleeve below right shoulder opening':'Legacy asymmetric sleeve';
  for(const detail of [skinA,skinB,short,open])detail.visible=false;
  const blueCuff=form(fore,zoeBlue,[[-.238,0],[-.238,.053],[-.232,.061],[-.216,.066],[-.207,.060]],.91);
  blueCuff.name='Zoe exposed light-blue wrist layer';blueCuff.visible=false;
  marl(a,brick);marl(sleeve,brick);
  const smooth=smallMode?null:makeCamperSleeve(T,torso,{arm,elbow:fore,material:brick,profile:'crew',side:d});
  if(smooth){smooth.mesh.name=d<0?'Left continuous camper sleeve':'Right continuous camper sleeve';a.visible=sleeve.visible=false;}
  sleeves.push({upper:a,lower:sleeve,cuff:wristCuff,blueCuff,tee:short,shoulder:open,skinA,skinB,side:d,smooth,sleeveMode:'crew',sleeveMat:brick});
  const wrist=new T.Group();wrist.name='Trailing wrist';wrist.position.set(0,-.206,.004);fore.add(wrist);wrists.push(wrist);
  ball(wrist,skin,[.004,-.050,.003],[.056,.073,.043],d*.12);
  const thumb=ball(wrist,skin,[-d*.048,-.039,.036],[.024,.046,.023],-d*.45,true);
  thumb.name=d===1?"Right thumb":"Left thumb";thumbs.push(thumb);
  const thigh=new T.Group();thigh.name=d<0?"Left thigh":"Right thigh";thigh.position.set(d*.120,.827,0);root.add(thigh);thighs.push(thigh);
  const upper=form(thigh,grey,[[-.411,0],[-.408,.095],[-.359,.107],[-.235,.125],[-.096,.141],[.011,.133],[.068,.086],[.084,0]],1.02);
  const knee=new T.Group();knee.name=d<0?"Left knee":"Right knee";knee.position.set(0,-.366,0);thigh.add(knee);knees.push(knee);
  const lower=form(knee,grey,[[-.317,0],[-.329,.064],[-.290,.087],[-.235,.098],[-.139,.114],[-.070,.108],[.017,.102],[.060,.077],[.067,0]],.99);
  const cuff=form(knee,greyDark,[[-.326,.056],[-.330,.073],[-.321,.084],[-.289,.085],[-.278,.072]],1);cuff.name="Rolled camp-pant cuff";
  const ankle=new T.Group();ankle.name=d<0?'Left ankle':'Right ankle';ankle.position.set(0,-.366,0);knee.add(ankle);ankles.push(ankle);
  const stockSock=ball(ankle,sock,[0,.056,0],[.062,.056,.066],0,true);stockSock.name='Sneaker ankle sock insert';
  const trainers=new T.Group();trainers.name='Laced camp trainers';ankle.add(trainers);
  const tread=form(trainers,sole,[[-.061,0],[-.061,.061],[-.058,.079],[-.050,.088],[-.039,.091],[-.029,.088],[-.025,.075]],1.53);
  tread.position.z=.040;tread.name='Rounded sneaker outsole';
  const upperShoe=form(trainers,shoe,[[-.029,.073],[-.021,.085],[-.006,.087],[.010,.083],[.028,.070],[.048,.049],[.064,.034],[.067,0]],1.54);
  upperShoe.position.z=.041;upperShoe.name='Sculpted sneaker upper';
  for(const mesh of [tread,upperShoe]){
   const pos=mesh.geometry.attributes.position;
   for(let k=0;k<pos.count;k++){
    const x=pos.getX(k),y=pos.getY(k),z=pos.getZ(k);
    pos.setXYZ(k,x*(1+.13*T.MathUtils.clamp(z/.09,-1,1)),y+.005*Math.max(0,z/.09),z);
   }
   pos.needsUpdate=true;mesh.geometry.computeVertexNormals();
  }
  const sportHeel=ball(trainers,londonBinding,[0,.001,-.065],[.050,.036,.018]);sportHeel.visible=false;sportHeel.name='London sneaker mauve heel accent';
  const canvasToe=ball(trainers,clay(0xe8dece,.83,0),[0,-.015,.132],[.072,.033,.060]);canvasToe.name='Reign white canvas sneaker toe cap';canvasToe.visible=false;
  const canvasTongue=ball(trainers,shoe,[0,.031,.047],[.044,.046,.058]);canvasTongue.name='Reign navy canvas sneaker tongue';canvasTongue.visible=false;
  for(let n=0;n<3;n++)cord(trainers,sock,[[-.037,.044-n*.007,.052+n*.025],[0,.066-n*.004,.053+n*.025],[.037,.044-n*.007,.052+n*.025]],.0055,8);
  const slides=new T.Group();slides.name='Zoe closed-toe suede slides';slides.visible=false;ankle.add(slides);
  // Oval in plan view, with a thin eased edge rather than a rounded cube.
  const outsole=form(slides,slipSole,[[-.064,0],[-.064,.054],[-.061,.076],[-.055,.091],[-.046,.097],[-.034,.096],[-.028,.087],[-.025,.071],[-.023,0]],1.52);
  outsole.position.z=.044;outsole.name='Rounded slide outsole';
  ball(slides,suede,[0,.010,.078],[.091,.066,.131]).name='Rounded suede toe';
  ball(slides,suede,[0,.002,-.036],[.079,.047,.072]).name='Covered suede heel';
  cord(slides,shearling,[[-.079,.020,-.032],[-.069,.043,-.024],[-.039,.056,-.018],[0,.060,-.016],[.039,.056,-.018],[.069,.043,-.024],[.079,.020,-.032]],.008,15).name='Slide fleece collar';
  const seam=cord(knee,greyDark,[[d*.086,-.097,.057],[d*.097,-.174,.044],[d*.078,-.264,.051]],.006,9);
  const shorts=new T.Group();shorts.name='Camper canvas cargo shorts';thigh.add(shorts);shorts.visible=false;
  form(shorts,grey,[[-.276,0],[-.275,.106],[-.263,.122],[-.206,.129],[-.093,.143],[.023,.135],[.065,.083],[.076,0]],1.02);
  const hem=clay(0xb29b79,.81,.065);
  form(shorts,hem,[[-.261,.121],[-.248,.129],[-.229,.129],[-.225,.126]],1.025);
  const pocket=round(shorts,hem,.121,.099,.030,d*.033,-.151,.125,.013);pocket.rotation.z=d*.098;
  round(shorts,hem,.137,.036,.036,d*.033,-.101,.132,.012).rotation.z=d*.098;
  const track=new T.Group();track.name='London light mauve bike shorts';thigh.add(track);track.visible=false;
  const trackPink=londonPink,trackEdge=londonTrim;
  const shell=form(track,trackPink,[[-.307,0],[-.305,.080],[-.302,.096],[-.286,.102],[-.211,.118],[-.142,.131],[-.061,.149],[.023,.147],[.067,.118],[.083,0]],.91);
  shell.name='London smooth bike-short leg panel';
  const tPos=shell.geometry.attributes.position;
  for(let k=0;k<tPos.count;k++){
   const x=tPos.getX(k),y=tPos.getY(k),z=tPos.getZ(k);
   const curve=unit((-y-.23)/.075)*.007*unit(d*x/.133)**1.6;
   const inseam=smoothStep(unit((-d*x-.047)/.100))*smoothStep(unit((y+.181)/.160));
   tPos.setXYZ(k,x*(1-.16*inseam),y+curve,z>0?z*(1-.17*inseam):z);
  }
  tPos.needsUpdate=true;shell.geometry.computeVertexNormals();
  form(track,trackEdge,[[.004,.133],[.016,.139],[.036,.129],[.047,.109]],.91);
  cord(track,trackEdge,[[d*.118,-.005,.057],[d*.132,-.073,.049],[d*.121,-.150,.043],[d*.099,-.286,.043]],.0045,12);
  const makeCedarShoes=()=>{
   const shoe=new T.Group();shoe.name='Cedar sand suede slip-ons';shoe.visible=false;ankle.add(shoe);
   const bottom=clay(0x362e2a,.91,0),edge=clay(0x977659,.87,0),upper=clay(0xd7b68f,.88,0);
   const tread=form(shoe,bottom,[[-.061,0],[-.061,.083],[-.056,.099],[-.039,.105],[-.034,.094],[-.034,0]],1.48);tread.position.z=.045;
   const welt=form(shoe,edge,[[-.040,.096],[-.030,.102],[-.023,.095],[-.021,.087]],1.49);welt.position.z=.045;
   ball(shoe,upper,[0,-.006,.064],[.101,.058,.140]).name='Cedar rounded sand suede toe';
   ball(shoe,upper,[0,.014,-.034],[.088,.063,.069]).name='Cedar covered heel';
   return shoe;
  };
  legClothes.push({makeCedarShoes,trousers:[upper,lower,cuff,seam],shorts,track,stockSock,trainers,slides,canvasToe,canvasTongue,sportHeel});

 }
 root.add(pelvis);
 const defaultPants=smallMode?null:thighs.map((thigh,i)=>makeCamperLeg(T,root,{skin:grey,sock,thigh,knee:knees[i],trousers:true,relaxed:true,straightHem:true,pelvis,hipSide:i===0?-1:1}));
 if(defaultPants)for(const bit of legClothes)for(const part of bit.trousers)part.visible=false;
 function fitSleeves(){
  for(const s of sleeves){
   if(s.smooth?.mesh.visible)s.smooth.update(s.sleeveMode,s.sleeveMat);
   if(s.cedarTee?.mesh.visible)s.cedarTee.update();
  }
 }
 // Foot targets: planted ground contact in stance; low, eased return in swing.
 // Position is independent of frame rate because the scene advances phase by distance.
 function resetPose(){camperHair?.poseReading(0);ponySpring.reset();hasPose=false;lastDrive=0;pickerSeat=selectionSeat=0;mouthMotion.reset();for(const f of feet){f.lock=null;f.wasSupport=false;f.releaseX=f.releaseZ=0;}}
 function drapeLennoxWhiteTee(sit){
  for(const mesh of [teamLinen,teamLowerHem]){
   if(!mesh)continue;
   const geo=mesh.geometry,p=geo.attributes.position,data=mesh.userData;
   if(!sit&&!data.whiteLapRest)continue;
   const base=data.whiteLapRest??=p.array.slice();
   for(let i=0;i<p.count;i++){
    const j=i*3,x=base[j],y=base[j+1],z=base[j+2],height=y+mesh.position.y;
    const edge=1-smoothStep(unit((height-.808)/.170)),face=smoothStep(unit(z/.146));
    const fold=face*edge*sit,lap=smoothStep(unit((x+.156)/.331));
    p.setXYZ(i,x+.029*sit*edge*smoothStep(unit(x/.246)),y-.035*fold,z+(.032+.044*lap)*fold);
   }
   if(!sit)delete data.whiteLapRest;
   p.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere();
  }
 }
 function settleShirtHems(pulse=0,gather=0){
  const cut=root.userData.camperPreset==='blond'?.64:.47;
  hangWalkingHems(cut,pulse,[crewneck,fleece,zoeLayer,
   baileyTop,baileyLetters,cedarStarterTee,teeForm,teeRib,londonJersey?.top,youngLondon?.top,shopHood,winter?.torsoLayer],gather);
 }
 const sitDown=v(0,-1,0),sitDelta=v(0,0,0),sitPole=v(0,0,0),sitMid=v(0,0,0),sitFoot=v(0,0,0),sitEuler=new T.Euler();
 const sitQ=new T.Quaternion(),sitNext=new T.Quaternion(),sitShoe=new T.Quaternion();
 function foldPickerLeg(thigh,knee,ankle,i,target,L,blend,wide=false,tucked=false,chair=false,heelSeat=false,chairOpen=0){
  const d=i?1:-1;
  sitFoot.set(target.x,target.y,target.ankleZ);
  sitDelta.copy(sitFoot).sub(thigh.position);
  const distance=Math.min(2*L-.001,Math.max(.075,sitDelta.length()));
  sitDelta.normalize();
  if(heelSeat)sitPole.set(-.10,-.20,.90);
  else if(chair)sitPole.set(-d*.14+d*.60*chairOpen,1,.34+.12*chairOpen);
  else if(tucked)sitPole.set(d*.96,-.16,.27);
  else sitPole.set(d*(wide?.62:1),wide?.91:.12,wide?.47:.22);
  sitPole.addScaledVector(sitDelta,-sitPole.dot(sitDelta)).normalize();
  sitMid.copy(sitDelta).multiplyScalar(distance*.5).addScaledVector(sitPole,Math.sqrt(L*L-distance*distance*.25));
  sitQ.setFromUnitVectors(sitDown,sitMid.clone().normalize());
  sitDelta.multiplyScalar(distance).sub(sitMid).normalize();
  sitNext.setFromUnitVectors(sitDown,sitDelta);
  thigh.quaternion.slerp(sitQ,blend);
  sitQ.invert().multiply(sitNext);
  knee.quaternion.slerp(sitQ,blend);
  sitEuler.set(heelSeat?.14*blend:chair?0:tucked?-.06*blend:wide?0:.085*blend,heelSeat?.64*blend:chair?-.18*blend:tucked?.94*blend:d*(wide?.33:-1.09)*blend,(chair||wide||tucked?0:.13)*d*blend,'YXZ');
  sitShoe.setFromEuler(sitEuler);ankle.quaternion.copy(thigh.quaternion).multiply(knee.quaternion).invert().multiply(sitShoe);
 }
 function avatarBlink(time){
  if(root.userData.camperPreset!=='waves')return blinkAt(time);
  // Give Bailey a slightly wider lid close than this software renderer's
  // normal blink, without drawing a wink or synchronizing with other cards.
  const t=((time%20.5)+20.5)%20.5;
  for(const b of [2.73,6.61,10.88,15.61,19.12]){
   const age=t-b;
   if(age>=0&&age<.27)return smoothStep(unit(age/.075))*(1-smoothStep(unit((age-.132)/.138)));
  }
  return 0;
 }
 function pose(phase,move,run,time=0,air=false,grade=()=>0,dt=0,world=null,pickerUpright=false,seat=0,dance=null,kneel=0,pickerSpine=0,lounge=0,crawl=0,campRest=0,loungePrep=lounge,sitPrep=0,chairRest=0,chairTuck=chairRest,chairFeet=null,chairSupport=null,pickerShot=null,campTransfer=null,quietChair=false){
  youngLondon?.show(youngFit,false);
  const pause=1-move,cycle=phase/(Math.PI*2),sprint=unit((run-G.DEFAULT_JOG)/(1-G.DEFAULT_JOG));
  const breathe=G.breath(time/3.8),idleWeight=G.idle(time/5.6),idleTilt=G.idle((time-.34)/5.6);
  const {ground:stride,stance}=G.strideProfile(run),L=.366;
  // Bailey settles into a stacked standing pose; blend out by the first part
  // of a step so her walk, run and airborne poses keep the shared timing.
  const upright=!air&&(pickerUpright||root.userData.camperPreset==='waves')?1-smoothStep(unit(move/.30)):0;
  const idleSway=pause*(1-upright);
  const restStyle=chairRest>0?(quietChair?BAILEY_CHAIR_UPRIGHT:BAILEY_CHAIR_POSE):(campRest>0&&
   ((pickerUpright&&PICKER_GROUND_REST[root.userData.camperPreset])||CAMP_REST_POSES[root.userData.camperPreset]));
  const rest=restStyle?unit(Math.max(campRest,chairRest)):0;
  const rearKnee=Math.max(restStyle?.kind==='one-knee'?rest:0,root.userData.camperPreset==='waves'?kneel:0);
  const toeSquat=restStyle?.kind==='toe-squat'?rest:0;
  const lowKnees=restStyle?.kind==='low-knees'?rest:0;
  const chairLegPull=smoothStep(unit((chairTuck-.65)/.35));
  const chairFootLift=smoothStep(unit(chairTuck/.74));
  const tuckLeg=restStyle?.kind==='one-leg-tucked';
  const restHug=tuckLeg||restStyle?.kind==='close-hug'||restStyle?.kind==='wide-hug'||chairRest>0;
  const crossSeat=pickerUpright&&root.userData.camperPreset==='coils'?seat:0;
  const unplant=i=>crossSeat?smoothStep(unit((loungePrep-(i===0?0:.18))/(i===0?.82:.82))):lounge;
  const normalHip=mix(mix(mix(.780+upright*(.064+2*L-.780),.162-.047*lounge,seat),root.userData.camperPreset==='waves'&&pickerUpright?.359:.282,kneel),.391,crawl)-(dance?.beat!=null?.022+.013*dance.beat:0);
  const restHip=rest?mix(normalHip,(shopItems.pants?.realm?restStyle.teamHip:undefined)??restStyle.hip,rest):normalHip;
  const seatBack=(-.176*seat-.088*kneel+(rest?((shopItems.pants?.realm?restStyle.teamBack:undefined)??restStyle.back)*rest:0))||0;
  const lim=stride*stance*.5,weight=G.weight(cycle),loaded=G.loading(cycle);
  const hipYaw=G.pelvicTurn(cycle)*move+.016*idleWeight*idleSway;
  const accent=zoeFit?zoeAccent(phase,time,move,pickerUpright?0:1):null;
  // Preserve the authored picker, jumps, and faster gaits. Zoe's normal
  // field walk eases in with input rather than switching poses at idle.
  const zoeStroll=zoeFit&&!pickerUpright&&!air?(1-smoothStep(unit(run/G.DEFAULT_JOG))):0;
  const zoeWalk=zoeStroll*move;
  const zoeLeanCorrection=zoeFit&&!pickerUpright?(1-smoothStep(unit((run-G.DEFAULT_JOG)/(.84-G.DEFAULT_JOG))))*move:0;
  const chestWalkYaw=G.chestTurn(cycle)*move+(accent?.chestYaw??0);
  const hipRoll=-.037*weight*move+.024*idleWeight*idleSway+(accent?.hipRoll??0);
  // Yield briefly after heel strike, then vault over the standing leg.
  const hip=mix(restHip,.787+loaded*mix(1,.48,run)+G.jogRise(cycle)*run+sprint*G.sprintFlight(cycle),move);
  const bodyRate=mix(21,10,unit(Math.abs(lastDrive-move)*8+4*move*(1-move)));
  const ease=k=>!hasPose||dt<=0?1:1-Math.exp(-k*dt);
  const body=ease(bodyRate);
  const rotate=(part,x,y,z,t)=>{part.rotation.x=mix(part.rotation.x,x,t);part.rotation.y=mix(part.rotation.y,y,t);part.rotation.z=mix(part.rotation.z,z,t);};
  const sin=world?Math.sin(world.angle):0,cos=world?Math.cos(world.angle):1;
  const lockEnabled=!!world&&!air&&move>.86,sx=root.scale.x,sy=root.scale.y,sz=root.scale.z;
  for(let i=0;i<2;i++){
   const d=i===0?-1:1,p=(cycle+i*.5+1)%1,planted=p<stance,part=p/stance,u=unit((p-stance)/(1-stance)),f=feet[i];
   const cedarSet=(root.userData.camperPreset==='blond'&&!air?1:0)*(1-smoothStep(unit(move/.42)));
   let x=d*(.12+.030*cedarSet)+(i===0?-.013:.022)*cedarSet, z=(i===0?.025:-.016)*cedarSet+((planted?lim-p*stride:-lim+2*lim*G.swingTravel(u))-(.021+.023*run))*move;
   if(kneel){x=mix(x,d*(i===0?.138:.127),kneel);z+=kneel*(i===0?-.157:.393);}
   if(sitPrep){x+=d*.045*sitPrep;z+=.068*sitPrep;}
   if(seat){
    const prep=unplant(i);
    x=mix(x,mix(-d*(i===0?.145:.123),d*(i===0?.17:.22),prep),seat);
    z+=seat*mix(i===0?.222:.324,i===0?.545:.432,prep);
   }
   if(crawl){x=mix(x,d*.18,crawl);z=mix(z,-.370+(i===0?.029:-.023),crawl);}
   const moveToRest=typeof campTransfer==='object'?campTransfer?.progress:campTransfer;
   const contacts=moveToRest!=null&&restStyle?campRestFoot(moveToRest,i):null;
   if(contacts&&campTransfer?.frog)contacts.lift*=1.85;
   const contactPose=contacts?.blend??rest;
   if(rest){x=mix(x,d*restStyle.x[i],contactPose);z=mix(z,chairRest?mix(.194,restStyle.z[i],chairLegPull):restStyle.z[i],contactPose);}
   if(i===0&&rearKnee){const blend=contacts?.blend??rearKnee;x=mix(x,-.082,blend);z=mix(z,pickerUpright&&root.userData.camperPreset==='braids'?-.209:-.226,blend);}
   if(i===0&&tuckLeg){x=mix(x,.171,contactPose);z=mix(z,.168,contactPose);}
   let lift=planted?0:(G.swingLift(u)*(1+2.65*run)+G.sprintRecovery(u)*sprint)*move;
   if(dance&&d===dance.side){x+=d*.147*dance.step;z+=.046*dance.step;lift+=dance.lift;}
   // The shoe points along +Z, so negative X pitch raises the toes.
   let pitch=(planted?G.stanceRoll(part):G.swingRoll(u))*(1+.65*run)*move;
   if(!planted)pitch+=G.sprintToe(u)*sprint*move;
   if(rest){pitch=mix(pitch,restStyle.pitch[i],contactPose);lift+=contacts?.lift??0;}
   if(air){lift=Math.max(lift,.10+i*.045);z+=d*.12;pitch*=.55;}
   const chairFoot=chairFeet?.[i];
   if(chairFoot&&world){
    // Convert stage-space contact back into the rotating camper rig.
    const dx=chairFoot.x, dz=mix(chairFoot.z,i===0?-.044:.140,chairFoot.tuck)-world.z;
    x=(dx*cos-dz*sin)/sx;
    z=(dx*sin+dz*cos)/sz;
    lift=chairFoot.y;pitch=i===1?.24*chairFoot.tuck:0;
   }
   const shotFoot=pickerShot?.feet?.[i],shotMix=pickerShot?.blend??0;
   if(shotFoot&&world){
    const dx=shotFoot.x-world.x,dz=shotFoot.z-world.z;
    x=mix(x,(dx*cos-dz*sin)/sx,shotMix);z=mix(z,(dx*sin+dz*cos)/sz,shotMix);
    lift=mix(lift,shotFoot.y,shotMix);pitch=mix(pitch,shotFoot.pitch,shotMix);
   }
   // The distance-driven target is already stationary in a straight line.
   // During turns the world-space anchor also holds the supporting foot in place.
   if(lockEnabled&&planted){
    if(!f.wasSupport||!f.lock)f.lock={x:world.x+cos*x*sx+sin*z*sz,z:world.z-sin*x*sx+cos*z*sz};
    const dx=f.lock.x-world.x,dz=f.lock.z-world.z, lx=(dx*cos-dz*sin)/sx,lz=(dx*sin+dz*cos)/sz;
    if(Math.abs(lz)<.445&&Math.abs(lx-x)<.16){x=lx;z=lz;f.releaseX=x-d*.12;f.releaseZ=z-((lim-p*stride)-(.021+.023*run))*move;}
    else{f.lock={x:world.x+cos*x*sx+sin*z*sz,z:world.z-sin*x*sx+cos*z*sz};f.releaseX=f.releaseZ=0;}
   }else if(lockEnabled&&!planted){
    const grace=1-smoothStep(unit(u/.46));
    x+=(f.releaseX??0)*grace;z+=(f.releaseZ??0)*grace;f.lock=null;
   }else{f.lock=null;f.releaseX=f.releaseZ=0;}
   f.wasSupport=planted;
   const pivotZ=pitch>0?mix(.171,.193,toeSquat):-.092,pivotY=mix(-.064,-.051,toeSquat);
   // Preserve the contact patch while the shoe rolls around the heel or toe.
   const ankleZ=mix(z+pivotZ*(1-Math.cos(pitch))-pivotY*Math.sin(pitch),z,lowKnees);
   const floor=air?0:grade(x*sx,z*sz)/sy;f.floor=floor;
   const normalY=-pivotY*Math.cos(pitch)+pivotZ*Math.sin(pitch)+.006*toeSquat;
   // The toe sweeps up on the way into the tucked kneel. Keep the curved
   // slide toe and heel above the floor through the full ankle rotation.
   const footY=lowKnees?Math.max(
    .009-.015*Math.cos(pitch)+.068*Math.sin(pitch)+Math.hypot(.075*Math.cos(pitch),.126*Math.sin(pitch)),
    .011-.003*Math.cos(pitch)-.029*Math.sin(pitch)+Math.hypot(.050*Math.cos(pitch),.075*Math.sin(pitch))
   ):0;
   const targetY=Math.max(mix(normalY,.093,lowKnees),footY)+lift+floor-(shopItems.pants?.realm&&['blond','pony'].includes(root.userData.camperPreset)?.022*lowKnees:0)+(chairFoot?0:BAILEY_CHAIR_HEIGHT*chairFootLift)+crossSeat*(1-unplant(i))*(i===0?.018:.025);
   f.x=x;f.z=z;f.ankleZ=ankleZ;f.y=targetY;f.lift=lift;f.pitch=pitch;f.support=planted;

  }
  const hipShift=-.036*weight*move+(.039*idleWeight+.003*breathe)*idleSway+(accent?.shift??0)+(dance?.shift??(dance?.side??0)*(dance?.step??0)*.08)+(pickerShot?.shift??0)-(pickerUpright&&root.userData.camperPreset==='braids'?.033*rest:0);
  pelvis.position.x=mix(pelvis.position.x,hipShift,body);
  rotate(pelvis,0,hipYaw,hipRoll,body);
  const twist=pelvis.rotation.y,roll=pelvis.rotation.z;
  let height=hip,maxHeight=Infinity;
  if(!air)for(let i=0;i<2;i++){
   const d=i===0?-1:1,f=feet[i],side=d*.12*Math.sin(roll);
   const dx=f.x-(pelvis.position.x+d*.12*Math.cos(twist)*Math.cos(roll));
   const dz=f.ankleZ-seatBack+d*.12*Math.sin(twist);
   // Use the real hip offsets in the reach bound, including roll and yaw.
   const cap=f.y+Math.sqrt(Math.max(.01,(2*L-.0016*(1-upright))**2-dx*dx-dz*dz))-side;
   height=upright===1?Math.min(height,cap):smoothMin(height,cap,.008*(1-upright));
   maxHeight=Math.min(maxHeight,cap);
  }
  // Smoothing must not carry a planted foot past the leg's reach.
  pelvis.position.y=Math.min(mix(pelvis.position.y,height,body),maxHeight);
  spineOffset.x=mix(spineOffset.x,pelvis.position.x*.86,body);
  const spineHeight=mix((pelvis.position.y-.780)*mix(.73,1.01,Math.max(seat,kneel)),pelvis.position.y-.885,crawl);
  const restSpine=rest?mix(spineHeight,pelvis.position.y-.795,rest):spineHeight;
  spineOffset.y=mix(spineOffset.y,restSpine+pause*.008*breathe,body);
  // Locomotion leans through rotation, not a detached front-to-back body offset.
  // Chest, head and tail each follow a little later; the waist stays connected.
  rotate(torso,(G.chestPitch(cycle)+.030*run+.09*sprint)*move+(accent?.chestPitch??0)+seat*.18+.105*crossSeat*(1-lounge)+1.20*kneel+pickerSpine-1.55*lounge+1.17*crawl+(rest?(chairRest?mix(.17,restStyle.lean,chairTuck):restStyle.lean)*rest:0)-(.044+G.chestPitch(cycle)*.68)*zoeLeanCorrection
    +(.019+G.chestPitch(cycle)*.68+.008*Math.sin(phase*2-.67))*zoeWalk,
   mix(chestWalkYaw,-1.42*G.pelvicTurn(cycle-.026)*move,zoeStroll*smoothStep(unit(move/.33)))-.017*idleTilt*idleSway,
   .052*G.weight(cycle-.047)*move-.024*idleTilt*idleSway+(accent?.chestRoll??0)+Math.sin(lounge*Math.PI)*.095,body);
  waistRotated.copy(waist).applyQuaternion(torso.quaternion);
  torso.position.copy(spineOffset).add(waist).sub(waistRotated);
  // Run lean rotates about the sewn waist, not about the ground.
  // Otherwise the shirt translates ahead of its own waistband on every sprint stride.
  pelvis.position.z=seatBack;torso.position.z=(seatBack-waistRotated.z)||0;
  head.position.set(.035*kneel-.105*chairTuck,1.679-(root.userData.camperPreset==='waves'?.027:0)-.150*kneel-.197*chairTuck,-.070*kneel-.126*chairTuck);
  rotate(head,(.031-G.chestPitch(cycle-.082)*.85)*move-.036*zoeWalk+(rest?restStyle.neck*rest:0),
   -.27*G.chestTurn(cycle-.08)*move+.018*idleTilt*idleSway,
   .027*G.weight(cycle-.095)*move+.031*idleTilt*idleSway,body);
  rotate(tail,.023*breathe*pause+(-loaded*.8+.105*G.weight(cycle-.175)-.083*run)*move,
   .039*G.weight(cycle-.20)*move,
   .018*idleTilt*pause+.138*G.weight(cycle-.20)*move,body);
  for(let i=0;i<2;i++){
   const d=i===0?-1:1,ph=cycle+i*.5,{x,ankleZ:z,y,pitch}=feet[i],thigh=thighs[i],knee=knees[i],ankle=ankles[i];
   thigh.position.set(pelvis.position.x+d*.12*Math.cos(twist)*Math.cos(roll),pelvis.position.y+d*.12*Math.sin(roll),seatBack-d*.12*Math.sin(twist));
   const drop=thigh.position.y-y,ax=x-thigh.position.x,az=z-thigh.position.z,down=Math.hypot(drop,ax);
   const r=Math.min(2*L-.0008*(1-upright),Math.max(.12,Math.hypot(down,az))),bend=2*Math.acos(r/(2*L)),th=Math.atan2(-az,down)-bend*.5;
   thigh.rotation.set(th,0,Math.atan2(ax,drop),'ZXY');knee.rotation.set(bend,0,0);
   legQ.copy(thigh.quaternion).multiply(knee.quaternion);
   if(i===0&&rearKnee)soleTarget.setFromEuler(soleEuler.set(pitch,(pickerUpright&&root.userData.camperPreset==='braids'?.94:1.38)*rearKnee,0,'YXZ'));
   // In a settled low kneel the folded feet point rearward. Turn their
   // toes toward the centerline without rotating the planted ankle or knee.
   else if(lowKnees)soleTarget.setFromEuler(soleEuler.set(pitch,d*.24*smoothStep(unit((lowKnees-.58)/.42)),0,'YXZ'));
   else if(pickerShot?.feet)soleTarget.setFromEuler(soleEuler.set(pitch,d*.15*(1-move)-(pickerShot.heading??0)*pickerShot.blend,0,'YXZ'));
   else if(zoeFit&&pickerUpright&&!shopItems.top?.realm){
    // A lightly opened stance reveals the real heel/toe shoe silhouette.
    // The ankle remains planted; no change to the running gait.
    soleTarget.setFromEuler(soleEuler.set(pitch,d*.15*upright,0,'YXZ'));
   }else soleTarget.setFromAxisAngle(xAxis,pitch);
   ankleQ.copy(legQ).invert().multiply(soleTarget);ankle.quaternion.copy(ankleQ);
   const folded=crossSeat*(1-unplant(i));
   if(folded>.002)foldPickerLeg(thigh,knee,ankle,i,feet[i],L,smoothStep(unit(folded/.75)));
   if(restStyle?.kind==='wide-hug'||tuckLeg&&i===1)foldPickerLeg(thigh,knee,ankle,i,feet[i],L,rest,true);
   if(tuckLeg&&i===0)foldPickerLeg(thigh,knee,ankle,i,feet[i],L,rest,false,true);
   // Keep the raised knee centered, with its plaid silhouette above her arms.
   if(pickerUpright&&root.userData.camperPreset==='braids'&&i===0&&rearKnee>.002&&!chairRest)
    foldPickerLeg(thigh,knee,ankle,i,feet[i],L,smoothStep(unit((rearKnee-.23)/.77)),false,false,false,true);
   if(chairRest&&i===0&&chairTuck>.002)foldPickerLeg(thigh,knee,ankle,i,feet[i],L,chairTuck,false,false,true,false,pickerShot?.kneeOpen??0);
   const swing=G.shoulder(ph),front=unit((.12-swing)/.32);
   const elbowPitch=mix(G.elbow(ph),-.85-.27*front,sprint*.88)-zoeStroll*.045;
   arms[i].position.y=mix(arms[i].position.y,fitShoulder.y+shoulderLift+(.008*breathe+.006*d*idleWeight*(1-upright))*pause+(.009*d*G.weight(cycle-.041))*move+zoeWalk*(-.022+.008*d*G.weight(cycle-.070))-(pickerShot?.shoulder??0),body);
   rotate(arms[i],mix(-.056+upright*.056+.018*breathe*(1-upright),swing*(1+.42*run+1.2*sprint-.15*zoeStroll)-.030-.070*zoeStroll,move)+.28*seat,
    -d*.063*front*move,d*((root.userData.camperPreset==='blond'?Math.PI*8/180:smallMode?.174:.153)+(root.userData.camperPreset==='blond'?0:smallMode?.019:.012)*breathe*pause+(.042*run+.024-.069*front-.021*zoeStroll)*move+.13*seat),body);
   rotate(elbows[i],mix(-.175-.020*breathe,elbowPitch,move)+seat*.108,0,0,body);
   rotate(wrists[i],G.wrist(ph)*move,0,d*.026*G.wrist(ph-.029)*move/.04,body);
  }
  if(rest){
   root.updateMatrixWorld(true);
   const grip=(x,y,z)=>torso.worldToLocal(root.localToWorld(v(x,y,z)));
   for(let i=0;i<2;i++){
    const d=i?1:-1,k=root.worldToLocal(knees[i].getWorldPosition(v(0,0,0)));
   const across=restHug?(restStyle.kind==='wide-hug'?.025:.040):-.011;
    const raisedKnee=chairRest?root.worldToLocal(knees[0].getWorldPosition(v(0,0,0))):null;
    const baileyGround=root.userData.camperPreset==='waves'&&restStyle.kind==='one-knee';
    const hand=baileyGround?grip(k.x+d*(i===0?.065:.03),k.y+(i===0?.122:.101),k.z+(i===0?.108:.092)):
     chairRest?grip(raisedKnee.x+(i===0?-.090:.081),raisedKnee.y+(i===0?-.128:-.132),raisedKnee.z+.100):tuckLeg&&i===0?grip(k.x+.075,Math.max(.28,k.y+.14),k.z+.08):grip(k.x-d*across,k.y+(restHug?.082:.094),k.z+(restHug?.125:.055));
    aimPickerArm(i,hand,v(d,restHug?-.34:.095,-.12),chairRest?chairTuck:rest);
    if(restHug)wrists[i].rotation.z=-d*.12*rest;
   }
  }
  // Same grounded resting gesture in camp and the picker. The picker
  // solves after its extra head animation instead of using the stale point.
  if(!pickerUpright)poseCedarThumb(lowKnees);
  // Face movement is isolated from the gait and follows the real game clock.
  const blink=avatarBlink(time),look=glanceAt(time),curious=(1-move)**2;
  expression=mix(expression,Math.max(pickerSmile,air?1:0,move*(.48+.25*run)),ease(14));
  camperEyes?.update(blink,look.x*curious,look.y*curious);
  for(const {lids,gaze,closed,browMesh,d} of faceParts){
   lids.scale.y=1-blink*.96;lids.position.y=-.008*blink;
   lids.visible=blink<.91;closed.visible=blink>=.91;
   gaze.position.set(look.x*curious,look.y*curious,0);
   browMesh.position.y=(camperEyes?-.009:0)+.014*expression+look.y*curious*(d<0?.60:.28);
  }
  const mouth=mouthMotion.update(time,move,air,breathe,dt);
  portraitTeeth.visible=false;
  if(zoeFit||londonFit&&['curlPony','frenchCurls'].includes(root.userData.camperCut)){
   const spring=ponySpring.step({phase,time,move,lean:head.rotation.x+torso.rotation.x,roll:head.rotation.z+torso.rotation.z,yaw:(world?.angle??0)+torso.rotation.y,air,dt});
   camperHair.poseTail(...(zoeFit?[spring[2],spring[0],spring[1]]:[spring[2]*.54,spring[0]*.55,spring[1]*.52]));
  }
  const mouthWidth=(activeSculpt&&activeSculpt!=='pony'?faceExpression(activeSculpt)[0]+.15:.98)+.050*expression-.16*mouth.reacting;
  if(Math.abs(mouthInner.scale.y-mouth.opening)+Math.abs(mouthInner.scale.x-mouthWidth)>.001){
   mouthInner.scale.y=mouth.opening;mouthInner.scale.x=mouthWidth;
   updateMouthDepth(mouthWidth,mouth.opening);
  }
  if(zoeFit)zoeLips?.update(expression);
  if(activeSculpt==='blond')cedarLips?.update(expression);
  if(activeSculpt==='waves')baileyLips?.update(expression);
  if(Math.abs(lastSmile-expression)>.0005||pickerAnnoyed){
   for(let i=0;i<smileP.count;i++){
    const j=i*3,x=smileRest[j],y=smileRest[j+1],z=smileRest[j+2],corner=Math.min(1,Math.abs(x)/.086)**2;
    if(activeSculpt){
     const [width,curve,lift,rest,tilt]=faceExpression(activeSculpt);
     const xx=x*(width+.082*expression),yy=y*curve+corner*(rest+lift*expression-.018*pickerAnnoyed)+tilt*x/.086;
     // A small curved indentation following her face, not a tooth insert.
     smileP.setXYZ(i,xx,yy,faceFront(xx,yy-.146,activeSculpt)-smile.position.z+.0025);
    }else{
     const xx=x*(1+.16*expression),yy=y+corner*.010*expression;
     smileP.setXYZ(i,xx,yy,z-corner*.007*expression);
    }
   }
   smileP.needsUpdate=true;lastSmile=expression;
  }
  fitSleeves();
  let clearance;
  const lennoxWhiteSeated=pickerUpright&&tuckLeg&&root.userData.camperPreset==='coils'&&
   shopItems.top?.id==='realm-kit-white'&&shopItems.pants?.id==='realm-trousers-white'?rest:0;
  const zoeFleeceFit=zoeFit&&!shopItems.top&&!shopItems.pants;
  if(zoeLayer){
   // A slim, stable blue edge attached to the grey hem, with the rear
   // tucked above the thigh centers. The picker has no locomotion drape.
   zoeLayer.position.y=.060*lowKnees-(pickerUpright?.043*(1-lowKnees):0);
   zoeLayer.scale.x=1-.15*lowKnees+(pickerUpright?.115*(1-lowKnees):0);
   zoeLayer.scale.z=1-.12*lowKnees+(pickerUpright?.115*(1-lowKnees):0);
   zoeLayer.position.z=pickerUpright?.016*(1-lowKnees):0;
   zoeLayer.updateMatrixWorld(true);
  }
  if(!smallMode&&((!pickerUpright&&(move>.12||lowKnees>.04))||chairRest>.035||lennoxWhiteSeated>.035||pickerUpright&&youngFit&&!shopItems.top&&!shopItems.pants||zoeFleeceFit)){
   // Built once per outfit and shared by both trouser legs.
   if(trouserGuard===undefined)trouserGuard=fitTrouserClearance(T,torso,[
    crewneck,fleece,zoeLayer,baileyTop,cedarStarterTee,teeForm,londonJersey?.top,youngLondon?.top.getObjectByName('London sage hoodie shell'),shopHood,winter?.torsoLayer,realmTunic
   ]);
   clearance=trouserGuard;
   clearance?.prepare();
   if(clearance&&lowKnees>.02){
    const guard=clearance;
    clearance={fit:(p,r)=>{if(r<.32)guard.fit(p,r,.15);}};
   }
  }
  if(clearance&&zoeFleeceFit){
   const guard=clearance,before=v(0,0,0);
   clearance={fit(p,row){
    if(row>=.34)return;
    before.copy(p);guard.fit(p,row);
    p.lerp(before,smoothStep(unit((row-.21)/.13)));
   }};
  }
  if(clearance&&lennoxWhiteSeated>.035){
   const guard=clearance,before=v(0,0,0);
   clearance={fit(p,row){
    if(row>=.34)return;
    const weight=smoothStep(unit(lennoxWhiteSeated/.52))*(1-smoothStep(unit((row-.21)/.13)));
    before.copy(p);guard.fit(p,row,.135);p.lerp(before,1-weight);
   }};
  }
  if(chairSupport){
   const guard=clearance,c=Math.cos(chairSupport.yaw),s=Math.sin(chairSupport.yaw);
   const a=Math.cos(root.rotation.y),b=Math.sin(root.rotation.y);
   const edge=.304,top=BAILEY_CHAIR_HEIGHT+.003,bottom=BAILEY_CHAIR_HEIGHT*(1-.055/.38)-.003;
   // Fit fabric around the front edge as she backs in. The seat has a
   // separate top contact, so cloth in her lap rests on the wood.
   clearance={fit(p,t){
    guard?.fit(p,t);
    const X=root.position.x+a*p.x+b*p.z-chairSupport.x;
    const Z=root.position.z-b*p.x+a*p.z-chairSupport.z;
    const x=c*X-s*Z,z=s*X+c*Z,y=p.y+root.position.y;
    // Contact at the seat should not pull the final cuff away from
    // the shoe anchored to that slat. Preserve the actual ankle ring.
    if(t>.94||Math.abs(x)>.395||z<-.26||z>edge||y<bottom-.025||y>top)return;
    const side=1-smoothStep(unit((Math.abs(x)-.347)/.048));
    if((y>top-.033||z<.11)&&chairRest>.44){
     p.y+=(top-y)*side;
    }else{
     const fall=smoothStep(unit((y-bottom+.025)/.025)),dz=(edge-z)*side*fall;
     p.x+=Math.sin(chairSupport.yaw-root.rotation.y)*dz;
     p.z+=Math.cos(chairSupport.yaw-root.rotation.y)*dz;
    }
   }};
  }
  const updateLegs=(legs,fold=false)=>{
   for(const [i,leg] of legs.entries())leg.update(feet[i].floor,fold,clearance,Math.max(lowKnees,i===0?restStyle?.kind==='one-knee'?rearKnee:0:0),lowKnees>.02||restStyle?.kind==='one-knee'&&i===0);
  };
  if(shopItems.pants)updateLegs(shopItems.pants.realm?kitLegs:shopLegs);
  else if(shortFit)for(const leg of bobLegs)leg.update();
  else if(zoeFit)updateLegs(zoeLegs,lowKnees>.25);
  else if(presetFit==='plaid')updateLegs(plaidLegs,kneel>.57||rest>.45);
  else if(londonFit)updateLegs(londonCargo,rearKnee>.35);
  else if(presetFit==='baggy')updateLegs(baggyLegs,seat>.48||rest>.45);
  else if(youngFit)updateLegs(sageLegs);
  else if(root.userData.camperPreset==='blond'&&cedarLegs)updateLegs(cedarLegs,toeSquat>.2||lowKnees>.2);
  else if(presetReady&&otherLegs)updateLegs(otherLegs);
  else if(defaultPants)updateLegs(defaultPants);
  if(root.userData.camperPreset==='waves'){
   // The long flannel hem meets a shoe, not the round filler used on
   // upright ankles. Retract that insert inside the shoe as she kneels.
   const tuck=restStyle?.kind==='one-knee'?smoothStep(unit((rearKnee-.15)/.70)):0;
   for(const {stockSock} of legClothes){
    stockSock.position.y=mix(.056,-.013,tuck);
    stockSock.scale.set(mix(.062,.015,tuck),mix(.056,.010,tuck),mix(.066,.019,tuck));
   }
  }
  drapeLennoxWhiteTee(lennoxWhiteSeated);
  settleShirtHems(Math.sin(phase)*move*(air?.40:.78),Math.max(toeSquat,londonFit?rearKnee*.83:0,chairRest*.92,root.userData.camperPreset==='waves'?rearKnee*(pickerUpright?.95:1.57):0));
  hasPose=true;lastDrive=move;
 }
 function poseWestern(action,q=0){
  if(action==='carry'){
   for(let i=0;i<2;i++){const d=i?1:-1;arms[i].rotation.set(-.57,-d*.11,d*.10);elbows[i].rotation.set(-1.16,0,0);wrists[i].rotation.set(.12,0,0);}
  }else if(action==='guide'){
   for(let i=0;i<2;i++){
    const d=i?1:-1,arm=arms[i].rotation,fore=elbows[i].rotation,hand=wrists[i].rotation;
    arm.set(mix(arm.x,-.60,q),mix(arm.y,-d*.052,q),mix(arm.z,d*.085,q));
    fore.set(mix(fore.x,-1.40,q),0,0);hand.set(mix(hand.x,.23,q),0,mix(hand.z,-d*.19,q));
   }
   head.rotation.x=mix(head.rotation.x,.28,q);
  }else if(action==='chop'){
   const swing=Math.sin(Math.PI*q);
   arms[1].rotation.set(-.75-swing*1.43,-.17,.25+swing*.22);elbows[1].rotation.x=-.35-swing*.70;
   arms[0].rotation.x=-.44-swing*.20;elbows[0].rotation.x=-.67;
  }
  fitSleeves();
 }
 const bookHands=[v(0,0,0),v(0,0,0)],bookCenter=v(0,0,0);
 function guideGrip(){
  root.updateMatrixWorld(true);
  wrists.forEach((w,i)=>{bookHands[i].set(i?-.006:.012,-.055,.009);w.localToWorld(bookHands[i]);root.worldToLocal(bookHands[i]);});
  bookCenter.copy(bookHands[0]).lerp(bookHands[1],.5);
  return {center:bookCenter,span:bookHands[0].distanceTo(bookHands[1])};
 }
 function guideHead(visible){head.visible=visible;}
 // Preview-only inverse arm targets preserve both garment joints.
 const downAxis=v(0,-1,0), upperAim=new T.Quaternion(), foreAim=new T.Quaternion();
 function aimPickerArm(i,t,pole,amount=1){
  if(amount<=0)return;
  const arm=arms[i],fore=elbows[i],start=arm.position,delta=t.clone().sub(start);
  const first=Math.abs(fore.position.y),last=Math.abs(wrists[i].position.y),distance=Math.max(.08,Math.min(first+last-.001,delta.length()));
  const dir=delta.normalize(),bend=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize();
  const across=(distance*distance+first*first-last*last)/(2*distance);
  const elbow=dir.clone().multiplyScalar(across).addScaledVector(bend,Math.sqrt(Math.max(0,first*first-across*across)));
  upperAim.setFromUnitVectors(downAxis,elbow.clone().normalize());
  foreAim.copy(upperAim).invert().multiply(new T.Quaternion().setFromUnitVectors(downAxis,dir.multiplyScalar(distance).sub(elbow).normalize()));
  arm.quaternion.slerp(upperAim,amount);fore.quaternion.slerp(foreAim,amount);
 }
 const thumbRoll=new T.Quaternion().setFromAxisAngle(v(0,0,1),-2.48);
 const cupRoll=new T.Quaternion().setFromEuler(new T.Euler(.06,.05,2.24));
 function aimPickerPalm(i,contact,bend,weight=1){
  if(weight<=0)return;
  const rootArm=arms[i],lower=elbows[i],wrist=wrists[i],palm=v(.004,-.050,.009);
  const baseArm=rootArm.quaternion.clone(),baseLower=lower.quaternion.clone(),target=contact.clone();
  for(let j=0;j<4;j++){
   aimPickerArm(i,target,bend);
   torso.updateWorldMatrix(true,true);
   target.add(contact.clone().sub(torso.worldToLocal(wrist.localToWorld(palm.clone()))));
  }
  rootArm.quaternion.slerp(baseArm,1-weight);lower.quaternion.slerp(baseLower,1-weight);
 }
 function poseCedarThumb(lowKnees,release=0){
  const rest=root.userData.camperPreset==='blond'?smoothStep(unit((lowKnees-.12)/.68)):0;
  const thumb=thumbs[1];
  thumb.position.set(mix(-.037,-.034,rest),mix(-.037,-.057,rest),mix(.032,-.036,rest));
  thumb.scale.set(mix(.023,.023,rest),mix(.043,.035,rest),mix(.020,.030,rest));
  thumb.rotation.z=mix(-.28,.05,rest);
  root.userData.cedarThumbRest=rest;
  if(!rest)return;
  const lipX=.028,lipY=-.147;
  const lip=torso.worldToLocal(head.localToWorld(v(lipX,lipY,faceFront(lipX,lipY,'blond')+.006)));
  const right=lip.clone().sub(v(-.035,-.078,-.058).applyQuaternion(thumbRoll));
  aimPickerArm(1,right,v(1,-.64,.37),rest);
  const palms=[right.clone().add(v(.004,-.050,.003).applyQuaternion(thumbRoll)),right];
  const cup=palms[0].clone().add(v(-.027,-.064,.014)).sub(v(.004,-.049,.003).applyQuaternion(cupRoll));
  aimPickerArm(0,cup,v(-.98,-.72,.34),rest*(1-release));
  if(release)aimPickerArm(0,v(-.315,.78,.109),v(-.95,-.60,.20),release*rest);
  for(const [i,orientation] of [[0,cupRoll],[1,thumbRoll]]){
   const local=arms[i].quaternion.clone().multiply(elbows[i].quaternion).invert().multiply(orientation);
   wrists[i].quaternion.slerp(local,rest*(i===0?1-release:1));
  }
 }
 let magazine,rainProps;
 function pickerMagazine(){
  const book=new T.Group();book.name='Bailey Trail Mix magazine';root.add(book);
  const paper=clay(0xf6e8cd,.94,0),cover=clay(0x3b635b,.88,0),text=clay(0x4d5445,.88,0),orange=clay(0xe18e54,.82,0),sage=clay(0x6f8f73,.91,0);
  const surfaces=[];
  for(const d of [-1,1]){
   const spread=new T.Group();book.add(spread);surfaces.push(spread);
   const tile=(m,w,h,dx,y,z,depth=.002)=>round(spread,m,w,h,depth,d*dx,y,z,.0015);
   tile(cover,.212,.282,.108,0,0,.008);
   tile(paper,.202,.268,.108,0,.006,.006);
   tile(d>0?sage:orange,.164,.072,.108,.061,.011);
   tile(d>0?orange:sage,.071,.032,.105,.062,.013);
   for(let k=0;k<6;k++)tile(text,.124-(k%3)*.010,.004,.108,-.002-k*.017,.011);
   tile(cover,.010,.237,.006,0,.011);
  }
  book.userData.spreads=surfaces;return book;
 }
 function magazineHeldPose(read){
  const roof=read.roof??0;
  const hand=root.worldToLocal(wrists[1].localToWorld(v(-.006,-.056,.013)));
  const rotation=new T.Euler(mix(-1.59-.24*read.kneel,-1.41,roof)+read.flick,0,mix(-.10*(1-read.kneel),-.54,roof),'ZYX');
  // The right palm anchors the magazine while the free hand turns its cover.
  const position=hand.sub(v(.158+.030*roof,-.068+.200*roof,-.013).applyEuler(rotation));
  const handTurn=read.openingGrip!=null;
  return {position,rotation,left:handTurn?mix(3.085,.095,read.open):-.095-.93*(1-read.open),right:handTurn?.065:.095+.93*(1-read.open)};
 }
 function showPickerMagazine(read){
  if(!read?.show){if(magazine)magazine.visible=false;return;}
  magazine??=pickerMagazine();magazine.visible=true;
  if(magazine.userData.turnPage)magazine.userData.turnPage.visible=false;
  root.updateMatrixWorld(true);
  const held=magazineHeldPose(read);
  magazine.rotation.copy(held.rotation);magazine.position.copy(held.position);
  if(read.portraitCollect&&read.portraitCollect.lift<1){
   const {ground,lift}=read.portraitCollect;
   const rest=root.worldToLocal(v(ground.x,ground.y+.023,ground.z));
   magazine.position.lerp(rest,1-lift);
   const restFacing=root.getWorldQuaternion(new T.Quaternion()).invert()
    .multiply(new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0)));
   magazine.quaternion.slerp(restFacing,1-lift);
  }
  if(read.drop){
   // The floor prop remains in her original frame when the actor travels.
   const q=read.drop;
   magazine.position.lerp(v(-root.position.x,.042,-root.position.z+.25),q);
   // Arc the dropped magazine away from her shin while she springs up.
   magazine.position.z+=.32*Math.sin(Math.PI*q);
   magazine.rotation.x=mix(magazine.rotation.x,-Math.PI/2,q);
  }
  if(read.lift!=null){
   const floor=root.worldToLocal(v(0,.056,.25));
   magazine.position.lerp(floor,1-read.lift);
   magazine.rotation.x=mix(-Math.PI/2,magazine.rotation.x,read.lift);
  }
  const [l,r]=magazine.userData.spreads;l.rotation.y=held.left;r.rotation.y=held.right;
 }
 // Presentation pose lives on a separate instance from the walking player.
 const parked=new Map();
 function accentJoint(object,x=0,y=0,z=0){
  if(x||y||z){if(!parked.has(object))parked.set(object,object.rotation.clone());object.rotation.x+=x;object.rotation.y+=y;object.rotation.z+=z;}
 }
 let pickerWatch=null,pickerPhone=null,crayonProps=null,looseSketch=null,chairHair=0;
 function posePicker(time,dt,selectionMs=-1,reduce=false,side=1,rainAge=-1,stagePose=null){
  for(const [o,r] of parked)o.rotation.copy(r);
  parked.clear();
  drawstringBag.position.x=0;
  const id=root.userData.camperPreset;let dry=selectionMs<0&&!reduce?(stagePose?pickerOpening(id,time):camperIdle(id,time)):{};
  if(id==='waves'&&stagePose?.portraitBlocking&&selectionMs<0&&!reduce)dry=portraitBailey(time,dry);
  const rainy=rainAge>=0&&selectionMs<0&&!reduce,m=rainy?rainCamper(id,rainAge,dry):dry;
  const quietChair=id==='waves'&&!!stagePose?.baileyChairIdle;
  if(quietChair&&m.chair){
   m.chairPage=null;
   m.headX=-.065*(m.chair.seated??0);
   m.headY=.014*Math.sin(time*.72)*(m.chair.seated??0);
   m.headZ=.014*(m.chair.tuck??0);
   m.gazeY=.003*(m.chair.seated??0);
  }
  const drawing=id==='blond'&&rainy&&stagePose?cedarDrawing(rainAge):null;
  const paperHit=id==='youngLondon'&&rainy&&stagePose&&rainAge>=50&&rainAge<53.2?londonPaperReaction(rainAge):null;
  if(paperHit){
   m.headX=(m.headX??0)+.16*paperHit.contact+.28*paperHit.read-.28*paperHit.look;
   m.headY=(m.headY??0)-.29*paperHit.look+.14*paperHit.read;m.headZ=(m.headZ??0)+.08*paperHit.contact;
   m.smile=.21+.31*paperHit.look;m.squint=.28*paperHit.contact;
  }
  if(drawing){
   m.headX=(m.headX??0)+.37*drawing.work-.28*drawing.notice;
   m.headY=(m.headY??0)+.10*drawing.work+.18*drawing.notice;
   m.smile=(m.smile??.16)+.12*drawing.notice;
  }
  const watchMode=id==='coils'&&Boolean(stagePose);
  if(watchMode&&!pickerWatch){
   pickerWatch=makePickerWatch(T);wrists[0].add(pickerWatch);
   // Cached preview heroes can also render a selection. Keep this prop
   // out of the world avatar and out of its shared outfit geometry.
  }
  if(pickerWatch)pickerWatch.visible=watchMode;
  const leaning=watchMode&&selectionMs<0&&!reduce?(stagePose.walk?.dividerLean??0)*(1-.97*(stagePose.attention?.stand??0)):0;
  const watch=watchMode&&selectionMs<0&&!reduce?(!rainy?lennoxWatchCue(time):
   rainAge>=40.6?lennoxWatchCue(7.4+rainAge-40.6):null):null;
  if(watchMode){m.seat=0;m.sitPrep=0;m.lounge=0;m.loungePrep=0;m.campRest=0;}
  if(leaning){m.lean=(m.lean??0)-.115*leaning;m.headZ=(m.headZ??0)+.042*leaning;m.weightOver=.046*leaning;}
  if(watch){
   m.headX=(m.headX??0)+.36*watch.look-.097*watch.up;
   m.headY=(m.headY??0)-.227*watch.look+.062*watch.up;
   m.headZ=(m.headZ??0)+.07*watch.look;
   m.gazeY=-.022*watch.look;
   m.lean=(m.lean??0)+.042*watch.shift;
   m.smile=.22-.13*watch.look;
  }
  const phone=id==='braids'&&stagePose&&selectionMs<0&&!reduce?sukiPhoneCue(time,rainAge):null;
  if(pickerPhone)pickerPhone.visible=false;
  if(phone){
   m.headX=mix(m.headX??0,.50,phone.look);
   m.headY=mix(m.headY??0,.18,phone.look);
   m.headZ=mix(m.headZ??0,-.073,phone.look);
   m.gazeY=-.025*phone.look;
   m.annoyed=(m.annoyed??0)*(1-.6*phone.look);
  }
  if(!rainy&&selectionMs<0&&!reduce&&stagePose){
   if(id==='blond')Object.assign(m,cedarDryFrog(time)??{});
   if(id==='pony'){
    const b=butterflyAt(time);
    if(b){m.headY=b.headY+(m.headY??0)*(1-b.notice);m.headX=b.headX+(m.headX??0)*(1-b.notice);m.smile=(m.smile??0)+.23*b.notice;}
   }
  }
  if(id==='pony'&&selectionMs<0){m.heroPose=0;m.leftHip=0;}
  // Notice an invisible insect first, withdraw from its path, then clear
  // it away. Her feet never take part in this reaction.
  const insect=id==='pony'&&stagePose&&!rainy&&!reduce&&selectionMs<0;
  const tspan=(a,b)=>smoothStep(unit((time-a)/(b-a)));
  const notice=insect?tspan(20.09,20.42)*(1-tspan(20.98,21.34)):0;
  const retreat=insect?tspan(20.27,20.72)*(1-tspan(21.03,21.39)):0;
  const crossLook=insect?tspan(21.03,21.41)*(1-tspan(21.86,22.43)):0;
  const crossLean=insect?tspan(21.23,21.62)*(1-tspan(21.94,22.44)):0;
  const swat=insect?.69*tspan(20.48,20.83)*(1-tspan(21.10,21.54)):0;
  if(notice||crossLook||crossLean){
   m.headY=(m.headY??0)+.40*notice-.18*swat-.53*crossLook;
   m.headZ=(m.headZ??0)+.13*retreat-.12*crossLean;
   m.headX=(m.headX??0)-.118*notice+.094*swat-.049*crossLook;
   m.lean=(m.lean??0)+.063*retreat-.056*crossLean;
   m.weightOver=-.052*retreat+.052*crossLean;
   m.squint=.44*swat+.12*crossLook;
   m.gazeX=.010*notice-.011*crossLook;
   m.gazeY=.004*notice+.002*crossLook;
   m.brow=.056*notice+.055*crossLook;
   m.smile=(m.smile??.15)*(1-.70*Math.max(retreat,crossLean));
  }
  const attention=selectionMs<0&&!reduce?stagePose?.attention:null;
  const engaged=attention?.attention??0;
  const waitRest=id==='coils'?(m.campRest??0):0;
  const stand=waitRest*(attention?.stand??0);
  if(stand)m.campRest=waitRest*(1-stand);
  if(selectionMs<0)selectionSeat=selectionKneel=selectionRest=selectionChair=selectionTuck=0;
  else if(selectionMs===0){selectionSeat=pickerSeat;selectionKneel=pickerKneel;selectionRest=root.userData.pickerFinalRest??0;selectionChair=root.userData.pickerChairRest??0;selectionTuck=root.userData.pickerChairTuck??0;}
  const chairRest=reduce?0:selectionMs<0?(m.chair?.seated??0):selectionChair*(1-smoothStep(unit(selectionMs/465)));
  const chairTuck=reduce?0:selectionMs<0?(m.chair?.tuck??0):selectionTuck*(1-smoothStep(unit(selectionMs/455)));
  root.userData.pickerChairRest=chairRest;root.userData.pickerChairTuck=chairTuck;
  const stagedRest=reduce?0:selectionMs<0?(m.campRest??0):selectionRest*(1-smoothStep(unit(selectionMs/465)));
  pickerSeat=reduce?0:selectionMs<0?(m.seat??0):selectionSeat*(1-smoothStep(unit(selectionMs/465)));
  pickerKneel=reduce?0:selectionMs<0?(m.reading?.kneel??0):selectionKneel*(1-smoothStep(unit(selectionMs/465)));
  root.userData.pickerSeat=pickerSeat;root.userData.pickerKneel=pickerKneel;root.userData.pickerSplashAge=m.splashAge??Infinity;root.userData.pickerFrog=m.frog??null;root.userData.pickerLounge=m.lounge??0;root.userData.pickerFinalRest=stagedRest;
  const g=pickerGesture(time,selectionMs,reduce);
  const confirmation=selectionMs>=0;
  const ready=confirmation?(reduce?1:smoothStep(unit((selectionMs-115)/330))):0;
  root.userData.pickerArmsCrossed=ready;
  pickerSmile=confirmation?.36+.49*ready:mix(m.smile??0,id==='youngLondon'?.35:.24,engaged);
  if(pickerAnnoyed||m.annoyed)lastSmile=-1;
  pickerAnnoyed=(m.annoyed??0)*(1-.55*engaged);
  const shot=!confirmation&&!reduce&&!rainy&&id==='pony'?stagePose?.zoeShot:null;
  if(shot){
   m.headX=(m.headX??0)+shot.headX;
   m.headY=(m.headY??0)+shot.headY;
   m.headZ=(m.headZ??0)+shot.roll;
   m.gazeX=.027*shot.headY;
   m.gazeY=-.034*shot.headX;
   pickerSmile=mix(pickerSmile,shot.smile,shot.look);lastSmile=-1;
  }
  const walk=!confirmation&&!reduce?stagePose?.walk:null;
  const turn=confirmation?side*.11*ready:
   (walk?.yaw??mix(g.turn,.018,m.lookAtViewer??0))*(1-.63*pickerSeat)+(m.turn??0)+1.12*(m.lounge??0);
  const pace=walk?.drive??0,run=walk?.run??0;
  const phase=(walk?.distance??0)/G.strideProfile(run).ground*(Math.PI*2);
  // Let Zoe settle onto her hips instead of holding a parade-rest chest.
  // This layers onto the picker only and yields to walking and selection.
  const floorReach=id==='waves'&&!stagePose?.excludeMagazine?(m.chairPage?.reach??0)*(1-.14*Math.sin(Math.PI*(m.chairPage?.turn??0))):0;
  const zoeRelax=id==='pony'&&!confirmation?(1-smoothStep(unit(pace/.45)))*(1-.52*stagedRest):0;
  const x=(walk?.x??0)+(m.reading?.reach??0)*.68+(m.shift??0);
  const z=walk?.z??0;
  root.rotation.set(0,turn,0,'YXZ');
  root.position.set(x,(walk?.y??0)+(m.jump??0),z);
  const path=walk?{x:walk.lockX??x,z,angle:turn}:null;
  pose(phase,pace,run,reduce?.8:time,false,()=>0,confirmation?0:dt,path,true,pickerSeat,m.dance,
    Math.max(pickerKneel,.73*(m.crouch??0),id==='blond'?.46*(walk?.poleLegGrip??0):0),-(id==='waves'?.77+.03*(m.reading?.roof??0):.39*(m.reading?.roof??0))*pickerKneel+.21*(m.chair?.brace??0)+.066*zoeRelax+.14*(m.umbrella?.setDown??0)+(m.standLean??0)-.075*(m.startle??0)+(waitRest?.17*Math.sin(Math.PI*stand):0),m.lounge??0,m.crawl??0,stagedRest,m.loungePrep??0,m.sitPrep??0,chairRest,chairTuck,
    id==='waves'&&walk?baileyChairFeet(rainAge):null,id==='waves'&&walk?baileyChairStage(rainAge,walk):null,floorReach?{kneeOpen:floorReach}:walk?.stagedFeet?{feet:walk.stagedFeet,blend:1,shift:m.weightOver??0}:m.weightOver?{shift:m.weightOver}:null,waitRest&&stand?waitRest*(1-(attention?.stand??0)):m.settleTransfer??(m.frogTransfer!=null?{progress:m.frogTransfer,frog:true}:null),quietChair);
  if(pickerAnnoyed)lastSmile=-1;
  pickerAnnoyed=0;pickerSmile=0;
  if(m.squint||m.gazeX||m.gazeY){
   camperEyes?.update(Math.max(avatarBlink(time),m.squint??0),m.gazeX,m.gazeY);
   for(const {browMesh,d} of faceParts)accentJoint(browMesh,0,0,d*(m.brow??0));
  }
  if(zoeRelax&&stagedRest<1){
   const ease=zoeRelax*(1-stagedRest);
   for(let i=0;i<2;i++){const arm=arms[i];accentJoint(arm,-.246*ease,0,(i===0?-1:1)*.059*ease);}
   for(const elbow of elbows)accentJoint(elbow,-.030*ease);
  }
  const shoulderGroup=arms[1];
  accentJoint(shoulderGroup,m.armX,0,m.armZ);
  accentJoint(elbows[1],m.elbowX,0,m.elbowZ);
  accentJoint(wrists[1],m.wristX,0,m.wristZ);
  if(swat){
   const pass=smoothStep(unit((time-20.81)/.28));
   aimPickerArm(1,v(.225+.245*pass,1.485+.088*Math.sin(Math.PI*pass)-.095*pass,.335+.040*pass),v(.87,-.47,.20),swat);
   accentJoint(wrists[1],.12*swat,0,.28*swat*(1-2*pass));
  }
  if(m.waveBoth){
   for(let i=0;i<2;i++){
    const d=i?1:-1,a=Math.sin(m.wavePhase+i*.48);
    aimPickerArm(i,v(d*(.51+.068*a),1.74+.032*a,.234),v(d,-.42,.32),m.waveBoth);
    wrists[i].rotation.z=d*.23*a*m.waveBoth;
   }
  }
  if(m.heroPose){
   for(let i=0;i<2;i++){
    const d=i===0?-1:1;
    aimPickerArm(i,id==='pony'?v(d*.296,.952,.212):v(d*.320,.944,.048),
     id==='pony'?v(d*.81,-.37,.53):v(d,0,-.34),m.heroPose);
   }
  }
  if(m.reading&&(m.reading.reach||m.reading.show&&!m.reading.drop)){
   const a=m.reading,t=a.portraitCollect?.reach??Math.max(a.reach,a.show?1:0);
   root.updateMatrixWorld(true);
   const local=(x,y,z)=>torso.worldToLocal(root.localToWorld(v(x,y,z)));
   const grip=a.openingGrip??0;
   const grab=v(.255-.091*grip+.39*a.reach,1.00+.11*grip+.095*a.reach,.282+.015*grip-.14*a.reach);
   grab.lerp(local(.145,.580,.340),a.kneel);
   if(a.portraitCollect){
    const {ground,lift}=a.portraitCollect;
    const contact=torso.worldToLocal(v(ground.x+.158,ground.y+.010,ground.z+.068));
    grab.lerp(contact,1-lift);
    const arm=arms[1].quaternion.clone(),fore=elbows[1].quaternion.clone();
    const palm=v(-.006,-.056,.013),pole=v(.70,-.21,-.20);
    aimPickerArm(1,grab,pole);
    for(let i=0;i<3&&lift<1;i++){
     root.updateMatrixWorld(true);
     const actual=torso.worldToLocal(wrists[1].localToWorld(palm.clone()));
     grab.addScaledVector(contact.clone().sub(actual),1-lift);
     aimPickerArm(1,grab,pole);
    }
    arms[1].quaternion.slerp(arm,1-t);elbows[1].quaternion.slerp(fore,1-t);
   }else aimPickerArm(1,grab,v(.70,-.21,-.20),t);
   if(a.kneel)aimPickerArm(0,local(-.067,.544-.08*(a.roof??0),.414-.09*(a.roof??0)),v(-.72,-.26,-.20),a.kneel*.93);
   if(grip){
    root.updateMatrixWorld(true);
    const held=magazineHeldPose(a);
    const corner=v(-.165,.017,.012).applyAxisAngle(v(0,1,0),held.left).applyEuler(held.rotation).add(held.position);
    const contact=local(corner.x,corner.y,corner.z),bend=v(-.82,-.38,.22);
    // Solve the visible palm, not just the wrist pivot. The IK reach stays
    // bounded by the existing bones, and the cover and hand share a hinge.
    const palm=v(.006,-.054,.014);
    const arm0=arms[0].quaternion.clone(),elbow0=elbows[0].quaternion.clone();
    const target=contact.clone();
    aimPickerArm(0,target,bend);
    for(let i=0;i<3;i++){
     root.updateMatrixWorld(true);
     const landed=torso.worldToLocal(wrists[0].localToWorld(palm.clone()));
     target.add(contact.clone().sub(landed));
     aimPickerArm(0,target,bend);
    }
    arms[0].quaternion.slerp(arm0,1-grip);
    elbows[0].quaternion.slerp(elbow0,1-grip);
   }
  }
  if(m.rainBlend){
   const b=m.rainBlend;
   if(m.rainArms==='umbrella'){
    // Grip at the front of her upper chest with the elbow lowered. The
    // offset leaves her eye line open, even from the front of the picker.
    const carry=m.umbrella?.carry??0,down=m.umbrella?.setDown??0,pull=m.umbrella?.pull??0;
    aimPickerArm(1,v(.305+.024*carry-.205*pull,1.309-.389*carry-.048*down-.190*pull,.366-.154*carry+.044*down-.195*pull),v(.78,-.99,.20),b);
   }else if(m.rainArms==='mouth'){
    aimPickerArm(0,v(-.065,1.485,.260),v(-.8,.14,.06),b);
    aimPickerArm(1,v(.070,1.469,.268),v(.8,.14,.06),b);
   }else if(m.rainArms==='hood'){
    const reach=smoothStep(unit(b)),taper=1-.42*(m.hood??0);
    aimPickerArm(0,v(-.284,1.46+.13*taper,.093),v(-.8,.2,.26),reach);
    aimPickerArm(1,v(.284,1.46+.13*taper,.093),v(.8,.2,.26),reach);
   }else if(m.rainArms==='magazine'){
    head.position.y-=.046*b;
    aimPickerArm(0,v(-.226,1.686,.123),v(-.75,.17,-.14),b);
    aimPickerArm(1,v(.218,1.696,.134),v(.75,.17,-.14),b);
   }
  }
  const groundTarget=(x,y,z)=>torso.worldToLocal(root.localToWorld(v(x,y,z)));
  if(id==='coils'&&pickerSeat>.05&&!confirmation){
   root.updateMatrixWorld(true);
   const rest=smoothStep(unit(pickerSeat/.87)),prep=m.loungePrep??0,hands=m.loungeHands??0;
   for(let i=0;i<2;i++){
    const d=i?1:-1,knee=root.worldToLocal(knees[i].getWorldPosition(v(0,0,0)));
    const brace=groundTarget(d*(i===0?.39:.33),.088,i===0?-.30:-.20);
    const target=groundTarget(knee.x+d*.016,knee.y+.089,knee.z+.013);
    target.lerp(brace,smoothStep(unit((prep-(i===0?0:.23))/(i===0?.58:.68))));
    // Anatomical hand pillow: wrists at the sides of the nape; elbows flared
    // above the floor instead of tucked into the jacket or behind the hip.
    const grip=v(d*.223,1.621,.025);
    const handWeight=smoothStep(unit((hands-(i===0?.07:0))/(i===0?.93:.85)));
    target.lerp(grip,handWeight);
    aimPickerArm(i,target,v(d,.01,.02+.62*handWeight),rest);
    wrists[i].rotation.z=d*.24*handWeight;
   }
  }
  if(m.crawl){
   root.updateMatrixWorld(true);
   const reach=m.reach??0,trail=m.frog,side=(trail?.x??0)<-.02?-1:1;
   for(let i=0;i<2;i++){
    const d=i?1:-1,grabbing=side===d?reach:0;
    const support=groundTarget(d*.205,.075,.40);
    const grab=groundTarget(trail?.x??.14,.101+(trail?.hop??0)*.75,(trail?.z??.56)-.027);
    support.lerp(grab,grabbing);
    aimPickerArm(i,support,v(d,.31,-.15),m.crawl);
   }
  }
  if(m.leftHip)aimPickerArm(0,id==='pony'?v(-.296,.952,.212):v(-.313,.955,.051),id==='pony'?v(-.81,-.37,.53):v(-1,.10,-.24),m.leftHip);
  if(m.feel){
   const i=m.feelSide??1,d=i?1:-1;
   aimPickerArm(i,v(d*.31,i?1.21:1.095,i?.32:.255),v(d*.82,-.27,-.06),m.feel);
  }
  if(id==='waves'&&m.chair?.drag&&walk){
   const prop=baileyChairStage(rainAge,walk);
   const hx=prop.x-.25*Math.cos(prop.yaw)-.313*Math.sin(prop.yaw);
   const hz=prop.z+.25*Math.sin(prop.yaw)-.313*Math.cos(prop.yaw);
   root.updateMatrixWorld(true);
   aimPickerArm(1,torso.worldToLocal(v(hx,.82*BAILEY_CHAIR_HEIGHT/.38,hz)),v(.84,-.18,-.03),prop.drag);
  }
  if(m.reading?.roof){
   root.updateMatrixWorld(true);
   const a=m.reading,top=root.worldToLocal(head.localToWorld(v(0,.344,0)));
   const roofPoint=(x,y,z)=>torso.worldToLocal(root.localToWorld(v(top.x+x,top.y+y,top.z+z)));
   aimPickerArm(1,roofPoint(.274,.135,.325),v(.98,-.19,.27),a.roof);
   wrists[1].rotation.z=-.17*a.roof;
  }
  if(m.hug){
   aimPickerArm(0,v(.09,1.16,.28),v(-.9,-.27,.11),m.hug);
   aimPickerArm(1,v(-.08,1.095,.31),v(.9,-.32,.15),m.hug);
  }
  if(m.pushHair){
   aimPickerArm(0,v(-.195,1.56,.316),v(-.87,-.13,.20),m.pushHair*.72);
   accentJoint(wrists[0],.11*m.pushHair,0,-.20*m.pushHair);
   fitSleeves();
  }
  if(m.wipe){
   const pass=m.wipeProgress??0;
   root.updateMatrixWorld(true);
   const sweep=torso.worldToLocal(head.localToWorld(v(-.15+.34*pass,.045+.105*Math.sin(Math.PI*pass),.315)));
   const free=phone?.shown?0:1;
   aimPickerArm(free,sweep,v(free?.94:-.94,.13,-.17),m.wipe);
   wrists[free].rotation.z=(free?1:-1)*.33*m.wipe;
  }
  if(m.shrug){
   for(let i=0;i<2;i++){const d=i?1:-1;aimPickerArm(i,v(d*.53,1.51,.215),v(d,-.5,-.33),m.shrug);}
  }
  if(m.crouch){
   for(let i=0;i<2;i++){const d=i?1:-1;aimPickerArm(i,v(d*.40,.98,.32),v(d,.34,-.09),m.crouch);}
  }
  if(id==='blond'&&m.frog&&m.reach){
   root.updateMatrixWorld(true);
   const i=m.reachSide,d=i?1:-1;
   const reach=groundTarget(m.frog.x+d*.044,.22,m.frog.z-.17);
   aimPickerArm(i,reach,v(d,.05,-.42),m.reach);
   wrists[i].rotation.set(-.27*m.reach,0,d*.16*m.reach);
  }
  if(id==='blond'&&walk?.poleGrip&&walk.poleTarget){
   root.updateMatrixWorld(true);
   const {x,z}=walk.poleTarget;
   for(let i=0;i<2;i++){
    const d=i?1:-1;
    const contact=torso.worldToLocal(v(x+d*.033,root.position.y+(i?1.21:1.35),z+.011));
    const target=contact.clone(),bend=v(d,.23,-.36),palm=v(.004,-.049,.012);
    const arm=arms[i].quaternion.clone(),fore=elbows[i].quaternion.clone(),grip=walk.poleGrip;
    for(let j=0;j<3;j++){
     aimPickerArm(i,target,bend);
     torso.updateWorldMatrix(true,true);
     target.add(contact.clone().sub(torso.worldToLocal(wrists[i].localToWorld(palm.clone()))));
    }
    arms[i].quaternion.slerp(arm,1-grip);elbows[i].quaternion.slerp(fore,1-grip);
    accentJoint(wrists[i],.15*grip,0,-d*.22*grip);
    fitSleeves();
   }
  }
  if(m.holdHand&&walk?.hand){
   root.updateMatrixWorld(true);
   const h=walk.hand,i=m.holdHand>0?1:0,d=i?1:-1;
   const contact=torso.worldToLocal(v(h.x,h.y,h.z)),target=contact.clone();
   const bend=v(d*.8,-.34,.16),palm=v(.004,-.049,.005);
   const base=arms[i].quaternion.clone(),fore=elbows[i].quaternion.clone();
   for(let j=0;j<3;j++){
    aimPickerArm(i,target,bend);
    torso.updateWorldMatrix(true,true);
    target.add(contact.clone().sub(torso.worldToLocal(wrists[i].localToWorld(palm.clone()))));
   }
   arms[i].quaternion.slerp(base,1-Math.abs(m.holdHand));
   elbows[i].quaternion.slerp(fore,1-Math.abs(m.holdHand));
  }
  if(confirmation){
   // Pull the elbows down and across first, then settle both wrists
   // toward the opposite upper arm. Two depth lanes keep the forearms
   // from intersecting along the shared part of the chest.
   const t=selectionMs*.001;
   const front=reduce?1:smoothStep(unit((t-.155)/.290));
   aimPickerArm(0,v(.111,1.221,.239),v(-1.45,-.38,1.13),ready);
   aimPickerArm(1,v(-.081,1.041,.299),v(1.50,-1.12,1.05),front);
   wrists[0].rotation.set(.08*ready,-.18*ready,-.11*ready);
   wrists[1].rotation.set(-.17*front,.15*front,.10*front);
  }
  if(m.other){
   accentJoint(arms[0],m.other.armX,0,m.other.armZ);
   accentJoint(elbows[0],m.other.elbowX);
   accentJoint(wrists[0],0,0,m.other.wristZ);
  }
  const postBrush=id==='coils'?(attention?.wristCheck??0):0;
  const checkLift=watch?.lift??postBrush;
  if(checkLift){
   // The shoulder and elbow solve a reachable target; twist only the
   // wrist so the dial faces up toward Lennox without detaching the sleeve.
   const arm=arms[0],fore=elbows[0],wrist=wrists[0];
   aimPickerArm(0,v(-.094,1.248,.294),v(-.60,-.94,.19),checkLift);
   const parent=arm.quaternion.clone().multiply(fore.quaternion);
   const y=v(0,1,0).applyQuaternion(parent);
   const up=v(0,.83,.60),z=up.addScaledVector(y,-up.dot(y)).normalize();
   const x=y.clone().cross(z).normalize();
   const local=parent.clone().invert().multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z)));
   wrist.quaternion.slerp(local,checkLift);
  }
  if(phone?.reach){
   // Lead with the hand toward the pocket, then bring the phone into
   // her eye line. A second thumb travels briefly across the glass.
   const wrist=wrists[1],pocket=v(.302,.852,.065),held=v(.166,1.112+.092*stagedRest,.366+.048*stagedRest);
   aimPickerArm(1,pocket.lerp(held,phone.lift),v(.68,-.75,.17),phone.reach);
   const parent=arms[1].quaternion.clone().multiply(elbows[1].quaternion);
   const screenPose=new T.Quaternion().setFromEuler(new T.Euler(-.62,-2.86,-.10,'YXZ'));
   const local=parent.clone().invert().multiply(screenPose);
   wrist.quaternion.slerp(local,.82*phone.lift);
   if(phone.shown){
    if(!pickerPhone){pickerPhone=makePickerPhone(T);pickerPhone.scale.setScalar(1.14);torso.add(pickerPhone);}
    torso.updateWorldMatrix(true,true);
    pickerPhone.visible=true;
    pickerPhone.quaternion.copy(screenPose);
    const palm=torso.worldToLocal(wrist.localToWorld(v(.006,-.050,.004)));
    // The lower corner is nestled against her palm. Her thumb closes
    // across the screen side, rather than the slab floating in front.
    pickerPhone.position.copy(palm).sub(v(.020,-.081,-.006).multiplyScalar(pickerPhone.scale.x).applyQuaternion(screenPose));

   }
  }
  if(swat||checkLift||phone?.reach||rainy||confirmation||m.armX||m.armZ||m.elbowX||m.elbowZ||m.heroPose||m.reading||m.lounge||m.loungePrep||m.seat||m.waveBoth||m.campRest||m.chair||zoeRelax)fitSleeves();
  if(m.bag&&!drawstringBag.children.some(o=>o.userData.fittedPackCord)){
   accentJoint(drawstringBag,0,0,m.bag);
   drawstringBag.position.x=Math.sin(m.bag)*1.33; // pivot around the top of the pouch
  }
  if(floorReach){
   // Bend around the seated hips, not around the scene origin.
   const base=waist.clone().applyQuaternion(torso.quaternion);
   accentJoint(torso,1.51*floorReach,-.02*floorReach,-.79*floorReach);
   torso.position.add(base.sub(waist.clone().applyQuaternion(torso.quaternion)));
   torso.position.x+=.046*floorReach;torso.position.z+=.271*floorReach;torso.position.y-=.068*floorReach;
  }
  if(m.rise)torso.position.y+=m.rise;
  youngLondon?.show(youngFit,true);
  const tremor=(m.shiver??0)*Math.sin(time*52);
  const presentationSway=(m.lean??0)+tremor*.035;
  if(tremor)torso.position.y+=.013*tremor;
  accentJoint(torso,0,0,presentationSway);
  accentJoint(head,(m.headX??0)-(id==='waves'?.21*pickerKneel:0)-.048*ready+(confirmation?0:-.056*g.glance)-.038*zoeRelax,
   (m.headY??0)+(confirmation?-.11*side*ready:-side*.94*g.glance),
   (m.headZ??0)-presentationSway*.6+.022*tremor-(confirmation?0:side*.044*g.glance));
  if(leaning){
   const mark=stagePose.walk.dividerHand;
   const forearmMark=torso.worldToLocal(root.localToWorld(v(mark,1.522,.041)));
   aimPickerPalm(1,forearmMark,v(.88,-.70,-.36),leaning);
   wrists[1].rotation.z-=.18*leaning;
   fitSleeves();
  }
  if(paperHit?.show||looseSketch){
   if(paperHit?.show)looseSketch??=makeLooseSketch(T,root,clay);
   looseSketch.visible=!!paperHit?.show;
  }
  if(paperHit?.hand||paperHit?.show){
   const {hand,pull,put}=paperHit;
   root.updateMatrixWorld(true);
   const start=root.worldToLocal(head.localToWorld(v(.22,.155,.16)));
   const read=v(.192,.618,.428),floor=v(.37,.035,.32);
   const point=start.lerp(read,pull).lerp(floor,put);
   const grip=point.clone().add(v(.091,-.050,.012));
   if(hand){
    aimPickerPalm(1,torso.worldToLocal(root.localToWorld(grip)),v(.88,-.48,.15),hand);
    fitSleeves();
   }
   if(looseSketch&&paperHit.show){
    root.updateMatrixWorld(true);
    const held=root.worldToLocal(wrists[1].localToWorld(v(.004,-.050,.009))).sub(v(.091,-.050,.012));
    looseSketch.position.copy(held.lerp(floor,put**3));
    looseSketch.rotation.set(mix(-.23,-Math.PI/2,put),-.17,.14+put*.36);
   }
  }
  if(drawing||crayonProps){
   if(drawing)crayonProps??=makeCrayonProps(T,root,clay);
   crayonProps.shape(drawing);
   if(drawing){
    const {pad,crayon}=crayonProps,w=drawing.work;
    root.updateMatrixWorld(true);
    const center=v(-.104,1.020,.245),lap=root.worldToLocal(torso.localToWorld(center));
    pad.position.set(-.215,.924,.277).lerp(lap,w);
    pad.rotation.set(mix(-.51,-1.02,w),.10,mix(.14,-.09,w));
    root.updateMatrixWorld(true);
    const point=(x,y,z)=>torso.worldToLocal(pad.localToWorld(v(x,y,z)));
    aimPickerPalm(0,point(-.109,-.029,-.005),v(-.84,-.48,.21),.94);
    aimPickerPalm(1,point(.051+.051*drawing.stroke*w,-.018+.037*drawing.line*w,.059),v(.91,-.43,.16),.72+.28*w);
    root.updateMatrixWorld(true);
    crayon.position.copy(root.worldToLocal(wrists[1].localToWorld(v(.032,-.041,.030))));
    crayon.rotation.set(1.18,.17,-.50-.12*drawing.stroke*w);
    fitSleeves();
   }
  }
  if(id==='blond'&&m.frog&&m.frogFocus){
   root.updateMatrixWorld(true);
   const aim=groundTarget(m.frog.x,m.frog.y+.10,m.frog.z).sub(head.position);
   // Follow its ground bearing, but cheat pitch toward the viewer so
   // leaning over the frog never hides Cedar's entire face.
   const focus=m.frogFocus;
   const pitch=Math.min(.48,Math.max(.035,Math.atan2(-aim.y,Math.hypot(aim.x,aim.z))*.68));
   const yaw=Math.max(-.53,Math.min(.53,Math.atan2(aim.x,aim.z)));
   accentJoint(head,(pitch-head.rotation.x)*focus,(yaw-head.rotation.y)*focus,0);
  }
  showPickerMagazine(stagePose?.excludeMagazine?null:m.reading);
  root.userData.seatedMagazine=false;
  if(id==='waves'&&m.chairPage&&!stagePose?.excludeMagazine){
   const p=m.chairPage;
   {
    magazine??=pickerMagazine();magazine.visible=true;root.userData.seatedMagazine=true;
    const book=magazine,ground=root.worldToLocal(v(.26,.040,.302));
    book.position.copy(ground);
    book.rotation.set(-Math.PI/2,0,-.13,'ZYX');
    const [l,r]=book.userData.spreads;l.rotation.y=-.075;r.rotation.y=.07;
    let page=book.userData.turnPage;
    if(!page){
     page=new T.Group();
     round(page,clay(0xffeed3,.95,0),.192,.254,.003,.101,0,.017,.001);
     for(let k=0;k<5;k++)round(page,clay(0x706e5d,.9,0),.127-(k%2)*.013,.004,.002,.096,.069-k*.026,.020,.001);
     book.add(page);book.userData.turnPage=page;
    }
    page.visible=p.flipping;page.rotation.y=-Math.PI*p.turn;
    root.updateMatrixWorld(true);
    const knee=knees[0].getWorldPosition(v(0,0,0)).add(v(.023+.034*floorReach,-.137-.037*floorReach,.092));
    aimPickerPalm(0,torso.worldToLocal(knee),v(-.88,-.32,.21),chairTuck);
    if(p.reach){
     // Keep the knee-hugging left hand anchored. Her free right hand
     // turns the near sheet over from the opposite side of the chair.
     const touch=torso.worldToLocal(page.localToWorld(v(.175,.019,.028)));
     const grip=p.reach*(1-smoothStep(unit((p.turn-.78)/.21)));
     aimPickerPalm(1,touch,v(.90,-.24,.22),grip);
    }
    accentJoint(head,.31*p.attention-.27*p.reach,.19*p.attention,.048*p.attention);
    fitSleeves();
   }
  }
  const baileySeatedLook=id==='waves'&&chairRest>.4&&!confirmation;
  if(baileySeatedLook){
   // Look at the actual book, then lift to the viewer on tap. Keep
   // the body and her foot anchors in the chair pose.
   const reading=m.chairPage?.attention??0;
   if(reading&&magazine?.visible){
    const before=head.quaternion.clone();
    head.lookAt(magazine.getWorldPosition(v(0,0,0)));
    const target=head.quaternion.clone();
    head.quaternion.copy(before).slerp(target,.72*reading*(1-engaged));
   }
   camperEyes?.update(avatarBlink(time),.004*reading*(1-engaged),mix(quietChair?.002:-.006-.010*reading,.023,engaged));
   accentJoint(head,-(.28+.17*floorReach)*engaged,(-.085-head.rotation.y)*engaged,-head.rotation.z*.55*engaged);
   for(const {browMesh,d} of faceParts)accentJoint(browMesh,0,0,d*.041*engaged);
  }
  if(!quietChair&&baileySeatedLook&&chairTuck>.015&&floorReach<.09){
   // Let this small chin adjustment follow the actual knee, not a
   // guessed fixed head position or a large neck tilt.
   root.updateMatrixWorld(true);
   const chin=head.localToWorld(v(0,-.251,.115));
   const knee=knees[0].getWorldPosition(v(0,0,0));
   knee.add(root.localToWorld(v(0,.079,.005)).sub(root.getWorldPosition(v(0,0,0))));
   const shift=knee.sub(chin).clampLength(0,.053).multiplyScalar(chairTuck);
   const old=torso.worldToLocal(chin.clone()),next=torso.worldToLocal(chin.add(shift));
   head.position.add(next.sub(old));
  }
  if(id==='waves'){
   const settled=m.chairPage&&!stagePose?.excludeMagazine?m.chairPage.collect:0;
   const reading=m.reading,early=reading?.show&&!reading.drop&&!stagePose?.excludeMagazine?
     (reading.open??0)*(reading.kneel??0):0;
   if(quietChair&&chairRest>.015){
    const target=.11*chairRest+.060*Math.sin(Math.PI*chairTuck)*chairRest;
    chairHair=mix(chairHair,target,dt>0?1-Math.exp(-dt*7):1);
    camperHair?.poseReading(chairHair*.74,{drop:chairHair*.35,torso,chair:baileyChairStage(rainAge,walk??{}),organic:true});
   }else{
    chairHair=0;
    camperHair?.poseReading(!reduce&&!confirmation?Math.max(early,settled*smoothStep(unit(chairRest))*(.33+.67*floorReach)):0,{drop:floorReach,torso,chair:chairRest>.24?baileyChairStage(rainAge,walk??{}):null});
   }
  }
  if(engaged>.001&&!baileySeatedLook){
   const take=engaged*(1-smoothStep(unit((pace-.12)/.67)));
   const pitch=(id==='youngLondon'?-.092:id==='waves'?-.075:-.041)+.36*postBrush;
   const yaw=unit(Math.abs(turn)/1.5)*Math.sign(turn)*-.82;
   accentJoint(head,(pitch-torso.rotation.x*.54-head.rotation.x)*take,
    (yaw-.23*postBrush-head.rotation.y)*take,(-head.rotation.z+.025*(id==='youngLondon'?1:0))*take);
   if(camperEyes)camperEyes.update(avatarBlink(time),(m.gazeX??0)*(1-take),mix(m.gazeY??0,.007,take));
   if(id==='youngLondon')for(const {browMesh,d} of faceParts){
    browMesh.position.y+=.012*take;
    accentJoint(browMesh,0,0,d*.108*take);
   }
  }
  poseCedarThumb(!confirmation&&id==='blond'&&!m.frog&&!drawing?Math.max(stagedRest,m.thumbCue??0):0,engaged*(1-(m.thumbCue??0)));
  if(id==='blond'&&root.userData.cedarThumbRest>0)fitSleeves();
  if(phone?.shown&&phone.scroll&&pickerPhone?.visible){
   // Keep the elbow still. A few millimeters of thumb movement sells
   // the scroll and keeps the oval cartoon hand attached to the palm.
   const thumb=thumbs[1],f=phone.scroll;
   thumb.position.x+=.008*f;thumb.position.y+=.018*f;thumb.position.z-=.009*f;
   thumb.rotation.z-=.18*f;
  }
  if(id==='coils'&&stagePose?.walk?.dividerLean>.8&&attention?.brush){
   const sweep=attention.sweep;
   // Brush both front trouser panels once he is on his feet.
   for(let i=0;i<2;i++){
    const d=i?1:-1,lag=i===0?.055:0;
    aimPickerArm(i,v(d*(.187+.054*sweep),.95-.130*sweep+lag,.215),
      v(d*.87,-.48,-.06),attention.brush);
    accentJoint(wrists[i],-.19*attention.brush,0,d*.21*attention.brush);
   }
   fitSleeves();
  }
  if(id==='pony'&&stagePose){
   const hold=m.umbrella?.flip??0;
   wrists[1].userData.zoeUmbrellaGrip=hold>.018;
   if(hold){
    // A closed grip axes along its shaft. Palm points forward from a
    // lowered elbow rather than bending back toward Zoe's face.
    const wrist=wrists[1],arm=arms[1].quaternion.clone().multiply(elbows[1].quaternion);
    const carry=m.umbrella?.carry??0;
    const x=v(-.18-.34*carry,.981-.38*carry,.07+.10*carry).normalize(),front=v(.05,-.01,-.997);
    const y=front.addScaledVector(x,-front.dot(x)).normalize(),z=x.clone().cross(y);
    const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
    wrist.quaternion.slerp(arm.invert().multiply(q),hold);
   }
  }
  if(rainy)rainProps??=makePickerRainProps(T,{root,head,torso,clay,ball,cord});
  rainProps?.update(rainy?m:null,wrists[1],head);
  if(m.umbrella?.pull&&rainProps){
   const umbrella=root.getObjectByName('Zoe rain umbrella'),q=m.umbrella;
   if(umbrella?.visible){
    root.updateMatrixWorld(true);
    const slider=umbrella.localToWorld(v(.014,.205+.142*q.open,.025));
    aimPickerPalm(0,torso.worldToLocal(slider),v(-.80,-.52,.17),q.pull);
    fitSleeves();
   }
  }
 }
 if(!smallMode){
  tailored(crewneck,knit,fleece,zoeCollar,blueNeckInset,patch,patchStitch,baileyTop,baileyCollar,teeForm,teeRib,activeTop);
  seatDrawstringBag();
 }
 root.traverse(o=>{if(o.isMesh){o.userData.claySurface=true;o.castShadow=o!==mouthInner&&!o.userData.noShadow;o.receiveShadow=o.castShadow;}});
 return {root,pose,poseWestern,guideGrip,guideHead,posePicker,feet,resetPose,setSkin,setHair,setCamper,applyShopFit};
}
