// Owned-relay protocol v1. Disabled unless BOTH the build flag and relay URL are supplied.
// No relay, account, voice, direct messages, or live avatar UI is supplied here.
const VERSION=1,MAX_PEERS=64,MAX_FRAME=16384,STALE_MS=15000;
const validId=x=>typeof x==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(x);
const clean=(x,max)=>typeof x==='string'?x.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,max):'';
const filter=x=>x.replace(/\b(fuck|shit|bitch)\w*\b/gi,'•••');
const validPose=p=>p&&[p.x,p.z,p.yaw].every(Number.isFinite)&&Math.abs(p.x)<=30&&Math.abs(p.z)<=36&&Math.abs(p.yaw)<=Math.PI*2;
export function createLocalPresence(){
  return {connect(){},disconnect(){},publishPose(){return false;},setDisplayName(){},sendChat(){return false;},block(){},mute(){},tick(){},onAvatars(){return()=>{};},onChat(){return()=>{};},onStatus(){return()=>{};},get connected(){return false;},get enabled(){return false;}};
}
export function createPresence({enabled=false,url='',WebSocketImpl=globalThis.WebSocket,now=()=>Date.now(),schedule=setTimeout,cancel=clearTimeout}={}){
  if(!enabled)return createLocalPresence();
  const endpoint=new URL(url);
  if(endpoint.protocol!=='wss:'||endpoint.username||endpoint.password||endpoint.hash)throw Error('Presence requires an explicitly configured owned wss:// relay URL.');
  if(!WebSocketImpl)throw Error('WebSocket is unavailable.');
  let socket=null,running=false,timer=null,attempt=0,selfId=null,lastPose=-Infinity,lastChat=-Infinity,sequence=0,name='Visitor',localPose=null;
  const peers=new Map(),blocked=new Set(),muted=new Set(),listeners={avatars:new Set(),chat:new Set(),status:new Set()};
  const emit=(event,value)=>{for(const fn of listeners[event])fn(value);};
  const subscribe=(event,fn)=>{listeners[event].add(fn);return()=>listeners[event].delete(fn);};
  const connected=()=>socket?.readyState===1&&selfId!==null;
  const send=data=>{if(socket?.readyState!==1||socket.bufferedAmount>MAX_FRAME)return false;socket.send(JSON.stringify({v:VERSION,...data}));return true;};
  function avatars(){emit('avatars',[...peers.values()].filter(p=>!blocked.has(p.id)).map(p=>({...p,pose:{...p.pose}})));}
  function tick(){let changed=false;for(const [id,p] of peers)if(now()-p.receivedAt>STALE_MS){peers.delete(id);changed=true;}if(changed)avatars();}
  function open(){
    if(!running)return;
    const current=socket=new WebSocketImpl(endpoint.href);selfId=null;emit('status','connecting');
    current.onopen=()=>{if(socket!==current||!running)return;send({type:'hello',name});};
    current.onmessage=event=>{
      if(socket!==current||!running||typeof event.data!=='string'||event.data.length>MAX_FRAME)return;
      let m;try{m=JSON.parse(event.data);}catch{return;}
      if(!m||m.v!==VERSION)return;
      if(m.type==='welcome'&&validId(m.id)){selfId=m.id;attempt=0;emit('status','connected');return;}
      if(!connected())return;
      if(m.type==='avatars'&&Array.isArray(m.peers)&&m.peers.length<=MAX_PEERS){
        const keep=new Set();
        for(const p of m.peers){
          if(!p||!validId(p.id)||p.id===selfId||blocked.has(p.id)||!validPose(p.pose)||!Number.isSafeInteger(p.seq)||p.seq<0)continue;
          keep.add(p.id);const old=peers.get(p.id);if(old&&p.seq<=old.seq)continue;
          peers.set(p.id,{id:p.id,name:filter(clean(p.name,32))||'Visitor',pose:{x:p.pose.x,z:p.pose.z,yaw:p.pose.yaw},seq:p.seq,receivedAt:now()});
        }
        for(const id of peers.keys())if(!keep.has(id))peers.delete(id);tick();avatars();
      }
      if(m.type==='chat'&&validId(m.from)&&!blocked.has(m.from)&&!muted.has(m.from)&&localPose){
        const peer=peers.get(m.from),text=filter(clean(m.text,280));
        if(peer&&now()-peer.receivedAt<=STALE_MS&&Math.hypot(peer.pose.x-localPose.x,peer.pose.z-localPose.z)<=8&&text)emit('chat',{from:m.from,name:peer.name,text});
      }
    };
    current.onerror=()=>{if(socket===current)emit('status','unavailable');};
    current.onclose=()=>{
      if(socket!==current)return;socket=null;selfId=null;peers.clear();avatars();emit('status','disconnected');
      if(running&&attempt<5){const delay=Math.min(30000,1000*2**attempt++);timer=schedule(()=>{timer=null;open();},delay);}
    };
  }
  return {
    get enabled(){return true;},get connected(){return connected();},
    connect(){if(!running){running=true;attempt=0;open();}},
    disconnect(){running=false;if(timer!==null)cancel(timer);timer=null;const old=socket;socket=null;selfId=null;old?.close(1000,'Leaving');peers.clear();avatars();emit('status','disconnected');},
    setDisplayName(value){name=filter(clean(value,32))||'Visitor';if(connected())send({type:'name',name});},
    publishPose({position,yaw}={}){
      const pose={x:position?.x,z:position?.z,yaw:Number.isFinite(yaw)?Math.atan2(Math.sin(yaw),Math.cos(yaw)):NaN};
      if(!validPose(pose))return false;localPose=pose;tick();
      if(!connected()||now()-lastPose<100)return false;
      if(send({type:'pose',seq:++sequence,pose})){lastPose=now();return true;}return false;
    },
    sendChat(value){const text=filter(clean(value,280));if(!connected()||!text||now()-lastChat<1000)return false;if(send({type:'chat',text})){lastChat=now();return true;}return false;},
    block(id,value=true){if(!validId(id))return;if(value)blocked.add(id);else blocked.delete(id);avatars();},
    mute(id,value=true){if(!validId(id))return;if(value)muted.add(id);else muted.delete(id);},
    tick,onAvatars:fn=>subscribe('avatars',fn),onChat:fn=>subscribe('chat',fn),onStatus:fn=>subscribe('status',fn),
  };
}
