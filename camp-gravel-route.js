// Real Main Street reference: exposed road samples average approximately
// sRGB 223, 202, 185. The material compensates for the warm in-game light.
export const CAMP_ROUTE_GRAVEL='#d9c7bf';
export const CAMP_ROUTE_SURFACE='packed-camp-gravel';

// The spine of Western Front connects to County O. Walking branches and
// clearings keep their current forest floor. Vertices use world-space UVs
// supplied by applyGround, in the same phase as the rest of the corridor.
export function makeWestGravelRibbon(T,points,world,heightAt){
 const curve=new T.CatmullRomCurve3(points.map(p=>{const [x,z]=world(...p);return new T.Vector3(x,0,z);}),false,'centripetal');
 const p=[],indices=[],alpha=[],columns=[-1,-.78,-.42,0,.42,.78,1],rows=168;
 for(let i=0;i<=rows;i++){
  const t=i/rows,q=curve.getPointAt(t),dir=curve.getTangentAt(t);
  const half=(.96+.11*Math.sin(t*16)+.055*Math.sin(t*83))*Math.min(1,.20+(rows-i)*.27);
  for(const u of columns){
   const x=q.x-dir.z*half*u,z=q.z+dir.x*half*u;
   p.push(x,heightAt(x,z)+.041,z);
   alpha.push(1,1,1,Math.min(1,(rows-i)/3)*(Math.abs(u)>=.999?0:1));
  }
  if(i<rows)for(let j=0;j<columns.length-1;j++){
   const a=i*columns.length+j,b=a+columns.length;
   indices.push(a,a+1,b,a+1,b+1,b);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('color',new T.Float32BufferAttribute(alpha,4));g.setIndex(indices);g.computeVertexNormals();
 return g;
}

// Tessellate the original road and the Municipal shoulder into one material
// and one elevation. Clip the shoulder to the lane's edge so a second layer
// cannot draw a different shade through the turn.
export function mainStreetGravelPatches(rows,civic){
 const [,,u,v,w,h]=civic;
 const from=v+h*.082-1,to=v+h*.924+2;
 const apronLeft=u+w+14.3,apronRight=u+w+43; // rock-bed edge only, not a second Main Street
 const beg=rows[0][0],finish=rows.at(-1)[0];
 const marker=new Set([from,to,...rows.map(r=>r[0])]);
 for(let z=from+2;z<to;z+=2)if(z<beg)marker.add(z);
 const sample=(a,b,v)=>[v,1,2].map((k,i)=>i?a[k]+(b[k]-a[k])*(v-a[0])/(b[0]-a[0]):k);
 // Add a narrow underlap at the shared apron edge: a straight butt joint
 // could let a grass-coloured hairline show through with perspective.
 for(let i=1;i<rows.length;i++){
  const a=rows[i-1],b=rows[i];
  if((a[1]-(apronRight-1.6))*(b[1]-(apronRight-1.6))<0){
   const t=(apronRight-1.6-a[1])/(b[1]-a[1]),z=a[0]+(b[0]-a[0])*t;
   if(z>from&&z<to)marker.add(z);
  }
 }
 const lane=[],apron=[];
 for(const z of [...marker].sort((a,b)=>a-b)){
  let row=null;
  if(z>=beg&&z<=finish){
   const idx=rows.findIndex(r=>r[0]>=z);
   row=idx===0?rows[0]:sample(rows[idx-1],rows[idx],z);
   lane.push(row);
  }
  if(z>=from&&z<=to)apron.push([z,apronLeft,Math.min(apronRight,row?row[1]+1.6:Infinity)]);
 }
 return [{rows:lane,cols:11,fade:true},{rows:apron,cols:14,fade:false}];
}
