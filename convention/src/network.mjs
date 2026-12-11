// Future owned-relay adapter implements this API. This implementation opens no sockets.
export function createLocalPresence() {
  let connected=false;
  return {
    connect(){connected=true;},
    publishPose(_pose){},
    setDisplayName(_name){},
    sendChat(_text){return false;},
    onAvatars(_callback){return ()=>{};},
    onChat(_callback){return ()=>{};},
    disconnect(){connected=false;},
    get connected(){return connected;},
  };
}
