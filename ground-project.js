// Canvas fallback's bounded triangle projection. The original solid fill handles far land
// and blends the repeat out near the texture cutoff to prevent shimmering.
export function groundProjection(A,B,C,uv,k,l,m,tile,depth,road,shadow=false){
 const extent=shadow?45:road<0?18:23;
 if(!tile||!uv||Math.min(A[2],B[2],C[2])>extent||depth>extent*1.38)return null;
 const w=tile.width,h=tile.height, u=uv.getX(k)*w,v=(1-uv.getY(k))*h;
 const du=(uv.getX(l)-uv.getX(k))*w,dv=(uv.getY(k)-uv.getY(l))*h;
 const eu=(uv.getX(m)-uv.getX(k))*w,ev=(uv.getY(k)-uv.getY(m))*h,D=du*ev-dv*eu;
 if(Math.abs(D)<1e-5)return null;
 const bx=B[0]-A[0],by=B[1]-A[1],cx=C[0]-A[0],cy=C[1]-A[1];
 const a=(bx*ev-cx*dv)/D,b=(by*ev-cy*dv)/D,c=(cx*du-bx*eu)/D,d=(cy*du-by*eu)/D;
 const min=Math.abs(a*d-b*c);
 if(min<(shadow?.00016:.011)||Math.max(Math.abs(a),Math.abs(b),Math.abs(c),Math.abs(d))>(shadow?340:80))return null;
 return {matrix:[a,b,c,d,A[0]-a*u-c*v,A[1]-b*u-d*v],opacity:.86*Math.min(1,Math.max(0,(extent*1.38-depth)/7))};
}

// Homogeneous near-plane Sutherland–Hodgman clipping. Keep the visible part
// of a ground triangle when one vertex passes behind the camera instead of
// exposing rectangular pieces of the lower gravel/dirt layer mid-step.
export function clipGroundTriangle(vertices,near=.10){
 const polygon=[];
 for(let i=0;i<3;i++){
  const a=vertices[i],b=vertices[(i+1)%3],inside=a[2]>=near,next=b[2]>=near;
  if(inside)polygon.push(a);
  if(inside!==next){
   const t=(near-a[2])/(b[2]-a[2]);
   polygon.push(a.map((v,k)=>k===2?near:v+t*(b[k]-v)));
  }
 }
 const triangles=[];
 for(let i=1;i+1<polygon.length;i++)triangles.push([polygon[0],polygon[i],polygon[i+1]]);
 return triangles;
}
