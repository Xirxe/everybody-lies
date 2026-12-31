// Pure, shared rules. A published theory is a snapshot, never a deduction.
const Ties=(()=>{
 const colors={Hostility:'#ff514d',Romance:'#ff98cf',Family:'#ffcc54',Business:'#68baff',Alliance:'#64e5a6',Unknown:'#fff8ef'};
 const V='victor';
 const publicCast={
  hotel:[['Family','Spouses'],['Family','Father and son'],['Business','Runs the household'],['Business','Runs the kitchen'],['Business','Under contract'],['Business','Family physician']],
  theatre:[['Business','Co-stars'],['Business','Understudy'],['Business','Directs the company'],['Business','Designs the costumes'],['Business','Writing partners'],['Business','Financial backer']],
  wedding:[['Romance','Engaged'],['Alliance','Best man'],['Family','First marriage'],['Family','Mother and son'],['Business','Supplied the rings'],['Business','Photographer']]
 };
 function guests(ep,ids){
  const links=ids.map((id,i)=>[id,V,...(publicCast[ep]?.[i]||['Unknown','On the guest list'])]);
  if(ep==='hotel')links.push(['eleanor','julian','Family','Blackwood household']);
  if(ep==='theatre')links.push(['eleanor','finch','Business','Actress and director']);
  if(ep==='wedding')links.push(['eleanor','julian','Unknown','Bride and best man']);
  return links
 }
 function bind(c,rng){
  const roll=rng(c.seed+'|social|'+c.episode);
  for(const d of Object.values(c.dossiers))d.contacts=[];
  for(const rel of c.relationships){
   const {a,b}=rel,trust=roll()<.65,loyal=roll()<.55;
   c.dossiers[a].contacts.push({id:b,stance:trust?'Ally':'Liability',reason:trust?'I trusted them with my secret. I need them to stay quiet.':'I told them too much. They could trade my secret for an alibi.',out:true});
   c.dossiers[b].contacts.push({id:a,stance:loyal?'Ally':'Leverage',reason:loyal?'They trusted me. I intend to protect them unless they turn on me.':'Their confession buys me a bargaining chip. I will use it if cornered.',secret:c.dossiers[a].secret});
  }
  if(c.episode==='wedding')for(const [a,b,type,label,first,second] of [
   ['eleanor','julian','Romance','Still married','Kit was supposed to end our marriage. He can ruin the wedding.','Violet knows I never filed. She must not find out about the bank.'],
   ['finch','hugo','Family','Alice’s guardianship','Agatha raised my daughter. I want Alice back.','Lenora wants Alice back. The court order cannot withstand scrutiny.'],
   ['finch','arthur','Alliance','Old friends','I trust my oldest friend to protect my daughter’s privacy.','I sold the photograph. If Lenora finds out, I lose my oldest friend.']
  ]){
   c.dossiers[a].contacts.push({id:b,type,label,stance:'Attachment',reason:first});
   c.dossiers[b].contacts.push({id:a,type,label,stance:'Liability',reason:second})
  }
  return c
 }
 function bias(v,id){
  const tie=v.dossier.contacts?.find(t=>t.id===id);
  if(!tie)return 0;
  if(v.challenges.some(q=>q.actor===id&&q.target===v.dossier.id))return 2;
  return ['Ally','Attachment'].includes(tie.stance)?-1:1
 }
 function update(E,g,id,b){
  if(!g.humans.includes(id)||g.phase<10||g.phase>13)throw Error('Board closed');
  const actor=g.s.actors[id],book=actor.book??={notes:[],flags:[],next:1};
  const valid=x=>E.ids.includes(x)||x===V;
  const find=()=>book.notes.find(n=>n.id===b.id);
  function check(x){if(!x)throw Error('Invalid board action')}
  if(b.op==='flag'){
   check(E.ids.includes(b.a));
   book.flags=book.flags.includes(b.a)?book.flags.filter(x=>x!==b.a):[...book.flags,b.a]
  }else if(b.op==='save'){
   check(valid(b.a)&&valid(b.b)&&b.a!==b.b&&Object.hasOwn(colors,b.type)&&typeof b.type==='string');
   check(typeof b.text==='string'&&b.text.trim()&&b.text.length<=280);
   const visible=E.view(g.s,id).evidence;
   check(Array.isArray(b.refs)&&b.refs.length<=4&&b.refs.every(ref=>visible.some(e=>e.id===ref)));
   let n=find();
   if(b.id)check(n);
   else{check(book.notes.length<36);n={id:book.next++};book.notes.push(n)}
   Object.assign(n,{a:b.a,b:b.b,type:b.type,text:b.text.trim(),refs:[...new Set(b.refs)],crossed:false})
  }else{
   const n=find();check(n);
   if(b.op==='cross')n.crossed=!n.crossed;
   else if(b.op==='remove')book.notes=book.notes.filter(x=>x!==n);
   else if(b.op==='publish'){
    check(!n.crossed&&n.refs.every(x=>g.s.publicEvidence.includes(x)));
    const posts=g.s.posts??=[];
    const post={...n,refs:[...n.refs],actor:id};
    const i=posts.findIndex(p=>p.actor===id&&p.id===n.id);
    if(i<0){check(posts.length<100);posts.push(post)}else posts[i]=post
   }else if(b.op==='withdraw')g.s.posts=(g.s.posts||[]).filter(p=>p.actor!==id||p.id!==n.id);
   else check(false)
  }
  g.s.revision++
 }
 // The visible graph only accepts a seat projection. Full truth is supplied after reveal.
 function graph(E,g,scope){
  const truth=g.phase===15&&scope==='truth',mine=scope==='mine',v=E.view(g.s,g.player);
  const list=[],add=(a,b,type,label,more={})=>list.push({a,b,type,label,...more});
  for(const link of guests(g.s.case.episode,E.ids))add(...link);
  const visible=truth?g.s.case.evidence:v.evidence.filter(e=>mine||v.publicEvidence.includes(e.id));
  if(g.s.case.chapel&&g.phase>=12)add('finch','arthur','Alliance','Funeral photograph');
  if(g.s.case.chapel&&visible.some(e=>e.title==='Marriage certificate'||e.title==='Intercepted bank letter'))add('eleanor','julian','Romance','Still married');
  for(const e of visible){
   const [a,b]=e.related||[];
   if(e.kind==='Secret')add(a,b,'Alliance',e.thread?.title||'Private correspondence',{proof:e,owner:a});
   if(e.location?.slot===3)add(e.location.subject,V,'Unknown','Alibi',{proof:e,crime:true});
   if(e.kind==='Motive')add(a,V,'Hostility','Written threat',{proof:e,owner:a});
  }
  for(const d of truth?Object.values(g.s.case.dossiers):mine?[v.dossier]:[]){
   if(d.id==='detective')continue;
   add(d.id,V,'Hostility',d.threatened?'Written threat':'Knew my secret',{detail:d.secret,pov:d.id});
   for(const t of d.contacts||[])add(d.id,t.id,t.type||'Alliance',t.label||'Shared secret',{detail:t.reason,secret:t.secret||d.secret,pov:d.id,stance:t.stance});
   if(d.belief?.guess)add(d.belief.guess,V,'Unknown',truth?'Mistaken suspicion':'Unverified suspicion',{detail:d.belief.text,pov:d.id,dashed:true})
  }
  for(const q of v.challenges){
   if(q.result==='Conflicting location claim')add(q.target,V,'Unknown',q.result,{q,dashed:true,crime:true});
   if(E.ids.includes(q.actor))add(q.actor,q.target,'Unknown','Public challenge',{q,dashed:true})
  }
  for(const n of g.s.posts||[])add(n.a,n.b,n.type,'Shared theory',{n,dashed:true});
  if(mine)for(const n of g.s.actors[g.player].book?.notes||[])add(n.a,n.b,n.type,'Personal theory',{n,dashed:true});
  if(truth)list.unshift({a:g.s.case.culprit,b:V,type:'Hostility',label:'Murder',detail:g.s.case.motive});
  return list
 }
 return {colors,bind,bias,update,graph}
})();
if(typeof module==='object')module.exports=Ties;
