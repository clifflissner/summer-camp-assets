// The worn outfit is the only source of truth for the mode. The two views
// share the camper, world coordinates, inventories and saved progress.
const look=(name,color,trim,bandana,pants,print,ink)=>Object.freeze({name,color,trim,bandana,pants,print:Object.freeze(print),ink});
const CAMPer_PANTS=Object.freeze({
 pony:[0x9a9b9e,true],waves:[0x4f5360,true],braids:[0x615b51,true],youngLondon:[0x646c66,true],
 blond:[0x77706a,false],coils:[0x4c4d50,false]
});
export const REALM_GEAR=Object.freeze({
 tan:look('Tan',0xff171c,0xec141a,0xff171c,0x665445,['YES WE CAN'],'#000000'),
 white:look('White',0xffffff,0xffffff,0xffffff,0x777879,["WE'VE GOT",'THE MIGHT'],'#000000'),
 neutral:look('Neutral',0xff83bb,0xf66caa,0xff83bb,0x5b5551,['NEUTRAL'],'#000000'),
 hunter:look('Hunter',0x111116,0x111116,0x111116,0x151519,['HUNTER'],'#ffffff')
});
export const REALM_OUTFITS=Object.freeze(['street',...Object.keys(REALM_GEAR)]);
const KEY='realm-worn-layer:v1';
export function realmModeFor(outfit){return Object.hasOwn(REALM_GEAR,outfit)?'realm':'camp';}
export function openRealmMode(storage){
 let outfit='street';
 try{const saved=storage?.getItem(KEY);if(REALM_OUTFITS.includes(saved))outfit=saved;}catch{}
 return {
  get outfit(){return outfit;}, get mode(){return realmModeFor(outfit);},
  wear(next){
   if(!REALM_OUTFITS.includes(next)||next===outfit)return false;
   outfit=next;try{storage?.setItem(KEY,next);}catch{}return true;
  }
 };
}
export function realmFit(outfit,street={},camperId=null){
 const spec=Object.hasOwn(REALM_GEAR,outfit)?REALM_GEAR[outfit]:null;
 if(!spec)return street;
 const [camperColor,loose]=CAMPer_PANTS[camperId]??[spec.pants,true];
 const color=outfit==='hunter'?spec.pants:camperColor;
 return {top:{...spec,id:'realm-kit-'+outfit,realm:true},pants:{id:'realm-trousers-'+outfit,color,realm:true,loose}};
}
export function makeRealmVitals(){
 let hp=100,inHazard=false;
 return {
  get health(){return Math.ceil(hp);},
  update(dt,{realm=false,hazard=false}={}){
   if(realm&&hazard&&!inHazard)hp=Math.max(0,hp-18);
   if(realm&&!hazard)hp=Math.min(100,hp+Math.min(.16,Math.max(0,dt))*1.7);
   inHazard=realm&&hazard;
   return Math.ceil(hp);
  }
 };
}
export function mountRealmModeMenu({dialog,button,onWear,outfitLabel}){
 const options=[...dialog.querySelectorAll('[data-realm-outfit]')];
 function reflect(outfit){
  const mode=realmModeFor(outfit);
  outfitLabel.textContent=mode==='camp'?'Camp Mode':'Realm Mode · '+REALM_GEAR[outfit].name;
  for(const b of options)b.setAttribute('aria-pressed',String(b.dataset.realmOutfit===outfit));
 }
 button.onclick=()=>{if(!dialog.open)dialog.showModal();};
 for(const b of options)b.onclick=()=>{dialog.close();onWear(b.dataset.realmOutfit);};
 dialog.querySelector('[data-close-mode]').onclick=()=>dialog.close();
 return {reflect,get open(){return dialog.open;}};
}
// Softly localized to the lakeshore approach and Western Front, never a
// full-screen storm or a flash. Map units, not world camera distance.
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export function realmMistAt(u,v){
 return Math.max(
  .67*smooth((u-746)/110)*smooth((v-63)/152)*smooth((725-v)/160),
  .46*smooth((240-u)/138)*smooth((v-110)/125)*smooth((765-v)/170)
 );
}
