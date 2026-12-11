// Learned from apartment room-navigation.ts at 2f6b4f1; adapted to an open hall.
export const EYE_HEIGHT = 1.7;
export const RADIUS = .28;
export const SPAWN = { x: 0, z: 29 };
export const BOUNDS = { minX: -30, maxX: 30, minZ: -36, maxZ: 36 };
export function localPoint(booth, x, z) {
  const c = Math.cos(booth.yaw), s = Math.sin(booth.yaw);
  return { x: booth.x + x*c + z*s, z: booth.z - x*s + z*c };
}
export function destination(booth) { return localPoint(booth, 0, booth.id === 'forge' ? 7 : 4.5); }
function box(booth, x, z, w, d) {
  const corners = [[-1,-1],[-1,1],[1,-1],[1,1]].map(([a,b]) => localPoint(booth,x+a*w/2,z+b*d/2));
  return { minX: Math.min(...corners.map(p=>p.x)), maxX: Math.max(...corners.map(p=>p.x)), minZ: Math.min(...corners.map(p=>p.z)), maxZ: Math.max(...corners.map(p=>p.z)) };
}
export function makeNavigation(booths) {
  const obstacles = booths.flatMap(b => b.id === 'forge'
    ? [box(b,0,-5,16,.3),box(b,-5,1,2,1),box(b,5,1,2,1)]
    : [box(b,0,-3,8,.25),box(b,-2,1.2,2.4,1),box(b,2,-.8,1.3,1.3),box(b,-3.85,2.85,.3,.3),box(b,3.85,2.85,.3,.3)]);
  obstacles.push({minX:-5.8,maxX:-2.2,minZ:24.8,maxZ:25.2},{minX:-6.5,maxX:-5.5,minZ:25.5,maxZ:26.5});
  function canStand(p) {
    if (![p.x,p.z].every(Number.isFinite)) return false;
    if(p.x<BOUNDS.minX+RADIUS||p.x>BOUNDS.maxX-RADIUS||p.z<BOUNDS.minZ+RADIUS||p.z>BOUNDS.maxZ-RADIUS)return false;
    return !obstacles.some(b=>p.x>b.minX-RADIUS&&p.x<b.maxX+RADIUS&&p.z>b.minZ-RADIUS&&p.z<b.maxZ+RADIUS);
  }
  function clearLine(a,b) {
    const steps=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.12));
    for(let i=0;i<=steps;i++)if(!canStand({x:a.x+(b.x-a.x)*i/steps,z:a.z+(b.z-a.z)*i/steps}))return false;
    return true;
  }
  let staticGraph;
  function graph() {
    if(staticGraph)return staticGraph;
    const margin=RADIUS+.08;
    const points=obstacles.flatMap(b=>[
      {x:b.minX-margin,z:b.minZ-margin},{x:b.maxX+margin,z:b.minZ-margin},
      {x:b.minX-margin,z:b.maxZ+margin},{x:b.maxX+margin,z:b.maxZ+margin}
    ]).filter(canStand);
    const edges=points.map(()=>[]);
    for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++)if(clearLine(points[i],points[j])) {
      const d=Math.hypot(points[i].x-points[j].x,points[i].z-points[j].z);
      edges[i].push([j,d]);edges[j].push([i,d]);
    }
    return staticGraph={points,edges};
  }
  function routeTo(a,b) {
    if(!canStand(a)||!canStand(b))return [];
    if(clearLine(a,b))return [{...b}];
    const g=graph(),points=[...g.points,{...a},{...b}],edges=g.edges.map(e=>e.slice()),start=points.length-2,end=start+1;
    edges.push([],[]);
    for(const k of [start,end])for(let i=0;i<start;i++)if(clearLine(points[k],points[i])) {
      const d=Math.hypot(points[k].x-points[i].x,points[k].z-points[i].z);
      edges[k].push([i,d]);edges[i].push([k,d]);
    }
    const cost=points.map(()=>Infinity),previous=points.map(()=>-1),visited=new Set();cost[start]=0;
    while(visited.size<points.length) {
      let best=-1;
      for(let i=0;i<points.length;i++)if(!visited.has(i)&&(best<0||cost[i]<cost[best]))best=i;
      if(best<0||!Number.isFinite(cost[best]))return [];
      if(best===end){const path=[];for(let i=end;i!==start;i=previous[i])path.unshift(points[i]);return path;}
      visited.add(best);
      for(const [n,d] of edges[best])if(cost[best]+d<cost[n]){cost[n]=cost[best]+d;previous[n]=best;}
    }
    return [];
  }
  function move(p,dx,dz) {
    const next={...p},steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));
    for(let i=0;i<steps;i++){
      const x={x:next.x+dx/steps,z:next.z};if(canStand(x))next.x=x.x;
      const z={x:next.x,z:next.z+dz/steps};if(canStand(z))next.z=z.z;
    }
    return next;
  }
  return {canStand,clearLine,routeTo,move,obstacles};
}
