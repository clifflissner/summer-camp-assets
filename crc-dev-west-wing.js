import {paintedWood} from './painted-wood.js';
import {WEST_WING as P,WEST_WING_WINDOWS} from './crc-dev-west-wing-plan.js?v=164';
export function mountDevWestWing(T,{stage,world,heightAt,mesh,box,blockers}){
 const [a,b]=world(P.u0,P.v0),[c,d]=world(P.u1,P.v1),w=c-a,l=d-b;
 const g=new T.Group();g.name='Dev House West Wing addition';g.position.set((a+c)/2,heightAt(c,(b+d)/2)+.043,(b+d)/2);stage.add(g);
 g.userData.staticWorld=true;g.userData.weatherBuilding=true;
 const hi=3.91,lo=2.78,siding='#9d4840',ivory='#ece5d2',roof='#998067';
 const slope=Math.atan2(lo-hi,w);
 const cap=(w,h,z,y,x=0)=>box(w,h,z,ivory,x,y,0,g);
 const grain=paintedWood(T,siding,false);
 const solid=mesh(new T.BoxGeometry(w,2.81,l,8,10,Math.ceil(l/.31)),grain,0,1.38,0,g);
 solid.name='West Wing vertical grain T1-11 body';solid.userData.softStarterSurface=true;solid.userData.softSurfaceSeam=1.45;solid.userData.softClip=true;solid.userData.softNoProjectedTexture=true;
 const profile=new T.Shape();profile.moveTo(-w/2,2.755);profile.lineTo(w/2,2.755);profile.lineTo(w/2,lo);profile.lineTo(-w/2,hi);profile.closePath();
 mesh(new T.ExtrudeGeometry(profile,{depth:l,bevelEnabled:false}),siding,0,0,-l/2,g);
 for(let z=-l/2+.155,i=0;z<l/2-.055;z+=.31,i++){
  box(.008,2.64,.009,i%4?'#884038':'#74372f',w/2+.003,1.351,z,g).name='West Wing T1-11 vertical routed groove';
 }
 for(const z of [-l/2-.003,l/2+.003])for(let x=-w/2+.155;x<w/2-.035;x+=.31){
  const y=hi+(x+w/2)*(lo-hi)/w,h=y-.053;
  box(.009,h,.008,'#884038',x,.025+h/2,z,g).name='West Wing end-wall vertical routed groove';
 }
 for(const z of [-l/2-.055,l/2+.055]){
  const line=box(Math.hypot(w+.42,lo-hi),.14,.073,ivory,0,(hi+lo)/2-.024,z,g);line.rotation.z=slope;
 }
 const shingles=box(Math.hypot(w+.48,lo-hi),.132,l+.10,roof,0,(hi+lo)/2+.056,0,g);
 shingles.name='Lower brown lean-to roof with distinct westward pitch';shingles.rotation.z=slope;
 for(let i=0;i<9;i++){
  const x=-w/2+i*w/9,y=hi+(x+w/2)*(lo-hi)/w;
  const tile=box(.025,.028,l+.088,i%2?'#a88c72':'#8d755f',x,y+.127,0,g);tile.rotation.z=slope;
 }
 cap(.108,.16,l+.080,lo+.004,w/2+.15);
 for(const z of [-l/2+.035,l/2-.035])box(.092,2.62,.106,ivory,w/2,1.30,z,g);
 const west=new T.Group();west.rotation.y=Math.PI/2;west.position.x=w/2+.013;
 west.name='Relocated Dev west windows and glazed entry';g.add(west);
 const B=(x,y,z,m,xx,yy,zz,p=west)=>box(x,y,z,m,xx,yy,zz,p);
 function opening(width,height,x,y,z,cols,rows,trim,p=west,label='West Wing tall two-sash window'){
  const mount=new T.Group();mount.name=label;mount.position.set(x,y,z);p.add(mount);
  B(width+.18,height+.18,.105,trim,0,0,.04,mount).name='West Wing white casing';
  B(width,height,.045,'#1d302f',0,0,.108,mount);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   B(width/cols-.045,height/rows-.045,.018,(i+j)%3===0?'#4d6566':'#385356',
    -width/2+width*(i+.5)/cols,-height/2+height*(j+.5)/rows,.14,mount);
  }
  for(let i=1;i<cols;i++)B(.045,height,.034,trim,-width/2+width*i/cols,0,.163,mount);
  for(let j=1;j<rows;j++)B(width,.045,.034,trim,0,-height/2+height*j/rows,.163,mount);
  B(width+.27,.075,.23,trim,0,-height/2-.10,.105,mount);
  for(const o of mount.children){o.userData.softInk=true;o.userData.softDepthBias=.28;}
 }
 for(const [at,ww,yy,hh] of WEST_WING_WINDOWS){
  opening(ww,hh,at*l,Math.min(yy,lo-hh/2-.15),.011,1,2,'#f2ede2');
 }
 const door=new T.Group();door.position.set((P.v0+P.v1)/2-P.doorV,0,0);
 door.position.x*=l/(P.v1-P.v0);door.name='Dev rear white glazed door';west.add(door);
 B(1.22,2.63,.13,'#efe8d8',0,1.302,.064,door);
 B(.98,2.48,.078,'#deddd3',0,1.258,.150,door).name='West Wing exterior door';
 opening(.68,1.08,0,1.73,.162,3,3,'#e5e4d9',door,'West Wing door glazing');
 B(.06,.066,.061,'#7e6244',.365,1.087,.217,door);
 B(1.66,.11,.69,'#a8a397',0,.032,.397,door).name='Dev rear door threshold';
 B(1.44,.055,.29,'#aaa598',0,.033,.835,door).name='Dev west low concrete landing lip';
 blockers.push([P.u0,P.v0,P.u1-P.u0,P.v1-P.v0]);
 return g;
}
