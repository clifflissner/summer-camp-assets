// An open folding camp chair. The original chair's seat, feet and grip
// datums are retained so Bailey does not need new chair-pull motion.
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';
export function makePickerCanvasChair(T){
 const chair=new T.Group();
 chair.name='Bailey folding canvas camp chair';
 const mat=(color,roughness=.75,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const canvas=mat(0xb3373e,.93),binding=mat(0x78242f,.82),seam=mat(0xd06865,.86);
 const metal=mat(0x343946,.57,.16),foot=mat(0x262629,.87),hinge=mat(0x676570,.66,.14);
 function mesh(name,g,m,x,y,z){
  const o=new T.Mesh(g,m);o.name=name;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;o.userData.softStarterSurface=true;chair.add(o);return o;
 }
 function slab(n,w,h,d,r,m,x,y,z){return mesh(n,new RoundedBoxGeometry(w,h,d,1,r),m,x,y,z);}
 function bar(n,a,b,r,m){
  const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p);
  const o=mesh(n,new T.CylinderGeometry(r,r,d.length(),8),m,...p.lerp(q,.5).toArray());
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;
 }
 // Tensioned fabric back and seat, with double-bound edge. The seat top
 // is exactly Y .38 and the grip center exactly (0,.820,-.318).
 slab('Red canvas seat panel',.663,.030,.532,.013,canvas,0,.365,0);
 slab('Canvas seat front binding',.667,.023,.035,.009,binding,0,.367,.248);
 slab('Canvas seat hem stitch',.628,.008,.009,.003,seam,0,.373,.267);
 slab('Red canvas sling back',.585,.354,.027,.013,canvas,0,.638,-.319);
 slab('Canvas backrest top binding',.615,.036,.032,.011,binding,0,.815,-.318);
 slab('Canvas backrest bottom binding',.585,.028,.033,.009,binding,0,.473,-.317);
 for(const d of [-1,1]){
  bar('Crossed tubular folding leg',[d*.317,.028,.244],[d*.288,.350,-.244],.021,metal);
  bar('Crossed tubular folding leg',[d*.307,.028,-.255],[d*.286,.354,.219],.022,metal);
  bar('Backrest tubular upright',[d*.283,.362,-.245],[d*.300,.819,-.320],.019,metal);
  bar('Integrated arm tube',[d*.286,.350,.217],[d*.425,.561,.226],.016,metal);
  bar('Integrated arm tube',[d*.298,.535,-.306],[d*.425,.561,.226],.016,metal);
  slab('Canvas armrest sleeve',.068,.023,.464,.010,canvas,d*.423,.565,-.012);
  slab('Chair folding hinge',.033,.042,.048,.009,hinge,d*.315,.193,-.003);
  for(const [x,z] of [[.317,.244],[.307,-.255]])slab('Flat rubber chair foot',.064,.030,.061,.008,foot,d*x,.015,z);
 }
 bar('Rear folding X brace',[-.302,.060,-.251],[.274,.332,-.247],.013,metal);
 bar('Rear folding X brace',[.302,.060,-.251],[-.274,.332,-.247],.013,metal);
 const grip=new T.Object3D();grip.name='Bailey chair handle';grip.position.set(0,.820,-.318);chair.add(grip);
 return chair;
}
