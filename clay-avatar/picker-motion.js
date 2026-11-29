const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export const PICKER_CHEER_MS=1870;
export function pickerGesture(_time,ms=-1,reduce=false){
 if(reduce)return {turn:.13,lean:0,pace:0,step:0,glance:0};
 // No shared oscillation: a fixed stage bearing lets the actual acting read.
 if(ms<0)return {turn:.13,lean:0,pace:0,step:0,glance:0};
 const prep=smooth(ms/255);
 const step=smooth((ms-260)/760);
 const pace=smooth((ms-260)/160)*(1-smooth((ms-790)/230));
 const glance=smooth((ms-360)/280)*(1-smooth((ms-830)/270));
 return {turn:.17+prep*.77+step*.20,lean:0,pace,step,glance};
}
export const BAILEY_FETCH=Object.freeze({leave:8.2,away:9.65,return:9.92,home:11.48,kneel:11.94});
export function pickerOpening(id,elapsed){
 const start=({waves:6.55,blond:12.15,youngLondon:13.6,braids:14.3,coils:15.5,pony:15.5})[id]??6;
 if(elapsed<start)return {smile:.13};
 const t=elapsed-start;
 if(id==='coils'){
  const pass=t>17?t-17:t;
  const listening=smooth((pass-1.4)/.22)*(1-smooth((pass-3.3)/.47));
  return {headX:-.14*listening,headY:.12*listening,headZ:-.033*listening,smile:.24+.22*listening};
 }
 if(id!=='waves')return camperIdle(id,t);
 const returning=elapsed>=BAILEY_FETCH.return,bored=smooth(t/.37)*(1-smooth((elapsed-7.90)/.32));
 const kneel=smooth((elapsed-BAILEY_FETCH.kneel)/.92),open=smooth((elapsed-13.41)/.72);
 // Reach first, hold the actual cover corner throughout the turn, then
 // release and bring the other hand back under the magazine for reading.
 const openingGrip=smooth((elapsed-13.00)/.41)*(1-smooth((elapsed-14.13)/.32));
 return {reading:{kneel,reach:0,drawn:1,show:returning,open,openingGrip,flick:0},
  headX:.085*bored+.13*kneel,headY:.21*bored,headZ:.055*kneel,gazeY:-.014*kneel,smile:.13};
}
// Start warm, then let a whole miniature day drift by once per minute.
const palette=[
 [0,'#263552','#91748a','#586477','#52576a'],
 [.22,'#7aa8bc','#f5d3a1','#72948b','#9eae8e'],
 [.48,'#7fabcc','#f6e5b7','#73998e','#9eae88'],
 [.66,'#a993ba','#f8c298','#987f83','#ae9a83'],
 [.83,'#303b66','#a8899b','#63718a','#635e76'],
 [1,'#263552','#91748a','#586477','#52576a'],
];
const rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));
function arc(f){return {x:7+86*f,y:42-31*Math.sin(Math.PI*f),opacity:smooth(Math.min(f,1-f)/.09)};}
export function pickerSky(sec,reduce=false){
 const t=reduce?.56:((sec/54+.56)%1+1)%1;
 const i=palette.findIndex(p=>p[0]>t),a=palette[i-1],b=palette[i],m=smooth((t-a[0])/(b[0]-a[0]));
 const colors=a.slice(1).map((c,k)=>'rgb('+rgb(c).map((v,j)=>Math.round(v+(rgb(b[k+1])[j]-v)*m)).join(',')+')');
 const sun=arc(clamp((t-.12)/.59)),moon=arc(clamp(((t-.68+1)%1)/.46));
 const q=reduce?0:clamp((((sec%41)+41)%41-5.4)/10.7);
 const dragon={x:-9+119*q,y:45-14*Math.sin(Math.PI*q*.87)+1.1*Math.sin(q*18),opacity:reduce?0:.83*smooth(Math.min(q,1-q)/.11)};
 return {colors,sun,moon,dragon,stars:1-smooth((t-.09)/.21)+smooth((t-.69)/.18)};
}

// Small, separate preview performances; no look or motion is baked into the body.
export function camperIdle(id,time){
 const t=Math.max(0,time),sin=Math.sin,cos=Math.cos,tau=Math.PI*2;
 const beat=sin(t*tau*.95);
 switch(id){
  case 'pony': {
   const curiosity=smooth((sin(t*tau*.16-.4)+1)*.5);
   return {heroPose:.96+.04*curiosity,headX:-.11,headZ:.027*curiosity,headY:.05*curiosity,rise:.005*curiosity,smile:.46+.25*curiosity};
  }
  case 'waves': {
   const q=t%12.4,reach=smooth((q-.65)/.61)*smooth((2.18-q)/.53);
   const drawn=smooth((q-1.15)/.76),kneel=smooth((q-1.85)/1.40)*smooth((12.25-q)/1.15);
   const show=q>=1.15&&q<11.12;
   return {reading:{kneel,reach,drawn,show,open:smooth((q-1.66)/.58),flick:.015*sin(t*1.85)},
    lean:-.041*reach,headX:.085*reach-.26*kneel,headY:-.15*reach,headZ:.12*kneel,smile:.10};
  }
  case 'youngLondon': {
   // Step-touch to an imagined headphone beat. One foot leaves the
   // ground at a time; the knee and hem follow the normal IK chain.
   const count=t/1.13,q=count%1,side=Math.floor(count)%2?-1:1;
   const step=.58*smooth(q/.32)*smooth((1-q)/.33),pulse=sin(q*tau);
   const lift=.036*(Math.max(0,sin(Math.PI*clamp(q/.34)))+
    Math.max(0,sin(Math.PI*clamp((q-.67)/.33))));
   // Put her weight over the planted foot before lifting the other one,
   // and transfer toward the step only when both shoes contact the floor.
   const shift=side*(-.041*smooth(q/.125)*(1-smooth((q-.17)/.20))+
    .036*smooth((q-.32)/.13)*(1-smooth((q-.58)/.22)));
   return {dance:{side,step,lift,shift,beat:cos(q*tau*2)},headX:.069*beat,headY:.105*side*step,
    lean:-.76*shift,headZ:-.053*side*step,smile:.40+.14*step,
    armX:-.39+.24*side*step,armZ:.22+.19*step,elbowX:-.62-.28*pulse,wristZ:.12*pulse,
    other:{armX:-.37-.18*side*step,armZ:-.22-.15*step,elbowX:-.61+.26*pulse,wristZ:-.12*pulse}};
  }
  case 'coils': {
   const seat=smooth((t-7.13)/.80),sigh=smooth((t-6.55)/.39)*(1-seat);
   const sitPrep=smooth((t-6.85)/.38)*(1-smooth((t-7.32)/.60));
   const lie=t-8.96,loungePrep=smooth(lie/.56),lounge=smooth((lie-.17)/.94),loungeHands=smooth((lie-.68)/.51);
   return {seat,sitPrep,lounge,loungePrep,loungeHands,headX:.075*sigh+.17*seat-.24*lounge,headY:.092*seat*sin(t*1.13)*(1-lounge),
    headZ:-.038*seat,lean:.073*seat};
  }
  case 'braids': {
   // Wait, flick her chin up, look to one side, then drop the chin again.
   // She never raises a hand or rocks her whole body.
   const q=(t+1.10)%6.4;
   const toss=smooth((q-1.25)/.27)*smooth((2.67-q)/.64);
   const sideEye=smooth((q-1.65)/.38)*smooth((3.75-q)/.74);
   const slump=smooth((q-2.75)/.49)*smooth((5.63-q)/.79);
   return {headX:.030+.068*slump-.32*toss,headY:.29*sideEye,
    headZ:-.046-.066*sideEye,rise:-.007*slump,
    annoyed:.42+.50*sideEye,squint:.08+.16*sideEye,gazeX:.009*sideEye,gazeY:.006*toss,brow:.092*sideEye};
  }
  case 'blond': {
   // Two bursts of 'pick me!', with stillness between; both palms are visible.
   const ask=smooth((t-.16)/.35)*(1-smooth((t-1.67)/.34))
     +smooth((t-7.18)/.34)*(1-smooth((t-8.60)/.37));
   return {waveBoth:ask,wavePhase:t*15.5,headX:-.062*ask,headZ:.058*ask,
    rise:.012*ask,smile:.27+.56*ask};
  }
  default:return {};
 }
}
