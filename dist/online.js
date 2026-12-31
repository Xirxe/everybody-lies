'use strict';
let table=null,seat=null,pending=false,interval,seen=0;
const stash='white-raven-seat-v1';
function deviceId(){
 let id=read('raven.browser');
 if(!id){id=crypto.randomUUID();write('raven.browser',id)}
 return id
}
function onlineMenu(){
 clearInterval(interval);interval=null;table=null;seat=null;
 const last=JSON.parse(read(stash)||'null');
 draw(title('Season one · Online','Join the table')+
 '<p>One screen per guest. Edgar fills empty seats with NPCs.</p>'+
 (last?'<div class="actions">'+btn('Reconnect · '+h(last.code),'reconnect')+'</div>':'')+
 '<label for="nick">Nickname</label><input id="nick" maxlength="22" autocomplete="nickname" placeholder="Your name"><label for="roomPassword">Room password · Optional</label><input type="password" autocomplete="off" maxlength="64" id="roomPassword" placeholder="8–64 characters if protected"><small>For hosting or joining. Send separately from the invite.</small>'+
 '<label for="episode">Host a case</label><select id="episode">'+join(Object.keys(episodes).map(id=>opt(id,episodes[id].title)))+'</select><div id="hostBrief">'+brief('hotel')+'</div>'+levels()+'<div class="row actions">'+gold('Create room','create')+'</div><hr>'+
 '<label for="code">Have a room code?</label><div class="row"><input id="code" placeholder="7 characters" maxlength="7" autocapitalize="characters">'+btn('Join room','join')+'</div><p class="muted">Rooms expire after 24 hours without activity. Keep this browser to reconnect.</p><div class="actions">'+btn('Back','home')+'</div>')
}
function tableControls(){return '<div class="row">'+btn('Table · '+seat.code,'table','compact')+btn('Chat'+(table.messages.length>seen?' •':''),'chatbox','compact')+'</div>'}
function readyCount(){return table.people.filter(p=>p.ready).length+' / '+table.people.length+' ready'}
function done(){return table.people.find(p=>p.role===table.id)?.ready}
function readyButton(){return done()?btn('Waiting · '+readyCount(),'table','compact'):gold('Ready','netready')}
function roster(){
 return '<div class="stack">'+join(E.cast.map(p=>{
 const guest=table.people.find(x=>x.role===p.id);
 return '<div class="row between chair"><div>'+face(p.id)+'<b>'+p.name+'</b><br><span class="muted">'+(guest?h(guest.nick)+(guest.host?' · Host':'')+(guest.ready?' · Ready':''):'NPC')+'</span></div>'+
 (p.id===table.id?'<small>You</small>':guest?table.owner&&table.phase<15?btn('Replace','remove:'+p.id,'compact'):'':!table.phase?btn('Take seat','seat:'+p.id,'compact'):'')+'</div>'
 }))+'</div>'
}
function lobby(){
 draw('<div class="grid"><div>'+title('Online · '+difficulty+' · '+episodes[episode].title,episodes[episode].place)+
 brief(episode)+
 '<div class="talk"><small>Room code</small><h2>'+seat.code+'</h2>'+btn('Copy invite','copy','compact')+'</div>'+
 '<p class="muted">Share the game link and code with friends who have site access. Choose a seat before the host starts.</p><div class="row actions">'+(table.protected?'<small>Password protected</small>':'')+(table.locked?'<small>Lobby locked</small>':'')+(table.owner?btn(table.locked?'Unlock lobby':'Lock lobby','lock')+gold('Start case','launch'):'<p>Waiting for the host to start…</p>')+btn('Chat','chatbox')+btn('Leave','leave')+'</div></div><div><h3>'+table.people.length+' / 7 human players</h3>'+roster()+'</div></div>','board')
}
function chat(){
 seen=table.messages.length;
 return '<div id="messages">'+(join(table.messages.map(m=>'<div class="talk"><small>'+h(m.name)+' · '+E.name(m.role)+'</small><p>'+h(m.text)+'</p></div>'))||'<p>No messages yet.</p>')+'</div>'
}
function showChat(){
 popup(title('Visible to the whole table','Hotel chat')+chat()+'<label for="message">Message</label><input id="message" maxlength="350"><div class="actions">'+gold('Send','say')+'</div>');
 $('message').focus();$('message').onkeydown=e=>{if(e.key==='Enter')sendChat()}
 $('messages').scrollTop=999999;
}
function sendChat(){if($('message').value.trim())callRoom('chat',$('message').value)}
function paintRoom(){
 if(!table.phase)return lobby();
 g=table.game;
 if(g.phase===9)return draw('<div class="pane">'+dossier()+'</div><div class="row actions">'+tableControls()+readyButton()+'</div>','scene file');
 if(g.phase===11&&done())return draw(title('Suspicion vote','Your vote is sealed')+'<p>Waiting for the other players. Everyone will see the totals together.</p><strong>'+readyCount()+'</strong><div class="row actions">'+tableControls()+btn('Review evidence','review')+'</div>');
 if(g.phase<14)return board();
 if(g.phase===14){
  if(done())return draw(title('Secret ballot','Your vote is sealed')+readyCount()+'<div class="actions">'+tableControls()+'</div>');
  ballot();game.firstChild.insertAdjacentHTML('beforeend','<div class="actions">'+tableControls()+'</div>');return
 }
 results()
}
function errorNote(msg){
 if(modal.open){let note=$('dialogError');if(!note){note=document.createElement('p');note.id='dialogError';note.role='alert';modal.prepend(note)}note.textContent=msg;modal.scrollTop=0;return}
 let el=$('errorNote');if(!el){el=document.createElement('div');el.id='errorNote';el.role='alert';document.body.append(el)}
 el.textContent=msg;clearTimeout(errorNote.timer);errorNote.timer=setTimeout(()=>el.remove(),5500)
}
async function callRoom(op,arg,extra={}){
 if(pending){if(op!=='poll')errorNote('Syncing the table. Try again in a moment.');return}
 const epoch=table?.epoch,oldSeat=seat;
 if(op!=='poll')pending=true;
 try{
  const res=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...seat,rules:RULES,epoch,rev:table?.rev,op,arg,...extra}),signal:AbortSignal.timeout(12000)});
  const data=await res.json();
  if(oldSeat!==seat||data.same)return;
  if(data.error){
   if(/no longer|expired/.test(data.error)){write(stash,'');onlineMenu()}
   return errorNote(data.error)
  }
  if(data.left){write(stash,'');modal.close();return onlineMenu()}
  if(data.key){seat={key:data.key,code:data.code};write(stash,JSON.stringify(seat))}
  if(!seat||table&&data.rev<table.rev)return;
  if(!interval||!table){clearInterval(interval);interval=setInterval(()=>{if(seat&&!document.hidden)callRoom('poll')},2200)}
  const changed=epoch!==data.epoch,scroll=document.querySelector('.pane')?.scrollTop||0;
  const inputs=['words','claim','claimTime','past0','past1','past2'].map(id=>[id,$(id)?.value]);
  const focus=document.activeElement?.id,range=focus==='words'?[$('words').selectionStart,$('words').selectionEnd]:null;
  const writing=$('words')?.closest('details')?.open;
  if(data.pack){registerPack("custom",data.pack,false);episodeMode("custom",data.level)}if(!table){WebBoard.reset();episodeMode(data.episode,data.level);picked=[]}table=data;
  if(changed){modal.close();tab=table.phase===12&&data.game?.suspicion?'Suspicion':table.phase%2?'Statements':'Search'}
  if(modal.open&&$('messages')){
   if(op==='chat')$('message').value='';
   $('messages').outerHTML=chat();$('messages').scrollTop=999999;
  }
  const offset=document.querySelector('.webAside')?.scrollTop||0;
  if(op==='board')modal.close();
  paintRoom();
  if(op==='poll'&&document.querySelector('.webAside'))document.querySelector('.webAside').scrollTop=offset;
  if(!changed&&op!=='claim'){
   if(writing&&$('words'))$('words').closest('details').open=true;
   if(document.querySelector('.pane'))document.querySelector('.pane').scrollTop=scroll;
   for(const [id,value] of inputs)if($(id)&&value!==undefined)$(id).value=value;
   if(focus&&$(focus))$(focus).focus({preventScroll:true});if(range&&$('words'))$('words').setSelectionRange(...range)
  }

  if(op==='challenge'||op==='answer'){
   modal.close();const q=op==='answer'?g.s.challenges.find(x=>x.id===arg):g.s.challenges.find(x=>x.key===extra.keyRef&&x.actor===g.player);
   if(q)challengeReply(q)
  }
  if(op==='poll'&&modal.open&&$('sealPoll')&&Exam.pending(g,g.player).length){modal.close();tab='Statements';paintRoom()}
  if(table.phase===15)clearInterval(interval)
 }catch(e){errorNote('Connection interrupted. Reconnect from Play online if needed.')}
 finally{if(op!=='poll')pending=false}
}
function onlineAction(a,b){
 if(a==='online'){firstVisit(onlineMenu);return true}
 if(a==='reconnect'){seat=JSON.parse(read(stash));callRoom('sync');return true}
 if(a==='create'||a==='join'){
  const nick=$('nick').value.trim();
  if(!nick)errorNote('Enter a nickname first.');
  else callRoom(a,null,{nick,password:$('roomPassword').value,device:deviceId(),pack:a==="create"&&$("episode").value!=="wedding"?casePacks[$("episode").value]:undefined,episode:$('episode').value,level:$('level').value,role:a==='create'?'detective':undefined,code:$('code').value.trim().toUpperCase()});
  return true
 }
 if(!table)return false;
 if(a==='home'||a==='setup'){clearInterval(interval);seat=null;table=null;return false}
 const send=(op,arg,extra)=>{callRoom(op,arg,extra);return true};
 switch(a){
 case 'copy':navigator.clipboard.writeText(location.origin+' · Room '+seat.code).then(()=>errorNote('Invitation copied.')).catch(()=>errorNote('Room code '+seat.code));break;
 case 'seat':return send('seat',b);
 case 'lock':return send('lock',!table.locked);
 case 'launch':return send('start');
 case 'chatbox':showChat();break;
 case 'say':sendChat();break;
 case 'table':popup(title('Room '+seat.code,readyCount())+roster()+'<div class="row actions">'+btn('Disconnect','disconnect')+btn('Leave room','leave')+'</div>');break;
 case 'disconnect':modal.close();onlineMenu();break;
 case 'leave':modal.close();popup(title('Leave this room?','Give up your seat')+'<p>You won’t be able to recover this role after leaving.</p>'+btn('Leave permanently','quit'));break;
 case 'quit':return send('leave');
 case 'remove':modal.close();popup(title('Release seat',E.name(b))+(table.phase?'<p>This disconnects the player and hands their seat to an NPC.</p>':'<p>Remove this guest and lock the lobby. Their browser will be blocked from rejoining this room.</p>')+btn('Confirm replacement','replace:'+b));break;
 case 'replace':modal.close();return send('replace',b);
 case 'room':case 'object':case 'hint':return send(a,b);
 case 'show':return send('share',b,{to:'all'});
 case 'deliver':{const [id,to]=b.split(',');modal.close();return send('share',id,{to})}
 case 'claim':{const text=written('words');if(text)send('claim',$('claim').value,{text,slot:Number($('claimTime').value)});break}
 case 'askguest':showChat();$('message').placeholder=E.name(b);break;
 case 'challenge':{const text=written('askText');if(text)send('challenge',b,{text,keyRef:$('proof').value});break}
 case 'answer':{const text=written('replyText');if(text)send('answer',b,{text});break}
 case 'netready':if(Round.left(g))popup(title('Finish searching?',Round.left(g)+' searches left')+'<p>Unused searches expire when you mark yourself ready.</p>'+gold('Finish search','netfinish'));else return send('ready');break;
 case 'netfinish':modal.close();return send('ready');
 case 'seal':modal.close();return send('ready',b);
 case 'funeral':{const answers=funeralAnswers();if(answers)send('funeral',answers);break}
 case 'vote':return send('ready',b);
 default:return false
 }
 return true
}

document.addEventListener('visibilitychange',()=>{if(!document.hidden&&seat&&table?.phase<15)callRoom('poll')});
