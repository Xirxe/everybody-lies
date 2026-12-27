import http from 'node:http';
import {openRooms} from './storage.mjs';
import './build.cjs';
const {default:worker}=await import('./dist/server/index.js');
const persistent=process.argv.includes('--persist');
const DB=openRooms(persistent?(process.env.ROOM_DB||'rooms.sqlite'):undefined);
const port=Number(process.env.PORT||(process.argv.includes('--port')&&process.argv[process.argv.indexOf('--port')+1]))||4173;
const host=process.env.HOST||(persistent?'127.0.0.1':'0.0.0.0');
http.createServer(async(req,res)=>{
 try{
  const chunks=[];let size=0;
  for await(const part of req){
   size+=part.length;
   if(size>65536){res.writeHead(413);res.end();return}
   chunks.push(part)
  }
  const response=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:req.headers,body:size?Buffer.concat(chunks):undefined}),{DB});
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))
 }catch{res.writeHead(400);res.end('Bad request')}
}).listen(port,host,()=>console.log('Everybody Lies listening on http://'+host+':'+port));
