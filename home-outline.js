import {shoreCabinSpec} from './north-details.js';
export const isPlayerLot=home=>home[1].includes('$');
// Leave the four waterfront originals visible anywhere in the Camp view.
// Realm and the other sale lots keep the existing local preview radius.
export const lotOutlineVisible=(mode,shore,distance)=>mode==='camp'&&shore||distance<56;
// Only images with a confirmed numbered lot are allowed to drive unique art.
// #3's A-frame sightline is context, not a picture of #3's own facade.
export const SHORE_ART=Object.freeze({
 'shore-1':Object.freeze({style:'long-low',H:2.57,roof:.96,eave:.24,evidence:Object.freeze(['153C78DA-CD7B-45F1-8A0D-EAA350450609.jpeg'])}),
 'shore-2':Object.freeze({style:'long-deep-eave',H:2.52,roof:1.17,eave:.38,evidence:Object.freeze(['IMG_6762.jpeg'])}),
 'shore-4':Object.freeze({style:'north-cross-gable',H:2.64,roof:1.25,eave:.28,evidence:Object.freeze(['IMG_7243.jpeg','IMG_3781.jpeg'])}),
});
export function outlinedHouse(home,scale){
 if(!isPlayerLot(home))return null;
 const shore=home[0].startsWith('shore-'),mansion=home[1].includes('$$$$'),spec=shore?shoreCabinSpec(home):null;
 const [,,u,v,w,d,face]=home;
 const art=SHORE_ART[home[0]];
 const plan=spec?spec.slice(2,6):[u+w*.15,v+d*.14,w*.69,d*.70];
 const side=face==='w'||face==='e',W=(side?plan[3]:plan[2])*scale,D=(side?plan[2]:plan[3])*scale;
 return {plan,face,W,D,H:art?.H??(shore?2.65:mansion?4.15:w<30?1.72:2.69),roof:art?.roof??(shore?.98:mansion?1.66:Math.min(1.17,W*.37)),porch:shore,sideDeck:home[0]==='shore-4',...(art?{art}:null)};
}
// Match the cabin gable, eaves, front door/window bounds and veranda from the model plan.
export function houseOutlineEdges(plan){
 const {W,D,H,roof,porch,sideDeck,art}=plan;
 if(art)return shoreOutlineEdges(plan);
 const pts=[],w=W/2,d=D/2,foot=.07;
 const edge=(a,b)=>pts.push([a,b]);
 const rect=(x,y,z,l,h)=>{const a=[x-l/2,y,z],b=[x+l/2,y,z],c=[x+l/2,y+h,z],d=[x-l/2,y+h,z];edge(a,b);edge(b,c);edge(c,d);edge(d,a);};
 for(const a of [-w,w]){
  edge([a,foot,-d],[a,foot,d]);edge([a,H,-d],[a,H,d]);
  for(const b of [-d,d])edge([a,foot,b],[a,H,b]);
 }
 for(const b of [-d,d]){
  edge([-w,foot,b],[w,foot,b]);edge([-w,H,b],[w,H,b]);
  edge([-w,H,b],[0,H+roof,b]);edge([0,H+roof,b],[w,H,b]);
 }
 edge([0,H+roof,-d],[0,H+roof,d]);
 const glass=d+.016,door=Math.min(W*.25,1.55),win=Math.min(W*.20,1.32);
 rect(0,foot,glass,door,Math.min(H*.82,2.14));
 for(const k of [-1,1])rect(k*W*.30,H*.30,glass,win,H*.36);
 if(porch){
  const a=W*.42,b=d+.93,p=.16;
  edge([-a,p,d],[-a,p,b]);edge([-a,p,b],[a,p,b]);edge([a,p,b],[a,p,d]);
  for(const s of [-1,1])edge([a*s,p,b],[a*s,.85,b]);
 }
 if(sideDeck){
  // A lake-facing cabin has world north along +local X and east along +local Z.
  // Keep the near-corner platform inside the parcel; no solid geometry on a sale outline.
  const a=w-3.9,b=w+.08,c=d+2.15,p=.18;
  edge([a,p,d],[a,p,c]);edge([a,p,c],[b,p,c]);edge([b,p,c],[b,p,d]);edge([b,p,d],[a,p,d]);
  for(const x of [a,b])edge([x,p,c],[x,.94,c]);
  edge([a,.94,c],[b,.94,c]);
 }
 return pts;
}

// All exterior lines are parcel-local; for these original lakeshore homes
// +X is true north and +Z is true east. 'detail' lines use a finer ghost stroke
// than the structural envelope; no filled faces or gameplay surfaces exist.
function shoreOutlineEdges({W,D,H,roof,art,sideDeck}){
 const edges=[],w=W/2,d=D/2,foot=.07,e=art.eave,roofTop=H+roof;
 const edge=(a,b,kind='outline')=>edges.push([a,b,kind]);
 const strip=(shape,y)=>shape.forEach(([x,z],i)=>{
  const [a,b]=shape[(i+1)%shape.length];edge([x,y,z],[a,y,b]);
 });
 const boxProfile=shape=>{strip(shape,foot);strip(shape,H);for(const [x,z] of shape)edge([x,foot,z],[x,H,z]);};
 const vent=(x,z,y)=>{
  rectX(x,z,y,.36,.36);edge([x,y+.12,z-.18],[x,y+.12,z+.18],'detail');edge([x,y+.24,z-.18],[x,y+.24,z+.18],'detail');
 };
 const rectZ=(x,z,y,width,height,cols=1,rows=1)=>{
  const L=x-width/2,R=x+width/2,T=y+height;
  edge([L,y,z],[R,y,z],'detail');edge([R,y,z],[R,T,z],'detail');edge([R,T,z],[L,T,z],'detail');edge([L,T,z],[L,y,z],'detail');
  for(let j=1;j<cols;j++){const a=L+width*j/cols;edge([a,y,z],[a,T,z],'detail');}
  for(let j=1;j<rows;j++){const a=y+height*j/rows;edge([L,a,z],[R,a,z],'detail');}
 };
 const rectX=(x,z,y,width,height,rows=1)=>{
  const L=z-width/2,R=z+width/2,T=y+height;
  edge([x,y,L],[x,y,R],'detail');edge([x,y,R],[x,T,R],'detail');edge([x,T,R],[x,T,L],'detail');edge([x,T,L],[x,y,L],'detail');
  for(let j=1;j<rows;j++){const a=y+height*j/rows;edge([x,a,L],[x,a,R],'detail');}
 };
 const gableEnd=(x,zlo,zhi,ztop,side=true)=>{
  edge([x,H,zlo],[x,roofTop,ztop]);edge([x,roofTop,ztop],[x,H,zhi]);
  if(side)edge([x,H,zlo],[x,H,zhi]);
 };
 const porch=()=>{
  // Retain the older, unresolved east-side preview apron on #1/#2 as a
  // placeholder. The confirmed photos show their inland walls, not this side.
  const a=w*.84,z=d+.93,p=.16;
  edge([-a,p,d],[-a,p,z]);edge([-a,p,z],[a,p,z]);edge([a,p,z],[a,p,d]);
  for(const s of [-1,1])edge([s*a,p,z],[s*a,.85,z],'detail');
 };
 if(!sideDeck){
  boxProfile([[-w,-d],[w,-d],[w,d],[-w,d]]);
  const over=w+e,finish=d+e,deep=art.style==='long-deep-eave';
  for(const k of [-1,1])gableEnd(k*over,-finish,finish,0);
  edge([-over,roofTop,0],[over,roofTop,0]);
  for(const k of [-1,1])edge([-over,H,k*finish],[over,H,k*finish]);
  const inland=-d-.022,lake=d+.022;
  // Documented inland view: slender sash, white service door and paired bay.
  // Never use an unnumbered neighbor's screenshot to assign a lake-side door.
  rectZ(W*(deep?.16:.10),inland,foot,.87,2.07,1,2);
  rectZ(W*.35,inland,.90,.68,1.04,1,2);
  rectZ(-W*.25,inland,.79,1.29,1.21,2,2);
  rectX((deep?-1:1)*(w+.020),d*.18,.87,.69,1.14,2);
  if(deep){
   vent(-w-.028,0,H+.23);
   for(const x of [-w+.39,-w*.61,-w*.23,w*.18,w*.56,w-.35])edge([x,H,-d],[x,H-.075,-finish],'detail');
   // Short skirt of the photographed covered entry, not a guessed full deck.
   const a=-w*.045,b=w*.54,z=-d-.65,p=.11;
   edge([a,p,-d],[a,p,z],'detail');edge([a,p,z],[b,p,z],'detail');edge([b,p,z],[b,p,-d],'detail');
  }
  rectZ(0,lake,foot,Math.min(W*.25,1.55),Math.min(H*.82,2.14));
  for(const k of [-1,1])rectZ(k*W*.30,lake,H*.30,Math.min(W*.20,1.32),H*.36);
  porch();return edges;
 }

 // IMG_7243: broad lake-facing roof and inland cross-gable over a genuine
 // inside corner. The existing parcel rectangle, center, and facing stay put.
 const cut=w*.18,recess=-d*.28,center=(d+recess)/2,mx=(w+cut)/2;
 boxProfile([[-w,recess],[cut,recess],[cut,-d],[w,-d],[w,d],[-w,d]]);
 const over=w+e,back=recess-e,fore=d+e,wingBack=-d-e;
 gableEnd(-over,back,fore,center);
 // Only the exposed south and lake slopes get edges; not a second false
 // gable line through the visible wing. The north roof outline turns inland.
 gableEnd(over,back,fore,center,false);
 edge([-over,roofTop,center],[over,roofTop,center]);
 edge([-over,H,fore],[over,H,fore]);edge([-over,H,back],[cut-e,H,back]);
 edge([cut-e,H,wingBack],[mx,roofTop,wingBack]);edge([mx,roofTop,wingBack],[over,H,wingBack]);
 edge([cut-e,H,wingBack],[over,H,wingBack]);
 edge([mx,roofTop,wingBack],[mx,roofTop,center]);
 edge([cut-e,H,wingBack],[cut-e,H,back]);edge([over,H,wingBack],[over,H,back]);
 edge([cut-e,H,back],[mx,roofTop,center]);
 // Inland recess: narrow return door and sash appear in the actual photo.
 rectZ(w*.65,-d-.025,.76,.77,1.14,1,2);
 rectX(cut-.022,-d*.76,foot,.78,2.11,2);
 rectX(cut-.022,-d*.46,.83,.76,1.04,2);
 for(const x of [-w*.71,-w*.24])rectZ(x,recess-.018,.83,.97,1.15,1,2);
 // IMG_3781: narrow-to-wide hierarchy of sash bays, central glazed threshold
 // and broad boards on the approved north/east deck corner. No staircase or
 // furnishings inferred on this side, and the outline itself is not walkable.
 const lake=d+.024,door=w*.32;
 rectZ(door,lake,.19,1.02,2.12,1,3);
 for(const [x,width,h,cols] of [[-w*.79,.69,1.28,1],[-w*.47,1.44,1.40,2],[-w*.09,1.57,1.42,3],[w*.57,.83,1.29,1],[w*.83,.96,1.40,1]])rectZ(x,lake,.73,width,h,cols,2);
 const a=-w*.03,b=w+.08,z=d+2.15,p=.18;
 edge([a,p,d],[a,p,z]);edge([a,p,z],[b,p,z]);edge([b,p,z],[b,p,d]);edge([b,p,d],[a,p,d]);
 for(const x of [a,a+(b-a)/3,a+2*(b-a)/3,b])edge([x,p,z],[x,.95,z],'detail');
 for(const h of [.47,.95]){edge([a,h,z],[b,h,z],'detail');edge([a,h,d+.12],[a,h,z],'detail');}
 for(const x of [a+.12,b-.16])edge([x,foot,z-.13],[x,p,z-.13],'detail');
 return edges;
}
