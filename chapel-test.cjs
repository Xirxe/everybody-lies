const assert=require('node:assert/strict'),E=require('./dist/engine').create('wedding'),R=require('./dist/round').create(E),Chapel=require('./dist/cases/wedding/chapel');
const seen=new Set();
for(let i=0;i<650;i++){
 const c=E.generate('chapel-'+i,['Casual','Standard','Devious'][i%3]);
 seen.add([c.incident,c.midnight.title,c.culprit].join('/'));
 assert.deepEqual(E.validate(c).errors,[]);
 assert.equal(c.evidence.filter(x=>x.kind==='Secret').length,6);
 assert.equal(c.evidence.filter(x=>x.description===c.midnight.speech).length,1);
 assert.equal(c.evidence.filter(x=>x.link?.part==='observation'&&x.link.how==='pin').length,1);
 assert.deepEqual(E.solve(c.evidence.filter(x=>x.kind!=='Trail')).length>=2,true);
 assert(Chapel.words.has(c.finalAct));
 for(const d of Object.values(c.dossiers)){
  assert.equal(!!d.reconstruction,d.id===c.culprit);
  assert(!JSON.stringify(d).includes(c.midnight.speech))
 }
}
assert.equal(seen.size,72);
const g=R.start('test','detective');
g.phase=12;
const before=R.left(g);
Chapel.submit(g,'detective',[1,2,0]);
assert(Chapel.solved(g.s.actors.detective));
assert(!Chapel.solved({funeral:[0,2,0]}));
assert.equal(before,R.left(g));
assert.throws(()=>Chapel.submit(g,'detective',[1,2,0]));
console.log('72 chapel variants, two proof routes, archive and private scoring passed')
