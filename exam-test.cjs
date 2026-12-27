const assert=require('node:assert/strict'),X=require('./dist/exam');
for(const episode of ['hotel','theatre','wedding']){
 const E=require('./dist/engine').create(episode),R=require('./dist/round').create(E);
 const topics=new Set(),id='detective';
 for(let i=0;i<24;i++){
  const g=R.start('exam-'+i,id,[id],['Casual','Standard','Devious'][i%3]);
  g.phase=11;R.discuss(g);X.open(E,g);X.open(E,g);
  assert.equal(g.s.register.length,6);
  for(const target of E.ids){
   const opts=X.options(E,g,id,target);
   const o=opts.find(o=>o.topic==='timeline');
   assert(o&&o.statement);
   const copy=structuredClone(g);
   const q=X.ask(E,copy,id,target,o.key,'Where were you?');
   assert(q.answer&&!q.answer.includes('undefined'));
   const actual=g.s.case.dossiers[target].timeline.find(t=>t.slot===1);
   assert.equal(q.result,actual.room===o.claim?'Corroborated location':'Conflicting location claim')
  }
  g.s.actors[id].inventory=g.s.case.evidence.map(e=>e.id);
  for(const target of E.ids)for(const o of X.options(E,g,id,target)){
   if(topics.has(o.topic))continue;
   const copy=structuredClone(g);
   const q=X.ask(E,copy,id,target,o.key,'Please explain.');
   assert(q.answer&&!q.answer.includes('undefined'));
   if(q.evidence)assert(copy.s.publicEvidence.includes(q.evidence));
   topics.add(o.topic)
  }
  const target=g.s.case.culprit;
  for(const x of [target,E.ids.find(t=>t!==target)])X.ask(E,g,id,x,X.options(E,g,id,x).find(o=>o.topic==='timeline').key,'Tell us more.');
  assert.equal(X.left(g,id),0);
  g.phase=13;X.open(E,g);assert.equal(X.left(g,id),2);
  assert(X.options(E,g,id,target).some(o=>o.ref==='R2-'+target))
 }
 assert.deepEqual(topics,new Set(Object.keys(X.topics)));console.log(episode,'all six topics and every suspect passed')
}
