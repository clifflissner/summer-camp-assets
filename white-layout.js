// Blank 31, with its downward true north aligned to the existing Tan spur.
// The black reference axis meets the existing road at u=352; lake edges share u=20.
export const whiteUV=(x,y)=>[20+(x-24)*332/326,(y-1375)*.73+26];
const lot=(id,name,x,y,w,h,c,f)=>[id,name,...whiteUV(x,y),w*332/326,h*.73,c,f];
const route=(id,width,p)=>({id,width,points:p.map(([x,y])=>whiteUV(x,y))});
export const SOUTH_LIMIT=whiteUV(350,0)[1]-18;
export const SOUTH_ROADS=[
 route('South Field main road',34,[[350,1375],[350,26]]),
 route('Lakeside dining loop',27,[[350,623],[46,623],[46,227],[350,227]]),
 route('White Castle drive',27,[[350,170],[810,170],[810,130]]),
 route('Market and pasture lane',25,[[350,623],[962,623]]),
 route('Apartment lane',23,[[350,919],[903,919]]),
 route('Castle approach lane',23,[[350,374],[966,374]]),
 route('Lakeshore homes lane',22,[[350,213],[279,213],[279,28],[188,28]]),
];
export const SOUTH_BUILDINGS=[
 lot('south-mall','New South Mall · Coming Soon',397,25,372,130,'#797766','s'),
 lot('white-castle','The White Castle Restaurant',727,192,255,155,'#ddd7c3','s'),
 lot('adler','Adler & Vine',160,690,142,167,'#856047','s'),
 lot('animal-hospital','Pet Shop',82,954,107,90,'#303541','e'),
 lot('white-fish','White Fish Hatchery',52,831,44,82,'#57959c','e'),
 lot('white-poultry','White Poultry House',431,386,44,82,'#e9e0c9','w'),
 lot('white-bees','White Beekeeping',473,494,60,61,'#c29454','s'),
 lot('farmers-market','Farmers Market',570,492,265,90,'#a66b50','s'),
 lot('white-apts-pasture','NP Apartment',522,799,419,96,'#9b653b','s'),
 lot('white-apts-west','NP Apartment',908,934,79,103,'#977e73','w'),
 lot('white-apts-woods','NP Apartment',630,1021,70,91,'#96623b','n'),
 lot('white-apts-gold','NP Apartment',408,999,69,252,'#302c28','w'),
 lot('white-tropical','Tropical House',990,1111,44,79,'#598b65','w'),
];
export const SOUTH_HOMES=[
 lot('south-home-1','$',98,5,75,57,'w'),lot('south-home-2','$',98,66,59,52,'w'),
 lot('south-home-3','$',98,126,59,59,'w'),lot('south-np-1','NP',201,62,61,55,'w'),
 lot('south-np-2','NP',201,126,61,58,'w'),
];
export const SOUTH_ZONES=[
 lot('white-pasture-upper','White Pasture',400,188,295,291),
 lot('white-pasture-east','White Pasture',696,395,267,85),
 lot('white-pasture-lower','South Field Pasture',392,643,550,145),
 lot('white-trampoline','Trampoline · future bounce',856,491,92,95),
 lot('forest-west-white','Forest',990,0,73,1375),
 lot('forest-west-white-lower','Forest',507,1133,483,130),
];
export const SOUTH_PARK=whiteUV(123,1007);
const entry=(x,y)=>whiteUV(x,y);
export const SOUTH_LEADS={
 'south-mall':[[477,155],[477,170]],'white-castle':[[854.5,347],[854.5,374]],
 adler:[[231,857],[231,874],[350,874]],
 'white-fish':[[96,872],[350,872]],'white-poultry':[[431,427],[350,427]],
 'white-bees':[[503,555],[503,623]],'farmers-market':[[702.5,582],[702.5,623]],
 'white-apts-pasture':[[731.5,895],[731.5,919]],'white-apts-west':[[908,985.5],[875,985.5],[875,919]],
 'white-apts-woods':[[665,1021],[665,919]],'white-apts-gold':[[408,1125],[350,1125]],
 'white-tropical':[[990,1150.5],[846,1150.5],[846,919]],park:[[205,1007],[350,1007]],
};
for(const name in SOUTH_LEADS)SOUTH_LEADS[name]=SOUTH_LEADS[name].map(([x,y])=>entry(x,y));

// Tall, tapered spruce clusters flank the Farmers Market without crossing
// its front walk, the adjoining trampoline lot, or White Pasture.
export const MARKET_SPRUCES=Object.freeze([
 [597,593,9.7,1.63],[626,604,11.0,1.82],[649,591,7.2,1.37],
 [792,597,11.3,1.83],[817,604,8.9,1.53],[839,593,7.9,1.34],
].map(([x,y,h,r])=>[...whiteUV(x,y),h,r]));
export const WHITE_APARTMENT_LAWN=Object.freeze([
 [497,943,117,178],[613,943,287,35],[719,979,183,149],[500,1126,480,6],[910,1042,75,85],[405,939,90,54],
].map(([x,y,w,h])=>[...whiteUV(x,y),w*332/326,h*.73]));

// Reference 25 is a ground view, not a survey: model its shallow lawn
// depression between NP5 and NP6 without changing the mapped footprints.
export const SOUTH_APARTMENT_SWELL=Object.freeze({
 x0:497, x1:625, y0:950, y1:1117, depth:.42,
});
export function southApartmentGrade(u,v){
 const p=SOUTH_APARTMENT_SWELL,x=(u-20)*326/332+24,y=(v-26)/.73+1375;
 const t=(x-p.x0)/(p.x1-p.x0),s=(y-p.y0)/(p.y1-p.y0);
 if(t<=0||t>=1||s<=0||s>=1)return 0;
 const bump=q=>16*q*q*(1-q)*(1-q);
 return -p.depth*bump(t)*bump(s);
}
// Sample the same profile in the underlying ground and its lawn tint overlay.
export const SOUTH_APARTMENT_GRADE_U=Object.freeze(Array.from({length:9},(_,i)=>whiteUV(497+128*i/8,950)[0]));
export const SOUTH_APARTMENT_GRADE_V=Object.freeze(Array.from({length:9},(_,i)=>whiteUV(497,950+167*i/8)[1]));

// Keep the south-facing edge near the existing Gold Center unplanted.
export const WHITE_GOLD_CLEAR=Object.freeze([...whiteUV(398,1272),588*332/326,93*.73]);

// Small bell on the grassy verge between Animal Hospital and NP Apartment 5.
export const SOUTH_BELL=Object.freeze(whiteUV(380,945));
export const SOUTH_BELL_RADIUS=3.2;
export function nearSouthBell(u,v,scale){return Math.hypot(u-SOUTH_BELL[0],v-SOUTH_BELL[1])*scale<=SOUTH_BELL_RADIUS;}
export const SOUTH_MALL_PORTAL=Object.freeze({planX:477,width:5.45,recess:1.58,doorHeight:2.87});

export const FIRE_CIRCLE=Object.freeze({rx:10.4,rz:7.15,outer:5.65});
export const FIRE_CIRCLE_PINES=Object.freeze([[59,966,11.2],[87,964,12.4],[163,946,11.7],[71,1050,13.2],[132,1060,11.1],[185,1053,10.2]].map(([x,y,h])=>[...whiteUV(x,y),h]));
