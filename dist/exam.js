// Both the room worker and solo game rebuild eligible questions from what the
// challenger can see. No search of the solution or inference from free text.
const Exam=(()=>{
 const topics={
  alibi:['Alibi','How does this photograph fit your account of 9:30?'],
  timeline:['Timeline','What were you doing there, and who else was present?'],
  relationship:['Relationship','How well do you know the other person in this letter?'],
  motive:['Motive','What did you stand to lose if this threat became public?'],
  possession:['Possession','This record names you. What happened to your assigned item?'],
  concealment:['Concealment','What were you trying to keep quiet in this note?']
 };
 const active=g=>g.phase===11||g.phase===13;
 const left=(g,id)=>active(g)?Math.max(0,2-g.s.challenges.filter(q=>q.actor===id&&q.phase===g.phase).length):0;
 const pending=(g,id)=>g.s.challenges.filter(q=>q.target===id&&!q.answer);
 function options(E,g,id,target){
  if(!left(g,id)||id===target||!E.ids.includes(target))return [];
  const v=E.view(g.s,id),out=[];
  function add(topic,ref,title,description,statement=null){
   const key=[topic,target,ref,statement?.id||''].join('/');
   if(!g.s.challenges.some(q=>q.actor===id&&(q.key===key||topic==='alibi'&&statement&&q.statement===statement.id&&q.evidence===ref)))
    out.push({key,topic,ref,title,description,statement:statement?.id,claim:statement?.room})
  }
  for(const e of v.evidence){
   if(e.location?.subject===target&&e.location.slot===3){
    const claims=v.testimony.filter(t=>t.subject===target&&t.slot===3&&t.room!=='No claim');
    if(!claims.length)add('alibi',e.id,e.title,e.description);
    for(const t of claims)add('alibi',e.id,e.title,e.description,t)
   }
   if(e.kind==='Secret'&&e.related?.includes(target)){
    add('relationship',e.id,e.title,e.description);
    if(e.related[0]===target)add('concealment',e.id,e.title,e.description)
   }
   if(e.kind==='Motive'&&e.related?.includes(target))add('motive',e.id,e.title,e.description);
   if(e.link?.part==='list'&&e.link.pairs.some(([,group])=>group.includes(target))||e.link?.part==='detail'&&e.link.members.includes(target))
    add('possession',e.id,e.title,e.description)
  }
  for(const r of g.s.register||[])if(r.target===target){
   const claims=v.testimony.filter(t=>t.subject===target&&t.slot===r.slot&&t.room!=='No claim');
   for(const t of claims.length?claims:[null])add('timeline',r.id,'Entry register',E.times[r.slot]+' · '+r.room+' · '+E.name(target),t)
  }
  return out
 }
 function text(raw){
  if(typeof raw!=='string'||!raw.trim()||raw.length>450)throw Error('Write your own words first.');
  return raw.trim()
 }
 function respond(E,g,q){
  const id=q.target,v=E.view(g.s,id),d=v.dossier;
  const random=E.rng(g.s.case.seed+'-reply-'+q.key);
  const e=v.evidence.find(x=>x.id===q.evidence);
  const alibi=v.evidence.find(x=>x.location?.subject===id&&x.location.slot===3&&!v.publicEvidence.includes(x.id));
  // React to the public accusation, never to whether this guest is guilty.
  const repeated=g.s.challenges.some(x=>x!==q&&x.target===id&&x.answer);
  const cornered=q.result==='Conflicting location claim'||q.topic==='concealment'||q.topic==='motive';
  q.mood=cornered&&repeated?'Furious':cornered?'Rattled':repeated?'Rattled':'Composed';
  const companion=e?.thread&&v.evidence.find(x=>x.id!==e.id&&x.thread?.title===e.thread.title);
  const contact=d.contacts?.find(t=>t.id===q.actor);
  const betrayal=contact&&v.evidence.find(x=>['Secret','Motive'].includes(x.kind)&&x.related[0]===q.actor&&!v.publicEvidence.includes(x.id));
  if(betrayal){
   E.act(g.s,id,{type:'share',recipient:'all',evidence:betrayal.id});
   q.exhibit=betrayal.id;q.mood='Furious';q.answer='You came after me. Now explain your own letter.'
  }else if(companion&&companion.related.includes(id)&&!v.publicEvidence.includes(companion.id)){
   E.act(g.s,id,{type:'share',recipient:'all',evidence:companion.id});
   q.exhibit=companion.id;q.mood='Furious';
   q.answer='You want the rest of the story? Read the other letter.'
  }else if(e?.thread){
   q.answer=E.name(e.related.find(x=>x!==id))+' · '+(repeated?'Ask them why my name is on that letter.':'We both had a reason to keep quiet.')+' · '+e.thread.parts[e.related.indexOf(id)];
   q.mood=cornered||repeated?'Furious':'Rattled'
  }else if(alibi&&random()<.45){
   E.act(g.s,id,{type:'share',recipient:'all',evidence:alibi.id});
   q.exhibit=alibi.id;
   q.mood='Composed';q.answer='I kept this photo to myself. Look at where I was when the clock struck.'
  }else if(q.topic==='timeline'){
   const r=g.s.register.find(x=>x.id===q.ref);
   const meet=d.timeline.find(x=>x.slot===r.slot);
   const witness=d.knowledge.find(k=>k.claim?.slot===r.slot);
   if(q.result==='Conflicting location claim')q.answer=random()<.5?'All right, I was there. I left someone out of the story.':'The register is wrong. I stand by my statement.';
   else if(random()<.3)q.answer='I went in alone. Whoever signed in after me can explain themselves.';
   else if(witness)q.answer=witness.text;
   else q.answer=meet.description
  }else if(q.topic==='alibi'){
   q.answer=q.result==='Conflicting location claim'?
    (random()<.5?'Fine. I lied about the room. Someone there knows why.':'I stand by what I said. Are you certain that clock was right?'):
    (q.result==='Corroborated location'?'That is exactly where I said I was. Check who else had time to leave.':'You have a photograph. You still need to explain what happened before it.')
  }else if(q.topic==='relationship'){
   const other=e.related.find(x=>x!==id);
   q.answer=random()<.4?'One letter hardly makes us friends.':E.name(other)+' · '+'Ask them who wanted this kept quiet.'
  }else if(q.topic==='motive'){
   q.answer=repeated?'Enough! I received a threat. Why does that make me a killer?':random()<.5?'I was being threatened. That gave me a reason to be afraid.':'I thought I was the only one. Who else got a letter?'
  }else if(q.topic==='concealment'){
   q.answer=random()<.45?'I was protecting the recipient. I would do it again.':'I wanted that secret buried. Read the note again.'
  }else{
   const row=e.link.pairs?.find(([,xs])=>xs.includes(id));
   q.answer=row&&random()<.6?row[0]+' · I signed for it. I never said it stayed with me.':'That list says who was assigned the item. Check whether anything changed hands.'
  }
  q.npcAnswer=true
 }
 function ask(E,g,id,target,key,raw){
  const o=options(E,g,id,target).find(x=>x.key===key);
  if(!o)throw Error('That challenge is unavailable.');
  const s=g.s,npc=s.actors[id].controller==='npc';
  const q={id:'Q'+(s.challenges.length+1),actor:id,target,phase:g.phase,key,topic:o.topic,ref:o.ref,statement:o.statement,claim:o.claim,
   question:npc?topics[o.topic][1]:text(raw),npcQuestion:npc,result:'Open question'};
  if(o.topic==='timeline'&&o.claim){
   const r=s.register.find(r=>r.id===o.ref);
   q.result=r.room===o.claim?'Corroborated location':'Conflicting location claim'
  }
  if(o.topic!=='timeline'){
   const e=E.view(s,id).evidence.find(x=>x.id===o.ref);
   q.evidence=e.id;
   if(o.claim)q.result=e.location.room===o.claim?'Corroborated location':'Conflicting location claim';
   E.act(s,id,{type:'share',recipient:'all',evidence:e.id})
  }
  s.challenges.push(q);
  if(s.actors[target].controller==='npc')respond(E,g,q);
  s.revision++;
  return q
 }
 function reply(g,id,qid,raw){
  const q=pending(g,id).find(x=>x.id===qid&&x.phase===g.phase);
  if(!q||!active(g))throw Error('That question has already closed.');
  q.answer=text(raw);g.s.revision++;
 }
 function open(E,g){
  if(!active(g))return;
  const s=g.s,slot=g.phase===11?1:2;
  s.register??=[];
  if(s.register.some(x=>x.slot===slot))return;
  for(const target of E.ids){
   const meeting=s.case.events.find(x=>x.slot===slot&&x.actors.includes(target));
   s.register.push({id:'R'+slot+'-'+target,target,slot,room:meeting.room});
   if(s.actors[target].controller==='npc'){
    const random=E.rng(s.case.seed+'-meeting-'+slot+target);
    const other=Object.keys(E.rooms).filter(r=>r!==meeting.room);
    const room=random()<.32?other[Math.floor(random()*other.length)]:meeting.room;
    E.act(s,target,{type:'testify',subject:target,room,slot,text:random()<.5?'I only stopped there for a moment.':'I was waiting for someone.'})
   }
  }
  // NPCs invite live suspects into the discussion. No scripted words for a human.
  const bots=E.cast.filter(p=>s.actors[p.id].controller==='npc').map(p=>p.id);
  if(!bots.length)return;
  const humans=g.humans.filter(x=>E.ids.includes(x));
  if(slot===2)humans.reverse();
  humans.slice(0,2*bots.length).forEach((target,i)=>{
   // An adversary gets first refusal. A loyal guest rarely opens against an ally.
   const bonds=typeof module==='object'?require('./ties'):Ties;
   const choicesBySeat=bots.map((_,j)=>bots[(i+slot-1+j)%bots.length]).filter(x=>left(g,x)>0);
   const ranks=choicesBySeat.map(x=>({id:x,weight:bonds.bias(E.view(s,x),target)})).sort((a,b)=>b.weight-a.weight);
   const id=ranks[0].id,opts=options(E,g,id,target);
   const choices=opts.filter(o=>s.publicEvidence.includes(o.ref));
   const o=choices.length?choices[Math.floor(E.rng(s.case.seed+target+slot)()*choices.length)]:opts.at(-1);
   if(o)ask(E,g,id,target,o.key)
  })
 }
 return {topics,active,left,pending,options,ask,reply,open,respond,text}
})();
if(typeof module==='object')module.exports=Exam;
