// A polished camp-fort interpretation: low board walls, squared red
// battlements, and pale round ornaments. No added play or target mechanics.
export function campCastle(T,{group,W,D,box,mesh,label}){
 const half=W*.415, zf=D*.42, zb=-D*.42, H=3.56;
 const red='#8a3833',warmRed='#a45345',gray='#858881',cap='#afb1a4',inner='#49514e',wood='#665b4b';
 const B=(w,h,d,c,x,y,z,name)=>{const o=box(w,h,d,c,x,y,z,group);if(name)o.name=name;return o;};
 const frontPanel=(a,b,z,color=gray)=>B(b-a,H,.19,color,(a+b)/2,H/2,z,'Tan Castle low gray board wall');
 const frontNotch=(a,b,z,notchY,notchH)=>{
  B(b-a,notchY-notchH/2,.19,gray,(a+b)/2,(notchY-notchH/2)/2,z);
  B(b-a,H-notchY-notchH/2,.19,gray,(a+b)/2,(H+notchY+notchH/2)/2,z);
  B(b-a,notchH,.06,inner,(a+b)/2,notchY,z-.17,'Tan Castle square recess');
  B(b-a,.064,.25,cap,(a+b)/2,notchY-notchH/2,z+.03);
 };
 const step=half/4, portal=1.33;
 for(const s of [-1,1]){
  let at=portal;
  for(let i=0;i<4;i++){
   const q=step*(i+.62)+.70,w=.47+(i%2)*.15,h=.48+(i%2)*.09,a=q-w/2,b=q+w/2;
   frontPanel(Math.min(s*at,s*a),Math.max(s*at,s*a),zf,i%2?'#8d8e84':gray);
   frontNotch(Math.min(s*a,s*b),Math.max(s*a,s*b),zf,1.37+(i%2)*.68,h);
   at=b;
  }
  frontPanel(Math.min(s*at,s*half),Math.max(s*at,s*half),zf);
  B(.17,H,zf-zb,gray,s*half,H/2,0,'Tan Castle simple side return');
  B(.22,.18,zf-zb+.12,cap,s*half,H+.09,0);
  B(.29,H+.20,.29,red,s*(half-.28),H/2,zf+.07,'Tan Castle red front corner trim');
  B(.25,H+.16,.27,red,s*portal,H/2,zf+.065,'Tan Castle gate side');
  const tower=s*half*.65;
  B(1.58,.84,.26,red,tower,H+.44,zf-.018,'Tan Castle red battlement silhouette');
  B(2.02,.25,.27,red,tower,H+.88,zf-.018);
  for(const x of [-.75,0,.75])B(.41,.43,.29,warmRed,tower+x,H+1.16,zf-.02);
  for(const k of [-1,1]){
   const x=tower+k*1.68, y=H+1.18+(k===s?.22:0);
   B(.08,1.15,.08,red,x,y-.64,zf+.033,'Tan Castle round ornament pole');
   const o=mesh(new T.CylinderGeometry(.37,.37,.098,20),'#e1cb9b',x,y,zf+.06,group);
   o.rotation.x=Math.PI/2;o.name='Tan Castle pale round ornament';
  }
 }
 B(half*2,H,.18,gray,0,H/2,zb);
 B(half*2+.16,.18,.27,cap,0,H+.09,zf);
 B(half*2+.16,.18,.27,cap,0,H+.09,zb);
 B(half*2,.12,zf-zb,wood,0,H-.18,0);
 B(portal*2,H,.10,inner,0,H/2,zf-.40,'Tan Castle recessed gate');
 for(const x of [-.95,-.63,-.32,0,.32,.63,.95])B(.027,2.48,.027,wood,x,1.27,zf-.33);
 B(portal*2+.45,.34,.25,red,0,H-.53,zf+.075);
 label('Tan Castle',1.83,0,H-.54,zf+.214,group,'castle-crest').userData.softDecal=.25;
 const pole=half*.83;
 B(.055,2.09,.055,wood,-pole,H+.75,zf-.26);
 const flag=B(.86,.46,.043,warmRed,-pole-.43,H+1.57,zf-.26,'Tan Castle red pennant');
 flag.rotation.z=-.11;
}
