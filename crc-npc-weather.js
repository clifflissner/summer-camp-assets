import * as T from 'three';
import {world,BUILDINGS,porchPlan,gearPlan} from './layout.js?v=203';

export const RAIN_REACTIONS=Object.freeze(['umbrella','coat','cover','coat','umbrella','cover','umbrella']);
export function npcRainStrength(state){
 const kind=typeof state==='string'?state:state?.phase??state?.kind??state?.mode??state?.type??state?.id;
 if(typeof state?.intensity==='number')return Math.max(0,Math.min(1,state.intensity));
 if(typeof state?.strength==='number')return Math.max(0,Math.min(1,state.strength));
 if(kind==='rain'||kind==='storm'||kind==='thunderstorm'||state?.raining)return 1;
 return typeof state?.rain==='number'?Math.max(0,Math.min(1,state.rain)):0;
}
const by=id=>BUILDINGS.find(b=>b[0]===id);
const gold=by('gold'),witch=by('witch'),theater=by('theater');
const gear=gearPlan();
const coverSpecs=[
 ['Gold Center portico',[gold[2]+gold[4]/2-10,gold[3]+gold[5]+10]],
 ['Chippewa Gear porch',[gear.door[0]-8,gear.door[1]+6]],
 ['Tavern eave south bay',[witch[2]-4.25,witch[3]+witch[5]*.31]],
 ['Tavern eave north bay',[witch[2]-4.25,witch[3]+witch[5]*.68]],
 ['Campus Store roof',porchPlan(by('campus'),-.03,.83)],
 ['Little Theater marquee',[theater[2]-5.4,theater[3]+theater[5]*.30]],
 ['Little Theater marquee north end',[theater[2]-5.4,theater[3]+theater[5]*.68]]
];
export const CRC_RAIN_COVER=Object.freeze(coverSpecs.map(([name,uv])=>Object.freeze({name,x:world(...uv)[0],z:world(...uv)[1]})));

const delta=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function clearLeg(a,b,canStand,canStep){
 const n=Math.max(1,Math.ceil(delta(a,b)/.15));let from=a;
 for(let i=1;i<=n;i++){
  const x=a.x+(b.x-a.x)*i/n,z=a.z+(b.z-a.z)*i/n;
  if(!canStand(x,z)||!canStep(x,z,from.x,from.z))return false;
  from={x,z};
 }
 return true;
}
// Bounded one-shot route search. Try direct paths first; detour around trees,
// fences, and building colliders with local A*, then smooth only clear legs.
export function rainRoute(from,goals,canStand,canStep,maxRange=35){
 const eligible=goals.filter(g=>delta(from,g)<=maxRange&&canStand(g.x,g.z)).sort((a,b)=>delta(from,a)-delta(from,b));
 if(!eligible.length)return null;
 const target=eligible.slice(0,3),grid=.68,neighbors=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];
 const h=n=>Math.min(...target.map(g=>delta(n,g)));
 const root={...from,i:0,j:0,cost:0,score:h(from),prev:null},open=[root],known=new Map([['0,0',root]]);
 const direct=target.find(g=>clearLeg(from,g,canStand,canStep));
 if(direct&&delta(from,direct)<=delta(from,target[0])+1.2)return {target:direct,points:[direct]};
 for(let tries=0;open.length&&tries<1450;tries++){
  let best=0;for(let i=1;i<open.length;i++)if(open[i].score<open[best].score)best=i;
  const [a]=open.splice(best,1);if(known.get(a.i+','+a.j)!==a)continue;
  const found=target.find(g=>delta(a,g)<1.2&&clearLeg(a,g,canStand,canStep));
  if(found){
   const path=[found];for(let p=a;p.prev;p=p.prev)path.unshift(p);
   const points=[];let source=from,at=0;
   while(at<path.length){let next=at;for(let j=at+1;j<path.length;j++)if(clearLeg(source,path[j],canStand,canStep))next=j;
    source=path[next];points.push(source);at=next+1;
   }
   return {target:found,points};
  }
  for(const [di,dj] of neighbors){
   const i=a.i+di,j=a.j+dj,x=from.x+i*grid,z=from.z+j*grid,key=i+','+j;
   if(Math.hypot(i,j)*grid>maxRange)continue;
   const cost=a.cost+grid*Math.hypot(di,dj),b={i,j,x,z,cost,prev:a};
   if((known.get(key)?.cost??Infinity)<=cost||!clearLeg(a,b,canStand,canStep))continue;
   b.score=cost+h(b);known.set(key,b);open.push(b);
  }
 }
 return direct?{target:direct,points:[direct]}:null;
}

const palette=[0xca6762,0x638bb5,0xe3ad53,0xe8af64,0xa170b2,0x608c78,0x6e9c9a];
const colors=palette.map(c=>new T.MeshStandardMaterial({color:c,roughness:.44,side:T.DoubleSide}));
const seam=new T.MeshStandardMaterial({color:0x513f55,roughness:.54});
const rubber=new T.MeshStandardMaterial({color:0x63506b,roughness:.66});
const shaft=new T.CylinderGeometry(.012,.012,1,6);
const handle=new T.CapsuleGeometry(.019,.078,2,6);
const snap=new T.SphereGeometry(.016,6,4);
const peak=new T.SphereGeometry(.032,8,5);
const trim=new T.BoxGeometry(.028,.60,.028);
const pocket=new T.SphereGeometry(1,10,6);
const hood=new T.SphereGeometry(1,12,8);
const zip=new T.MeshStandardMaterial({color:0xefe0a9,roughness:.55});
const coatGeometry=new T.LatheGeometry([
 [0,.59],[.285,.60],[.305,.63],[.309,.73],[.312,.87],[.289,.96],[0,.963]
].map(([x,y])=>new T.Vector2(x,y)),12);
const canopy=(()=>{
 const v=[],norm=[],ind=[],g=new T.BufferGeometry(),s=8,k=3;
 for(let i=0;i<s;i++)for(let j=0;j<=k;j++)for(const side of [0,1]){
  const a=(i+side)*Math.PI*2/s,r=[.015,.25,.48,.65][j],y=[.33,.31,.20,.023][j];
  v.push(Math.cos(a)*r,y,Math.sin(a)*r);norm.push(Math.cos(a)*.42,.90,Math.sin(a)*.42);
 }
 for(let i=0;i<s;i++){const start=ind.length,base=i*(k+1)*2;for(let j=0;j<k;j++){const a=base+j*2;ind.push(a,a+1,a+2,a+1,a+3,a+2);}
  g.addGroup(start,ind.length-start,i%2);
 }
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setIndex(ind);return g;
})();
const panelIndices=[];for(const group of canopy.groups)if(group.materialIndex===1)
  for(let j=group.start;j<group.start+group.count;j++)panelIndices.push(canopy.index.getX(j));
 const panel=canopy.clone();panel.clearGroups();panel.setIndex(panelIndices);

const materials=palette.map((_,i)=>[colors[i],new T.MeshStandardMaterial({color:new T.Color(palette[i]).lerp(new T.Color(0xffe6a6),.25),roughness:.44,side:T.DoubleSide})]);

const add=(p,g,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{
 const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=false;o.receiveShadow=true;p.add(o);return o;
};
function makeUmbrella(root,i){
 const wrists=[];root.traverse(o=>{if(o.name==='Trailing wrist')wrists.push(o);});
 const wrist=wrists[1]??wrists[0],fore=wrist?.parent,arm=fore?.parent;
 const g=new T.Group();g.name='Storm umbrella';root.add(g);g.visible=false;
 const dome=new T.Group();g.add(dome);
 // Canvas cannot read multi-material indexed groups. Two indexed skin
 // geometries are shared and preserve alternating panels in either viewer.
 add(dome,canopy,materials[i][0]);
 const accent=add(dome,panel,materials[i][1]);accent.position.y=.004;
 dome.position.y=1.05;
 add(g,shaft,seam,0,.56,0,1,1.15,1);add(g,handle,rubber,.018,-.039,0);
 add(dome,peak,seam,0,.342,0);
 for(let k=0;k<8;k++){const a=k*Math.PI/4;add(dome,snap,seam,.65*Math.cos(a),.022,.65*Math.sin(a));}
 const grip=new T.Vector3(),handPoint=new T.Vector3(.004,-.052,.016);
 return {root:g,dome,arm,fore,wrist,grip,handPoint};
}
function makeCoat(root,i,tints){
 const torso=root.getObjectByName('Camper torso');
 const visible=new T.Group();visible.name='Storm raincoat hem and fasteners';torso.add(visible);visible.visible=false;
 const cloth=colors[i],shade=materials[i][1],sources=new Map();
 torso.traverse(o=>{
  if(!o.isMesh||!o.material?.color)return;
  const c=o.material.color.getHex();
  if(c===tints[0]||c===tints[1])sources.set(o,{dry:o.material,wet:c===tints[0]?cloth:shade});
 });
 add(visible,coatGeometry,cloth).scale.z=.76;
 add(visible,hood,cloth,0,1.335,-.145,.176,.128,.076);
 add(visible,hood,shade,0,1.414,-.133,.119,.039,.045);
 add(visible,trim,shade,0,.99,.244,.60,1.15,.39);
 for(const y of [.76,.87,.99,1.11,1.24])add(visible,snap,zip,0,y,.251);
 for(const s of [-1,1]){
  const p=add(visible,pocket,shade,.151*s,.876,.209,.10,.058,.028);
  p.rotation.z=-s*.22;
 }
 return {root:visible,sources};
}
export function applyNpcWeatherArt(actor,time,dt){
 let {root}=actor.rig;
 const w=actor.rainArt??={fold:0,umbrella:null,coat:null,coatOn:false};
 const umbrella=actor.rainMode==='umbrella',coat=actor.rainMode==='coat';
 if(umbrella&&!w.umbrella)w.umbrella=makeUmbrella(root,actor.i);
 if(coat&&!w.coat)w.coat=makeCoat(root,actor.i,actor.spec.tints);
 if(w.coat&&w.coatOn!==coat){
  w.coatOn=coat;w.coat.root.visible=coat;
  for(const [mesh,{dry,wet}] of w.coat.sources)mesh.material=coat?wet:dry;
 }
 if(!w.umbrella)return;
 const a=w.umbrella;
 w.fold+=((umbrella?1:0)-w.fold)*(1-Math.exp(-Math.max(0,dt)*10));
 a.root.visible=w.fold>.04;
 if(!a.root.visible)return;
 if(a.arm&&a.fore){
  a.arm.rotation.x=T.MathUtils.lerp(a.arm.rotation.x,-.42,w.fold);
  a.arm.rotation.y=T.MathUtils.lerp(a.arm.rotation.y,-.11,w.fold);
  a.fore.rotation.x=T.MathUtils.lerp(a.fore.rotation.x,-1.45,w.fold);
  a.wrist.localToWorld(a.grip.copy(a.handPoint));root.worldToLocal(a.grip);
  a.root.position.copy(a.grip);
 }else a.root.position.set(.32,1.20,.20);
 a.root.rotation.z=-.09+Math.sin(time*1.40+actor.i)*.025;
 a.dome.scale.set(Math.max(.04,w.fold),.30+.70*w.fold,Math.max(.04,w.fold));
}
