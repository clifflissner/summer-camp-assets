// The Pet Shop ("animal-hospital") is a separate, real camp building.
export const REALM_ONLY_BUILDINGS=Object.freeze(['hospital','animal-dealer','jail']);
export const isRealmOnlyBuilding=id=>REALM_ONLY_BUILDINGS.includes(id);
export function realmBuildingSet(blockers){
 const sites=[],solids=new Set();
 let shown=false;
 return {
  capture(id,objects,collisions){
   for(const o of objects){o.userData.realmOnlyBuilding=id;o.visible=shown;}
   for(const box of collisions)solids.add(box);
   sites.push({objects,collisions});
  },
  setMode(mode){
   const next=mode==='realm';
   if(next===shown)return;
   shown=next;
   if(shown)for(const {collisions} of sites)blockers.push(...collisions);
   else for(let i=blockers.length-1;i>=0;i--)if(solids.has(blockers[i]))blockers.splice(i,1);
   for(const {objects} of sites)for(const o of objects)o.visible=shown;
  },
  enabled(id){return !isRealmOnlyBuilding(id)||shown;},
 };
}
