import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {openRooms} from './storage.mjs';
import worker from './rooms.mjs';
const DB=openRooms();
const origin='https://table.test';
async function request(command,opts={},env={}){
 const response=await worker.fetch(new Request(origin+'/api/room',{method:'POST',headers:{origin,'Content-Type':'application/json',...opts},body:JSON.stringify(command)}),{DB,...env});
 return {status:response.status,...await response.json()}
}
const password='秘密 room 12',device=crypto.randomUUID();
const host=await request({op:'create',nick:'Host',role:'detective',episode:'wedding',password,device:crypto.randomUUID()});
assert.equal(host.status,200);
assert(host.protected);
const {code,key}=host;
const command=(op,arg)=>request({op,code,key,arg});
const join={op:'join',code,role:'julian',device,password,nick:'Guest'};
assert.equal((await request({...join,password:'incorrect'})).status,400);
const guest=await request(join);
assert.equal(guest.status,200);
assert(!JSON.stringify(guest).includes(key));
assert(!JSON.stringify(guest).includes(password));
assert(!DB.prepare('SELECT state FROM rooms WHERE code=?').bind(code).first().state.includes(password));
assert.equal((await request({op:'lock',code,key:guest.key,arg:true})).status,400);
assert((await command('lock',true)).locked);
assert.equal((await request({...join,role:'finch'})).status,400);
assert.equal((await request({op:'sync',code,key:guest.key})).status,200);
assert((await command('replace','julian')).locked);
assert.equal((await request({op:'sync',code,key:guest.key})).status,400);
await command('lock',false);
assert.equal((await request(join)).status,400);
assert.equal((await request({...join,device:crypto.randomUUID()})).status,200);
assert.equal((await request({op:'sync',code,key,rules:-1})).status,400);
assert.equal((await request(join,{origin:'https://elsewhere.test'})).status,403);
assert.equal((await request({...join,nick:'x'.repeat(66000)})).status,413);
for(const name of ['ADMISSIONS','REQUESTS'])assert.equal((await request(join,{},{[name]:{limit:()=>({success:false})}})).status,429);
DB.prepare('UPDATE rooms SET expires=0 WHERE code=?').bind(code).run();
await worker.scheduled({}, {DB});
assert(!DB.prepare('SELECT state FROM rooms WHERE code=?').bind(code).first());
DB.close();
for(const page of ['index','creator']){
 const html=readFileSync('public/'+page+'.html','utf8');
 for(const [,src] of html.matchAll(/(?:src|href)="([^"]+)"/g))assert(existsSync('public/'+src),src);
 assert(!html.includes('data-lab'));
}
for(const file of ['lab.html','app.js','server','rooms.mjs','rooms.sqlite'])assert(!existsSync('public/'+file));
console.log('Hosting safeguards, passwords, seat removal, expiry and asset checks passed');
