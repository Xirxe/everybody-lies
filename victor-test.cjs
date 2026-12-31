const assert=require('node:assert/strict'), Engine=require('./dist/engine'), book=require('./dist/cases/hotel/victor'), Season=require('./dist/season');
const E=Engine.create('hotel');
for(const level of Season.order){
 const combinations=new Set(),secrets=new Set();
 for(let i=0;i<400;i++){
  const c=E.generate('victor'+i,level), a=c.evidence;
  assert.deepEqual(E.validate(c).errors,[]);
  const photo=a.filter(e=>e.kind==='Alibi').flatMap(e=>e.related);
  const suspects=a.filter(e=>e.kind==='Motive').flatMap(e=>e.related).filter(id=>!photo.includes(id));
  assert(suspects.length>=2&&suspects.includes(c.culprit));
  assert.equal(a.find(e=>e.title===book.paper).description,c.midnight.speech);
  for(const d of Object.values(c.dossiers)){
   assert.equal(Boolean(d.reconstruction),d.id===c.culprit);
   assert(book.words.has(d.midnight.hint));
   assert(!JSON.stringify(d).includes(c.midnight.speech));
   if(d.id!=='detective')secrets.add(d.secret)
  }
  combinations.add([c.midnight.title,c.incident,c.culprit].join('/'))
 }
 assert.equal(combinations.size,72);
 assert.equal(secrets.size,18);
 console.log(level,'all 72 hotel combinations and 18 secrets covered')
}
