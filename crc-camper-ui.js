import {realmFit} from './realm-mode.js?v=178';
import {makePickerCelebrationAudio} from './picker-celebration.js?v=236';
import {makeCamperPreviews} from './crc-camper-preview.js?v=274zoeglbreviewcanvas';
import {PICKER_CHEER_MS} from './clay-avatar/picker-motion.js?v=241';
import {CAMPERS,PICKER_CAMPERS,CUTS,camperState,readCamper,writeCamper} from './camper-presets.js?v=251';
export const PICKER_OUTFIT_OPTIONS=Object.freeze([
 ['street','Street Clothes'],['tan','Tan Gear'],['white','White Gear'],['hunter','Hunter Gear'],['neutral','Neutral Gear']
]);
const safeOutfit=value=>PICKER_OUTFIT_OPTIONS.some(([id])=>id===value)?value:'street';
const camperName=profile=>profile.label.split(' · ')[0];
const make=(tag,text,attrs={})=>{const n=document.createElement(tag);n.textContent=text;for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
export function mountCamperLab(main,enabled,{apply=()=>{},stop=()=>{},getOutfit=()=>'street',onOutfit=()=>{},onChoose=()=>{},pickerMusicInput=null,soundEnabled=()=>true}={}){
 if(!enabled)return {get open(){return false;},state:null,start(){}};
 let storage;try{storage=window.sessionStorage;}catch{}
 let state=readCamper(storage),pending=0,salonMode=false,index=0,outfit='street',spotlight=false;
 const pageParams=new URLSearchParams(window.location.search);
 const forceLineup=pageParams.get('lineup')==='1';
 const lineupReview=pageParams.get('lineup-review')==='1';
 const phone=window.matchMedia('(max-width: 1050px), (any-pointer: coarse) and (max-width: 1440px)');
 const tabletLineup=window.matchMedia('(orientation: landscape) and (min-width: 680px) and (min-height: 560px) and (any-pointer: coarse)');
 const portraitLineup=window.matchMedia('(orientation: portrait) and (max-width: 1050px)');
 const handset=window.matchMedia('(max-width:600px), (orientation:landscape) and (max-height:550px) and (any-pointer:coarse)');
 const lineup=()=>!handset.matches&&(forceLineup||tabletLineup.matches||portraitLineup.matches);
 const compact=()=>phone.matches&&!lineup();
 const dialog=make('dialog','',{class:'camper-lab','aria-labelledby':'camper-lab-heading'});
 const heading=make('h1','',{id:'camper-lab-heading'}),lead=make('p','');
 const masthead=make('div','',{class:'camper-masthead','aria-hidden':'true'});masthead.append(make('span','✦'),make('span',lineupReview?'Realm World · Cast Review':'Realm World · Build 274 + Bailey'),make('span','✦'));
 const stage=make('div','',{class:'camper-stage'}),grid=make('div','',{class:'camper-grid'});
 const names=make('div','',{class:'camper-names',role:'group','aria-label':'Preview a camper'});
 const outfits=make('div','',{class:'camper-picker-outfits',role:'group','aria-label':'Choose starting clothes'});
 const pager=make('div','',{class:'camper-pager',role:'group','aria-label':'Browse campers'});pager.hidden=true;
 const prev=make('button','‹',{type:'button','aria-label':'Previous camper'}),next=make('button','›',{type:'button','aria-label':'Next camper'});
 const featuredLabel=make('div','',{class:'camper-featured-label','aria-live':'polite','aria-atomic':'true'});
 const featuredName=make('strong',''),featuredNumber=make('small','');featuredLabel.append(featuredName,featuredNumber);pager.append(prev,featuredLabel,next);
 const play=make('button','Play',{type:'button',class:'camper-play-cta'});
 const cardConfirm=make('div','',{class:'camper-card-confirm'});cardConfirm.hidden=true;
 const sky=make('div','',{class:'camper-sky','aria-hidden':'true'});
 for(const name of ['stars','sun','moon'])sky.append(make('i','',{class:'picker-'+name}));
 const ns='http://www.w3.org/2000/svg',dragon=document.createElementNS(ns,'svg');
 dragon.setAttribute('class','picker-dragon');dragon.setAttribute('viewBox','0 0 64 40');dragon.setAttribute('aria-hidden','true');
 for(const [kind,d] of [
  ['far-wing','M31 22C23 20 16 17 12 12L12 4L20 8L24 4L30 11L35 10L39 20Z'],
  ['near-wing','M33 23C25 23 17 25 13 32L16 20L12 16L19 13L17 4L29 12L35 17L40 20Z'],
  ['body','M2 21C8 24 14 24 21 23L29 19Q36 17 42 21L47 18L49 12L52 16L55 13L56 17L62 19L61 21L53 22L49 26Q42 30 36 29L34 33L30 32L31 28L25 26C16 29 8 27 2 21Z']
 ]){
  const path=document.createElementNS(ns,'path');path.setAttribute('class','picker-dragon-'+kind);path.setAttribute('d',d);dragon.append(path);
 }
 sky.append(dragon);
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('class','picker-landscape');
 svg.setAttribute('viewBox','0 0 720 380');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
 for(const [kind,d] of [['ridge','M0 223 Q78 171 145 206 T300 193 T451 205 T569 188 T720 219 V380 H0Z'],['meadow','M0 267 Q122 222 230 261 T461 258 T720 255 V380 H0Z']]){
  const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',d);path.setAttribute('class','picker-'+kind);svg.append(path);
 }
 sky.append(svg);stage.append(sky,grid,make('span','',{class:'picker-rain-layer','aria-hidden':'true'}),cardConfirm);
 const draw=makeCamperPreviews(stage,{soundEnabled}),celebration=makePickerCelebrationAudio(window);
 const actions=make('div','',{class:'camper-actions'}),back=make('a','×',{href:'./','aria-label':'Exit to camp view'}),cancel=make('button','×',{type:'button','aria-label':'Back to play'});
 const status=make('span','',{role:'status',class:'sr-only'});
 const toolbar=main.querySelector('#camp-dev-tools')??main.querySelector('header nav'),again=make('button','Campers',{type:'button'}),hair=make('button','Salon test',{type:'button'});
 toolbar?.append(again,hair);main.append(dialog,status);
 const outfitButtons=PICKER_OUTFIT_OPTIONS.map(([id,label])=>{
  const button=make('button',label,{type:'button','data-picker-outfit':id,'aria-pressed':'false'});
  button.onclick=()=>{if(!pending&&!salonMode)previewOutfit(id);};
  outfits.append(button);return [id,button];
 });
 function previewOutfit(value){
  outfit=safeOutfit(value);
  for(const [id,b] of outfitButtons)b.setAttribute('aria-pressed',String(id===outfit));
  draw.setOutfit(profileId=>realmFit(outfit,{},profileId),outfit);
 }
 const choices=make('div','',{class:'camper-choices'});choices.append(pager,names,play);
 prev.onclick=()=>greet((index+PICKER_CAMPERS.length-1)%PICKER_CAMPERS.length);
 next.onclick=()=>greet((index+1)%PICKER_CAMPERS.length);
 dialog.append(masthead,heading,lead,outfits,stage,choices,actions);
 if(pickerMusicInput)dialog.append(pickerMusicInput);
 const placeCardConfirm=()=>{
  const card=grid.children[index];
  if(!dialog.open||cardConfirm.hidden||!card)return;
  const bounds=card.getBoundingClientRect(),frame=stage.getBoundingClientRect();
  cardConfirm.style.setProperty('--card-x',(bounds.left-frame.left-(stage.clientLeft||0)+bounds.width/2)+'px');
  cardConfirm.style.setProperty('--card-y',(bounds.top-frame.top-(stage.clientTop||0)+bounds.height)+'px');
  cardConfirm.style.setProperty('--card-width',bounds.width+'px');
 };
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(placeCardConfirm).observe(grid);
 window.addEventListener?.('resize',placeCardConfirm);
 play.onclick=()=>{if(!pending&&!salonMode&&(compact()||spotlight))choose(PICKER_CAMPERS[index],grid.children[index]);};
 function feature(next){
  index=next;
  const mobile=compact()&&!salonMode;
  dialog.classList.toggle('camper-lineup',lineup()&&!salonMode);
  dialog.classList.toggle('camp-picker-handset',handset.matches&&!salonMode);
  stage.classList.toggle('picker-portrait-blocking',portraitLineup.matches&&!salonMode);
  pager.hidden=!mobile||!handset.matches;
  names.hidden=!mobile||handset.matches;choices.hidden=!mobile;
  featuredName.textContent=camperName(PICKER_CAMPERS[index]);
  featuredNumber.textContent=(index+1)+' of '+PICKER_CAMPERS.length;cardConfirm.hidden=mobile||!spotlight||!!pending;
  const confirmParent=mobile?choices:cardConfirm;
  if(play.parentElement!==confirmParent)confirmParent.append(play);
  stage.classList.toggle('picker-spotlight',!mobile&&spotlight);
  for(const [i,b] of [...grid.children].entries()){
   b.classList.toggle('camper-featured',mobile&&i===index);b.tabIndex=mobile?-1:0;
   b.setAttribute('aria-pressed',String((mobile||spotlight)&&i===index));
  }
  play.textContent='Play as '+camperName(PICKER_CAMPERS[index]);
  play.setAttribute('aria-label','Play as '+camperName(PICKER_CAMPERS[index]));
  for(const [i,b] of [...names.children].entries())b.setAttribute('aria-pressed',String(i===index));
  draw.focus(mobile?PICKER_CAMPERS[index].id:null);
  placeCardConfirm();
 }
 const viewportChanged=()=>{
  if(!dialog.open||salonMode)return;
  const active=Array.from(grid.children).indexOf(document.activeElement);
  if(active>=0&&!pending)index=active;
  feature(index);
  if(!pending&&dialog.contains(document.activeElement)&&document.activeElement.getClientRects().length===0)
   (compact()?(handset.matches?prev:names.children[index]):grid.children[index]).focus({preventScroll:true});
 };
 handset.addEventListener('change',viewportChanged);
 phone.addEventListener('change',viewportChanged);
 tabletLineup.addEventListener('change',viewportChanged);
 portraitLineup.addEventListener('change',viewportChanged);
 const use=(v,commitOutfit=false)=>{
  const profile=CAMPERS.find(p=>p.id===v.id);
  state=v;writeCamper(storage,v);if(commitOutfit)onOutfit(outfit);apply(profile,v.cut);
  status.textContent='Playing as '+camperName(profile)+'. Haircut: '+CUTS[v.cut]+'.';dialog.close();
 };
 const choose=(p,b)=>{
  if(pending)return;
  onChoose();
  for(const card of grid.querySelectorAll('button'))if(card!==b)card.setAttribute('aria-disabled','true');
  for(const chip of [...names.children,...outfits.children])chip.disabled=true;
  const name=camperName(p);
  b.setAttribute('aria-pressed','true');b.dataset.cheering='';
  play.disabled=prev.disabled=next.disabled=true;cardConfirm.hidden=true;stage.classList.remove('picker-spotlight');
  lead.textContent='Let’s go, '+name+'!';
  draw.cheer(p.id,()=>celebration.play(draw.reduced));
  pending=setTimeout(()=>{pending=0;if(dialog.open)use(camperState(p.id),true);},draw.reduced?350:PICKER_CHEER_MS);
 };
 function greet(i,keyboard=false){
  if(pending||salonMode)return;
  spotlight=true;feature(i);
  draw.attend(PICKER_CAMPERS[i].id);
  if(keyboard&&!compact())play.focus({preventScroll:true});
 }
 function open(salon){
  if(dialog.open)return;
  salonMode=salon;spotlight=false;cardConfirm.hidden=true;stage.classList.remove('picker-spotlight');index=Math.max(0,PICKER_CAMPERS.findIndex(p=>p.id===state?.id));
  if(!salon&&(pageParams.get('bailey')==='chair-idle'||pageParams.get('bailey-chair')==='canvas'&&!lineupReview))index=PICKER_CAMPERS.findIndex(p=>p.id==='waves');
  stop();dialog.classList.toggle('camper-select',!salon);dialog.classList.toggle('camper-lineup',lineup()&&!salon);heading.textContent=salon?'Try a haircut':'Choose your camper';
  lead.classList.toggle('sr-only',!salon);lead.textContent=salon?'Hair changes here carry straight into play. This is a salon test, not a shop location.':'';
  grid.classList.toggle('camper-cuts',salon);stage.classList.toggle('camper-stage-salon',salon);
  play.disabled=prev.disabled=next.disabled=false;pager.hidden=true;masthead.hidden=salon;choices.hidden=outfits.hidden=salon;
  if(pickerMusicInput)pickerMusicInput.hidden=salon;
  for(const [,b] of outfitButtons)b.disabled=false;
  if(!salon)previewOutfit(getOutfit());
  names.hidden=salon;names.replaceChildren();grid.replaceChildren();actions.replaceChildren(state?cancel:back);
  const entries=[];
  if(salon){for(const [id,label] of Object.entries(CUTS)){const b=make('button',label,{type:'button','aria-pressed':String(state.cut===id)});b.onclick=()=>use(camperState(state.id,id));grid.append(b);}}
  else for(const p of PICKER_CAMPERS){
   const name=camperName(p);
   const b=make('button','',{type:'button','aria-label':name,'aria-pressed':'false',class:'camper-choice','data-camper':p.id});
   const stand=make('span','',{class:'camper-stand','aria-hidden':'true'});
   const canvas=make('canvas','',{class:'camper-portrait','aria-hidden':'true'});
   const burst=make('span','',{class:'camper-burst','aria-hidden':'true'});
   const storm=make('span','',{class:'camper-storm', 'aria-hidden':'true'});
   for(const layer of ['cloud','exposure','drift'])storm.append(make('i','',{class:'storm-'+layer}));
   burst.classList.add('camper-storm-foreground');
   burst.append(make('span','',{class:'storm-wind'}));
   stand.append(storm,canvas,burst);
   const label=make('span','',{class:'camper-card-label'});label.append(make('strong',name));
   const i=entries.length;
   const chip=make('button',name,{type:'button','aria-pressed':'false'});
   chip.onclick=()=>greet(i);names.append(chip);
   b.append(stand,label);entries.push({profile:p,canvas});
   b.onclick=e=>{if(!compact())greet(i,e?.detail===0);};
   grid.append(b);
  }
  dialog.showModal();draw.mount(entries);if(!salon)draw.unlockSound();
  if(!salon)feature(index);
  (compact()&&!salon?(handset.matches?prev:names.children[index]):grid.querySelector('button')).focus({preventScroll:true});
 }
 dialog.addEventListener('pointerdown',()=>draw.unlockSound(),{capture:true});
 dialog.addEventListener('keydown',()=>draw.unlockSound(),{capture:true});
 dialog.addEventListener('cancel',e=>{if(!state)e.preventDefault();});
 dialog.addEventListener('close',()=>{if(dialog.open)return;clearTimeout(pending);pending=0;draw.stop();});
 cancel.onclick=()=>dialog.close();again.onclick=()=>open(false);hair.onclick=()=>{if(state)open(true);};
 return {setLocalStormSound:(kind,file)=>draw.setLocalStormSound(kind,file),clearLocalStormSounds:()=>draw.clearLocalStormSounds(),replayStorm:()=>{if(dialog.open&&!salonMode&&!pending)draw.replayStorm();},get open(){return dialog.open;},get state(){return state;},get picking(){return dialog.open&&!salonMode&&!pending;},start(force=false){if(state&&!force)apply(CAMPERS.find(p=>p.id===state.id),state.cut);else open(false);}};
}
