// A bounded render of the live camp, projected exactly into the bakery
// door aperture. It is not an extra exit or an interactive second world.

// Map the interior eye through the photographed exterior door; the clip
// plane is nudged outside the opaque exterior door leaf.
export function beckeryPortalLens(T,target,eye,door,opening,ground){
 const {z,width,bottom,top}=opening;
 const distance=z-eye.z;
 if(distance<=.075)return null;
 const [x,wz]=door.point(eye.x,.30-distance);
 target.position.set(x,ground+eye.y,wz);
 target.rotation.set(0,door.yaw+Math.PI,0,'YXZ');
 const near=distance+.29,scale=near/distance;
 // Looking along +Z inside, screen-right points along the room's -X.
 target.projectionMatrix.makePerspective((eye.x-width/2)*scale,(eye.x+width/2)*scale,
  (top-eye.y)*scale,(bottom-eye.y)*scale,near,target.far);
 target.projectionMatrixInverse.copy(target.projectionMatrix).invert();
 target.near=near;
 target.updateMatrixWorld(true);
 return target;
}

export function mountBeckeryOutlook(T,{scene,outside,renderer,softwareRenderer,door,opening,floorAt,prepare,sky}){
 if(!door||!opening)return null;
 const soft=!!softwareRenderer, width=opening.width,height=opening.top-opening.bottom;
 const textureWidth=soft?180:320,textureHeight=Math.round(textureWidth*height/width);
 const rt=soft?null:new T.WebGLRenderTarget(textureWidth,textureHeight,{depthBuffer:true,stencilBuffer:false});
 softwareRenderer?.setSize(textureWidth,textureHeight);
 const map=soft?new T.CanvasTexture(softwareRenderer.domElement):rt.texture;
 if(soft){map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;}
 const screen=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}));
 screen.name='Live camp view through the open Beckery doorway';
 screen.position.set(0,(opening.bottom+opening.top)/2,opening.z);
 screen.rotation.y=Math.PI;screen.userData.softDecal=-.035;screen.visible=false;
 scene.add(screen);
 const view=new T.PerspectiveCamera(70,textureWidth/textureHeight,.12,82),vp=new T.Matrix4(),frustum=new T.Frustum();
 const eyeLast=new T.Vector3(Infinity,0,0);
 const doorBase=floorAt(...door.point(0,.39));
 let last=-Infinity,lastMood='',rendered=false;
 function update(camera,now){
  if(!Number.isFinite(now)||camera.position.z>=opening.z-.075){screen.visible=false;return;}
  camera.updateMatrixWorld(true);screen.updateMatrixWorld(true);
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  frustum.setFromProjectionMatrix(vp);
  if(!frustum.intersectsObject(screen))return;
  const mood=[outside.userData.night,Math.round((outside.userData.stormCloud??0)*5)].join(':');
  const moved=eyeLast.distanceToSquared(camera.position)>(soft?.055:.023)**2;
  const cadence=soft?(moved?170:850):(moved?64:320);
  if(rendered&&lastMood===mood&&now-last<cadence){screen.visible=true;return;}
  if(!beckeryPortalLens(T,view,camera.position,door,opening,doorBase))return;
  const cleanup=prepare?.(view);
  try{
   if(soft){
    softwareRenderer.render(outside,view,undefined,{immediate:true});
    map.needsUpdate=true;
   }else{
    const previous=renderer.getRenderTarget(),shadow=renderer.shadowMap;
    const auto=shadow.autoUpdate,needed=shadow.needsUpdate;
    try{
     shadow.autoUpdate=false;shadow.needsUpdate=false;
     sky?.place(view);
     renderer.setRenderTarget(rt);renderer.clear();renderer.render(outside,view);
    }finally{
     renderer.setRenderTarget(previous);shadow.autoUpdate=auto;shadow.needsUpdate=needed;
    }
   }
  }finally{cleanup?.();}
  last=now;lastMood=mood;rendered=true;eyeLast.copy(camera.position);screen.visible=true;
 }
 return {update,screen};
}
