// The string board keeps filters in the UI. All player writing lives on the seat.
const WebBoard=(()=>{
 const V='victor',pair=(a,b)=>[a,b].sort().join('~');
 const who=id=>id===V?episodes[episode].victim:E.name(id);
 const photo=(id,size)=>id===V?faceAt(settings[episode].victim,size):face(id,size);
 const seats=()=>[...E.ids,V],label=id=>id===V?'Victim':E.cast.find(p=>p.id===id).role;
 const book=()=>g.s.actors[g.player].book||{notes:[],flags:[]};
 let state,drag;
 const button=(s,a,on=false)=>btn(s,'web:'+a,'compact'+(on?' on':''));
 function reset(){
  state={scope:'mine',mode:'all',kind:'',focus:'',edge:'',ink:false,visits:0};
 }
 reset();
 function writable(){return g.phase>=10&&g.phase<=13&&!(g.online&&done())}
 function cards(v){
  const d=v.dossier;
  if(!d.contacts?.length)return '';
  const publicDocs=v.evidence.filter(e=>v.publicEvidence.includes(e.id));
  const box=(id,badge,content)=>'<article class="contact"><div class="row">'+photo(id,48)+'<div><b>'+h(who(id))+'</b><br><small>'+badge+'</small></div></div>'+content+
   (g.phase>=10&&g.phase<14?button('Focus on board','contact/'+id):'')+'</article>';
  return '<h3>My relationships</h3><div class="contacts">'+box(V,d.threatened?'Hostility':'Liability','<p>They knew your secret.</p><p>'+h(d.secret)+'</p>')+
   join([...new Set(d.contacts.map(t=>t.id))].map(id=>{
    const ties=d.contacts.filter(t=>t.id===id);
    const badges=[...new Set(ties.flatMap(t=>[t.label||'Shared secret',t.stance]))].map(h).join(' · ');
    return box(id,badges,join(ties.map(t=>'<p>'+h(t.reason)+'</p>'+
     (t.label?'':'<small>'+(t.out?'They know about':'You know about')+'</small><p>'+h(t.secret||d.secret)+'</p>')))+
     (exposedBy(publicDocs,id)?'<small>Scandal exposed</small>':'')+
     (v.challenges.some(q=>q.target===d.id&&q.actor===id)?'<p class="danger">They challenged you in public.</p>':''))
   }))+'</div>'
 }
 const positions=[[15,21],[50,16],[85,21],[85,79],[50,84],[15,79],[50,50]];
 function sheet(end=false){
  if(end)state.scope='truth';
  if(!end&&!state.manual&&g.s.challenges.length>=5&&state.mode==='all'){
   state.focus=g.player==='detective'?g.s.challenges.at(-1).target:g.player;state.mode='focus'
  }
  const {scope,focus,mode,kind,edge}=state,personal=scope==='mine',ids=seats();
  const all=Ties.graph(E,g,scope),groups=new Map();
  const matches=r=>mode==='murder'?r.crime||r.type==='Hostility'||r.n&&[r.a,r.b].includes(V):mode!=='focus'||[r.a,r.b].includes(focus);
  for(const r of all){
   if(kind&&kind!==r.type||!matches(r))continue;
   const k=pair(r.a,r.b);if(!groups.has(k))groups.set(k,[]);
   groups.get(k).push(r)
  }
  const related=new Set([...groups.keys()].flatMap(k=>k.split('~')));
  const ink=writable()&&personal&&!state.ink&&state.visits%3===1;
  const lines=[];
  for(const [key,items] of groups){
   const [a,b]=key.split('~'),[x,y]=positions[ids.indexOf(a)],[u,w]=positions[ids.indexOf(b)];
   const types=[...new Set(items.filter(i=>!i.n?.crossed).map(i=>i.type+(i.dashed?'?':'')))];
   types.forEach((t,i)=>{
    const dashed=t.endsWith('?'),color=Ties.colors[t.replace('?','')];
    const dx=(u-x)*1.5,dy=w-y,len=Math.hypot(dx,dy);
    const nearCenter=!key.includes(V)&&Math.hypot((x+u)/2-50,(y+w)/2-50)<12;
    // Route long top and bottom strings through the gap between the centre cards.
    const alongRow=dy===0&&Math.abs(dx)>90;
    const curve=alongRow?Math.sign(dx)*(y<50?24:-24):nearCenter?40:0;
    const bend=curve+(i-(types.length-1)/2)*(alongRow?2:5);
    const d='M'+x*1.5+' '+y+' Q'+((x+u)*.75-bend*dy/len)+' '+((y+w)/2+bend*dx/len)+' '+u*1.5+' '+w;
    lines.push('<g data-do="web:edge/'+key+'" opacity="'+(edge&&edge!==key ? .32 : 1)+'"><title>'+h(who(a)+' ↔ '+who(b))+'</title><path d="'+d+'" stroke="transparent" stroke-width="4"/><path d="'+d+'" stroke="'+color+'" stroke-width="'+(edge===key?1.25:.69)+'" '+(dashed?'stroke-dasharray="2 1.3"':'')+'/></g>')
   })
  }
  const pins=ids.map((id,i)=>{
   const [x,y]=positions[i],flag=personal&&book().flags.includes(id);
   const active=edge?edge.split('~').includes(id):focus===id;
   const count=all.filter(r=>r.proof&&r.owner===id).length;
   return '<button data-do="web:person/'+id+'" data-person="'+id+'" class="polaroid '+(active?'chosen ':'')+((focus||kind||mode==='murder')&&!active&&!related.has(id)?'dim ':'')+'" style="left:'+x+'%;top:'+y+'%;--r:'+[-6,3,5,-4,2,6,-3][i]+'deg" title="'+h(who(id))+'">'+
    photo(id,60)+'<b>'+h(who(id))+'</b><span>'+h(label(id))+'</span>'+(flag?'<i>!</i>':'')+(count?'<em title="Documents exposing a secret">✉ '+count+'</em>':'')+'</button>'
  });
  const selected=groups.get(edge);
  const intro=mode==='murder'?'<p class="boardHint">Threats, alibis and disputed locations appear as you uncover them.</p>':focus?'<div class="row">'+photo(focus,46)+'<div><b>'+h(who(focus))+'</b><br><small>'+h(label(focus))+'</small></div></div>':'';
  const focusTools=personal&&focus&&focus!==V&&writable()?button(book().flags.includes(focus)?'Clear suspicion':'Mark suspicious','flag/'+focus):'';
  const notes=join(all.filter(r=>r.n&&matches(r)&&(!kind||kind===r.type)).reverse().map(sticky));
  const buttons=join([...groups].map(([key,items])=>{
   const [a,b]=key.split('~'),r=items.find(i=>i.label==='Murder')||items.find(i=>i.proof)||items[0];
   return '<button class="linkRow" data-do="web:edge/'+key+'"><i style="--thread:'+Ties.colors[r.type]+';border-top-style:'+(r.dashed?'dashed':'solid')+'"></i><span>'+h(who(a))+' ↔ '+h(who(b))+'<small>'+h(r.label)+' · '+items.length+'</small></span></button>'
  }));
  const menu=selected?edgeInfo(selected):intro+focusTools+(focus?ask(focus,[]):'')+
   (personal&&writable()?button('New theory','new'):'')+
   notes+'<h3>Connections</h3>'+(buttons||'<p>No known links here.</p>');
  return '<section class="webBoard"><div class="row controls">'+
   (end?'<h3>Truth board</h3>':button('My board','scope/mine',personal)+button('Public board','scope/public',!personal))+
   '<select id="threadFilter" aria-label="Filter connections">'+join(['',...Object.keys(Ties.colors)].map(k=>'<option value="'+k+'" '+(kind===k?'selected':'')+'>'+(k||'All types')+'</option>'))+'</select>'+
   button('All connections','mode/all',mode==='all')+button('Focus','mode/focus',mode==='focus')+button('Murder','mode/murder',mode==='murder')+'</div>'+
   '<div class="pinLayout"><div><div class="cork"><svg viewBox="0 0 150 100" preserveAspectRatio="none" aria-hidden="true">'+join(lines)+'</svg>'+join(pins)+
   (ink?'<button class="inkNap" data-do="web:shoo" title="Shoo Ink"><img src="ink.webp" alt="Ink"><span>Shoo Ink</span></button>':'')+
   '</div><div class="threadLegend">'+join(Object.entries(Ties.colors).map(([k,c])=>'<span style="--thread:'+c+'">'+k+'</span>'))+'</div>'+
   '<p class="boardHint">Solid lines show known ties. Dashes show claims and theories.</p>'+
   (personal?'<p class="boardHint">Drag between photos or choose New theory. Your pins stay private until shared.</p>':'')+'</div>'+
   '<aside class="webAside">'+menu+'</aside></div></section>'
 }
 function ask(id,items){
  if(!writable()||!Exam.active(g)||id===V||id===g.player||g.online&&table.people.some(x=>x.role===id&&x.ready))return '';
  const choices=Exam.options(E,g,g.player,id);
  if(!choices.length)return '';
  const match=choices.find(o=>items.some(r=>r.proof?.id===o.ref));
  return button('Challenge · '+who(id),'ask/'+id+'/'+(match?.ref||''))
 }
 function sticky(r){
  const n=r.n,own=!n.actor&&writable(),shared=(g.s.posts||[]).some(p=>p.actor===g.player&&p.id===n.id);
  return '<article class="scribble"><small>'+h(n.actor?who(n.actor):'Personal theory')+' · '+h(n.type)+'</small><br><b>'+h(who(n.a))+' ↔ '+h(who(n.b))+'</b>'+
   '<p data-verbatim '+(n.crossed?'class="crossed"':'')+'>'+h(n.text)+'</p>'+
   join(n.refs.map(id=>button(id,'proof/'+id)))+
   (own?'<div>'+button('Edit','edit/'+n.id)+button(n.crossed?'Restore':'Cross out','cross/'+n.id)+
    (!n.crossed?button(shared?'Update public copy':'Share theory','share/'+n.id):'')+(shared?button('Withdraw','withdraw/'+n.id):'')+
    (!shared?button('Delete','remove/'+n.id):'')+'</div>':'')+'</article>'
 }
 function edgeInfo(items){
  const {a,b}=items[0];
  return button('Back to links','back')+'<h3>'+h(who(a))+' ↔ '+h(who(b))+'</h3>'+
   ask(a,items)+ask(b,items)+(writable()&&state.scope==='mine'?button('New theory','new/'+a+'/'+b):'')+
   join(items.map(r=>{
    if(r.n)return sticky(r);
    const e=r.proof,q=r.q;
    return '<article class="tie" style="--thread:'+Ties.colors[r.type]+'"><small>'+h(r.type)+' · '+h(r.label)+'</small>'+
     (r.pov?'<b>'+h(who(r.pov))+' · '+h(r.stance||'Private knowledge')+'</b>':'')+
     (r.detail?'<p>'+h(r.detail)+'</p>':'')+(r.secret?'<p>'+h(r.secret)+'</p>':'')+
     (e?'<p>'+h(e.description)+'</p>'+button(e.id+' · '+(g.s.publicEvidence.includes(e.id)?'Public record':g.phase===15?'Unpublished':'Private evidence'),'proof/'+e.id):'')+
     (q?say(h(who(q.actor)),spoken(q.question,q.npcQuestion))+(q.result==='Open question'?'':'<small>'+h(q.result)+'</small>')+(q.answer?say(h(who(q.target)),spoken(q.answer,q.npcAnswer)):''):'')+
     '</article>'
   }))
 }
 function editor(a,b,n){
  const ids=seats(),options=k=>join(ids.map(id=>'<option value="'+id+'" '+(id===k?'selected':'')+'>'+h(who(id))+'</option>'));
  const evidence=E.view(g.s,g.player).evidence;
  popup(title('Private notes','Connect two people')+'<div class="grid"><label>From<select id="fromPin">'+options(a||ids[0])+'</select></label><label>To<select id="toPin">'+options(b||(a===V?ids[0]:V))+'</select></label></div>'+
   '<label>Connection type<select id="tieType">'+join(Object.keys(Ties.colors).map(k=>opt(k)))+'</select></label>'+
   '<label>Your theory<textarea maxlength="280" rows="3" id="idea">'+h(n?.text||'')+'</textarea></label>'+
   (evidence.length?'<details><summary>Attach up to four clues</summary>'+join(evidence.map(e=>'<label class="checkProof"><input type="checkbox" value="'+e.id+'" '+(n?.refs.includes(e.id)?'checked':'')+'>'+h(e.id+' · '+e.title+' · '+(g.s.publicEvidence.includes(e.id)?'Public record':'Private evidence'))+'</label>'))+'</details>':'')+
   gold('Save privately','web:save/'+(n?.id||0)));
  $('tieType').value=n?.type||'Unknown';$('idea').focus()
 }
 function paint(){
  if(g.phase===15){popup(sheet(true));modal.classList.add('wideWeb');return}
  if(g.phase===14){popup(sheet());modal.classList.add('wideWeb');return}
  tab='Connections';board()
 }
 function send(arg){
  if(g.online)return callRoom('board',arg);
  try{Ties.update(E,g,g.player,arg);save();modal.close();paint()}catch(e){errorNote(e.message)}
 }
 function action(raw){
  const [op,a,b]=raw.split('/'),n=book().notes.find(n=>n.id===Number(a));
  state.manual=true;
  switch(op){
   case 'reveal':reset();return paint();
   case 'contact':state.scope='mine';state.edge=pair(g.player,a);state.focus=g.player;state.kind='';state.mode='focus';break;
   case 'scope':state.scope=a;state.edge='';break;
   case 'mode':state.mode=a;state.edge='';state.focus=a==='focus'?state.focus||(g.player==='detective'?E.ids[0]:g.player):'';break;
   case 'person':state.focus=a;state.mode='focus';state.edge='';state.ink=true;break;
   case 'edge':state.edge=a;break;
   case 'back':state.edge='';break;
   case 'shoo':state.ink=true;break;
   case 'ask':return questionForm(a,b);
   case 'proof':{
    const e=(g.phase===15?g.s.case.evidence:E.view(g.s,g.player).evidence).find(e=>e.id===a);
    if(e)popup(say(h(e.id+' · '+e.title),h(e.description))+'<p>'+h(e.room+' · '+e.object)+'</p>'+(g.phase>=14?button('Back to links','return'):''));
    return
   }
   case 'new':return editor(a||state.focus,b);
   case 'edit':return editor(n.a,n.b,n);
   case 'save':{
    const refs=[...modal.querySelectorAll('.checkProof input:checked')].map(x=>x.value),text=written('idea');
    if(!text)return;
    if($('fromPin').value===$('toPin').value)return errorNote('Choose two different people.');
    if(refs.length>4)return errorNote('Choose up to four clues.');
    state.edge='';state.focus='';state.kind='';state.mode='all';
    return send({op:'save',id:Number(a),a:$('fromPin').value,b:$('toPin').value,type:$('tieType').value,text,refs})
   }
   case 'share':{
    if(!n.refs.every(x=>g.s.publicEvidence.includes(x)))return popup('<p>Publish or detach private evidence before sharing this theory.</p>'+button('Edit','edit/'+a));
    return popup(title('Shared theory','Publish to the table?')+'<p data-verbatim>'+h(n.text)+'</p><p>Everyone will see this copy. Private edits stay private.</p>'+gold('Publish theory','web:publish/'+a))
   }
   case 'flag':return send({op,a});
   case 'remove':return popup('<p>Delete this private note?</p>'+button('Delete','erase/'+a));
   case 'erase':case 'withdraw':case 'publish':case 'cross':return send({op:op==='erase'?'remove':op,id:Number(a)});
  }
  paint();
  if(['edge','person'].includes(op)&&matchMedia('(max-width:800px)').matches)document.querySelector('.webAside')?.scrollIntoView({block:'nearest'})
 }
 document.addEventListener('change',e=>{if(e.target.id==='threadFilter'){state.edge='';state.kind=e.target.value;paint()}});
 document.addEventListener('pointerdown',e=>{
  const pin=e.target.closest('[data-person]');if(!pin||state.scope!=='mine'||!writable()||e.button!==0)return;
  const rect=pin.closest('.cork').getBoundingClientRect();
  drag={pin,id:e.pointerId,x:e.clientX,y:e.clientY,rect};pin.setPointerCapture(e.pointerId)
 });
 document.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const {pin,x,y,rect}=drag;
  if(Math.hypot(e.clientX-x,e.clientY-y)<7)return;
  const svg=pin.closest('.cork').querySelector('svg');
  if(!drag.line){drag.line=document.createElementNS('http://www.w3.org/2000/svg','path');svg.append(drag.line);drag.line.setAttribute('stroke','#ff5858');drag.line.setAttribute('stroke-width','1')}
  drag.line.setAttribute('d','M'+(x-rect.left)*150/rect.width+' '+(y-rect.top)*100/rect.height+' L'+(e.clientX-rect.left)*150/rect.width+' '+(e.clientY-rect.top)*100/rect.height)
 });
 document.addEventListener('pointercancel',()=>{drag?.line?.remove();drag=null});
 document.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const {pin,line}=drag;drag=null;if(!line)return;
  line.remove();
  const a=pin.dataset.person,b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-person]')?.dataset.person;
  if(b&&a!==b){
   // Pointer capture also delivers a click back to the source photo.
   const block=event=>event.stopImmediatePropagation();
   pin.addEventListener('click',block,{once:true});
   setTimeout(()=>pin.removeEventListener('click',block),400);
   editor(a,b)
  }
 });
 return {sheet,action,reset,cards,enter(){state.visits++}}
})();
