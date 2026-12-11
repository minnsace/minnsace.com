import {Group,Mesh,BoxGeometry,CylinderGeometry,SphereGeometry,TorusGeometry,PlaneGeometry,Shape,ExtrudeGeometry,MeshStandardMaterial,MeshBasicMaterial,Matrix4} from 'three/webgpu';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {makeDisplay,makeDirectory} from './surfaces.mjs';

const graphite=new MeshStandardMaterial({color:'#222c3c',roughness:.48,metalness:.65});
const metal=new MeshStandardMaterial({color:'#8b9eaf',roughness:.3,metalness:.8});
const material=(color,emissive=false)=>emissive?new MeshBasicMaterial({color}):new MeshStandardMaterial({color,roughness:.6,metalness:.3});
function mesh(root,geometry,mat,x=0,y=0,z=0){const m=new Mesh(geometry,mat);m.position.set(x,y,z);root.add(m);return m;}
function box(root,w,h,d,x,y,z,mat){return mesh(root,new BoxGeometry(w,h,d),mat,x,y,z);}
// Bake static components by material AND interaction identity; never merge animated actors.
export function batchStatic(root){
  root.updateMatrixWorld(true);const inverse=new Matrix4().copy(root.matrixWorld).invert(),buckets=new Map(),old=[];
  root.traverse(o=>{if(!o.isMesh)return;const key=o.material.uuid+JSON.stringify(o.userData);
    if(!buckets.has(key))buckets.set(key,{material:o.material,userData:o.userData,parts:[]});
    const g=o.geometry.clone().applyMatrix4(new Matrix4().multiplyMatrices(inverse,o.matrixWorld));
    buckets.get(key).parts.push(g.index?g.toNonIndexed():g);if(g.index)g.dispose();old.push(o);
  });
  for(const o of old){o.removeFromParent();o.geometry.dispose();}
  for(const {material,userData,parts} of buckets.values()){
    const combined=mergeGeometries(parts);parts.forEach(g=>g.dispose());
    const m=new Mesh(combined,material);m.userData={...userData};root.add(m);
  }
  return root;
}
function panel(root,display,w,h,x,y,z){return mesh(root,new PlaneGeometry(w,h),new MeshBasicMaterial({map:display.texture}),x,y,z);}

function signature(root,id,accent){
  const exhibit=new Group();exhibit.position.set(2,1.06,-.8);root.add(exhibit);
  // Deliberately simple exhibit concepts. The reviewed signature GLBs replace this group.
  if(id==='narrowgate'||id==='open-source'){
    for(const x of [-.43,.43])box(exhibit,.12,1.1,.18,x,.55,0,accent);
    box(exhibit,1,.13,.18,0,1.05,0,accent);
  }else if(id==='daily-verse'){
    for(const x of [-.2,.2]){const page=box(exhibit,.4,.07,.55,x,.13,0,accent);page.rotation.z=x*.4;}
  }else if(id==='sudoku'){
    for(let x=0;x<3;x++)for(let y=0;y<3;y++)box(exhibit,.22,.22,.1,(x-1)*.27,.15+y*.27,0,accent);
  }else if(id==='still-blocks'){
    for(let i=0;i<3;i++){const b=box(exhibit,.5,.25,.5,0,.13+i*.27,0,accent);b.rotation.y=i*.4;}
  }else if(id==='plain-hunt'){
    mesh(exhibit,new TorusGeometry(.32,.065,6,20),accent,0,.46,0);
    box(exhibit,.12,.35,.16,0,.17,0,metal);
  }else if(id==='absolution'){
    box(exhibit,.55,.65,.35,0,.33,0,metal);box(exhibit,.35,.04,.37,0,.67,0,accent);
    box(exhibit,.04,.4,.02,0,.35,.19,accent);
  }else if(id==='deadlight-tavern'){
    mesh(exhibit,new CylinderGeometry(.2,.2,.4,12),accent,.2,.2,0);
    box(exhibit,.12,.85,.12,-.25,.425,0,metal);box(exhibit,.42,.1,.12,-.1,.8,0,metal);
  }else{
    mesh(exhibit,new CylinderGeometry(.22,.3,.68,10),accent,0,.34,0);
    mesh(exhibit,new TorusGeometry(.25,.035,6,16),metal,0,.65,0).rotation.x=Math.PI/2;
  }
}
export function codeBooth(def,quality){
  const root=new Group(),displays=[],accent=material(def.color,true),forge=def.id==='forge';
  root.name=def.id;const w=forge?16:8,h=forge?7:4.4,d=forge?10:6;
  box(root,w,h,.24,0,h/2,-d/2,graphite);
  for(const x of [-w/2+.15,w/2-.15])box(root,.3,h,.3,x,h/2,d/2-.15,graphite);
  box(root,w,.35,d,0,h-.18,0,graphite);
  box(root,w,.055,.08,0,h-.4,d/2+.01,accent);
  for(const x of [-w/2+.17,w/2-.17])box(root,.045,h-.5,.04,x,(h-.5)/2,d/2+.02,accent);
  if(forge){for(const x of [-5,5])box(root,2,1,1,x,.5,1,graphite);}
  else{box(root,2.4,1,1,-2,.5,1.2,graphite);box(root,1.3,1.05,1.3,2,.525,-.8,graphite);signature(root,def.signature,accent);}
  box(root,forge?12:6.5,.04,.03,0,.04,d/2,accent);
  for(const kind of ['fascia','screen','poster']){
    const edge=kind==='poster'?Math.min(512,quality.textureEdge):Math.max(kind==='fascia'?512:0,quality.textureEdge);
    const display=makeDisplay(def,edge,kind);displays.push({...display,animated:kind==='screen'});
    if(kind==='fascia')panel(root,display,w-.6,forge?1.3:.9,0,h-.95,d/2+.16);
    if(kind==='screen')panel(root,display,forge?9:4,forge?3.8:2.1,forge?0:-.8,forge?3.1:2.35,-d/2+.14);
    if(kind==='poster')panel(root,display,forge?2.6:1.9,forge?1.65:1.2,forge?-6:2.65,forge?3.1:2.8,-d/2+.15);
  }
  root.traverse(o=>{if(o.isMesh)o.userData.hotspotId=def.id;});batchStatic(root);
  root.position.set(def.x,0,def.z);root.rotation.y=def.yaw;return {root,displays};
}
export function codeLandmarks(booths,quality){
  const root=new Group(),displays=[],cyan=material('#75dfe8',true);
  const directory=new Group();directory.position.set(-4,0,25);root.add(directory);
  box(directory,3.6,2.6,.4,0,1.3,0,graphite);box(directory,3.64,.04,.44,0,2.62,0,cyan);
  const board=makeDirectory(booths,1024);displays.push(board);panel(directory,board,3.35,2.35,0,1.35,.21);
  directory.traverse(o=>{if(o.isMesh)o.userData.directory=true;});
  const sign=makeDisplay({title:'MINNSACE',color:'#e94a35',position:'Grand plaza',status:''},1024,'fascia');
  displays.push(sign);panel(root,sign,10,2.5,0,8,-24);
  // Angular horse-head stand-in. Brand-reference sculpt is queued separately.
  const shape=new Shape();shape.moveTo(-1,0);for(const [x,y] of [[.8,0],[.4,1],[1.3,1.15],[1.55,1.65],[.65,2.1],[.5,2.7],[.05,2.35],[-.5,2.45],[-1,1.5],[-1,0]])shape.lineTo(x,y);
  const mark=mesh(root,new ExtrudeGeometry(shape,{depth:.25,bevelEnabled:false}),metal,0,9,-29);mark.name='horse-mark-stand-in';
  const way=makeDisplay({title:'FORGE  /  NORTH',color:'#e94a35',position:'North pavilion',status:''},512,'fascia');
  displays.push(way);panel(root,way,8,1.3,0,5.7,-22.8);
  for(const [title,x,tint] of [['FORGE TITLES',-18,'#b5a0dd'],['MOBILE ROW',18,'#75dfe8']]){
    const label=makeDisplay({title,color:tint,position:'',status:''},512,'fascia');displays.push(label);panel(root,label,8,1.4,x,6,28);
  }
  batchStatic(root);return {root,displays};
}
export function codeCharacter(def){
  const root=new Group();root.name=def.id;
  if(def.id==='mia'){
    const cushion=mesh(root,new SphereGeometry(1,16,8),material('#62516e'),0,.1,0);cushion.scale.set(.46,.11,.35);
    const cat=mesh(root,new SphereGeometry(1,12,8),material('#b8ac9e'),0,.23,0);cat.scale.set(.3,.15,.23);
    const head=mesh(root,new SphereGeometry(.13,10,8),cat.material,.22,.25,.08);
    for(const x of [.15,.28])mesh(root,new CylinderGeometry(0,.065,.12,3),cat.material,x,.37,.08);
    mesh(root,new TorusGeometry(.22,.055,6,16,Math.PI*1.55),cat.material,-.04,.24,0).rotation.x=Math.PI/2;
  }else{
    const paladin=def.id==='paladin',height=paladin?2:def.id==='usher'?1.75:1.8;
    const outfit=paladin?metal:graphite,accent=material(paladin?'#e94a35':def.id==='usher'?'#75dfe8':'#e4dfce',true);
    mesh(root,new CylinderGeometry(.22,.3,.8,6),outfit,0,.95,0);
    mesh(root,new SphereGeometry(.18,8,6),outfit,0,height-.2,0);
    for(const x of [-.15,.15])box(root,.17,.55,.2,x,.3,0,outfit);
    for(const x of [-.34,.34])box(root,paladin?.23:.14,.6,.23,x,1.07,0,outfit);
    box(root,.15,.67,.035,0,1.05,.26,accent);
    if(paladin){box(root,.36,.06,.04,0,height-.16,.17,accent);box(root,.5,.7,.05,-.42,.96,.2,outfit);}
    else box(root,.24,.06,.26,0,1.4,0,accent);
  }
  root.traverse(o=>{if(o.isMesh)o.userData.npcId=def.id;});batchStatic(root);
  // Static silhouettes only; movement belongs to NpcController. No pretend Mixamo clips.
  return {root,setState(state){root.userData.state=state;},update(){},dispose(){}};
}
