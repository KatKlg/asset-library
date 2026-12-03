import fs from 'node:fs';
import {createHash} from 'node:crypto';
const root=new URL('../',import.meta.url),manifest=JSON.parse(fs.readFileSync(new URL('RECOVERY-MANIFEST.json',root),'utf8'));
let fail=0,glbs=0;
for(const f of manifest.files){try{const d=fs.readFileSync(new URL(f.path,root));if(d.length!==f.bytes||createHash('sha256').update(d).digest('hex')!==f.sha256)throw Error('differs from recovered baseline');if(f.path.endsWith('.glb')){if(d.toString('ascii',0,4)!=='glTF'||d.readUInt32LE(4)!==2||d.readUInt32LE(8)!==d.length)throw Error('invalid GLB header');const g=JSON.parse(d.toString('utf8',20,20+d.readUInt32LE(12)));for(const key of ['buffers','images'])for(const item of g[key]||[])if(item.uri&&!item.uri.startsWith('data:')&&!fs.existsSync(new URL(item.uri,new URL(f.path,root))))throw Error('missing external GLB dependency');glbs++;}}catch(e){console.error('FAIL',f.path,e.message);fail++;}}
console.log(JSON.stringify({checked:manifest.files.length,glbs,failed:fail}));process.exitCode=fail?1:0;
