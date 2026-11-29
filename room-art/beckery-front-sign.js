// Existing Realmopedia illustration, mounted with street-readable lettering.
export const BECKERY_CREST_URL=new URL('./beckery-realmopedia-crest.png',import.meta.url).href;
export function makeBeckeryFrontSign(T,mesh,label,group,F){
 const name='Jen’s Beckery',y=2.92,z=F+.245,w=3.20,h=.55;
 const sign=typeof document!=='undefined'?document.createElement('canvas'):null;
 if(!sign)return label(name,w,0,y,z,group);
 sign.width=1152;sign.height=198;
 const c=sign.getContext('2d');
 if(!c)return label(name,w,0,y,z,group);
 const texture=new T.CanvasTexture(sign);texture.colorSpace=T.SRGBColorSpace;
 let crestReady=false,crest;
 const paint=()=>{
  c.clearRect(0,0,1152,198);
  const g=c.createLinearGradient(0,0,0,198);g.addColorStop(0,'#593529');g.addColorStop(1,'#301b21');
  c.beginPath();c.roundRect(5,5,1142,188,40);c.fillStyle=g;c.fill();c.lineWidth=8;c.strokeStyle='#ba824c';c.stroke();
  c.beginPath();c.roundRect(19,19,1114,160,30);c.lineWidth=2.8;c.strokeStyle='#e8b46f';c.stroke();
  c.save();c.beginPath();c.arc(112,99,75,0,Math.PI*2);c.clip();
  c.fillStyle='#f5edd7';c.fillRect(36,23,152,152);
  if(crestReady)c.drawImage(crest,76,54,476,510,33,17,160,164);
  c.restore();c.beginPath();c.arc(112,99,75,0,Math.PI*2);c.strokeStyle='#f6d199';c.lineWidth=5;c.stroke();
  let px=128;
  const fit=()=>{c.font=px+'px Lobster, Georgia, serif';};
  fit();while(px>45&&c.measureText(name).width>884){px-=2;fit();}
  c.textBaseline='middle';c.textAlign='center';
  c.fillStyle='#1f1316';c.fillText(name,667,107);
  c.fillStyle='#fff0d6';c.fillText(name,667,101);
  texture.needsUpdate=true;
 };
 paint();
 if(typeof Image!=='undefined'){
  crest=new Image();crest.onload=()=>{crestReady=true;paint();};crest.src=BECKERY_CREST_URL;
 }
 document.fonts?.load?.('120px Lobster',name).then(paint).catch(()=>{});
 const panel=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,toneMapped:false,transparent:true,depthWrite:false}),0,y,z,group);
 panel.name=name;panel.userData.softDecal=.52;panel.userData.softTextureOpacity=true;return panel;
}
export const CUPCAKE_FASCIA=Object.freeze({x:0,y:4.04,depth:.145,scale:1.47});
export function mountGableCupcake(T,mesh,root,F){
 const {x,y,depth,scale}=CUPCAKE_FASCIA;
 const group=new T.Group();group.name='Large front gable cupcake';group.position.set(x,y,F+depth);group.scale.setScalar(scale);root.add(group);
 function relief(name,color,z,draw){
  const s=new T.Shape();draw(s);
  const m=mesh(new T.ShapeGeometry(s,14),new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.84}),0,0,z,group);
  m.name=name;m.userData.softInk=true;m.userData.softVaultSurface=true;m.userData.softDepthBias=.70+z;return m;
 }
 relief('Scalloped dark carved silhouette','#5f3027',0,s=>{
  s.moveTo(-.27,-.46);s.quadraticCurveTo(-.35,-.42,-.41,-.05);s.bezierCurveTo(-.55,.04,-.49,.27,-.31,.29);
  s.bezierCurveTo(-.27,.44,-.15,.49,-.04,.48);s.quadraticCurveTo(.04,.50,.125,.61);
  s.quadraticCurveTo(.23,.57,.237,.45);s.quadraticCurveTo(.39,.42,.41,.28);
  s.bezierCurveTo(.58,.24,.58,.03,.42,-.05);s.quadraticCurveTo(.34,-.43,.255,-.46);s.quadraticCurveTo(0,-.51,-.27,-.46);s.closePath();
 });
 relief('Rose fluted cupcake wrapper','#b94e67',.021,s=>{
  s.moveTo(-.34,-.061);s.quadraticCurveTo(0,-.106,.355,-.061);s.lineTo(.255,-.399);
  s.quadraticCurveTo(0,-.465,-.242,-.399);s.closePath();
 });
 for(const x of [-.23,-.12,0,.12,.23])relief('Cupcake wrapper seam','#f2979c',.035,s=>{
  s.moveTo(x-.023,-.105);s.lineTo(x+.022,-.105);s.lineTo(x*.76+.012,-.377);s.lineTo(x*.76-.016,-.379);s.closePath();
 });
 relief('Ivory buttercream','#fff0ca',.044,s=>{
  s.moveTo(-.37,-.019);s.bezierCurveTo(-.49,.035,-.425,.231,-.271,.232);
  s.bezierCurveTo(-.262,.366,-.147,.441,-.029,.425);s.bezierCurveTo(.042,.446,.068,.485,.128,.542);
  s.quadraticCurveTo(.185,.510,.185,.393);s.quadraticCurveTo(.348,.397,.363,.23);
  s.bezierCurveTo(.526,.201,.522,.044,.375,-.022);s.quadraticCurveTo(0,-.092,-.37,-.019);s.closePath();
 });
 relief('Gold frosting ribbon','#edbb83',.059,s=>{
  s.moveTo(-.312,.105);s.bezierCurveTo(-.164,.085,.158,.114,.325,.224);s.quadraticCurveTo(.123,.035,-.244,.056);s.quadraticCurveTo(-.302,.068,-.312,.105);s.closePath();
 });
 relief('Little cherry','#e46779',.063,s=>{s.absellipse(.143,.49,.068,.062,0,Math.PI*2);});
 return group;
}
