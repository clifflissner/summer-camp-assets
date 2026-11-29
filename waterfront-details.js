import {WELL} from './layout.js?v=waterfront-clearing1';
import {makeWaterfrontSwing} from './waterfront-swing.js';
export const WATERFRONT_DETAIL_SITES=Object.freeze({
 swing:Object.freeze([166,342]), // Set back in the former first shoreline lot clearing.
 well:WELL,
 shed:Object.freeze([58,275]),
});
export function mountWaterfrontDetails(T,{stage,world,heightAt,mesh,box,blockers}){
 const opt={stage,world,heightAt,mesh,box};
 const swing=makeWaterfrontSwing(T,{...opt,u:WATERFRONT_DETAIL_SITES.swing[0],v:WATERFRONT_DETAIL_SITES.swing[1],yaw:-Math.PI/2});
 box(2.84,.055,1.64,'#9c9a8d',0,.023,0,swing).name='Waterfront swing concrete pad';
 const at=([u,v],name)=>{
  const g=new T.Group(),[x,z]=world(u,v);g.position.set(x,heightAt(x,z),z);g.name=name;stage.add(g);return g;
 };
 const well=at(WATERFRONT_DETAIL_SITES.well,'Small white wishing well');
 const white='#f3eee3',shadow='#d1cbc0',edge='#605448';
 const log=(x,y,z,turn,color=white)=>{
  const t=mesh(new T.CylinderGeometry(.057,.057,1.18,9),color,x,y,z,well);
  if(turn)t.rotation.x=Math.PI/2;else t.rotation.z=Math.PI/2;
 };
 for(let i=0;i<6;i++)for(const side of [-1,1]){
  log(0,.107+i*.099,side*.48,false,i===0?shadow:white);
  log(side*.48,.137+i*.099,0,true,i===0?shadow:white);
 }
 box(.85,.075,.85,'#53422c',0,.54,0,well);
 for(const side of [-1,1]){
  box(.103,1.65,.105,white,side*.43,1.03,0,well);
  for(let i=0;i<3;i++)box(1.45,.053,.117,white,0,.409,side*(.51+i*.12),well);
  box(.044,.329,.086,shadow,side*.45,.22,side*.72,well);
  const roof=box(.86,.092,1.46,edge,side*.39,1.86,0,well);roof.rotation.z=-side*.29;
  const soffit=box(.85,.055,1.43,white,side*.39,1.814,0,well);soffit.rotation.z=-side*.29;
 }
 box(.075,.066,1.49,edge,0,1.99,0,well);
 for(let i=0;i<18;i++){
  const x=.35*Math.cos(i*2.4)*Math.sqrt((i+.5)/18),z=.351*Math.sin(i*2.4)*Math.sqrt((i+.38)/18),h=.14+i%5*.037;
  mesh(new T.CylinderGeometry(.011,.018,h,5),'#577547',x,.564+h/2,z,well);
  const a=mesh(new T.IcosahedronGeometry(.083,0),i%3?'#597a4c':'#789658',x,.55+h,z,well);a.scale.set(1.14,.76,.97);
  if(i%5===1)mesh(new T.IcosahedronGeometry(.023,0),'#ede5c3',x,.61+h,z,well);
 }
 const shed=at(WATERFRONT_DETAIL_SITES.shed,'Lake side water-ski shed');
 shed.rotation.y=Math.PI/2;
 box(2.45,1.94,2.20,'#843b35',0,.97,0,shed).name='Red waterfront shed walls';
 for(let x=-1.13;x<1.20;x+=.208)box(.024,1.92,.032,'#a24e42',x,.96,1.114,shed);
 for(const x of [-1.18,1.18])box(.076,1.98,.072,white,x,.98,1.13,shed);
 const roof=box(2.71,.102,2.45,'#68554a',0,2.028,0,shed);roof.rotation.x=.045;
 box(2.68,.075,.06,white,0,1.965,1.18,shed);
 box(.88,1.72,.057,'#eadfd0',.31,.88,1.142,shed);
 box(.74,1.63,.063,'#94443a',.31,.89,1.177,shed);
 box(.042,.052,.035,'#c8a57a',.61,.88,1.219,shed);
 for(const [id,w,d] of [['swing',16,25],['well',12,12],['shed',19,21]]){
  const [u,v]=WATERFRONT_DETAIL_SITES[id];blockers.push([u-w/2,v-d/2,w,d]);
 }
 return {swing,well,shed};
}
