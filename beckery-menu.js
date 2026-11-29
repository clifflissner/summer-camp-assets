const item=(id,name,colors,note,price,relief,energy=7,section='bakes')=>Object.freeze({
 id,name,colors:Object.freeze(colors),note,price,relief,energy,section
});
export const BECKERY_STOCK=Object.freeze([
 item('fudge-brownie','Fudge Brownie',['#70473b','#3d211e'],'A fudgy square with a dark chocolate top.',5,9,12),
 item('chocolate-chip-cookie','Chocolate Chip Cookie',['#d1a05d','#573329'],'A golden cookie with chunky chocolate pieces.',4,8,9),
 item('fresh-bread','Fresh Bread',['#d59a5b','#f8d6a1'],'A crusty little loaf fresh from the oven.',5,14),
 item('peanut-butter-biscuit','Peanut Butter Biscuit',['#c59a69','#f3cc8f'],'A baked treat for your pet, packed to take along.',3,0,0,'pets')
]);
export const beckeryItem=id=>BECKERY_STOCK.find(x=>x.id===id);
