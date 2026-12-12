import http from 'node:http';
import {randomUUID} from 'node:crypto';
import {mkdir, stat, rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {bundle} from '@remotion/bundler';
import {selectComposition, renderMedia} from '@remotion/renderer';
import {validateInput} from './validation.mjs';

const entryPoint = fileURLToPath(new URL('./src/index.jsx',import.meta.url));
const outDir = resolve('out');
let busy = false;
let bundlePromise;
function json(res, status, value) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  res.end(JSON.stringify(value));
}
async function readInput(req) {
  const chunks=[]; let size=0;
  for await (const chunk of req) {
    size += chunk.length;
    if(size>8192) throw new Error('Request too large');
    chunks.push(chunk);
  }
  return validateInput(JSON.parse(Buffer.concat(chunks).toString('utf8')));
}
const server=http.createServer(async (req,res)=>{
  if(req.method==='GET' && req.url==='/health') return json(res,200,{status:'available',busy});
  if(req.method!=='POST' || req.url!=='/render') return json(res,404,{error:'Not found'});
  if(!String(req.headers['content-type']||'').startsWith('application/json')) return json(res,415,{error:'JSON required'});
  if(busy) return json(res,409,{error:'Render already in progress'});
  busy=true;
  let outputLocation;
  try {
    let inputProps;
    try { inputProps=await readInput(req); }
    catch(err) { return json(res,400,{error:err.message}); }
    await mkdir(outDir,{recursive:true});
    outputLocation=resolve(outDir,randomUUID()+'.mp4');
    bundlePromise ??= bundle({entryPoint}).catch(err=>{bundlePromise=undefined;throw err;});
    const serveUrl=await bundlePromise;
    const composition=await selectComposition({serveUrl,id:'TitleCard',inputProps});
    await renderMedia({composition,serveUrl,codec:'h264',outputLocation,inputProps});
    const info=await stat(outputLocation);
    if(!info.size) throw new Error('Empty render');
    return json(res,200,{status:'rendered',file:outputLocation,bytes:info.size});
  } catch(err) {
    if(outputLocation) await rm(outputLocation,{force:true}).catch(()=>{});
    console.error('Render failed:',err.message);
    if(!res.headersSent) json(res,500,{error:'Render failed; inspect local logs'});
  } finally {busy=false;}
});
server.requestTimeout=30000;
server.listen(8101,'127.0.0.1',()=>console.log('Local renderer: http://127.0.0.1:8101'));
