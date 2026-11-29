// Camp staples remain available. Realm adds a small, exclusive shelf to the
// same counters. These are fictional in-game goods, not real purchases.
const stock=(room,rows)=>Object.freeze(rows.map(([id,name,price,note,color,energy=0,relief=0])=>Object.freeze({
 id:'realm-'+id,room,name,price,note,colors:Object.freeze([color]),energy,relief,section:'realm',packed:energy===0&&relief===0
})));
export const REALM_SHELVES=Object.freeze({
 beckery:stock('beckery',[
  ['moonberry-scone','Moonberry Scone',8,'Jen’s lemony scone with dark purple moonberries. Served warm.','#a178bc',6,14],
  ['lantern-cake','Lantern Cake',12,'A little honey cake with a bright amber sugar glaze.','#d2954c',10,18]]),
 refresh:stock('refresh',[
  ['firefly-scoop','Firefly Scoop',9,'A golden vanilla scoop with a handful of bright candy flecks.','#e0b64b',8,12],
  ['mist-berry-ice','Mist Berry Ice',7,'A pale-blue scoop of tart, fictional mist berries.','#89b4d1',5,9]]),
 gear:stock('gear',[
  ['wayfinder-pin','Wayfinder Pin',16,'An enamel trail pin with a bright pointed star. Packs as a keepsake.','#76a297'],
  ['waylight','Waylight Lantern',22,'A miniature amber trail lantern for your collection. A keepsake, not a working tool.','#d9a555']]),
 campus:stock('campus',[
  ['lake-star-patch','Lake Star Patch',12,'An embroidered Realm patch with a pale star over blue waves. Packs as a keepsake.','#588bbd'],
  ['wayfinder-journal','Wayfinder Journal',18,'A plum notebook with a tiny brass clasp. Packs as a keepsake.','#956394']]),
 witch:stock('witch',[
  ['orchard-cider','Warm Orchard Cider',8,'A warm, alcohol-free apple and cinnamon drink. Served at the counter.','#b76c43',6,9],
  ['hearth-jam','Hearthberry Jam',13,'A sealed jar with a burgundy cloth cap, packed as a market keepsake.','#a15377']]),
 central:stock('central',[
  ['cloud-pillow','Cloud Linen Pillow',14,'A soft lavender display pillow for your collection, not a treatment.','#aa8abf'],
  ['moss-sachet','Moss Thread Sachet',10,'A camp-inspired fabric sachet with a green embroidered clasp.','#7a9b78']]),
 vial:stock('vial',[
  ['moonpetal-minis','Moonpetal Miniature',15,'A decorative violet bottle with a star stopper. Not for drinking.','#a875c8'],
  ['mosslight-jar','Mosslight Jar',20,'A tiny green keepsake jar with gold flecks in the glass.','#8baf75']]),
});
export const REALM_STOCK=Object.freeze(Object.values(REALM_SHELVES).flat());
export const realmStoreStock=room=>REALM_SHELVES[room]??[];
export const realmItem=(room,id)=>realmStoreStock(room).find(item=>item.id===id);
