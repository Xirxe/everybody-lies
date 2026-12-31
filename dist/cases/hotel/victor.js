// Only the original White Raven episode uses these authored beats.
// English is the stable simulation text. The client also registers the Chinese lines.
const Victor=(()=>{
 const words=new Map();
 function line(en,zh){words.set(en,zh);return en}
 const card=line('Victor Blackwood was a Magnificent Bastard. He invited six people to dinner and wrote a secret on each invitation.','维克托·布莱克伍德是个「了不起的混蛋」。他请了六个人吃晚饭，每张请柬都写着一个秘密。');
 const preview=line('Victor Blackwood was a Magnificent Bastard. He sent six dinner invitations. On the back of each, in his own hand, he wrote a different secret. “At midnight,” he promised, “we’ll read them aloud.” At 9:30 he was dead. Someone had already opened his solicitor’s case.','维克托·布莱克伍德是个「了不起的混蛋」。他送出六封晚宴请柬，亲手在每张背面写下一个不同的秘密。“午夜一到，”他承诺道，“咱们就把它们念出来。”九点半，他死了。律师留下的公文箱已被人打开。');
 const opening=line('Victor Blackwood was a Magnificent Bastard. At eight he asked his guests to turn over their place cards. Each found a secret copied from their invitation.','维克托·布莱克伍德是个「了不起的混蛋」。八点整，他请宾客翻开座位卡。每张卡上都抄着那位客人请柬背面的秘密。');
 const end=line('“At midnight we’ll read them aloud.” Victor raised his glass. Six people kept theirs on the table.','“等到午夜，我们就把它们念出来。”维克托举起了杯子。六位宾客谁也没动。');
 const focus=line('Midnight secrets & missing papers','午夜秘密与失踪文件');
 const plots=[
  [line('The second will','第二份遗嘱'),line('paid a clerk to destroy a draft will','买通书记员销毁遗嘱草稿'),line('hid the draft in a violin case','把草稿藏进小提琴盒'),line('believes the draft is the signed original','误以为草稿是签名原件')],
  [line('The missing page','失踪的书页'),line('bought a page from a parish register','买下教区登记册的一页'),line('copied the names before handing it over','交出之前抄下了姓名'),line('believes those names belong to a second family','认为这些名字属于另一个家庭')],
  [line('The silver service','银餐具'),line('sold the hotel silver to cover unpaid wages','卖掉酒店银器补发工资'),line('substituted plated forks for tonight’s dinner','把晚宴餐叉换成了镀银的'),line('mistook the payment for a bribe','把这笔钱误当作贿款')],
  [line('The midnight edition','午夜特刊'),line('promised a newspaper an exclusive confession','答应向报社独家爆料'),line('has hidden the reporter’s advance','藏起了记者的预付款'),line('thinks the confession concerns a long-lost sibling','以为爆料内容和失散的手足有关')],
  [line('The auction','拍卖会'),line('has secretly sold the victim’s portrait','偷偷卖掉了死者的肖像'),line('hid the original under a dust sheet','把原作藏在防尘布下'),line('paid for a copy, convinced it was genuine','买下赝品，坚信那是真迹')],
  [line('The last train','末班列车'),line('booked two berths under a false name','用化名预订了两个卧铺'),line('is holding the tickets','保管着车票'),line('believes the fare was a hospital payment','以为车费是交给医院的款项')]
 ];
 // Each digit is an eligible secret index in cast order. Every guest can be the culprit.
 const acts=[
  [line('The Disinheritance','剥夺继承权'),line('A black ribbon seals the solicitor’s case. Julian has been asked to bring his own pen.','律师的公文箱系着黑缎带。朱利安被嘱咐自备钢笔。'),
   line('Julian gets one pound. The rest goes to a trust. Before the trustees accept, I shall read them six excellent reasons to dismiss the present household.','朱利安得一英镑。其余交给信托。在受托人签字前，我要宣读六条足以让他们解雇现有班底的理由。'),
   line('The new trustees would receive a copy of every place card.','新的受托人将拿到所有座位卡的副本。'),['12','012','01','01','02','12'],[0,4,5]],
  [line('The Forgotten Child','被遗忘的孩子'),line('There is a seventh guest card. Someone has rubbed out the surname.','桌上多了一张宾客卡，姓氏被人擦掉了。'),
   line('My eldest child is alive. I have invited a journalist to print the birth record and the six stories my guests have paid to keep quiet.','我的长子还活着。我已邀请记者刊登出生记录，还有六位宾客花钱压下的往事。'),
   line('Victor had promised the morning paper all six secrets.','维克托答应把六个秘密全交给晨报。'),['01','12','02','12','02','02'],[1,3,0]],
  [line('The Last Winter','最后一个冬天'),line('The hotel keys have been counted twice. A stranger measured every window before supper.','酒店钥匙已清点两遍。晚餐前有陌生人量了每扇窗。'),
   line('I am selling the White Raven. The buyer wants references. I suggest we start by turning over our place cards.','我要卖掉白鸦酒店。买家想要推荐信。各位不妨先翻开座位卡。'),
   line('The buyer would use the cards to decide who could stay.','买家会根据座位卡决定谁能留下。'),['02','02','12','02','12','01'],[2,4,5]],
  [line('The Audit','查账之夜'),line('Two accountants are expected on the first train. Victor ordered breakfast for one.','两位会计将乘首班车抵达。维克托只订了一份早餐。'),
   line('I have kept two sets of books. At midnight each of you will sign a confession. In the morning the auditors get the copies. I shall keep the originals.','我有两套账本。午夜，你们每人都要签一份自白书。明早审计员拿副本。原件归我。'),
   line('Victor meant to force six signatures before the auditors arrived.','维克托打算在审计员抵达前逼六人签字。'),['012','01','12','12','01','01'],[2,5,3]]
 ];
 const scenes=[
  [line('The Wrong Hour','错点的钟'),line('The study clock reads ten. The switchboard recorded Victor’s last call at 9:30. Check whose clock each witness used.','书房时钟指向十点。总机记录显示维克托最后一次来电是九点半。留意每位证人用的是哪座钟。'),
   line('You struck Victor in the study and advanced the mantel clock. You overlooked the switchboard log.','你在书房袭击了维克托，把壁炉钟拨快，却忘了总机记录。')],
  [line('The Last Toast','最后的祝酒'),line('Victor collapsed at the dinner table. Only one glass on the service tray has a broken seal. Who carried it?','维克托倒在餐桌上。托盘上只有一只杯子的封条破了。谁端过它？'),
   line('You broke the seal on Victor’s glass, switched his drink and handed it to him. The steward kept a record of each tray.','你拆开维克托杯子的封条，调换饮品后递给他。侍者保留了每只托盘的记录。')],
  [line('The Broken Decanter','破碎的醒酒器'),line('In the conservatory, a decanter lies in pieces. A strip of fabric is caught inside the broken handle.','温室里，醒酒器碎了一地。断裂的把手里卡着一小片布料。'),
   line('You struck Victor with the decanter. As he fell, he caught your sleeve. You left part of your cuff behind.','你用醒酒器袭击了维克托。他倒下时抓住了你的衣袖，一小截袖口留在现场。')]
 ];
 function cast(seed,rng){
  const random=rng(seed+'|midnight-v1'),pick=a=>a[Math.floor(random()*a.length)];
  const act=pick(acts),first=pick(act[5]),second=pick(act[5].filter(i=>i!==first));
  return {act,plots:[plots[first],plots[second]],variants:act[4].map(s=>Number(pick(s)))}
 }
 const paper=line('Carbon copy of the midnight speech','午夜演讲复写稿');
 const fragment=line('Inside the empty document case, Ink has found a scrap of carbon paper.','墨墨从空公文箱里翻出一小片复写纸。');
 const sceneFor=room=>scenes[['Owner’s study','Dining room','Conservatory'].indexOf(room)];
 const trays=[
  line('Broken glass seal','破损的杯封'),line('Steward’s tray book','侍者托盘登记册'),line('Gilt edging','金边'),line('A last-minute exchange','临时调换'),
  line('The broken seal on Victor’s glass matches the cord on the tray that brought it. Cord colour','维克托杯上残留的封条与送酒托盘的系绳吻合。绳色'),
  line('Each guest carried one tray. Original cord assignments','每位宾客各端一个托盘。原配系绳'),
  line('The seal has a gilt edge. These guests received gilt seals','封条带金边。领到金边封条的人'),
  line('The steward swapped two cord colours, leaving seals in place','侍者调换了两种系绳，封条没换')
 ];
 const cuffs=[
  line('Snagged silk','勾破的丝绸'),line('Dinner jacket ledger','礼服登记簿'),line('A double seam','双线缝边'),line('The tailor’s apology','裁缝的致歉信'),
  line('A piece of a guest’s cuff is lodged in the broken decanter. Silk colour','碎裂的醒酒器里卡着宾客的袖口碎片。丝绸颜色'),
  line('The hotel dressed all six guests. Original cuff colours','六人都穿了酒店准备的礼服。原定袖口颜色'),
  line('The torn cuff has two rows of stitching. Only these jackets had double seams','袖口碎片上有两行针脚。只有这些人的礼服有双线缝边'),
  line('Two silk colours were exchanged before sewing. The stitching orders stayed the same','缝制前两种丝绸颜色调换了，缝线要求没变')
 ];
 const exchange=line('Check the amendment before using the ledger.','查阅登记簿前请核对更正单。');
 const original=line('The original assignments held.','原定分配未变。');
 const match=line('The corrected records point to','核对记录后指向');
 line('Story','剧情');
 function trail(room){return room==='Dining room'?trays:room==='Conservatory'?cuffs:null}
 function compose(notes,make,a,b,pairs,second,list,twist,standard,killer){
  const parts=[notes[4],a,twist?exchange:original];
  make(0,'observation',parts.join(' · '),{value:a});
  const records=[notes[5],...pairs.map(([colour,ids])=>colour+' — '+list(ids))];
  make(1,'list',records.join(' · '),{pairs});
  if(twist)make(3,'correction',[notes[7],a,b].join(' · '),{swap:[a,b]});
  if(standard)make(2,'detail',[notes[6],list(second)].join(' · '),{members:second});
  return [...parts,...records,...(twist?[notes[7],a,b]:[]),...(standard?[notes[6],list(second)]:[]),match,killer].join(' · ')
 }
 return {trail,compose,card,preview,opening,end,focus,cast,sceneFor,paper,fragment,words}
})();
if(typeof module==='object')module.exports=Victor;
