// Each finger owns its own PointerEvent ID. The secondary finger need not
// synthesize a click (some mobile browsers suppress it during a drag).
export function bindCampTouch({stick,jump,run,action,more,enabled=()=>true,canAct=enabled,canInteract=enabled,onJump=()=>{},onAction=()=>{},onMore=()=>{},eventRoot=globalThis.window}){
 let grip=null,x=0,y=0,running=false,nativeStarts=[];
 function setRun(value){running=value;run.setAttribute('aria-pressed',String(value));run.textContent=value?'Run: on':'Run';}
 function release(e){
  if(!grip||e&&e.pointerId!==grip.id)return;
  const id=grip.id;grip=null;x=y=0;
  stick.style.removeProperty('--dx');stick.style.removeProperty('--dy');
  try{if(stick.hasPointerCapture?.(id))stick.releasePointerCapture(id);}catch{}
 }
 // Safari can terminate a touch without a final event at the captured node.
 // Use the native touch identifier only after matching it to the drag origin;
 // a second finger (e.g. releasing Jump) must not clear a live stick.
 function matchNativeStart(){
  if(grip?.type!=='touch'||grip.touch!=null)return;
  const t=nativeStarts.find(t=>Math.abs(t.clientX-grip.x)<2&&Math.abs(t.clientY-grip.y)<2);
  if(t)grip.touch=t.identifier;
 }
 eventRoot?.addEventListener('touchstart',e=>{
  nativeStarts=Array.from(e.touches??[]).filter(t=>t.target===stick||stick.contains?.(t.target));
  matchNativeStart();
 },{capture:true,passive:true});
 function releaseNative(e){
  const live=Array.from(e.touches??[]);
  nativeStarts=nativeStarts.filter(t=>live.some(a=>a.identifier===t.identifier));
  if(grip?.type==='touch'&&(!live.length||grip.touch!=null&&!live.some(t=>t.identifier===grip.touch)))release();
 }
 for(const name of ['touchend','touchcancel'])eventRoot?.addEventListener(name,releaseNative,{capture:true,passive:true});
 for(const name of ['pointerup','pointercancel'])eventRoot?.addEventListener(name,release,true);
 stick.addEventListener('pointerdown',e=>{
  if(e.button!==0||!enabled())return;
  // A new primary touch cannot coexist with an old primary touch contact.
  if(grip?.type==='touch'&&e.pointerType==='touch'&&e.isPrimary&&e.pointerId!==grip.id)release();
  if(grip)return;
  grip={id:e.pointerId,x:e.clientX,y:e.clientY,type:e.pointerType,touch:null};matchNativeStart();e.preventDefault();
  // Synthetic pointer sequences have no browser capture; native fingers do.
  try{stick.setPointerCapture(e.pointerId);}catch{}
 });
 stick.addEventListener('pointermove',e=>{
  if(grip?.id!==e.pointerId)return;
  if(!enabled()||grip.type==='mouse'&&e.buttons===0){release(e);return;}
  const dx=e.clientX-grip.x,dy=e.clientY-grip.y,reach=Math.hypot(dx,dy),k=Math.min(1,36/(reach||1));
  x=dx*k/36;y=-dy*k/36;stick.style.setProperty('--dx',x*30+'px');stick.style.setProperty('--dy',-y*30+'px');
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(event,release);
 for(const [button,act,allowed] of [[jump,onJump,canAct],[run,()=>setRun(!running),enabled],[action,onAction,canInteract],[more,onMore,canInteract]]){
  if(!button)continue;
  let lastTouch=-Infinity;
  button.addEventListener('pointerdown',e=>{
   if(e.pointerType==='mouse'||e.button!==0||!allowed())return;
   lastTouch=Date.now();e.preventDefault();e.stopPropagation();act();
  });
  button.addEventListener('click',e=>{
   // Screen reader / keyboard activations do not have a preceding pointerdown.
   const mouse=e.pointerType==='mouse' || !('pointerType' in e)&&!e.sourceCapabilities?.firesTouchEvents&&Date.now()-lastTouch>650;
   if(allowed()&&(e.detail===0||mouse))act();
  });
 }
 setRun(false);
 function read(value){if(grip&&!enabled()){release();return 0;}return value;}
 return {get x(){return read(x);},get y(){return read(y);},get running(){return running;},
  reset(){release();nativeStarts=[];setRun(false);}
 };
}
