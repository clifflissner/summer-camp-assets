export const AXE_PRICE=8, TENT_PRICE=18, GOAL=5, HITS=6, YIELD=5;
export const PLACES=Object.freeze([
 {id:'shop',label:'Woodsman’s shop',x:144,y:352,touch:[159,355],kind:'shop'},
 {id:'fir',label:'Living pine',x:387,y:252,touch:[391,272],kind:'living'},
 {id:'snagA',label:'Dead oak',x:312,y:363,touch:[321,376],kind:'dead'},
 {id:'snagB',label:'Dead birch',x:579,y:281,touch:[581,300],kind:'dead'},
 {id:'plot',label:'Hut plot',x:669,y:383,touch:[661,410],kind:'plot'},
 {id:'pitch',label:'Tent pitch',x:493,y:389,touch:[493,411],kind:'pitch'},
 {id:'trail',label:'Forest trail',x:430,y:170,touch:[432,197],kind:'trail'}
]);
export const initial=()=>({coins:24,axe:false,tent:false,pitched:false,carry:false,built:0,damage:{snagA:0,snagB:0},picked:{snagA:0,snagB:0}});
export function actionLabel(state,id){
 const kind=PLACES.find(x=>x.id===id)?.kind;
 if(kind==='shop')return state.axe?'Talk to the woodsman':'Buy axe · '+AXE_PRICE+' coins';
 if(kind==='living')return 'Try this tree';
 if(kind==='dead')return state.picked[id]>=YIELD?'Inspect stump':state.damage[id]>=HITS?'Pick up one log':'Chop deadwood · '+state.damage[id]+'/'+HITS;
 if(kind==='plot')return state.built>=GOAL?'See finished hut':'Deliver one log';
 if(kind==='pitch')return state.pitched?'Enter tent':state.tent?'Pitch the tent':'Check tent pitch';
 if(kind==='trail')return 'Explore the forest trail';
 return '';
}
export function use(state,id){
 const kind=PLACES.find(x=>x.id===id)?.kind;
 const reply=(text,event='none',patch={})=>({state:{...state,...patch},text,event});
 if(id==='buy-tent'){
  if(state.tent)return reply('The tent is yours. The marked pitch is down the trail.');
  if(state.coins<TENT_PRICE)return reply('A tent costs '+TENT_PRICE+' coins. Finish the hut to earn a six-coin bonus, or restart and try the tent route first.');
  return reply('Tent packed. Bring it to the tent pitch.','buy',{tent:true,coins:state.coins-TENT_PRICE});
 }
 if(kind==='shop'){
  if(state.axe)return reply('Bare branches and cracked bark mark deadwood. Green needles mean the tree stays.');
  if(state.coins<AXE_PRICE)return reply('You need '+AXE_PRICE+' coins for the axe.');
  return reply('Axe packed. Look for the dead oak or dead birch.', 'buy',{axe:true,coins:state.coins-AXE_PRICE});
 }
 if(kind==='living')return reply('This pine is alive. Leave it growing and look for bare, weathered deadwood.','protect');
 if(kind==='dead'){
  if(state.picked[id]>=YIELD)return reply('All five logs from this tree have been gathered.');
  if(state.damage[id]>=HITS){
   if(state.carry)return reply('You’re already carrying a log. Deliver it to the hut plot first.');
   if(state.built>=GOAL)return reply('Your hut is finished. You can leave the rest of this wood here.');
   const n=state.picked[id]+1;
   return reply('Carrying one log. '+(YIELD-n)+' left here.','gather',{carry:true,picked:{...state.picked,[id]:n}});
  }
  if(state.carry)return reply('Deliver the log you’re carrying before chopping again.');
  if(!state.axe)return reply('Visit the woodsman for an axe first.');
  const n=state.damage[id]+1;
  return reply(n===HITS?'Timber! Five logs are ready for pickup.':n===HITS-1?'The trunk is leaning. One more swing.':'The notch is getting deeper. '+n+' of '+HITS+' swings.',n===HITS?'fell':'chop',{damage:{...state.damage,[id]:n}});
 }
 if(kind==='plot'){
  if(state.built>=GOAL)return reply('Your little hut is ready.');
  if(!state.carry)return reply('No log in your arms yet. Look for deadwood in the clearing.');
  const built=state.built+1;
  return reply(built>=GOAL?'Your hut is ready. The woodsman adds six coins for finishing the job.':'Log delivered. '+built+' of '+GOAL+' in place.',built>=GOAL?'complete':'deposit',{built,carry:false,coins:state.coins+(built>=GOAL?6:0)});
 }
 if(kind==='pitch'){
  if(state.pitched)return reply('Your tent is ready.','enter');
  if(!state.tent)return reply('Pick up a tent at the woodsman’s shop first.');
  if(state.carry)return reply('Set down your log at the hut plot before pitching the tent.');
  return reply('Tent pitched. Step inside whenever you like.','pitch',{pitched:true});
 }
 if(kind==='trail')return reply('Follow the trail into the Ichneumon clearing.','trail');
 return reply('Walk to a landmark first.');
}
