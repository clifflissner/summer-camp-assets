import {SCALE,world} from './layout.js?v=art30-path';
export const NOOK_HATCH=Object.freeze({sill:1.04,head:2.39,span:.70,reach:3.35,angle:-Math.PI*.54});
export function nookHatchPlan(spec){
 const [id,,u,v,w,d,,face]=spec;
 if(id!=='nook'||face!=='e')throw new Error('Dragon’s Nook service window must face its existing main approach.');
 return {origin:world(u+w,v+d/2),width:d*SCALE*NOOK_HATCH.span};
}
export function nookHatchNear(plan,x,z){
 const [u,v]=plan.origin,front=x-u,across=Math.abs(z-v);
 return front>=0&&front<=NOOK_HATCH.reach&&across<=plan.width/2+.23;
}
export function makeNookHatchArt({T,group,box,W,D,H,color,battens}){
 const {sill,head,span}=NOOK_HATCH,h=head-sill,w=W*span,front=D/2;
 const B=(dx,dy,dz,c,x,y,z,p=group)=>box(dx,dy,dz,c,x,y,z,p);
 const trim='#f1f0e8',wood='#78553b',hinge='#443935';
 const face=(name,dx,dy,dz,x,y,z)=>{const o=B(dx,dy,dz,color,x,y,z);o.name=name;return o;};
 // Retain the footprint and fully build the walls around one genuine aperture.
 face('Nook rear wall',W,H,.16,0,H/2,-front+.08);
 face('Nook below counter',w,sill,.20,0,sill/2,front-.08);
 face('Nook above hatch',w,H-head,.20,0,(H+head)/2,front-.08);
 for(const d of [-1,1]){
  face('Nook side wall',.17,H,D-.16,d*(W/2-.085),H/2,-.035);
  face('Nook hatch jamb wall',(W-w)/2,H,.20,d*(W+w)/4,H/2,front-.08);
  B(.10,h+.10,.13,trim,d*(w/2+.047),(sill+head)/2,front+.057);
 }
 B(w+.19,.095,.13,trim,0,head+.047,front+.057);
 B(w+.25,.13,.52,wood,0,sill-.033,front+.115).name='Nook service counter';
 // Recess rather than a painted opening. The gap remains usable in both renderers.
 B(w+.33,h+.24,.055,'#342d28',0,(sill+head)/2,front-.83).name='Nook service recess backdrop';
 B(w,.10,.78,'#6a543b',0,sill-.06,front-.43);
 for(let i=0;i<11;i++){
  const x=(i-5)*W/11;
  B(.016,sill-.08,.025,'#71352d',x,sill*.45,front+.024);
  B(.016,H-head-.018,.025,'#71352d',x,(H+head)/2,front+.024);
 }
 const panel=new T.Group();panel.name='Dragon’s Nook hinged service window';panel.position.set(0,head,front+.145);group.add(panel);
 const leaf=B(w+.025,h,.065,'#f3f2eb',0,-h/2,0,panel);
 leaf.name='Nook flat white service window';
 const glazing=[],woodPanels=[];
 for(const s of [-1,1]){
  const glass=B(w/2-.16,h-.18,.022,'#afc5c6',s*w/4,-h/2,.035,panel);
  glass.name='Nook flat service glazing';glass.userData.softInk=true;glass.userData.softDepthBias=.38;glazing.push(glass);
  const shutter=B(w/2-.14,h-.16,.026,color,s*w/4,-h/2,.040,panel);shutter.name='Hirschy Bar solid red shutter';woodPanels.push(shutter);shutter.visible=false;
  for(let i=1;i<8;i++){const seam=B(.011,h-.184,.009,battens,s*w/4+(i/8-.5)*(w/2-.16),-h/2,.055,panel);woodPanels.push(seam);seam.visible=false;}
 }
 B(.056,h-.04,.035,trim,0,-h/2,.044,panel).name='Nook white center meeting rail';
 B(w+.03,.085,.105,trim,0,-h+.04,.016,panel);
 for(const d of [-1,1])B(.17,.079,.075,hinge,d*w*.32,-.055,.071,panel);
 B(.30,.05,.053,hinge,0,-h+.22,.072,panel);
 const plane=new T.Plane(),ray=new T.Raycaster(),hit=new T.Vector3(),normal=new T.Vector3(),planePoint=new T.Vector3();
 return {
  panel,
  setCampPanels(camp){for(const o of glazing)o.visible=!camp;for(const o of woodPanels)o.visible=camp;},
  set(value){panel.rotation.x=value;},
  hit(camera,x,y){
   group.updateWorldMatrix(true,false);camera.updateMatrixWorld(true);
   normal.set(0,0,1).transformDirection(group.matrixWorld);
   planePoint.set(0,0,front+.15).applyMatrix4(group.matrixWorld);
   plane.setFromNormalAndCoplanarPoint(normal,planePoint);
   ray.setFromCamera({x,y},camera);
   if(ray.ray.direction.dot(normal)>=0||!ray.ray.intersectPlane(plane,hit))return false;
   group.worldToLocal(hit);
   return Math.abs(hit.x)<=w/2+.08&&hit.y>=sill-.10&&hit.y<=head+.14;
  }
 };
}
export function makeNookHatchControl(plan,art){
 let open=false,angle=0;
 return {
  get open(){return open;},
  setOpen(value){open=!!value;return open;},
  label(){return open?'Close service window':'Open service window';},
  near(x,z,enabled=true){return enabled&&nookHatchNear(plan,x,z);},
  use(x,z,{enabled=true,hit=true}={}){if(!enabled||!hit||!nookHatchNear(plan,x,z))return null;open=!open;return open;},
  update(dt,reduced=false){
   const target=open?NOOK_HATCH.angle:0;
   angle=reduced?target:angle+(target-angle)*Math.min(1,dt*10);
   if(Math.abs(angle-target)<.003)angle=target;
   art.set(angle);return angle;
  }
 };
}
