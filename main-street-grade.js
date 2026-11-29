// One walking datum from the Main Street turn out to the office bed and
// playground. The thin offsets only establish draw order, not a curb.
export const MAIN_STREET_LIFT=.040;
export const FLUSH_BORDER_LIFT=MAIN_STREET_LIFT+.0018;
const unit=x=>Math.min(1,Math.max(0,x));
const eased=x=>{const t=unit(x);return t*t*(3-2*t);};
export function mainStreetShoulderLift(u,v){
 const across=eased((u-467)/14)*eased((652-u)/12);
 const along=eased((v-267)/10)*eased((561-v)/11);
 return MAIN_STREET_LIFT*across*along;
}
