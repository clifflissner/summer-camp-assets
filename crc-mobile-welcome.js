const SEEN='rw-mobile-welcome-v1';
export const wantsMobileWelcome=(params,mobile)=>
 mobile&&!params.has('view')&&params.get('mode')!=='walkthrough'&&params.get('play')!=='1';
export function mountMobileWelcome({dialog,enabled,standalone,storage,choose}){
 let seen=false;
 try{seen=storage?.getItem(SEEN)==='yes';}catch{}
 if(!enabled||seen){choose();return;}
 const play=dialog.querySelector('button'),tips=dialog.querySelector('details');
 tips.hidden=standalone;
 let started=false;
 const begin=()=>{
  if(started)return;started=true;
  try{storage?.setItem(SEEN,'yes');}catch{}
  if(dialog.open)dialog.close();choose();
 };
 play.onclick=begin;
 dialog.addEventListener('cancel',e=>{e.preventDefault();begin();});
 dialog.showModal();play.focus({preventScroll:true});
}
