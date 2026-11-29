// White Castle courtyard silhouette adapted from the earlier Realm World
// walking build: four square towers, open stone gate, battlements, pale keep,
// and a teal central fountain. The artwork site keeps its own map footprint.
export function whiteCastleCourt(T,{group,W,D,box,mesh,label}){
 const wall='#e5e3d7',cap='#f3efe3',ink='#45545d',paved='#b4a795',water='#629d95';
 const S=W/22.8, K=D/20.8, F=D/2, specs=[];
 const B=(w,h,d,x,y,z,c=wall)=>box(w*S,h,d*K,c,x*S,y,F-1.9*K-z*K,group);
 const solid=(w,d,x,z)=>specs.push([x*S,F-1.9*K-z*K,w*S,d*K]);
 function merlons(x,z,width,d,y,along=false){
  for(let i=0,n=Math.floor(width/1.13);i<n;i++){
   const q=(i-(n-1)/2)*width/n;
   B(along?d:.67,.52,along?.67:d,x+(along?0:q),y+.22,z+(along?q:0));
  }
 }
 function wallRun(x,z,w,d,along=false){
  solid(w,d,x,z);
  const length=along?d:w,n=Math.ceil(length/1.6),part=length/n;
  for(let i=0;i<n;i++){
   const q=(i+.5)*part-length/2;
   B(along?w:part,3.30,along?part:d,x+(along?0:q),1.65,z+(along?q:0));
   B(along?w+.15:part,.17,along?part:d+.15,x+(along?0:q),3.29,z+(along?q:0),cap);
  }
  merlons(x,z,length,along?w:d,3.30,along);
 }
 const flag=(x,z,h)=>{B(.039,1.33,.039,x,h+.59,z,ink);B(.66,.38,.028,x+.33,h+.99,z,'#fffdf3');};
 for(const s of [-1,1]){
  wallRun(s*(9.5+2.66)/2,0,9.5-2.66,1.05);
  wallRun(s*9.5,8.5,1.08,17,true);
  for(const z of [0,17]){
   const h=z===0?5.50:5.80;
   B(3.56,h,3.44,s*9.5,h/2,z).name='White Castle square crenellated tower';
   solid(3.56,3.44,s*9.5,z);
   B(3.84,.22,3.72,s*9.5,h-.15,z,cap);
   for(const f of [-1,1]){
    merlons(s*9.5,z+f*1.51,3.1,.50,h);
    merlons(s*9.5+f*1.52,z,2.85,.48,h,true);
    B(.15,1.09,.037,s*9.5,h*.70,z+f*1.737,ink);
   }
   flag(s*9.5,z,h);
  }
  const shoulder=B(.22,1.48,1.10,s*2.58,3.64,0);shoulder.rotation.z=s*.59;
 }
 B(5.72,.73,1.12,0,4.36,0).name='White Castle open gate lintel';
 B(5.81,.12,1.26,0,4.77,0,cap);
 merlons(0,0,5.32,.75,4.77);
 wallRun(0,17,19,1.12);
 for(let row=0;row<9;row++)for(let col=0;col<9;col++){
  const q=(col-4)*2.055,v=.49+row*1.79;
  const tile=B(2.052,.034,1.788,q,.017,v,(row+col)%4?paved:'#b9ad9a');tile.userData.road=4;
 }
 B(8.1,4.95,3.40,0,2.475,14.53).name='White Castle courtyard keep';
 solid(8.1,3.40,0,14.53);B(8.6,.24,3.72,0,4.90,14.53,cap);merlons(0,12.8,8.05,.48,5);
 for(const s of [-1,1])B(.26,1.0,.08,s*2.63,3.68,12.8,ink);
 const Y=(r,h,y,c)=>{const o=mesh(new T.CylinderGeometry(r,r,h,24),c,0,y,F-(1.9+9.6)*K,group);o.scale.set(S,1,K);return o;};
 Y(1.58,.34,.17,wall).name='White Castle fountain';Y(1.27,.08,.37,water);Y(.12,.71,.68,cap);solid(3.14,3.14,0,9.60);
 const sign=label('White Castle',3.17,0,4.40,F-1.25*K,group,'castle-crest');sign.userData.softDecal=.2;
 return specs;
}
