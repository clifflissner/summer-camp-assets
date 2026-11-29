// Separate photo-matched waterfront bench swing, not the playground set.
export function makeWaterfrontSwing(T,{stage,world,heightAt,mesh,box,u,v,yaw=0}){
 const root=new T.Group(),[x,z]=world(u,v);root.position.set(x,heightAt(x,z),z);root.rotation.y=yaw;root.name='Honey cedar waterfront bench swing';stage.add(root);
 const honey=['#c18a54','#bc8251','#d19859','#b67944'],iron='#696f67';
 function beam(a,b,w,color,h=w,round=true){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),d=end.clone().sub(start);
  const g=round?new T.CylinderGeometry(w/2,w*.51,d.length(),12):new T.BoxGeometry(w,d.length(),h);
  const o=mesh(g,color,...start.lerp(end,.5).toArray(),root);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;
 }
 for(const side of [-1,1]){
  for(const edge of [-1,1])beam([1.19*side,-.025,edge*.65],[.983*side,2.06,edge*.091],.150,honey[edge>0?0:1]);
  beam([1.136*side,.82,-.425],[1.136*side,.82,.425],.092,honey[1]);
  beam([.45*side,1.94,-.026],[1.09*side,1.49,.10],.104,honey[3]);
 }
 const top=beam([-1.137,2.10,0],[1.137,2.10,0],.205,honey[2]);top.name='Cedar log crossbeam';
 for(const side of [-1,1]){
  beam([side*.76,1.985,-.008],[side*.779,.68,.32],.020,iron);
  beam([side*.76,1.985,-.008],[side*.78,.91,-.255],.020,iron);
  beam([side*.805,.70,-.25],[side*.805,.68,.39],.11,honey[2]);
  beam([side*.838,.98,-.282],[side*.838,.96,.28],.109,honey[0]);
  beam([side*.838,.68,.275],[side*.838,.96,.259],.084,honey[1]);
 }
 for(let i=0;i<5;i++)box(1.54,.058,.107,honey[i%4],0,.704,-.20+i*.117,root);
 for(let i=0;i<12;i++){
  const q=i/11*2-1,h=.51+.10*(1-q*q);
  const l=box(.104,h,.046,honey[(i+1)%4],q*.727,.808+h/2,-.228-h*.090,root);l.rotation.x=-.13;
  mesh(new T.SphereGeometry(.053,10,6),honey[(i+1)%4],l.position.x,.808+h-.023,l.position.z-.028,root).scale.set(.95,1,.38);
 }
 return root;
}
