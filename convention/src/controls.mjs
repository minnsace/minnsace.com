import {SPAWN,EYE_HEIGHT} from './navigation.mjs';
export function makeControls(canvas,camera,navigation,{onTap,onInteract}) {
  let position={...SPAWN},yaw=0,pitch=0,path=[],enabled=true,drag=null,arrivalLook=null;
  const keys=new Set(),abort=new AbortController(),opts={signal:abort.signal};
  const locked=()=>document.pointerLockElement===canvas;
  const stop=()=>{keys.clear();path=[];drag=null;};
  const movement=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
  const targetIsUI=e=>e.target?.closest?.('button,a,input,select,textarea,dialog');
  window.addEventListener('keydown',e=>{
    if(!enabled||targetIsUI(e))return;
    if(movement.includes(e.code)){e.preventDefault();keys.add(e.code);path=[];}
    if(e.code==='KeyE'){e.preventDefault();onInteract();}
  },opts);
  window.addEventListener('keyup',e=>keys.delete(e.code),opts);
  window.addEventListener('blur',stop,opts);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();},opts);
  document.addEventListener('pointerlockchange',()=>{keys.clear();if(!locked())path=[];},opts);
  canvas.addEventListener('pointerdown',e=>{
    if(!enabled||e.button!==0)return;canvas.focus();drag={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0};
    if(!locked())canvas.setPointerCapture(e.pointerId);
  },opts);
  canvas.addEventListener('pointermove',e=>{
    if(!enabled||(!locked()&&(!drag||e.pointerId!==drag.id)))return;
    const dx=locked()?e.movementX:e.clientX-drag.x,dy=locked()?e.movementY:e.clientY-drag.y;
    if(drag){drag.x=e.clientX;drag.y=e.clientY;drag.distance+=Math.abs(dx)+Math.abs(dy);}
    yaw-=dx*.0032;pitch=Math.max(-1.25,Math.min(1.25,pitch-dy*.0022));path=[];
  },opts);
  canvas.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;const distance=drag.distance;drag=null;
    if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);
    if(!enabled||distance>=8)return;
    if(onTap(e,locked()))return;
    if(e.pointerType==='mouse'&&!locked())canvas.requestPointerLock()?.catch(()=>{canvas.dataset.pointerLock='unavailable';});
  },opts);
  canvas.addEventListener('pointercancel',()=>{drag=null;},opts);
  canvas.addEventListener('lostpointercapture',()=>{drag=null;},opts);
  return {
    get position(){return {...position};},get yaw(){return yaw;},
    setEnabled(value){enabled=value;if(!value){stop();if(locked())document.exitPointerLock();}},
    goTo(point,look=null){if(!enabled)return false;const route=navigation.routeTo(position,point);if(!route.length)return false;path=route;arrivalLook=look;keys.clear();return true;},
    teleport(point,look=null){if(!enabled||!navigation.canStand(point))return false;stop();position={x:point.x,z:point.z};if(look){yaw=Math.atan2(position.x-look.x,position.z-look.z);pitch=Math.atan2((look.y??EYE_HEIGHT)-EYE_HEIGHT,Math.hypot(position.x-look.x,position.z-look.z));}return true;},
    lookAt(point){yaw=Math.atan2(position.x-point.x,position.z-point.z);pitch=0;},
    stop,
    update(dt){
      dt=Math.min(.05,Math.max(0,dt));
      if(enabled){
        if(path.length){const p=path[0],dx=p.x-position.x,dz=p.z-position.z,d=Math.hypot(dx,dz),step=3*dt;
          if(d>.01)yaw=Math.atan2(-dx,-dz);
          if(d<=step){position={...p};path.shift();if(!path.length&&arrivalLook){yaw=Math.atan2(position.x-arrivalLook.x,position.z-arrivalLook.z);pitch=0;}}else position=navigation.move(position,dx/d*step,dz/d*step);
        }else{
          let f=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'));
          let s=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
          const l=Math.hypot(f,s)||1;f/=l;s/=l;
          position=navigation.move(position,(s*Math.cos(yaw)-f*Math.sin(yaw))*3*dt,(-f*Math.cos(yaw)-s*Math.sin(yaw))*3*dt);
        }
      }
      camera.position.set(position.x,EYE_HEIGHT,position.z);camera.rotation.set(pitch,yaw,0,'YXZ');
    },
    dispose(){stop();abort.abort();if(locked())document.exitPointerLock();},
  };
}
