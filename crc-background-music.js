// Cliff's original, owner-private Realm World score. Title and in-world
// cues are deliberately separate; don't add placeholder songs to this list.
export const REALM_MUSIC_TITLE='Journey (Instrumental) by Uppland';
export const REALM_MUSIC_PREFERENCE='rw-background-music-v1';
export const REALM_MUSIC_SRC=new URL('./media/journey-uppland-instrumental.mp3',import.meta.url).href;
const track=(title,name)=>Object.freeze({title,src:new URL('./media/'+name,import.meta.url).href});
export const REALM_SCORE=Object.freeze({
 title:Object.freeze([track('Wild Ride (With Oohs & Ahhs) – Instrumental by Astyria','wild-ride-astyria.mp3')]),
 day:Object.freeze([track('Belle Âme by Jordan Critz','belle-ame-jordan-critz.mp3'),Object.freeze({title:REALM_MUSIC_TITLE,src:REALM_MUSIC_SRC})]),
 night:Object.freeze([track('Geographia (Night Cycles Version) by Blake Ewing','geographia-night-cycles-blake-ewing.mp3'),track('Zephyr Sings Softly by Cultus','zephyr-sings-softly-cultus.mp3')])
});
export const REALM_PLAYLIST=REALM_SCORE.day;
const volume=.16, fadeDown=290,fadeUp=420;
const clock=()=>globalThis.performance.now(),raf=f=>globalThis.requestAnimationFrame?.(f)??setTimeout(()=>f(clock()),16);
export function mountRealmMusic({storage,createAudio=src=>new Audio(src),score=REALM_SCORE,frame=raf,now=clock}={}){
 let enabled=true,gesture=false,media=null,pending=0,attempt=0,scene=null,requested=null,index=0,animation=0,advanceWhilePaused=false,hardPaused=false;
 const bad=new Set();
 try{enabled=storage?.getItem(REALM_MUSIC_PREFERENCE)!=='off';}catch{}
 const canPlay=()=>!hardPaused&&enabled&&gesture&&!!scene&&(scene===requested||!!requested||scene==='title');
 function setVolume(level){try{if(media)media.volume=level;}catch{}}
 function stopNow(){
  ++attempt;++animation;pending=0;
  try{media?.pause();}catch{}
 }
 function ramp(to,ms,done=()=>{}){
  const mine=++animation;
  if(!media||!ms){setVolume(to);done();return;}
  const from=media.volume,time=now();
  const step=t=>{
   if(mine!==animation)return;
   const p=Math.min(1,Math.max(0,(t-time)/ms));
   setVolume(from+(to-from)*p);
   if(p<1)frame(step);else done();
  };
  frame(step);
 }
 function fadeIn(){
  if(scene===requested&&canPlay())ramp(volume,fadeUp);
 }
 function loadTrack(trusted=false,fade=true){
  const clip=score[scene]?.[index];if(!clip||!canPlay()||bad.has(clip.src))return;
  try{
   if(!media){
    media=createAudio(clip.src);
    media.preload='auto';media.setAttribute?.('playsinline','');
    media.addEventListener?.('ended',ended);media.addEventListener?.('error',invalid);
   }
   media.loop=scene==='title'||scene==='picker';
   const changed=media.src!==clip.src;
   if(changed){
    ++attempt;pending=0;media.pause();media.src=clip.src;
   }
   if(fade&&(changed||media.paused))setVolume(0);
   if((pending&&!trusted)||(!pending&&!media.paused))return;
   const mine=++attempt,el=media;pending=mine;
   const settle=ok=>{
    if(pending===mine)pending=0;
    if(el!==media||!canPlay()){try{el.pause();}catch{}return;}
    if(mine!==attempt)return;
    if(ok)fadeIn();
   };
   Promise.resolve(el.play()).then(()=>settle(true),()=>settle(false));
  }catch{pending=0;}
 }
 function next(){
  const tracks=score[scene]??[];
  for(let i=1;i<=tracks.length;i++){
   // Play the night opener once per night; hold the second cue until dawn.
   const n=scene==='night'?Math.min(index+i,tracks.length-1):(index+i)%tracks.length;
   if(bad.has(tracks[n].src))continue;
   if(n===index&&media){media.pause();try{media.currentTime=0;}catch{}}
   index=n;advanceWhilePaused=false;loadTrack(false,false);return;
  }
  if(scene==='night'&&tracks[0]&&!bad.has(tracks[0].src)){
   index=0;advanceWhilePaused=false;loadTrack(false,false);
  }
 }
 function ended(){
  if(scene!==requested||!canPlay()){advanceWhilePaused=true;return;}
  next();
 }
 function invalid(){
  const clip=score[scene]?.[index];if(!clip)return;
  bad.add(clip.src);
  if(scene===requested&&canPlay())next();
 }
 function switchScene(trusted=false){
  stopNow();scene=requested;index=0;advanceWhilePaused=false;
  if(scene){
   const clips=score[scene];
   index=Math.max(0,clips.findIndex(x=>!bad.has(x.src)));
   loadTrack(trusted);
  }
 }
 function update(value){
  const nextScene=value===true?'day':Object.hasOwn(score,value)&&score[value].length?value:null;
  if(nextScene===requested)return;
  hardPaused=false;requested=nextScene;
  if(scene===requested){
   ++animation;
   if(advanceWhilePaused)next();else loadTrack();
   fadeIn();return;
  }
  if(!scene||!enabled||!gesture||!media||media.paused||(!requested&&scene!=='title'&&scene!=='picker'))switchScene();
  else ramp(0,scene==='picker'?650:fadeDown,switchScene);
 }
 return {
  get enabled(){return enabled;},
  get track(){return score[scene]?.[index]?.title;},
  get scene(){return scene;},
  update,
  unlock(){
   gesture=true;
   if(requested&&scene!==requested&&(!media||media.paused))switchScene(true);
   else if(scene===requested){
    if(advanceWhilePaused)next();
    loadTrack(true);
   }
  },
  setEnabled(value){
   const next=!!value;if(next===enabled)return;enabled=next;
   try{storage?.setItem(REALM_MUSIC_PREFERENCE,enabled?'on':'off');}catch{}
   if(enabled){if(scene!==requested)switchScene();else loadTrack();}else stopNow();
  },
  pause(){requested=null;hardPaused=true;stopNow();},
  dispose(){
   requested=scene=null;hardPaused=true;stopNow();media?.removeEventListener?.('ended',ended);media?.removeEventListener?.('error',invalid);
   media=null;gesture=false;bad.clear();index=0;advanceWhilePaused=false;
  },
 };
}
