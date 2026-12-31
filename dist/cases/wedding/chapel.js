// Only the built-in chapel uses this story. Creator packs keep their original rules.
const Chapel=(()=>{
 const words=new Map();
 function l(en,zh){words.set(en,zh);return en}
 const plans=[
 [l('The Custody Bargain','监护权交易'),l('Two envelopes bear Alice’s name. Both have a price pencilled on the flap.','两个信封上都写着爱丽丝的名字，封口都用铅笔标了价格。'),
 l('Lenora will pay to see the real guardianship order. Mother will pay twice as much to keep it in my pocket.','莱诺拉会花钱看真正的监护令。母亲会出双倍，让它留在我口袋里。'),
 l('Sebastian meant to sell Alice’s future to the highest bidder.','塞巴斯蒂安打算拿爱丽丝的未来竞价。')],
 [l('The Final Settlement','最后的清算'),l('The groom’s luggage is at the harbour. The bride’s is upstairs.','新郎的行李在码头，新娘的却还在楼上。'),
 l('One berth on the dawn steamer. Transfer the balance of the insurance money overseas. No forwarding address.','订明早轮船的单人舱。把剩下的保险金转到海外。不留转寄地址。'),
 l('Sebastian meant to disappear at dawn with the last of the insurance money.','塞巴斯蒂安打算天亮时带着剩余保险金消失。')],
 [l('The Morning Edition','明日头版'),l('The photographer’s flashbulbs arrived wrapped in a proof of tomorrow’s front page.','摄影师的闪光灯泡包在明日报纸的头版校样里。'),
 l('Print my wife’s signed confession under the photograph. Cut the paragraph about my part. Your readers prefer a grieving husband.','把妻子的认罪书印在照片下。删掉我参与的那段。读者更喜欢悲痛的丈夫。'),
 l('Sebastian meant to pin the whole insurance fraud on Lenora.','塞巴斯蒂安打算把骗保的罪全推给莱诺拉。')],
 [l('The Wedding Contract','婚礼合约'),l('A second fountain pen lies beside the register. Its nib is stained with the bank’s green ink.','登记簿旁还有一支钢笔，笔尖沾着银行专用的绿墨水。'),
 l('Have Violet sign the mill transfer before we exchange vows. The deed stands even if the marriage falls through.','交换誓言前让薇奥莱特签下磨坊转让书。就算婚礼告吹，契约照样有效。'),
 l('Sebastian meant to take the mill before anyone could object.','塞巴斯蒂安想在有人反对之前夺走磨坊。')]
 ];
 // Each route starts from a different observation. The second checks an independent pin imprint.
 const scenes=[
 [l('Until Death Do Us Part','至死方休'),l('At 9:30 Sebastian drank the rehearsal toast and collapsed. The wine in the common jug was clean. Who switched his glass?','九点半，塞巴斯蒂安喝下彩排敬酒后倒下。公用酒壶里的酒是干净的。谁换了他的杯子？'),
 l('You exchanged your poisoned glass for Sebastian’s at the chancel. He grabbed your lapel as he fell.','你在圣坛用下了毒的酒杯换走塞巴斯蒂安的杯子。他倒下时抓住了你的衣襟。'),
 l('switched glasses with Sebastian. He drank from the poisoned one and caught the killer’s lapel as he fell.','与塞巴斯蒂安调换了酒杯。他喝下毒酒，倒下时抓住凶手的衣襟。')],
 [l('For Whom the Bell Tolls','丧钟为谁而鸣'),l('At 9:30 the bells covered a blow from a bronze candlestick. The organist heard a side gate open just before the bells.','九点半，钟声盖住了铜烛台的撞击声。琴师在钟响前听到一扇侧门响了。'),
 l('You used your assigned gate, struck Sebastian with the candlestick and broke your pin when he caught your lapel.','你从指定侧门进来，用烛台击倒塞巴斯蒂安。他抓住你的衣襟，扯坏了胸针。'),
 l('slipped through a side gate and struck Sebastian with the candlestick as the bells rang. His fingers closed on the killer’s pin.','从侧门溜进来，趁钟响用烛台击倒塞巴斯蒂安。他一把抓住了凶手的胸针。')],
 [l('Something Borrowed','借来的旧物'),l('A silver processional cross is missing. A fresh impression in the altar wax matches its base. Who carried it last?','银十字架失踪了。祭坛蜡上的新印痕与底座吻合。最后是谁拿着它？'),
 l('You struck Sebastian with the borrowed silver cross and hid it under the altar cloth. His hand tore at your pin.','你用借来的银十字架击倒塞巴斯蒂安，把它藏在祭坛布下。他扯坏了你的胸针。'),
 l('struck Sebastian with the borrowed silver cross and hid it beneath the altar cloth. A stone from the killer’s pin stayed in his collar.','用借来的银十字架击倒塞巴斯蒂安，把它藏在祭坛布下。他的衣领里留着凶手胸针上的宝石。')]
 ];
 const trails=[
 [[l('lily','百合'),l('ivy','常春藤'),l('thorn','荆棘')],l('The fatal glass','致命酒杯'),l('Toast seating plan','敬酒座次表'),l('A filed rim','打磨过的杯沿'),l('The steward’s correction','侍者更正单'),
 l('The toast photograph shows the killer exchanging their own glass with the groom’s. The poisoned glass bears','敬酒照片中，凶手拿自己的杯子换走新郎的杯子。毒酒杯的杯脚图案为'),l('Stem designs assigned by seat','座位对应的杯脚图案'),l('The poisoned glass has a filed rim. Only these guests received repaired glasses','毒酒杯的杯沿磨过。只有这些人拿到修过的杯子'),l('Two designs traded seats before service. The repair list is final','上酒前两组杯脚图案调换了座位。修补名单为最终版')],
 [[l('one chime','一声'),l('two chimes','两声'),l('three chimes','三声')],l('Before the bells','钟响之前'),l('Gate keys','侧门钥匙'),l('A stopped watch','停摆的怀表'),l('Switched door chimes','换过的门铃'),
 l('At 9:29 the sole visitor entered the chancel through a keyed gate. Its chime sounded','九点二十九分，唯一的来客用钥匙从侧门进入圣坛。门铃响了'),l('Original gate sounds by key holder','每位持钥人对应的原门铃声'),l('The watch broke at 9:30. Only the early shift collected keys before 9:31','怀表在九点半摔坏。九点三十一分前，只有早班人员领过钥匙'),l('Two gates exchanged chimes during repairs. Key holders kept their shifts','修门时两扇门互换了门铃，持钥人的班次不变')],
 [[l('swallow','燕子'),l('hare','野兔'),l('stag','雄鹿')],l('The final exposure','最后一张底片'),l('Procession photograph index','游行照片索引'),l('The second handover','第二次交接'),l('A reversed caption','写反的图注'),
 l('The 9:30 photograph shows the attacker lifting the cross over Sebastian. The embroidery on the sleeve depicts','九点半的照片拍到凶手在塞巴斯蒂安头顶举起十字架。袖章上是'),l('Photo index by sleeve embroidery','执礼人袖章索引'),l('The cross passed to the second procession at 9:20. Only these people carried it afterwards','九点二十分十字架交给第二队，此后只有这些人拿过它'),l('Dahlia reversed two embroidery captions. The procession order was unchanged','达莉亚写反了两组袖章图注。队伍顺序没变')]
 ];
 const paper=l('A page from Sebastian’s pocket diary','塞巴斯蒂安的日记残页');
 const papers=[
 [l('Marriage certificate','结婚证'),l('Violet Wynn and Kit Mercer, married two years ago above a fish shop. No annulment appears in the register.','两年前薇奥莱特和基特在鱼店楼上成婚，登记簿上没有撤销记录。')],
 [l('Intercepted bank letter','截留的银行信件'),l('Kit hid the bank’s reply to Violet inside the unsigned annulment papers. The mill has until Monday.','基特把银行给薇奥莱特的回信藏在没签字的婚姻撤销文件里。磨坊的期限是周一。')],
 [l('The 11:45 ticket','十一点四十五分的车票'),l('An 11:45 ticket for Lenora. Sebastian’s note threatens to blame her alone for the insurance fraud if she stays.','莱诺拉十一点四十五分的车票。塞巴斯蒂安威胁她若留下，就要独自背负骗保罪名。')],
 [l('Guardianship order','监护令'),l('Agatha traced the court seal onto her own order to keep Alice. The original grants only temporary care.','阿加莎临摹法院印章伪造监护令，想留下爱丽丝。原件只允许临时照护。')],
 [l('The pawn ticket','当票'),l('Benedict pawned both gold bands to pay for his father’s care. The chapel received plated copies.','本尼迪克特为父亲的护理费典当两枚金戒指，送到教堂的是镀金仿品。')],
 [l('Editor’s telegram','编辑的电报'),l('Dahlia sold us the second print of Lenora at her funeral. Sebastian bought the negative three years ago.','达莉亚卖给我们一张莱诺拉出席自己葬礼的照片。塞巴斯蒂安三年前买走了底片。')]
 ];
 function cast(seed,rng){
  const r=rng(seed+'|chapel-v1'),i=Math.floor(r()*3);
  return {scene:scenes[i],act:plans[Math.floor(r()*4)],prop:trails[i],how:['glass','gate','cross'][i]}
 }
 function submit(g,id,answers){
  const a=g.s.actors[id];
  if(!g.s.case.chapel||![12,13].includes(g.phase)||!g.humans.includes(id)||!a||a.funeral||!Array.isArray(answers)||answers.length!==3||!answers.every(x=>Number.isInteger(x)&&x>=0&&x<3))throw Error('Invalid funeral theory');
  a.funeral=[...answers];g.s.revision++;
 }
 function solved(a){return a?.funeral?.join() === '1,2,0'}
 return {words,plans,scenes,paper,papers,cast,submit,solved}
})();
if(typeof module==='object')module.exports=Chapel;
