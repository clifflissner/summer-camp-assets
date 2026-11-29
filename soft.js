import {groundProjection,clipGroundTriangle} from './ground-project.js?v=cozy-daylight1';
import {Vector3,Matrix3,Matrix4,Color} from 'three';
/** Canvas2D rasterizer for the same scene graph when GPU contexts are unavailable. */
export class SoftRenderer{
 constructor({transparent=false}={}){this.transparent=transparent;this.cached=new WeakMap();this.groundPatterns=new WeakMap();this.domElement=document.createElement('canvas');this.ctx=this.domElement.getContext('2d',{alpha:transparent});}
 setPixelRatio(){}
 setSize(w,h){let k=Math.min(1,880/w,570/h);Object.assign(this.domElement.style,{width:w+'px',height:h+'px'});this.domElement.width=Math.round(w*k);this.domElement.height=Math.round(h*k);this.next=0;}
 render(scene,cam,visible,{immediate=false}={}){const now=performance.now();if(!immediate&&now<(this.next??0))return;this.next=now+Math.max(20,Math.min(33,(this.cost??18)*1.12));const c=this.ctx,w=this.domElement.width,h=this.domElement.height;if(!w||!h)return;
 scene.updateMatrixWorld();cam.updateMatrixWorld();const vp=new Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse), ff=new Matrix4();const pieces=[];
 const studio=scene.userData.pickerStudio===true,camp=scene.userData.campCinematic===true;
 const cloud=scene.userData.stormCloud||0,flash=scene.userData.stormFlash||0,weatherMark=Math.round(cloud*40)*41+Math.round(flash*40);
 if(scene.userData.flat2D){c.fillStyle=scene.userData.flat2D;c.fillRect(0,0,w,h);}else if(this.transparent)c.clearRect(0,0,w,h);else{
 const grad=c.createLinearGradient(0,0,0,h);const sky=scene.userData.sky2D??['#76b6ce','#a5d8df','#e4d6a9'];grad.addColorStop(0,sky[0]);grad.addColorStop(.44,sky[1]);grad.addColorStop(.72,sky[2]);grad.addColorStop(1,sky[2]);c.fillStyle=grad;c.fillRect(0,0,w,h);
 const night=scene.userData.night===true,backdrop=(clear,over)=>{
  if(!cloud&&!flash)return clear;
  return '#'+new Color(clear).lerp(new Color(over),cloud).lerp(new Color('#b0c9e3'),flash*.46).getHexString();
 };
 const horizon=h*(.5+Math.tan(cam.rotation.x)*.75);for(let j=0;j<2;j++){c.fillStyle=backdrop(night?(j?'#263445':'#344659'):(j?'#9eaa90':'#c0c5ad'),night?(j?'#314356':'#3e5268'):(j?'#667e87':'#8095a4'));c.beginPath();c.moveTo(0,horizon);for(let i=0;i<=60;i++){let x=i/60*w,k=i/60*(11+j*3)+cam.rotation.y*4-j*5;c.lineTo(x,horizon-h*(.075+j*.019)+Math.sin(k)*h*.026+Math.sin(k*2.13)*h*.02+Math.sin(k*3.4)*h*.007);}c.lineTo(w,horizon);c.fill();}
const earth=c.createLinearGradient(0,Math.max(0,Math.min(h-.1,horizon)),0,h);earth.addColorStop(0,backdrop(night?'#2f3b42':'#9da47d',night?'#344656':'#6c8484'));earth.addColorStop(1,backdrop(night?'#24333a':'#83926c',night?'#263849':'#5d726a'));c.fillStyle=earth;c.fillRect(0,horizon,w,h);if(visible){c.fillStyle='#6d503c';c.fillRect(0,0,w,h);}}
 const fogColor=scene.fog?.color;
 const mist=fogColor?[fogColor.r,fogColor.g,fogColor.b].map(v=>Math.round(v**.52*255)):[123,123,123];
 const sun=this.sun??=new Vector3(-.52,.57,-.70).normalize(),nrm=this.nrm??=new Matrix3(),smooth=this.smooth??=new Vector3(),half=this.half??=new Vector3(),eye=this.eye??=new Vector3(), pn=new Vector3(), a=new Vector3(),b=new Vector3(),d=new Vector3(), ww=new Vector3();
 const studioKey=this.studioKey??=new Vector3(-.52,.62,.62).normalize(),studioFill=this.studioFill??=new Vector3(.76,.25,.60).normalize();
 const studioRim=this.studioRim??=new Vector3(.27,.60,-.75).normalize(),view=new Vector3();
 scene.traverseVisible(o=>{if(!o.isMesh||o.userData.onlyHardware||!o.geometry||o.geometry.type==='BoxGeometry'&&o.geometry.parameters.width>100||visible&&!visible(o))return;
  const g=o.geometry,p=g.attributes.position,ii=g.index,n=ii?ii.count:p.count,ma=o.material;if(Array.isArray(ma))return;
  let state=this.cached.get(o);if(!state){if(!g.boundingSphere)g.computeBoundingSphere();state={coords:Array.from({length:p.count},()=>[0,0,0]), valid:new Uint8Array(p.count), lum:new Float32Array(n), colors:new Map(), dynamic:true};let parent=o;while(parent){if(parent.userData.playerCamper)state.player=true;if(parent.userData.staticWorld)state.dynamic=false;parent=parent.parent;}this.cached.set(o,state);}
  const hex=ma.color?.getHex();if(state.material!==ma||state.hex!==hex){state.material=ma;state.hex=hex;state.colors.clear();state.lum.fill(0);}
  if(state.weatherMark!==weatherMark||state.studio!==studio){state.weatherMark=weatherMark;state.studio=studio;state.colors.clear();}
  const r=g.boundingSphere.radius*Math.max(o.scale.x,o.scale.y,o.scale.z);
  ww.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
  const depth0=-ww.z,fx=w/h*.69,fy=.69;
  if(depth0+r<.1||depth0-r>106||Math.abs(ww.x)>depth0*fx+r*(1+fx)||Math.abs(ww.y)>depth0*fy+r*(1+fy))return;
  if(depth0>22&&r<.20||depth0>46&&r<.38||depth0>65&&r<.61)return;
  ff.multiplyMatrices(vp,o.matrixWorld);const fm=ff.elements,{coords,valid}=state;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=fm[3]*x+fm[7]*y+fm[11]*z+fm[15];valid[i]=k>=.10;if(!valid[i])continue;const out=coords[i];out[0]=(fm[0]*x+fm[4]*y+fm[8]*z+fm[12])/k*w/2+w/2;out[1]=(-(fm[1]*x+fm[5]*y+fm[9]*z+fm[13])/k)*h/2+h/2;out[2]=k;}
  if(o.userData.softClothPrint){
   const im=ma.map?.image,uv=g.attributes.uv;
   if(!im?.width||!uv)return;
   for(let i=0;i<n;i+=3){
    const k=ii.getX(i),l=ii.getX(i+1),m=ii.getX(i+2);
    if(!valid[k]||!valid[l]||!valid[m])continue;
    const [A,B,C]=[coords[k],coords[l],coords[m]];
    const cross=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);
    if(cross>=-.012)continue;
    pieces.push({z:-(A[2]+B[2]+C[2])/3+.011,A,B,C,inkImage:im,inkUV:[k,l,m].map(j=>[uv.getX(j)*im.width,(1-uv.getY(j))*im.height])});
   }
   return;
  }
  if(g.type==='PlaneGeometry'&&ma.map?.image && valid.every(Boolean)){const A=coords[0],B=coords[1],C=coords[2];if(A[0]<B[0]) pieces.push({z:ww.z+(o.userData.softDecal||0),im:ma.map.image,A,B,C,opacity:o.userData.softTextureOpacity?ma.opacity:1});return;}
  const relight=studio||camp&&state.player;
 const skin=(relight||o.userData.claySurface===true||g.userData.softClayScenery===true)&&g.attributes.normal&&!ma.isMeshBasicMaterial;
  let tones,gloss;
  if(skin){
   tones=state.clayTone??=new Float32Array(p.count);gloss=state.clayGloss??=new Float32Array(p.count);
   nrm.getNormalMatrix(o.matrixWorld);view.copy(cam.position).sub(o.getWorldPosition(eye)).normalize();
   half.copy(view).add(studio?studioKey:sun).normalize();
   for(let j=0;j<p.count;j++){
    smooth.fromBufferAttribute(g.attributes.normal,j).applyMatrix3(nrm).normalize();
    const wrapped=smooth.dot(sun);
    if(relight){
     const key=Math.max(0,(smooth.dot(studio?studioKey:sun)+.12)/1.12);
     const fill=Math.max(0,smooth.dot(studioFill)),border=Math.max(0,1-Math.max(0,smooth.dot(view)));
     const rim=studio?Math.max(0,smooth.dot(studioRim))*border**1.2:border**1.7*(.46+cloud*.41);
     const skinWrap=o.name==='Warm skin'?.11:0;
     const l=(studio?.54:.66)+(studio?.79:.43)*key+.29*fill+.24*rim+skinWrap;
     // Keep ivory highlights below the Canvas channel clip while preserving warm midtones.
     tones[j]=studio&&ma.userData.zoeFinish==='porcelain'?.89*l: l;
     gloss[j]=(.038+.23*(ma.clearcoat??.15))*Math.pow(Math.max(0,smooth.dot(half)),8+14*(1-ma.roughness))+.19*rim;
    }else{
     tones[j]=o.userData.softWarmToy?.78+.31*Math.max(0,(wrapped+.29)/1.29)+.10*Math.max(0,smooth.y):.66+.43*Math.max(0,wrapped)+.11*Math.max(0,smooth.y);
     gloss[j]=(.038+.24*(ma.clearcoat??.15))*Math.pow(Math.max(0,smooth.dot(half)),12+12*(1-ma.roughness));
    }
   }
  }
  const portraitSkin=!skin&&o.userData.softPortraitSkin===true;
  // In the close-up turntable, don't shade the scalp in alternating visible
  // polygon blocks. Use one screen-space light falloff over its 3D silhouette.
  let portraitShade=null;
  if(portraitSkin&&typeof c.createRadialGradient==='function'){
   let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
   for(let i=0;i<coords.length;i++)if(valid[i]){
    const [x,y]=coords[i];x0=Math.min(x0,x);x1=Math.max(x1,x);
    y0=Math.min(y0,y);y1=Math.max(y1,y);
   }
   const width=x1-x0,height=y1-y0,diameter=Math.max(width,height);
   if(Number.isFinite(diameter)&&diameter>0){
    portraitShade=c.createRadialGradient(x0+width*.36,y0+height*.28,0,x0+width*.43,y0+height*.45,diameter*.73);
    const q=ma.color, rgb=light=>'rgb('+[q.r,q.g,q.b].map(v=>Math.round(Math.min(1,Math.pow(v*light,.52))*255)).join(',')+')';
    if(o.userData.toyFace){
     const warm=(light,t)=>'rgb('+[q.r*(1+.10*t),q.g*(1-.035*t),q.b*(1-.080*t)].map(v=>Math.round(Math.min(1,(v*light)**.52)*255)).join(',')+')';
     portraitShade?.addColorStop(0,warm(1.21,.12));portraitShade?.addColorStop(.49,warm(1.07,.32));
     portraitShade?.addColorStop(.76,warm(.96,.71));portraitShade?.addColorStop(1,warm(.85,.78));
    }else{
     portraitShade?.addColorStop(0,rgb(1.19));portraitShade?.addColorStop(.52,rgb(1.04));portraitShade?.addColorStop(1,rgb(.72));
    }
   }
  }
  const rosy=o.userData.zoeRosyVertex?g.attributes.color:null;
  const hairTint=o.userData.clayTint?g.attributes.color:null,coat=o.userData.softVertexPaint?g.attributes.color:null;
  const moisture=(scene.userData.weatherWet||0)*(o.userData.weatherWetSurface||0);
  const road=o.userData.road||0,uvScale=ma.userData.woodUVScale,originalUV=g.attributes.uv;
  const sourceUV=uvScale&&originalUV?{getX:i=>originalUV.getX(i)*uvScale[0],getY:i=>originalUV.getY(i)*uvScale[1]}:originalUV;
  function raw(k){
   const x=p.getX(k),y=p.getY(k),z=p.getZ(k);
   return [fm[0]*x+fm[4]*y+fm[8]*z+fm[12],fm[1]*x+fm[5]*y+fm[9]*z+fm[13],fm[3]*x+fm[7]*y+fm[11]*z+fm[15],sourceUV?.getX(k)??0,sourceUV?.getY(k)??0];
  }
  function add(i,k,l,m,A,B,C,F,uv=sourceUV,ik=k,il=l,im=m){
   if(Math.max(A[0],B[0],C[0],F?.[0]??-Infinity)<0||Math.min(A[0],B[0],C[0],F?.[0]??Infinity)>w||Math.max(A[1],B[1],C[1],F?.[1]??-Infinity)<0||Math.min(A[1],B[1],C[1],F?.[1]??Infinity)>h)return;
   const cross=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if(Math.abs(cross)<((o.userData.softInk||portraitSkin)?.012:skin?.085:.35)||cross>0&&ma.side!==2)return;
   let luminance=state.lum[i];
   if(skin)luminance=(tones[k]+tones[l]+tones[m])/3;
   if(!skin&&!portraitShade&&(!luminance||state.dynamic)){a.fromBufferAttribute(p,k).applyMatrix4(o.matrixWorld);b.fromBufferAttribute(p,l).applyMatrix4(o.matrixWorld).sub(a);d.fromBufferAttribute(p,m).applyMatrix4(o.matrixWorld).sub(a);pn.crossVectors(b,d).normalize();luminance=ma.isMeshBasicMaterial?1:.73+.42*Math.max(0,pn.dot(sun));state.lum[i]=luminance;}
   const depth=(A[2]+B[2]+C[2]+(F?F[2]:0))/(F?4:3);
   const night=scene.userData.night;
   const fogBand=Math.max(0,Math.min(12,Math.round((depth-(21-(night?4:11)*cloud))*(.22+(night?.036:.13)*cloud)))), lightBand=Math.round(luminance*24), shine=skin?Math.round((gloss[k]+gloss[l]+gloss[m])*12):0,key=(fogBand*64+lightBand+(scene.userData.night?4096:0))*16+shine;
   const yard=g.attributes.clearing, blend=yard?Math.round((yard.getX(k)+yard.getX(l)+yard.getX(m))*12/3)/12:0;
   const grain=hairTint?Math.round((hairTint.getY(k)+hairTint.getY(l)+hairTint.getY(m))*6):18,tintKey=(key*24+grain)*13+Math.round(blend*12);
   const palette=coat?[coat.getX,coat.getY,coat.getZ].map(get=>Math.round((get.call(coat,k)+get.call(coat,l)+get.call(coat,m))*4)/12):null;
   const rose=rosy?[rosy.getX,rosy.getY,rosy.getZ].map(get=>Math.round((get.call(rosy,k)+get.call(rosy,l)+get.call(rosy,m))*8)/24):null;
   const dryKey=rose?tintKey+':rose:'+rose.join(','):palette?tintKey*2197+Math.round(palette[0]*12)*169+Math.round(palette[1]*12)*13+Math.round(palette[2]*12):tintKey;
   const glint=moisture ? Math.round(Math.max(0,1-Math.abs(depth-7.8)/12)*6) : 0;
   const colorKey=moisture?dryKey+'w'+moisture.toFixed(2)+'g'+glint:dryKey;
   let f=portraitShade??state.colors.get(colorKey);
   if(!f){const q=palette?{r:palette[0]*(o.userData.softPaintMultiply?ma.color.r:1),g:palette[1]*(o.userData.softPaintMultiply?ma.color.g:1),b:palette[2]*(o.userData.softPaintMultiply?ma.color.b:1)}:ma.map?.userData?.fabricAverage??ma.userData?.fallbackColor??ma.color,em=ma.emissive,fog=fogBand/(night?30:24),lamp=night&&(o.userData.nightLamp||o.userData.softLampPool),
      lit=lamp?1.06:lightBand/24*(night?.24*(1-.32*cloud)+flash*.45:1-.33*cloud+flash*.58);
     const zc=(x,y,i)=>Math.max(0,Math.min(255,Math.round(Math.pow(Math.max(0,x*lit+y*.69+shine*(o.userData.softMatteFabric?Math.min(.0012,x*.018):.004)),.52)*255*(1-fog)+mist[i]*fog)));
     const sand=o.userData.clearingColor,t=(base,channel)=>{
      const s=sand?base+(sand[channel]-base)*blend:base;
      return s*(1-moisture*.21)+moisture*glint*(channel==='b'?.012:channel==='g'?.009:.0055);
     };
     f='rgb('+zc(t(q.r*(rose?.[0]??1),'r')*(.88+grain*.0067),(em?.r??0)*(rose?ma.emissiveIntensity:1),0)+','+zc(t(q.g*(rose?.[1]??1),'g')*(.88+grain*.0067),(em?.g??0)*(rose?ma.emissiveIntensity:1),1)+','+zc(t(q.b*(rose?.[2]??1),'b')*(.88+grain*.0067),(em?.b??0)*(rose?ma.emissiveIntensity:1),2)+')'; state.colors.set(colorKey,f);}
   const contact=o.userData.softContact,shadow=contact??o.userData.softShadow;
   if(shadow&&!contact&&scene.userData.night)return;
   const tile=shadow??(o.userData.softNoProjectedTexture?null:ma.userData?.projectedGround),ground=tile&&groundProjection(A,B,C,uv,ik,il,im,tile,depth,road,!!shadow);
   if(shadow&&!ground)return;
   if(shadow){ground.opacity*=contact?(o.userData.softContactAlpha??1)*.94:.34;ground.shadow=true;}
   if(ground){ground.opacity*=(1-blend*.85)*(1-moisture*.23);ground.tile=tile;if(uvScale)ground.opacity*=.54;if(scene.userData.night)ground.opacity*=.28;}
   const edge=g.attributes.color;
   let fade=o.userData.softGroundEdge&&edge?(edge.getW(k)+edge.getW(l)+edge.getW(m))/3:1;
   if(edge&&ii&&o.userData.softEdgeQuads){const q=i-i%6;fade=(edge.getW(ii.getX(q))+edge.getW(ii.getX(q+1))+edge.getW(ii.getX(q+2))+edge.getW(ii.getX(q+4)))/4;}
   if(fade<.01)return;
   pieces.push({ground,z:-depth+(o.userData.softInk?(o.userData.softDepthBias||0):0),A,B,C,F,f,road,alpha:o.userData.softGlass?ma.opacity:fade,seam:o.userData.softSurfaceSeam??(skin?.42:portraitSkin?.60:o.userData.softVaultSurface?.82:o.userData.softStarterSurface&&Math.abs(cross)>18?.64:0)});
  }
  for(let i=0;i<n;i+=g.type==='BoxGeometry'?6:3){
   const k=ii?ii.getX(i):i,l=ii?ii.getX(i+1):i+1,m=ii?ii.getX(i+2):i+2;
   if(valid[k]&&valid[l]&&valid[m]){
    const ei=g.type==='BoxGeometry'?ii.getX(i+4):-1;
    add(i,k,l,m,coords[k],coords[l],coords[m],ei>=0&&valid[ei]?coords[ei]:undefined);
   }else if((road||o.userData.softClip)&&g.type!=='BoxGeometry'&&(valid[k]||valid[l]||valid[m])){
    for(const tri of clipGroundTriangle([raw(k),raw(l),raw(m)])){
     const screen=tri.map(([x,y,p])=>[(x/p+1)*w/2,(1-y/p)*h/2,p]);
     const uv={getX:i=>tri[i][3],getY:i=>tri[i][4]};
     add(i,k,l,m,...screen,undefined,uv,0,1,2);
    }
   }
  }
 });
 pieces.sort((a,b)=>a.road||b.road?(a.road&&b.road?a.road-b.road:a.road?-1:1):a.z-b.z);
 for(let p of pieces){const {A,B,C,F}=p;if(p.inkImage){
   const [[u0,v0],[u1,v1],[u2,v2]]=p.inkUV,du1=u1-u0,dv1=v1-v0,du2=u2-u0,dv2=v2-v0,det=du1*dv2-du2*dv1;
   if(!det)continue;
   const a=((B[0]-A[0])*dv2-(C[0]-A[0])*dv1)/det,b=((B[1]-A[1])*dv2-(C[1]-A[1])*dv1)/det;
   const q=((C[0]-A[0])*du1-(B[0]-A[0])*du2)/det,r=((C[1]-A[1])*du1-(B[1]-A[1])*du2)/det;
   c.save();c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(C[0],C[1]);c.closePath();c.clip();
   c.transform(a,b,q,r,A[0]-a*u0-q*v0,A[1]-b*u0-r*v0);c.drawImage(p.inkImage,0,0);c.restore();continue;
  }if(p.im){const iw=p.im.width,ih=p.im.height;if(!iw||!ih)continue;c.save();if(p.opacity<1)c.globalAlpha=p.opacity;c.transform((B[0]-A[0])/iw,(B[1]-A[1])/iw,(C[0]-A[0])/ih,(C[1]-A[1])/ih,A[0],A[1]);c.drawImage(p.im,0,0);c.restore();continue;}c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);if(F)c.lineTo(F[0],F[1]);c.lineTo(C[0],C[1]);c.closePath();c.fillStyle=p.f;if(p.alpha<1)c.globalAlpha=p.alpha;if(!p.ground?.shadow)c.fill();if(p.ground?.opacity>.02){
   const {tile,matrix,opacity}=p.ground;
   if(!this.groundPatterns.has(tile)){
    // Cloned material metadata can serialize a canvas into a plain object.
    // The base fill above remains valid; do not abort the rest of the frame.
    let pattern=null;try{pattern=c.createPattern(tile,'repeat');}catch{}
    this.groundPatterns.set(tile,pattern);
   }
   const texture=this.groundPatterns.get(tile);
   if(texture){c.save();c.transform(...matrix);c.fillStyle=texture;c.globalAlpha=opacity*p.alpha;c.fill();c.restore();}
  }if(p.seam){c.lineWidth=p.seam;c.lineJoin='round';c.strokeStyle=p.f;c.stroke();}if(p.alpha<1)c.globalAlpha=1;}
 this.cost=(this.cost??18)*.80+(performance.now()-now)*.20;
 }
}
