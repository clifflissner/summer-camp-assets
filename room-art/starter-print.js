/** Original compact athletic block lettering, expressed in normalized outlines.
 * Bent over the shirt mesh rather than placed on a plane or in screen space. */
const block={
 A:[[[0,0],[.30,1],[.70,1],[1,0],[.73,0],[.66,.24],[.34,.24],[.27,0]],[[.41,.49],[.50,.83],[.59,.49]]],
 C:[[[.17,0],[.02,.16],[.02,.84],[.17,1],[.82,1],[.98,.85],[.98,.67],[.70,.67],[.70,.77],[.31,.77],[.31,.23],[.70,.23],[.70,.33],[.98,.33],[.98,.16],[.82,0]]],
 E:[[[0,0],[0,1],[.97,1],[.97,.77],[.29,.77],[.29,.62],[.82,.62],[.82,.39],[.29,.39],[.29,.23],[.97,.23],[.97,0]]],
 G:[[[.17,0],[0,.17],[0,.83],[.17,1],[.84,1],[1,.84],[1,.67],[.72,.67],[.72,.77],[.28,.77],[.28,.23],[.72,.23],[.72,.36],[.51,.36],[.51,.57],[1,.57],[1,.17],[.83,0]]],
 H:[[[0,0],[0,1],[.28,1],[.28,.63],[.72,.63],[.72,1],[1,1],[1,0],[.72,0],[.72,.39],[.28,.39],[.28,0]]],
 I:[[[.08,0],[.08,.21],[.29,.21],[.29,.79],[.08,.79],[.08,1],[.92,1],[.92,.79],[.71,.79],[.71,.21],[.92,.21],[.92,0]]],
 L:[[[0,0],[0,1],[.29,1],[.29,.23],[1,.23],[1,0]]],
 M:[[[0,0],[0,1],[.26,1],[.50,.65],[.74,1],[1,1],[1,0],[.74,0],[.74,.58],[.50,.25],[.26,.58],[.26,0]]],
 N:[[[0,0],[0,1],[.26,1],[.73,.42],[.73,1],[1,1],[1,0],[.74,0],[.27,.58],[.27,0]]],
 O:[[[.16,0],[0,.16],[0,.84],[.16,1],[.84,1],[1,.84],[1,.16],[.84,0]],[[.29,.24],[.71,.24],[.71,.76],[.29,.76]]],
 R:[[[0,0],[0,1],[.81,1],[1,.83],[1,.56],[.83,.40],[.72,.40],[1,0],[.68,0],[.41,.40],[.28,.40],[.28,0]],[[.28,.63],[.72,.63],[.72,.77],[.28,.77]]],
 S:[[[.16,0],[.02,.15],[.02,.33],[.28,.33],[.28,.23],[.72,.23],[.72,.40],[.20,.40],[.02,.56],[.02,.84],[.18,1],[.83,1],[.98,.85],[.98,.68],[.72,.68],[.72,.77],[.28,.77],[.28,.62],[.80,.62],[.98,.46],[.98,.16],[.82,0]]],
 T:[[[.36,0],[.36,.76],[0,.76],[0,1],[1,1],[1,.76],[.64,.76],[.64,0]]],
 U:[[[.17,0],[0,.16],[0,1],[.28,1],[.28,.23],[.72,.23],[.72,1],[1,1],[1,.16],[.84,0]]],
 V:[[[.33,0],[0,1],[.29,1],[.50,.29],[.71,1],[1,1],[.67,0]]],
 W:[[[.15,0],[0,1],[.23,1],[.34,.37],[.44,.73],[.56,.73],[.66,.37],[.77,1],[1,1],[.85,0],[.62,0],[.50,.39],[.38,0]]],
 Y:[[[.36,0],[.36,.38],[0,1],[.29,1],[.50,.62],[.71,1],[1,1],[.64,.38],[.64,0]]],
 '’':[[[.12,.69],[.20,.89],[.13,.89],[.13,1],[.86,1],[.86,.87],[.49,.69]]]
};
const widths={I:.51,L:.75,M:1.14,W:1.18,'’':.28,' ':.51};
export function markPlan(lines,maxWidth=Infinity){
 return lines.map((line,index)=>{
  const chars=[...line],widthsHere=chars.map(c=>widths[c]??1),kern=.155;
  const units=widthsHere.reduce((sum,x)=>sum+x,0)+(chars.length-1)*kern;
  const single=lines.length===1, width=Math.min(maxWidth,single?.350:.365,units*(single?.052:.045));
  return {chars,widthsHere,unit:width/units,kern,width,height:single?.079:.064,y:single?1.038:1.079-index*.078};
 });
}

export function addAthleticPrint(T,p,mark,front,rows,edge=null){
 if(!mark)return;
 const side=front?1:-1,verts=[],faces=[];
 function shapeZ(x,y){
  const k=rows.findIndex(r=>r[0]>=y),a=rows[k-1],b=rows[k],t=(y-a[0])/(b[0]-a[0]);
  const rx=a[1]+t*(b[1]-a[1]),rz=a[2]+t*(b[2]-a[2]);
  return side*(rz*(1-Math.abs(x/rx)**(2/.86))**(.86/2)+(edge?.0059:.0078));
 }
 for(const {chars,widthsHere,unit,kern,width,height,y:baseline} of markPlan(mark.lines,front?.241:Infinity)){
  let x=-width/2;
  for(const [i,ch] of chars.entries()){
   const w=widthsHere[i]*unit, glyph=block[ch];
   if(glyph){
    const pin=([gx,gy])=>{
     const stretch=edge?1.092:1;
     return new T.Vector2(side*(x+(.5+(gx-.5)*stretch)*w),baseline+(.5+(gy-.5)*stretch)*height);
    };
    const contour=glyph[0].map(pin),holes=glyph.slice(1).map(poly=>poly.map(pin));
    const triangles=T.ShapeUtils.triangulateShape(contour,holes),points=[...contour,...holes.flat()];
    // Subdivide across the surface so filled letters remain flat against the knit.
    const mid=(a,b)=>a.clone().lerp(b,.5);
    const draw=(a,b,c,limit=1)=>{
     if(limit){let ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);draw(a,ab,ca,0);draw(ab,b,bc,0);draw(ca,bc,c,0);draw(ab,bc,ca,0);return;}
     const base=verts.length/3;
     for(const q of [a,b,c])verts.push(q.x,q.y,shapeZ(q.x,q.y));
     faces.push(base,base+1,base+2);
    };
    for(const t of triangles)draw(...t.map(n=>points[n]));
   }
   x+=(widthsHere[i]+kern)*unit;
  }
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(faces);geo.computeVertexNormals();
 const label=new T.Mesh(geo,new T.MeshBasicMaterial({color:edge??mark.ink,side:T.DoubleSide,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:edge?-1:-2}));
 label.name=(edge?'Contrast edge: ':front?'Front lettering: ':'Back lettering: ')+mark.text;
 label.userData.softNoJoin=true;label.userData.softInk=true;label.userData.softDepthBias=edge?.021:.026;
 p.add(label);
}
