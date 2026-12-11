import {AnimationMixer,MeshBasicMaterial} from 'three/webgpu';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {makeDisplay} from './surfaces.mjs';
export function assetLibrary(manifest) {
  const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder);const cache=new Map();
  async function load(id){
    const entry=manifest.assets.find(a=>a.id===id);
    if(!entry||entry.status!=='ready'||!entry.renderReviewed||!entry.afterBytes)throw Error(`Reviewed Blender asset required: ${id}`);
    if(!cache.has(id))cache.set(id,loader.loadAsync('/models/'+id+'.glb'));
    return cache.get(id);
  }
  async function object(id){return clone((await load(id)).scene);}
  async function booth(def,quality){
    const root=await object(def.id==='forge'?'forge-pavilion':'booth-kit'),displays=[];
    root.position.set(def.x,0,def.z);root.rotation.y=def.yaw;
    root.traverse(o=>{if(o.isMesh){o.userData.hotspotId=def.id;
      if(['fascia','poster','screen'].includes(o.name)){
        const display=makeDisplay(def,quality.textureEdge,o.name);displays.push({...display,animated:o.name==='screen'});
        o.material=new MeshBasicMaterial({map:display.texture});
      }else if(o.name==='accent'){
        o.material=o.material.clone();o.material.color.set(def.color);o.material.emissive?.set(def.color);
      }
    }});
    if(def.signature){const signature=await object(def.signature);signature.position.set(2,1.05,-.8);signature.traverse(o=>{o.userData.hotspotId=def.id;});root.add(signature);}
    return {root,displays};
  }
  async function character(def){
    const gltf=await load(def.id),root=clone(gltf.scene),mixer=new AnimationMixer(root),actions={};
    if(def.id!=='mia')for(const name of ['Idle','Walk']){
      const clip=gltf.animations.find(a=>a.name===name);if(!clip)throw Error(`${def.id}: missing Mixamo ${name}`);actions[name]=mixer.clipAction(clip);
    }
    let active;
    root.traverse(o=>{if(o.isMesh)o.userData.npcId=def.id;});
    return {root,setState(state){const next=actions[state==='walking'?'Walk':'Idle'];if(next!==active){active?.fadeOut(.2);next?.reset().fadeIn(.2).play();active=next;}},update:dt=>mixer.update(dt),dispose(){mixer.stopAllAction();mixer.uncacheRoot(root);}};
  }
  return {object,booth,character};
}
