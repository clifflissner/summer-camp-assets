// A baked, transparent light edge follows the bakery's actual door frame.
// No lights, bloom pass, shader, collision geometry, or tint over the glass.
const WIDTH=2.17,BOTTOM=.09,TOP=2.63,HEIGHT=TOP-BOTTOM;
const clamp=value=>Math.max(0,Math.min(1,value));
const ease=value=>{const t=clamp(value);return t*t*(3-2*t);};

export function paintBeckeryDoorGlow(data,width,height){
 for(let row=0;row<height;row++)for(let col=0;col<width;col++){
  const x=Math.abs(((col+.5)/width-.5)*WIDTH),y=TOP-(row+.5)/height*HEIGHT;
  const stem=Math.hypot(x-.912,y-Math.max(.23,Math.min(2.468,y)));
  const lintel=Math.hypot(Math.max(0,x-.912),y-2.468);
  const distance=Math.min(stem,lintel);
  // Fall off to zero inside the pane and outside the trim. The soft gold
  // shoulder is dimmer than the narrow cream light close to the join.
  const soft=ease(1-distance/.135),core=ease(1-distance/.036);
  const bottom=ease((y-.16)/.18),edge=ease((TOP-y)/.047)*ease((WIDTH/2-x)/.045);
  const i=(row*width+col)*4;
  data[i]=255;data[i+1]=Math.round(225+core*25);data[i+2]=Math.round(187+core*52);
  data[i+3]=Math.round((.25*soft+.57*core)*bottom*edge*255);
 }
 return data;
}

export function beckeryGlowOpacity(time,reduced,open){
 if(!open)return .30; // dim light on the frame; never substitutes for OPEN
 if(reduced||!Number.isFinite(time))return .74;
 return .74+.075*Math.sin(time*2*Math.PI/5.8);
}

export function mountBeckeryDoorGlow(T,{exterior,interior,outsideZ,insideZ}){
 if(typeof document==='undefined')return ()=>{};
 const c=document.createElement('canvas');c.width=160;c.height=184;
 const context=c.getContext('2d'),pixels=context?.createImageData?.(c.width,c.height);
 if(!pixels?.data||typeof context.putImageData!=='function')return ()=>{};
 paintBeckeryDoorGlow(pixels.data,c.width,c.height);context.putImageData(pixels,0,0);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const material=new T.MeshBasicMaterial({map,transparent:true,opacity:.74,depthWrite:false,toneMapped:false});
 const g=new T.PlaneGeometry(WIDTH,HEIGHT);
 for(const [parent,z,side] of [[exterior,outsideZ,1],[interior,insideZ,-1]]){
  const edge=new T.Mesh(g,material);edge.name='Beckery doorway warm edge · '+(side===1?'street':'room');
  edge.position.set(0,(TOP+BOTTOM)/2,z+side*.105);if(side<0)edge.rotation.y=Math.PI;
  // Canvas uses the same transparent image and modulates it alongside WebGL.
  edge.userData.softTextureOpacity=true;edge.userData.softDecal=.055;
  parent.add(edge);
 }
 return (t,reduced,open)=>{material.opacity=beckeryGlowOpacity(t,reduced,open);};
}
