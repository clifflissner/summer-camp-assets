import {fitTownWardrobe} from './town-wardrobe-fit.js?v=town-wardrobe1';
import {fitTownSleeves} from './town-sleeve-fit.js?v=town-sleeves1';
// Only named town actors use this wardrobe. Player, title cast and store
// mannequins retain their existing factories and saved appearances.
const WORK_ROLES={0x364955:'guard',0x66837e:'baker',0x7c6941:'farmer'};
export function naturalTownNpc(makeCharacter){
 return (T,options={})=>{
  const coat=options.coat??0x607a62,hair=options.hair??0x543b2c,skin=options.skin??0xd79b76;
  const hash=(Math.imul(coat,31)^Math.imul(hair,17)^skin)>>>0;
  const role=options.townRole??WORK_ROLES[coat]??(hash%3===0?'tee':'hoodie');
  const starterHair=options.starterHair??(role==='guard'||role==='baker'||role==='farmer'||options.hairStyle==='short'?'short':hash%2?'long':'short');
  const palette=options.pants??(role==='farmer'?0x434a43:role==='hoodie'?0x343b49:0x394650);
  const rig=makeCharacter(T,{...options,coat,hair,skin,pants:palette,tee:true,satchel:false,starterKit:true,
   starterVariant:'short',starterNeutralPreview:true,chibiStarter:true,starterHair,townWardrobe:role,
   softwareLOD:true,faceStyle:options.faceStyle??hash%8});
  const rawPose=rig.pose;
  const sleeves=options.titleCast?null:fitTownSleeves(T,rig);
  const wardrobe=options.titleCast?null:fitTownWardrobe(T,rig);
  rig.refitTownWardrobe=()=>{sleeves?.();wardrobe?.();};
  const offset=(hash%997)*.023;
  rig.pose=(speed=0,time=0,flags={})=>{
   rawPose(speed,time,flags);rig.refitTownWardrobe();
   if(!rig.setBlink||!Number.isFinite(time))return;
   const t=(time+offset)%5.6,blink=t<.18?Math.sin(Math.PI*t/.18)**2:0;
   rig.setBlink(flags.reduced||!time?0:blink);
   rig.setPreviewGaze?.(flags.reduced||!time?0:.44*Math.sin((time+offset)*1.31),flags.reduced||!time?0:.15*Math.sin((time+offset)*.91));
  };
  return rig;
 };
}
