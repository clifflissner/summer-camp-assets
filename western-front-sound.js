// Original procedural effects. No external recording or audio asset is needed.
export function makeWoodSound(){
 let ctx,silent=false;
 const C=globalThis.AudioContext??globalThis.webkitAudioContext;
 const ready=()=>{try{ctx??=C&&new C();if(ctx?.state==='suspended')ctx.resume().catch(()=>{});}catch{}return ctx?.state==='running';};
 function play(kind,delay=0){
  if(silent||!ctx||ctx.state!=='running')return;
  const now=ctx.currentTime+delay;
  const book=kind==='paper'||kind==='book-open'||kind==='book-close';
  if(book){
   const page=kind==='paper',opened=kind==='book-open',length=page?.31:opened?.25:.17;
   const source=ctx.createBufferSource(),buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*length),ctx.sampleRate);
   const data=buffer.getChannelData(0),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
   filter.type='bandpass';filter.frequency.setValueAtTime(page?2350:opened?950:710,now);
   if(filter.Q)filter.Q.value=page?.58:.72;
   const puff=(t,m,w)=>Math.exp(-(((t-m)/w)**2));
   let last=0,low=0;
   for(let i=0;i<data.length;i++){
    const t=i/ctx.sampleRate,n=Math.random()*2-1,texture=n-last*.76;last=n;low=low*.85+n*.15;
    const cloth=puff(t,.041,.030)*.32+puff(t,.112,.044)*.18;
    const swish=puff(t,.103,.057)*.45+puff(t,.202,.039)*.58+puff(t,.259,.019)*.13;
    data[i]=page?(texture*.62+low*.20)*swish:opened?(low*.70+texture*.22)*cloth:
     (low*.66+texture*.17)*(puff(t,.030,.017)*.93+puff(t,.076,.025)*.12);
    data[i]*=Math.min(1,t/.009,(length-t)/.014);
   }
   gain.gain.value=page?.24:opened?.30:.32;
   source.buffer=buffer;source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);source.start(now);
   return;
  }
  const l=kind==='thud'?.58:kind==='crack'?.31:.16;
  const source=ctx.createBufferSource(),buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*l),ctx.sampleRate),data=buffer.getChannelData(0);
  const filt=ctx.createBiquadFilter();filt.type='lowpass';filt.frequency.setValueAtTime(kind==='thud'?350:kind==='crack'?2500:kind==='set'?560:1600,now);
  let former=0;
  for(let i=0;i<data.length;i++){
   const t=i/ctx.sampleRate,a=Math.random()*2-1;
   former=former*.71+a*.29;
   data[i]=(former*.8+a*(kind==='thud'?.12:.37))*Math.exp(-t/(kind==='thud'?.15:.042));
  }
  const volume=ctx.createGain();volume.gain.value=kind==='thud'?.43:kind==='crack'?.32:kind==='set'?.18:.31;
  source.buffer=buffer;source.connect(filt);filt.connect(volume);volume.connect(ctx.destination);source.start(now);
  if(kind==='thud'){
   const bass=ctx.createOscillator(),envelope=ctx.createGain();bass.type='sine';bass.frequency.setValueAtTime(105,now);bass.frequency.exponentialRampToValueAtTime(39,now+.29);
   envelope.gain.setValueAtTime(.36,now);envelope.gain.exponentialRampToValueAtTime(.002,now+.49);bass.connect(envelope);envelope.connect(ctx.destination);bass.start();bass.stop(now+.50);
  }
 }
 function trigger(kind,delay=0){
  if(silent||!C)return;
  try{
   ctx??=new C();
   if(ctx.state==='running')play(kind,delay);
   else if(ctx.state==='suspended')ctx.resume().then(()=>play(kind,delay)).catch(()=>{});
  }catch{}
 }
 return {ready,play,trigger,set muted(value){silent=!!value;},get muted(){return silent;}};
}
