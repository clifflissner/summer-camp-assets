// A small story beat on Zoe's dry picker tile. The timeline is independent
// of rain, picker orbit, and the world character.
const sat=t=>Math.max(0,Math.min(1,t)),smooth=t=>{t=sat(t);return t*t*(3-2*t);};
export const ZOE_BUTTERFLY_START=26.15,ZOE_BUTTERFLY_END=30.05;
export function butterflyAt(t){
 if(t<ZOE_BUTTERFLY_START||t>=ZOE_BUTTERFLY_END)return null;
 const q=(t-ZOE_BUTTERFLY_START)/(ZOE_BUTTERFLY_END-ZOE_BUTTERFLY_START);
 // Flutter toward the middle, gently hesitate, then climb out. No teleport
 // inside the visible part of the tile.
 const flight=q<.46?.64*smooth(q/.46):.64+.36*smooth((q-.46)/.54);
 const x=-1.30+2.55*flight+.058*Math.sin(q*29);
 const y=1.32+.52*Math.sin(q*Math.PI*.83)+.085*Math.sin(q*25)+.21*q;
 const z=.60-.16*Math.sin(q*Math.PI)+.07*Math.sin(q*23);
 const notice=smooth((q-.16)/.12)*(1-smooth((q-.79)/.17));
 const flutter=2*Math.PI*(10.5*(t-ZOE_BUTTERFLY_START)+.13*Math.sin(q*13));
 return {x,y,z,notice,headY:Math.atan2(x,Math.max(.35,z))*.65*notice,
  headX:-Math.atan2(y-1.64,Math.hypot(x,z))*.62*notice,
  flutter,bank:.18*Math.sin(q*22),heading:Math.PI*.34+.28*Math.cos(q*17)};
}
// Cast a single screen-space flight through the two real canvas rectangles.
// Coordinates in the gutter remain on the same path, but neither canvas can
// paint the physical divider. Each card renders the same timestamp and flutter.
export function butterflyFramesShareRow(zoe,cedar){
 return !!(zoe&&cedar&&zoe.w>0&&zoe.h>0&&cedar.w>0&&cedar.h>0&&
  cedar.x-cedar.w*.5>=zoe.x+zoe.w*.5-1&&
  Math.abs(cedar.y-zoe.y)<Math.min(zoe.h,cedar.h)*.20);
}
export function butterflyInFrame(t,zoe,cedar,frame){
 if(!frame||!butterflyFramesShareRow(zoe,cedar))return null;
 const cue=butterflyAt(t);
 if(!cue)return null;
 const q=(t-ZOE_BUTTERFLY_START)/(ZOE_BUTTERFLY_END-ZOE_BUTTERFLY_START);
 const left=zoe.x-.65*zoe.w,right=cedar.x+.20*cedar.w;
 const px=left+(right-left)*(q+.06*Math.sin(Math.PI*q))+
  Math.min(zoe.w,cedar.w)*.012*Math.sin(q*28)*Math.sin(q*Math.PI);
 const climb=smooth((q-.62)/.38);
 const py=zoe.y+(.05-.28*Math.sin(Math.PI*q*.70))*
  zoe.h+Math.min(zoe.h,cedar.h)*.021*Math.sin(q*27)*(1-climb)-
  .47*cedar.h*climb;
 const x=(px-frame.x)/frame.w*2,y=(frame.y-py)/frame.h*2;
 // An offscreen center near an edge still lets its wing cross that edge.
 if(Math.abs(x)>1.35||y>1.34||y<-1.34)return null;
 return {...cue,screenX:x,screenY:y};
}
export function makePickerButterfly(T){
 const root=new T.Group();root.name='Zoe passing picker butterfly';
 const satin=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.58,metalness:0,...extra});
 const dark=satin(0x594145),edge=satin(0x754864,{side:T.DoubleSide}),fore=satin(0xffba84,{side:T.DoubleSide}),
  hind=satin(0xeb8195,{side:T.DoubleSide}),spot=satin(0xffe1b7,{side:T.DoubleSide});
 const shape=(outline,mat,wing,offset=0)=>{
  const s=new T.Shape();s.moveTo(...outline[0]);
  for(const b of outline.slice(1))s.quadraticCurveTo(...b);
  s.closePath();
  const m=new T.Mesh(new T.ShapeGeometry(s,10),mat);m.position.z=offset;wing.add(m);return m;
 };
 const ellipse=(p,rx,ry,mat,parent,z=.0015)=>{
  const m=new T.Mesh(new T.CircleGeometry(1,12),mat);m.position.set(...p,z);m.scale.set(rx,ry,1);parent.add(m);return m;
 };
 const wings=[-1,1].map(d=>{
  const hinge=new T.Group();hinge.name='Butterfly flapping wing';hinge.position.x=d*.011;root.add(hinge);
  const g=new T.Group();g.scale.x=d;hinge.add(g);
  shape([[0,-.034],[.092,-.122,.131,-.085],[.179,-.060,.152,.018],[.123,.151,.050,.143],[-.014,.106,0,-.034]],edge,g);
  shape([[.008,-.007],[.060,.083,.125,.091],[.138,.079,.121,.026],[.087,-.009,.008,-.007]],fore,g,.001);
  shape([[.009,-.017],[.082,.040,.140,-.016],[.141,-.066,.103,-.071],[.059,-.077,.009,-.017]],hind,g,.001);
  for(const [x,y,r] of [[.110,.065,.009],[.092,.076,.006],[.112,-.042,.009]])ellipse([x,y],r,r*.71,spot,g);
  return [hinge,d];
 });
 const body=new T.Mesh(new T.SphereGeometry(1,10,7),dark);body.scale.set(.014,.081,.014);root.add(body);
 for(const d of [-1,1]){
  const a=new T.Vector3(d*.005,.059,0),b=new T.Vector3(d*.028,.100,.006),dir=b.clone().sub(a);
  const m=new T.Mesh(new T.CylinderGeometry(.0022,.0025,dir.length(),5),dark);
  m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());root.add(m);
 }
 return {root,place(sample,{x=0,y=0,z=0}={}){
  root.visible=!!sample;
  if(!sample)return root;
  root.position.set(x+sample.x,y+sample.y,z+sample.z);
  root.rotation.set(-.24,sample.heading,sample.bank);
  const flap=.28+.98*Math.sin(sample.flutter);
  for(const [hinge,d] of wings)hinge.rotation.y=d*flap;
  return root;
 }};
}
