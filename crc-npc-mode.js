// Mode costumes fit the same camper rig and keep its walking animation.
const roles={
 Rowan:['Counselor','Village guide'],Piper:['Camper','Herb gatherer'],Ash:['Trail counselor','Forester'],
 Quinn:['Camper','Courier'],Marin:['Camper','Weaver'],Ellis:['Visitor','Townsfolk'],Wren:['Waterfront counselor','Boat attendant'],
 Lisa:['Market clerk','Tavern keeper'],Jen:['Bakery clerk','Baker'],Jules:['Gear clerk','Outfitter'],
 Sunny:['Ice Cube clerk','Refreshment keeper'],Sage:['Shop clerk','Apothecary'],Clover:['Shop clerk','Potion seller'],
 Kit:['Campus Store clerk','Merchant'],Fletcher:['Service window clerk','Fletcher']
};
const lines={
 Rowan:["Welcome to camp. Main Street is just down the lane.","Welcome to Chippendale. Follow the lane past the Hall."],
 Piper:["The playground is right here, past the timber border.","The herb beds are past the timber border."],
 Ash:["If you’re heading to Dragon’s Nook, look for the little service window.","Find the fletcher at the Dragon’s Nook service window."],
 Quinn:["The Ice Cube is along this stretch. Look for the blue mister.","The Ice Cube is along this stretch. It’s a good place to stop and rest."],
 Marin:["You can look around inside the A-frame Campus Store.","The merchant keeps their goods inside the tall A-frame."],
 Lisa:["Welcome in. Take a look around the Market.","Welcome, traveler. Browse the Market or warm yourself at the hearth."],
 Fletcher:["Welcome to the Dragon’s Nook service window. Ask me about camp activities.","Welcome to Dragon’s Nook. I’m the fletcher; I look after the archery supplies."],
 Clover:["Welcome in. You can browse right at the counter.","Welcome to the Whispering Vial. Ask me about the potions at the counter."]
};
const isCounselor=new Set(['Rowan','Ash','Wren']);
const isCamper=new Set(['Piper','Quinn','Marin']);
const isTrade=new Set(['Lisa','Jen','Jules','Sunny','Sage','Clover','Kit','Fletcher']);
export const npcMode=mode=>mode==='realm'?'realm':'camp';
export function npcIdentity(spec,mode){
 const i=mode==='realm'?1:0;
 return {...spec,role:roles[spec.name]?.[i]??spec.role,line:lines[spec.name]?.[i]??spec.line};
}
const palette=[0x7f5344,0xa17c55,0x425b46,0xa06b51,0x615b7a,0x5c7167,0x534f63];
const material=(T,color)=>new T.MeshStandardMaterial({color,roughness:.86,metalness:0,side:T.DoubleSide});
export function buildNpcModes(T,root,spec){
 const torso=root.getObjectByName('Camper torso'),head=root.getObjectByName('Vinyl toy head');
 const camp=new T.Group(),realm=new T.Group();camp.name='Camp role outfit';realm.name='Realm role outfit';
 torso.add(camp,realm);realm.visible=false;
 const chunks=[realm],shoes=[];
 const mesh=(group,g,m,x=0,y=0,z=0)=>{
  const o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;group.add(o);return o;
 };
 const lathe=p=>new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),12);
 const tunic=material(T,palette[[...spec.name].reduce((i,c)=>i+c.charCodeAt(0),0)%palette.length]);
 const hide=material(T,0x4c3528),band=material(T,0xa18b5e),metal=material(T,0xc89957),linen=material(T,0xd6c2a0);
 // Below-waist tunic skirt, sash, lined lap and clasp draw an unmistakable
 // medieval silhouette without replacing the shared body or leg animation.
 const skirt=mesh(realm,lathe([[.285,.61],[.303,.675],[.294,.755],[.276,.84],[.285,.98]]),tunic);
 skirt.scale.z=.73;skirt.name='Woven medieval tunic skirt';
 const waist=mesh(realm,lathe([[.288,.831],[.295,.85],[.301,.887],[.298,.915]]),hide);waist.scale.z=.79;waist.name='Leather waist belt';
 const buckle=mesh(realm,new T.BoxGeometry(.107,.078,.026),metal,0,.874,.245);buckle.name='Brass belt clasp';
 mesh(realm,new T.BoxGeometry(.050,.034,.032),hide,0,.874,.257);
 const chest=mesh(realm,lathe([[.274,.91],[.31,1.02],[.312,1.17],[.299,1.26],[.251,1.335],[.149,1.376]]),tunic);
 chest.scale.z=.78;chest.name='Hand-cut linen tunic vest';
 const cuff=lathe([[.096,-.232],[.099,-.204],[.099,-.171]]);
 for(const s of ['Left','Right']){
  const shoulder=root.getObjectByName(s+' shoulder joint');
  if(shoulder){
   const sleeves=new T.Group();sleeves.name='Realm turnback sleeve';const fore=shoulder.children.find(o=>o.isGroup&&o.children.some(q=>q.name==='Trailing wrist'));
   (fore??shoulder).add(sleeves);chunks.push(sleeves);
   mesh(sleeves,cuff,linen,0,fore?0:-.235,0).scale.z=.88;
  }
  const ankle=root.getObjectByName(s+' ankle');
  if(!ankle)continue;
  const boots=new T.Group();boots.name='Realm leather walking boots';ankle.add(boots);chunks.push(boots);
  mesh(boots,new T.CapsuleGeometry(.082,.055,4,8),hide,0,.012,.043).rotation.x=Math.PI/2;
  mesh(boots,new T.CylinderGeometry(.086,.078,.145,9),hide,0,.071,.005);
  mesh(boots,new T.CylinderGeometry(.092,.088,.034,9),band,0,.143,.005);
  const shoe=ankle.getObjectByName('Laced camp trainers');if(shoe)shoes.push(shoe);
 }
 if(isTrade.has(spec.name)){
  const apron=mesh(realm,new T.PlaneGeometry(.37,.39),spec.name==='Fletcher'?band:linen,0,.73,.239);
  apron.rotation.x=-.11;apron.name=spec.name==='Fletcher'?'Fletcher’s leather work apron':'Linen shop apron';
  mesh(realm,new T.PlaneGeometry(.26,.29),spec.name==='Fletcher'?band:linen,0,1.095,.247).name='Trade apron bib';
  const pouch=mesh(realm,new T.SphereGeometry(.082,8,6),hide,.198,.83,.205);pouch.scale.set(.80,1,.40);pouch.name='Work pouch';
  // A camp clerk wears a small rectangular staff badge, not a trade apron.
  mesh(camp,new T.BoxGeometry(.087,.046,.019),new T.MeshStandardMaterial({color:0xecdcc3,roughness:.80}),-.127,1.175,.226).name='Camp shop clerk name badge';
 }else if(isCounselor.has(spec.name)){
  const scarf=mesh(realm,new T.TorusGeometry(.124,.032,6,12),linen,0,1.37,-.009);scarf.rotation.x=Math.PI/2;scarf.name='Folded trail scarf';
  const cape=mesh(realm,new T.PlaneGeometry(.56,.40,4,2),tunic,0,1.13,-.217);cape.rotation.x=-.12;cape.name='Short walking mantle';
  const ribbon=mesh(camp,new T.PlaneGeometry(.041,.257),material(T,0x7140a1),0,1.225,.235);ribbon.rotation.z=-.105;ribbon.name='Camp counselor lanyard';
  mesh(camp,new T.BoxGeometry(.086,.067,.017),linen,.009,1.094,.242).name='Counselor badge';
 }else if(isCamper.has(spec.name)){
  const charm=mesh(realm,new T.SphereGeometry(.052,9,6),metal,0,1.24,.248);charm.scale.set(.93,1,.38);charm.name='Tunic brooch';
  mesh(camp,new T.BoxGeometry(.060,.039,.017),material(T,spec.tints[2]),-.132,1.12,.23).name='Camper cabin patch';
 }
 if(spec.name==='Fletcher'&&head){
  const cap=new T.Group();head.add(cap);chunks.push(cap);cap.name='Fletcher’s russet work cap';
  const felt=material(T,0x70503c);
  const crown=mesh(cap,new T.SphereGeometry(1,12,7),felt,0,.218,-.05);crown.scale.set(.28,.104,.23);
  const folded=mesh(cap,new T.SphereGeometry(1,9,6),band,.055,.263,.116);folded.scale.set(.21,.026,.12);
 }
 return (mode,raincoat=false)=>{
  const realmOn=mode==='realm';camp.visible=!realmOn;
  for(const o of chunks)o.visible=realmOn&&!raincoat;
  for(const shoe of shoes)shoe.visible=!realmOn||raincoat;
 };
}
