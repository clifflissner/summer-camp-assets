export const ICE_CUBE_BARE='#947754',ICE_CUBE_CHIPS='#926b48';
export function iceCubeForecourt(T,{stage,world,heightAt,box,mesh,ground,chair,blockers,spec}){
 const [,,u,v,w,h]=spec,mid=v+h/2,start=635,lo=v-9,hi=v+h+14;
 const bark=ground(start,u+w,lo-7,hi+5,14,14,ICE_CUBE_CHIPS,.045,null,4);
 bark.name='Ice Cube wood chips in side gaps';bark.userData.softStarterSurface=true;
 const base=ground(start,u+.15,lo,hi,14,14,ICE_CUBE_BARE,.049,null,5);
 base.name='Ice Cube bare compacted-gravel forecourt';base.userData.softStarterSurface=true;
 const stones=ground(u-23,u+.05,mid+1,hi,10,10,'#99938a',.057,null,6);
 stones.name='Ice Cube pebbled seating pad';stones.userData.softStarterSurface=true;
 const palette=['#68afd4','#6cb5d8','#73b9dd','#64a9ce'];
 const at=(U,V)=>{const [x,z]=world(U,V);return [x,heightAt(x,z)+.056,z];};
 const wb=at(u-9,mid+7.0),bench=new T.Group();
 bench.name='Ice Cube wide blue fan-back bench';bench.position.set(...wb);bench.rotation.y=-Math.PI/2;bench.scale.x=1.52;stage.add(bench);
 for(let i=-4;i<=4;i++){
  const q=box(.098,.70-Math.abs(i)*.016,.062,palette[(i+8)%4],i*.102,.795,-.27,bench);
  q.rotation.x=-.18;q.rotation.z=-i*.063;
 }
 for(let i=0;i<6;i++)box(1.05,.068,.080,palette[i%4],0,.365,-.21+i*.082,bench);
 for(const s of [-1,1]){
  box(.094,.40,.105,palette[0],s*.44,.2,.29,bench);
  box(.095,.40,.11,palette[0],s*.44,.2,-.23,bench);
  box(.085,.23,.09,palette[1],s*.52,.46,.16,bench);
  box(.11,.084,.58,palette[1],s*.515,.60,-.015,bench);
 }
 blockers.push([u-13,mid-.2,8,14.4]);
 for(const [i,[depth,around,yaw]] of [[8.8,22,-1.54],[12,29,-1.96],[18,32,-2.34]].entries()){
  const U=u-depth,V=mid+around;
  const c=chair(stage,...at(U,V),yaw,palette[i+1]);
  c.scale.setScalar(.70);c.name='Ice Cube small blue Adirondack chair';
  blockers.push([U-2,V-2,4,4]);
 }
 // White receptacle with navy hood, tucked between the bench and small chairs.
 const bin=new T.Group();bin.name='Ice Cube white trash can with navy hood';bin.rotation.y=-Math.PI/2;bin.scale.setScalar(1.32);bin.position.set(...at(u-5.8,mid+15.8));stage.add(bin);
 box(.44,.55,.39,'#e8e7e0',0,.275,0,bin);
 for(const q of [-.145,-.048,.048,.145])box(.019,.49,.021,'#d6d8d5',q,.269,.2,bin);
 box(.47,.068,.415,'#355a80',0,.565,0,bin);
 const cap=box(.42,.21,.34,'#264d76',0,.657,-.022,bin);cap.rotation.x=-.14;
 const slot=box(.302,.109,.02,'#25323d',0,.668,.157,bin);slot.rotation.x=-.14;
 blockers.push([u-8.65,mid+12.95,5.7,5.7]);
 // Low timber pad and the blue upright mister from the left side of the photo.
 const postU=u-13.2,postV=v-2.9,[mx,my,mz]=at(postU,postV),mister=new T.Group();
 mister.name='Ice Cube blue misting post';mister.position.set(mx,my+.102,mz);stage.add(mister);
 // A low, grounded rim makes the raised deck read as a separate platform.
 box(1.92,.125,1.699,'#92754e',0,-.104,0,mister).name='Ice Cube mister platform raised timber skirt';
 for(let j=0;j<13;j++)
  box(1.92,.047,.128,['#b2925b','#bb9e6c','#c0a674'][j%3],0,-.026,(j-6)*.131,mister);
 const pipe=(rx,rb,h,y,c)=>mesh(new T.CylinderGeometry(rx,rb,h,18),c,0,y,0,mister);
 pipe(.15,.17,.044,.018,'#376caf');pipe(.096,.099,2.1,1.066,'#3067b5');
 pipe(.24,.143,.11,2.087,'#376eaf');pipe(.254,.237,.048,2.151,'#23589f');
 pipe(.211,.211,.022,2.183,'#7192b8');
 for(let j=0;j<6;j++){
  const a=j*Math.PI/3;
  mesh(new T.SphereGeometry(.015,7,4),'#b4c5c9',.232*Math.cos(a),2.133,.232*Math.sin(a),mister);
 }
 blockers.push([postU-1.25,postV-1.25,2.5,2.5]);
 // Narrow edge strips mark the transition from the rock bed to packed dirt.
 const [ax,ay,az]=at(u-23,(mid+1+hi)/2);
 box(.064,.041,(hi-mid-1)*.12,'#76664f',ax,ay+.012,az);
 const [bx,by,bz]=at(u-11.5,mid+1);
 box(23*.12,.041,.063,'#76664f',bx,by+.012,bz);
}
