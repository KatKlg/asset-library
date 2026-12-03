import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.webp':'image/webp','.glb':'model/gltf-binary','.md':'text/plain; charset=utf-8','.ico':'image/x-icon'};
http.createServer(async(req,res)=>{
 try{
  const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=path.resolve(root,'.'+(rel==='/'?'/index.html':rel));
  if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
  const s=await stat(file);if(!s.isFile())throw Error('not file');
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':s.size,'Cache-Control':'no-store'});if(req.method==='HEAD')return res.end();res.end(await readFile(file));
  console.log('200',rel);
 }catch(e){res.writeHead(404);res.end('Not found');console.log('404',req.url);}
}).listen(Number(process.env.PORT||8130),'127.0.0.1',()=>console.log('Cabin recovery http://localhost:'+(process.env.PORT||8130)));
