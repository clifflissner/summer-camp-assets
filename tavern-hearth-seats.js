import {SCALE} from './layout.js?v=art30-path';
import {TAVERN_HEARTH} from './north-details.js';

const W=.78,D=.83;
const positions=[[-23,2.46],[21,2.44],[65,2.51],[103,2.45]];
// The west side stays open to Main Street. The northmost chair leaves a
// full pedestrian corridor at the real Witch's Tavern door.
export function hearthSeats(){
 return positions.map(([degrees,radius],i)=>{
  const a=degrees*Math.PI/180,du=Math.cos(a),dv=Math.sin(a);
  const u=TAVERN_HEARTH[0]+du*radius/SCALE,v=TAVERN_HEARTH[1]+dv*radius/SCALE;
  const yaw=Math.atan2(-du,-dv),w=W/SCALE,d=D/SCALE;
  return {u,v,yaw,width:W,depth:D,solid:[u-w/2,v-d/2,w,d,yaw],tone:i%2};
 });
}

export function addTavernHearthSeats({T,stage,box,groundPoint,seats=hearthSeats()}){
 const group=new T.Group();group.name='Lisa’s fire seating';group.userData.staticWorld=true;stage.add(group);
 for(const {u,v,yaw,tone} of seats){
  const chair=new T.Group();chair.name='Cedar hearth chair';group.add(chair);chair.position.copy(groundPoint(u,v));chair.rotation.y=yaw;
  const wood=tone?'#8b6647':'#956d48',frame=tone?'#614839':'#694c39',end='#b78d5f';
  const add=(name,w,h,d,c,x,y,z,r=0)=>{const o=box(w,h,d,c,x,y,z,chair);o.name=name;o.rotation.x=r;return o;};
  // Rectangular lower members and four planted feet, pitched back staves,
  // individually spaced seat boards and the broad armrests of camp chairs.
  for(const side of [-1,1]){
   add('Chair front leg',.081,.57,.081,frame,side*.286,.285,.267);
   add('Chair rear leg',.083,.48,.081,frame,side*.286,.24,-.293);
   add('Chair seat bearer',.073,.084,.656,frame,side*.273,.348,-.018,.10);
   add('Chair armrest',.131,.053,.691,wood,side*.322,.616,-.005);
   add('Chair armrest brace',.061,.19,.063,frame,side*.308,.505,.279);
   add('Chair armrest brace',.062,.20,.067,frame,side*.308,.499,-.285);
  }
  for(let k=0;k<6;k++){
   const z=-.271+k*.104;
   add('Chair seat slat',.578,.050,.095,k%3===0?end:wood,0,.398+z*.10,z,-.10);
  }
  for(let k=-2;k<=2;k++){
   const h=.535-Math.abs(k)*.035;
   add('Chair back slat',.103,h,.054,k%2===0?wood:end,k*.112,.414+h*.47,-.275-h*.14,-.28);
  }
  add('Chair back bearer',.616,.060,.070,frame,0,.645,-.366,.28);
 }
 return group;
}
