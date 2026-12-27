'use strict';
const episodes={
 hotel:{title:'The Last Guest',place:'White Raven Hotel',line:'A winter dinner, a dead hotelier and a photograph taken at the wrong hour.',focus:'Timed portraits & stationery',victim:'Victor Blackwood',stars:'★☆☆'},
 theatre:{title:'A Performance to Die For',place:'Grand Aurelia Theatre',line:'Seven minutes of applause. Six masked performers. One death that wasn’t in the script.',focus:'Costume swaps & mistaken identity',victim:'Laurent Marot',stars:'★★☆'}
};
const levelText={
 Casual:'Two clues per trail. Ink points to exact objects. One side story.',
 Standard:'Overlapping groups and three or four clues per trail. Two side stories.',
 Devious:'Four clues per trail, altered records and three side stories. Ink gives only the room and first two letters.'
};
let episode='hotel',difficulty='Standard',picked=[],hostStep=0,afterHost;
function episodeMode(ep,level){
 episode=ep||'hotel';difficulty=level||'Standard';
 E=Engine.create(episode,casePacks[episode]);Round=BaseRound.create(E);
 document.body.classList.toggle('stage',E.stage);document.body.classList.toggle('vows',casePacks[episode]?.base==='wedding')
}
const hostLines=[
 ['The Society of Unsolved Affairs','A word before midnight','A raven in a wine-red waistcoat checks his pocket watch. A black cat checks your pockets.','“Ah, there you are. I was beginning to suspect you’d been murdered. That would have been terribly inconvenient.”'],
 ['Edgar · Master of ceremonies','347 investigations','“My name is Edgar. I have presided over three hundred and forty-seven investigations, with an impeccable record of—”','The cat pushes a ledger off the desk. Under CASES SOLVED, somebody has drawn two columns. The one headed INK is considerably longer.'],
 ['Ink · Assistant detective','One for the cat','“This is Ink. If a trail goes cold, ask her where to search. If she hands you a key, count your fingers.”','Ink drops a brass key at your feet. It bears the same date as a faded photograph on the desk. Forty years ago today.'],
 ['Edgar · Rules of the house','One of you did it','“Everybody has something to hide. Read your dossier, search carefully, and connect the clues in your notebook. You can keep a deduction to yourself.”','“And if your dossier tells you that you’re the murderer, do us the courtesy of looking surprised.”']
];
function hosts(finish){afterHost=finish;hostStep=0;hostScene()}
function hostScene(){
 const [k,t,a,b]=hostLines[hostStep];
 draw(title(k,t)+'<p>'+a+'</p><p class="muted">'+b+'</p><div class="row actions">'+btn('Skip','hostskip')+gold(hostStep===3?'Begin':'Continue','hostnext')+'</div>')
}
function firstVisit(fn){if(read('raven.hosts'))fn();else hosts(fn)}
function levels(){
 return '<label for="level">Difficulty</label><select id="level" onchange="levelChanged(this.value)">'+join(Season.order.map(x=>'<option value="'+x+'" '+(difficulty===x?'selected':'')+'>'+x+'</option>'))+'</select><p class="muted" id="levelText">'+levelText[difficulty]+'</p>'
}
function levelChanged(x){difficulty=x;$('levelText').textContent=levelText[x]}
function chapters(){
 document.body.classList.remove('stage','vows');
 draw(title('Season one · The curtain rises','Choose your case')+'<div class="grid">'+join(Object.entries(episodes).map(([ep,d])=>'<button class="chapter '+(ep==='wedding'?ep:casePacks[ep]?.base||ep)+'" data-do="episode:'+ep+'"><span><small>'+d.place+' · '+d.stars+'</small><b>'+d.title+'</b>'+authored(d.line,casePacks[ep]?.lineZh)+'<em>'+d.focus+'</em></span></button>'))+'</div><div class="row actions">'+btn('Back','home')+btn('Meet Edgar & Ink','hosts')+'</div>','board selection')
}
function storyFor(id){
 const pack=casePacks[episode];
 if(episode==='wedding'&&id==='detective')return [authored('Edgar called you to the chapel after rehearsal. The groom is dead, the ring pillow is empty, and there are two women in the front pew answering to Mrs Rook.','彩排后埃德加请你来到礼拜堂。新郎死了，戒枕空了，前排还有两位自称鲁克太太的女人。')];
 if(pack){const x=pack.cast[E.ids.indexOf(id)];return x?[authored(x.history,x.historyZh),authored(x.stakes,x.stakesZh)]:['You arrived after the incident. Establish the truth.']}
 if(!E.stage)return Stories[id];
 if(id==='detective')return ['The chief usher sent for you after the final bow. By the time you arrived at ten, the cast had changed out of costume. Nobody had left the building.'];
 return Season.theatre[E.ids.indexOf(id)].slice(5,7)
}
function theatreLine(i){
 const p=E.cast[i-3];
 return [
 ['Opening night · 1935','Grand Aurelia Theatre','The last act calls for Laurent Marot to collapse at the feet of six masked figures. At half past nine he falls on cue.','The audience rises. The orchestra plays the curtain call twice. Nobody gets up from the stage.'],
 ['Edgar · Master of ceremonies','Seven minutes later','“A standing ovation for a dead man. I’ve reviewed some dreadful theatre in my time, but this is a first.”','The strike came from one of the six masked figures. Look carefully at what changed between the dress rehearsal and the final scene.'],
 ['Ink · Assistant detective','An expensive thread','Ink sits on a pile of discarded costumes. Her bell is tangled in a strand of gilt thread.','“Do not confuse the costume with the person wearing it,” Edgar says. “I myself am perfectly capable of taking off this waistcoat.”']
 ][i]||[p.role,p.name,'“'+Season.theatre[i-3][7]+'”',p.trait]
}
function pinboard(v){
 const clues=v.evidence.filter(e=>picked.includes(e.id));
 return '<div class="stack"><div class="row between"><h3>Deduction desk · '+clues.length+' / 4</h3>'+btn('Clear','unpin','compact')+'</div><p class="muted">Pin related pieces of evidence below. Compare a physical trace with a list, then account for any changes. Your findings stay on your screen.</p>'+
 (clues.length?'<div class="row">'+join(clues.map(e=>btn('× '+e.title,'pin:'+e.id,'compact selected')))+(clues.length>=2?gold('Connect clues','link'):'')+'</div>':'')+'</div><hr>'
}
function deduction(){
 const selected=E.view(g.s,g.player).evidence.filter(x=>picked.includes(x.id));
 const result=Season.infer(selected);
 let heading='Loose ends',text='Those pieces don’t establish a link yet. Look for a trace and its corresponding list. If something changed, you’ll also need a record of the change.';
 if(result){
  heading=result.complete?'The pieces fit':'A narrower field';
  text='The relevant '+result.how+' entry is '+result.label+'. It matches '+result.group.map(E.name).join(', ')+'. ';
  text+=result.complete?'After comparing every detail, only '+E.name(result.candidates[0])+' fits this trail. Present the supporting clues if you want the others to see why.':'Look for a second physical detail that separates these guests.'
 }else if(selected.length===2&&selected.every(e=>e.title==='Private correspondence')){
  const common=E.cast.filter(p=>selected.every(e=>e.description.includes(p.name)));
  if(common.length){heading='A shared confidence';text=common.map(p=>p.name).join(', ')+' appears in both notes. Compare the promises being made. A scandal can explain a lie without explaining a murder.'}
 }
 popup(title('Private deduction',heading)+'<p>'+h(text)+'</p><div class="actions">'+btn('Clear pins','unpin')+'</div>')
}
