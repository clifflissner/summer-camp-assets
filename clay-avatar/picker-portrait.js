// Phone blocking. Keep the actor and pickup inside her card, and use the
// right-hand frame rail for Cedar rather than crossing two rows of faces.
const ease=(t,a,b)=>{const q=Math.min(1,Math.max(0,(t-a)/(b-a)));return q*q*(3-2*q);};
export const MAGAZINE_MARK=Object.freeze({x:.55,y:.857,z:.25});
export function portraitBailey(time,dry){
 const look=ease(time,7.27,7.85)*(1-ease(time,9.22,9.84));
 const reach=ease(time,7.88,8.54),lift=ease(time,8.54,9.27);
 const shift=.112*ease(time,7.93,8.54)*(1-ease(time,8.67,9.43));
 const collect={reach,lift,ground:MAGAZINE_MARK};
 return {...dry,shift,lean:0,headX:.19*look+(dry.headX??0)*(1-look),
  headY:.39*look+(dry.headY??0)*(1-look),
  reading:{...dry.reading,reach:0,open:dry.reading?.open??0,kneel:dry.reading?.kneel??0,
   flick:0,openingGrip:dry.reading?.openingGrip??0,show:time>=2.55,portraitCollect:collect}};
}
export function portraitRainRoute(id,route){
 if(id!=='blond')return route;
 const fix=x=>x==='braids'?'cedarLower':x==='east'?'cedarExit':x;
 return {...route,from:fix(route.from),to:fix(route.to)};
}
