import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolveNode} from '../../convention/src/dialogue.mjs';
import {NpcController} from '../../convention/src/npc.mjs';
import {makeNavigation} from '../../convention/src/navigation.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../../convention/data/'+p,import.meta.url)));
const booths=await read('booths.json'),npcs=await read('npcs.json');
const areas=await read('areas.json');
test('every directory and dialogue destination resolves to a walkable approach',async()=>{
  const nav=makeNavigation(booths);
  for(const a of areas)assert.ok(nav.canStand(a),a.id);
  for(const v of await read('viewpoints.json'))assert.ok(nav.canStand(v),v.id);
  for(const npc of npcs.filter(n=>n.dialogue))for(const n of Object.values((await read('dialogue/'+npc.dialogue+'.json')).nodes))for(const c of n.choices)if(c.visit)assert.ok([...booths,...areas].some(d=>d.id===c.visit),c.visit);
  const paladin=await read('dialogue/paladin.json');for(const id of ['after-vespers','the-lethecary','narrowgate','deadlight-tavern','absolution'])assert.ok(Object.values(paladin.nodes).some(n=>n.pitchRef===id));
  assert.equal(npcs.find(n=>n.id==='sacristan').speed,0);
});
test('eleven unique exhibitors with supported links and attributed copy',()=>{
  assert.equal(booths.length,11);assert.equal(new Set(booths.map(b=>b.id)).size,11);
  for(const b of booths){assert.ok(b.evidence&&b.pitch);assert.match(b.color,/^#[0-9a-f]{6}$/i);if(b.href)assert.match(b.href,/^(https:\/\/|\/(?!\/))/);}
  assert.equal(booths.find(b=>b.id==='sudoku').href,'/sudoku/');
  assert.match(booths.find(b=>b.id==='deadlight-tavern').href,/2071710/);
  for(const id of ['plain-hunt','still-blocks'])assert.equal(booths.find(b=>b.id===id).pitch,'In development.');
});
test('dialogue nodes are reachable, have exits and resolve pitches from booth data',async()=>{
  for(const npc of npcs.filter(n=>n.dialogue)){
    const tree=await read('dialogue/'+npc.dialogue+'.json'),ids=Object.keys(tree.nodes);assert.ok(ids.length>=6&&ids.length<=10);
    const visit=new Set(),queue=[tree.start];while(queue.length){const id=queue.pop();if(visit.has(id))continue;visit.add(id);const node=resolveNode(tree,id,booths);assert.ok(node.text);for(const c of node.choices)if(c.next!==null){assert.ok(tree.nodes[c.next]);queue.push(c.next);}}
    assert.equal(visit.size,ids.length);
    for(const start of ids){const seen=new Set(),q=[start];let exit=false;while(q.length){const id=q.pop();if(seen.has(id))continue;seen.add(id);for(const c of tree.nodes[id].choices){if(c.next===null)exit=true;else q.push(c.next);}}assert.ok(exit,`${npc.id}/${start} traps conversation`);}
    for(const id of ids)if(tree.nodes[id].pitchRef){const ref=tree.nodes[id].pitchRef,changed=booths.map(b=>b.id===ref?{...b,pitch:'Updated verified pitch.'}:b);assert.ok(resolveNode(tree,id,changed).text.startsWith('Updated verified pitch.'));}
  }
});
test('Mia is silent, stationary and has the exact required line',()=>{
  const mia=npcs.find(n=>n.id==='mia');assert.equal(mia.dialogue,null);assert.equal(mia.speed,0);
  assert.equal(mia.line,'Mia is asleep. The convention is hers; she allows it.');
});
test('conversation pauses movement and resumes the existing route',()=>{
  const view={root:{position:{set(){}},rotation:{y:0}},setState(){},update(){},dispose(){}};
  const npc=new NpcController(npcs.find(n=>n.id==='paladin'),view,makeNavigation(booths));
  for(let i=0;i<50;i++)npc.update(.05);
  assert.equal(npc.state,'walking');npc.talk();const position={...npc.position};
  for(let i=0;i<100;i++)npc.update(.05);assert.deepEqual(npc.position,position);
  npc.resume();for(let i=0;i<10;i++)npc.update(.05);assert.notDeepEqual(npc.position,position);
});
