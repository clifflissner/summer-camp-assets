// One quiet, non-solid visual language for sale lots and journal previews.
export const BLUEPRINT_COLORS=Object.freeze({
 ready:Object.freeze({frame:'#a5e3dc',detail:'#6bb7b8'}),
 blocked:Object.freeze({frame:'#ff806f',detail:'#f3a28d'})
});
export function makeBlueprint(T,parent,edges){
 const material=(color,opacity)=>new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,toneMapped:false});
 const frame=material(BLUEPRINT_COLORS.ready.frame,.75),detail=material(BLUEPRINT_COLORS.ready.detail,.63);
 const up=new T.Vector3(0,1,0);
 for(const [a,b,kind] of edges){
  const from=new T.Vector3(...a),delta=new T.Vector3(...b).sub(from),len=delta.length();
  if(len<.005)continue;
  const fine=kind==='detail',r=fine?.032:.048;
  const edge=new T.Mesh(new T.CylinderGeometry(r,r,len-.003,6),fine?detail:frame);
  edge.userData.softGlass=true;edge.userData.softStarterSurface=true;
  edge.position.copy(from).addScaledVector(delta,.5);edge.quaternion.setFromUnitVectors(up,delta.normalize());
  edge.renderOrder=6;parent.add(edge);
 }
 let allowed=true;
 return {setAllowed(value){
  const next=Boolean(value);if(next===allowed)return;
  allowed=next;const colors=allowed?BLUEPRINT_COLORS.ready:BLUEPRINT_COLORS.blocked;
  frame.color.set(colors.frame);detail.color.set(colors.detail);
 }};
}
export function woodlandCabinEdges(size){
 const w=size*.5,e=.115,base=.07,H=1.91,roof=H+H*.49;
 const edges=[],line=(a,b,kind)=>edges.push([a,b,kind]);
 for(const s of [-1,1]){
  const x=s*w,z=s*w;
  line([x,base,-w],[x,base,w]);line([-w,base,z],[w,base,z]);
  line([x,H,-w],[x,H,w]);line([-w,H,z],[w,H,z]);
  for(const q of [-w,w])line([x,base,q],[x,H,q]);
  line([-w-e,H,z],[0,roof,z]);line([0,roof,z],[w+e,H,z]);
  line([s*.60,base,w+.001],[s*.60,1.73,w+.001],'detail');
 }
 line([0,roof,-w],[0,roof,w]);
 line([-.60,1.73,w+.001],[.60,1.73,w+.001],'detail');
 return edges;
}
