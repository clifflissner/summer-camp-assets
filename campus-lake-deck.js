import {DECK_STEP} from './decks.js';
// Cliff's lake-facing A-frame photo. World dimensions stay on the established
// door sill and lot. The side stair is an inferred, deliberately discreet exit.
const grayBoards=['#8e8474','#807765','#897f6d','#8a8475','#7b7969','#827b6a','#908777'];
const darkTimber='#42372c',darkBeam='#493a30',agedRail='#63533f',railSide='#5b4b39';
const panels=(d)=>Math.ceil(d.width/.23);
export function campusLakeDeckParts(d){
 const pieces=[],h=d.height,l=d.depth,w=d.width,half=w/2,s=d.sideStairs;
 const add=(kind,a,b,width,length,top,thick,color)=>pieces.push({kind,a,b,width,length,top,thick,color});
 const n=panels(d),board=w/n;
 for(let i=0;i<n;i++){
  const a=(i+.5)*board-half;
  add('Lake deck board',a,l/2,board-.010,l,h,.083,grayBoards[(i*5+i%3)%grayBoards.length]);
  // Long grain of naturally weathered planks, not a baked photo or random dashes.
  for(let j=0;j<3;j++){
   const b=.34+((i*47+j*17)%81)/81*(l-.68),length=.33+((i*11+j*9)%37)/100;
   add('Deck wood grain',a+(j-1)*.055,b,.008,length,h+.002,.003,j===1?'#9a907b':'#706856');
  }
  for(const b of [.19,l-.18])add('Weathered deck screw',a,b,.024,.024,h+.003,.004,'#5a5146');
 }
 // Two broad guard boards extend continuously across the whole lakeward face.
 for(const top of [h+.35,h+1.03]){
  add('Continuous lake guard board',0,l-.047,w+.04,.106,top,.198,agedRail);
  for(let j=0;j<4;j++)add('Lake guard wood grain',((j*9)%7-3)*.52,l+.007,4.92-j*.39,.003,top-.03-j*.032,.006,j%2?'#776650':'#514233');
 }
 for(const a of [-half+.04,-half*.345,half*.31,half-.044]){
  add('Dark lake rail upright',a,l-.14,.136,.13,h+1.10,1.25,railSide);
  for(const top of [h+.252,h+.922])for(const dy of [-.038,.038])add('Lake rail carriage bolt',a,l+.015,.032,.015,top+dy,.031,'#433e36');
 }
 const rightLow=s.out-s.width/2,rightHigh=s.out+s.width/2;
 const returnRail=(side,from,to)=>{
  const a=side*(half-.043),mid=(from+to)/2,run=to-from;
  for(const top of [h+.35,h+1.03])add('Lake deck guard return',a,mid,.102,run,top,.188,railSide);
  add('Dark lake rail upright',a,from+.06,.126,.126,h+1.09,1.21,railSide);
  if(run>.65)add('Dark lake rail upright',a,to-.075,.126,.126,h+1.09,1.21,railSide);
 };
 returnRail(-s.side,.072,l-.07);returnRail(s.side,.072,rightLow-.04);returnRail(s.side,rightHigh+.04,l-.06);
 // Heavy dark fascia and frame under the deck's outside edge, with isolated
 // freestanding posts below it rather than a closed solid skirt.
 add('Dark outer deck beam',0,l-.166,w+.045,.245,h-.079,.211,darkBeam);
 for(const a of [-half+.18,half-.18])add('Deck side beam',a,l*.50,.218,l-.11,h-.080,.18,darkBeam);
 for(const a of [-half+.28,-half*.15,half-.24]){
  add('Heavy deck support post',a,l-.19,.279,.294,h-.11,h+.045,darkTimber);
  add('Weathered foundation block',a,l-.19,.327,.346,.058,.24,'#817769');
 }
 for(const a of [-half+.25,half-.28])add('Heavy deck support post',a,.52,.233,.259,h-.09,h+.04,darkTimber);
 for(let i=0;i<d.steps;i++){
  const z=half+(i+.5)*DECK_STEP,t=h*(1-i/d.steps);
  add('Lake side stair tread',s.side*z,s.out,DECK_STEP-.006,s.width,t,.095,grayBoards[(i+2)%grayBoards.length]);
  if(i<d.steps-1)add('Lake side stair riser',s.side*(z+DECK_STEP/2-.04),s.out,.07,s.width,t-.089,t-.075,darkBeam);
 }
 for(const b of [s.out-s.width/2+.047,s.out+s.width/2-.047]){
  add('Lake side stair post',s.side*(half+DECK_STEP*(d.steps-.24)),b,.108,.107,.82,.88,darkTimber);
  pieces.push({kind:'Lake side stair rail',endpoints:[[s.side*(half-.040),h+1.012,b],[s.side*(half+DECK_STEP*(d.steps-.20)),.771,b]],width:.094,color:railSide});
 }
 // A pronounced brace echoed in the photo's angled support on the near side.
 pieces.push({kind:'Angled deck support brace',endpoints:[[-half+.24,-.13,l-.24],[-half+.70,h-.10,l-.22]],width:.161,color:darkTimber});
 return pieces;
}
