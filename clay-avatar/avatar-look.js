export const DEFAULT_SKIN=49,DEFAULT_HAIR=38;
export const SKIN_STOPS=[0xf9dfcc,0xf0c2a5,0xd59973,0xb57550,0x8c503c,0x633829,0x3e241e];
export const sliderUnit=n=>Math.min(1,Math.max(0,Number(n)/100));
export const hairLabel=n=>n<=2?'Bald':n<15?'Buzzed':n<30?'Short':n<51?'Tousled crop':n<70?'Medium':n<86?'Shoulder length':'Long';
export const skinLabel=n=>n<16?'Very light':n<32?'Light':n<61?'Warm mid-tone':n<80?'Rich brown':'Deep';
