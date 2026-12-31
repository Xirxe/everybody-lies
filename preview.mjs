import http from 'node:http';
import {readFileSync,readdirSync} from 'node:fs';
import {openRooms} from './storage.mjs';
import build from './build.cjs';
import worker from './rooms.mjs';
const persistent=process.argv.includes('--persist');
const DB=openRooms(persistent?(process.env.ROOM_DB||'rooms.sqlite'):undefined);
const root=build(!persistent);
const assets=new Set(readdirSync(root,{recursive:true}).map(f=>'/'+f.replaceAll('\\','/')));
const types={js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',ogg:'audio/ogg'};
const headers=Object.fromEntries(readFileSync('hosting/headers','utf8').trim().split('\n').slice(1).map(s=>s.trim().split(': ')));
const port=Number(process.env.PORT||(process.argv.includes('--port')&&process.argv[process.argv.indexOf('--port')+1]))||4173;
const host=process.env.HOST||'127.0.0.1';
const limits=new Map();
function limiter(ip,budget){
 return {limit(){
  const key=ip+'-'+budget,now=Date.now();
  let row=limits.get(key);
  if(!row||row.until<=now){row={until:now+60000,count:0};limits.set(key,row)}
  return {success:++row.count<=budget}
 }}
}
setInterval(()=>{
 for(const [key,row] of limits)if(row.until<Date.now())limits.delete(key);
 DB.prepare('DELETE FROM rooms WHERE expires <= ?').bind(Date.now()).run()
},3600000).unref();
http.createServer(async(req,res)=>{
 try{
  const origin=process.env.PUBLIC_ORIGIN||'http://'+req.headers.host;
  const url=new URL(req.url,origin);
  if(url.origin!==origin){res.writeHead(400);res.end();return}
  if(url.pathname!=='/api/room'){
   const file=url.pathname==='/'?'/index.html':url.pathname==='/lab'?'/lab.html':url.pathname;
   const mime=types[file.split('.').pop()];
   if(!mime||!assets.has(file)||!['GET','HEAD'].includes(req.method)){res.writeHead(404);res.end();return}
   res.writeHead(200,{...headers,'Content-Type':mime});res.end(readFileSync(root+file));return
  }
  const ip=req.socket.remoteAddress;
  const request=new Request(url,{method:req.method,headers:req.headers,...(req.method==='POST'?{body:req,duplex:'half'}:{})});
  const response=await worker.fetch(request,{DB,REQUESTS:limiter(ip,600),ADMISSIONS:limiter(ip,30)});
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))
 }catch{res.writeHead(400);res.end('Bad request')}
}).listen(port,host,()=>console.log('Everybody Lies listening on http://'+host+':'+port));
