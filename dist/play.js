'use strict';
let E=Engine,Round=BaseRound;
const  $=id=>document.getElementById(id), game=$('game'), modal=$('modal');
const h=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(label,action,cls='')=>'<button class="'+cls+'" data-do="'+h(action)+'">'+h(label)+'</button>';
const gold=(l,a)=>btn(l,a,'primary'),opt=(v,l=v)=>'<option value="'+h(v)+'">'+h(l)+'</option>';
const title=(label,t)=>'<div class="kicker">'+label+'</div><h2>'+t+'</h2>';
const say=(who,text)=>'<div class="talk"><small>'+who+'</small><p>'+text+'</p></div>';
const join=xs=>xs.join(''), key='raven.save1';
let g,tab='Search',step=0,still=false;
function read(k){try{return localStorage.getItem(k)}catch{return null}}
function write(k,v){try{localStorage.setItem(k,v)}catch{}}
function save(){if(g.online)return;write(key,JSON.stringify(g))}
function draw(html,cls='scene'){game.innerHTML='<section class="'+cls+'">'+html+'</section>';window.scrollTo(0,0)}
function popup(html){modal.classList.remove('wideWeb');modal.innerHTML=html+'<div class="actions">'+btn('Close','close')+'</div>';modal.showModal()}
$('snow').innerHTML=join(Array.from({length:65},()=>{let size=Math.random()*3+1;return '<i style="width:'+size+'px;height:'+size+'px;left:'+Math.random()*100+'%;animation-duration:'+(8+Math.random()*13)+'s;animation-delay:-'+Math.random()*18+'s"></i>'}));
function motion(){still=read('raven.still')==='yes';document.body.classList.toggle('still',still)}
motion();
function home(){
 document.body.classList.remove("stage","vows");picked=[];
 draw('<div class="kicker">A murder mystery</div><h1>EVERYBODY<em>LIES</em></h1><div class="deco">人人有鬼</div><div class="menu">'+gold('Play online','online')+btn('Solo game','setup')+(read(key)?btn('Resume local save','resume'):'')+btn('Meet Edgar & Ink','hosts')+btn('How to Play','help')+'<a class="creatorLink" href="creator.html">Case Creator</a>'+(document.body.hasAttribute("data-lab")?'<a href="lab.html">Case Laboratory</a>':'')+'</div>','home');
 game.insertAdjacentHTML('beforeend','<button class="corner" aria-label="Settings" data-do="settings">⚙</button>')
}
function setup(){
 draw(title('Season one · Solo play',episodes[episode].title)+'<div class="grid"><div>'+brief(episode)+castRow()+'</div><div>'+levels()+'<label for="role">Your role</label><select id="role">'+opt('detective','The Detective')+opt('random','Random suspect')+join(E.cast.slice(0,6).map(p=>opt(p.id,p.name+' · '+p.role)))+'</select><label for="seed">Case seed · optional</label><input id="seed" maxlength="60" placeholder="Leave blank for a fresh mystery"><p class="muted">Unclaimed roles become NPCs. Starting replaces your local save.</p><div class="row actions">'+btn('Cases','cases')+gold('Check in','start')+'</div></div></div>','board')
}
const intro=[
['December 31, 1934','White Raven Hotel',Victor.opening,Victor.end],
['Edgar · Master of ceremonies','A toast to the deceased','At half past nine, Victor died. One of our six suspects was with him when it happened. By ten, the detective had arrived.','I’m Edgar. I shall be conducting the inquiry, as the only member of staff with a functioning pocket watch.'],
['Ink · Assistant investigator','A small complication','A black cat drops a brass room key into your champagne.','“That’s Ink,” says Edgar. “If you’re stuck, ask her for a hint. She has an excellent nose for evidence and no respect for locked drawers.”']
];
const quips=['My husband has finally managed to ruin New Year’s Eve for the last time.','Before anyone asks, I have absolutely no idea what happened to that money.','I shall have to ask everyone to keep off the carpets.','A man is dead and I am STILL receiving complaints about the soup.','Everyone wanted Victor dead, darling. Some of us simply had better manners.','Must everyone look at me when someone mentions a corpse?'];
function prelude(){
 let i=g.phase, p=E.cast[i-3], [k,t,a,b]=casePacks[episode]?customLine(i):E.stage?theatreLine(i):intro[i]||['Meet the guests · '+p.role,p.name,'“'+quips[i-3]+'”',p.trait];
 draw((episode==='wedding'&&i>=2?i===2?faceAt(31,82):face(E.ids[i-3],82):'')+title(k,t)+'<p>'+a+'</p><p class="muted">'+b+'</p><div class="row actions">'+btn('Skip to dossier','skip')+gold(i===8?'Open dossier':'Continue','next')+'</div>')
}
function guide(){return title('Edgar’s briefing','How to play')+'<ol><li>Each guest gets four searches in round one and three in round two. Empty drawers cost a search. Revisits, moving and sharing are free. Ink can point to an undiscovered clue.</li><li>NPCs investigate alongside you and finish their turns when the last player leaves a search round. Check Evidence for their discoveries.</li><li>Share privately with one character or present to everyone. Public documents revealing your secret count against you.</li><li>Pin two to four related clues in Evidence. Match the physical trace to its list, account for changes, and cross-check identifying details. Only what you disclose can help the other investigators.</li><li>End the first discussion with a private suspicion vote. Only the totals are revealed. Nobody is eliminated. You have two challenges per discussion. Select a record and type a public question. Answer questions before leaving the discussion. Photos and timed entries can verify location claims. Vote privately after the last discussion. A second tie lets the murderer escape.</li></ol><p>Online, each player investigates on their own screen. Select Ready to finish your phase. Use the table chat to compare notes.</p>'}
function visibleLog(){return g.log.filter(x=>x.recipient==='all'||x.recipient===g.player||x.id===g.player)}
function credit(x){return E.name(x.id)+(x.recipient==='all'?' presented':' privately sent')+' '+g.s.case.evidence.find(e=>e.id===x.evidence).title+(x.recipient==='all'?'':' to '+E.name(x.recipient))}
function clue(e){
 const pub=g.s.publicEvidence.includes(e.id), history=visibleLog().filter(x=>x.evidence===e.id);
 return '<div class="tile"><small>'+h(e.room)+' · '+h(e.object)+'</small><h3>'+h(e.title)+'</h3><p>'+h(e.description)+'</p>'+btn(picked.includes(e.id)?'Unpin':'Pin clue','pin:'+e.id,'compact')+join(history.map(x=>'<p class="muted">'+credit(x)+'</p>'))+(pub?'<small>Public record</small>':'<div class="row actions">'+btn('Present to all','show:'+e.id,'compact')+btn('Share privately','send:'+e.id,'compact')+'</div>')+'</div>'
}
function investigation(v){
 const room=v.room,a=g.s.actors[g.player],recent=visibleLog().slice(-2).reverse();
 return '<div class="grid hunt"><div><h3>'+episodes[episode].place+'</h3>'+floorPlan(room,a)+say('Ink',g.hint||'Ink watches you from atop an expensive vase. The vase looks nervous.')+'<div class="row actions">'+btn('Ask Ink','hint','compact')+btn('Pet Ink','pet','compact')+'</div></div><div class="stack" style="align-content:start"><h3>'+room+'</h3>'+join(E.rooms[room].map(o=>a.searched.includes(room+'|'+o)?btn('✓ Review '+o,'object:'+o):Round.left(g)?btn('Search '+o,'object:'+o):'<button disabled>'+o+'</button>'))+(g.last.length?join(g.last.map(clue)):say('Edgar',g.empty?'You have discovered dust. Please leave it where you found it.':Round.left(g)?'Each new furnishing costs one search. Revisits are free.':'No searches left. Review your evidence or end your turn.'))+'</div></div>'
}
function notebook(v){
 const log=visibleLog().reverse();
 return pinboard(v)+paperTrail(v)+(log.length?'<details><summary>Sharing history ('+log.length+')</summary>'+join(log.map(x=>'<p>Round '+x.round+' · '+credit(x)+'</p>'))+'</details>':'')+'<div class="grid">'+(join([...v.evidence].reverse().map(clue))||'<p>No evidence yet.</p>')+'</div>'
}
function statementText(t){
 return t.human||g.humans.includes(t.actor)?'<span data-verbatim>'+h(t.text)+'</span>':h(t.text)
}
function spoken(text,npc){
 return npc?h(text):'<span data-verbatim>'+h(text)+'</span>'
}
function exhibit(q){
 const e=g.s.case.evidence.find(x=>x.id===q.evidence);
 const r=g.s.register?.find(x=>x.id===q.ref);
 return e?say(h(e.title),h(e.description)):r?say('Entry register',E.times[r.slot]+' · '+h(r.room)+' · '+h(E.name(q.target))):''
}
function exchange(q){
 const extra=g.s.case.evidence.find(x=>x.id===q.exhibit);
 return '<article class="exchange">'+
 '<small>'+Exam.topics[q.topic][0]+' · '+(q.phase===11?'Group discussion':'Final confrontation')+'</small>'+
 say(h(E.name(q.actor)),spoken(q.question,q.npcQuestion))+
 '<details><summary>Evidence presented</summary>'+exhibit(q)+'</details>'+
 (q.claim?'<p>Claimed room · '+h(q.claim)+'</p>':'')+
 (q.result==='Open question'?'':'<div class="verdict">'+h(q.result)+'</div>')+
 (q.answer?(q.mood?'<div class="reaction">'+face(q.target,76,q.mood)+'<div><small>'+h(q.mood)+'</small>'+say(h(E.name(q.target)),spoken(q.answer,true))+'</div></div>':say(h(E.name(q.target)),spoken(q.answer,q.npcAnswer)))+(extra?say(h(extra.title),h(extra.description)):''):
 '<p>'+h(E.name(q.target))+' · Awaiting reply</p>'+(q.target===g.player?gold('Write your reply','respond:'+q.id):''))+'</article>'
}
function transcript(){
 return join(g.s.challenges.filter(q=>q.target).slice().reverse().map(exchange))
}
function hearing(v){
 const open=Exam.active(g)&&!(g.online&&done()),remaining=Exam.left(g,g.player);
 const waiting=Exam.pending(g,g.player);
 const log=transcript();
 const notes='<section class="lesson">'+title('Edgar’s briefing','Cross-examination')+
 (open?'<div class="quota"><strong>'+remaining+' / 2</strong> <span>challenges left this discussion</span></div>'+
 '<p>Choose a guest and a record. Type your question. Sending it makes both public.</p><p class="muted">Photos and timed entries can verify location claims. Judge other answers yourself.</p>':
 '<p>Challenges open during discussions. You can still read the record.</p>')+
 (g.phase===11?'<p class="muted">Finish with a private suspicion vote. Only totals are shown.</p>':'')+
 btn('View evidence','tab:Evidence','compact')+'</section>';
 const mine=g.player==='detective'||!open?'':'<details class="testify"><summary>Your testimony</summary><p>Your actual locations</p>'+join(v.dossier.timeline.filter(t=>[1,2,3].includes(t.slot)).map(t=>'<div>'+t.time+' · '+h(t.room)+'</div>'))+'<label for="claimTime">Time of claim</label><select id="claimTime">'+join([3,2,1].map(i=>opt(i,E.times[i])))+'</select><label for="claim">Your public location claim</label><select id="claim">'+join(['No claim',...Object.keys(E.rooms)].map(x=>opt(x)))+'</select><label for="words">Your own words</label><textarea id="words" rows="3" maxlength="450"></textarea>'+btn('Give testimony','claim')+join(v.testimony.filter(t=>t.actor===g.player).map(t=>say(E.times[t.slot]+' · '+h(t.room),statementText(t))))+'</details>';
 const guests=E.ids.filter(x=>x!==g.player).map(id=>{
  const claims=v.testimony.filter(t=>t.actor===id),live=g.humans.includes(id);
  const finished=g.online&&table.people.some(p=>p.role===id&&p.ready);
  const options=finished||!open?[]:Exam.options(E,g,g.player,id);
  const topics=[...new Set(options.map(x=>Exam.topics[x.topic][0]))];
  const records=options.length?'<div class="topics">'+join(topics.map(t=>'<span>'+t+'</span>'))+'</div>':'';
  return '<article class="claim"><div class="row between"><div class="row">'+face(id,46,g.s.challenges.filter(q=>q.target===id).at(-1)?.mood)+'<b>'+h(E.name(id))+'</b></div>'+
   (options.length?btn('Challenge','checkclaim:'+id,'primary compact'):finished?'<small>Finished</small>':open&&remaining?'<small>No more matching records</small>':'')+'</div>'+
   (join(claims.map(t=>'<small>'+E.times[t.slot]+' · '+h(t.room)+'</small><p>'+statementText(t)+'</p>'))||'<p class="muted">No statement yet</p>')+
   records+(live&&g.online?btn('Ask in chat','askguest:'+id,'compact'):'')+'</article>'
 });
 const questions=waiting.length?'<section class="incoming"><h3>Questions for you</h3>'+join(waiting.map(q=>'<div class="row between"><b>'+h(E.name(q.actor))+'</b>'+btn('Write your reply','respond:'+q.id,'primary compact')+'</div>'))+'</section>':'';
 return '<div class="grid hearing"><div>'+questions+notes+mine+(log?'<h3>Public exchanges</h3>'+log:'')+'</div><div><h3>Guest statements</h3>'+join(guests)+'</div></div>'
}
function questionForm(id,ref){
 const options=Exam.options(E,g,g.player,id);
 if(!options.length)return;
 popup(title('Private preview',h(E.name(id)))+
  '<label for="proof">Choose a record</label><select id="proof">'+join(options.map(o=>opt(o.key,Exam.topics[o.topic][0]+' · '+o.title+' · '+(o.topic==='timeline'?E.times[g.s.register.find(r=>r.id===o.ref).slot]:o.ref)+(o.claim?' · '+o.claim:''))))+'</select>'+
  '<div id="preview"></div><label for="askText">Your question</label><textarea id="askText" rows="3" maxlength="450" required></textarea>'+
  '<p class="muted">Send to publish your words and this record. Costs one challenge.</p>'+gold('Send challenge','challenge:'+id));
 const refresh=()=>{
  const o=options.find(x=>x.key===$('proof').value);
  const t=g.s.testimony.find(t=>t.id===o.statement);
  $('preview').innerHTML=say(h(o.title),h(o.description))+(t?say('Claimed room · '+h(t.room),statementText(t)):'')+
   '<small>'+(o.topic==='timeline'||g.s.publicEvidence.includes(o.ref)?'Public record':'Private evidence')+'</small>'+
   '<p class="prompt">'+Exam.topics[o.topic][1]+'</p>'
 };
 const selected=options.find(o=>o.ref===ref);
 if(selected)$('proof').value=selected.key;
 $('proof').onchange=refresh;refresh()
}
function answerForm(id){
 const q=Exam.pending(g,g.player).find(x=>x.id===id);if(!q)return;
 popup(title('Question from',h(E.name(q.actor)))+exhibit(q)+say(Exam.topics[q.topic][0],spoken(q.question,q.npcQuestion))+
  '<details><summary>Quick file</summary>'+compactFile(E.view(g.s,g.player))+'</details><label for="replyText">Your public reply</label><textarea id="replyText" rows="4" maxlength="450" required></textarea>'+
  '<p class="muted">Answer in your own words. Replies cost no challenges.</p>'+gold('Post reply','answer:'+id));
 $('replyText').focus()
}
function written(id){
 const el=$(id);
 if(!el.value.trim()){el.setCustomValidity(document.documentElement.lang==='zh-CN'?'请先输入内容。':'Write your own words first.');el.oninput=()=>el.setCustomValidity('');el.reportValidity();return ''}
 return el.value.trim()
}
function challengeReply(q){
 popup(title('Public exchanges',h(E.name(q.target)))+exchange(q))
}
function suspicionBallot(){
 const options=E.cast.filter(p=>p.id!=='detective'&&p.id!==g.player);
 popup('<div class="earlyVote">'+title('Suspicion vote','Who looks suspicious?')+
  '<p>Choose one other suspect. Only totals are revealed. No one is eliminated, and you can vote differently at the end.</p>'+
  '<div class="suspects">'+join(options.map(p=>'<button aria-pressed="false" data-do="nominate:'+p.id+'">'+face(p.id,46)+'<span>'+h(p.name)+'</span></button>'))+
  '</div><p class="muted">Confirming ends your discussion turn.</p><button id="sealPoll" class="primary" disabled data-do="seal">Confirm suspicion</button></div>')
}
function nominate(id){
 for(const el of modal.querySelectorAll('[data-do^="nominate:"]'))el.setAttribute('aria-pressed',String(el.dataset.do==='nominate:'+id));
 $('sealPoll').disabled=false;
 $('sealPoll').dataset.do='seal:'+id
}
function suspicionReport(final=false){
 const list=E.ids.slice().sort((a,b)=>g.suspicion[b]-g.suspicion[a]);
 const high=g.suspicion[list[0]],tied=g.suspicion[list[1]]===high;
 const names=join(list.map(id=>{
  const n=g.suspicion[id],count=final?g.votes[0].ballots.filter(b=>b.pick===id).length:0;
  return '<div class="meter '+(n===high?'leading':'')+'">'+face(id,36)+'<div><b>'+h(E.name(id))+'</b><div class="pipsVote" aria-hidden="true">'+
   join(E.cast.map((_,i)=>'<i class="'+(i<n?'filled':'')+'"></i>'))+'</div></div><strong>'+n+'</strong>'+(final?'<strong>'+count+'</strong>':'')+'</div>'
 }));
 return '<section class="pollReport">'+(final?'<h3>Suspicion and final votes</h3><p class="muted">First column shows suspicion. Second shows the first accusation ballot.</p>':
 title('Suspicion vote · 7 / 7',tied?'Suspicion is split':'Most suspected')+
 '<p>All seven votes are in. Use the second search to test the leading theory. Everyone is still in play.</p>')+
 names+'</section>'
}
function boardAction(n,next){
 if(g.online&&done())return readyButton();
 const waiting=Exam.pending(g,g.player);
 if(waiting.length)return gold('Reply required ('+waiting.length+')','respond:'+waiting[0].id);
 if(n===1)return gold('Suspicion vote','openpoll');
 if(n===2&&tab==='Suspicion')return gold('Start second search','tab:Search');
 return g.online?readyButton():gold(next,'advance')
}
const phases=['First search','Group discussion','Second search','Final confrontation','Secret ballot'];
function board(){
 const v=E.view(g.s,g.player),n=g.phase-10,searching=n===0||n===2;
 const available=[...(searching?['Search']:[]),...(n?['Statements']:[]),...(g.suspicion?['Suspicion']:[]),...(g.s.case.chapel&&n?['Funeral']:[]),'Evidence','Connections','Dossier'];
 if(!available.includes(tab))tab=available[0];
 const archive=g.s.case.chapel&&n&&n<4&&['Statements','Suspicion'].includes(tab)?'<div class="archiveNote">'+btn('The empty coffin','tab:Funeral','compact')+authored(n===1?'Three funeral records have arrived.':g.s.actors[g.player].funeral?'Your theory is sealed.':'Six records available. Submit a private theory before the final ballot. No actions needed.',n===1?'三份葬礼档案已送达。':g.s.actors[g.player].funeral?'你的推理已密封。':'六份档案已到齐。终局投票前可提交个人推理，不消耗行动。')+'</div>':'';
 const content=archive+(tab==='Funeral'?funeralFile():tab==='Suspicion'?suspicionReport():tab==='Search'?investigation(v):tab==='Dossier'?dossier():tab==='Statements'?hearing(v):tab==='Connections'?WebBoard.sheet():notebook(v));
 const remaining=Round.left(g),log=visibleLog(),news=log.at(-1);
 const next=g.online?'Ready':g.turn+1<g.humans.length?'End turn':n===3?'Open ballot':phases[n+1];
 draw('<header><div class="row between"><small>'+v.identity.name+' · '+phases[n]+' · '+difficulty+'</small>'+(g.online?tableControls():btn('Save & exit','home','compact'))+'</div><div class="row tabs">'+join(available.map(t=>btn(t+(t==='Evidence'?' ('+v.evidence.length+')':''),'tab:'+t,t===tab?'on compact':'compact')))+btn('Quick file','pocket','compact')+btn('Rules','help','compact')+'</div></header><div class="pane">'+content+'</div><footer><div class="news">'+(news?btn(credit(news),'tab:Evidence','newslink'):'<span class="muted">Shared clues will appear here.</span>')+'</div><div class="row between"><strong>'+(searching?remaining+' / '+Round.limits[g.phase]+' searches left':g.online?readyCount():'Turn '+(g.turn+1)+' of '+g.humans.length)+'</strong>'+boardAction(n,next)+'</div></footer>','board play')
}
function curtain(){
 draw(title('Pass the device','Your turn, '+E.name(g.player))+'<p>'+ (g.phase===9?'Private dossier':phases[g.phase-10])+' · Only this player should be looking.</p><div class="actions">'+gold('I’m ready','ready')+'</div>')
}
function nextTurn(pick){Round.advance(g,pick);tab=g.phase===12&&g.suspicion?'Suspicion':g.phase===10||g.phase===12?'Search':'Statements';render()}
function ballot(){
 const options=g.votes.length?g.votes[0].top:E.ids;
 draw(title('Final accusation · '+E.name(g.player),g.votes.length?'A tie. Naturally.':'Who killed '+episodes[episode].victim+'?')+'<p>Choose one suspect. The cast votes using what each person knows. Your choice is final.</p><div class="stack actions">'+join(options.map(x=>'<button data-do="vote:'+x+'">'+face(x)+E.name(x)+'</button>'))+'</div>'+btn('Quick file','pocket','compact')+btn('Connections','web:reveal')+(g.votes.length?'':btn('Review evidence','review')))
}
function results(){
 const {s,player}=g,c=s.case,r=g.votes.at(-1),caught=r.top.length===1&&r.top[0]===c.culprit;
 const outcomes=g.humans.map(id=>{
 const docs=c.evidence.filter(e=>s.publicEvidence.includes(e.id)),exposed=exposedBy(docs,id);
 const source=c.relationships.find(x=>x.b===id)?.a;
 return '<p><b>'+E.name(id)+'</b> · '+(id===c.culprit?(caught?'Caught':'Escaped'):g.votes[0].ballots.find(b=>b.id===id).pick===c.culprit?'Correct accusation':'Incorrect accusation')+(id==='detective'?'':exposed?' · Scandal exposed':' · Secret kept')+(source?' · '+E.name(source)+' · '+(exposedBy(docs,source)?'Confidence broken':'Confidence kept'):'')+'</p>'
 });
 draw(title('Case closed · '+h(c.seed),caught?'The culprit is caught.':'The culprit walks free.')+say('Edgar',caught?'A sound deduction. Ink, return the silverware.':'A fascinating demonstration of collective incompetence.')+storyPage(c,r)+(c.midnight?say(h(c.midnight.title),h(c.midnight.speech)):'')+'<div class="actions">'+gold('Truth board','web:reveal')+'</div><div class="grid"><div><h3>The truth</h3><p>'+E.name(c.culprit)+' killed '+episodes[episode].victim+' in the '+c.deathRoom+' at 9:30 PM. '+c.motive+'</p>'+(c.routes?join(c.routes.map(x=>say(x.title,h(x.text))))+say('A mistaken witness',E.name(c.mistake.witness)+' suspected '+E.name(c.mistake.guess)+'. '+h(c.mistake.report))+join(c.plots.map(x=>say(x.title,h(x.plot.join(' '))))):'<p>The entry code was '+c.codeMap[c.culprit]+'.</p>')+(g.suspicion?suspicionReport(true):'')+'<hr><h3>Player outcomes</h3>'+join(outcomes)+'</div><div>'+join(g.votes.map((vote,i)=>'<h3>'+(i?'Runoff':'Ballots')+'</h3>'+join(vote.ballots.map(b=>'<div>'+E.name(b.id)+' voted for '+E.name(b.pick)+'</div>'))))+'</div></div><hr><details><summary>Everyone’s little secrets</summary>'+join(c.relationships.map(e=>'<p>'+e.description+'</p>'))+'</details><div class="row actions">'+gold('Another case','setup')+btn('Main menu','home')+'</div>','board')
}
function render(){save();if(g.curtain)return curtain();if(g.phase<9)prelude();else if(g.phase===9)draw('<div class="pane">'+dossier()+'</div>'+'<div class="row actions">'+btn('How to play','help')+gold(g.turn+1<g.humans.length?'Pass device':'Start investigation','next')+'</div>','scene file');else if(g.phase<14)board();else if(g.phase===14)ballot();else results()}
document.addEventListener('click',event=>{
 const el=event.target.closest('[data-do]');if(!el)return;
 const [a,b]=el.dataset.do.split(':');
 if(a==='web')return WebBoard.action(b);
 if(onlineAction(a,b))return;
 switch(a){
 case 'home':return home();
 case 'setup':return firstVisit(chapters);
 case 'hosts':return hosts(home);
 case 'hostnext':if(++hostStep<hostLines.length)return hostScene();
 case 'hostskip':write('raven.hosts','seen');return afterHost();
 case 'cases':return chapters();
 case 'episode':episodeMode(b,'Standard');return setup();
 case 'link':return deduction();
 case 'unpin':modal.close();picked=[];break;
 case 'pin':if(picked.includes(b))picked=picked.filter(x=>x!==b);else if(picked.length<4)picked.push(b);else return popup('Four pins already in use. Remove a pin to make space.');tab='Evidence';break;
 case 'settings':return popup(title('Settings','Animations')+btn(still?'Enable snowfall and transitions':'Reduce motion','motion'));
 case 'motion':write('raven.still',still?'no':'yes');motion();modal.close();return;
 case 'close':return modal.close();
 case 'pocket':return popup(compactFile(E.view(g.s,g.player)));
 case 'follow':{
  const e=E.view(g.s,g.player).evidence.find(e=>e.id===b&&e.thread);
  if(e)return questionForm(e.related[1-e.thread.step],b);
  return
 }
 case 'letter':{
  const e=E.view(g.s,g.player).evidence.find(e=>e.id===b);
  if(e)return popup(say(h(e.id)+' · '+h(e.title),h(e.description))+'<p>'+h(e.room)+' · '+h(e.object)+'</p>');
  return
 }
 case 'help':return popup(guide());
 case 'resume':WebBoard.reset();g=Round.upgrade(JSON.parse(read(key)));if(g.pack)registerPack("saved",g.pack,false);episodeMode(g.pack?"saved":g.s.case.episode,g.s.case.level);Round.upgrade(g);Exam.open(E,g);if(g.humans.length>1&&g.phase>=9&&g.phase<15)g.curtain=true;tab='Search';break;
 case 'start':{WebBoard.reset();
 const p=$('role').value;
 const extras=Array.from(document.querySelectorAll('.guest input:checked'),el=>el.value);
 const pool=E.ids.filter(x=>!extras.includes(x));
 const first=p==='random'?(pool[Math.floor(Math.random()*pool.length)]||E.ids[0]):p;
 g=Round.start($('seed').value.trim()||'raven-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(36),first,[...new Set([first,...extras])],difficulty);if(episode!=="wedding"&&casePacks[episode])g.pack=casePacks[episode];picked=[];tab='Search';break}
 case 'ready':g.curtain=false;break;
 case 'skip':g.phase=9;g.curtain=g.humans.length>1;break;
 case 'next':if(g.phase===9)return nextTurn();g.phase++;g.curtain=g.phase===9&&g.humans.length>1;break;
 case 'funeral':{const answers=funeralAnswers();if(!answers)return;Chapel.submit(g,g.player,answers);break}
 case 'tab':if(b==='Connections')WebBoard.enter();tab=b;break;
 case 'room':E.act(g.s,g.player,{type:'move',room:b});g.last=[];g.empty=false;break;
 case 'object':Round.search(g,g.s.actors[g.player].room,b);g.empty=!g.last.length;break;
 case 'hint':g.hint=Round.left(g)?Round.hint(g):'Ink has called it a night. No searches left this round.';break;
 case 'pet':g.hint=['Ink purrs. Edgar looks professionally betrayed.','She places a paw on your sleeve. You may not leave.','Ink offers you a completely unrelated button.'][step++%3];break;
 case 'show':Round.share(g,g.player,b,'all');break;
 case 'send':return popup(title('Private evidence','Show one guest')+'<div class="stack">'+join(E.cast.filter(p=>p.id!==g.player).map(p=>btn(p.name+' · '+g.s.actors[p.id].controller,'deliver:'+b+','+p.id)))+'</div>');
 case 'deliver':{const [id,to]=b.split(',');Round.share(g,g.player,id,to);modal.close();break}
 case 'openpoll':return suspicionBallot();
 case 'nominate':return nominate(b);
 case 'seal':modal.close();return nextTurn(b);
 case 'checkclaim':return questionForm(b);
 case 'respond':return answerForm(b);
 case 'answer':{
  const text=written('replyText');if(!text)return;
  Exam.reply(g,g.player,b,text);modal.close();tab='Statements';break}
 case 'claim':{
 const room=$('claim').value,text=written('words');if(!text)return;
 E.act(g.s,g.player,{type:'testify',subject:g.player,slot:Number($('claimTime').value),room,text});break}
 case 'challenge':{
 const text=written('askText');if(!text)return;
 const q=Exam.ask(E,g,g.player,b,$('proof').value,text);modal.close();render();return challengeReply(q)}
 case 'advance':if(g.phase===11)return suspicionBallot();if(Round.left(g))return popup(title('End your search?',Round.left(g)+' unused searches')+'<p>Unused searches expire when you finish this turn.</p>'+gold('Finish turn','finish'));return nextTurn();
 case 'finish':modal.close();return nextTurn();
 case 'review':return popup(join(E.view(g.s,g.player).evidence.map(e=>'<p><b>'+h(e.title)+'</b> · '+h(e.description)+'</p>'))||'No clues collected.');
 case 'vote':{return nextTurn(b)}
 }
 render()
});
const requested=new URLSearchParams(location.search).get("play");if(casePacks[requested]){episodeMode(requested);setup()}else home();
