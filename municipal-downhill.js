import {WHEEL_SIDE_PATH_U,BUILDINGS,CIVIC_RAMP,SCALE} from './layout.js?v=art34-gold-alignment';
// Keep the upper Municipal connection; the old terrace-to-lake branch does not exist.
// The upper endpoint meets the Circle Walk annulus, not the Circle Drive travel lane.
// [499.6,253] was a legacy tip that extended the sidewalk past the annulus into gravel.
export const MUNICIPAL_DOWNHILL=Object.freeze([[490,253],[476,248],[468,244],[457,240.4]]);
export const MUNICIPAL_WALK_HALF=4.70;
const civic=BUILDINGS.find(e=>e[0]==='civic');
// Blue location mark: immediately west of the upper deck's end return.
export const BEAR_WELCOME_SITE=Object.freeze([WHEEL_SIDE_PATH_U+3.7,civic[3]-CIVIC_RAMP.deckDepth/SCALE*.68]);
export const BEAR_WELCOME_YAW=Math.PI/2; // model front is +Z, geographic west is +X
export function mountMunicipalDetails(T,{stage,world,heightAt,mesh,box,label,blockers}){
 const site=(u,v,name)=>{const a=new T.Group(),[x,z]=world(u,v);a.position.set(x,heightAt(x,z),z);a.name=name;stage.add(a);return a;};
 const sphere=new T.IcosahedronGeometry(1,2);
 function ell(p,c,x,y,z,a,b,d){const o=mesh(sphere,c,x,y,z,p);o.scale.set(a,b,d);o.userData.softStarterSurface=true;return o;}
 const bear=site(...BEAR_WELCOME_SITE,'Carved black bear with welcome plank');bear.rotation.y=BEAR_WELCOME_YAW;
 const bark=['#393733','#494640','#373631','#615b52','#504a43'],light='#746b5d';
 const carved=(color,x,y,z,a,b,d)=>{const o=ell(bear,color,x,y,z,a,b,d);o.userData.softStarterSurface=true;return o;};
 const raw=mesh(new T.CylinderGeometry(.22,.29,.81,9,4),'#393633',0,.43,-.036,bear);raw.name='One-piece carved wooden bear base';
 carved(bark[0],0,.64,0,.293,.393,.231);
 carved(bark[1],0,.894,.062,.269,.204,.235);
 carved(bark[0],.01,.969,.119,.246,.144,.23);
 for(const q of [-1,1]){
  const ear=carved(bark[1],q*.150,1.061,-.066,.089,.077,.063);ear.rotation.z=q*.18;
  carved(bark[3],q*.147,1.057,-.022,.049,.034,.018);
  const shoulder=carved(bark[2],q*.198,.689,.087,.109,.198,.146);shoulder.rotation.z=-q*.44;
  const arm=carved(bark[2],q*.132,.713,.233,.126,.076,.11);arm.rotation.z=q*.08;
  carved(bark[3],q*.105,.681,.31,.086,.042,.033);
  carved('#252322',q*.139,.912,.251,.032,.018,.015);
  carved(bark[4],q*.138,.935,.245,.053,.029,.022);
 }
 carved(light,.008,.88,.306,.121,.064,.127);
 carved(bark[3],.008,.838,.309,.112,.037,.105);
 carved('#302d29',.008,.902,.402,.085,.036,.031);
 carved('#2b2825',.006,.855,.409,.088,.010,.009);
 const groove=new T.CylinderGeometry(.011,.022,1,5);
 for(let i=0;i<48;i++){
  const a=i*2.39996,h=.105+(i%11)*.016,y=.13+(i%19)*.032,profile=.266+(i%7)*.008;
  const o=mesh(groove,bark[i%5],Math.cos(a)*profile,y,Math.sin(a)*profile*.84-.012,bear);
  o.scale.y=h;o.rotation.z=Math.sin(i*1.36)*.29;o.rotation.x=Math.cos(i*2.38)*.22;
 }
 box(.235,.635,.083,'#b6a48c',.017,.353,.272,bear).name='Rough pale side grain welcome plank';
 if(typeof document!=='undefined'){
  const canvas=document.createElement('canvas');canvas.width=104;canvas.height=256;
  const c=canvas.getContext('2d');
  if(c){
   c.fillStyle='#aa987f';c.fillRect(0,0,104,256);
   c.strokeStyle='#8c7c66';c.lineWidth=.9;
   for(let i=0;i<13;i++){
    c.beginPath();c.moveTo(i*8,0);c.bezierCurveTo(i*8+5,79,i*8-5,180,i*8+2,256);c.stroke();
   }
   c.font='bold 29px Georgia';c.textAlign='center';c.textBaseline='middle';
   c.fillStyle='#3a342c';[...'WELCOME'].forEach((ch,i)=>c.fillText(ch,52,20+i*36));
   const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;
   const mark=mesh(new T.PlaneGeometry(.213,.59),new T.MeshBasicMaterial({map:t,toneMapped:false}),.017,.353,.317,bear);
   mark.name='Welcome on the carved bear plaque';mark.userData.softDecal=.64;
  }
 }
 const [u,v]=BEAR_WELCOME_SITE;
 blockers.push([u-2.45,v-2.45,4.9,4.9]);
 return {bear};
}
