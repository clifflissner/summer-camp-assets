// Shared surface math keeps inlaid eyes and animated mouth on Zoe's sculpt.
// Each camper has their own sculpt. Coordinate math is shared by skin,
 // animated eyelids, brows and smile so none can float over the face.
const SCULPTS=Object.freeze({
 bob:[.74,.75,.78,.88,.78],
 blond:[.57,.94,1.06,.87,.77],
 waves:[.54,.74,.89,.87,.84],
 coils:[.61,.63,.86,.74,.71],
 braids:[.87,.92,.66,.80,.84],
 youngLondon:[.98,1.08,.70,.86,.98],
 pony:[.84,.85,.96,.89,.82]
});
// Below the hairline, each camper has a separate silhouette and relief sculpt:
// width at temples, cheek, jaw; chin tip projection; nose size/height; brow plane.
const FACETS=Object.freeze({
 bob:[.973,.945,.833,.009,.91,-.005,.004],
 blond:[1.004,1.018,.880,.010,1.105,-.002,.001],
 waves:[.986,.905,.774,.011,.96,-.003,.003],
 coils:[.978,.953,.921,.013,1.04,.001,.006],
 youngLondon:[.965,1.014,.947,.008,.86,.000,.003],
 braids:[.977,1.005,.914,.006,.81,.000,.001],
 pony:[.988,.994,.896,.006,1.07,.001,.002]
});
// Smile width, arc, action lift, neutral corner, asymmetric tilt; brow arc and outer lift.
// Keep the approved Zoe rig and its exact expression defaults.
const EXPRESSIONS=Object.freeze({
 pony:[.88,.45,.007,.003,0,.0025,.001],
 bob:[.73,.69,.008,.003,.002,.0035,.0045],
 blond:[.89,.20,.009,.001,0,.001,-.001],
 waves:[.79,.48,.006,.003,.0009,.003,.002],
 coils:[.78,.44,.007,.002,.006,-.003,-.004],
 youngLondon:[.85,.63,.010,.004,.001,.004,.005],
 braids:[.87,.52,.009,.002,.002,.001,-.001]
});
export function faceExpression(profile){return EXPRESSIONS[profile]??EXPRESSIONS.pony;}
const LEGACY_ZOE=[1,1,1,1,1];
const traits=profile=>profile===true?LEGACY_ZOE:(SCULPTS[profile]??null);
export const isSculptedCamper=profile=>!!traits(profile);
const sq=x=>x*x, bell=(x,y,sx,sy)=>Math.exp(-sq(x/sx)-sq(y/sy));
// Lift and round off the formerly pointed lower end while retaining the same
// crown, expression plane and across-eye proportions.
export const BAILEY_MOUTH_LIFT=.014;
export function faceHeight(y,zoe=false){
 const shape=traits(zoe);
 if(zoe==='waves'&&y>0)return y*.94;
 return !shape||y>=-.090?y:y+(zoe==='waves'?.032:.041)*shape[0]*Math.pow((-y-.090)/.219,zoe==='waves'?1.38:1.8);
}
function unsquash(y,profile){
 if(y>=-.090)return y>0&&profile==='waves'?y/.94:y;
 let a=-.309,b=-.090;
 for(let i=0;i<19;i++){
  const mid=(a+b)/2;
  if(faceHeight(mid,profile)<y)a=mid;else b=mid;
 }
 return (a+b)/2;
}
export function faceHalfWidth(y,zoe=false,side=0){
 const yn=y/.309,base=.277*(1-.065*Math.max(0,-yn)+.037*Math.exp(-sq(yn+.28)*11));
 const shape=traits(zoe);
 const f=FACETS[zoe], width=f?1+(f[0]-1)*Math.exp(-sq((y-.043)/.085))+(f[1]-1)*Math.exp(-sq((y+.105)/.074))+(f[2]-1)*Math.exp(-sq((y+.226)/.073)):1;
 const rightCheek=zoe==='waves'&&side>0?1-.039*Math.exp(-sq((y+.163)/.049)):1;
 const lowerJaw=zoe==='waves'?1-.050*Math.exp(-sq((y+.234)/.042)):1;
 return shape?rightCheek*lowerJaw*width*base*(1+shape[1]*(.055*Math.exp(-sq((y+.105)/.090))+.053*Math.exp(-sq((y+.159)/.083))-.030*Math.exp(-sq((y+.261)/.036)))):base;
}
export function faceDepth(x,y,unitX,unitZ,zoe=false){
 const yn=y/.309,z=Math.max(0,unitZ);
 const cheek=.016*Math.exp(-sq(yn+.25)*20-sq(Math.abs(unitX)-.56)*18)*z;
 const base=(unitZ*.232+cheek)*(1+.036*Math.max(0,yn))+.009;
 const shape=traits(zoe);if(!shape||!z)return base;
 const fullness=.012*bell(Math.abs(x)-.096,y+.088,.078,.085);
 const cheekDefinition=zoe==='waves'?(.011*bell(Math.abs(x)-.128,y+.079,.049,.040)-.007*bell(Math.abs(x)-.151,y+.140,.050,.053)):0;
 const cheekPlane=.013*bell(x,y+.118,.134,.108)+(zoe==='pony'?.0034*bell(Math.abs(x)-.130,y+.090,.079,.065):zoe==='braids'?.0045*bell(Math.abs(x)-.135,y+.085,.060,.052):0);
 const f=FACETS[zoe];
 const chin=(.028+(f?.[3]??0)+(zoe==='waves'?.025:0))*bell(x,y+(zoe==='waves'?.220:.232),zoe==='waves'?.076:.095,zoe==='waves'?.036:.056);
 const chinProfile=zoe==='waves'
  ?.052*bell(x,y+.219,.095,.035)+.017*bell(x,y+.250,.092,.028)
   -.0011*bell(x,y+.225,.018,.016)-.0135*bell(x,y+.272,.110,.029)-.009*bell(Math.abs(x)-.076,y+.251,.065,.035)-.016*bell(x,y+.270,.129,.024)
  :0;
 const mouthLift=zoe==='waves'?BAILEY_MOUTH_LIFT:0;
 const smilePad=.027*bell(x,y+.155-mouthLift,.080,.041);
 // The bridge grows out of the brow plane and widens continuously
 // into the soft tip and cheeks. Nostril relief is sculpted, not drawn.
 const bailey=zoe==='waves';
 const bridge=bailey
  ? .041*bell(x,y+.013,.026,.069)+.012*bell(x,y-.031,.036,.042)
  : (zoe==='pony'?.0105:zoe==='braids'?.0095:.016)*bell(x,y+.018,zoe==='braids'||zoe==='pony'?.028:.025,.059);
 const noseTip=(bailey?.046:.049)*(f?.[4]??1)*bell(x,y+(bailey?.054:.055)-(f?.[5]??0),zoe==='braids'||zoe==='pony'?.038:zoe==='coils'?.045:bailey?.045:.040,zoe==='braids'||zoe==='pony'?.033:bailey?.042:.030);
 const wings=(bailey?.024:.006)*bell(Math.abs(x)-(bailey?.029:.026),y+(bailey?.073:.070),bailey?.019:.021,.017);
 const nostril=bailey?-.022*bell(Math.abs(x)-.023,y+.086,.0105,.010)+.008*bell(Math.abs(x)-.028,y+.071,.015,.010):0;
 const nasalSide=(bailey?-.009:-.004)*bell(Math.abs(x)-.056,y+.012,.022,.044);
 const edge=Math.min(1,z*3),brow=f?f[6]*bell(Math.abs(x)-.112,y-.079,.083,.043):0;
 const sockets=zoe===true?0:-(zoe==='waves'?.033:.0065)*bell(Math.abs(x)-(zoe==='waves'?.103:.111),y-(zoe==='waves'?-.005:.009),.058,.042);
 const lipCrease=zoe==='waves'?-.0145*bell(x,y+.188-mouthLift,.067,.0125):0;
 const jawTrim=zoe==='waves'?-.005*bell(Math.abs(x)-.147,y+.173,.060,.054):0;
 const mouthCorners=zoe===true?0:-.004*bell(Math.abs(x)-.073,y+.149-mouthLift,.018,.026);
 return base+(brow+(fullness+cheekPlane)*shape[1]+chin*shape[0]+chinProfile+smilePad*shape[4]+(bridge+noseTip+wings+nasalSide+nostril)*shape[2]+(sockets+mouthCorners)*shape[3]+lipCrease+jawTrim+cheekDefinition)*edge;
}
export function faceFront(x,y,zoe=false){
 if(traits(zoe)&&(y<faceHeight(-.309,zoe)||y>faceHeight(.309,zoe)))return .009;
 const ux=x/faceHalfWidth(y,zoe,x),uy=(traits(zoe)?unsquash(y,zoe):y)/.309;
 return faceDepth(x,y,ux,Math.sqrt(Math.max(0,1-ux*ux-uy*uy)),zoe);
}
