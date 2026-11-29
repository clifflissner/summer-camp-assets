// In-game Twills only. The same palette feeds the dipping cabinet and menu.
const flavor=(id,name,colors,note,price=5,energy=16,relief=8)=>Object.freeze({
 id,name,colors:Object.freeze(colors),note,price,energy,relief,section:'scoops'
});
export const ICE_CUBE_SCOOPS=Object.freeze([
 flavor('just-ice','Just Ice',['#d4eef1','#e8faff','#bde2ef'],'A cup of crunchy, plain ice.',2,0,0),
 flavor('blue-moon','Blue Moon',['#57b5f2'],'A bright blue scoop.'),
 flavor('cake-ice-cream','Cake & Ice Cream',['#fff0cb','#e66c96','#53baca','#e7a044'],'Creamy cake ice cream with rainbow flecks.'),
 flavor('cookies-cream','Cookies & Cream',['#f5e9d5','#53382b'],'Cream with dark chocolate cookie crumbs.'),
 flavor('after-dinner-mint','After Dinner Mint',['#f8efd9','#a9d6a1'],'Cream with light green mint flecks.'),
 flavor('jolted-cow','Jolted Cow',['#bd8c65'],'A light brown scoop with a toasted flavor.'),
 flavor('lemon-bar','Lemon Bar',['#f8d969'],'A sunny yellow lemon scoop.'),
 flavor('vanilla','Vanilla',['#fff1ce'],'A classic cream-colored scoop.'),
 flavor('chocolate','Chocolate',['#945e46'],'A rich, medium-brown chocolate scoop.'),
 flavor('moose-tracks','Moose Tracks',['#ead3ae','#775043','#cd9c50'],'Cream, chocolate and golden caramel ribbons.'),
 flavor('rainbow-sherbet','Rainbow Sherbet',['#ff7da6','#ffb64b','#ade65d','#8ac9fa'],'Bright fruit sherbet swirled in rainbow colors.')
]);
const extra=(id,name,colors,section,note,price,energy=0,relief=0)=>Object.freeze({
 id,name,colors:Object.freeze(colors),section,note,price,energy,relief
});
export const ICE_CUBE_EXTRAS=Object.freeze([
 extra('pet-cup','Pet Cup',['#d4f5ea','#faf1d6'],'pets','A little dog treat, packed to take with you.',4),
 extra('saltwater-taffy','Saltwater Taffy',['#ee8cad','#ffe284','#91dace'],'candy','A bag of colorful wrapped taffy.',3,7,3),
 extra('gummy-fish','Gummy Fish',['#ed8267','#ebba58'],'candy','A small bag of chewy candy fish.',3,7,3),
 extra('plush-moose','Plush Moose',['#ae7150','#ebca9e'],'gifts','A little camp moose with soft felt antlers.',14),
 extra('plush-bunny','Plush Bunny',['#d7a6ce','#ffe6df'],'gifts','A lavender bunny with floppy ears.',12),
 extra('ice-cube-postcard','Ice Cube Postcard',['#91dacf','#ffdf9f'],'gifts','A souvenir with the little blue-and-white shop.',2)
]);
export const ICE_CUBE_STOCK=Object.freeze([...ICE_CUBE_SCOOPS,...ICE_CUBE_EXTRAS]);
export const iceCubeItem=id=>ICE_CUBE_STOCK.find(x=>x.id===id);
