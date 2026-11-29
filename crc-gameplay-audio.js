// Local-only gameplay effects. Unlock/decode on a genuine player gesture.
export const REALM_EFFECTS_PREFERENCE='rw-gameplay-effects-v1';
const FILES=Object.freeze({
 land:['concrete-landing.wav',.47],
 mapOpen:['camp-map-open.wav',.36],
 mapClose:['camp-map-close.wav',.31],
 landWood:['wood-landing.wav',.40],
 logLiftFemale:['log-lift-female.wav',.40],
 logLiftMale:['log-lift-male.wav',.40],
 purchase:['register-chaching.wav',.31],
 packOpen:['canvas-bag-open.wav',.37],
 packClose:['canvas-bag-close.wav',.32],
 coop:['poultry-coop.wav',.22]
});
export function logLiftCue(camper){
 if(['pony','waves','youngLondon','braids'].includes(camper))return 'logLiftFemale';
 if(['blond','coils'].includes(camper))return 'logLiftMale';
 return null;
}
export function makeGameplayAudio({storage,contextFactory=()=>{const C=globalThis.AudioContext??globalThis.webkitAudioContext;return C&&new C();},load=url=>fetch(url)}={}){
 let ctx,bus,enabled=true,disposed=false,epoch=0;
 let coopLevel=0,coopSource,coopGain,coopPending=false;
 const loading=new Map(),sources=new Set();
 try{enabled=storage?.getItem(REALM_EFFECTS_PREFERENCE)!=='off';}catch{}
 function sample(name){
  if(!loading.has(name)){
   const {0:file}=FILES[name];
   loading.set(name,Promise.resolve().then(()=>load(new URL('./media/'+file,import.meta.url))).then(r=>{
    if(!r.ok)throw Error('Audio asset is unavailable');
    return r.arrayBuffer();
   }).then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>null));
  }
  return loading.get(name);
 }
 function unlock(){
  if(!enabled||disposed)return Promise.resolve(false);
  try{
   if(!ctx){
    ctx=contextFactory();if(!ctx)return Promise.resolve(false);
    bus=ctx.createGain();bus.gain.value=.75;bus.connect(ctx.destination);
    for(const name of Object.keys(FILES))if(name!=='coop')sample(name);
   }
   return (ctx.state==='running'?Promise.resolve():ctx.resume()).then(()=>ctx?.state==='running').catch(()=>false);
  }catch{return Promise.resolve(false);}
 }
 function start(buffer,volume){
  if(!buffer||!bus||!enabled||ctx.state!=='running')return;
  const source=ctx.createBufferSource(),gain=ctx.createGain();
  source.buffer=buffer;gain.gain.value=volume;
  source.connect(gain);gain.connect(bus);sources.add(source);
  source.onended=()=>{source.onended=null;sources.delete(source);source.disconnect();gain.disconnect();};
  source.start();
 }
 function setCoopLevel(level){
  coopLevel=Math.min(1,Math.max(0,Number(level)||0));
  if(coopSource){
   coopGain.gain.setTargetAtTime(coopLevel*FILES.coop[1],ctx.currentTime,.12);
   return;
  }
  if(!coopLevel||!enabled||disposed||ctx?.state!=='running'||coopPending)return;
  coopPending=true;
  const own=epoch;
  return sample('coop').then(buffer=>{
   if(!buffer||!coopLevel||!enabled||own!==epoch||ctx.state!=='running')return;
   const source=ctx.createBufferSource(),gain=ctx.createGain();
   source.buffer=buffer;source.loop=true;gain.gain.value=0;
   source.connect(gain);gain.connect(bus);
   source.onended=()=>{source.disconnect();gain.disconnect();};
   coopSource=source;coopGain=gain;
   gain.gain.setTargetAtTime(coopLevel*FILES.coop[1],ctx.currentTime,.12);
   source.start();
  }).catch(()=>{}).finally(()=>{coopPending=false;});
 }
 function stop(){
  ++epoch;coopLevel=0;
  if(coopSource){try{coopSource.stop();}catch{}coopSource=null;coopGain=null;}
  for(const source of sources){try{source.stop();}catch{}}
 }
 const api={
  get enabled(){return enabled;},unlock,stop,setCoopLevel,
  setEnabled(value){
   enabled=!!value;try{storage?.setItem(REALM_EFFECTS_PREFERENCE,enabled?'on':'off');}catch{}
   if(enabled)return unlock();stop();
  },
  play(name){
   if(name==='coop'||!enabled||disposed||!Object.hasOwn(FILES,name))return;
   const own=epoch;
   return unlock().then(ready=>ready?sample(name):null).then(buffer=>{if(own===epoch)start(buffer,FILES[name][1]);}).catch(()=>{});
  },
  dispose(){stop();disposed=true;ctx?.close?.().catch(()=>{});}
 };
 return api;
}
