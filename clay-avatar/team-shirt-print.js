// A projected print per rig, with textures shared among rigs.
const textures=new Map();
function lettering(T,spec){
 let map=textures.get(spec.id);
 if(map)return map;
 const c=globalThis.document?.createElement?.('canvas');
 const ctx=c?.getContext?.('2d');
 if(ctx?.fillText&&ctx?.measureText){
  c.width=512;c.height=208;
  ctx.font=spec.print.length===1?'900 108px Arial, sans-serif':'900 76px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=spec.ink;
  const lineHeight=77,base=c.height*.5-(spec.print.length-1)*lineHeight*.5;
  for(const [i,line] of spec.print.entries())ctx.fillText(line,c.width*.5,base+i*lineHeight,490);
  map=new T.CanvasTexture(c);
 }else map=new T.Texture();
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 textures.set(spec.id,map);return map;
}
export function makeTeamShirtPrint(T,group,shirt,{name='Team shirt front lettering',bottom=.990,height=.199,width=.370}={}){
 // Project after chest fitting, onto the actual visible shirt surface.
 const target=new T.Mesh(shirt.geometry,shirt.material);
 shirt.updateMatrix();target.matrix.copy(shirt.matrix);target.matrixAutoUpdate=false;target.updateMatrixWorld(true);
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,0,-1),0,2);
 const positions=[],uv=[],index=[],w=12,h=6;
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
  const u=i/w,v=j/h,x=(u-.5)*width,y=bottom+v*height;
  ray.ray.origin.set(x,y,1);
  const hit=ray.intersectObject(target,false)[0];
  positions.push(x,y,(hit?.point.z??.15)+.0045);uv.push(u,v);
  if(i<w&&j<h){const a=j*(w+1)+i,b=a+w+1;index.push(a,a+1,b,a+1,b+1,b);}
 }
 const geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(index);geom.computeVertexNormals();
 const mat=new T.MeshBasicMaterial({transparent:true,depthWrite:false,alphaTest:.025,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const print=new T.Mesh(geom,mat);
 print.name=name;print.userData={softClothPrint:true,noShadow:true};group.add(print);
 return {mesh:print,set(spec){if(print.userData.teamId===spec.id)return;
  mat.map=lettering(T,spec);mat.needsUpdate=true;print.userData.teamId=spec.id;print.userData.copy=spec.print.join(' ');print.userData.ink=spec.ink;
 }};
}
