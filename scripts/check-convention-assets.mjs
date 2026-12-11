import {readFile,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=JSON.parse(await readFile(resolve(root,'docs/convention/ASSET-MANIFEST.json'),'utf8'));
const errors=[];
for(const a of manifest.assets){
  if(a.status!=='ready'||a.renderReviewed!==true){errors.push(`${a.id}: Blender render review pending`);continue;}
  try{
    if(!a.renderEvidence)throw Error('render evidence not recorded');await stat(resolve(root,a.renderEvidence));
    const bytes=await readFile(resolve(root,a.optimizedGlb));
    if(bytes.toString('ascii',0,4)!=='glTF'||bytes.readUInt32LE(4)!==2)throw Error('not a GLB v2');
    if(bytes.length!==a.afterBytes||!a.beforeBytes)throw Error('before/after byte record missing or stale');
    if(!a.triangles||a.triangles>a.triangleBudget)throw Error('triangle budget unverified or exceeded');
    if(!Number.isFinite(a.textureBytes))throw Error('texture allocation not recorded');
    if(a.animation){
      if(a.animation.provider!=='Mixamo'||!a.animation.source)throw Error('Mixamo provenance missing');
      const length=bytes.readUInt32LE(12),json=JSON.parse(bytes.toString('utf8',20,20+length));
      for(const clip of a.animation.requiredClips)if(!json.animations?.some(x=>x.name===clip))throw Error(`missing clip ${clip}`);
    }
  }catch(e){errors.push(`${a.id}: ${e.message}`);}
}
if(errors.length){console.error('RELEASE BLOCKED\n'+errors.join('\n'));process.exitCode=1;}else console.log(`PASS ${manifest.assets.length} reviewed Blender assets`);
