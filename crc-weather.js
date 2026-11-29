// Main-game weather: deliberately separate from sky effects in the camper picker.
export const WEATHER_PREFERENCE='rw-weather-v1';
export const WORLD_RAIN_SECONDS=300;
export const NATURAL_WEATHER_WINDOWS=Object.freeze({first:[22*60,45*60],after:[32*60,70*60]});
export const isWeatherPlaytest=settings=>settings.get('weather-test')==='1'||settings.get('test')==='1'||settings.get('weather')==='storm';
const COOL_OFF_SECONDS=6;
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const ease=(n)=>{n=clamp(n);return n*n*(3-2*n);};
const calm={phase:'clear',intensity:0,rain:0,flash:0,thunder:false,sheltered:false,shelter:0};
const between=(rng,a,b)=>a+(b-a)*clamp(rng());
export function createWeatherCycle({rng=Math.random,forceStorm=false}={}){
 let phase,age,duration,darkAt,flashAt,lightAge,thunderAt,shelter;
 const clearDuration=first=>between(rng,...NATURAL_WEATHER_WINDOWS[first?'first':'after']);
 function beginStorm(test=false){
  phase='storm';age=0;darkAt=test?5.7:between(rng,9,13);duration=darkAt+WORLD_RAIN_SECONDS+COOL_OFF_SECONDS;
  flashAt=darkAt+(test?2.3:between(rng,4,15));lightAge=Infinity;thunderAt=Infinity;
 }
 function reset(forced=false,first=true){
  phase=forced?'storm':'clear';
  age=forced?5.4:0;
  duration=forced?WORLD_RAIN_SECONDS+12+COOL_OFF_SECONDS:clearDuration(first);
  darkAt=forced?12:0;
  flashAt=forced?9.1:Infinity;
  lightAge=Infinity;thunderAt=Infinity;shelter=0;
 }
 reset(forceStorm);
 let enabled=true;
 return {
  step(dt,{reduced=false,sheltered=false,active=true}={}){
   if(!enabled||!active)return {...calm,sheltered};
   dt=Number.isFinite(dt)?clamp(dt,0,3600):0;
   shelter+=(Number(sheltered)-shelter)*(-Math.expm1(-6*dt));
   age+=dt;
   lightAge+=dt;
   while(age>=duration){
    const rest=age-duration;
    if(phase==='clear'){
     beginStorm();
    }else{
     phase='clear';duration=clearDuration(false);darkAt=0;
     flashAt=Infinity;lightAge=Infinity;thunderAt=Infinity;
    }
    age=rest;
   }
   if(phase==='clear')return {...calm,sheltered,shelter};
   const intensity=ease(age/darkAt)*ease((duration-age)/COOL_OFF_SECONDS);
   // One bounded pulse (never a strobe). Shadows remain stable and only
   // the existing atmosphere, wet highlights, and distant light react.
   if(age>=flashAt&&age<duration-10){
    lightAge=age-flashAt;
    thunderAt=flashAt+between(rng,1.12,2.88);
    flashAt=age+between(rng,15,30);
   }
   const thunder=age>=thunderAt&&intensity>.24;
   if(thunder)thunderAt=Infinity;
   const flash=lightAge<.62&&!reduced
    ? .82*intensity*(1-shelter*.78)*ease(lightAge/.095)*ease((.62-lightAge)/.525)
    : 0;
   return {phase,intensity,rain:intensity*.88*(1-shelter),flash,thunder,sheltered,shelter};
  },
  demoAfterGesture(){if(forceStorm&&enabled&&phase==='storm'&&flashAt-age>3.2&&lightAge>3.5&&duration-age>12)flashAt=age+.82;},
  setEnabled(value){
   const next=!!value;
   if(next===enabled)return;
   enabled=next;
   reset(false,true);
  },
  toggleTest(){
   if(!enabled)return false;
   if(phase==='storm'){reset(false,false);return false;}
   beginStorm(true);return true;
  },
  get storming(){return enabled&&phase==='storm';},
  get enabled(){return enabled;}
 };
}

export const WEATHER_ROLL_SECONDS=4.45;

// Shape noise into broad, low bands. The upper part of the rumble is intentional:
// the 140–250 Hz texture still comes through on small tablet speakers.
export function makeThunderWave(out,sampleRate){
 const tune=f=>1-Math.exp(-2*Math.PI*f/sampleRate);
 const a=tune(37),b=tune(89),c=tune(172),d=tune(310);
 let lo=0,body=0,upper=0,air=0,peak=0,seed=0x7ac31ed;
 for(let i=0;i<out.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const random=seed/4294967296*2-1;
  lo+=(random-lo)*a;body+=(random-body)*b;upper+=(random-upper)*c;air+=(random-air)*d;
  const t=i/sampleRate;
  const belly=ease(t/.38)*ease((WEATHER_ROLL_SECONDS-t)/1.87);
  const swell=.60+.31*Math.exp(-((t-.82)**2)/.18)+.26*Math.exp(-((t-1.8)**2)/.37)+.13*Math.exp(-((t-2.56)**2)/.21);
  const ripple=.86+.09*Math.sin(t*18.4)+.05*Math.sin(t*31.8+.4);
  out[i]=((body-lo)*1.6+(upper-body)*1.22+(air-upper)*.73)*belly*swell*ripple;
  peak=Math.max(peak,Math.abs(out[i]));
 }
 if(peak)for(let i=0;i<out.length;i++)out[i]*=.67/peak;
 return out;
}

function createWeatherAudio(){
 let context,master,rainGain,rainFilter,source,rainNoise=null,noise=null,lastRoll=-Infinity,mute=false;
 const values=new WeakMap(),rolls=new Set();
 const target=(param,value,time=.13)=>{
  if(!context||Math.abs((values.get(param)??Infinity)-value)<.001)return;
  values.set(param,value);
  param.cancelScheduledValues(context.currentTime);
  param.setTargetAtTime(value,context.currentTime,time);
 };
 function buffer(seconds,profile){
  const sampleRate=context.sampleRate,length=Math.floor(seconds*sampleRate);
  const b=context.createBuffer(1,length,sampleRate),out=b.getChannelData(0);
  if(profile==='roll'){makeThunderWave(out,sampleRate);return b;}
  let state=0,seed=0x2a7953d;
  for(let i=0;i<length;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const r=seed/4294967296*2-1;
   state=state*.947+r*.053;
   const p=i/length;
   out[i]=(r*.62+state*.38)*ease(p/.005)*ease((1-p)/.005);
  }
  return b;
 }
 function unlock(){
  if(mute)return;
  if(context){context.resume?.().catch(()=>{});return;}
  const C=globalThis.AudioContext??globalThis.webkitAudioContext;
  if(!C)return;
  try{
   context=new C();
   master=context.createGain();master.gain.value=1;master.connect(context.destination);
   rainGain=context.createGain();rainGain.gain.value=0;rainGain.connect(master);
   rainFilter=context.createBiquadFilter();rainFilter.type='lowpass';rainFilter.frequency.value=3800;rainFilter.connect(rainGain);
   context.resume?.().catch(()=>{});
  }catch{dispose();}
 }
 function levelNow(param,value){
  param.cancelScheduledValues(context.currentTime);
  if(param.setValueAtTime)param.setValueAtTime(value,context.currentTime);
  else param.setTargetAtTime(value,context.currentTime,.001);
  values.set(param,value);
 }
 function stopNode(node){
  try{node.stop();}catch{}
  try{node.disconnect();}catch{}
 }
 function startRain(){
  if(source)return;
  const node=context.createBufferSource();
  node.buffer=rainNoise??=buffer(2.63,'rain');node.loop=true;
  node.connect(rainFilter);node.start();source=node;
 }
 function roll(state,reduced){
  const now=context.currentTime;
  if(now-lastRoll<13)return false;
  lastRoll=now;
  noise??=buffer(WEATHER_ROLL_SECONDS,'roll');
  const sound=context.createBufferSource(),filter=context.createBiquadFilter(),volume=context.createGain();
  sound.buffer=noise;filter.type='lowpass';filter.frequency.value=310-180*state.shelter;
  volume.gain.value=(.30+.70*state.intensity)*(reduced?.31:.46)*(1-state.shelter*.65);
  sound.connect(filter);filter.connect(volume);volume.connect(master);
    const cleanup=()=>{rolls.delete(sound);sound.onended=null;sound.disconnect();filter.disconnect();volume.disconnect();};
  rolls.add(sound);sound.onended=cleanup;
  sound.start();return true;
 }
 function sync(state,reduced){
  if(!context)return;
  if(mute||context.state!=='running'||state.phase!=='storm'||state.intensity<=.003){silence();return;}
  const outside=1-state.shelter;
  // A fresh bed starts only in an audible world storm, including faint
  // roof-muffled rain. Clear weather and menus never own a looping source.
  startRain();
  target(rainGain.gain,state.intensity*(.018+.068*outside),.14);
  target(rainFilter.frequency,570+3230*outside,.17);
  if(state.thunder)roll(state,reduced);
 }
 function silence(){
  if(rainGain&&values.get(rainGain.gain)!==0)levelNow(rainGain.gain,0);
  if(source){stopNode(source);source=null;}
  for(const node of [...rolls]){
   const cleanup=node.onended;
   stopNode(node);cleanup?.();
  }
 }
 function setMuted(value){
  const next=!!value;
  if(next===mute)return;
  mute=next;
  if(master)levelNow(master.gain,mute?0:1);
  if(mute)silence();
 }
 function dispose(){
  silence();
  if(context)context.close?.().catch(()=>{});
  context=master=rainGain=rainFilter=source=noise=rainNoise=null;
 }
 return {unlock,sync,silence,setMuted,dispose};
}

export function mountWeather({layer,storage,rng=Math.random,forceStorm=false,sound=true}={}){
 let allowed=true;
 try{allowed=storage?.getItem(WEATHER_PREFERENCE)!=='off';}catch{}
 const cycle=createWeatherCycle({rng,forceStorm}),audio=createWeatherAudio();
 let firstGesture=true;
 cycle.setEnabled(allowed);audio.setMuted(!allowed||!sound);
 const prev={};
 function draw(state){
  if(!layer)return;
  layer.hidden=state.intensity<=.003;
  for(const [key,value] of [
   ['storm',state.intensity*(1-.72*state.shelter)],['rain',state.rain],['light',state.flash],
  ]){
   const n=value.toFixed(3);
   if(prev[key]!==n){layer.style.setProperty('--weather-'+key,n);prev[key]=n;}
  }
 }
 draw(calm);
 return {
  update(dt,options={}){
   // Blocking UI pauses the weather clock and returns calm to the rest of
   // the renderer. It cannot enqueue a thunder or loop behind a menu.
   const active=options.active!==false&&!options.silent;
   const state=cycle.step(dt,{...options,active});
   if(!active){draw(calm);audio.silence();}
   else{draw(state);audio.sync(state,!!options.reduced);}
   return state;
  },
  pause(){audio.silence();draw(calm);},
  unlock(){if(allowed&&sound){audio.unlock();if(firstGesture){firstGesture=false;cycle.demoAfterGesture();}}},
  setEnabled(value){
   const next=!!value;
   if(next!==allowed){
    allowed=next;cycle.setEnabled(allowed);
    try{storage?.setItem(WEATHER_PREFERENCE,allowed?'on':'off');}catch{}
   }
   audio.setMuted(!allowed||!sound);
   if(!allowed)draw(calm);
  },
  setSound(value){
   sound=!!value;audio.setMuted(!allowed||!sound);
  },
  toggleTest(){
   if(!allowed)return false;
   if(sound)audio.unlock();
   const starting=cycle.toggleTest();
   if(!starting){draw(calm);audio.silence();}
   return starting;
  },
  dispose(){audio.dispose();draw(calm);},
  get storming(){return cycle.storming;},
  get enabled(){return allowed;}
 };
}
