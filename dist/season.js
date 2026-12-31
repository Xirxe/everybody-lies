// One immutable episode definition per engine instance. Seat keys stay stable across rooms.
const Season=(()=>{
const theatre=[
 ['Celeste Fontaine','Leading actress','Star dressing room','Elegant, exacting, suspicious','a stolen audition tape','I played mothers at nineteen and ingénues at thirty. Laurent was the only man who could still make me forget a line.','You took a rival’s audition recording and passed her singing off as yours. Laurent recognized her breath before the high note. A public comparison will end your tour.','He died on my good side. Typical.'],
 ['Felix March','Understudy','Green room','Patient, bitter, quick-witted','a forged casting notice','Three winters in the wings. I know every line, including the cough in Act Two.','You posted a fake cancellation to persuade a critic to review you in place of Laurent. He found the printer’s bill. The union could bar you.','For once, I really would have preferred he finish the scene.'],
 ['Madame Odette','Director','Director’s office','Formidable, loyal, controlling','a missing relief fund','I built this company from a handful of puppeteers and a borrowed horse. Neither has forgiven me.','You spent the chorus relief fund on opening night. Laurent saw both sets of books. A walkout would shut down your theatre.','Seven minutes of applause. We usually get two.'],
 ['Basil Bell','Costume designer','Wardrobe','Meticulous, vain, sentimental','the sale of an original costume','I learned to sew at sea. On a moving deck, you learn to count every pin.','You sold the original coronation robe to pay your apprentices and replaced it with rayon. Laurent noticed the lining. A collector is in the audience tonight.','Nobody touches the collars. I have just pressed them.'],
 ['Iris Sinclair','Playwright','Rehearsal hall','Caustic, observant, proud','a disputed writing credit','I wrote the finale in a railway carriage. Laurent changed the last line and took a bow as coauthor.','You sold the film rights under your name alone. Laurent had a signed agreement giving him half. Losing the advance means losing your home.','The death was in the script. The timing was appalling.'],
 ['Vincent Cross','Patron','Private box','Generous, evasive, ambitious','a fraudulent box office return','My father bought racehorses. I buy standing ovations. The horses were cheaper.','You inflated ticket sales to secure a loan. Laurent counted the empty boxes and kept the ticket stubs. The bank could call in the entire loan.','I paid for a tragedy. I will be requesting a refund.']
];
const venues={'Star dressing room':['Vanity','Hatbox','Music stand'],'Green room':['Sofa','Coat rack','Tea tray'],'Director’s office':['Prompt book','Safe','Calendar','Desk'],Wardrobe:['Costume rail','Mirror','Sewing box'],'Rehearsal hall':['Piano','Chairs','Script shelf'],'Private box':['Opera glasses','Velvet seat','Programme'],Backstage:['Cue lamp','Prop trunk','Callboard','Rope bin'],Lobby:['Tickets','Lost property','Playbills','Clock'],'Main stage':['Footlights','Curtain','Trapdoor','Scenery']};
const order=['Casual','Standard','Devious'];
const types=[
 ['The last train','has booked two berths under a false name','is holding the tickets','believes the money is for a hospital bed'],
 ['The auction','has secretly sold the victim’s portrait','hid the original under a dust sheet','paid for a copy, convinced it was genuine'],
 ['The midnight edition','promised a newspaper an exclusive confession','has hidden the reporter’s advance','thinks the confession concerns a long-lost sibling']
];
function configure(cast){
 return cast.map((p,i)=>{const t=theatre[i];return !t?{...p}:({...p,name:t[0],role:t[1],home:t[2],trait:t[3],secrets:[t[4]],initial:t[0].split(' ').map(w=>w[0]).join('')})})
}
function build(c,ctx){
 const {ids,name,rooms,stage,level,rng}=ctx,random=rng(c.seed+'-season-'+stage+level);
 const pick=a=>a[Math.floor(random()*a.length)],mix=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
 const hard=order.indexOf(level),killer=c.culprit,others=mix(ids.filter(x=>x!==killer));
 const crime=c.events.find(e=>e.slot===3&&e.actors.includes('victor'));
 const {book,scenario}=ctx;
 const chapel=ctx.episode==='wedding';
 if(chapel)c.chapel=true;
 if(scenario){
  const [title,hint,speech,reason]=scenario.act;
  const [scene,description,reconstruction]=scenario.scene||book.sceneFor(c.deathRoom);
  if(stage){
   const exit={id:'exit',slot:2.5,time:'9:25 PM',room:'Main stage',actors:[...ids,'victor'],description:book.exit};
   c.events.splice(c.events.findIndex(e=>e.slot===3),0,exit);
   for(const id of ids){
    const timeline=c.dossiers[id].timeline;
    const {actors,...entry}=exit;
    timeline.splice(timeline.findIndex(e=>e.slot===3),0,entry);
   }
  }
  c.midnight={title,speech};
  c.incident=scene;
  if(chapel)c.finalAct=scenario.scene[3];
  crime.description=name(killer)+' · '+scene;
  for(const dossier of Object.values(c.dossiers))dossier.midnight={scene,description,hint};
  const d=c.dossiers[killer];
  d.timeline.find(t=>t.slot===3).description=reconstruction;
  d.reconstruction=reconstruction;
  d.reason=reason;
 }
 const wedding=ctx.pack?.base==='wedding';
 const victim=ctx.pack?ctx.pack.victim:stage?'Laurent':'Victor';
 c.episode=ctx.pack?ctx.episode:stage?'theatre':'hotel';c.level=level;
 c.evidence=c.evidence.filter(e=>e.kind==='Secret');
 const free=mix(Object.entries(rooms).flatMap(([r,objects])=>objects.map(o=>[r,o]))).filter(([r,o])=>!c.evidence.some(e=>e.room===r&&e.object===o));
 function place(title,description,kind,link,prefer=[],event=crime.id,related=[]){
  const ix=free.findIndex(([r])=>prefer.includes(r));
  const [room,object]=free.splice(Math.max(0,ix),1)[0];
  const e={room,object,title,description,kind,eventId:event,facts:[],related,link};c.evidence.push(e);return e
 }
 const list=xs=>xs.map(name).join(', ');
 c.routes=[];c.plots=[];
 if(chapel)for(const e of c.evidence){
  const [title,text]=book.papers[ids.indexOf(e.related[0])];
  e.title=title;e.description=text+' · '+e.description;
 }
 // Each of two independent trails uses an observation, a roster, and optional corrections.
 for(let path=0;path<2;path++){
  const [decoy,x,y,z,w]=mix(others);
  const group=mix([killer,x,y]),second=mix([killer,z,w]);
  const prop=!path&&scenario?.prop;
  const notes=!path&&!stage&&!chapel&&book?.trail(c.deathRoom);
  const [a,b,d]=mix(prop?prop[0]:notes?['crimson','indigo','ivory']:wedding?(path?['pearl','jet','coral']:['crimson','indigo','ivory']):path?stage?['pearl','jet','coral']:['cedar','rose','mint']:stage?['crimson','indigo','ivory']:['8:10','8:20','8:40']);
  const values=[a,b,d],zone=path?'trace':'sighting';
  const how=prop&&chapel?scenario.how:prop?(a==='low'||a==='middle'||a==='high'?'bell':'glove'):notes?(c.deathRoom==='Dining room'?'tray':'cuff'):wedding?(path?'pin':'ribbon'):stage?(path?'bead':'cape'):(path?'scent':'clock');
  const preferred=ctx.pack?[path?ctx.pack.rooms[7].name:c.deathRoom]:stage?(path?['Wardrobe','Green room']:['Main stage','Backstage']):(path?['Lounge','Dining room']:[c.deathRoom,'Lobby']);
  const mark=wedding?(path?'a gold clasp':'a silver hem'):path?(stage?'a gold clasp':'a square seal'):(stage?'a silver hem':'a blue stamp');
  const labels=prop?prop.slice(1,5):notes|| (wedding?(path?['A loose stone','Lapel pin ledger','Clasp imprint','The jeweller’s amendment']:['A knot in the veil','Ribbon orders','A scrap of trim','The bridesmaid’s note']):stage?(path?['A broken thread','Mask fittings','Clasp imprint','Emergency repairs']:['A flash of velvet','Costume assignments','A scrap of trim','The quick change']):(path?['Perfumed blotter','Stationery order','Wax impression','A packing error']:['The wrong hour','Timed portraits','A blue impression','Clockmaker’s bill']));
  const offset=Number(b.split(':')[1])-30;
  const standard=hard>0,twist=hard===2||(stage&&!path&&standard);

  // A and B were swapped, or the displayed time must be corrected.
  const groups=standard?[group,mix([decoy,z,w]),[]]:[[killer],[decoy,x],[y,z,w]];
  const pairs=(twist?[b,a,d]:values).map((val,i)=>[val,groups[i]]).filter(([,g])=>g.length);
  const roster=joinPairs(mix(pairs),list);
  const observed=how==='clock'?(twist?'8:30':a):a;
  const obs={
   ribbon:victim+' caught a strip of '+a+' ribbon in his fist as the attacker struck. Each guest wore a wrist ribbon.',
   pin:'A '+a+' stone from the attacker’s lapel pin was embedded in the victim’s collar. Each guest wore one pin.',
   clock:'The attacker dropped a portrait ticket stamped '+observed+'. The photographer used the lobby clock. The sitting list uses station time.',
   scent:scenario?'A torn envelope caught in Victor’s hand smells of '+a+'. Each guest carried one personalised stationery set.':'A blotter caught in the attacker’s glove smells of '+a+'. Each guest carried one personalised stationery set.',
   cape:'The masked figure who struck '+victim+' wore a cape in '+a+'. From the stalls, the usher could see the fabric but no face.',
   bead:'A bead of '+a+' colour came loose from the attacker’s mask during the struggle. Everyone wore a mask for the finale.'
  }[how];
  const correction={ribbon:'The '+a+' and '+b+' groups traded ribbons before rehearsal. They kept their own detachable hems.',pin:'The jeweller exchanged the '+a+' and '+b+' stones after the fitting. The clasps stayed with their owners.',clock:'At portrait time the lobby clock ran '+Math.abs(offset)+' minutes '+(offset>0?'slow':'fast')+' against station time.',scent:'The '+a+' and '+b+' scent labels were reversed before delivery. The order lists the original labels.',cape:'For the finale the '+a+' and '+b+' groups exchanged capes. Each performer kept their own hem trim.',bead:'The '+a+' and '+b+' beads were switched between masks after fitting. Clasps stayed in place.'}[how];
  const rosterLead={pin:'Original lapel stones',ribbon:'Original wrist ribbons',clock:'Portrait sitting list, station time',scent:'Original scent labels',cape:'Dress rehearsal cape colours',bead:'Original mask beads'}[how];
  const required=['observation','list',...(twist?['correction']:[]),...(standard?['detail']:[])];
  const make=(n,part,desc,data)=>place(labels[n],desc,'Trail',{zone,part,required,how,...data},preferred);
  if(prop){
   const composer=typeof module==='object'?require('./aurelia'):Aurelia;
   const text=composer.trail(prop,make,a,b,mix(pairs),second,list,twist,standard,name(killer));
   c.routes.push({zone,title:labels[0],text});
  }else if(notes){
   const text=book.compose(notes,make,a,b,mix(pairs),second,list,twist,standard,name(killer));
   c.routes.push({zone,title:labels[0],text});
  }else{
  make(0,'observation',obs+(twist?' There was a discrepancy in the records.':how==='clock'?' The two clocks agreed.':' The original assignments held.'),{value:observed});
  make(1,'list',rosterLead+' — '+roster+'.',{pairs});
  if(twist)make(3,'correction',correction,how==='clock'?{offset}:{swap:[a,b]});
  if(standard)make(2,'detail','The attacker’s '+({pin:'pin',ribbon:'ribbon',clock:'ticket',cape:'cape',bead:'mask',scent:'envelope'}[how])+' had '+mark+'. Only these people received that detail — '+list(second)+'.',{members:second});
  const text=obs+' '+(twist?correction+' ':'')+'The '+(twist?b:a)+' entry covers '+list(groups[0])+'. '+(standard?'Cross-check '+mark+' against '+list(second)+'. ':'')+'Only '+name(killer)+' fits.';
  c.routes.push({zone,title:labels[0],text});
  }
  if(!path){
   const guess=twist?decoy:x,witness=pick(others.filter(id=>id!==guess));
   const report=stage&&scenario?book.heard+' · '+name(guess):stage?'The usher described a cape in '+a+'. I thought it was '+name(guess)+' because of the way they moved. I never saw a face.':'I heard '+name(guess)+' quarrelling with '+victim+' earlier. I assumed they were still together at half past nine.';
   c.dossiers[witness].belief={text:report,guess};
   c.dossiers[witness].knowledge.push({text:'My suspicion, unverified — '+report});
   c.mistake={witness,guess,report};
  }
 }
 // Each plot connects two consecutive confidential meetings with the intermediary at both.
 const chain=c.relationships,plots=scenario?.plots||mix(wedding?ctx.weddingPlots:types);
 for(let i=0;i<Math.min(hard+1,2);i++){
  const [title,...roles]=plots[i],start=i*3,people=[chain[start].a,chain[start].b,chain[(start+1)%6].b];
  const plot=people.map((id,j)=>name(id)+' '+roles[j]+'.');
  c.plots.push({title,plot,people});
  for(let j=0;j<3;j++){
   const d=c.dossiers[people[j]];
   // A participant knows only what was discussed at their own meetings.
   d.affairs??=[];
   const peers=j===1?[0,2]:[1];
   d.affairs.push({title,part:plot[j],peers:peers.map(k=>({id:people[k],part:plot[k]}))});
   d.knowledge.push({text:title+' — '+[j,...peers].map(k=>plot[k]).join(' ')});
  }
  for(let j=0;j<2;j++){
   const e=c.evidence[start+j];
   e.thread={title,step:j,parts:plot.slice(j,j+2)};
   e.description+=(chapel?' · ':' ')+plot[j]+' '+plot[j+1];chain[start+j].description+=' '+plot[j]+' '+plot[j+1]
  }
 }
 // Several credible threats prevent the motive document from functioning as a confession.
 for(const id of mix([killer,...others.slice(0,hard+1)])){
  c.dossiers[id].threatened=true;
  place('Sealed ultimatum',victim+' wrote to '+name(id)+' about '+c.dossiers[id].secret+'. “By morning everyone will know.”','Motive',null,[],crime.id,[id]);
 }
 for(const id of (scenario?mix(others.slice(1)):others).slice(0,3-hard)){
  const event=c.events.find(e=>e.slot===3&&e.actors.includes(id));
  place('Time-stamped photograph',wedding?'A rehearsal photo taken at 9:30 PM shows '+name(id)+' here — '+event.room+'.':'At 9:30 PM the mirror in the '+event.room+' caught '+name(id)+' in the frame.','Alibi',null,[event.room],event.id,[id]).facts.push({type:'location',slot:3,subject:id,room:event.room})
 }
 if(chapel)place(book.paper,c.midnight.speech,'Story',null,['Vestry','Family pew'],c.events[0].id);
 if(wedding)place('A tiny tooth mark','Ink spits a plated band into the collection plate. The engraving reads V + S. A counterfeit ring proves a fraud, not a murder.','Flavor',null,[],c.events[0].id);
 else if(scenario)place(book.paper,c.midnight.speech,'Story',null,stage?['Director’s office','Private box']:['Owner’s study','Lobby'],c.events[0].id);
 else place('A curious photograph','A raven in a waistcoat. On the reverse, a date forty years ago and a small black paw print.','Flavor',null,[],c.events[0].id);
 c.evidence=mix(c.evidence);c.evidence.forEach((e,i)=>e.id='E'+String(i+1).padStart(2,'0'));
 // Only the killer remembers these observations. Never include roster solutions.
 c.dossiers[killer].traces=c.evidence.filter(e=>e.link?.part==='observation').map(e=>e.description);
 delete c.codeMap;return (typeof module==='object'?require('./ties'):Ties).bind(c,rng)
}
function joinPairs(pairs,list){return pairs.map(([key,g])=>key+' — '+list(g)).join(' · ')}
function infer(items){
 const links=items.map(e=>e.link).filter(Boolean);
 if(links.length!==items.length||!links.length||new Set(links.map(x=>x.zone)).size!==1)return null;
 const parts=Object.fromEntries(links.map(x=>[x.part,x]));
 if(!parts.list||!parts.observation)return null;
 const {how,required}=links[0];
 if(required.includes('correction')&&!parts.correction)return null;
 let label=parts.observation.value;
 const fix=parts.correction;
 if(fix)label=fix.swap?fix.swap.find(x=>x!==label):'8:'+String(+label.split(':')[1]+fix.offset).padStart(2,'0');
 const group=parts.list.pairs.find(p=>p[0]===label)?.[1]||[];
 const candidates=group.filter(id=>!parts.detail||parts.detail.members.includes(id));
 return {label,how,candidates,group,complete:required.every(x=>parts[x])}
}
return {order,theatre,venues,configure,build,infer}
})();
if(typeof module==='object')module.exports=Season;
