'use strict';
// Rows follow the six fixed seat IDs, then the authored secret index for that seat.
// The second pair is a tactic. Never publish it as testimony on the player's behalf.
const scriptsByCase={
 hotel:[
 ['You diverted hotel receipts to fund your escape to Paris.','你把酒店收入转到私人账户，打算逃往巴黎。','Admit you wanted to leave. Keep the source of the money out of it.','承认想离开，别提钱的来路。'],
 ['You changed the marriage agreement to claim the east wing.','你篡改了婚前协议，想拿下东翼。','Describe a property dispute. Let them prove who changed the terms.','只谈房产纠纷，让他们去查谁改了条款。'],
 ['You sold the family sapphires and wore a fake necklace.','你卖了传家蓝宝石，戴的是赝品。','If cornered, explain whose wages the sale paid.','被逼问时，解释卖珠宝是为了给谁发工资。'],
 ['You took hotel cash to settle gambling debts and invented a boiler expense.','你挪用酒店现金还赌债，谎报了锅炉开销。','Concede the gambling. Avoid discussing the boiler.','承认赌博，避开锅炉。'],
 ['You forged your father’s signature to buy a car on credit.','你冒签父亲的名字贷款买车。','Own the extravagance. Ask who actually saw you sign.','承认挥霍，追问谁亲眼见你签字。'],
 ['You promised away a hotel you now know you may never inherit.','你拿可能继承不到的酒店向债主作了担保。','Talk about the will. Leave your creditor out of it.','可以谈遗嘱，别提债主。'],
 ['You removed a birth record to hide Victor’s unacknowledged child.','你藏起出生记录，隐瞒维克托不愿承认的孩子。','Defend the child’s privacy without naming the parent.','维护孩子的隐私，别说出父亲的名字。'],
 ['You kept paying a porter after he lost his job.','你偷偷继续给被辞退的门童发工资。','Explain the sick daughter if the wage book surfaces.','如果工资簿曝光，就解释他女儿的病情。'],
 ['You stole Victor’s sealed reference to protect a maid.','你为保护女仆偷了维克托密封的推荐信。','Question whether Victor wrote fair references.','质疑维克托的评价是否公正。'],
 ['You organised a midnight strike over six weeks of missing pay.','你因六周欠薪组织了午夜罢工。','Admit the wages are overdue. Protect the names on the petition.','承认欠薪，保护请愿书上的人。'],
 ['You ordered your own medal after losing the cooking prize.','你比赛落败后自制了获奖勋章。','Let them mock your vanity. Avoid naming the engraver.','让他们嘲笑你虚荣，别提刻字师傅。'],
 ['You put money into a rival bistro and recruited a colleague.','你投资了竞争餐厅，还挖走同事。','Discuss your ambitions without identifying the property.','谈理想，别说店址。'],
 ['You are Nell Pike. You disappeared with ticket money and changed your name.','你就是内尔·派克。你卷走票款后改了名字。','A stage name is ordinary. Steer the conversation away from the takings.','艺名很平常，别让话题转到票款。'],
 ['You signed two contracts for the same performance dates.','你签下了两份档期冲突的演出合同。','Discuss Vienna as an opportunity. Avoid confirming dates.','把维也纳说成一次机会，别确认日期。'],
 ['You are secretly involved with the pianist Victor fired.','你在和被维克托辞退的钢琴师秘密交往。','Admit you wrote. Keep the contents of the letters private.','承认通信，隐瞒情书内容。'],
 ['You falsified a certificate after missing a dying patient’s appointment.','你没有按约出诊，病人去世后你篡改了证明。','Explain the missed visit before anyone compares the two copies.','在两份证明被比对前，先解释为何没出诊。'],
 ['You passed off a loan to your clinic as a donation.','你把诊所的借款谎报成捐款。','Explain why the clinic needed money. Avoid the repayment date.','解释诊所为何缺钱，避开还款日期。'],
 ['You identified a patient in a private dispute over a diagnosis.','你在质疑诊断的信里泄露了病人身份。','Defend your medical opinion without repeating the name.','为诊断辩护，别再说出姓名。']
 ],
 theatre:[
 ['You used another singer’s recording to win an audition.','你冒用别人的歌声试镜。','Ask who handled the recording before it was played.','追问播放前谁碰过录音。'],
 ['You faked a cancellation to get a critic into your performance.','你伪造停演通知，想让评论家来看你演出。','Admit you wanted a review. Avoid the printer’s bill.','承认想要剧评，避开印刷账单。'],
 ['You took money meant for the chorus to pay for opening night.','你挪用合唱团救济金筹办首演。','Defend the production budget. Avoid comparing ledgers.','为制作预算辩护，避免核对账本。'],
 ['You sold the original robe and dressed the cast in a replica.','你卖掉原版礼袍，换上仿品。','Explain what the apprentices were owed.','解释学徒们被拖欠了多少工资。'],
 ['You sold the film rights behind your coauthor’s back.','你背着合著者出售了电影版权。','Argue over who wrote the ending. Leave out the advance.','争辩结局是谁写的，别提预付款。'],
 ['You invented ticket sales to obtain a bank loan.','你虚报票房来骗取贷款。','Point out that sold seats can still be empty.','提醒大家买了票也可能没来。']
 ],
 wedding:[
 ['You are still married to Kit. Tonight’s wedding cannot legally go ahead.','你和基特的婚姻仍然有效。今晚不能合法结婚。','You expected an annulment. Make Kit explain what happened to it.','你以为婚姻已撤销。让基特解释手续去哪儿了。'],
 ['You are still married to Violet. You hid the bank’s replies from her.','你和薇奥莱特仍是夫妻。你藏起了银行给她的回信。','Explain your rescue plan. Avoid the unsigned annulment.','解释你拯救磨坊的计划，避开没签字的文件。'],
 ['You helped fake your death for insurance money. You came back for your daughter.','你参与假死骗保。你回来是为了女儿。','Make Sebastian’s payout the issue. Explain why you returned.','指出是塞巴斯蒂安拿走了赔款，解释你为何回来。'],
 ['You forged a court seal to keep permanent custody of your grandchild.','你伪造法院印章，想永久保留孙女的监护权。','Talk about the child’s welfare. Avoid the original order.','谈孩子的安危，别提裁定书原件。'],
 ['You pawned the real wedding rings and supplied plated copies.','你典当了真婚戒，交付了镀金仿品。','Explain your father’s care costs if they produce the pawn ticket.','如果当票曝光，解释父亲的护理开支。'],
 ['You secretly sold a funeral photo to the press after promising no copies existed.','你承诺没有副本，却私下把葬礼照片卖给报社。','Admit you took the photograph. Make them prove the second sale.','承认拍照，让他们拿出二次出售的证据。']
 ]
};

function exposedBy(items,id){
 return items.some(e=>['Secret','Motive'].includes(e.kind)&&e.related?.[0]===id)
}
function compactFile(v){
 const d=v.dossier,id=d.id,lead=id==='detective',killer=d.role==='Murderer';
 const index=E.ids.indexOf(id),variant=E.cast[index]?.secrets?.indexOf(d.secret);
 const script=variant>=0&&scriptsByCase[episode]?.[index*(episode==='hotel'?3:1)+variant];
 const time=d.timeline.find(t=>t.slot===3),contact=d.relationships.find(x=>x.a===id)?.b;
 const docs=v.evidence.filter(e=>v.publicEvidence.includes(e.id));
 const danger=exposedBy(docs,id);
 return '<section class="folio"><div class="row">'+face(id,86)+'<div><small>Confidential · '+h(d.role)+'</small><h2>'+h(E.name(id))+'</h2><b>'+h(v.identity.role)+'</b></div></div>'+
 '<p>'+h(episodes[episode].victim)+' · '+h(g.s.case.deathRoom)+' · 9:30 PM</p>'+
 (lead?'<h3>Reconstruct the murder</h3><p>Match a trace to a list. Check corrections before accusing anyone. Two connected letters can explain a lie.</p></section>':
 '<div class="confess"><small>'+(killer?'You committed the murder':'You did not kill anyone')+'</small><h3>'+(script?authored(...script.slice(0,2)):h(d.secret))+'</h3></div>'+
 '<div class="facts"><div><small>Your real location</small><b>9:30 PM · '+h(time.room)+'</b></div><div><small>You confided in</small><b>'+h(E.name(contact))+'</b></div></div>'+
 '<p><small>Possible defense · your choice</small><br>'+(script?authored(...script.slice(2)):'Decide how much to reveal about your meeting.')+'</p>'+
 '<small class="seal '+(danger?'broken':'')+'">'+(danger?'Scandal exposed':'Secret kept')+'</small></section>')
}
function timeRoom(d){return d.timeline.find(t=>t.slot===3).room}
function dossier(){
 const v=E.view(g.s,g.player),d=v.dossier,id=d.id,story=storyFor(id);
 const index=E.cast.find(p=>p.id===id).secrets?.indexOf(d.secret);
 const source=d.relationships.find(x=>x.b===id)?.a;
 const publicClues=v.evidence.filter(x=>v.publicEvidence.includes(x.id));
 const killer=d.role==='Murderer';
 const row=t=>'<p><b>'+t.time+' · '+h(t.room)+'</b><br>'+h(t.description)+'</p>';
 const crime=killer?'<section class="crime"><h3>How you killed them</h3><p>'+h(episodes[episode].victim)+' · 9:30 PM · '+h(g.s.case.deathRoom)+'</p>'+(d.reconstruction?'<p>'+h(d.reconstruction)+'</p><p>'+h(d.reason)+'</p>':'<p>You struck the victim to stop your secret getting out. You left two traces.</p>')+''+join((d.traces||[]).map(t=>'<p>'+h(t)+'</p>'))+'<small>Cover story idea</small><p>Claim you stayed here until the death. Check the register before naming a witness.</p><b>'+h(d.timeline.find(t=>[2,1].includes(t.slot)&&t.room!==timeRoom(d))?.room||Object.keys(E.rooms).find(r=>r!==timeRoom(d)))+'</b></section>':'';
 const threads=join((d.affairs||[]).map(a=>'<div class="thread"><small>'+h(a.title)+'</small><p><b>'+h(a.part)+'</b></p>'+join(a.peers.map(p=>'<p>'+h(p.part)+'</p>'))+'</div>'));
 const opening=d.midnight?say(h(d.midnight.scene),h(d.midnight.description))+say('Edgar',h(d.midnight.hint)):'';
 const file=g.s.case.chapel?say('Edgar',authored('Alice is safe with her governess. After the first search, open Funeral to investigate her mother’s burial. The murder has its own ballot.','爱丽丝由家庭教师照看，平安无事。首轮搜查后打开葬礼档案，调查她母亲的葬礼。谋杀案另行投票。')):'';
 return compactFile(v)+crime+opening+file+WebBoard.cards(v)+'<div class="grid fileBody"><div>'+
 (source?'<h3>Why exposure matters</h3><p>'+story[index+1]+'</p><p>'+h(episodes[episode].victim)+' · '+(d.threatened?'Sent you a written threat. Both the threat and your letter could expose you.':'Knew your secret. Your private letter could expose you.')+'</p>':'')+
 '<h3>Your goals</h3><ul>'+join(d.objectives.map(x=>'<li>'+h(x)+'</li>'))+
 (source?'<li>Protect the guest who trusted you · <b>'+h(E.name(source))+'</b> · '+(exposedBy(publicClues,source)?'Confidence broken':'Confidence kept')+'</li>':'')+'</ul>'+
 '<h3>Your history</h3><p>'+story[0]+'</p></div><div>'+
 (threads?'<h3>Deals you were part of</h3>'+threads:'')+
 join(d.knowledge.filter(w=>!d.affairs||!d.affairs.some(a=>w.text.startsWith(a.title+' — '))).map(w=>say(w.claim?'What you witnessed':'Private knowledge',h(w.text))))+
 '<h3>Your evening</h3>'+join(d.timeline.map(row))+'</div></div>'
}
// Derive the notebook exclusively from the player's projection. No hidden letter IDs.
function threadsFor(v){
 const groups=new Map();
 for(const e of v.evidence)if(e.thread){
  const key=e.thread.title;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(e)
 }
 return [...groups].map(([title,letters])=>{
  letters.sort((a,b)=>a.thread.step-b.thread.step);
  const first=letters[0],bridge=first.related[1-first.thread.step];
  return {title,letters,bridge,parts:[...new Set(letters.flatMap(e=>e.thread.parts))]}
 })
}
function paperTrail(v){
 const groups=threadsFor(v);if(!groups.length)return '';
 return '<h3>Linked letters</h3>'+join(groups.map(({title,letters,bridge,parts})=>{
  const canAsk=Exam.active(g)&&bridge!==g.player&&!(g.online&&(done()||table.people.some(p=>p.role===bridge&&p.ready)));
  const match=canAsk&&Exam.options(E,g,g.player,bridge).find(o=>letters.some(l=>l.id===o.ref));
  const known=letters.length===2,publicCount=letters.filter(e=>v.publicEvidence.includes(e.id)).length;
  return '<section class="thread"><small>'+h(title)+' · '+letters.length+' / 2 · '+publicCount+' <span>Public record</span></small>'+
   '<div class="row">'+face(bridge,44)+'<b>'+(known?'Both letters involve':bridge===g.player?'You connect the letters':'Ask about the other letter')+' · '+h(E.name(bridge))+'</b></div>'+
   join(parts.map(x=>'<p>'+h(x)+'</p>'))+
   (known?'<p class="muted">This connects three guests. It does not prove who killed the victim.</p>':'')+
   (match?btn('Question about this letter','follow:'+match.ref,'primary compact'):'')+
   join(letters.map(e=>btn(e.id+' · '+E.name(e.related[0])+' → '+E.name(e.related[1]),'letter:'+e.id,'compact')))+'</section>'
 }))
}
if(typeof module==='object')module.exports={scriptsByCase,threadsFor,exposedBy};
