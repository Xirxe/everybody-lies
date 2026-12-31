const assert=require('node:assert/strict'),Engine=require('./dist/engine'),Round=require('./dist/round'),X=require('./dist/exam');
const {scriptsByCase,threadsFor,exposedBy}=require('./dist/briefing');
for(const ep of ['hotel','theatre','wedding']){
 const E=Engine.create(ep),R=Round.create(E),variants=new Set();
 for(let n=0;n<100;n++){
  const g=R.start('file'+n,'detective',['detective'],['Casual','Standard','Devious'][n%3]);
  const s=g.s,c=s.case;
  assert.equal(c.plots.length,Math.min(2,1+n%3));
  for(const id of E.ids){
   const v=E.view(s,id),d=v.dossier;
   const index=E.ids.indexOf(id)*(ep==='hotel'?3:1)+E.cast.find(x=>x.id===id).secrets.indexOf(d.secret);
   variants.add(index);
   assert(scriptsByCase[ep][index].length===4);
   assert.equal(!!d.threatened,c.evidence.some(e=>e.kind==='Motive'&&e.related[0]===id));
   assert.equal(!!d.traces,c.culprit===id);
   if(d.traces)assert.deepEqual(d.traces,c.evidence.filter(e=>e.link?.part==='observation').map(e=>e.description));
   assert(!v.evidence.length);assert(!threadsFor(v).length);
   for(const deal of d.affairs||[])for(const peer of deal.peers){
    assert(d.relationships.some(x=>[x.a,x.b].includes(peer.id)));
   }
  }
  g.phase=11;R.discuss(g);X.open(E,g);
  const [a,b]=c.evidence.filter(e=>e.thread?.title===c.plots[0].title).sort((x,y)=>x.thread.step-y.thread.step);
  const bridge=a.related[1];
  assert.equal(bridge,b.related[0]);
  s.actors.detective.inventory.push(a.id);
  const first=threadsFor(E.view(s,'detective'))[0];
  assert.equal(first.parts.length,2);assert.equal(first.bridge,bridge);
  assert(!exposedBy([a],bridge));assert(exposedBy([b],bridge));
  s.actors[bridge].inventory.push(b.id);
  const o=X.options(E,g,'detective',bridge).find(o=>o.ref===a.id);
  const q=X.ask(E,g,'detective',bridge,o.key,'Who else knows?');
  assert.equal(q.mood,'Furious');assert.equal(q.exhibit,b.id);
  for(const id of E.ids)assert.deepEqual(threadsFor(E.view(s,id))[0].parts,c.plots[0].plot)
 }
 assert.equal(variants.size,scriptsByCase[ep].length);
 console.log(ep,variants.size,'defenses, private knowledge, linked exhibits and reactions passed')
}
// Render client files using only values a seat can see.
const fs=require('node:fs'),vm=require('node:vm');
const source=f=>fs.readFileSync('dist/'+f+'.js','utf8');
const context=vm.createContext({Chapel:require('./dist/cases/wedding/chapel'),Aurelia:require('./dist/cases/theatre/aurelia'),Victor:require('./dist/cases/hotel/victor'),Engine,BaseRound:Round,Exam:X,Season:require('./dist/season'),Stories:require('./dist/cases/hotel/stories'),Wedding:require('./dist/cases/wedding/wedding'),Packs:{library:()=>({})},document:{getElementById:()=>null,addEventListener(){},body:{classList:{toggle(){}}}}});
for(const f of ['chapters','tabletop','custom','briefing','web'])vm.runInContext(source(f),context);
vm.runInContext(source('play').split('function read(')[0],context);
for(const ep of ['hotel','theatre','wedding']){
 vm.runInContext("episodeMode('"+ep+"','Standard')",context);
 for(const actor of [...Engine.ids,'detective']){
  context.actor=actor;
  const [html,isKiller]=vm.runInContext(`g=Round.start("dossier",actor);[dossier(),g.s.case.culprit===actor]`,context);
  assert(!html.includes('undefined'));
  assert.equal(html.includes('How you killed them'),isKiller);
  if(actor!=='detective')assert(html.includes(ep+'-cast.webp'))
 }
 const html=vm.runInContext(`g.phase=11;g.s.actors.detective.inventory=g.s.case.evidence.map(e=>e.id);paperTrail(E.view(g.s,'detective'))`,context);
 assert(html.includes('Question about this letter'))
}
console.log('21 role screens and three linked evidence panels passed')
context.Ties=require('./dist/ties');
for(const ep of ['hotel','theatre','wedding']){
 const [mine,pub,truth]=vm.runInContext(`episodeMode("${ep}","Devious");g=Round.start("web","eleanor");g.phase=10;WebBoard.reset();
 Ties.update(E,g,g.player,{op:'save',a:'julian',b:'eleanor',refs:[],text:'Private <note>',type:'Alliance'});
 [WebBoard.sheet(),Ties.graph(E,g,"public"),(g.phase=15,WebBoard.sheet(true))]`,context);
 assert(mine.includes('Private &lt;note&gt;'));
 assert(!pub.some(l=>l.n));
 assert(truth.includes('Truth board')&&!truth.includes('Private &lt;note&gt;'));
 assert.equal((truth.match(/data-person=/g)||[]).length,7);
}
console.log('Three private and truth board layouts passed');
// Exercise the real results renderer and the language table without browser storage.
vm.runInContext(source('ending'),context);
const client=source('play');
vm.runInContext(client.slice(client.indexOf('const intro='),client.indexOf('function prelude(')),context);
vm.runInContext(source('zh').split('\n').filter(line=>!line.includes('new DOMParser')).join('\n').split('let zh=read')[0]+'})();',context);
vm.runInContext('let rendered; function draw(html){rendered=html} '+client.slice(client.indexOf('function results()'),client.indexOf('function render()')),context);
for(const ep of ['hotel','theatre','wedding']){
 context.ep=ep;
 for(let i=0;i<40;i++){
  context.seed='epilogue'+i;
  const html=vm.runInContext(`episodeMode(ep,'Standard');g=Round.start(seed,'detective');
  g.phase=15;g.votes=[{top:[g.s.case.culprit],ballots:[{id:'detective',pick:g.s.case.culprit}]}];results();rendered`,context);
  assert(html.includes('What really happened')&&html.includes('案情还原')&&html.includes('Ballots')&&html.includes('The truth'));
  const story=html.split('<article class="ending">')[1].split('</article>')[0];
  for(const [,cn] of story.matchAll(/data-zh="([^"]*)"/g))assert(!/[a-zA-Z]{3}/.test(cn),cn)
 }
}
console.log('Bilingual results, original reveal and ballots passed');
vm.runInContext("episodeMode('wedding','Standard');g=Round.start('chapel','detective');g.phase=11",context);
assert(!vm.runInContext('funeralFile()',context).includes('past0'));
vm.runInContext('g.phase=12',context);
assert(vm.runInContext('funeralFile()',context).includes('past2'));
vm.runInContext("Chapel.submit(g,'detective',[1,2,0]);g.phase=15",context);
assert(vm.runInContext('familyEnding(g.s.case,{top:[]})',context).includes('Solved'));
assert(!vm.runInContext("familyEnding(g.s.case,{top:[]})",context).includes('undefined'));
