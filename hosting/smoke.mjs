// Local integration check. Uses only a local server and discards all test seats.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const origin='http://127.0.0.1:'+Number(process.argv[2]||8798);
for(const path of ['/','/creator.html','/cases/wedding/chapel.js','/hotel.png','/version.js','/online.js']){
 const r=await fetch(origin+path);
 assert.equal(r.status,200,path);
 await r.arrayBuffer()
}
for(const path of ['/lab','/lab.html','/app.js','/rooms.mjs','/server/index.js','/rooms.sqlite']){
 const r=await fetch(origin+path);
 assert.equal(r.status,404,path)
}
async function post(body,status=200){
 const r=await fetch(origin+'/api/room',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(body)});
 const data=await r.json();
 assert.equal(r.status,status,body.op+' '+(data.error||''));return data
}
for(const episode of ['hotel','theatre','wedding']){
 const password=randomUUID();
 const host=await post({op:'create',episode,nick:'Raven',password,role:'detective',device:randomUUID()});
 const {code,key}=host;
 const request={op:'join',nick:'Ink',code,role:'eleanor',device:randomUUID()};
 await post({...request,password:'incorrect'},400);
 const guest=await post({...request,password});
 const start=await post({op:'start',code,key});
 const other=await post({op:'sync',code,key:guest.key});
 for(const [view,id] of [[start,'detective'],[other,'eleanor']]){
  assert.deepEqual(Object.keys(view.game.s.case.dossiers),[id]);
  assert(!view.game.s.case.seed&&!view.game.s.case.culprit)
 }
 await post({op:'leave',key:guest.key,code});await post({op:'leave',code,key});
 console.log(episode+' private views and protected joins OK')
}
