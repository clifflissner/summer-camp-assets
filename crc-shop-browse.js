import {CAMPUS_FITS} from './campus-wardrobe.js?v=213';
import {realmStoreStock} from './crc-realm-stock.js?v=175';
import {storeCatalog} from './crc-shop-art.js?v=213';

// A single dialog for displays, wearable gear, and the playable Ice Cube counter.
export function mountCrcShopBrowse(main,{wardrobe=null,packButton=null,wear=()=>{},onPurchase=()=>{},openGuide=null,effects=null}={}){
 const el=(tag,cls='',text='')=>{
  const e=main.ownerDocument.createElement(tag);
  if(cls)e.className=cls;if(text)e.textContent=text;return e;
 };
 const launch=el('button','crc-shop-launch','Browse counter');
 launch.type='button';launch.hidden=true;main.append(launch);
 const pack=packButton??el('button','crc-pack-launch','Backpack');
 pack.type='button';pack.hidden=!wardrobe;if(!packButton)main.append(pack);

 const modal=el('dialog','crc-shop-menu');modal.setAttribute('aria-label','Browse shop');
 const eyebrow=el('p','crc-shop-eyebrow'),title=el('h2'),grid=el('div','crc-shop-list');
 const wallet=el('p','crc-shop-wallet'),wearGrid=el('div','crc-shop-list'),fitTitle=el('h3','crc-fit-title','Wear it out of the shop');
 const buy=el('button','crc-fit-action');buy.type='button';buy.hidden=true;
 const guide=el('button','crc-pack-guide','Open Field Guide');guide.type='button';guide.hidden=true;
 const note=el('p','crc-shop-note'),close=el('button','crc-shop-close','Back to shop');close.type='button';
 note.setAttribute('aria-live','polite');
 const iceActions=el('div','ice-cube-actions');iceActions.hidden=true;

 modal.append(eyebrow,title,wallet,guide,fitTitle,wearGrid,note,buy,grid,close,iceActions);main.append(modal);
 const stylesheet=el('link');stylesheet.rel='stylesheet';stylesheet.href=new URL('./crc-shop-browse.css?v=215',import.meta.url).href;main.ownerDocument.head.append(stylesheet);
 let current=null,roomId=null,mode='shop',worldMode='camp',guideHandoff=false;
 function chooseWear(item,button){
  const set=(text)=>{const v=wardrobe.view(),owned=v.owned.includes(item.id),on=v.on[item.slot]===item.id;
   wallet.textContent=v.balance+' Twills · Playtest only';
   buy.textContent=on?'Take off':owned?'Wear it':'Buy & wear · '+item.price+' Twills';
   buy.hidden=false;note.textContent=text??item.note;
  };
  for(const child of [...grid.children,...wearGrid.children])child.setAttribute('aria-pressed',String(child===button));
  buy.onclick=()=>{const r=wardrobe.use(item.id);if(r.ok){wear();if(r.status==='bought')effects?.play('purchase');}
   if(r.ok&&mode==='pack')button.textContent=item.name+(r.status==='removed'?' · Packed':' · Wearing');
   set(r.ok?(r.status==='removed'?'Back in your wardrobe.':'Now wearing '+item.name+'.'):r.status==='unaffordable'?'Not enough Twills.':'This browser could not save the change.');
  };
  set();
 }

 function arrangeIce(ice){
  modal.classList.toggle('ice-cube-menu',ice);
  modal.classList.toggle('ice-cube-blue',ice&&roomId==='refresh');
  iceActions.hidden=!ice;
  grid.classList.toggle('ice-cube-shelves',ice);
  if(ice)iceActions.append(note,buy,close);
  else{modal.insertBefore(note,grid);modal.insertBefore(buy,grid);modal.insertBefore(close,iceActions);}
 }
 function displayPack(){
  arrangeIce(false);guide.hidden=!openGuide;
  eyebrow.textContent='Gear and Field Guide';title.textContent='Backpack';
  grid.replaceChildren();wearGrid.replaceChildren();buy.hidden=true;buy.onclick=null;
  const v=wardrobe.view();wallet.hidden=false;wallet.textContent=v.balance+' Twills · Playtest only';
  fitTitle.hidden=wearGrid.hidden=false;fitTitle.textContent='Your clothes';
  note.textContent='Your starter outfit stays with you. Take something off to return to your starter clothes for that slot.';
  const starter=el('button','crc-shop-choice','Starter outfit');starter.type='button';wearGrid.append(starter);
  starter.onclick=()=>{
   const active=CAMPUS_FITS.filter(item=>wardrobe.view().on[item.slot]===item.id);
   for(const item of active)wardrobe.use(item.id);
   wear();displayPack();note.textContent='Back in your starter outfit.';wearGrid.firstElementChild?.focus();
  };
  for(const item of wardrobe.stocked?.()??[]){
   const b=el('button','crc-shop-choice',item.name+' ×'+item.quantity);
   b.type='button';b.onclick=()=>{
    buy.hidden=true;buy.onclick=null;
    for(const child of wearGrid.children)child.setAttribute('aria-pressed',String(child===b));
    note.textContent=item.note;
   };grid.append(b);
  }
  for(const item of CAMPUS_FITS.filter(item=>v.owned.includes(item.id))){
   const b=el('button','crc-shop-choice',item.name+(v.on[item.slot]===item.id?' · Wearing':' · Packed'));
   b.type='button';b.onclick=()=>chooseWear(item,b);wearGrid.append(b);
  }
 }
 function twills(showNeeds=false){
  const m=wardrobe.needs();
  wallet.textContent=wardrobe.view().balance+' Twills'+(showNeeds?' · Energy boost '+Math.round(m.energy)+' · Hunger '+Math.round(m.hunger)+'%':' · Playtest only');
 }
 function addOrderRow(entries,label,order,options,showNeeds=false){
  if(!entries.length)return;
  const heading=el('h3','ice-cube-heading',label),row=el('div','crc-shop-list ice-cube-card-grid');
  grid.append(heading,row);
  for(const item of entries){
   const b=el('button','crc-shop-choice ice-cube-choice');b.type='button';b.setAttribute('aria-pressed','false');
   const color=el('span','ice-cube-swatch');color.setAttribute('aria-hidden','true');
   color.style.setProperty('--scoop',item.colors.length===1?item.colors[0]:'linear-gradient(140deg,'+item.colors.join(',')+')');
   b.append(color,el('span','',item.name),el('small','',item.price+' Twills'));
   row.append(b);options.push(b);
   b.onclick=()=>{
    const buttons=[...options,...wearGrid.children,...grid.querySelectorAll('button')];
    for(const option of new Set(buttons))option.setAttribute('aria-pressed',String(option===b));
    buy.hidden=false;buy.textContent='Buy '+item.name+' · '+item.price+' Twills';
    note.textContent=item.note;
    buy.onclick=()=>{
     const r=order(item.id);
     if(!r.ok){note.textContent=r.status==='unaffordable'?'Not enough Twills.':'This browser could not save the purchase.';return;}
     twills(showNeeds);onPurchase(r,item);effects?.play('purchase');
     const improvements=[r.energyAdded>.6&&'a little more energy',r.hungerRelieved>.6&&'a little less hungry'].filter(Boolean);
     note.textContent=r.status==='packed'?item.name+' is in your backpack.':item.name+' served'+(improvements.length?' · '+improvements.join(' and '):'')+'.';
    };
   };
  }
 }
 function displayCounter(catalog,realm){
  const bakery=roomId==='beckery';
  twills(true);wallet.hidden=false;
  note.textContent=bakery?'Pick something fresh from the oven, or a treat for your pet.':'Pick a scoop, a sweet, or a little something to take with you.';
  const sections=bakery?[['bakes','Fresh from the oven'],['pets','For your pet']]:[['scoops','From the dipping cabinet'],['pets','For your dog'],['candy','Penny candy'],['gifts','Camp souvenirs']];
  const options=[];
  if(realm.length)addOrderRow(realm,'Realm counter specials',id=>wardrobe.buyRealm(roomId,id),options,true);
  for(const [id,label] of sections)addOrderRow(catalog.stock.filter(x=>x.section===id),label,id=>bakery?wardrobe.buyBeckery(id):wardrobe.buyIceCube(id),options,true);
 }
 function display(catalog){
  const ice=['refresh','beckery'].includes(roomId)&&Boolean(wardrobe);
  const realm=worldMode==='realm'&&wardrobe?realmStoreStock(roomId):[];
  arrangeIce(ice);guide.hidden=true;
  eyebrow.textContent=(worldMode==='realm'?'Realm · ':'Camp · ')+catalog.eyebrow;title.textContent=catalog.title;
  grid.replaceChildren();wearGrid.replaceChildren();buy.hidden=true;buy.onclick=null;
  const campus=roomId==='campus'&&wardrobe;
  fitTitle.textContent='Wear it out of the shop';
  fitTitle.hidden=wearGrid.hidden=!campus;wallet.hidden=!campus&&!realm.length;
  if(ice){displayCounter(catalog,realm);return;}
  if(realm.length){twills();addOrderRow(realm,'Realm shelf',id=>wardrobe.buyRealm(roomId,id),[]);}
  note.textContent=campus?'Buy camp gear and the five new college hoodies with playtest Twills. The original college rack is display-only.':realm.length?'Browse camp displays, or use playtest Twills on the Realm shelf.':'Pick something to take a closer look. This shelf is display-only.';
  if(campus){
   wallet.textContent=wardrobe.view().balance+' Twills · Playtest only';
   for(const item of CAMPUS_FITS){
    const b=el('button','crc-shop-choice',item.name);b.type='button';b.setAttribute('aria-pressed','false');
    if(item.logo){const mark=el('img','crc-school-mark');mark.src=item.logo;mark.alt='';mark.width=37;mark.height=34;b.prepend(mark);}
    b.onclick=()=>chooseWear(item,b);wearGrid.append(b);
   }
  }
  for(const {name,note:detail,logo,wearable} of catalog.stock){
   if(campus&&wearable)continue;
   const button=el('button','crc-shop-choice',name);button.type='button';button.setAttribute('aria-pressed','false');grid.append(button);
   if(logo){
    const badge=el('img','crc-school-mark');badge.src=logo;badge.alt='';badge.width=37;badge.height=34;button.prepend(badge);
   }
   button.onclick=()=>{for(const child of [...grid.querySelectorAll('button'),...wearGrid.children])child.setAttribute('aria-pressed',String(child===button));buy.hidden=true;note.textContent=detail;};
  }
 }
 close.onclick=()=>modal.close();
 guide.onclick=()=>{
  if(!openGuide||!modal.open)return;
  guideHandoff=true;modal.close();openGuide();
 };
 modal.addEventListener('close',()=>{if(mode==='pack'){effects?.play('packClose');if(!guideHandoff)pack.focus({preventScroll:true});}guideHandoff=false;});
 const openPack=()=>{if(!wardrobe||modal.open)return;mode='pack';displayPack();close.textContent='Close backpack';modal.showModal();effects?.play('packOpen');wearGrid.firstElementChild?.focus();};

 pack.onclick=openPack;
 modal.addEventListener('click',e=>{if(e.target!==modal)return;const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close();});
 launch.onclick=()=>{if(!current||modal.open)return;mode='shop';display(current);close.textContent='Back to shop';modal.showModal();(wearGrid.firstElementChild??grid.querySelector('button'))?.focus();};
 return {
  openPack,
  setMode(next){
   if((next!=='camp'&&next!=='realm')||worldMode===next)return;
   worldMode=next;
   if(modal.open&&mode==='shop'&&current){display(current);(wearGrid.firstElementChild??grid.querySelector('button'))?.focus();}
  },
  setRoom(id,available=true){const next=available?storeCatalog(id):null;if(current!==next&&modal.open&&mode==='shop')modal.close();current=next;roomId=id;launch.hidden=!current;const label=id==='refresh'?'Order ice cream':id==='beckery'?'Order from Jen':'Browse counter';if(launch.textContent!==label)launch.textContent=label;},
  close(){if(modal.open)modal.close();},
  get open(){return modal.open;},
 };
}
