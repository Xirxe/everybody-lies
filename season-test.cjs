const assert=require('node:assert/strict'),Engine=require('./dist/engine'),Season=require('./dist/season'),Round=require('./dist/round');
for(const ep of ['hotel','theatre','wedding'])for(const level of Season.order){
 const E=Engine.create(ep),R=Round.create(E),seen=new Set();
 for(let i=0;i<300;i++){
  const game=R.start('test'+i,'detective',['detective'],level),c=game.s.case;
  assert.deepEqual(c,E.generate('test'+i,level));
  assert.deepEqual(E.validate(c).errors,[]);
  assert(!c.evidence.some(e=>/badge|certified presence/i.test(e.title)));
  assert(c.mistake.guess!==c.culprit&&c.mistake.witness!==c.mistake.guess);
  for(const route of c.routes){
   const path=c.evidence.filter(e=>e.link?.zone===route.zone);
   const inferred=Season.infer(path);
   assert.deepEqual(inferred.candidates,[c.culprit]);
   for(const e of path)assert(E.solve(path.filter(k=>k!==e)).length>1);
  }
  game.phase=10;
  for(let turn=0;turn<4;turn++){
   const message=R.hint(game);
   const e=c.evidence.find(x=>message.includes(x.object.toLowerCase()+' in the '+x.room+'.')||message.includes('the '+x.room+'. The hiding place begins with “'+x.object.slice(0,2)));
   assert(e,message);assert(R.search(game,e.room,e.object))
  }
  seen.add(c.culprit)
 }
 assert.equal(seen.size,6);console.log(ep,level,300,'validated')
}
