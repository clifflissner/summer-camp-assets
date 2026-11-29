const unit=x=>Math.max(0,Math.min(1,x));
const smooth=x=>{x=unit(x);return x*x*(3-2*x);};
const lerp=(a,b,t)=>a+(b-a)*t;

// Choreograph each contact in stage coordinates. A planted shoe has one
// location while the other moves, independent of frame rate and tile.
export function handoffSteps({time,start,end,from,to,depthFrom=0,depthTo=0,steps=4,heading=1.30,turnOut=true,turnIn=true}){
 const progress=unit((time-start)/(end-start));
 const q=progress*steps,segment=Math.min(steps-1,Math.floor(q));
 const fraction=q-segment,travel=smooth(progress);
 const facing=heading*(turnIn?smooth(progress/.21):1)*(turnOut?smooth((1-progress)/.22):1);
 const bearing=p=>heading*(turnIn?smooth(p/.21):1)*(turnOut?smooth((1-p)/.22):1);
 const mark=(i,p)=>{
  const d=i===0?-1:1,a=bearing(p);
  return {x:lerp(from,to,p)+d*.123*Math.cos(a),z:lerp(depthFrom,depthTo,p)-d*.123*Math.sin(a)};
 };
 const feet=[0,1].map(i=>{
  let p0=0,p1=0,swing=false;
  for(let k=0;k<steps;k++){
   if(k%2!==i)continue;
   const ahead=Math.min(1,(k+1.0)/Math.max(1,steps-1));
   if(k<segment)p0=ahead;
   else if(k===segment){p1=ahead;swing=true;break;}else break;
  }
  const a=mark(i,p0);
  // Heel leaves before the body moves; the other sole stays bolted down.
  if(!swing)return {...a,y:0,pitch:0};
  const b=mark(i,p1),f=smooth(fraction),arc=Math.sin(Math.PI*fraction);
  return {x:lerp(a.x,b.x,f),z:lerp(a.z,b.z,f),y:.058*arc,pitch:-.12*arc};
 });
 return {x:lerp(from,to,travel),z:lerp(depthFrom,depthTo,travel),yaw:facing,feet,progress,
  drive:.60*smooth(progress/.10)*(turnOut?smooth((1-progress)/.10):1)};
}
