const assert=require('node:assert/strict'),Packs=require('./dist/packs'),Engine=require('./dist/engine'),Round=require('./dist/round');
const pack={version:1,title:'午夜列车',place:'山间快车',victim:'梁老板',line:'The train stopped in the snow.',lineZh:'午夜列车停在了雪中。',scene:4,base:'hotel',
 cast:Array.from({length:6},(_,i)=>({name:'乘客'+i,role:'演员',secret:'秘密'+i,history:'History'+i,historyZh:'身世'+i,stakes:'代价'+i,face:i})),
 rooms:Array.from({length:9},(_,i)=>({name:'车厢'+i,objects:['箱子','铺位','手袋']}))};
module.exports=pack;
if(require.main===module){
 for(const bad of [{version:2},{cast:[]},{title:'<a>'},{rooms:Array(9).fill(pack.rooms[0])},{scene:-1}])assert.throws(()=>Packs.clean({...pack,...bad}));
 for(const base of ['hotel','theatre','wedding']){
  const p=Packs.clean({...pack,base}),e=Engine.create('custom',p),r=Round.create(e);
  for(let i=0;i<60;i++){
   const g=r.start('test'+i,'eleanor',['eleanor'],['Casual','Standard','Devious'][i%3]),c=g.s.case;
   assert(e.validate(c).ok);assert.equal(c.deathRoom,'车厢4');assert.equal(g.s.actors.eleanor.room,'车厢7');
   assert(!/Laurent|Victor|Blackwood|Marot|Sebastian/.test(JSON.stringify(c)));
   g.phase=10;const hint=r.hint(g);assert(hint.includes('车厢'));r.search(g,'车厢1','铺位')
  }
 }
 console.log('180 custom case checks passed')
}
