const stage=document.querySelector('.stage'),status=document.querySelector('#status'),action=document.querySelector('#action'),reset=document.querySelector('#reset');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const phases={
 ready:['One little egg. It’s almost ready to hatch.','Hatch the egg'],
 rock:['The egg rocks in the straw. Something’s tapping from inside.','Hatching…'],
 crack:['A tiny crack runs down the shell.','Hatching…'],
 split:['The shell pops open!','Hatching…'],
 hatched:['A golden chick hops out and blinks at you.','Say hello']
};
let timers=[],peepTimer=0,peeps=0;
function show(phase){
 stage.dataset.phase=phase;
 status.textContent=phases[phase][0];action.textContent=phases[phase][1];
 action.disabled=!['ready','hatched'].includes(phase);
 reset.hidden=phase==='ready';
}
function clear(){
 timers.forEach(clearTimeout);timers=[];
 clearTimeout(peepTimer);stage.dataset.peep='false';peeps=0;
}
function hatch(){
 if(stage.dataset.phase!=='ready')return;
 clear();show('rock');reset.focus({preventScroll:true});
 const speed=reduced.matches?.42:1;
 for(const [ms,phase] of [[1240,'crack'],[2350,'split'],[3650,'hatched']]){
  timers.push(setTimeout(()=>{show(phase);if(phase==='hatched'&&document.activeElement===reset) action.focus({preventScroll:true});},ms*speed));
 }
}
action.addEventListener('click',()=>{
 if(stage.dataset.phase==='ready'){hatch();return;}
 if(stage.dataset.phase!=='hatched')return;
 clearTimeout(peepTimer);stage.dataset.peep='false';void stage.offsetWidth;stage.dataset.peep='true';
 status.textContent=++peeps%2?'Peep! The chick answers with a little hop.':'Another happy peep. It’s getting braver!';
 peepTimer=setTimeout(()=>{stage.dataset.peep='false';},680);
});
reset.addEventListener('click',()=>{clear();show('ready');action.focus({preventScroll:true});});
show('ready');
