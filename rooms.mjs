const E=Engine,R=BaseRound,ids=E.cast.map(x=>x.id);
const check=(ok,msg='Invalid action')=>{if(!ok)throw new Error(msg)};
const token=()=>crypto.randomUUID();
const code=()=>Array.from(crypto.getRandomValues(new Uint8Array(7)),n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('');
function add(r,b){
 check(!r.game,'The investigation has begun. Rejoin from your original browser.');
 const role=b.role||ids.find(id=>!r.seats[id]);
 check(ids.includes(role)&&!r.seats[role],'That seat is taken or the room is full.');
 const nick=String(b.nick||'').trim().slice(0,22);
 check(nick,'Enter a nickname.');
 const seat={key:token(),nick};r.seats[role]=seat;
 return seat.key
}
function domain(ep,pack){
 const E=Engine.create(ep,pack),R=BaseRound.create(E);
 function state(r,id){
 const g=r.game,people=Object.entries(r.seats).map(([role,p])=>({role,nick:p.nick,ready:!!r.done[role],host:p.key===r.owner}));
 const base={episode:r.episode||"hotel",level:r.level||"Standard",id,people,owner:r.seats[id].key===r.owner,messages:r.messages,phase:g?.phase||0,epoch:r.epoch};
 if(pack)base.pack={...pack,cast:pack.cast.map((p,i)=>g&&(ids[i]===id||g.phase===15)?p:{name:p.name,role:p.role,face:p.face})};
 if(!g)return base;
 const v=E.view(g.s,id),end=g.phase===15;
 const actors=Object.fromEntries(ids.map(x=>[x,x===id?g.s.actors[x]:{controller:g.s.actors[x].controller}]));
 const s={actors,posts:g.s.posts||[],register:g.s.register,case:end?g.s.case:{chapel:g.s.case.chapel,episode:r.episode,level:r.level,deathRoom:g.s.case.deathRoom,dossiers:{[id]:v.dossier},evidence:v.evidence},publicEvidence:v.publicEvidence,testimony:v.testimony,challenges:v.challenges,chat:[],revision:v.revision};
 return {...base,game:{online:true,s,player:id,humans:g.humans,phase:g.phase,suspicion:g.suspicion,log:g.log.filter(x=>x.id===id||x.recipient===id||x.recipient==='all'),votes:end?g.votes:g.votes.map(x=>({top:x.top})),...r.screen[id]}}
}
function finish(r){
 const g=r.game;if(!g||g.phase===15||!g.humans.every(id=>r.done[id]))return;
 g.player=g.humans[0];R.agents(g,true);
 if(g.phase===11)R.closePoll(g);
 if(g.phase===14){
  const top=R.vote(g,null,g.votes[0]?.top);
  if(top.length===1||g.votes.length>1)g.phase++;
  g.picks={}
 }else g.phase++;
 if(g.phase===11)R.discuss(g);
 Exam.open(E,g);
 for(const id of g.humans)r.screen[id]={last:[],hint:''};
 r.done={};r.epoch++;
}
function action(r,id,b){
 const {op,arg}=b,g=r.game,owner=r.seats[id].key===r.owner;
 if(op==='seat'){
  check(!g&&ids.includes(arg)&&!r.seats[arg],'Seat unavailable');r.seats[arg]=r.seats[id];delete r.seats[id];return
 }
 if(op==='start'){
  check(owner&&!g);const humans=Object.keys(r.seats);
  r.game=R.start(token(),id,humans,r.level);r.game.phase=9;r.epoch++;
  for(const x of humans)r.screen[x]={last:[],hint:''};return
 }
 if(op==='leave'||op==='replace'){
  const x=op==='leave'?id:arg;
  check((x===id||owner)&&ids.includes(x)&&r.seats[x]);
  delete r.seats[x];if(owner&&x===id)r.owner=Object.values(r.seats)[0]?.key;
  if(g&&g.phase!==15){
   g.humans=Object.keys(r.seats);g.s.actors[x].controller='npc';for(const q of Exam.pending(g,x))Exam.respond(E,g,q);delete g.picks[x];if(g.pollPicks)delete g.pollPicks[x];
   if(g.humans.length)finish(r)
  }
  return
 }
 if(op==='chat'){
  check(typeof arg==='string'&&arg.trim());r.messages.push({name:r.seats[id].nick,role:id,text:arg.trim().slice(0,350)});r.messages=r.messages.slice(-50);return
 }
 check(g&&g.phase<15&&b.epoch===r.epoch,'Phase changed. Please try again.');
 const s=g.s,ui=r.screen[id];g.player=id;
 check(!r.done[id],'You’re ready. Wait for the others.');
 if(op==='ready'){
  check(!Exam.pending(g,id).length,'Answer your questions before moving on.');
  if(g.phase===11)R.suspect(g,id,arg);
  if(g.phase===14){check((g.votes[0]?.top||E.ids).includes(arg));g.picks[id]=arg}
  r.done[id]=true;finish(r);return
 }
 check(g.phase>=10&&g.phase<=13);
 const search=!!R.limits[g.phase];
 switch(op){
 case 'funeral':Chapel.submit(g,id,arg);break;
 case 'board':check(arg&&typeof arg==='object');Ties.update(E,g,id,arg);break;
 case 'room':check(search&&Object.keys(E.rooms).includes(arg));E.act(s,id,{type:'move',room:arg});ui.last=[];ui.empty=false;break;
 case 'object':check(search&&R.search(g,s.actors[id].room,arg),'Search unavailable');ui.last=g.last;ui.empty=!g.last.length;ui.hint='';break;
 case 'hint':check(search);ui.hint=R.left(g)?R.hint(g):'Ink is off duty until the next search.';break;
 case 'share':check(ids.includes(b.to)||b.to==='all');check(g.log.length<400);R.share(g,id,arg,b.to);break;
 case 'claim':check(Exam.active(g)&&[1,2,3].includes(b.slot??3)&&E.ids.includes(id)&&s.testimony.filter(x=>x.human).length<100&&[...Object.keys(E.rooms),'No claim'].includes(arg));E.act(s,id,{type:'testify',slot:b.slot??3,room:arg,subject:id,text:Exam.text(b.text)});break;
 case 'challenge':
  check(!r.done[arg]&&E.ids.includes(arg),'This guest has finished the round.');
  Exam.ask(E,g,id,arg,b.keyRef,b.text);break;
 case 'answer':Exam.reply(g,id,arg,b.text);break;
 default:check(false)
 }
}
return {state,action}}
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
async function api(db,b){
 const now=Date.now(),expiry=now+86400000;
 if(b.op==='create'){
  const pack=b.pack?Packs.clean(b.pack):null;
  const episode=pack?'custom':b.episode==='wedding'?'wedding':b.episode==='theatre'?'theatre':'hotel',level=Season.order.includes(b.level)?b.level:'Standard';
  const {state}=domain(episode,pack);
  const room={episode,pack,level,seats:{},done:{},messages:[],screen:{},epoch:0},c=code();
  room.owner=add(room,b);
  await db.batch([db.prepare('DELETE FROM rooms WHERE expires < ?').bind(now),db.prepare('INSERT INTO rooms VALUES (?,1,?,?)').bind(c,expiry,JSON.stringify(room))]);
  return json({code:c,key:room.owner,rev:1,...state(room,b.role)})
 }
 check(typeof b.code==='string'&&/^[A-Z2-9]{7}$/.test(b.code),'Enter a seven-character room code.');
 for(let i=0;i<12;i++){
  const row=await db.prepare('SELECT revision,state FROM rooms WHERE code=? AND expires>?').bind(b.code,now).first();
  check(row,'Room not found or expired.');
  const r=JSON.parse(row.state),lookup=k=>Object.keys(r.seats).find(x=>r.seats[x].key===k);
  const {action,state}=domain(r.episode,r.pack);let k=b.key,id=lookup(k);
  if(b.op==='join'){k=add(r,b);id=lookup(k)}
  else{
   check(id,'Seat no longer active.');
   if(b.op==='poll'||b.op==='sync')return json(row.revision===b.rev?{same:true}:{rev:row.revision,...state(r,id)});
   action(r,id,b)
  }
  const result=await db.prepare('UPDATE rooms SET state=?,revision=revision+1,expires=? WHERE code=? AND revision=?').bind(JSON.stringify(r),Object.keys(r.seats).length?expiry:0,b.code,row.revision).run();
  if(result.meta.changes)return json(b.op==='leave'?{left:true}:{rev:row.revision+1,...state(r,lookup(k)),...(b.op==='join'?{code:b.code,key:k}:{})})
 }
 return json({error:'Busy table. Please retry.'},409)
}
export default {async fetch(req,env){
 const path=new URL(req.url).pathname;
 if(path==='/api/room'){
  if(req.method!=='POST'||!req.headers.get('content-type')?.includes('application/json'))return json({error:'JSON POST required'},405);
  try{return await api(env.DB,await req.json())}catch(e){return json({error:e.message},400)}
 }
 const file=path==='/'?'/index.html':path==='/lab'?'/lab.html':path;
 if(!Object.hasOwn(files,file))return new Response('Missing page',{status:404});
 const type={js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp',png:'image/png'}[file.split('.').pop()];
 return new Response(Uint8Array.from(atob(files[file]),c=>c.charCodeAt(0)),{headers:{'Content-Type':type+'; charset=utf-8','Cache-Control':file.endsWith('png')?'public,max-age=86400':'no-cache'}})
}};
