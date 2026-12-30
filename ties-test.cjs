const assert=require('node:assert/strict'),Engine=require('./dist/engine'),Round=require('./dist/round'),T=require('./dist/ties'),X=require('./dist/exam');
for(const ep of ['hotel','theatre','wedding']){
 const E=Engine.create(ep),R=Round.create(E);
 for(let i=0;i<36;i++){
  const g=R.start('threads'+i,'detective',['detective'],['Casual','Standard','Devious'][i%3]);
  const s=g.s,c=s.case;
  assert.equal(new Set(c.plots.flatMap(p=>p.people)).size,c.plots.length*3);
  for(const id of E.ids){
   const d=c.dossiers[id];assert.equal(d.contacts.filter(t=>!t.type).length,2);
   assert((d.affairs||[]).length<=1);
   assert(d.contacts.every(t=>t.id!==id));
   for(const t of d.contacts.filter(t=>t.secret))assert.equal(t.secret,c.dossiers[t.id].secret);
   g.player=id;
   const m=T.graph(E,g,'mine');
   assert(m.filter(x=>x.pov).every(x=>x.pov===id));
   assert(!T.graph(E,g,'public').some(l=>l.detail||l.secret||l.proof));
   assert(!T.graph(E,g,'truth').some(l=>l.detail||l.secret||l.proof))
  }
  g.player='detective';g.phase=10;
  const e=c.evidence.find(e=>e.kind==='Secret');
  const note={op:'save',a:e.related[0],b:e.related[1],text:'秘密 <3',refs:[e.id],type:'Alliance'};
  const doOp=(op,id=1)=>T.update(E,g,g.player,{op,id});
  assert.throws(()=>T.update(E,g,g.player,note));
  s.actors.detective.inventory.push(e.id);
  T.update(E,g,g.player,note);assert.throws(()=>doOp('publish'));
  assert(T.graph(E,g,'mine').some(l=>l.n?.text===note.text));
  assert(!T.graph(E,g,'public').some(l=>l.n||l.proof));
  E.act(s,g.player,{type:'share',recipient:'all',evidence:e.id});doOp('publish');
  doOp('cross');assert(!s.posts[0].crossed);doOp('withdraw');assert.equal(s.posts.length,0);
  g.phase=15;assert(T.graph(E,g,'truth').some(l=>l.label==='Murder'&&l.a===c.culprit));
  assert.equal(T.graph(E,g,'truth').filter(l=>l.proof?.kind==='Secret').length,6)
 }
 const g=R.start('retaliation','eleanor'),s=g.s;
 const target=s.case.dossiers.eleanor.contacts[0].id;
 const e=s.case.evidence.find(e=>e.kind==='Secret'&&e.related[0]==='eleanor');
 g.phase=11;R.discuss(g);X.open(E,g);s.actors[target].inventory.push(e.id);
 const o=X.options(E,g,'eleanor',target).find(o=>o.topic==='timeline');
 const q=X.ask(E,g,'eleanor',target,o.key,'Who was there?');
 assert.equal(q.exhibit,e.id);assert(s.publicEvidence.includes(e.id));
 assert.equal(T.bias(E.view(s,target),'eleanor'),2);
 console.log(ep,'bounded plots, private relationships, theories, retaliation and reveal passed')
}
