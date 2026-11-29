import {GOAL, HITS, TENT_PRICE, PLACES, initial, use, actionLabel} from './western-front-rules.js?v=2';
import {makeWoodSound} from './western-front-sound.js';
const $=id=>document.getElementById(id),svg=$('glade'),report=$('report'),landmarks=$('chips'),actions=$('actions');
const sound=makeWoodSound();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let seed=174;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function el(name,attributes={},children=''){return '<'+name+' '+Object.entries(attributes).map(([k,v])=>k+'="'+v+'"').join(' ')+'>'+children+'</'+name+'>';}
const path=(d,fill,rest={})=>el('path',{d,fill,...rest});
const rect=(x,y,w,h,fill,rx=4,rest={})=>el('rect',{x,y,width:w,height:h,fill,rx,...rest});
const dot=(cx,cy,rx,ry,fill,rest={})=>el('ellipse',{cx,cy,rx,ry,fill,...rest});
const line=(d,stroke,width,rest={})=>path(d,'none',{stroke,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',...rest});
const group=(x,y,inside,rest={})=>el('g',{transform:'translate('+x+' '+y+')',...rest},inside);
const cutLog=(x,y,w=28)=>group(x,y,rect(0,-7,w,15,'#745039',6)+line('M3 -4h'+(w-6),'#a47a50',2)+dot(w,0,7,7,'#d8a572')+dot(w,0,4,4,'#c08f5f')+line('M'+(w-2)+' 0h2','#91663e',1.3));
const wood=(d,brown='#7c624c',w=9)=>line(d,brown,w);
function conifer(x,y,size,light=false){
 return group(x,y,el('g',{transform:'scale('+size+')'},dot(0,1,31,12,'#2133275a')+rect(-6,-45,12,47,'#684c35',3)
  +path('M-36 -29Q-29 -40 -20 -54L-25 -55Q-11 -80 0 -113Q8 -84 26 -58L20 -56Q22 -42 38 -28Q-1 -13 -36 -29Z',light?'url(#pine)':'#315c45')
  +path('M-29 -35Q-16 -44 -10 -60L-17 -59Q-5 -79 0 -103L12 -73L8 -70L20 -46Q2 -37 -29 -35Z',light?'#5a8454':'#406c4e')
  +line('M0 -97Q-1 -69 2 -47','#94a86a',2.3,{opacity:.38})));
}
function snag(id,birch){
 const bark=birch?'#b4a18b':'#8a715b',dark=birch?'#756652':'#543c31',p=PLACES.find(o=>o.id===id);
 const branches=(birch?'M0 -2Q6 -45 -2 -76L3 -119 M1 -57L-22 -76L-33 -76 M1 -85l26 -18 8 -19':'M-2 -2Q-10 -35 -3 -63L-3 -104 M-5 -49L-33 -64L-42 -80 M-3 -72L21 -89L37 -84 M-1 -91L-20 -111');
 return group(p.x,p.y,dot(1,3,33,12,'#24362662')+
   el('g',{id:'trunk-'+id},wood(branches,dark,13)+wood(branches,bark,9)+line(birch?'M-3 -27l7 -1 M0 -50l7 -1 M-4 -68l7 -2 M-1 -94l7 -3':'M-6 -9l-2 -24 4 -22 M-3 -60l2 -30','#d4b69c',2.6)+dot(birch?3:-3,birch?-119:-104,4,3,'#e0bf96'))+
   el('g',{id:'stump-'+id,visibility:'hidden'},rect(-9,-15,18,17,bark,4)+dot(0,-14,9,5,'#e6b488')+dot(0,-14,5,2.8,'#ba825e'))+
   el('g',{id:'notch-'+id,visibility:'hidden'},path('M-8 -24L4 -22L-9 -18Z','#e4c28d')+line('M-8 -21L3 -22','#a27b56',1.8))+
   el('g',{id:'logs-'+id,visibility:'hidden'},Array.from({length:5},(_,i)=>el('g',{id:'log-'+id+'-'+i,'data-log':id},cutLog(12+((i%2)*12),5+(i*8),27+i%3*5))).join('')),{'data-site':id,class:'landmark'});
}
function shop(){
 return group(144,350,dot(0,7,73,24,'#23332960')+rect(-56,-76,112,78,'url(#hut)',7)+path('M-67 -67L-27 -115L40 -111L66 -68Z','#a26745')+
 line('M-63 -68L-27 -112L40 -108L64 -69','#ce9b67',5)+line('M-54 -83L50 -83 M-42 -97L44 -97','#885237',4)+rect(-20,-66,40,23,'#ead4a4',7)+
 el('text',{x:0,y:-50,'text-anchor':'middle',fill:'#3c322e','font-size':12,'font-weight':750},'WOODS')+rect(-12,-40,24,40,'#644f38',5)+rect(-49,-57,22,22,'#eab86a',3)+rect(26,-57,22,22,'#eab86a',3)+
 line('M-38 -57v22m-11 -11h22m66 -11v22m-11 -11h22','#8b613f',2)+cutLog(32,-3,17),{'data-site':'shop',class:'landmark'});
}
function plot(){
 const floor=path('M-57 -8L-26 -36L48 -31L65 -3L36 17L-38 15Z','#866045')+line('M-49 -9L51 -4 M-47 0L45 6 M-38 10L36 13','#c79662',3);
 const cabin=path('M-51 -12V-64H51V-15L34 9L-42 7Z','url(#hut)')+path('M-63 -60L-23 -110L31 -105L66 -61L34 -52Z','#9e6149')+line('M-63 -60L-23 -110L31 -105L66 -61','#c18a5a',4)+rect(-8,-46,24,48,'#77583d',4)+rect(-39,-49,21,21,'#f0bb76',3)+rect(26,-47,17,19,'#f0bb76',3)+line('M-28 -49v21m-11 -10h21m56 -9v18m-9 -9h17','#8a573f',2);
 return group(669,383,dot(0,2,77,25,'#31492d70')+path('M-57 -10L-22 -38L45 -32L65 -3L36 18L-38 15Z','#a18660',{stroke:'#ffe4a5','stroke-width':2,'stroke-dasharray':'5 6'})+
 el('g',{id:'floor',visibility:'hidden'},floor+Array.from({length:4},(_,i)=>el('g',{id:'delivered-'+i,visibility:'hidden'},cutLog(-52+i*4,-29+i*8,79-i*2))).join(''))+
 el('g',{id:'cabin',visibility:'hidden'},floor+cabin),{'data-site':'plot',class:'landmark'});
}
function pitch(){
 return group(493,390,dot(0,1,48,20,'#415a427d')+path('M-39 4L-23 -24L25 -25L45 -1L23 12L-25 13Z','#857655',{stroke:'#ffdfa3','stroke-width':2,'stroke-dasharray':'4 5'})+
 el('g',{id:'tent-outer',visibility:'hidden'},dot(2,0,38,13,'#2a413275')+path('M-37 -1L-6 -61L32 -51L46 -2L16 11Z','#b67d55')+
 path('M-37 -1L-6 -61L16 11Z','#d9a963')+path('M-25 1L-7 -48L9 8Z','#503d36')+path('M-24 1L-7 -48L-12 2Z','#edbb74')+line('M-37 0L-47 8M16 10L31 15M45 -2L55 6','#fee2a7',1.6)),{'data-site':'pitch',class:'landmark'});
}
function trailSign(){
 return group(430,175,dot(0,3,34,9,'#24362660')+rect(-3,-37,6,40,'#785b42',2)+path('M-36 -30L20 -33L34 -44L21 -55L-36 -54Z','#b79a60')+line('M-22 -43h39l-6 -5m6 5l-6 5','#4c4935',3),{'data-site':'trail',class:'landmark'});
}
const defs='<defs><linearGradient id="meadow" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#91a875"/><stop offset="1" stop-color="#5c754e"/></linearGradient><linearGradient id="pine" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#6a925b"/><stop offset="1" stop-color="#356049"/></linearGradient><linearGradient id="hut" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#bd915e"/><stop offset="1" stop-color="#966e4e"/></linearGradient><radialGradient id="light"><stop stop-color="#ffdb93" stop-opacity=".64"/><stop offset="1" stop-color="#c9b680" stop-opacity="0"/></radialGradient></defs>';
let map=defs+rect(0,0,800,480,'url(#meadow)',0)+
 path('M0 0H800V178Q633 126 516 163Q287 190 129 152Q58 143 0 156Z','#6b8b65')+
 path('M0 454Q117 356 234 307Q364 251 453 273Q543 295 678 382L800 441V480H748Q632 436 565 387Q443 298 349 310Q182 340 115 408L43 480H0Z','#b7a47a')+
 path('M0 463Q114 387 224 335Q396 270 501 335Q672 441 797 477L800 480H780Q637 448 486 350Q381 291 236 353Q82 418 25 480H0Z','#c8b487');
for(let i=0;i<100;i++){const x=rand()*800,y=124+rand()*350,r=1+rand()*4;map+=dot(x,y,r,r*.39,i%2?'#dbeaab40':'#40563836');}
for(let i=0;i<28;i++){const x=((i%14)-.1)*62+rand()*24,y=87+Math.floor(i/14)*61+rand()*24;map+=conifer(x,y,.66+rand()*.55);}
map+=dot(233,111,222,175,'url(#light)')+conifer(67,271,1.16)+conifer(751,257,1.26)+conifer(697,233,.87)+conifer(214,231,.79);
map+=line('M426 277Q452 219 429 168Q402 131 414 99','#c1ae83',13,{opacity:.72});
map+=trailSign()+shop()+group(0,0,conifer(387,252,1.10,true),{'data-site':'fir',class:'landmark'})+snag('snagA',false)+snag('snagB',true)+pitch()+plot();
map+=PLACES.map(p=>group(p.x,p.y+27,el('text',{'text-anchor':'middle',class:'target-label'},p.label))).join('');
map+=el('g',{id:'target',visibility:'hidden'},dot(0,0,17,7,'none',{stroke:'#ffe6a8','stroke-width':2.5,'stroke-dasharray':'4 3'}));
map+=el('g',{id:'avatar'},dot(0,2,13,5,'#263d355f')+el('g',{id:'stride'},line('M-5 -11l-2 9m11 -9l2 9','#374b54',5)+rect(-10,-26,20,17,'#bc7185',8)+dot(0,-31,10,11,'#e0a678')+path('M-11 -29Q-14 -44 1 -43Q10 -45 12 -34L5 -36L0 -32Z','#3b2b32')+rect(-11,-22,7,10,'#a44b53',5)+el('g',{id:'load',visibility:'hidden'},cutLog(-16,-9,31))+el('g',{id:'axe',visibility:'hidden'},line('M9 -13l14 -16','#754f35',3)+path('M16 -31L27 -34L31 -25L23 -23Z','#c2cacf'))));
svg.innerHTML=map;
const roomDialog=$('interior'),room=$('room');let restoreFocus=null;
let state=initial(),x=185,y=406,dest=null,at=null,ready=false,previous=performance.now(),moving=0,busyUntil=0;
const keys=new Set();const quick=new Map();
for(const p of PLACES){const b=document.createElement('button');b.type='button';b.textContent=p.label;b.onclick=()=>go(p.id);landmarks.append(b);quick.set(p.id,b);}
const useButton=document.createElement('button'),tentButton=document.createElement('button');
useButton.type=tentButton.type='button';useButton.hidden=tentButton.hidden=true;actions.append(useButton,tentButton);
tentButton.onclick=()=>act('buy-tent');
function enter(which){
 if(roomDialog.open)return;
 keys.clear();restoreFocus=document.activeElement;
 $('room-name').textContent=which==='tent'?'Inside the tent':'Ichneumon clearing';
 room.title=$('room-name').textContent;
 room.src=which==='tent'?'./western-tent.html':'./ichneumon.html?from=western';
 roomDialog.showModal();$('leave').focus();
}
$('leave').onclick=()=>roomDialog.close();
roomDialog.addEventListener('close',()=>{room.removeAttribute('src');restoreFocus?.focus();});
addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==room.contentWindow)return;
 if(['western-tent-exit','western-clearing-exit'].includes(e.data?.type)&&roomDialog.open)roomDialog.close();
});
$('sound').onclick=()=>{sound.muted=!sound.muted;if(!sound.muted)sound.ready();$('sound').textContent=sound.muted?'Sound off':'Sound on';$('sound').setAttribute('aria-pressed',String(!sound.muted));};
function go(id){
 const p=PLACES.find(o=>o.id===id);if(!p)return;
 if(performance.now()<busyUntil)return;
 if(at===id&&ready)return;
 at=id;dest={x:p.touch[0],y:p.touch[1]};ready=false;
 $('target').setAttribute('visibility','visible');$('target').setAttribute('transform','translate('+dest.x+' '+dest.y+')');
 report.textContent='Heading to the '+p.label.toLowerCase()+'.';renderUi();
}
function renderUi(){
 $('coins').textContent=state.coins+' coins';$('tool').textContent=state.axe?'Axe packed':'No axe';$('carry').textContent=state.carry?'One log carried':'Hands free';
 $('camp-kit').textContent=state.pitched?'Tent pitched':state.tent?'Tent packed':'No tent';
 $('build').textContent=state.built>=GOAL?'Hut built':'Hut: '+state.built+'/'+GOAL+' logs';
 for(const [id,b] of quick)b.toggleAttribute('data-selected',id===at);
 const text=ready?actionLabel(state,at):'';useButton.hidden=!text;
 if(text)useButton.textContent=text;
 tentButton.hidden=!ready||at!=='shop'||state.tent;
 tentButton.textContent='Buy tent · '+TENT_PRICE+' coins';
 $('axe').setAttribute('visibility',state.axe&&!state.carry?'visible':'hidden');
 $('load').setAttribute('visibility',state.carry?'visible':'hidden');
 $('tent-outer').setAttribute('visibility',state.pitched?'visible':'hidden');
 for(const id of ['snagA','snagB']){
  $('trunk-'+id).setAttribute('visibility',state.damage[id]>=HITS?'hidden':'visible');
  $('stump-'+id).setAttribute('visibility',state.damage[id]>=HITS?'visible':'hidden');
  $('notch-'+id).setAttribute('visibility',state.damage[id]>0&&state.damage[id]<HITS?'visible':'hidden');
  $('logs-'+id).setAttribute('visibility',state.damage[id]>=HITS?'visible':'hidden');
  for(let i=0;i<5;i++)$('log-'+id+'-'+i).setAttribute('visibility',i>=state.picked[id]?'inherit':'hidden');
 }
 $('floor').setAttribute('visibility',state.built>0&&state.built<GOAL?'visible':'hidden');
 $('cabin').setAttribute('visibility',state.built>=GOAL?'visible':'hidden');
 for(let i=0;i<4;i++)$('delivered-'+i).setAttribute('visibility',i<state.built?'inherit':'hidden');
}
function arrive(p){
 const fresh=at!==p.id||!ready;
 at=p.id;ready=true;dest=null;$('target').setAttribute('visibility','hidden');
 if(fresh){
  report.textContent=p.kind==='dead'?'Bare branches and weathered bark. This tree is dead.':p.kind==='living'?'Green needles and healthy branches. This tree is alive.':'At the '+p.label.toLowerCase()+'.';
  renderUi();
 }
}
function act(command=null){
 if(!at||!ready||roomDialog.open||performance.now()<busyUntil)return;
 const r=use(state,command??at),id=at;
 report.textContent=r.text;
 const resolve=()=>{state=r.state;renderUi();if(r.event==='enter')enter('tent');if(r.event==='trail')enter('clearing');};
 if(r.event==='chop'||r.event==='fell'){
  sound.ready();
  const falls=r.event==='fell',length=reduce.matches?0:falls?1000:360;
  busyUntil=performance.now()+length;useButton.disabled=length>0;
  if(length){
   $('axe').animate?.([{transform:'rotate(-23deg)'},{transform:'rotate(31deg)',offset:.54},{transform:'rotate(0deg)'}],{duration:Math.min(340,length)});
   if(falls){
    const trunk=$('trunk-'+id);
    trunk.animate?.([{transformOrigin:'0px 0px',transform:'rotate(0deg)'},{transformOrigin:'0px 0px',transform:'rotate(12deg)',offset:.41},{transformOrigin:'0px 0px',transform:'rotate(94deg)'}],{duration:940,easing:'cubic-bezier(.54,.02,.79,.38)',fill:'forwards'});
   }else $('trunk-'+id).animate?.([{transform:'rotate(0deg)'},{transform:'rotate(3deg)'},{transform:'rotate(0deg)'}],{duration:240});
  }
  if(!length){setTimeout(()=>sound.play(falls?'thud':'chop'),40);resolve();}
  else{
   setTimeout(()=>sound.play(falls?'crack':'chop'),110);
   setTimeout(()=>{if(falls)sound.play('thud');resolve();useButton.disabled=false;},length);
  }
 }else resolve();
}
useButton.onclick=()=>act();
function reset(){for(const g of svg.querySelectorAll('[id^=trunk-]'))g.getAnimations?.().forEach(a=>a.cancel());state=initial();x=185;y=406;dest=at=null;ready=false;$('axe').setAttribute('visibility','hidden');$('target').setAttribute('visibility','hidden');renderUi();report.textContent='Start at the woodsman’s shop to pick up an axe.';}
$('reset').onclick=()=>{if(performance.now()>=busyUntil)reset();};
svg.onclick=e=>{const id=e.target.closest('[data-site]')?.getAttribute('data-site');const log=e.target.closest('[data-log]');if(log&&ready&&at===id){act();return;}if(id)go(id);};
const moves={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]};
addEventListener('keydown',e=>{
 if(roomDialog.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.matches('textarea,input,select'))return;
 const k=e.key.toLowerCase();
 if(moves[k]){e.preventDefault();keys.add(k);}
 if(k==='e'&&!e.repeat){e.preventDefault();act();}
});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>keys.clear());
function frame(now){
 const dt=Math.max(0,Math.min(.08,(now-previous)/1000));previous=now;let dx=0,dy=0;
 if(now>=busyUntil){
  if(keys.size){dest=null;$('target').setAttribute('visibility','hidden');for(const k of keys){dx+=moves[k][0];dy+=moves[k][1];}}
  else if(dest){dx=dest.x-x;dy=dest.y-y;}
  const d=Math.hypot(dx,dy);
  if(d>0){const s=keys.size?dt*156:Math.min(d,dt*172);x=clamp(x+dx*s/d,46,754);y=clamp(y+dy*s/d,181,455);moving+=s;}
  if(dest&&Math.hypot(dest.x-x,dest.y-y)<3)arrive(PLACES.find(p=>p.id===at));
  if(!dest&&keys.size){
   const near=PLACES.find(p=>Math.hypot(p.touch[0]-x,p.touch[1]-y)<27);
   if(near)arrive(near);else if(ready){ready=false;at=null;renderUi();}
  }
 }
 $('avatar').setAttribute('transform','translate('+x+' '+y+')');
 const step=reduce.matches||(!dx&&!dy)?0:Math.sin(moving*.28);
 $('stride').setAttribute('transform','translate(0 '+(-Math.abs(step)*2)+') rotate('+(step*3)+')');
 requestAnimationFrame(frame);
}
renderUi();requestAnimationFrame(frame);
