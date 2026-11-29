import {GARDEN_CENTER} from './circle-garden.js';
// Foreground and canopy spacing drawn from authenticated downhill references.
export const CIRCLE_FLAGSTONE='#838988',CIRCLE_DOWNHILL_PAVING='#737a78';
const TREE_SITES=Object.freeze([
 [...GARDEN_CENTER,21.8,'red-pine'],
 [515,377,14.6,'deciduous'], [312,291,22.2,'red-pine'], [322,219,22.6,'red-pine'],
 [194,205,12.3,'dev-spruce'],
 [69,225,24.3,'red-pine'],
 [54,98,21.8,'white-pine'],
 // The southwest photo pins this evergreen to the outer slab edge past the last west window.
 [282.7,36.8,10.65,'dev-spruce-sw']
]);
export const DOWNHILL_TREES=Object.freeze(TREE_SITES.filter(([u,v])=>!(u===54&&v===98)&&!(u===515&&v===377)));
export function mountDownhillTrees(T,{stage,world,heightAt,mesh,blockers}){
 const crown=new T.IcosahedronGeometry(1,1),up=new T.Vector3(0,1,0);
 const palettes={deciduous:['#60784a','#5b7048','#6d8050'],'red-pine':['#405c42','#3c523c','#4c6847'],'white-pine':['#3a553e','#466246','#4e6b48']};
 const limb=(g,a,b,r0,r1,bark)=>{
  const start=new T.Vector3(...a),d=new T.Vector3(...b).sub(start);
  const o=mesh(new T.CylinderGeometry(r1,r0,d.length()+.035,7),bark,...start.addScaledVector(d,.5).toArray(),g);o.quaternion.setFromUnitVectors(up,d.normalize());o.userData.softStarterSurface=true;return o;
 };
 for(const tree of DOWNHILL_TREES){
  const [u,v,h,type]=tree,slot=TREE_SITES.indexOf(tree);
  const i=slot+(slot>=1?3:0)+(slot>=3?1:0)+(slot>=5?2:0); // Retain the established shapes of every remaining tree.
  const [x,z]=world(u,v),g=new T.Group(),decid=type==='deciduous',southwest=type==='dev-spruce-sw',spruce=type==='dev-spruce'||southwest;
  const r=southwest?.168:spruce?.215:decid?.40:.30+(i%3)*.042;
  g.name=southwest?'Southwest house evergreen at the photo-confirmed slab edge':spruce?'Existing north house spruce with low branches':decid?'Downhill left shade tree':'Tall shoreline '+type;g.position.set(x,heightAt(x,z),z);stage.add(g);
  const bark=spruce?'#766f60':type==='red-pine'?'#735d47':'#605951',shade=spruce?['#3d513c','#465c47','#53644e']:palettes[type];
  limb(g,[0,-.08,0],[.10,h*.42,.04],r,r*.77,bark);limb(g,[.10,h*.42,.04],[.16,h*.79,-.14],r*.78,r*.45,bark);limb(g,[.16,h*.79,-.14],[.22,h,.018],r*.46,.025,bark);
  if(spruce){
   const pitches=[[],[],[],[]],greens=southwest?['#3c4a3b','#465c47','#4d634e','#536852']:['#374b3a','#425745','#49604b','#546851'];
   // Long irregular boughs with smaller drooping sprays and needle tips.
   // Thin angular sprays leave holes through the crown like the photo.
   const P=(x,y,z)=>new T.Vector3(x,y,z);
   const tri=(list,a,b,c)=>list.push(...a.toArray(),...b.toArray(),...c.toArray());
   function spray(mid,d,length,w,j){
    const side=P(-d.z,.04,d.x).normalize(),tip=mid.clone().addScaledVector(d,length);
    const ridge=mid.clone().lerp(tip,.48).add(P(0,w*.42,0));
    const out=pitches[j%greens.length];
    for(let f=0;f<7;f++){
     const t=.06+f*.114,root=mid.clone().lerp(tip,t),l=w*(1-t*.81);
     for(const sign of [-1,1]){
      const edge=root.clone().addScaledVector(side,sign*l).addScaledVector(d,length*.17);
      edge.y-=l*.75*(.56+.44*Math.sin(f*1.76+j)**2);
      const jaw=root.clone().addScaledVector(d,length*.21);
      tri(out,root.clone().lerp(ridge,.21),edge,jaw);
      const fringe=edge.clone().addScaledVector(d,length*.06).addScaledVector(side,sign*l*.14);
      fringe.y-=.09;
      tri(out,root,edge,fringe);
     }
    }
   }
   for(let k=0;k<47;k++){
    const t=k/46,y=2.42+(h-2.50)*t+.12*Math.sin(k*1.3),theta=k*2.399+.27;
    const length=(southwest?.75:1)*(2.95-2.55*t)*(1+.26*Math.sin(k*1.37)**2),dx=Math.cos(theta),dz=Math.sin(theta);
    const start=P(.045,y+.14,0),mid=P(dx*length*.53,y+.06,dz*length*.53);
    const end=P(dx*length,y-.29-.16*Math.cos(k*1.82),dz*length);
    for(const [f,a,b] of [[0,start,mid],[1,mid,end]])limb(g,a.toArray(),b.toArray(),(.037-f*.012)*(1-.57*t),.009,bark);
    for(let j=1;j<=(southwest?5:7);j++){
     const f=.17+j*.100,root=f<.53?start.clone().lerp(mid,f/.53):mid.clone().lerp(end,(f-.53)/.47);
     for(const side of [-1,1]){
      const angle=theta+side*(.46+.36*Math.sin(j*2.41+k)**2),dir=P(Math.cos(angle),-.18-.18*t,Math.sin(angle));
      spray(root,dir,length*(.23+.24*(1-f)),.16+.11*(1-t),(k+j+(side+1))%4);
     }
    }
   }
   for(const [i,coords] of pitches.entries()){
    const shape=new T.BufferGeometry();
    shape.setAttribute('position',new T.Float32BufferAttribute(coords,3));shape.computeVertexNormals();
    const needles=new T.MeshStandardMaterial({color:greens[i],roughness:1,side:T.DoubleSide});
    const o=mesh(shape,needles,0,0,0,g);o.name='Drooping spruce needle sprays';o.userData.softSurfaceSeam=.18;
   }
   const pad=(r+.12)/.12;blockers.push([u-pad,v-pad,pad*2,pad*2]);continue;
  }
  for(let k=0;k<(decid?8:11);k++){
   const theta=k*2.399+i*.42,d=decid?(1.73+(k%4)*.46):(1.5+(k%3)*.48)*(1.10-k*.025);
   const c=Math.cos(theta),s=Math.sin(theta),y=h*((decid?.59:type==='white-pine'?.66:.72)+k*(decid?.041:.024));
   const rise=decid?1.20+(k%4)*.35:.69+(k%3)*.48;
   limb(g,[.13,y,0],[d*c,y+rise*.70,d*s],r*.42*(1-k*.047),.027,bark);
   for(let m=0;m<(decid?3:2);m++){
    const f=.63+m*.25,p=mesh(crown,shade[(i+m+k)%3],c*d*f,y+rise*.74+m*.26,s*d*f,g);
    p.scale.set((decid?1.53:1.19)-m*.14,decid?1.18:.47+m*.10,(decid?1.7:1.18)-m*.17);
    p.rotation.y=theta+m*.37;p.userData.softStarterSurface=true;
   }
  }
  const top=mesh(crown,shade[1],.20,h-.21,-.11,g);top.scale.set(decid?1.36:.95,decid?1.39:.66,decid?1.21:.89);
  const pad=(r+.12)/.12;
  blockers.push([u-pad,v-pad,pad*2,pad*2]);
 }
}
