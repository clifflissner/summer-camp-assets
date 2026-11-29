// Original illustrated field guide. A real two-hinged book in the camper's hands.
export const BUILD_PLANS=[
 {name:'Log cabin',kicker:'BUILD',needs:'5 deadwood logs',steps:['Find level ground.','Place your cabin.','Bring 5 logs.'],action:'Place cabin',kind:'cabin',note:'Leave live trees standing.'},
 {name:'Trail tent',kicker:'SHELTER',needs:'18 camp coins',steps:['Buy a tent.','Find the Tent Pitch sign.','Pitch it and step inside.'],note:'Shop at the Woodsman.'},
 {name:'Square room',kicker:'BUILD',needs:'5 more logs',steps:['Finish your cabin.','Pick a clear side.','Bring 5 more logs.'],action:'Place room',kind:'addition',note:'Build one room at a time.'},
 {name:'Stone axe',kicker:'CRAFT',needs:'Stick · stone · cord',steps:['Collect trail supplies.','Craft your axe.','9 swings on deadwood.'],action:'Craft stone axe',kind:'craft',note:'The shop axe is faster.'},
 {name:'Trail notes',kicker:'EXPLORE',needs:'Pack light',steps:['Bare branches = deadwood.','Drop logs to free your hands.','Violet haze? Find a lantern.'],note:''}
];
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
export function guideMotion(){let amount=0,open=false,p=0,page=0,next=0;
 return {toggle(){open=!open;},close(){open=false;},turn(i){if(!open||p||page===i||!BUILD_PLANS[i])return false;next=i;p=.001;return true;},
 step(dt,reduced){amount=reduced?Number(open):clamp(amount+dt*(open?5.20:-4.80));
  if(p){p=reduced?1:Math.min(1,p+dt*3);if(p===1){p=0;page=next;}}
  return {active:open||amount>0,open,lift:smooth(amount),spread:smooth(clamp((amount-.05)/.88)),page,next,turn:p};
 },get active(){return open||amount>0;},get open(){return open;},get page(){return page;}};
}
function paint(plan,right){
 const c=document.createElement('canvas');c.width=512;c.height=704;
 const g=c.getContext('2d'),ink='#433a37',accent='#774744',green='#465641';
 const line=(points)=>{g.beginPath();for(const [i,[x,y]] of points.entries())i?g.lineTo(x,y):g.moveTo(x,y);g.stroke();};
 const write=(t,x,y,font,color=ink)=>{g.fillStyle=color;g.font=font;g.fillText(t,x,y);};
 function paragraph(t,x,y,width){const words=t.split(' ');let row='';g.font='27px Georgia';
  for(const w of words){const next=row?row+' '+w:w;if(g.measureText(next).width>width&&row){write(row,x,y,'27px Georgia');y+=34;row=w;}else row=next;}
  write(row,x,y,'27px Georgia');
 }
 g.fillStyle='#f9e8c2';g.fillRect(0,0,512,704);
 for(let y=43;y<677;y+=28){g.strokeStyle='#e7ceaa';g.lineWidth=1;line([[40,y],[472,y]]);}
 g.fillStyle='#eed6ab';g.fillRect(right?0:501,0,11,704);
 g.lineWidth=2;g.strokeStyle='#b69571';g.strokeRect(24,25,464,654);
 write(right?'FIELD NOTES':'WESTERN FRONT',47,81,'bold 22px system-ui',accent);
 g.strokeStyle='#b69571';line([[48,102],[464,102]]);
 if(right){
  write('Field notes',47,167,'bold 50px Georgia');
  plan.steps.forEach((s,i)=>{const y=247+117*i;
   write(String(i+1)+'.',49,y,'bold 36px Georgia',accent);
   paragraph(s,88,y,306);
  });
  line([[47,605],[466,605]]);
  paragraph(plan.note,49,639,370);
 }else{
  write(plan.kicker,47,155,'bold 19px system-ui',green);
  write(plan.name,47,221,'bold 65px Georgia');
  g.strokeStyle=green;g.lineWidth=8;g.lineJoin='round';g.lineCap='round';
  if(plan.kind==='craft'){line([[112,448],[394,242]]);line([[345,243],[405,215],[450,277],[394,312],[345,243]]);g.lineWidth=3;line([[355,265],[415,289]]);line([[368,234],[399,307]]);
  }else if(plan.kind){
   line([[76,441],[76,346],[256,254],[439,346],[439,441],[76,441]]);
   line([[66,351],[256,244],[449,351]]);
   for(let h=353;h<442;h+=22){line([[79,h],[218,h]]);line([[299,h],[436,h]]);}
   line([[218,438],[218,353],[299,353],[299,438]]);line([[122,365],[171,365],[171,410],[122,410],[122,365]]);
  }else if(plan===BUILD_PLANS[1]){
   line([[75,441],[205,277],[393,307],[449,441],[75,441]]);
   line([[205,277],[319,441]]);
   line([[152,441],[209,352],[270,441]]);
   g.lineWidth=4;line([[205,277],[113,473]]);line([[393,307],[471,470]]);
  }else{line([[154,422],[154,316],[256,283],[358,316],[358,422],[154,422]]);line([[183,422],[183,470],[329,470],[329,422]]);line([[213,311],[249,256],[269,256],[303,310]]);}
  g.strokeStyle='#b69571';g.lineWidth=2;line([[49,516],[463,516]]);
  write('WHAT TO BRING',47,571,'bold 21px system-ui',accent);
  write(plan.needs,47,622,'bold 33px Georgia');
 }
 return c;
}
export function makeBuildBook(T){
 const root=new T.Group();root.name='Western Front field guide';root.visible=false;
 const cover=new T.MeshStandardMaterial({color:0x3d5a44,roughness:.88}),paper=new T.MeshStandardMaterial({color:0xe5c697,roughness:.91});
 const paintSet=BUILD_PLANS.map(p=>[false,true].map(r=>{
  const map=new T.CanvasTexture(paint(p,r));map.colorSpace=T.SRGBColorSpace;
  return new T.MeshBasicMaterial({map});
 }));
 const w=.250,h=.356;
 function layer(parent,geometry,material,x,z){
  const mesh=new T.Mesh(geometry,material);mesh.position.set(x,0,z);parent.add(mesh);return mesh;
 }
 const L=new T.Group(),R=new T.Group();root.add(L,R);
 const sides=[L,R].map((pivot,i)=>{
  const x=(i?1:-1)*w*.5;
  layer(pivot,new T.BoxGeometry(w+.008,h+.016,.016),cover,x,-.013);
  layer(pivot,new T.BoxGeometry(w-.006,h-.004,.018),paper,x,0);
  const art=layer(pivot,new T.PlaneGeometry(w-.008,h-.005),paintSet[0][i],x,.011);art.userData.softDecal=.014;return art;
 });
 layer(root,new T.BoxGeometry(.015,h+.016,.032),cover,0,-.008);
 const leaf=new T.Group();root.add(leaf);
 const sheet=layer(leaf,new T.PlaneGeometry(w-.009,h-.007),paintSet[0][1],w*.50,.014);
 const verso=layer(leaf,new T.PlaneGeometry(w-.009,h-.007),paintSet[1][0],w*.50,.012);
 verso.rotation.y=Math.PI;sheet.userData.softDecal=.018;verso.userData.softDecal=.018;
 function pose(frame,grip){
  root.visible=frame.active&&frame.lift>.012;
  if(!root.visible)return;
  const {center,span}=grip;
  root.position.copy(center);root.position.y+=.048;root.position.z+=.017;
  root.rotation.set(-.96-(1-frame.lift)*.43,Math.PI,0,'YXZ');
  root.scale.set(Math.max(.83,Math.min(1.14,span/.489)),1,1);
  const fold=1.52*(1-frame.spread)+.033;
  L.rotation.y=fold;R.rotation.y=-fold;
  const backwards=frame.next<frame.page;
  sides[0].material=paintSet[frame.turn&&backwards?frame.next:frame.page][0];
  sides[1].material=paintSet[frame.turn&&!backwards?frame.next:frame.page][1];
  leaf.visible=!!frame.turn;
  if(leaf.visible){
   const spin=Math.PI*smooth(frame.turn);
   leaf.rotation.y=backwards?Math.PI-spin:-spin;
   sheet.material=paintSet[backwards?frame.next:frame.page][1];
   verso.material=paintSet[backwards?frame.page:frame.next][0];
  }
 }
 const points=Array.from({length:4},()=>new T.Vector3());
 function projectPage(side,camera,width,height){
  const mesh=sides[side],{width:w,height:h}=mesh.geometry.parameters;
  const coords=[[-w/2,h/2],[w/2,h/2],[w/2,-h/2],[-w/2,-h/2]];
  for(let i=0;i<4;i++){
   const p=points[i].set(...coords[i],0);mesh.localToWorld(p);p.project(camera);
   if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.z>=1)return null;
   p.set((p.x+1)*width*.5,(1-p.y)*height*.5,p.z);
  }
  return quadProjection(points,180,250);
 }
 return {root,pose,projectPage};
}

// Project a semantic HTML sheet onto the real 3D page. Text remains native,
// not a tiny perspective-filtered texture; this is also the touch hit area.
export function quadProjection([p0,p1,p2,p3],w,h){
 const dx1=p1.x-p2.x,dx2=p3.x-p2.x,dx3=p0.x-p1.x+p2.x-p3.x;
 const dy1=p1.y-p2.y,dy2=p3.y-p2.y,dy3=p0.y-p1.y+p2.y-p3.y;
 const det=dx1*dy2-dx2*dy1;
 if(Math.abs(det)<.00001)return null;
 const g=(dx3*dy2-dx2*dy3)/det,k=(dx1*dy3-dx3*dy1)/det;
 return [(p1.x-p0.x+g*p1.x)/w,(p1.y-p0.y+g*p1.y)/w,0,g/w,
  (p3.x-p0.x+k*p3.x)/h,(p3.y-p0.y+k*p3.y)/h,0,k/h,
  0,0,1,0,p0.x,p0.y,0,1];
}
