// Rounded, low-detail toy fingers. Tested on Zoe in the picker only.
export const ZOE_UMBRELLA_ANCHOR=[.006,-.080,.025];
const mix=(a,b,t)=>a+(b-a)*t;
export function makePickerFingers(T,wrist,skin,side){
 const hand=new T.Group();hand.name='Zoe articulated trial hand';wrist.add(hand);
 const geo=new T.SphereGeometry(1,12,8);
 const palm=new T.Mesh(geo,skin);palm.position.set(.002,-.047,-.003);palm.scale.set(.048,.046,.027);hand.add(palm);
 const down=new T.Vector3(0,1,0),delta=new T.Vector3();
 const digits=Array.from({length:5},(_,i)=>Array.from({length:2},(_,j)=>{
  const mesh=new T.Mesh(geo,skin);mesh.name=i===4?'Zoe rounded pose thumb':'Zoe rounded finger '+i+':'+j;
  hand.add(mesh);return mesh;
 }));
 const point=(a,b,t)=>new T.Vector3(...a.map((n,i)=>mix(n,b[i],t)));
 function shape(curl=0,spread=0){
  for(let i=0;i<5;i++){
   const d=i-1.5,x=d*.020,extra=[.006,0,.003,.013][i]??0;
   const relaxed=i===4?
    [[-side*.033,-.039,.010],[-side*.051,-.058,.023],[-side*.047,-.076,.021]]:
    [[x,-.064,-.005],[x+d*.002*spread,-.092+extra,.005],[x+d*.003*spread,-.122+extra,.010]];
   // The handle runs across X. Four bends close around its Y/Z cross
   // section and the offset thumb supports it from the other side.
   const closed=i===4?
    [[-side*.034,-.034,.011],[-side*.042,-.053,.043],[-side*.025,-.075,.045]]:
    [[x,-.065,-.005],[x,-.106,.017],[x,-.090,.053]];
   // A Zoe-only scale trial. Keep knuckles and the umbrella anchor
   // unchanged; lengthen the far joint along its own motion arc.
   for(const [pose,extension] of [[relaxed,i===4?.009:.015],[closed,i===4?.006:.009]]){
    const a=new T.Vector3(...pose[1]),b=new T.Vector3(...pose[2]);
    pose[2]=b.addScaledVector(b.clone().sub(a).normalize(),extension).toArray();
   }
   for(let j=0;j<2;j++){
    const a=point(relaxed[j],closed[j],curl),b=point(relaxed[j+1],closed[j+1],curl),mesh=digits[i][j];
    delta.copy(b).sub(a);
    mesh.position.copy(a).lerp(b,.5);mesh.quaternion.setFromUnitVectors(down,delta.clone().normalize());
    const r=i===4?.013:i===3?.0098:.0111;
    mesh.scale.set(r*(j?.91:1),delta.length()*.5+r*.56,r*(j?.88:.94));
   }
  }
 }
 shape();
 return {hand,shape};
}
