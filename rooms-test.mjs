import worker from './dist/server/index.js';
import {openRooms} from './storage.mjs';
import {mkdtempSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import assert from 'node:assert/strict';
const temp=mkdtempSync(join(tmpdir(),'raven-'));
const file=join(temp,'rooms.sqlite');
let DB=openRooms(file);
async function post(seat,op,params={}){
 const req=new Request('https://game/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...seat,op,...params})});
 const result=await worker.fetch(req,{DB});
 const data=await result.json();assert(!data.error,data.error);if(data.key)Object.assign(seat,{code:data.code,key:data.key});seat.epoch=data.epoch;return data;
}
for(let number=2;number<=7;number++){
 const seats=Array.from({length:number},()=>({})),[a,b]=seats;
 const episode=number%2?'theatre':'hotel',level=['Casual','Standard','Devious'][number%3];
 await post(a,'create',{episode,level,nick:'host',role:'detective'});
 for(const [i,seat] of seats.slice(1).entries())await post(seat,'join',{nick:'player '+i,code:a.code});
 DB.close();DB=openRooms(file);
 const start=await post(a,'start');assert.equal(start.game.humans.length,number);
 const sync=async()=>Promise.all(seats.map(x=>post(x,'sync')));
 const ready=async arg=>{await sync();await Promise.all(seats.map(x=>post(x,'ready',{arg})));return sync()};
 for(const v of await sync()){
 assert.equal(v.episode,episode);assert.equal(v.level,level);
 assert.deepEqual(Object.keys(v.game.s.case.dossiers),[v.id]);assert(!v.game.s.case.culprit);assert(!v.game.s.case.seed)
 }
 await ready();
 const board=arg=>post(a,'board',{arg});
 const note={op:'save',a:'julian',b:'victor',type:'Business',text:'PRIVATE: 生日 <b>',refs:[]};
 await board(note);await board({op:'flag',a:'julian'});
 assert(!JSON.stringify(await post(b,'sync')).includes('PRIVATE:'));
 await assert.rejects(post(b,'board',{arg:{op:'publish',id:1}}));
 await assert.rejects(board({...note,refs:['undiscovered']}));
 await board({op:'publish',id:1});
 assert.equal((await post(b,'sync')).game.s.posts[0].text,note.text);
 await board({...note,id:1,text:'revised'});
 assert.equal((await post(b,'sync')).game.s.posts[0].text,note.text);
 await board({op:'withdraw',id:1});
 assert.equal((await post(b,'sync')).game.s.posts.length,0);
 const hint=(await post(a,'hint')).game.hint;
 const rooms=(await import('./dist/engine.js')).default.create(episode).rooms;
 const [r,o]=Object.entries(rooms).flatMap(([r,os])=>os.map(o=>[r,o])).find(([r,o])=>hint.includes(o.toLowerCase()+' in the '+r+'.')||hint.includes('the '+r+'. The hiding place begins with “'+o.slice(0,2)));
 await post(a,'room',{arg:r});
 const search=await post(a,'object',{arg:o});
 const e=search.game.last[0];assert(e);
 const id=(await post(b,'sync')).id;
 await post(a,'share',{arg:e.id,to:id});
 assert((await post(b,'sync')).game.s.case.evidence.some(k=>k.id===e.id));
 assert.equal((await ready())[0].phase,11);
 await post(b,'claim',{arg:'Lobby',text:'Checking in.'});
 await post(a,'chat',{arg:'Hello'});
 assert.equal((await post(b,'sync')).messages[0].text,'Hello');
 const answerAll=async()=>{for(const x of seats){
  const v=await post(x,'sync');
  for(const q of v.game.s.challenges.filter(q=>q.target===v.id&&!q.answer))await post(x,'answer',{arg:q.id,text:'我有自己的说法。'})
 }};
 await answerAll();
 const roster=await sync();
 await assert.rejects(post(a,'ready'));
 await assert.rejects(post(b,'ready',{arg:id}));
 const waiting=await post(a,'ready',{arg:'julian'});
 assert.equal(waiting.phase,11);assert(!waiting.game.suspicion);
 await assert.rejects(post(a,'ready',{arg:'hugo'}));
 const other=await post(b,'sync');assert(!other.game.pollPicks&&!other.game.suspicion);
 DB.close();DB=openRooms(file);
 assert((await post(a,'sync')).people.find(p=>p.role==='detective').ready);
 for(let i=1;i<number;i++)await post(seats[i],'ready',{arg:roster[i].id==='julian'?'hugo':'julian'});
 const revealed=await sync();
 for(const v of revealed){
  assert.equal(v.phase,12);assert(!v.game.pollPicks);assert.deepEqual(v.game.votes,[]);
  assert.deepEqual(v.game.suspicion,revealed[0].game.suspicion);
  assert.equal(Object.values(v.game.suspicion).reduce((a,b)=>a+b),7)
 }
 if(number===7)assert.equal(revealed[0].game.suspicion.julian,6);
 await ready();await answerAll();await ready();
 let result=await ready('arthur');if(result[0].phase===14)result=await ready(result[0].game.votes[0].top[0]);assert.equal(result[0].phase,15);assert.equal(result[0].game.votes[0].ballots.length,7);
 assert.deepEqual(result[0].game.suspicion,revealed[0].game.suspicion);
 if(number===7)assert.deepEqual(result[0].game.votes[0].top,['arthur']);
}
console.log('2–7 seat tests passed')

const {default:pack}=await import('./pack-test.cjs');
const host={},guest={};
const lobby=await post(host,'create',{nick:'Host',role:'detective',pack});
assert.equal(lobby.episode,'custom');assert(!JSON.stringify(lobby).includes('秘密'));
await post(guest,'join',{nick:'Guest',code:host.code});
const started=await post(host,'start');
assert(!started.pack.cast.some(x=>x.secret));
const view=await post(guest,'sync');
assert.equal(view.pack.cast[0].secret,'秘密0');
assert(!view.pack.cast[1].history);assert(!view.pack.cast[1].historyZh);assert.equal(view.pack.cast[0].historyZh,'身世0');assert.equal(view.pack.lineZh,pack.lineZh);
await post(host,'ready');await post(guest,'ready');
await post(host,'sync');await post(host,'room',{arg:'车厢2'});
const searched=await post(host,'object',{arg:'铺位'});
assert.equal(searched.game.s.actors.detective.room,'车厢2');
console.log('Custom room and private projections passed');
const a={},b={};
const startWedding=await post(a,'create',{episode:'wedding',level:'Casual',role:'detective',nick:'Inspector'});
assert.equal(startWedding.episode,'wedding');
await post(b,'join',{nick:'Guest',code:a.code,role:'julian'});
await post(a,'start');
for(let i=0;i<2;i++){await post(b,'sync');await post(a,'ready');await post(b,'ready');await post(a,'sync')}
await assert.rejects(post(a,'funeral',{arg:[1,2,0]}));
const hearing=(await post(a,'sync')).game.s;
const photo=hearing.case.evidence.find(e=>e.location&&e.location.subject!=='julian'&&hearing.publicEvidence.includes(e.id));
const claim=hearing.testimony.find(t=>t.actor===photo.location.subject&&t.slot===3);
await assert.rejects(post(a,'press',{arg:claim.actor}));
const request={arg:claim.actor,keyRef:['alibi',claim.actor,photo.id,claim.id].join('/'),text:'Why are you in this photograph?'};
const check=await post(a,'challenge',request);
const q=check.game.s.challenges.at(-1);
assert(q.answer&&q.npcAnswer);
assert.equal(q.result,claim.room===photo.location.room?'Corroborated location':'Conflicting location claim');
await assert.rejects(post(a,'challenge',request));
const live={arg:'julian',keyRef:'timeline/julian/R1-julian/',text:'Where were you?'};
await assert.rejects(post(a,'challenge',{...live,text:' '}));
await post(a,'challenge',live);
const incoming=(await post(b,'sync')).game.s.challenges.at(-1);
assert.equal(incoming.question,live.text);assert(!incoming.answer);
await assert.rejects(post(a,'answer',{arg:incoming.id,text:'oops'}));
await assert.rejects(post(b,'ready',{arg:'arthur'}));
await assert.rejects(post(b,'answer',{arg:incoming.id,text:'  '}));
const answer='我在等人。<3';
await post(b,'answer',{arg:incoming.id,text:answer});
assert.equal((await post(a,'sync')).game.s.challenges.at(-1).answer,answer);
const t=hearing.testimony.find(t=>t.slot===1);
await assert.rejects(post(a,'challenge',{arg:t.actor,keyRef:'timeline/'+t.actor+'/R1-'+t.actor+'/'+t.id,text:'Who else?'}));
await post(a,'ready',{arg:'julian'});
for(const q of (await post(b,'sync')).game.s.challenges.filter(q=>q.target==='julian'&&!q.answer))await post(b,'answer',{arg:q.id,text:'I was there.'});
await post(b,'ready',{arg:'eleanor'});
await post(a,'sync');
await assert.rejects(post(a,'funeral',{arg:[1,2,10]}));
const sealed=await post(a,'funeral',{arg:[1,2,0]});
assert.deepEqual(sealed.game.s.actors.detective.funeral,[1,2,0]);
assert.equal(sealed.game.s.case.chapel,true);
assert(!sealed.game.s.case.finalAct);
assert(!(await post(b,'sync')).game.s.actors.detective.funeral);
await assert.rejects(post(a,'funeral',{arg:[1,2,0]}));
const replacement=await post(a,'replace',{arg:'julian'});
assert.equal(replacement.phase,12);assert.equal(Object.values(replacement.game.suspicion).reduce((a,b)=>a+b),7);
console.log('Anonymous polls, independent verdicts, seat replacement and wedding challenge passed');
DB.close();rmSync(temp,{recursive:true});
