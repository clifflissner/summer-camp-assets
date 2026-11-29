// Acting beats in the dry lineup, between Lennox's entrance and pacing passes.
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
const rise=(t,a,b)=>smooth((t-a)/(b-a));
const pulse=(t,a,b,c,d)=>rise(t,a,b)*(1-rise(t,c,d));
const checks=[[7.35,.52,1.43,2.06],[26.15,.46,1.22,1.90]];
export function lennoxWatchCue(t){
 for(const [start,raise,hold,end] of checks){
  const q=t-start;
  if(q<=0||q>=end+.48)continue;
  return {
   lift:pulse(q,0,raise,hold,end),
   look:pulse(q,.15,raise+.12,hold-.17,end-.27),
   up:pulse(q,hold-.16,hold+.12,end+.05,end+.42),
   shift:pulse(q,0,.61,end-.16,end+.45),
  };
 }
 return null;
}
export function makePickerWatch(T){
 const watch=new T.Group();
 watch.name='Lennox picker wristwatch';
 const band=new T.MeshStandardMaterial({color:0x222b38,roughness:.70});
 const trim=new T.MeshStandardMaterial({color:0x333843,roughness:.78,metalness:0});
 const face=new T.MeshBasicMaterial({color:0x213b48});
 const ink=new T.MeshBasicMaterial({color:0x8899a2});
 const strap=new T.Mesh(new T.CylinderGeometry(.055,.055,.026,14,1,true),band);
 strap.position.y=-.011;watch.add(strap);
 function disk(r,h,z,material){
  const mesh=new T.Mesh(new T.CylinderGeometry(r,r,h,18),material);
  mesh.rotation.x=Math.PI/2;mesh.position.set(0,-.012,z);watch.add(mesh);
 }
 disk(.033,.011,.050,trim);
 disk(.027,.003,.057,face);
 const tick=new T.BoxGeometry(.003,.007,.002);
 for(let i=0;i<4;i++){
  const a=i*Math.PI/2,mark=new T.Mesh(tick,ink);
  mark.position.set(Math.sin(a)*.019,-.012+Math.cos(a)*.019,.060);
  mark.rotation.z=-a;watch.add(mark);
 }
 for(const [angle,length] of [[-.95,.016],[1.14,.012]]){
  const hand=new T.Mesh(new T.BoxGeometry(.003,length,.001),ink);
  hand.position.set(-Math.sin(angle)*length*.5,-.012+Math.cos(angle)*length*.5,.061);
  hand.rotation.z=angle;watch.add(hand);
 }
 return watch;
}

export function sukiPhoneCue(t,rainAge=-1){
 if(rainAge>=0){
  if(rainAge<38.5)return null;
  const settle=rise(rainAge,39.78,41.36),cycle=(rainAge-41.75)%5.2;
  return {reach:1,lift:1,look:.20+.80*settle,scroll:.8*pulse(cycle,.12,.27,.39,.60),shown:true,returning:true};
 }
 const start=10.0,q=t-start;
 if(q<=0||q>=11.67)return null;
 return {
  reach:pulse(q,0,.50,11.22,11.67),
  lift:pulse(q,.56,1.28,10.61,11.25),
  look:pulse(q,.82,1.44,10.49,11.00),
  scroll:pulse(q,2.54,2.70,2.87,3.10)+.84*pulse(q,5.41,5.60,5.77,5.99)+.67*pulse(q,8.13,8.33,8.49,8.73),
  shown:q>.56&&q<11.25,
 };
}
export function makePickerPhone(T){
 const phone=new T.Group();phone.name='Suki picker phone';
 const shell=new T.MeshStandardMaterial({color:0x315b6c,roughness:.31});
 const frame=new T.MeshStandardMaterial({color:0x9ba8a6,roughness:.37});
 const glass=new T.MeshBasicMaterial({color:0x213654});
 const text=new T.MeshBasicMaterial({color:0x95cfec});
 const bubble=new T.MeshBasicMaterial({color:0x5685bc});
 const dark=new T.MeshBasicMaterial({color:0x1c2b35});
 function panel(mat,x,y,z,w,h,d){
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);phone.add(o);
 }
 panel(shell,0,0,0,.104,.183,.019);
 panel(frame,0,0,.009,.101,.178,.004);
 panel(glass,0,0,.012,.092,.165,.002);
 panel(dark,0,.069,.014,.026,.008,.002);
 for(let i=0;i<3;i++){
  const y=.043-i*.033,sign=i===1?-1:1;
  panel(bubble,sign*.004,y,.014,.068,.022,.002);
  panel(text,sign*.005,y+.004,.016,.049,.004,.001);
  panel(text,sign*.009,y-.004,.016,.034,.003,.001);
 }
 panel(dark,.029,.066,-.011,.024,.026,.004);
 return phone;
}
