import './style.css';
import booths from '../data/booths.json';
import npcDefs from '../data/npcs.json';
import sacristan from '../data/dialogue/sacristan.json';
import paladin from '../data/dialogue/paladin.json';
import usher from '../data/dialogue/usher.json';
import manifest from '../../docs/convention/ASSET-MANIFEST.json';
import {QUALITY,phonePortrait} from './quality.mjs';
import {dialogueView} from './dialogue.mjs';

const $=s=>document.querySelector(s),welcome=$('#welcome'),status=$('#load-status'),enter=$('#enter'),canvas=$('#world');
const engineering=import.meta.env.DEV&&new URLSearchParams(location.search).get('engineering')==='1';
const dialogue=dialogueView($('#dialogue'),booths,()=>world?.resume());
const trees={sacristan,paladin,usher};
let world=null,loading=false,selected=0,portraitDirectory=false;
$('#engineering-note').hidden=!engineering;
const missing=manifest.assets.filter(a=>a.status!=='ready'||!a.renderReviewed);
function errorMessage(error){status.textContent=error.message;welcome.hidden=false;enter.disabled=false;}
function selection(name){for(const b of document.querySelectorAll('[data-nav]'))b.setAttribute('aria-pressed',String(b.dataset.nav===name));}
function closeDrawers(){
  $('#games').hidden=true;$('#studio').hidden=true;portraitDirectory=false;document.body.classList.remove('directory-portrait');selection('explore');
  if(world){world.setPaused(phonePortrait());canvas.focus();}else welcome.hidden=false;
  updateOrientation();
}
function openDrawer(name){
  $('#games').hidden=name!=='exhibitors';$('#studio').hidden=name!=='studio';welcome.hidden=true;selection(name);world?.setPaused(true);
  if(phonePortrait()){portraitDirectory=true;document.body.classList.add('directory-portrait');$('#rotate').hidden=true;}
  $('#'+(name==='exhibitors'?'games':'studio')).querySelector('button')?.focus();
}
function updateOrientation(){
  const blocked=phonePortrait();$('#rotate').hidden=!blocked||portraitDirectory;
  const drawerOpen=!$('#games').hidden||!$('#studio').hidden;
  world?.setPaused(blocked||drawerOpen||$('#dialogue').open||$('#booth-panel').open);
  if(!blocked){portraitDirectory=false;document.body.classList.remove('directory-portrait');}
}
for(const booth of booths){
  const card=document.createElement('article');card.className='booth-card';card.style.setProperty('--color',booth.color);
  const title=document.createElement('h3');title.textContent=booth.title;
  const location=document.createElement('p');location.className='location';location.textContent=booth.position;
  const pitch=document.createElement('p');pitch.textContent=booth.pitch;
  const state=document.createElement('p');state.className='status';state.textContent=booth.status;
  const actions=document.createElement('div');actions.className='actions';
  const visit=document.createElement('button');visit.textContent='Visit booth';visit.onclick=async()=>{
    if(phonePortrait()){closeDrawers();return;}
    closeDrawers();if(!world)await start();if(world){selected=booths.indexOf(booth);world.visit(booth.id);}
  };actions.append(visit);
  if(booth.href){const link=document.createElement('a');link.href=booth.href;link.textContent=booth.href.startsWith('http')?'Open project':'Open app page';if(booth.href.startsWith('http')){link.target='_blank';link.rel='noopener noreferrer';}actions.append(link);}
  card.append(location,title,pitch,state,actions);$('#booths').append(card);
}
function showBooth(booth){
  const panel=$('#booth-panel');panel.querySelector('[data-location]').textContent=booth.position;
  $('#booth-title').textContent=booth.title;panel.querySelector('[data-pitch]').textContent=booth.pitch;
  panel.querySelector('[data-status]').textContent=booth.status;
  const link=panel.querySelector('[data-link]');link.hidden=!booth.href;link.removeAttribute('href');
  if(booth.href){link.href=booth.href;link.textContent='Open '+booth.title;link.rel='noopener noreferrer';link.target='_blank';}
  if(document.pointerLockElement)document.exitPointerLock();panel.showModal();
}
async function start(){
  if(loading||world||phonePortrait())return;
  if(missing.length&&!engineering){status.textContent='The convention is being prepared. Browse the exhibitor directory while the hall takes shape.';return;}
  loading=true;enter.disabled=true;status.textContent='Opening the hall…';
  try{
    const {createWorld}=await import('./world.mjs');
    if(phonePortrait())return;
    world=await createWorld({canvas,booths,npcDefs,manifest,quality:QUALITY[$('#quality').value],reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches,engineering,
      forceWebGL:new URLSearchParams(location.search).get('backend')==='webgl2',
      onBooth:showBooth,onNpc:npc=>dialogue.open(npc,trees[npc.def.dialogue]),onError:errorMessage,
      onDiagnostics:data=>{const output=$('#diagnostics');output.textContent=`${data.backend} · ${data.drawCalls} draws · ${data.triangles} triangles · ${data.textures} textures · ${data.lights} lights`;output.dataset.telemetry=JSON.stringify(data);}
    });
    welcome.hidden=true;$('#hud').hidden=false;$('#diagnostics').hidden=!import.meta.env.DEV;document.body.classList.toggle('engineering',engineering);canvas.focus();updateOrientation();
  }catch(error){errorMessage(error);}finally{loading=false;enter.disabled=false;}
}
enter.onclick=start;
for(const b of document.querySelectorAll('[data-open-directory]'))b.onclick=()=>openDrawer('exhibitors');
for(const b of document.querySelectorAll('[data-close-drawer]'))b.onclick=closeDrawers;
for(const b of document.querySelectorAll('[data-nav]'))b.onclick=()=>b.dataset.nav==='explore'?closeDrawers():openDrawer(b.dataset.nav);
$('.wordmark').onclick=e=>{e.preventDefault();closeDrawers();};
$('#booth-panel').querySelector('[data-close]').onclick=()=>$('#booth-panel').close();
$('#booth-panel').addEventListener('close',()=>world?.resume());
$('#previous').onclick=()=>{selected=(selected-1+booths.length)%booths.length;world?.visit(booths[selected].id);};
$('#next').onclick=()=>{selected=(selected+1)%booths.length;world?.visit(booths[selected].id);};
$('#plaza').onclick=()=>world?.plaza();
$('#quality').onchange=()=>{world?.dispose();world=null;$('#hud').hidden=true;$('#diagnostics').hidden=true;welcome.hidden=false;status.textContent='';};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#games').hidden)closeDrawers();});
window.addEventListener('resize',updateOrientation);window.addEventListener('pagehide',()=>world?.dispose());
$('.skip').onclick=e=>{e.preventDefault();openDrawer('exhibitors');};
updateOrientation();
