import {Scene,Color,FogExp2,PerspectiveCamera,WebGPURenderer,ACESFilmicToneMapping,Mesh,PlaneGeometry,BoxGeometry,MeshBasicMaterial,MeshStandardMaterial,MeshStandardNodeMaterial,HemisphereLight,DirectionalLight,PointLight,Raycaster,Vector2} from 'three/webgpu';
import {reflector,color} from 'three/tsl';
import {makeNavigation,destination,SPAWN} from './navigation.mjs';
import {makeControls} from './controls.mjs';
import {assetLibrary} from './assets.mjs';
import {NpcController} from './npc.mjs';
import {createLocalPresence} from './network.mjs';
import {makeDirectory} from './surfaces.mjs';

export async function createWorld({canvas,booths,npcDefs,manifest,quality,reducedMotion,onBooth,onNpc,onDiagnostics,onError,engineering=false,forceWebGL=false}) {
  const renderer=new WebGPURenderer({canvas,antialias:true,forceWebGL});
  await renderer.init();
  renderer.setPixelRatio(Math.min(devicePixelRatio,quality.dpr));renderer.toneMapping=ACESFilmicToneMapping;
  const scene=new Scene();scene.background=new Color('#070a10');scene.fog=new FogExp2('#070a10',.012);
  const camera=new PerspectiveCamera(68,1,.08,180),navigation=makeNavigation(booths),raycaster=new Raycaster();
  const floorReflection=reflector({resolutionScale:quality.reflection,bounces:false,generateMipmaps:true});
  const floorMaterial=new MeshStandardNodeMaterial({metalness:.4,roughness:.22});
  floorMaterial.colorNode=color('#101825');floorMaterial.emissiveNode=floorReflection.mul(.32);
  const floor=new Mesh(new PlaneGeometry(60,72),floorMaterial);floor.rotation.x=-Math.PI/2;floor.add(floorReflection.target);floor.userData.floor=true;scene.add(floor);
  const architecture=new MeshStandardMaterial({color:'#141b27',roughness:.55,metalness:.45});
  const trim=new MeshBasicMaterial({color:'#75dfe8'});
  const block=(w,h,d,x,y,z,material)=>{const mesh=new Mesh(new BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);scene.add(mesh);return mesh;};
  block(.3,12,72,-30,6,0,architecture);block(.3,12,72,30,6,0,architecture);block(60,12,.3,0,6,-36,architecture);block(60,.25,72,0,12,0,architecture);
  for(const x of [-9,9])block(.045,.015,64,x,.012,0,trim);
  for(const z of [-30,-18,-6,6,18,30])for(const x of [-28,28])block(.6,12,.6,x,6,z,architecture);
  for(const z of [-24,0,24])block(56,.12,.14,0,11.5,z,trim);
  scene.add(new HemisphereLight('#c9e1ff','#13121d',1.5));const key=new DirectionalLight('#e1ecff',2);key.position.set(-12,20,10);scene.add(key);
  for(const [x,z,tint] of [[-15,0,'#b6b4ef'],[15,0,'#9adbe6'],[0,12,'#dae4f0'],[0,-26,'#ed846d']]){const light=new PointLight(tint,90,45,2);light.position.set(x,6,z);scene.add(light);}
  const library=assetLibrary(manifest),npcs=[],displays=[];
  if(!engineering){
    // Never substitute primitives for a missing model.
    for(const def of booths){const b=await library.booth(def,quality);scene.add(b.root);displays.push(...b.displays);}
    for(const [id,x,y,z] of [['horse-mark',0,6.8,-29],['minnsace-sign',0,5,-24],['directory',-4,0,25]]){
      const model=await library.object(id);model.position.set(x,y,z);
      if(id==='directory'){const display=makeDirectory(booths);displays.push(display);model.traverse(o=>{if(o.isMesh&&o.name==='screen')o.material=new MeshBasicMaterial({map:display.texture});});}
      scene.add(model);
    }
    for(const def of npcDefs){const npc=new NpcController(def,await library.character(def),navigation);npcs.push(npc);scene.add(npc.view.root);}
  }
  const presence=createLocalPresence();presence.connect();
  let controls,paused=false,disposed=false;
  function pick(ndc){
    raycaster.setFromCamera(ndc,camera);return raycaster.intersectObjects(scene.children,true).find(hit=>hit.object.isMesh);
  }
  function interact(hit){
    if(!hit||hit.distance>4.5)return false;
    const npc=npcs.find(n=>n.def.id===hit.object.userData.npcId);if(npc){controls.setEnabled(false);onNpc(npc);return true;}
    const booth=booths.find(b=>b.id===hit.object.userData.hotspotId);if(booth){controls.setEnabled(false);onBooth(booth);return true;}
    return false;
  }
  controls=makeControls(canvas,camera,navigation,{
    onInteract:()=>interact(pick(new Vector2())),
    onTap(e,locked){
      const r=canvas.getBoundingClientRect(),ndc=locked?new Vector2():new Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),hit=pick(ndc);
      if(interact(hit))return true;
      if(e.pointerType!=='mouse'&&hit?.object.userData.floor){controls.goTo(hit.point);return true;}return false;
    }
  });
  const resize=()=>{const r=canvas.getBoundingClientRect();renderer.setSize(Math.max(1,r.width),Math.max(1,r.height),false);camera.aspect=r.width/Math.max(1,r.height);camera.updateProjectionMatrix();};
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();
  let last=performance.now(),lastDisplay=0,lastReport=0;
  const backend=renderer.backend.isWebGPUBackend?'WebGPU':'WebGL2';
  renderer.info.autoReset=false;
  renderer.setAnimationLoop(()=>{
    if(disposed)return;const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
    if(paused||document.hidden)return;
    try{
      controls.update(dt);for(const npc of npcs)npc.update(dt);
      if(!reducedMotion&&now-lastDisplay>1000/quality.screenHz){for(const d of displays)if(d.animated)d.draw(now/1000);lastDisplay=now;}
      presence.publishPose({position:controls.position,yaw:controls.yaw});
      renderer.info.reset();renderer.render(scene,camera);
      if(now-lastReport>1000){
        const info=renderer.info;
        onDiagnostics({backend,position:controls.position,drawCalls:info.render.drawCalls,triangles:info.render.triangles,textures:info.memory.textures,lights:6,engineering});lastReport=now;
      }
    }catch(error){paused=true;controls.setEnabled(false);onError(error);}
  });
  return {
    backend,navigation,
    visit(id){const b=booths.find(b=>b.id===id);if(!b)return false;controls.setEnabled(true);return controls.goTo(destination(b),{x:b.x,z:b.z});},
    plaza(){controls.setEnabled(true);controls.goTo(SPAWN,{x:0,z:-28});},
    setPaused(value){paused=value;controls.setEnabled(!value);},
    resume(){controls.setEnabled(!paused);canvas.focus();},
    dispose(){disposed=true;renderer.setAnimationLoop(null);controls.dispose();observer.disconnect();presence.disconnect();npcs.forEach(n=>n.dispose());displays.forEach(d=>d.dispose());floorReflection.dispose();
      const geometries=new Set(),materials=new Set(),textures=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of o.material?(Array.isArray(o.material)?o.material:[o.material]):[]){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});
      geometries.forEach(g=>g.dispose());textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());renderer.dispose();}
  };
}
