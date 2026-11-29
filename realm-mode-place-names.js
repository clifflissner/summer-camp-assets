// Presentation only. Keep these keys aligned with layout.js IDs; never use
// display names as identifiers for paths, doors, interactions, or saved data.
export const CAMP_CABIN_NAMES=Object.freeze({
 'shore-1':'Bowed Legs',
 'shore-2':'C-C',
 'shore-3':'Horseshoe',
 'shore-4':'Lakeview',
});

// Cliff named these counterparts during the photo walkthroughs. Do not
// guess names for the generic residences, game-only buildings, or houses
// whose spoken names have not yet been tied to a specific map ID.
const CAMP_PLACE_NAMES=Object.freeze({
 ...CAMP_CABIN_NAMES,
 civic:"Lisa's Lounge",
 nook:'The Hirschy Bar',
 beckery:'Trip Shed',
 central:'Staff Retreat',
 campus:'A-frame',
 adler:'The Thomas C. & Pamela Adler Lodge',
 restaurant:'Cooking Academy',
 dev:'Dev Team Building',
 'south-mall':'The New Building',
 'white-apts-gold':'Trail Riders',
 'white-apts-pasture':'Tri Cabin',
 'white-apts-woods':'Copper Stripes',
 'white-apts-west':'Rafter X',
});

// Physical door order from the path looking south toward the shared facade.
export const TRI_CABIN_DOORS=Object.freeze(['Lucky Bar X','Circle C','Wagon Ridge']);

export function placeName(id,fallback,mode){
 return mode==='camp'&&Object.hasOwn(CAMP_PLACE_NAMES,id)?CAMP_PLACE_NAMES[id]:fallback;
}
