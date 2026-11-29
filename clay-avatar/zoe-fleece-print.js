// Reference sweatshirt lettering, projected onto the fitted fleece.
// One lightweight decal draw call; the transparent part never writes depth.
export const ZOE_FLEECE_COPY=Object.freeze(['CALIFORNIA','EST.1776','LOS ANGELES','United States']);
let ink;
export function makeZoeFleecePrint(T,torso,fleece){
 if(!ink){
  if(typeof document!=='undefined')ink=new T.TextureLoader().load(new URL('../camper-art/zoe-california.svg',import.meta.url).href+'?v=164');
  else ink=new T.Texture();
  ink.colorSpace=T.SRGBColorSpace;
 }
 const target=new T.Mesh(fleece.geometry,fleece.material);
 target.scale.copy(fleece.scale);target.updateMatrixWorld(true);
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,0,-1),0,2);
 const p=[],uv=[],tri=[],w=12,h=8;
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
  const u=i/w,v=j/h,x=(i===w/2?.00045:(u-.5)*.380),y=.925+v*.342;
  ray.ray.origin.set(x,y,1);
  const hit=ray.intersectObject(target,false)[0];
  p.push(x,y,(hit?.point.z??0)+.0035);uv.push(u,v);
  if(i<w&&j<h){const a=j*(w+1)+i,b=a+w+1;tri.push(a,a+1,b,a+1,b+1,b);}
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(tri);geo.computeVertexNormals();
 const material=new T.MeshStandardMaterial({map:ink,transparent:true,depthWrite:false,alphaTest:.025,roughness:.90,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const art=new T.Mesh(geo,material);
 art.name='Zoe California sweatshirt graphic';art.userData.copy=ZOE_FLEECE_COPY;art.userData.noShadow=true;art.userData.softInk=true;art.userData.softClothPrint=true;
 torso.add(art);return art;
}
