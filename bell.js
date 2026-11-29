// Quiet modeled cast-iron bell, sounded only after an explicit nearby action.
let context;
export const BELL_MODES=Object.freeze([[620,.070,.72],[1049,.035,.54],[1487,.026,.35],[2041,.014,.20],[2966,.009,.12]]);
export async function playSouthBell(){
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return false;
 try{
  context??=new Audio();
  if(context.state!=='running')await context.resume();
  if(context.state!=='running')return false;
  const start=context.currentTime+.018;
  for(const [hz,peak,len] of BELL_MODES){
   const voice=context.createOscillator(),gain=context.createGain();
   voice.type='sine';voice.frequency.setValueAtTime(hz,start);
   gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(peak,start+.008);
   gain.gain.exponentialRampToValueAtTime(.0001,start+len);
   voice.connect(gain);gain.connect(context.destination);
   voice.start(start);voice.stop(start+len+.025);
  }
  return true;
 }catch{return false;}
}
