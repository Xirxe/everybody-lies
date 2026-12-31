const assert=require('node:assert/strict'),Engine=require('./dist/engine'),Season=require('./dist/season'),ending=require('./dist/ending');
for(const ep of ['hotel','theatre','wedding','custom']){
 const E=Engine.create(ep,ep==='custom'?require('./pack-test.cjs'):null);
 const combos=new Set();
 for(const level of Season.order)for(let i=0;i<(ep==='theatre'?450:50);i++){
  const c=E.generate('finale'+i,level),k=c.culprit,b=E.ids.find(x=>x!==k);
  if(ep==='theatre'){
   combos.add([c.incident,c.midnight.title,k].join('/'));
   assert.equal(c.events.find(e=>e.time==='9:25 PM').actors.length,7);
   for(const [id,d] of Object.entries(c.dossiers)){
    assert.equal(!!d.reconstruction,id===k);
    assert(!JSON.stringify(d).includes(c.midnight.speech))
   }
   assert.equal(c.evidence.filter(x=>x.kind==='Story').length,1)
  }
  for(const top of [[k],[b],[k,b]]){
   const paragraphs=ending(c,{top},E,E.name('victor'));
   assert.equal(paragraphs.length,4);
   assert(!/undefined|null/.test(JSON.stringify(paragraphs)));
   for(const language of [0,1]){
    const text=paragraphs.map(p=>p[language]).join(' ');
    assert(text.includes(E.name(k))&&text.includes(c.dossiers[k].secret));
   }
   assert(paragraphs.at(-1)[0].includes(top.length===2?'split':top[0]===k?'caught':E.name(b)))
  }
 }
 if(ep==='theatre')assert.equal(combos.size,54);
 console.log(ep,'ending and verdict checks passed',combos.size||'')
}
