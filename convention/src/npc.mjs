// Representation: { root, setState('idle'|'walking'|'talking'), update(dt), dispose() }.
// The representation owns Mixamo animation; the controller only moves the root.
export class NpcController {
  constructor(def,representation,navigation) {
    this.def=def;this.view=representation;this.nav=navigation;this.position={...def.route[0]};
    this.routeIndex=0;this.path=[];this.state='idle';this.wait=1;this.resumeState='idle';
    this.view.root.rotation.y=def.yaw||0;
    this.sync();
  }
  sync(){this.view.root.position.set(this.position.x,0,this.position.z);this.view.setState(this.state);}
  talk(){this.resumeState=this.state;this.state='talking';this.sync();}
  resume(){if(this.state==='talking'){this.state=this.resumeState;this.sync();}}
  update(dt) {
    dt=Math.max(0,Math.min(dt,.05));
    if(this.state==='talking'||this.def.speed===0){this.view.update(dt);return;}
    if(!this.path.length){this.state='idle';this.wait-=dt;if(this.wait<=0){
      this.routeIndex=(this.routeIndex+1)%this.def.route.length;
      this.path=this.nav.routeTo(this.position,this.def.route[this.routeIndex]);this.wait=2;
    }}
    if(this.path.length){
      this.state='walking';const target=this.path[0],dx=target.x-this.position.x,dz=target.z-this.position.z,d=Math.hypot(dx,dz),step=this.def.speed*dt;
      if(d<=step){this.position={...target};this.path.shift();}else this.position=this.nav.move(this.position,dx/d*step,dz/d*step);
      this.view.root.rotation.y=Math.atan2(dx,dz);
    }
    this.sync();this.view.update(dt);
  }
  dispose(){this.view.dispose();}
}
