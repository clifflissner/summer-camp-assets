// Original fallback effects, preloaded private recordings, and optional local audition.
export const PICKER_FLASH_AGE=1.12;
export const PICKER_THUNDER_AGE=2.22;
export const PRIVATE_PICKER_STORM=Object.freeze({
 birds:new URL('./media/picker-day-birds.mp3',import.meta.url).href,
 rain:new URL('./media/picker-heavy-summer-rain.mp3',import.meta.url).href,
 thunder:new URL('./media/picker-thunder-crack-rumble.mp3',import.meta.url).href,
});
export const STORM_RATE=22050;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
export function renderStormSound(kind,rate=STORM_RATE){
 const length=kind==='rain'?21.0:3.4;
 const out=new Float32Array(Math.round(length*rate));
 let seed=kind==='rain'?54183:82790,low=0,deep=0,air=0,drop=0,phase=0;
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;};
 for(let i=0;i<out.length;i++){
  const t=i/rate,white=rng();
  low+=(white-low)*(kind==='rain'?.106:.035);deep+=(low-deep)*.011;air+=(white-air)*.32;
  if(kind==='rain'){
   if(white>.9991)drop=.040+.032*(white-.9991)/.0009;
   drop*=.9936;
   // Layer broad airborne rain and tiny irregular rooftop drips. No
   // rhythmic gate or dead zone at the end of the sample.
   out[i]=.173*(air-low)+.124*low+.048*deep+drop*Math.sin(t*3098);
  }else{
   const swell=clamp(t/.13)*(1-Math.exp(-t*14))*Math.exp(-t*1.14);
   const roll=.76+.18*Math.sin(8*t+.68)+.065*Math.sin(17*t+3.75);
   phase+=2*Math.PI*(54+16*Math.exp(-t*1.7)+7*Math.sin(t*5.18))/rate;
   const weight=(.38*Math.sin(phase)+.16*Math.sin(phase*.718+.5)+1.23*deep+.35*low)*roll;
   const distant=.12*(1-Math.exp(-t*5))*Math.exp(-t*1.6)*(air-low);
   out[i]=clamp((length-t)/.35)*.77*Math.tanh(swell*weight+distant);
  }
 }
 if(kind==='rain'){
  const splice=Math.round(rate*.64);
  for(let i=0;i<splice;i++){
   const weight=.5-.5*Math.cos(Math.PI*i/(splice-1)),index=out.length-splice+i;
   out[index]=out[index]*(1-weight)+out[i]*weight;
  }
 }
 return out;
}
export function makePickerStormAudio(host=globalThis,enabled=()=>true,recordings=null){
 const Audio=host.AudioContext??host.webkitAudioContext;
 let ctx,mix,bed,thunder,bedBuffer,thunderBuffer,birds,birdGain,lastAge=-1,played=false,active=false;
 const recorded={rain:null,thunder:null,birds:null},loading={},local={rain:null,thunder:null},loadGeneration={rain:0,thunder:0};
 const stopSource=source=>{if(source){try{source.stop();}catch{}source.disconnect();}};
 function stop(){
  stopSource(bed);stopSource(thunder);stopSource(birds);bed=thunder=birds=null;active=false;
 }
 function reset(){stop();lastAge=-1;played=false;}
 function unlock(){
  if(!Audio||!enabled())return;
  try{
   if(!ctx){ctx=new Audio();mix=ctx.createGain();mix.gain.value=0;mix.connect(ctx.destination);
    birdGain=ctx.createGain();birdGain.gain.value=0;birdGain.connect(ctx.destination);}
   if(ctx.state!=='running')ctx.resume()?.catch(()=>{});
   for(const kind of Object.keys(recorded)){
    if(!recordings?.[kind]||loading[kind]||recorded[kind]||!host.fetch)continue;
    loading[kind]=host.fetch(recordings[kind]).then(r=>{
     if(!r.ok)throw new Error('Missing storm recording');
     return r.arrayBuffer();
    }).then(bytes=>ctx.decodeAudioData(bytes)).then(buffer=>{
     recorded[kind]=buffer;
     if(kind==='rain'&&!local.rain&&bed){stopSource(bed);bed=null;}
    }).catch(()=>{}).finally(()=>{delete loading[kind];});
   }
  }catch{}
 }
 async function setLocal(kind,file){
  if(!(kind in local))return false;
  const attempt=++loadGeneration[kind];
  if(!file){local[kind]=null;if(kind==='rain'){stopSource(bed);bed=null;}return true;}
  unlock();
  if(!ctx||file.size>64*1024*1024)return false;
  try{
   const buffer=await ctx.decodeAudioData(await file.arrayBuffer());
   if(attempt!==loadGeneration[kind])return false;
   local[kind]=buffer;
   if(kind==='rain'){stopSource(bed);bed=null;}
   return true;
  }catch{return false;}
 }
 function clearLocal(){
  stop();
  for(const kind of Object.keys(local)){++loadGeneration[kind];local[kind]=null;}
 }
 function makeBuffer(kind){
  const pcm=renderStormSound(kind),out=ctx.createBuffer(1,pcm.length,STORM_RATE);
  out.getChannelData(0).set(pcm);return out;
 }
 function tuneBirds(age,rain){
  if(!recorded.birds)return;
  const amount=age<0?1:age>=34?clamp((age-34)/2.5):1-clamp(rain/.24);
  if(!birds&&amount>0){
   birds=ctx.createBufferSource();birds.buffer=recorded.birds;birds.loop=true;birds.connect(birdGain);birds.start();
  }
  if(birds)birdGain.gain.setTargetAtTime(amount*.24,ctx.currentTime,.38);
 }
 function update(age,rain,visible=true){
  if(!enabled()||!visible||!ctx||ctx.state!=='running'){stop();lastAge=age;return;}
  tuneBirds(age,rain);
  if(age<0){if(lastAge>=0){stopSource(bed);stopSource(thunder);bed=thunder=null;active=played=false;}lastAge=-1;return;}
  const cue=!played&&age>=PICKER_THUNDER_AGE&&lastAge<PICKER_THUNDER_AGE&&age<PICKER_THUNDER_AGE+.76;
  lastAge=age;
  if(!rain||age>=34){stopSource(bed);bed=null;active=!!thunder;return;}
  const rainRecording=local.rain??recorded.rain;
  if(!bed){
   bed=ctx.createBufferSource();bed.buffer=rainRecording??(bedBuffer??=makeBuffer('rain'));
   bed.loop=true;bed.loopStart=rainRecording?0:.64;
   bed.connect(mix);bed.start(0,rainRecording?age%rainRecording.duration:0);
  }
  mix.gain.setTargetAtTime(clamp(rain)*.44,ctx.currentTime,.065);active=true;
  if(cue){
   thunder=ctx.createBufferSource();thunder.buffer=local.thunder??recorded.thunder??(thunderBuffer??=makeBuffer('thunder'));
   const hit=ctx.createGain();hit.gain.value=.59;hit.connect(ctx.destination);thunder.connect(hit);
   const source=thunder;source.onended=()=>{source.disconnect();hit.disconnect();if(thunder===source)thunder=null;};
   thunder.start();played=true;
  }
 }
 return {update,unlock,reset,stop,setLocal,clearLocal,get state(){return ctx?.state??'locked';},
  get source(){return bed&&bed.buffer===(local.rain??recorded.rain)?(local.rain?'device-file':'supplied-recording'):'original';},get birdSource(){return birds?(lastAge<0||lastAge>=34?'daytime':'fading'):'off';},get ready(){return !recordings||Object.keys(recordings).every(k=>!!recorded[k]);},get active(){return active;},get played(){return played;}};
}
