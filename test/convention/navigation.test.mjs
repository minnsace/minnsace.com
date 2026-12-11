import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {makeNavigation,destination,SPAWN,localPoint} from '../../convention/src/navigation.mjs';
const booths=JSON.parse(await readFile(new URL('../../convention/data/booths.json',import.meta.url)));
const npcs=JSON.parse(await readFile(new URL('../../convention/data/npcs.json',import.meta.url)));
const nav=makeNavigation(booths);
test('spawn, every exhibitor and return are connected without crossing obstacles',()=>{
  for(const b of booths){const target=destination(b);assert.ok(nav.canStand(target),b.id);
    for(const [from,to] of [[SPAWN,target],[target,SPAWN]]){
      const path=nav.routeTo(from,to);assert.ok(path.length,`${b.id}: no path`);
      let point=from;for(const stop of path){assert.ok(nav.clearLine(point,stop),b.id);point=stop;}
      assert.deepEqual(point,to);
    }
  }
});
test('movement cannot tunnel through a back wall or leave the hall',()=>{
  const booth=booths[0],before=localPoint(booth,0,-4),after=localPoint(booth,0,-2);
  assert.ok(nav.canStand(before));assert.ok(!nav.clearLine(before,after));
  const result=nav.move(before,after.x-before.x,after.z-before.z);
  assert.ok(Math.hypot(result.x-after.x,result.z-after.z)>.5);
  assert.ok(nav.canStand(nav.move(SPAWN,1000,1000)));
  assert.deepEqual(nav.routeTo(SPAWN,{x:NaN,z:0}),[]);
  assert.deepEqual(nav.routeTo(SPAWN,{x:40,z:0}),[]);
});
test('all NPC route legs remain walkable',()=>{
  for(const npc of npcs.filter(n=>n.speed>0))for(let i=0;i<npc.route.length;i++){
    const a=npc.route[i],b=npc.route[(i+1)%npc.route.length];assert.ok(nav.canStand(a),npc.id);assert.ok(nav.routeTo(a,b).length,npc.id);
  }
});
test('Mia cushion blocks walking but its interaction approach is reachable',()=>{
  assert.ok(!nav.canStand(npcs.find(n=>n.id==='mia').route[0]));
  assert.ok(nav.routeTo(SPAWN,{x:-6,z:27.5}).length);
});
