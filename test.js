const X=require('./dist/exam');
const E=require('./dist/engine'),R=require('./dist/round'),assert=require('node:assert/strict'),stories=require('./dist/cases/hotel/stories');
const shares=new Set(),scandals=new Set();
for(let i=0;i<350;i++){
 const humans=Array.from({length:1+i%7},(_,j)=>E.cast[(i+j)%7].id);
 const g=R.start('raven-'+i,humans[0],humans),s=g.s;
 assert(E.validate(s.case).ok);
 for(const p of E.cast.slice(0,6)){
  const secret=s.case.dossiers[p.id].secret;
  assert(stories[p.id][1+p.secrets.indexOf(secret)]);scandals.add(secret)
 }
 g.phase=9;
 for(let phase=9;phase<=13;phase++)for(const id of humans){
  assert.equal(g.player,id);assert.equal(g.phase,phase);
  if(R.limits[phase]){
   while(R.left(g)){
    let tip=R.hint(g);
    let e=s.case.evidence.find(e=>tip.includes(e.object.toLowerCase()+' in the '+e.room+'.'));
    let [r,o]=e?[e.room,e.object]:Object.entries(E.rooms).flatMap(([r,os])=>os.map(o=>[r,o])).find(([r,o])=>!s.actors[id].searched.includes(r+'|'+o));
    let n=R.left(g);assert(R.search(g,r,o));assert.equal(R.left(g),n-1);assert(R.search(g,r,o));assert.equal(R.left(g),n-1)
   }
   let [r,o]=Object.entries(E.rooms).flatMap(([r,os])=>os.map(o=>[r,o])).find(([r,o])=>!s.actors[id].searched.includes(r+'|'+o));
   assert(!R.search(g,r,o));
  }
  for(const q of X.pending(g,id))X.reply(g,id,q.id,'I was waiting for the train.');
  R.advance(g,phase===11?E.ids.find(x=>x!==id):undefined);
  if(phase===11&&g.phase===12){
   assert.equal(Object.values(g.suspicion).reduce((a,b)=>a+b),7);
   assert(!g.pollPicks);assert.equal(g.votes.length,0);assert.deepEqual(g.picks,{})
  }
 }
 for(const a of Object.values(s.actors))assert.deepEqual(a.used,{10:4,12:3});
 for(const l of g.log){shares.add(l.recipient==='all'?'public':'private');assert(s.actors[l.id].inventory.includes(l.evidence))}
 assert.equal(s.testimony.length,3*E.ids.filter(x=>!humans.includes(x)).length);
 while(g.phase===14)R.advance(g,g.votes[0]?.top[0]||E.ids[0]);
 assert.equal(g.phase,15);assert.equal(g.votes[0].ballots.length,7)
}
assert.equal(shares.size,2);assert.equal(scandals.size,18);
console.log('350 cases passed with 1–7 humans, 18 scandals, NPC shares, limits and votes.')
