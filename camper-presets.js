import {YOUNG_LONDON} from './clay-avatar/young-london.js?v=223';
const preset=(id,label,skin,pigment,shirt,pants,cut,details={})=>Object.freeze({id,label,skin,pigment,shirt,pants,cut,...details});
export const RETIRED_REIGN=preset('bob','Reign · navy knit and oxford',34,0xc49a5d,0x263552,0x242b38,'pixie',{replacement:true});
export const CAMPERS=Object.freeze([
 YOUNG_LONDON,
 preset('blond','Cedar · washed tee and stone camo',27,0xb78653,0x565250,0xd8d0be,'cedarToss',{freckles:true}),
 preset('waves','Bailey · navy EDITED sweatshirt',27,0xbaa16d,0x283b5b,0xb69269,'baileyWheat',{starter:'plaid'}),
 preset('coils','Lennox · quilted puffer',89,0x2f211c,0xf3eee3,0x28282a,'coils',{starter:'baggy'}),
 preset('pony','Zoe · heather grey fleece set',29,0x14151a,0x969ba3,0x90949b,'zoeWaves'),
 preset('braids','Suki · varsity jersey and cargos',38,0x704934,0x624033,0x6e4b39,'sukiPony',{hoops:true})
]);
export const PICKER_CAMPERS=Object.freeze(['pony','blond','waves','coils','youngLondon','braids'].map(id=>CAMPERS.find(p=>p.id===id)));
export const CUTS=Object.freeze({pixie:'Side-swept pixie',sweep:'Textured side sweep',bob:'Chin-length bob',curls:'Soft curls',taper:'Tousled taper',cedarToss:'Tousled golden waves',waves:'Loose waves',honeyWaves:'Center-part honey waves',baileyLayers:'Layered caramel waves',baileyWheat:'Long wheat-blonde waves',zoeWaves:'Long center-part waves',coils:'Short coils',ponytail:'High ponytail',braids:'Long braids',frizz:'Loose textured curls',curlPony:'Low curly braided ponytail',frenchCurls:'Two French braids with curly ends',longRinglets:'Long center-part ringlets',sukiRinglets:'Side-draped ringlets',sukiPony:'Parted chestnut ponytail',curlyPuffs:'Two curly puffs'});
export const CAMPER_KEY='crc-camper-lab:v1';
export function camperState(id,cut){
 const profile=CAMPERS.find(p=>p.id===id);
 return profile?{id,cut:Object.hasOwn(CUTS,cut)?cut:profile.cut}:null;
}
export function readCamper(storage){
 try{const v=JSON.parse(storage?.getItem(CAMPER_KEY)??'null');if(v?.id==='bob')return camperState(YOUNG_LONDON.id);return camperState(v?.id,v?.id==='pony'&&v?.cut==='ponytail'&&(v?.lookRev??0)<12?'zoeWaves':v?.id==='braids'&&(v?.cut==='sukiRinglets'&&(v?.lookRev??0)<15||v?.cut==='longRinglets'&&(v?.lookRev??0)<11||v?.cut==='frenchCurls'&&(v?.lookRev??0)<8||v?.cut==='curlPony'&&(v?.lookRev??0)<7||v?.cut==='frizz'&&(v?.lookRev??0)<5||v?.cut==='braids'&&(v?.lookRev??0)<3)?'sukiPony':v?.id==='waves'&&(v?.cut==='baileyLayers'&&(v?.lookRev??0)<16||v?.cut==='honeyWaves'&&(v?.lookRev??0)<14||v?.cut==='waves'&&(v?.lookRev??0)<9)?'baileyWheat':v?.id==='blond'&&(v?.cut==='taper'||v?.cut==='curls'&&(v?.lookRev??0)<4)&&(v?.lookRev??0)<13?'cedarToss':v?.cut);}catch{return null;}
}
export function writeCamper(storage,state){
 const v=camperState(state?.id,state?.cut);if(!v)return false;
 try{storage?.setItem(CAMPER_KEY,JSON.stringify({...v,lookRev:16}));return !!storage;}catch{return false;}
}
