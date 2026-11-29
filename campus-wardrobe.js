import {CAMPUS_NAME_HOODIES,schoolMarkUrl} from './campus-school-marks.js?v=213';
import {REALM_STOCK,realmItem} from './crc-realm-stock.js?v=175';
import {BECKERY_STOCK,beckeryItem} from './beckery-menu.js?v=173';
import {ICE_CUBE_STOCK,iceCubeItem} from './ice-cube-menu.js?v=170';
export const FIT_KEY='crc-campus-wardrobe:v1';
export const CAMPUS_FITS=Object.freeze([
 Object.freeze({id:'lake-cap',slot:'hat',name:'Lakeside Dad Cap',price:24,color:0x58736c,note:'A faded sage cap with a cream patch and curved brim.'}),
 Object.freeze({id:'bonfire-hoodie',slot:'top',name:'Bonfire Hoodie',price:48,color:0x885b8c,note:'A roomy plum pullover with chunky drawstrings and a pouch pocket.'}),
 Object.freeze({id:'cabin-pjs',slot:'pants',name:'Cabin Lounge Pants',price:36,color:0x6e869e,note:'Soft blue pajama trousers with a loose fit, made for slow mornings.'}),
 Object.freeze({id:'fog-hoodie',slot:'top',name:'Heather Gray Hoodie',price:48,color:0x899096,trim:0x737c84,note:'Oversized gray fleece, made to wear with the plaid pajama pants.'}),
 Object.freeze({id:'blue-plaid-pjs',slot:'pants',name:'Lake Blue Plaid Pajamas',price:36,color:0x6e869e,plaid:Object.freeze([0x476080,0x253750,0xa9c3dc]),note:'Loose navy and blue flannel pajama pants with pale cross-stripes.'}),
 Object.freeze({id:'berry-plaid-pjs',slot:'pants',name:'Cranberry Plaid Pajamas',price:36,color:0x6f485d,plaid:Object.freeze([0x794a5a,0x402938,0xc5a992]),note:'Loose cranberry flannel pajama pants with a warm cream stripe.'}),
 ...CAMPUS_NAME_HOODIES.map(s=>Object.freeze({id:'college-'+s.id,slot:'top',name:s.name+' Hoodie',price:48,color:Number('0x'+s.color.slice(1)),trim:Number('0x'+s.color.slice(1)),note:'Soft fleece with original '+s.name+' lettering. Buy and wear it with playtest Twills.',print:s.print,ink:s.ink,logo:schoolMarkUrl(s)})),
]);
const COUNTER_STOCK=[...ICE_CUBE_STOCK,...BECKERY_STOCK,...REALM_STOCK];
const start=150,byId=new Map(CAMPUS_FITS.map(x=>[x.id,x]));
const clamp=(x,low,high)=>Math.max(low,Math.min(high,x));
const numeric=(x,fallback)=>Number.isFinite(x)?x:fallback;
function load(storage,now){
 try{
  const v=JSON.parse(storage?.getItem(FIT_KEY)??'null');
  const owned=[...new Set(Array.isArray(v?.owned)?v.owned.filter(x=>byId.has(x)):[])];
  const spent=owned.reduce((sum,id)=>sum+byId.get(id).price,0);
  const shopSpent=clamp(Math.floor(numeric(v?.shopSpent,0)),0,Math.max(0,start-spent));
  const goods={};
  for(const item of COUNTER_STOCK)if(item.packed||['pets','gifts'].includes(item.section)){
   const n=clamp(Math.floor(numeric(v?.goods?.[item.id],0)),0,Math.floor(shopSpent/item.price));
   if(n)goods[item.id]=n;
  }
  const on={};
  for(const id of owned){const slot=byId.get(id).slot;if(v?.on?.[slot]===id)on[slot]=id;}
  return {balance:Math.max(0,start-spent-shopSpent),owned,on,goods,shopSpent,
   hunger:clamp(numeric(v?.hunger,36),0,100),energy:clamp(numeric(v?.energy,0),0,32),
   fedAt:clamp(numeric(v?.fedAt,now),0,now)};
 }catch{return {balance:start,owned:[],on:{},goods:{},shopSpent:0,hunger:36,energy:0,fedAt:now};}
}
export function openCampusWardrobe(storage,now=Date.now){
 let state=load(storage,now());
 function commit(next){
  try{if(!storage)return false;storage.setItem(FIT_KEY,JSON.stringify(next));state=next;return true;}catch{return false;}
 }
 function needs(){
  const seconds=Math.max(0,now()-state.fedAt)/1000;
  return {hunger:clamp(state.hunger+Math.max(0,seconds-60)/130,0,100),energy:Math.max(0,state.energy-seconds*.16)};
 }
 const stocked=()=>COUNTER_STOCK.filter(item=>state.goods[item.id]).map(item=>({...item,quantity:state.goods[item.id]}));
 return {
  view:()=>({balance:state.balance,owned:[...state.owned],on:{...state.on}}),
  outfit:()=>Object.fromEntries(Object.entries(state.on).map(([slot,id])=>[slot,byId.get(id)])),
  needs,stocked,
  buyIceCube(id){return buyItem(iceCubeItem(id));},
  buyBeckery(id){return buyItem(beckeryItem(id));},
  buyRealm(room,id){return buyItem(realmItem(room,id));},
  use(id){
   const item=byId.get(id);if(!item)return {ok:false,status:'unknown'};
   const owned=state.owned.includes(id),wearing=state.on[item.slot]===id;
   if(!owned&&state.balance<item.price)return {ok:false,status:'unaffordable'};
   const next={...state,balance:state.balance-(owned?0:item.price),owned:owned?state.owned:[...state.owned,id],on:{...state.on}};
   if(wearing)delete next.on[item.slot];else next.on[item.slot]=id;
   if(!commit(next))return {ok:false,status:'unsaved'};
   return {ok:true,status:wearing?'removed':owned?'worn':'bought'};
  }
 };
 function buyItem(item){
   if(!item)return {ok:false,status:'unknown'};
   if(state.balance<item.price)return {ok:false,status:'unaffordable'};
   const packed=item.packed||item.section==='gifts'||item.section==='pets',goods={...state.goods},m=needs();
   if(packed)goods[item.id]=(goods[item.id]??0)+1;
   const next={...state,goods,shopSpent:state.shopSpent+item.price,balance:state.balance-item.price};
   if(item.energy||item.relief)Object.assign(next,{fedAt:now(),energy:clamp(m.energy+item.energy,0,32),hunger:clamp(m.hunger-item.relief,0,100)});
   if(!commit(next))return {ok:false,status:'unsaved'};
   return {ok:true,status:packed?'packed':'served',energyAdded:needs().energy-m.energy,hungerRelieved:m.hunger-needs().hunger};
 }
}
