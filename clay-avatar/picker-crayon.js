// Post-storm picker beat. The page slips from the pad, never thrown.
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const span=(t,a,b)=>ease((t-a)/(b-a));
export const NOTE_FALL=48.72,NOTE_LAND=50.31,NOTE_SETTLE=52.72;
export function cedarDrawing(age){
 if(age<37.60)return null;
 const work=span(age,40.65,41.33),mark=span(age,41.52,48.48);
 return {work,mark,sheet:age<NOTE_FALL,stroke:Math.sin(mark*9*Math.PI),line:Math.sin(mark*5*Math.PI+.24),notice:span(age,NOTE_FALL,NOTE_FALL+.24)*(1-span(age,NOTE_LAND+.28,NOTE_SETTLE))};
}
export function londonPaperReaction(age){
 const contact=span(age,NOTE_LAND,NOTE_LAND+.11)*(1-span(age,NOTE_LAND+.27,NOTE_LAND+.58));
 const catchAt=NOTE_LAND+.19,show=age>=catchAt&&age<NOTE_SETTLE+.38;
 return {contact,show,pull:span(age,catchAt,NOTE_LAND+.56),read:span(age,NOTE_LAND+.36,NOTE_LAND+.68)*(1-span(age,NOTE_LAND+1.02,NOTE_LAND+1.19)),
  look:span(age,NOTE_LAND+1.03,NOTE_LAND+1.27)*(1-span(age,NOTE_LAND+1.56,NOTE_LAND+1.81)),
  put:span(age,NOTE_LAND+1.60,NOTE_SETTLE),hand:span(age,NOTE_LAND+.02,catchAt)*(1-span(age,NOTE_SETTLE-.10,NOTE_SETTLE+.12))};
}
export function looseDrawing(age,a,b){
 if(age<NOTE_FALL||age>=NOTE_LAND+.19)return null;
 if(age>=NOTE_LAND){
  const q=span(age,NOTE_LAND,NOTE_LAND+.19);
  return {x:b.x+9*q,y:b.y+18*q,angle:.17+.46*q,fold:.68,alpha:1};
 }
 const t=clamp((age-NOTE_FALL)/(NOTE_LAND-NOTE_FALL)),s=Math.sin(Math.PI*t);
 return {x:a.x+(b.x-a.x)*t+Math.sin(t*8.1)*s*18,y:a.y+(b.y-a.y)*t**1.18-(22+10*Math.sin(t*8))*s,
  angle:.17+s*Math.sin(t*9.4)*1.50,fold:.72+.24*Math.sin(t*12),alpha:1};
}
export function makeCrayonProps(T,root,clay){
 const pad=new T.Group();pad.name='Cedar sketch pad';root.add(pad);
 const tile=(p,w,h,d,x,y,z,hex)=>{
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),clay(hex,.79,0));o.position.set(x,y,z);p.add(o);return o;
 };
 tile(pad,.255,.212,.017,0,0,0,0x557c79);
 tile(pad,.240,.198,.011,0,0,.013,0xf0e4c3);
 const cover=new T.Group();cover.name='Cedar loose drawing';pad.add(cover);
 tile(cover,.230,.188,.006,0,0,.021,0xfff3db);
 for(const x of [-.082,-.028,.028,.082])tile(pad,.010,.018,.018,x,.096,.020,0x4c5963);
 const strokes=[];
 for(let i=0;i<7;i++){
  const x=-.078+i*.024,y=.026*Math.sin(i*.81)-.021;
  const ink=tile(cover,.048,.009,.003,x,y,.026,[0x6faf63,0x6faf63,0x81b466,0x558d66,0x6fab62,0x88bb6e,0x558d66][i]);
  ink.rotation.z=.78-.25*i;strokes.push(ink);
 }
 const crayon=new T.Group();crayon.name='Cedar green crayon';root.add(crayon);
 const c=new T.Mesh(new T.CylinderGeometry(.011,.011,.115,9),clay(0x62a854,.72,0));crayon.add(c);
 const tip=new T.Mesh(new T.ConeGeometry(.010,.021,9),clay(0x348950,.67,0));tip.position.y=.066;crayon.add(tip);
 return {pad,crayon,shape(cue){pad.visible=crayon.visible=!!cue;if(!cue)return;
  cover.visible=cue.sheet;strokes.forEach((o,i)=>o.visible=cue.mark>(i+.3)/7);
 }};
}

export function makeLooseSketch(T,root,clay){
 const sheet=new T.Group();sheet.name='London catches Cedar’s sketch';root.add(sheet);
 const flat=(h,y,z,color)=>{
  const m=new T.Mesh(new T.BoxGeometry(.221,h,.004),clay(color,.88,0));m.position.set(0,y,z);sheet.add(m);return m;
 };
 const paper=new T.Mesh(new T.BoxGeometry(.221,.178,.007),clay(0xffedcd,.88,0));sheet.add(paper);
 for(let i=0;i<5;i++){
  const o=flat(.007,-.037+i*.017,.006,0x6b9d64);o.scale.x=.52-i*.032;o.rotation.z=.3-i*.14;
 }
 return sheet;
}
