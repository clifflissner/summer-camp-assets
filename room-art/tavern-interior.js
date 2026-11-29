// Furnishings only; the game owns the shell, door and movement.
// All positions/collision rectangles are returned in the tavern's local coordinate system.
export function addTavernInterior(T,{mesh,box,cone,ball,cylinder,M,mats,surface},G,{w,h,d,front=d/2}){
 const room=new T.Group();room.name='Tavern market furnishings';G.add(room);
 const sx=w/13,sz=d/6.7,solids=[];
 const B=(a,b,c,x,y,z,m)=>box(a*sx,b,c*sz,x*sx,y,z*sz,m,room);
 const round=new Map();
 const Y=(a,b,c,x,y,z,m)=>{
   const id=[a,b,c].join(':');
   if(!round.has(id))round.set(id,new T.CylinderGeometry(a,b,c,6));
   const o=mesh(round.get(id),m,x*sx,y,z*sz,room);o.scale.set(sx,1,sz);return o;
 };
 const K=(a,b,x,y,z,m,n=6)=>{const o=cone(a,b,x*sx,y,z*sz,m,room,n);o.scale.set(sx,1,sz);return o;};
 const obs=(x,z,w,d)=>solids.push({x:x*sx,z:z*sz,w:w*sx,d:d*sz});
 const oak=M(0x765139),walnut=M(0x4e332c),cedar=M(0xb58453),iron=M(0x514647),clay=M(0xa37558);
 const plum=M(0x68506d),ruby=M(0x925444),offWhite=M(0xc2a781),green=M(0x748858);
 const fruitGeo=new T.IcosahedronGeometry(.115,0);
 const jarGeo=new T.LatheGeometry([[0,0],[.098,0],[.129,.088],[.105,.216],[.064,.264],[.064,.296],[0,.296]].map(([x,y])=>new T.Vector2(x,y)),6);
 const straw=M(0xa58758),woven=M(0x745b3e),bronze=M(0xa66f43),flame=M(0xf9bc6b,0xa95821);
 const bread=M(0xb8884c),crust=M(0x8f6240);
 function produce(x,y,z,i,mat){
   const o=mesh(fruitGeo,mat,x*sx,y,z*sz,room);o.scale.set(1.16,.78,1);
 }
 function basket(x,y,z,fill){
   Y(.26,.20,.22,x,y+.11,z,straw);Y(.265,.265,.045,x,y+.23,z,woven);
   Y(.225,.225,.034,x,y+.235,z,clay);
   for(let i=0;i<3;i++) produce(x+(i-1)*.13,y+.28,z+(i%2)*.11-.05,i,fill[i%fill.length]);
 }
 function jar(x,y,z,p){
   const pot=mesh(jarGeo,p,x*sx,y,z*sz,room);pot.scale.set(sx,1,sz);Y(.075,.075,.037,x,y+.303,z,offWhite);
 }
 function lantern(x,y,z){
   B(.38,.055,.23,x,y-.166,z,iron);B(.31,.27,.23,x,y,z,flame);
   for(const side of [-1,1])B(.034,.31,.035,x+side*.148,y,z+.112,iron);
   B(.39,.065,.29,x,y+.166,z,iron);K(.24,.12,x,y+.255,z,bronze,4);
 }
 function wallLantern(x,y,z){
   B(.22,.33,.085,x,y+.31,z+.03,walnut);B(.075,.072,.25,x,y+.35,z+.16,iron);
   B(.055,.14,.055,x,y+.25,z+.23,iron);lantern(x,y,z+.24);
 }

 // Back counter: warm wooden service ledge, tactile baskets and small pottery.
 const cx=3.70,cz=-1.54,ww=3.76,dd=.76;
 B(ww,.99,dd,cx,.495,cz,walnut);
 B(ww+.17,.14,dd+.19,cx,1.06,cz,cedar);
 B(ww+.04,.12,.09,cx,.14,cz+.378,oak);
 B(ww+.04,.11,.09,cx,.88,cz+.378,oak);
 for(const x of [2.02,3.08,4.32,5.39])B(.079,.67,.065,x,.514,cz+.392,oak);
 for(const x of [2.52,3.73,4.92])B(.54,.38,.04,x,.50,cz+.406,plum);
 obs(cx,cz,ww+.17,dd+.19);
 basket(2.27,1.13,cz+.04,[bread,crust]);
 basket(3.12,1.13,cz+.08,[green,ruby]);
 jar(4.70,1.13,cz,clay);jar(5.08,1.13,cz+.09,ruby);jar(5.34,1.13,cz-.07,green);

 // Back shelves are visually separated from the counter. Goods are ornamental rather than interactable.
 for(const y of [1.55,2.02,2.50])B(3.48,.093,.33,3.67,y,-3.08,oak);
 for(const x of [2.03,5.31])B(.095,1.11,.14,x,2.00,-3.18,walnut);
 for(const [x,y,m] of [[2.25,1.61,plum],[2.64,1.61,green],[3.01,1.61,clay],[4.78,1.61,ruby],[4.44,2.08,green],[4.81,2.08,clay],[3.26,2.56,ruby],[3.57,2.56,plum],[3.86,2.56,green]])jar(x,y,-3.06,m);
 for(const x of [2.56,5.04]){B(.46,.19,.25,x,2.19,-3.06,straw);B(.48,.04,.26,x,2.275,-3.06,woven);}
 wallLantern(1.55,2.37,-3.22);wallLantern(5.78,2.36,-3.22);

 // Wall-only retail fixtures. These are scenery and deliberately have no item IDs.
 const paper=M(0xd5be88),leaf=M(0x89945d),berry=M(0xc16b56),flour=M(0xdacbb2);
 const displayGroup=new T.Group();displayGroup.name='Decorative grocery shelves (not shop stock)';room.add(displayGroup);
 const prior=new Set(room.children);
 for(const bay of [-5.13,-3.30,-1.47,.35]){
   B(1.62,1.84,.12,bay,1.13,-3.20,walnut);
   for(const side of [-1,1])B(.078,1.86,.47,bay+side*.78,1.13,-2.99,oak);
   for(const y of [.26,.82,1.36,1.95])B(1.62,.10,.55,bay,y,-2.94,cedar);
   obs(bay,-2.98,1.62,.57);
   basket(bay-.39,.31,-2.89,[leaf,berry]);basket(bay+.32,.31,-2.89,[bread,crust]);
   for(let i=0;i<3;i++){
     const x=bay+(i-1)*.40;
     if(i===1)jar(x,.87,-2.91,plum);
     else {B(.27,.33,.23,x,1.035,-2.92,i?flour:paper);B(.20,.095,.014,x,1.05,-2.798,i?leaf:ruby);}
     jar(x,1.41,-2.94,[green,clay,ruby][i]);
   }
 }
 for(const z of [-1.32,.15,1.62]){
   B(.14,1.55,1.28,-6.30,1.06,z,walnut);
   for(const y of [.44,.92,1.42])B(.46,.09,1.28,-6.10,y,z,cedar);
   obs(-6.12,z,.48,1.28);
   for(const q of [-.39,0,.39]){
     jar(-6.07,.49,z+q,green);
     B(.19,.28,.26,-6.07,1.10,z+q,paper);B(.014,.084,.20,-5.966,1.13,z+q,berry);
   }
 }
 for(const child of [...room.children])if(!prior.has(child))displayGroup.add(child);
 wallLantern(-.62,2.48,-3.20);

 // Shallow saturated accents carry the market cues without filling the circulation zone.
 B(1.30,.021,2.42,-4.20,.013,1.20,plum);
 for(const s of [-1,1])B(1.21,.025,.056,-4.20,.018,1.20+s*1.12,offWhite);

 B(.32,.32,.45,5.64,.16,2.21,oak);
 B(.40,.024,.46,5.64,.33,2.21,woven);
 basket(5.64,.343,2.21,[green,ruby]);obs(5.64,2.21,.52,.58);

 // Customer interaction remains on the retail side, separate from Lisa.
 const vendor={x:3.55*sx,z:-.53*sz};
 const keeper={x:3.55*sx,z:-2.65*sz};
 obs(3.55,-2.65,.47,.38);
 return {solids,vendor,keeper,counterFront:(cz+(dd+.19)/2)*sz};
}

// Share the same customer-side check between the displayed prompt and activation.
export function atTavernCounter(tavern,x,z){
 if(!tavern.playerWithin)return false;
 const [,depth]=tavern.local(x,z),[vx,vz]=tavern.vendor;
 return depth>tavern.counterFront&&Math.hypot(x-vx,z-vz)<2.30;
}
