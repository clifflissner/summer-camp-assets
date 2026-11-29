import {CAMPUS_SCHOOLS,schoolMarkUrl} from './campus-school-marks.js?v=213';
export function addCollegeDecor(T,scene,box,depth){
 const textures=new Map();
 const loader=globalThis.document?.createElementNS?new T.TextureLoader():null;
 function picture(name,url,w,h,x,y,z,yaw){
  if(!textures.has(url)){
   const tex=loader?.load(url);
   if(tex)tex.colorSpace=T.SRGBColorSpace;
   textures.set(url,new T.MeshBasicMaterial({map:tex??null,transparent:true,depthWrite:false,alphaTest:.09,visible:!!tex}));
  }
  const o=new T.Mesh(new T.PlaneGeometry(w,h),textures.get(url));
  o.name=name;o.position.set(x,y,z);o.rotation.y=yaw;o.userData.softDecal=.05;scene.add(o);
 }
 function pennant(school,i){
  const row=Math.floor(i/5),pos=i%5,x=(pos-2)*1.48,y=5.32-Math.abs(pos-2)*.12,z=[3.84,-1.70,1.05][row];
  const cloth=new T.Shape();cloth.moveTo(-.39,.43);cloth.lineTo(.39,.43);cloth.lineTo(.39,-.21);cloth.lineTo(0,-.46);cloth.lineTo(-.39,-.21);cloth.closePath();
  const p=new T.Mesh(new T.ShapeGeometry(cloth),new T.MeshStandardMaterial({color:school.flag??school.color,roughness:.92,side:T.DoubleSide}));
  p.name=school.name+' hanging pennant';p.position.set(x,y,z);scene.add(p);
  box('Pennant wood rod',.91,.047,.068,x,y+.425,z,'#724a42');
  for(const side of [-1,1]){const a=x+side*.315,top=12.656*(1-Math.abs(a)/5.6)-.09,base=y+.44;box('Pennant hang cord',.019,top-base,.020,a,(top+base)/2,z,'#7a594f');}
  const w=Math.min(.56,.50*school.ratio),h=w/school.ratio;
  for(const side of [-1,1]){
   box('Sewn cream logo panel',.624,.548,.016,x,y+.08,z+side*.014,'#fff4dc');
   picture(school.name+' pennant mark',schoolMarkUrl(school),w,h,x,y+.08,z+side*.025,side===1?0:Math.PI);
  }
 }
 CAMPUS_SCHOOLS.forEach(pennant);
 for(const [file,title,x] of [['quad.svg','Quad Days',-2.05],['gameday.svg','Game Day',2.05]]){
  const z=depth/2-.160;
  box(title+' wood frame',1.15,1.48,.09,x,1.64,z,'#68474a');
  picture(title+' college poster',new URL('./room-art/campus-posters/'+file,import.meta.url).href,1.03,1.335,x,1.64,z-.054,Math.PI);
 }
}
