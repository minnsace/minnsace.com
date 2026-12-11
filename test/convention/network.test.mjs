import test from 'node:test';
import assert from 'node:assert/strict';
import {createPresence} from '../../convention/src/network.mjs';
function harness(){
  let time=0;const sockets=[],timers=new Map();let index=0;
  class Socket{constructor(){this.readyState=0;this.bufferedAmount=0;this.sent=[];sockets.push(this);}send(x){this.sent.push(JSON.parse(x));}close(){this.readyState=3;this.onclose?.();}open(){this.readyState=1;this.onopen();}receive(m){this.onmessage({data:JSON.stringify({v:1,...m})});}}
  const client=createPresence({enabled:true,url:'wss://relay.example.test/convention',WebSocketImpl:Socket,now:()=>time,schedule:(fn,ms)=>{timers.set(++index,{fn,ms});return index;},cancel:id=>timers.delete(id)});
  return{client,sockets,timers,advance:ms=>time+=ms,join(){client.connect();const s=sockets.at(-1);s.open();s.receive({type:'welcome',id:'self'});return s;}};
}
test('default off never constructs a socket or claims connectivity',()=>{
  const p=createPresence({url:'invalid',WebSocketImpl:class{constructor(){assert.fail('network used');}}});p.connect();p.setDisplayName('Test');p.publishPose({position:{x:0,z:0},yaw:0});assert.equal(p.sendChat('Hi'),false);assert.equal(p.connected,false);p.disconnect();
});
test('explicit opt-in requires secure configured endpoint',()=>{
  for(const url of ['', 'ws://relay.test','https://relay.test','wss://user:pass@relay.test'])assert.throws(()=>createPresence({enabled:true,url}));
});
test('handshake, pose throttling, bounds and socket backpressure',()=>{
  const h=harness(),s=h.join();assert.equal(s.sent[0].type,'hello');assert.equal(h.client.connected,true);
  const pose={position:{x:0,z:29},yaw:0};assert.equal(h.client.publishPose(pose),true);assert.equal(h.client.publishPose(pose),false);h.advance(100);assert.equal(h.client.publishPose(pose),true);
  h.advance(100);assert.equal(h.client.publishPose({position:{x:31,z:0},yaw:0}),false);s.bufferedAmount=20000;assert.equal(h.client.publishPose(pose),false);h.client.disconnect();assert.equal(h.client.connected,false);
});
test('malformed frames, stale sequence, proximity, block/mute and expiry',()=>{
  const h=harness(),s=h.join(),avatars=[],chat=[];h.client.onAvatars(x=>avatars.push(x));h.client.onChat(x=>chat.push(x));h.client.publishPose({position:{x:0,z:0},yaw:0});
  s.onmessage({data:'not json'});s.onmessage({data:' '.repeat(17000)});s.receive({type:'avatars',peers:[null,{id:'bad',pose:{x:Infinity,z:0,yaw:0},seq:1}]});
  const peer={id:'a',name:'Visitor',seq:2,pose:{x:2,z:0,yaw:0}};
  s.receive({type:'avatars',peers:[peer]});s.receive({type:'avatars',peers:[{...peer,seq:1,pose:{x:25,z:0,yaw:0}}]});assert.equal(avatars.at(-1)[0].pose.x,2);
  s.receive({type:'chat',from:'a',text:'hello'});assert.equal(chat.length,1);
  h.client.mute('a');s.receive({type:'chat',from:'a',text:'muted'});assert.equal(chat.length,1);h.client.mute('a',false);
  h.client.block('a');assert.equal(avatars.at(-1).length,0);s.receive({type:'chat',from:'a',text:'blocked'});assert.equal(chat.length,1);h.client.block('a',false);
  s.receive({type:'avatars',peers:[{...peer,seq:3,pose:{x:25,z:0,yaw:0}}]});s.receive({type:'chat',from:'a',text:'too far'});assert.equal(chat.length,1);
  h.advance(16000);h.client.tick();assert.equal(avatars.at(-1).length,0);
});
test('reconnect is bounded and intentional disconnect cancels retries',()=>{
  const h=harness(),s=h.join();s.close();assert.equal(h.timers.size,1);assert.equal([...h.timers.values()][0].ms,1000);h.client.disconnect();assert.equal(h.timers.size,0);s.receive({type:'welcome',id:'late'});assert.equal(h.client.connected,false);
  h.client.connect();for(let i=0;i<6;i++){h.sockets.at(-1).close();const t=[...h.timers.entries()][0];if(t){h.timers.delete(t[0]);t[1].fn();}}
  assert.equal(h.timers.size,0);assert.equal(h.sockets.length,7);
});
