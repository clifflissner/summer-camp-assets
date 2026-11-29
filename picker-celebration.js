import {REVEAL_PAYOFF,REVEAL_SCORE_RATE,renderRevealScore} from './picker-reveal-score.js?v=236';
export {REVEAL_PAYOFF};

// The reveal uses the studio lighting, not a particle or fireworks overlay.
export function revealLightAt(ms,reduced=false){
 if(ms<0)return 0;
 if(reduced)return .45;
 const rising=Math.min(1,ms/(REVEAL_PAYOFF*1000));
 const hold=1-.45*Math.min(1,Math.max(0,ms-REVEAL_PAYOFF*1000)/620);
 return rising*rising*hold;
}

export function makePickerCelebrationAudio(host=globalThis){
 let ctx,buffer,active,pcm;
 const Audio=host.AudioContext??host.webkitAudioContext;
 // Prepare the sample before the click; no fetch or audio decoding on selection.
 if(Audio){
  const prepare=()=>{pcm??=renderRevealScore();};
  if(typeof host.requestIdleCallback==='function')host.requestIdleCallback(prepare,{timeout:180});
  else host.setTimeout?.(prepare,0);
 }
 function play(reduced=false){
  if(!Audio)return;
  try{
   ctx??=new Audio();
   if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume()?.catch(()=>{});
   if(!buffer){
    pcm??=renderRevealScore();
    buffer=ctx.createBuffer(1,pcm.length,REVEAL_SCORE_RATE);
    buffer.getChannelData(0).set(pcm);
   }
   if(active)active.stop();
   const note=ctx.createBufferSource(),level=ctx.createGain();
   note.buffer=buffer;level.gain.value=reduced?.62:1;
   note.connect(level);level.connect(ctx.destination);active=note;
   note.onended=()=>{if(active===note)active=null;note.disconnect();level.disconnect();};
   // Start at the current audio frame, so the payoff aligns with the crossed arms.
   note.start(ctx.currentTime, reduced?REVEAL_PAYOFF:0);
  }catch{ /* Audio must never block the picker or play. */ }
 }
 return {play};
}
