const BaseRound=(()=>{function create(E){
const bonds=typeof module==='object'?require('./ties'):Ties;
const X=typeof module==='object'?require('./exam'):Exam;
function start(seed,player,humans=[player],level="Standard"){
 const s=E.createSession(E.generate(seed,level));
 for(const id in s.actors)s.actors[id].controller=humans.includes(id)?'human':'npc';
 return upgrade({s,player,humans,phase:0,visited:[],votes:[],hint:'',last:[],notes:''})
}
const limits={10:4,12:3};
function upgrade(g){
 g.humans??=[g.player];g.turn??=0;g.log??=[];g.picks??={};
 for(const [id,p] of Object.entries(g.s.actors)){
  p.searched??=id===g.player?[...g.visited]:[];
  p.used??={10:Math.min(p.searched.length,4),12:Math.max(0,p.searched.length-4)};
 }
 return g
}
function left(g,id=g.player){return Math.max(0,(limits[g.phase]||0)-(g.s.actors[id].used[g.phase]||0))}
function share(g,id,evidence,recipient){
 E.act(g.s,id,{type:'share',recipient,evidence});
 g.log.push({id,evidence,recipient,round:g.phase<12?1:2})
}
function inspect(g,id,room,object){
 const a=g.s.actors[id],key=room+'|'+object;
 if(!limits[g.phase]||!E.rooms[room]?.includes(object))return false;
 if(a.searched.includes(key))return false;
 if(!left(g,id))return false;
 E.act(g.s,id,{type:'move',room});
 E.act(g.s,id,{type:'search',object});
 a.searched.push(key);a.used[g.phase]++;
 return true
}
// Deterministic choices use the room list and each actor's own observations only.
function agents(g,finish=false){
 const {s,phase}=g;
 if(!limits[phase])return;
 const target=finish?limits[phase]:s.actors[g.player].used[phase];
 for(const [id,a] of Object.entries(s.actors)){
  if(a.controller!=='npc')continue;
  while(a.used[phase]<target){
   const rand=E.rng([s.case.seed,id,phase,a.used[phase]].join('/'));
   const before=E.view(s,id);
   const places=Object.entries(E.rooms).flatMap(([room,items])=>items.map(o=>[room,o])).filter(([r,o])=>!a.searched.includes(r+'|'+o));
   const fresh=places.filter(([r,o])=>!before.evidence.some(e=>e.room===r&&e.object===o));
   const pool=fresh.length?fresh:places;
   if(!pool.length||!inspect(g,id,...pool[Math.floor(rand()*pool.length)]))break;
   const v=E.view(s,id);
   for(const e of v.evidence.filter(e=>!before.evidence.some(k=>k.id===e.id))){
    const own=e.description.includes(v.dossier.secret);
    const risky=v.dossier.role==='Murderer'&&!!e.link||['Access slip','Badge assignment register','Incident report'].includes(e.title);
    if(own||risky)continue;
    const chance={detective:1,hugo:.92,finch:.42,eleanor:.38,arthur:.55,julian:.68,vivienne:.75}[id];
    const owner=['Motive','Secret'].includes(e.kind)&&e.related[0];
    if(owner&&owner!==id){
     const choice=bonds.bias(v,owner);
     if(choice<0){share(g,id,e.id,owner);continue}
     if(choice>0){share(g,id,e.id,'all');continue}
    }
    const roll=rand();
    if(roll<chance)share(g,id,e.id,'all');
    else if(roll<chance+.23)share(g,id,e.id,g.humans[Math.floor(rand()*g.humans.length)]);
   }
  }
 }
}
function search(g,room,object){
 const a=g.s.actors[g.player],repeat=a.searched.includes(room+'|'+object);
 if(!repeat&&!inspect(g,g.player,room,object))return false;
 g.last=E.view(g.s,g.player).evidence.filter(e=>e.room===room&&e.object===object);
 g.hint='';
 if(!repeat)agents(g);
 return true
}
function advance(g,pick){
 if(X.pending(g,g.player).length)throw Error('Answer your questions before moving on.');
 const ballot=g.phase===14;
 if(g.phase===11)suspect(g,g.player,pick);
 if(ballot)g.picks[g.player]=pick;
 if(g.turn+1<g.humans.length)g.turn++;
 else{
  agents(g,true);g.turn=0;
  if(g.phase===11)closePoll(g);
  if(ballot){
   const top=vote(g,pick,g.votes[0]?.top);
   g.picks={};
   if(top.length===1||g.votes.length>1)g.phase++;
  }else g.phase++;
  if(g.phase===11&&!g.discussed){discuss(g);g.discussed=true}
  X.open(E,g)
 }
 g.player=g.humans[g.turn];g.last=[];g.empty=false;g.hint='';
 g.curtain=g.humans.length>1&&g.phase<15
}
function hint(g){
 const c=g.s.case;
 if(c.routes){
  const known=new Set(E.view(g.s,g.player).evidence.map(e=>e.id));
  const paths=c.routes.map(x=>c.evidence.filter(e=>e.link?.zone===x.zone&&!known.has(e.id))).filter(p=>p.length).sort((a,b)=>a.length-b.length);
  const next=paths[0]?.[0]||c.evidence.find(e=>!known.has(e.id));
  if(!next)return 'Ink curls up on the complete file.';
  if(c.level==='Devious')return 'Ink paws at the door of the '+next.room+'. The hiding place begins with “'+next.object.slice(0,2)+'…”';
  return 'Ink scratches at the '+next.object.toLowerCase()+' in the '+next.room+'.'
 }

 const known=E.view(g.s,g.player).evidence.map(e=>e.id);
 const next=g.s.case.evidence.filter(e=>!known.includes(e.id)).sort((a,b)=>['Core','Motive','Alibi','Secret','Flavor'].indexOf(a.kind)-['Core','Motive','Alibi','Secret','Flavor'].indexOf(b.kind))[0];
 return next?'Ink scratches at the '+next.object.toLowerCase()+' in the '+next.room+'.':'Ink falls asleep on your notebook. You found everything.'
}
// Early ballots never enter the verdict history. Discard the per-seat choices
// as soon as everyone has voted. A tie keeps all leaders, with no runoff.
function suspect(g,id,pick){
 if(g.phase!==11||!g.humans.includes(id)||!E.ids.includes(pick)||pick===id||g.suspicion||g.pollPicks?.[id])throw Error('Choose another suspect.');
 (g.pollPicks??={})[id]=pick
}
function impression(g,id){
 const v=E.view(g.s,id);
 const rand=E.rng(g.s.case.seed+'-impression-'+id);
 const options=E.ids.filter(x=>x!==id);
 // Weight visible gossip and contradictions, even when the person is
 // hiding an unrelated scandal. Never read the culprit or another dossier.
 const weights=options.map(x=>{
  let weight=1;
  if(v.dossier.belief?.guess===x)weight+=4;
  if(v.evidence.some(e=>e.title==='Sealed ultimatum'&&e.description.includes(E.name(x))))weight+=3;
  if(v.evidence.some(e=>e.title==='Private correspondence'&&e.description.includes(E.name(x))))weight++;
  if(v.challenges.some(q=>q.result==='Conflicting location claim'&&v.testimony.some(t=>t.id===q.statement&&t.subject===x)))weight+=4;
  if(v.evidence.some(e=>e.location?.subject===x&&e.location.slot===3&&e.location.room!==g.s.case.deathRoom))weight*=.25;
  return Math.max(.1,weight+bonds.bias(v,x))
 });
 let roll=rand()*weights.reduce((a,b)=>a+b,0);
 return options.find((_,i)=>(roll-=weights[i])<0)||options.at(-1)
}
function closePoll(g){
 if(g.phase!==11||g.suspicion||!g.humans.every(id=>g.pollPicks?.[id]))throw Error('Waiting for suspicion votes.');
 const totals=Object.fromEntries(E.ids.map(id=>[id,0]));
 for(const {id} of E.cast){
  const pick=g.humans.includes(id)?g.pollPicks[id]:impression(g,id);
  totals[pick]++;
 }
 g.suspicion=totals;
 delete g.pollPicks
}
function discuss(g){
 const {s,player}=g;
 // Edgar circulates one existing photo at discussion, keeping other discoveries private.
 const photo=s.case.evidence.find(e=>e.kind==='Alibi'&&s.actors[e.facts[0].subject].controller==='npc')||s.case.evidence.find(e=>e.kind==='Alibi');
 if(photo&&!s.publicEvidence.includes(photo.id))s.publicEvidence.push(photo.id);
 for(const id of E.ids.filter(x=>s.actors[x].controller==="npc")){
  const {dossier:d}=E.view(s,id);
  const t=d.timeline.find(x=>x.slot===3);
  const hide=photo?.facts[0].subject===id&&E.rng(s.case.seed+'cover')()<.55||d.role==='Murderer'||(d.relationships[0].type==='favor'&&id!=='finch');
  const cover=d.timeline.filter(e=>e.room!==t.room);const room=hide&&cover.length?cover[Math.floor(E.rng(s.case.seed+id)()*cover.length)].room:t.room;
  const tone=E.rng(s.case.seed+'-tone-'+id)();
  E.act(s,id,{type:'testify',subject:id,slot:3,room,text:(d.belief?d.belief.text+' ':'')+'At half past nine? I was in the '+room+'. '+(tone<.33?'Do we really have to go over this again?':tone<.66?'I remember the clock striking.':'You can write that down.')});
 }
}
function vote(g,pick,options=E.ids){
 const {s,player}=g;
 const ballots=E.cast.map(({id},i)=>{
  if(g.humans.includes(id))return {id,pick:g.picks[id]||pick};
  const v=E.view(s,id);
  const known=s.case.evidence.filter(e=>v.evidence.some(k=>k.id===e.id));
  const pool=E.solve(known);
  const rank=options.filter(x=>x!==id).map((x,j)=>{
   let score=pool.includes(x)?12:0;
   if(known.some(e=>e.kind==='Motive'&&e.related.includes(x)))score+=4;
   if(v.challenges.some(q=>q.result==='Conflicting location claim'&&v.testimony.some(t=>t.id===q.statement&&t.subject===x)))score+=2;
   if(v.testimony.some(t=>t.subject===x&&t.room===known.find(e=>e.kind==='Core'&&e.title==='Incident report')?.room))score+=2;
   return {x,score:score+bonds.bias(v,x)+((j*17+i*7+s.case.seed.length)%29)/30}
  }).sort((a,b)=>b.score-a.score);
  return {id,pick:rank[0].x}
 });
 const tally=options.map(x=>[x,ballots.filter(b=>b.pick===x).length]);
 const top=tally.filter(x=>x[1]===Math.max(...tally.map(t=>t[1]))).map(x=>x[0]);
 g.votes.push({ballots,top});return top;
}
return {create,limits,upgrade,left,agents,advance,share,start,search,hint,suspect,closePoll,discuss,vote}
}return create(typeof module==="object"?require("./engine"):Engine)})();
if(typeof module==='object')module.exports=BaseRound;
