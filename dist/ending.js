// Constructed only on the results screen from a completed case and final ballot.
// Keep each paragraph paired so live language changes never reroll the story.
function ending(c,vote,E,victim,tr=x=>x){
 const k=E.name(c.culprit),s=c.dossiers[c.culprit].secret;
 const lines=[],add=(en,zh)=>lines.push([en,zh]);
 const hotel=c.episode==='hotel',stage=c.episode==='theatre',wedding=c.episode==='wedding';
 const openings={
  'The Disinheritance':['Victor had left Julian a pound. The cruellest part was asking him to bring the pen.', '维克托只留给朱利安一英镑。最刻薄的是，他还让朱利安自己带笔。'],
  'The Forgotten Child':['The seventh place belonged to Victor’s eldest child. By breakfast, the papers would have had enough family secrets to fill a week.', '第七张座位卡属于维克托的长子。到早餐时，报社本该拿到够登一周的家丑。'],
  'The Last Winter':['The stranger measuring the windows was the first sign that Victor meant to sell the White Raven. The six place cards were his idea of a reference.', '那个量窗户的陌生人是维克托打算出售白鸦酒店的第一个迹象。六张座位卡，就是他给买家的推荐信。'],
  'The Audit':['Victor kept two sets of books. His plan for midnight was to have six other people sign for them.', '维克托做了两套账。他打算在午夜让另外六个人签字认账。'],
  'The live broadcast':['The little red light was for the radio audience. At the bows, Laurent intended to give the entire city six names and the secrets that went with them.', '小红灯亮着，电台正在直播。谢幕时，洛朗要把六个人的姓名和秘密说给全城听。'],
  'The morning edition':['The critic had left six spaces on the front page. Laurent had promised to fill them before the curtain came down.', '剧评家在头版留了六个位置。洛朗答应落幕前就把它们填满。'],
  'The touring contract':['Six contracts waited for a signature. Laurent was counting on a single speech to turn a company tour into a solo engagement.', '六份巡演合约只等签名。洛朗想凭一篇谢幕词，把剧团巡演变成独角戏。']
 };
 const intro=openings[c.midnight?.title];
 if(c.chapel)add('Three years ago Lenora and Sebastian staged a boating accident to collect the insurance. She watched a coffin full of wet sand go into the ground. He promised to follow in six weeks with baby Alice. He kept the child and the money. A photograph announcing Alice’s new mother finally brought Lenora home.','三年前，莱诺拉和塞巴斯蒂安合谋制造翻船事故骗保。她看着装满湿沙的棺材下葬。他答应六周后带爱丽丝来团聚，却留下了女儿和赔款。直到照片背面传来爱丽丝要有新妈妈的消息，莱诺拉才回了家。');
 else if(intro)add(...intro);
 else if(wedding)add('The first wife wanted a seat in the front row. Sebastian had a more immediate problem. Someone in the wedding party had read the threat he meant to carry out by morning.','第一任妻子想坐在前排。塞巴斯蒂安却有更紧迫的麻烦。婚礼队伍中，有人读到了他打算在天亮前兑现的威胁。');
 else add('The first warning came in writing. By morning, someone’s secret would be out.','九点半的命案发生前，危机早已从一句威胁开始。');
 const stakes=stage?[
  ['One breath before a high note had given away the real singer.','高音前的一次换气，暴露了真正的歌者。'],
  ['The printer’s bill could cost Felix his place in the union.','那张印刷账单足以让费利克斯被工会除名。'],
  ['If the chorus learned who had spent their relief fund, the theatre would close.','合唱团一旦知道谁花了救济金，剧院就得关门。'],
  ['The collector in the audience only had to look at the lining to spot the replica.','台下的收藏家只要看一眼衬里，就能认出仿品。'],
  ['If the studio took back its advance, Iris would lose her home.','片方若追回预付款，艾瑞丝就会失去住所。'],
  ['One call to the bank would bring the loan due.','一个电话打到银行，贷款就会被追回。']
 ][E.ids.indexOf(c.culprit)]:null;
 const cause=k+' knew exactly what '+victim+' would reveal — '+s+'. ';
 const cn=tr(k)+'知道'+tr(victim)+'要揭开的秘密正是「'+tr(s)+'」。';
 const action={
  'The Wrong Hour':['At 9:30, '+k+' struck Victor in the study and turned the mantel clock forward to ten. The switchboard kept better time.', '九点半，'+tr(k)+'在书房袭击维克托，将壁炉钟拨到十点。总机却记下了真正的时间。'],
  'The Last Toast':['At 9:30, '+k+' broke the seal and handed Victor a different drink. He died at the dinner table. The steward had recorded every tray.', '九点半，'+tr(k)+'拆掉封条，把换过的酒递给维克托。他死在餐桌旁。侍者记下了每个托盘的去向。'],
  'The Broken Decanter':['At 9:30, '+k+' struck Victor with the decanter in the conservatory. As he fell, Victor took a piece of his killer’s cuff with him.', '九点半，'+tr(k)+'在温室用醒酒器击倒维克托。他倒下时扯下了凶手的一片袖口。'],
  'The velvet ghost':['the sceptre came down in a sweep of velvet','丝绒一闪，权杖落下'],
  'The silent bell':['the bronze crown fell and one small bell rang in the dark','铜冠落下，黑暗中响起一声脚铃'],
  'The painted moon':['the moon staff struck Laurent, its paint still wet enough to take a glove print','月杖击中洛朗，未干的油漆印下了手套纹路']
 }[c.incident];
 if(action&&stage)add(cause+stakes[0]+' At 9:25 all six masks left. At 9:30 '+k+' returned alone. On Laurent’s death cue, '+action[0]+'. The applause lasted seven minutes.',cn+stakes[1]+'九点二十五分，六人退场。九点半，'+tr(k)+'独自折返。就在洛朗该倒地的那一刻，'+action[1]+'。掌声持续了七分钟。');
 else if(action&&hotel)add(cause+action[0],cn+action[1]);
 else if(c.chapel){
  const plan=c.dossiers[c.culprit].reason;
  add('Neither marriage had ended. Kit had never filed the annulment, and Sebastian knew Lenora was alive. '+plan+' '+cause+'At 9:30 in the chancel, '+k+' '+c.finalAct,'两段婚姻都还有效。基特没办理婚姻撤销手续，塞巴斯蒂安也知道莱诺拉还活着。'+tr(plan)+cn+'九点半，在圣坛，'+tr(k)+tr(c.finalAct))
 }
 else if(wedding)add(cause+'At 9:30, while the others were away from the chancel, '+k+' struck Sebastian. The ribbon stayed in his hand. A stone from the killer’s pin caught in his collar.',cn+'九点半，其他人都不在圣坛。'+tr(k)+'击倒了塞巴斯蒂安。他手里还攥着腕带，衣领上卡着凶手胸针掉落的宝石。');
 else add(cause+'At 9:30, '+k+' caught '+victim+' alone and struck the fatal blow. The last place they were seen together was the '+c.deathRoom+'.',cn+'九点半，两人独处。'+tr(k)+'在'+tr(c.deathRoom)+'杀害了'+tr(victim)+'。');
 if(c.mistake){
  const w=E.name(c.mistake.witness),g=E.name(c.mistake.guess);
  const objects={glass:['glass','杯脚'],gate:['gate','侧门'],cross:['sleeve','袖章'],clock:['portrait ticket','摄影票'],scent:['stationery','信笺'],tray:['tray cord','托盘系绳'],cuff:['torn cuff','袖口碎片'],bell:['bell','脚铃'],glove:['glove print','手套印'],cape:['cape','斗篷'],bead:['mask bead','面具珠子'],pin:['lapel stone','胸针宝石'],ribbon:['wrist ribbon','腕带']};
  const clues=c.routes.map(route=>{
   const e=c.evidence.find(x=>x.link?.zone===route.zone&&x.link.part==='observation');
   const obj=objects[e?.link.how];
   if(!obj)return [route.title,tr(route.title)];
   const v=e.link.value;
   if(e.link.how==='gate')return ['the gate that sounded '+v,tr(v)+'门铃'];
   if(['glass','cross'].includes(e.link.how))return ['the '+obj[0]+' marked with a '+v,tr(v)+obj[1]];
   if(e.link.how==='glove')return ['the glove print patterned with '+v,tr(v)+obj[1]];
   if(e.link.how==='bell')return ['the bell sounding the '+v+' note',tr(v)+obj[1]];
   if(e.link.how==='scent')return ['the scent of '+v+' on the stationery',tr(v)+'香味的信笺'];
   return [(e.link.how==='clock'?'the ticket stamped '+v:'the '+v+' '+obj[0]),tr(v)+obj[1]]
  });
  add(w+' suspected '+g+' on the strength of '+(E.stage?'a familiar movement':'an earlier quarrel')+'. Edgar went back to the records. He traced '+clues[0][0]+' to '+k+', then found the same name again when he checked '+clues[1][0]+'.',
   tr(w)+'凭'+(E.stage?'熟悉的动作':'早先听到的一场争吵')+'怀疑'+tr(g)+'。但两条线索殊途同归。「'+clues[0][1]+'」和「'+clues[1][1]+'」都指向了'+tr(k)+'。')
 }
 const tie=vote.top.length!==1,win=!tie&&vote.top[0]===c.culprit;
 const blamed=tie?'':E.name(vote.top[0]);
 const close=win?['When Edgar read out the vote, '+k+' was caught.','埃德加宣读票数，'+tr(k)+'落网。']:tie?['The final vote split. '+k+' walked free.','最后一轮票数打平。'+tr(k)+'逃过了追究。']:['The room chose '+blamed+'. '+k+' walked free.','众人指认了'+tr(blamed)+'。'+tr(k)+'逃过了追究。'];
 const tail=stage?[' The critic crossed out “inspired” and went home.',' 剧评家划掉“神来之笔”，回家了。']:hotel?[' At midnight, Ink turned the six place cards face down.',' 午夜，墨墨把六张座位卡一一翻了过去。']:wedding?[' At midnight, the organist finally closed the score.',' 午夜，琴师终于合上了乐谱。']:[' Ink sat on the file until the ink dried.',' 墨墨趴在案卷上，等墨迹干透。'];
 add(close[0]+tail[0],close[1]+tail[1]);
 return lines
}
function storyPage(c,vote){
 const lines=ending(c,vote,E,episodes[episode].victim,x=>typeof storyTranslation==='function'?storyTranslation(x):x);
 return '<article class="ending"><h3>'+authored('What really happened','案情还原')+'</h3>'+lines.map(([en,cn])=>'<p>'+authored(en,cn)+'</p>').join('')+(c.chapel?familyEnding(c,vote):'')+'</article>'
}
if(typeof module==='object')module.exports=ending;

// Public archive, separate from searchable objects and the murder deduction.
function funeralFile(){
 const sealed=g.s.actors[g.player].funeral;
 const records=[
 ['1933 · A carriage window','1933 · 马车窗','Dahlia’s funeral print shows Lenora looking out of a hired carriage as the coffin goes into the ground. Her gloved hand is holding the curtain back.','达莉亚的葬礼照片里，棺材正下葬。莱诺拉戴着手套，掀起租来马车的窗帘往外看。'],
 ['The undertaker’s invoice','殡葬账单','“Coffin supplied and sealed by Mr Rook. No preparation of remains.” A delivery slip is pinned to the bill. Six sacks of wet sand, delivered to the Rook boathouse.','“棺木由鲁克先生提供并封好。未处理遗体。”账单附着一张送货单。六袋湿沙，送达鲁克家船屋。'],
 ['Benedict’s receipt','本尼迪克特的收据','Two weeks after the funeral, Sebastian paid to resize Lenora’s ring. The measurement is in her own handwriting.','葬礼两周后，塞巴斯蒂安付钱修改莱诺拉的婚戒。尺寸由她亲手写下。'],
 ['The settlement','保险赔付','The insurer paid Sebastian after the reported boating accident. His account cleared a gambling debt the next morning.','据报翻船事故后，保险公司向塞巴斯蒂安赔款。他的账户次日清偿了一笔赌债。'],
 ['Two unused tickets','两张未使用的船票','The counterfoil lists Sebastian and baby Alice. On the back he wrote, “Sink the boat on Thursday, darling. We’ll join you in six weeks.”','票根写着塞巴斯蒂安和小爱丽丝的名字。背面是他的字：“亲爱的，周四把船弄沉。六周后我们去找你。”'],
 ['The last photograph','最后一张照片','Three years of envelopes, all addressed to Lenora. On the last photograph, in her governess’s hand, a message from Alice, “Papa says I shall have a new mummy on Saturday.” A return ticket to the chapel is folded inside.','整整三年的信封，收件人都是莱诺拉。最后一张照片背面，家庭教师替爱丽丝写道：“爸爸说星期六我就有新妈妈了。”信里夹着回到教堂的车票。']
 ];
 const questions=[
 [['Who was buried?','下葬的是谁？'],['An unknown passenger','身份不明的乘客'],['Nobody. The coffin held wet sand.','没人。棺材里装的是湿沙。'],['Lenora. The visitor is an impostor.','莱诺拉。来客是假冒的。']],
 [['Who planned the disappearance?','谁策划了失踪？'],['Agatha and Dahlia','阿加莎和达莉亚'],['Lenora alone','只有莱诺拉'],['Lenora and Sebastian, for the insurance','莱诺拉和塞巴斯蒂安合谋骗保']],
 [['Why return tonight?','为什么今晚回来？'],['To reclaim Alice before the wedding','在婚礼前找回爱丽丝'],['To collect the wedding bands','来拿婚戒'],['To sell the mill','来卖磨坊']]
 ];
 return '<section class="archive">'+title('Saint Orla’s Chapel','The empty coffin')+
 '<p>'+authored('These records belong to everyone. Solve the funeral separately from the murder. No search actions required.','这些档案全员共享。葬礼与谋杀分别推理，不消耗搜查次数。')+'</p>'+
 '<div class="grid">'+records.slice(0,g.phase===11?3:6).map(([a,b,c,d])=>'<div class="tile"><b>'+authored(a,b)+'</b><p>'+authored(c,d)+'</p></div>').join('')+'</div>'+
 (g.phase===11?'<p>'+authored('Three more records arrive after the suspicion vote.','嫌疑投票后再公布三份档案。')+'</p>':
 (g.online&&done())?'<p>'+authored('You have finished this round.','本轮已结束。')+'</p>':sealed?'<p>'+authored('Theory sealed. Your private result will appear after the verdict.','推理已密封。结案后可查看个人结果。')+'</p>':
 '<h3>'+authored('One private attempt · Optional','个人推理一次 · 可选')+'</h3>'+questions.map(([q,...opts],i)=>'<label for="past'+i+'">'+authored(...q)+'</label><select id="past'+i+'"><option value="">—</option>'+opts.map(([en,zh],j)=>'<option value="'+j+'" data-zh="'+zh+'">'+en+'</option>').join('')+'</select>').join('')+gold('Seal funeral theory','funeral'))+'</section>'
}
function funeralAnswers(){
 const values=[0,1,2].map(i=>$('past'+i).value);
 if(values.includes('')){popup(authored('Choose an answer for all three questions.','请回答全部三个问题。'));return null}
 return values.map(Number)
}
function familyEnding(c,vote){
 const a=g.s.actors[g.player],win=vote.top.length===1&&vote.top[0]===c.culprit;
 const published=c.evidence.filter(e=>g.s.publicEvidence.includes(e.id));
 const known=id=>exposedBy(published,id);
 const result=Chapel.solved(a)?['✦ The Empty Coffin · Solved','✦ 空棺之谜 · 已破解']:a.funeral?['The funeral · Theory missed','葬礼 · 推理有误']:['The funeral · No theory submitted','葬礼 · 未提交推理'];
 const tail=c.culprit==='finch'?win?
 ['At midnight Agatha sat beside Alice. “Did Mummy come home?” she asked. “Yes,” Agatha said. She had promised Lenora she would never again tell the child her mother was dead.','午夜，阿加莎坐在爱丽丝床边。“妈妈回家了吗？”“回来了。”她答应过莱诺拉，再也不告诉孩子妈妈死了。']:
 ['Lenora let the 11:45 train leave without her. When Alice took her hand, she tucked the other one into her pocket. It was still shaking.','莱诺拉没有赶那班十一点四十五分的火车。爱丽丝握住她的手时，她把另一只藏进口袋里。那只手还在发抖。']:
 c.culprit==='hugo'?win?
 ['Agatha asked the constable for one minute. She used it to tell Lenora which lullaby worked, and which verse Alice always insisted she had missed.','阿加莎向警员要了一分钟。她告诉莱诺拉，哪首摇篮曲最管用，爱丽丝又总说她漏唱了哪一段。']:
 ['Agatha tucked Alice in as she had every night for three years. For the first time Lenora sat beside her. Neither woman mentioned what had happened at the altar.','阿加莎像三年来每晚那样替爱丽丝盖好被子。莱诺拉第一次坐在她身边。谁也没有提起祭坛前发生的事。']:
 ['“Grandma said you went to heaven.” Lenora looked at Agatha in the doorway. “Grandma was mistaken,” she said. Agatha nodded. It was the first thing they had agreed on all evening.','“奶奶说你去天堂了。”莱诺拉望向门口的阿加莎。“奶奶弄错了。”阿加莎点了点头。这是她们今晚第一次意见一致。'];
 const extra=known('hugo')?['The forged order went into the evidence bag. Who would raise Alice was still an open question.','伪造的监护令被装进证物袋。谁来抚养爱丽丝仍没有定论。']:
 known('arthur')?['With the second print in the open, Lenora finally knew what her friendship had been worth to Dahlia.','第二张照片公之于众，莱诺拉终于知道这份友谊在达莉亚心里值多少钱。']:
 ['Downstairs, Edgar wondered whether the wedding cake counted as evidence. Ink had already reached a conclusion.','楼下，埃德加还在琢磨婚礼蛋糕算不算证物。墨墨已经有了结论。'];
 return '<h3>'+authored(...result)+'</h3><p>'+authored(...tail)+'</p><p>'+authored(...extra)+'</p>'
}
