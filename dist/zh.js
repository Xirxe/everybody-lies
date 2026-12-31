let storyTranslation;
// Display-only localization. Original text and all action values stay in the engine language.
(()=>{
const words=new Map();
function pairs(s){for(const line of s.trim().split('\n')){const [a,b]=line.split('|');if(b)words.set(a,b)}}
pairs(`
Room password · Optional|房间密码 · 可选
8–64 characters if protected|若有密码，输入 8–64 个字符
For hosting or joining. Send separately from the invite.|创建或加入房间时使用。请与邀请链接分开发送。
Password protected|已设密码
Lobby locked|大厅已锁定
Lock lobby|锁定大厅
Unlock lobby|解锁大厅
The host has locked this room.|房主已锁定房间。
Check the room password.|请核对房间密码。
Use a room password of 8 to 64 characters.|请使用 8 至 64 个字符的房间密码。
Remove this guest and lock the lobby. Their browser will be blocked from rejoining this room.|移除来宾并锁定大厅。此浏览器将无法重新加入该房间。
This browser cannot rejoin this room.|此浏览器无法重新加入该房间。
Game updated. Reload this page.|游戏已更新，请刷新页面。
This room uses older rules. Start a new room.|房间规则已过期，请创建新房间。
Too many room attempts. Wait a minute.|操作过于频繁，请稍候一分钟。
Please slow down.|请稍后再试。
Venue map|场景地图
A murder mystery|推理悬疑游戏
Play online|联机游戏
Solo game|单人游戏
Resume local save|继续本地存档
Meet Edgar & Ink|认识埃德加和墨墨
How to Play|玩法说明
How to play|玩法说明
Case Laboratory|案件实验室
Case Creator|案件工坊
Settings|设置
Animations|动画
Enable snowfall and transitions|开启飘雪和过场动画
Reduce motion|减少动态效果
Close|关闭
Skip|跳过
Begin|开始
Continue|继续
Back|返回
Season one|第一季
The curtain rises|大幕拉开
Choose your case|选择案件
White Raven Hotel|白鸦酒店
Grand Aurelia Theatre|奥蕾莉亚大剧院
The Last Guest|最后的客人
A Performance to Die For|致命演出
A winter dinner, a dead hotelier and a photograph taken at the wrong hour.|冬日的晚宴、死去的酒店老板，还有一张时间不对的照片。
Seven minutes of applause. Six masked performers. One death that wasn’t in the script.|七分钟的掌声，六名戴面具的演员，一场剧本之外的死亡。
Timed portraits & stationery|定时肖像与信笺
Costume swaps & mistaken identity|戏服调换与身份误认
Solo play|单人游戏
Victim|死者
Six suspects|六名嫌疑人
Difficulty|难度
Casual|轻松
Standard|标准
Devious|烧脑
Your role|你的角色
Random suspect|随机嫌疑人
Random|随机
Case seed|案件种子
optional|可选
Leave blank for a fresh mystery|留空以随机生成案件
Unclaimed roles become NPCs. Starting replaces your local save.|未选角色由电脑扮演。开始游戏会覆盖本地存档。
Cases|案件列表
Check in|进入案件
The Detective|侦探
Detective|侦探
Investigator|侦探
Murderer|凶手
Innocent|无辜者
Confidential|机密档案
Your scandal|你的丑闻
Your history|身世背景
Who knows?|谁知道这件事？
Your goals|你的目标
Private knowledge|你掌握的情报
Your evening|当晚行踪
Identify the responsible party|找出真凶
Establish the motive|查明动机
Protect your private secret|守住自己的秘密
Avoid conviction|逃脱指控
Keep your secret out of the public record|避免秘密被公开
You arrived after the incident. Establish the truth.|你在案发后赶到现场，请查明真相。
Skip to dossier|跳到角色档案
Open dossier|打开档案
Start investigation|开始调查
Save & exit|保存并退出
First search|第一轮搜证
Second search|第二轮搜证
Group discussion|集中讨论
Final confrontation|最终质询
Search|搜证
Dossier|档案
Evidence|证据
Statements|证词
Rules|规则
Your portrait marks your room · Filled dots track searches|头像显示你的位置，实心圆点表示已搜索的数量
Ask Ink|向墨墨求助
Pet Ink|摸摸墨墨
Edgar|埃德加
Ink|墨墨
Ink watches you from atop an expensive vase. The vase looks nervous.|墨墨蹲在昂贵的花瓶上盯着你。花瓶看起来很紧张。
Each new furnishing costs one search. Revisits are free.|每查一处新地点消耗一次搜证机会，回看免费。
You have discovered dust. Please leave it where you found it.|恭喜你发现了灰尘。请放回原处。
Shared clues will appear here.|共享线索会出现在这里。
No searches left. Review your evidence or end your turn.|搜证次数已用完。请查看证据或结束回合。
Ink has called it a night. No searches left this round.|墨墨下班了。本轮搜证次数已用完。
Ink curls up on the complete file.|墨墨蜷在完整的卷宗上睡着了。
Ink purrs. Edgar looks professionally betrayed.|墨墨舒服地打起呼噜。埃德加觉得自己遭到了职业背叛。
She places a paw on your sleeve. You may not leave.|她用爪子按住你的袖子。你现在不许走。
Ink offers you a completely unrelated button.|墨墨送你一枚与本案毫无关系的纽扣。
Pin clue|钉住线索
Unpin|取消固定
Present to all|向全员出示
Share privately|私下分享
Public record|公开证据
Private evidence|私密证据
Show one guest|选择分享对象
Deduction desk|推理台
Clear|清空
Clear pins|清空固定线索
Connect clues|关联线索
Private deduction|个人推理
Loose ends|尚无线索关联
A narrower field|范围缩小了
The pieces fit|证据吻合
A shared confidence|共同的秘密
No evidence yet.|暂无证据。
No clues collected.|尚未收集到线索。
Sharing history|分享记录
Pin related pieces of evidence below. Compare a physical trace with a list, then account for any changes. Your findings stay on your screen.|在下方固定相关证据。将现场痕迹与名单对照，再考虑有无改动。只有你能看到推理结果。
Those pieces don’t establish a link yet. Look for a trace and its corresponding list. If something changed, you’ll also need a record of the change.|这些线索还无法关联。请寻找现场痕迹和对应名单。如有变动，还需找出变动记录。
End your search?|结束搜证？
Unused searches expire when you finish this turn.|结束回合后，剩余搜证次数将作废。
Finish turn|结束回合
On the record|笔录
Your testimony|你的证词
Ask a guest to explain their alibi. Present a presence record to challenge a claim.|要求嫌疑人解释不在场证明。可出示位置记录质疑证词。
Your public location claim|你公开声称的地点
No claim|拒绝回答
Your words|你的发言
Give testimony|发表证词
Evidence to present|要出示的证据
Challenges make the selected clue public.|提出质疑将公开所选线索。
Guest statements|嫌疑人证词
Ask this player directly|请直接询问这位玩家
Challenge|质疑
Earlier that evening|当晚早些时候
Evidence presented|已出示证据
No direct location comparison|无法直接核对地点
Corroborated location|地点吻合
Conflicting location claim|地点存在矛盾
A contradiction establishes a problem with the story. You still have to decide why.|矛盾说明证词有问题，但为什么说谎还得你自己判断。
Open ballot|开始投票
Secret ballot|秘密投票
A tie. Naturally.|果然，平票。
Choose one suspect. The cast votes using what each person knows. Your choice is final.|选择一名嫌疑人。各人根据已知信息投票。投票后不可更改。
Review evidence|回顾证据
Case closed|结案
The culprit is caught.|真凶落网。
The culprit walks free.|真凶逍遥法外。
A sound deduction. Ink, return the silverware.|推理得不错。墨墨，把银餐具还回去。
A fascinating demonstration of collective incompetence.|精彩绝伦的集体失误。
The truth|案件真相
A mistaken witness|看走眼的证人
Player outcomes|玩家结局
Runoff|加赛投票
Ballots|投票结果
Caught|落网
Escaped|逃脱
Correct first vote|首轮投票正确
Incorrect first vote|首轮投票错误
Scandal exposed|丑闻曝光
Secret kept|守住秘密
Everyone’s little secrets|每个人的小秘密
Another case|再来一局
Main menu|主菜单
Online|联机
Join the table|加入牌桌
One screen per guest. Edgar fills empty seats with NPCs.|每位玩家使用自己的屏幕。埃德加会安排电脑角色补位。
Nickname|昵称
Your name|你的名字
Host a case|选择要主持的案件
Create room|创建房间
Have a room code?|已有房间码？
7 characters|七位房间码
Join room|加入房间
Rooms expire after 24 hours without activity. Keep this browser to reconnect.|房间闲置二十四小时后失效。请用同一浏览器重连。
Room code|房间码
Copy invite|复制邀请
Share the game link and code with friends who have site access. Choose a seat before the host starts.|将游戏链接和房间码发给有访问权限的朋友。房主开始前请选好座位。
Start case|开始案件
Waiting for the host to start…|等待房主开始…
Chat|聊天
Leave|离开
You|你
Replace|替换
Take seat|入座
Ready|准备好了
Waiting|等待中
Table|牌桌
Host|房主
Reconnect|重新连接
Visible to the whole table|全员可见
Hotel chat|房间聊天
Message|消息
Send|发送
Disconnect|暂时断开
Leave room|离开房间
Leave this room?|离开房间？
Give up your seat|放弃座位
You won’t be able to recover this role after leaving.|离开后将无法恢复角色。
Leave permanently|确认离开
Finish searching?|结束搜证？
Unused searches expire when you mark yourself ready.|准备后剩余搜证机会作废。
Finish search|结束搜证
Your vote is sealed|已投票
Enter a nickname first.|请先填写昵称。
Room not found or expired.|房间不存在或已过期。
Invitation copied.|邀请已复制。
Enter a seven-character room code.|请输入七位房间码。
Edgar’s briefing|埃德加的说明
Everyone has something to hide.|人人有鬼。
`);
function aligned(keys,values){const arr=values.split('|');keys.forEach((x,i)=>{if(arr[i])words.set(x,arr[i])})}
aligned(Object.values(levelText),'两条线索链各需两件证据。墨墨会指出具体物件。含一条支线。|名单交叉重叠，每条线索链需三至四件证据。含两条支线。|每条线索链需四件证据，记录有改动。墨墨只提示房间和物件的开头。含两条支线，每条涉及两封信。');
aligned([settings.hotel.caption,settings.theatre.caption,settings.hotel.synopsis,settings.theatre.synopsis],'1934 年除夕夜|首演之夜 · 晚上九点半|大雪封山。晚上九点半，酒店老板维克托·布莱克伍德还没来得及宣布一件事便遇害了。六位宾客仍在场。一张照片能否证明谁在错误的时间出现在了正确的地点？|观众足足鼓掌七分钟，洛朗·马罗却再也没有起身谢幕。当晚六名嫌疑人都戴着面具。引座员看到的那身戏服里究竟是谁？');
aligned(hostLines.flat(),'未解之谜协会|午夜前的几句话|一只穿着酒红马甲的乌鸦看了看怀表。一只黑猫检查了你的口袋。|“啊，你终于来了。我还以为你被谋杀了呢。那可就太不方便了。”|埃德加 · 主持人|347 次调查|“我叫埃德加。我主持过三百四十七次调查，成绩无可挑剔——”|黑猫把账本推下桌。破案记录分成了两栏，写着「墨墨」的那栏明显长得多。|墨墨 · 侦探助理|猫赢了一局|“这是墨墨。没头绪时就问她去哪里搜。如果她给你一把钥匙，记得数数手指。”|墨墨把一把铜钥匙丢到你脚边。钥匙与桌上那张褪色照片刻着同一天的日期。四十年前的今天。|埃德加 · 游戏规则|凶手就在你们之中|“每个人都有秘密。读好档案，仔细搜证，在笔记里关联线索。推理结果可以自己保留。”|“如果你的档案说你就是凶手，麻烦装出惊讶的样子。”');
aligned(intro.flat(),'1934 年 12 月 31 日|白鸦酒店|每年冬天维克托都会请六个人吃饭。每年冬天都有人威胁要剥夺朱利安的继承权。|山路被六英尺厚的雪封住了。遗憾的是，晚宴照常举行。|埃德加 · 主持人|敬死者一杯|九点半，维克托死了。当时有一名嫌疑人和他在一起。十点，侦探抵达。|“我是埃德加。作为唯一拥有正常怀表的员工，我将主持调查。”|墨墨 · 调查助理|一点小麻烦|黑猫把一把黄铜钥匙丢进你的香槟。|“这是墨墨。卡住时就向她求助。她对证据嗅觉灵敏，完全不尊重上锁的抽屉。”');
aligned(quips.map(x=>'“'+x+'”'),'“我丈夫终于最后一次毁了我的除夕。”|“先声明，我真不知道那笔钱去哪了。”|“请大家别踩地毯。”|“人都死了，还有人在投诉我的汤！”|“亲爱的，人人都盼着维克托死。有些人只是更有礼貌。”|“一提尸体，大家就非得看着我吗？”');
const old=E;E=Engine.create('theatre');
aligned([0,1,2].flatMap(theatreLine),'首演之夜 · 1935 年|奥蕾莉亚大剧院|按剧本，洛朗·马罗要倒在六名蒙面人脚下。九点半，他准时倒下。|观众起立，乐团奏了两次谢幕曲。台上的人始终没有起来。|埃德加 · 主持人|七分钟后|“为死人起立鼓掌。我看过不少烂戏，这倒是第一次。”|凶手就在六名蒙面人中。注意彩排和终场之间发生的变化。|墨墨 · 侦探助理|昂贵的丝线|墨墨坐在戏服堆上，铃铛缠住了一缕金线。|“别把戏服和穿它的人混为一谈，”埃德加说。“我自己也能脱马甲。”');
E=old;
aligned([...new DOMParser().parseFromString(guide(),'text/html').querySelectorAll('li,p')].map(x=>x.textContent),'第一轮可搜四次，第二轮三次。空抽屉也消耗次数。回看、移动和分享免费。墨墨可以提示未发现的线索。|电脑角色与你同时搜证，在最后一名玩家结束搜证时完成行动。请在证据栏查看他们的发现。|可私下分享给一人或公开出示。公开证据揭露你的秘密会影响个人结局。|在证据栏固定二到四条相关线索。比对物证与名单，核实变动并交叉查证细节。其他玩家只能看到你分享的内容。|第一轮讨论结束时匿名投出嫌疑票。只公布票数，无人出局。每轮讨论可质疑两次。选择记录并输入公开问题，离开讨论前请回复收到的问题。照片和出入记录可核对地点证词。最后讨论后秘密投票。连续两次平票，凶手逃脱。|联机时每人用自己的屏幕调查。点击准备好了结束当前阶段。可在房间聊天中交流。');
const hotel=Engine.create(),theatre=Engine.create('theatre');
aligned([...Object.keys(hotel.rooms),...Object.values(hotel.rooms).flat()],'101号套房|102号套房|员工宿舍|厨房|休息厅|温室|老板书房|大堂|餐厅|梳妆台|旅行箱|写字台|床头抽屉|行李箱|衣帽架|储物柜|洗衣篮|公告栏|食谱|食品柜|料理台|钢琴凳|吧台酒柜|边桌|花架|花园长椅|橱柜|书桌|时钟|书柜|保险箱|入住登记簿|钥匙架|失物招领处|礼宾台|餐边柜|预订席|菜单架');
aligned([...Object.keys(theatre.rooms),...Object.values(theatre.rooms).flat()],'明星化妆间|演员休息室|导演办公室|服装间|排练厅|私人包厢|后台|大堂|主舞台|化妆台|帽盒|乐谱架|沙发|衣帽架|茶盘|提词本|保险箱|日历|书桌|戏服架|镜子|针线盒|钢琴|椅子|剧本架|望远镜|天鹅绒座椅|节目单|提示灯|道具箱|通告板|绳索箱|票根|失物招领处|戏单|时钟|脚灯|幕布|活板门|布景');
const actors=[...hotel.cast.slice(0,6),...theatre.cast.slice(0,6)];
aligned(actors.map(x=>x.name),'埃莉诺·布莱克伍德|朱利安·布莱克伍德|芬奇太太|雨果·贝尔|薇薇安·维尔|阿瑟·格雷夫斯医生|塞莱斯特·方丹|费利克斯·马奇|奥黛特夫人|巴兹尔·贝尔|艾瑞丝·辛克莱|文森特·克罗斯');
aligned(actors.map(x=>x.role),'妻子|继承人|管家|主厨|歌手|医生|女主角|替补演员|导演|服装设计师|编剧|赞助人');
aligned(actors.map(x=>x.trait),'沉着、护短、暗藏狠劲|迷人、冲动、自负|敏锐、忠诚、寡言|夸张、易怒、好胜|机敏、野心勃勃、戒心重|严谨、焦虑、防备心强|优雅、挑剔、多疑|耐心、怨愤、反应快|强势、忠诚、控制欲强|细致、虚荣、感性|毒舌、敏锐、骄傲|慷慨、闪烁其词、野心勃勃');
aligned(actors.flatMap(x=>x.secrets),'秘密存款与分居计划|有争议的婚前财产协议|暗卖传家宝|挪用酒店资金还赌债|伪造家人签名|继承权纠纷|藏匿出生记录|私自给前雇员发薪|偷走维克托的信|欠薪与罢工计划|伪造烹饪奖章|秘密开设竞争餐馆|隐瞒旧身份|维克托扬言取消的合约|维克托反对的恋情|篡改医疗记录|欠维克托的债|涉及隐私的诊断争议|偷来的试镜录音|伪造演出通知|失踪的救济金|卖掉戏服原件|剧本署名权之争|虚报票房');
aligned(Object.values(Stories).flat(),'你带着钱嫁给维克托，他带着酒店，还擅长让客人相信出钱的是他。二十年来，账本和他的脾气都靠你管。|每季你都用娘家姓偷偷存钱，够买车票、在巴黎生活一年。维克托发现了存折。家人若知道你打算离开，就能抢先冻结账户。|父亲在婚约中答应把东翼给你。你偷偷提交了条款不同的副本。维克托核对了签名。一旦对簿公堂，你可能失去唯一属于你的那部分酒店。|去年冬天你卖掉家传蓝宝石发工资。今晚项链上的宝石是假的，维克托昨天找人鉴定过。家人会骂你是贼，员工也会知道酒店险些倒闭。|你在102号套房长大，十二岁就能哄礼宾员借车给你，二十六岁还要向父亲讨零花钱。老客们觉得好笑极了。|你打牌输掉三个月工资，用酒店的钱还债，记成新锅炉。维克托要看锅炉。账本曝光，你会失去继承权，员工也会知道工资去哪了。|你冒签维克托的名字贷款买车，银行家却给父亲寄了感谢惠顾的圣诞卡。调查可能让你吃官司。|你答应继承酒店后把它交给债主。维克托给你看了另立继承人的遗嘱。债主一旦知道，早餐前就会来讨债。|三十年前你穿着唯一的裙子，拿着假推荐信来做女佣。如今你熟知每个角落和每段恩怨。直到你的守口如瓶让他损失金钱，维克托一直信任你。|你藏起出生登记簿的一页，保护维克托拒绝承认的孩子。他发现了缺页。曝光会让孩子卷入遗产争夺，你也会失去养老金。|为了让被辞退的门童照顾生病的女儿，你继续给他发薪。维克托对照制服和工资簿，准备让那家人一分不少地还钱。|为保住年轻女佣的前程，你从维克托桌上偷走密封推荐信。他发现封口被拆。事情败露，你写过的每封推荐信都会遭到质疑。|母亲给铁路工人做饭。你学会了用一只鸡做十六份晚餐。维克托爱给富人讲这事，通常是要你削减厨房预算的时候。|厨房被欠薪六周，你答应带大家午夜罢工。维克托发现了请愿书。名单曝光，年轻厨师会连工作带住处一起丢掉。|你落选阿尔卑斯烹饪奖后自制奖章。维克托致信评委，却收到古怪回信。消息见报，下家绝不会雇你。|你为湖对岸的小餐馆付了订金，答应给甜点师股份。维克托截获了供应商发票。签约前若走漏风声，他会抢先买下房子。|你原本只想在休息厅唱一周，却留了三个冬天。客人记得你的返场，你记得维克托进门时哪些桌子突然安静。|以前你叫内尔·派克，是个卷走票款失踪的喜剧演员。维克托留着旧戏单。一张照片就能毁掉你的第二次演艺生涯。|你有一整季的合约，却偷偷签了维也纳同一档期。维克托找到了两封预约信，威胁解约。经纪人一核对，两份工作都会丢。|你和去年春天被维克托辞退的钢琴师互寄情书。维克托扣了一封逼你分手。公开会危及恋人的新工作。|你是家中第一个学医的人。维克托付了最后一个学期的学费，从此每次晚宴都把你介绍成他最成功的投资。|你为掩盖一次失约篡改了证明，那位病人后来去世。维克托留着原件。一纸投诉就能终结你的行医生涯。|你向维克托借钱救诊所，却告诉理事会是捐款。他要求春天解冻前还钱。借款曝光，你可能被解雇。|你在私人信件里质疑同行的诊断，写出了病人姓名。维克托拿到了信。家属若看到，就会知道你泄露了隐私。|你在酒店办的第一起案子牵涉一枚失踪的胸针和一只品味昂贵的鹅。维克托不让事情见报。今晚警员又冒雪叫你回来。十点抵达时，人已经死了。没人有义务告诉你真相。');
aligned(Season.theatre.flatMap(x=>x.slice(5,7)),'十九岁演母亲，三十岁演少女。只有洛朗还能让你忘词。|你偷用对手的试镜录音冒充自己的歌声。洛朗认出了高音前的换气。一旦公开比对，你的巡演就完了。|你在侧幕等了三个冬天，每句台词都记得，连第二幕的咳嗽也一样。|你伪造取消演出的通知，骗评论家来看你替洛朗登台。他找到了印刷账单。工会可能封杀你。|你靠几个木偶戏演员和一匹借来的马建起剧团。至今双方都没原谅你。|你挪用合唱团救济金筹办首演。洛朗看到了两套账。演员罢工，剧院就得关门。|你在海上学会缝纫。甲板颠簸，每根针都得数清。|你卖掉加冕礼戏袍原件给学徒发薪，用人造丝仿制。洛朗发现了里衬的破绽。今晚台下坐着收藏家。|你在火车上写完结局。洛朗改了最后一句，就以共同作者的身份谢幕。|你独自署名卖出电影版权。洛朗有一份分走一半收入的协议。退回预付款，你就保不住房子。|父亲买马，你买全场起立鼓掌。马还便宜些。|你虚报票房骗取贷款。洛朗数了空包厢，还留着票根。银行可能要求立即还清。');
aligned(Season.theatre.map(x=>'“'+x[7]+'”'),'“他偏偏死在我上镜的那一侧。果然。”|“这一次，我还真希望他能演完。”|“七分钟掌声。平时只有两分钟。”|“别碰领子。我刚熨好。”|“死亡写在剧本里。时机糟透了。”|“我花钱看悲剧。我要退款。”');
words.set('The chief usher sent for you after the final bow. By the time you arrived at ten, the cast had changed out of costume. Nobody had left the building.','谢幕后引座员领班派人叫你。你十点抵达，演员已经换下戏服，无人离开剧院。');
pairs(`
Victor Blackwood|维克托·布莱克伍德
Laurent Marot|洛朗·马罗
Victor|维克托
Laurent|洛朗
Meet the guests|认识宾客
The guests assemble.|众人到齐。
The company gathers for the overture.|剧团集合，序曲响起。
The New Year’s dinner begins.|新年晚宴开始。
The detective arrives after the death is reported.|接到报案后侦探抵达。
One of you did it|凶手就在你们之中
Private correspondence|私人信件
Sealed ultimatum|密封的最后通牒
Time-stamped photograph|带时间戳的照片
A curious photograph|奇怪的照片
A raven in a waistcoat. On the reverse, a date forty years ago and a small black paw print.|照片上是一只穿马甲的乌鸦。背面写着四十年前的日期，还印着一枚黑色小爪印。
A broken thread|断线
Mask fittings|面具试戴记录
Clasp imprint|搭扣印痕
Emergency repairs|紧急修补
A flash of velvet|一闪而过的天鹅绒
Costume assignments|戏服分配表
A scrap of trim|一小片饰边
The quick change|快速换装
Perfumed blotter|带香气的吸墨纸
Stationery order|信笺订单
Wax impression|火漆印痕
A packing error|包装错误
The wrong hour|错位的时间
Timed portraits|肖像拍摄时间表
A blue impression|蓝色印记
Clockmaker’s bill|钟表匠的账单
Portrait sitting list, station time|拍摄名单，按车站时间
Original scent labels|原始香型标签
Dress rehearsal cape colours|彩排披风颜色
Original mask beads|原始面具珠饰
cedar|雪松
rose|玫瑰
mint|薄荷
pearl|珍珠白
jet|乌黑
coral|珊瑚红
ivory|象牙白
indigo|靛蓝
crimson|绯红
a gold clasp|金色搭扣
a silver hem|银色镶边
a blue stamp|蓝色印章
a square seal|方形封印
clock|时钟
bead|珠饰
cape|披风
scent|香型
The last train|末班列车
The auction|拍卖会
The midnight edition|午夜特刊
has booked two berths under a false name|用假名订了两个卧铺
is holding the tickets|保管着车票
believes the money is for a hospital bed|以为那笔钱是住院费
has secretly sold the victim’s portrait|偷偷卖掉了死者的肖像
hid the original under a dust sheet|把原作藏在防尘布下
paid for a copy, convinced it was genuine|买下赝品，坚信那是真迹
promised a newspaper an exclusive confession|承诺给报社一份独家自白
has hidden the reporter’s advance|藏起了记者的预付款
thinks the confession concerns a long-lost sibling|以为自白与失散多年的手足有关
a fatal confrontation|一场致命冲突
a deliberate fatal attack|一次蓄意致命袭击
a fatal struggle|一场致命搏斗
I decline to answer.|我拒绝回答。
The original assignments held.|原分配方案没有变化。
The two clocks agreed.|两只钟的时间一致。
There was a discrepancy in the records.|记录出现偏差。
I remember the clock striking.|我记得钟响了。
Do we really have to go over this again?|真的有必要再说一遍吗？
Look for a second physical detail that separates these guests.|再找一处能区分这些人的物证细节。
`);
for(const a of actors){
 const n=a.name.replace('The ','').replace('Dr. ','').replace('Mrs. ','').replace('Madame ','').split(' ')[0];
 words.set(n,words.get(a.name).split('·')[0])
}
pairs(`
You can write that down.|你可以把这句话记下来。
A Wedding at Midnight|午夜十二点的婚礼
Saint Orla’s Chapel|圣奥拉礼拜堂
Sebastian Rook|塞巴斯蒂安·鲁克
Midnight vows|午夜誓言
The officiant|婚礼主持人
The ring bearer|戒童
The funeral & the fatal rehearsal|葬礼与致命彩排
Funeral|葬礼档案
The empty coffin|空棺之谜
Funeral photograph|葬礼照片
Seal funeral theory|密封葬礼推理
Alice’s guardianship|爱丽丝的监护权
Agatha raised my daughter. I want Alice back.|阿加莎养大了我的女儿。我要带爱丽丝回家。
Lenora wants Alice back. The court order cannot withstand scrutiny.|莱诺拉想带走爱丽丝。监护令经不起查验。
Violet knows I never filed. She must not find out about the bank.|薇奥莱特知道我没办手续。她不能知道银行的事。
Wedding ribbons & lapel pins|婚礼腕带与胸针
The wedding party gathers for rehearsal.|众人集合，开始婚礼彩排。
A knot in the veil|头纱上的结
Ribbon orders|腕带订单
The bridesmaid’s note|伴娘的便条
A loose stone|脱落的宝石
Lapel pin ledger|胸针登记簿
The jeweller’s amendment|珠宝商的更正记录
Original lapel stones|原始胸针宝石
Original wrist ribbons|原始腕带颜色
ribbon|腕带
pin|胸针
A tiny tooth mark|小小的牙印
Ink spits a plated band into the collection plate. The engraving reads V + S. A counterfeit ring proves a fraud, not a murder.|墨墨往奉献盘里吐出一枚镀金戒指，内侧刻着 V + S。假戒指能证明有人行骗，却不能证明谁杀了人。
The mourning rings|哀悼戒指
pawned a pair of antique mourning rings|典当了一对古董哀悼戒指
signed the pawnbroker’s receipt|在当票上签了字
has mistaken the receipt for a wedding invoice|误把当票当成了婚礼账单
A room for two|双人马车
booked a carriage for two under a false name|用假名订了一辆双人马车
hid the coachman’s advance|藏起了车夫的预付款
believes the bride is running away|以为新娘要逃婚
The wedding edition|婚礼特刊
promised a reporter the guest list|答应把宾客名单交给记者
has pocketed the reporter’s deposit|私吞了记者的定金
thinks the payment was a wedding gift|以为这笔钱是结婚礼金
Test an alibi|核对不在场证明
Suspicion|嫌疑榜
Suspicion vote|嫌疑投票
When you finish discussing, pick the person you suspect most. Only the totals will be shown. The final vote starts fresh.|讨论结束时，投给你最怀疑的人。仅公开票数，最终投票重新计票。
Who looks suspicious?|你最怀疑谁？
Choose one other suspect. Only totals are revealed. No one is eliminated, and you can vote differently at the end.|请从自己以外的嫌疑人中选择一位。只公布总票数，无人出局。最终投票时可以改主意。
Confirming ends your discussion turn.|确认后将结束你的本轮讨论。
Confirm suspicion|确认投票
Waiting for the other players. Everyone will see the totals together.|正在等待其他玩家。投票结束后全员同时看到统计结果。
Suspicion is split|最高票并列
Most suspected|谁的嫌疑最大？
All seven votes are in. Use the second search to test the leading theory. Everyone is still in play.|七票已齐。第二轮搜证时，看看证据是否支持大家的猜测。所有人继续游戏。
Start second search|开始第二轮搜证
Final accusation|最终指认
Correct accusation|指认正确
Incorrect accusation|指认错误
Suspicion and final votes|嫌疑票与指认票
First column shows suspicion. Second shows the first accusation ballot.|第一列是嫌疑票数，第二列是最终指认票数（不含加赛）。
Choose another suspect.|请选择另一名嫌疑人。
Waiting for suspicion votes.|正在等待嫌疑投票。
Challenge · Public|质疑 · 公开
Compare a guest’s claimed room with a photo of that person at 9:30. Preview it privately. Confirm to show everyone the photo and result.|用九点半拍到当事人的照片核对其自称的位置。先私下预览，确认后全员可见照片和结果。
A lie can hide a scandal. Use the deduction desk to connect other clues.|说谎可能只是为了掩盖丑闻。请在推理台关联其他线索。
View evidence|查看证据
Claimed room|自称所在地点
Ask in chat|在聊天中询问
Challenge · Review photo|质疑 · 查看照片
Already checked|已核对
No location claimed|未说明地点
No matching photo yet|暂无对应照片
Waiting for guests to give testimony.|等待宾客作证。
Private preview|私下预览
The photo is public. Confirm to record the comparison for everyone.|照片已经公开。确认后全员可见比对结果。
Confirm to publish this photo and the comparison to everyone.|确认后全员可见照片及比对结果。
Confirm challenge|确认质疑
Close to cancel without sharing.|关闭即可取消，不会公开。
The photo contradicts this alibi. Ask what they were hiding. A lie alone does not prove murder.|照片与证词矛盾。问问对方想隐瞒什么。说谎本身不能证明杀人。
The photo supports this alibi. Check another statement or connect the physical clues.|照片支持这份证词。请核对其他证词或关联物证。
`);
aligned(Wedding.cast.map(x=>x.name),'薇奥莱特·温恩|基特·默瑟|莱诺拉·鲁克|阿加莎·鲁克夫人|本尼迪克特·派克|达莉亚·芬奇');
aligned(Wedding.cast.map(x=>x.role),'新娘|伴郎|第一任妻子|新郎的母亲|珠宝商|摄影师');
aligned(Wedding.cast.map(x=>x.secret),'尚未解除的婚姻|截留银行信件并隐瞒婚姻|诈死骗保|伪造监护令|两枚假婚戒|一张卖了两次的葬礼照片');
aligned(Wedding.cast.map(x=>x.name.replace('Lady ','').split(' ')[0]),'薇奥莱特|基特|莱诺拉|阿加莎|本尼迪克特|达莉亚');
aligned(Wedding.rooms.flatMap(r=>[r.name,...r.objects]),'新娘套房|捧花|头纱盒|梳妆台|圣器室|赞美诗集|长袍|讲台|悼念室|帽针|花圈|宾客簿|家族长椅|跪垫|祈祷书|手袋|工坊|放大镜|戒枕|工作台|暗房|晾片架|照相机|显影盘|钟楼|钟绳|石台|工具箱|回廊|礼品桌|衣架|贺卡篮|圣坛区|祭坛|烛台|玫瑰拱门');
pairs(`
Alibi|不在场证明
Timeline|时间线
Relationship|人物关系
Motive|动机
Possession|物品归属
Concealment|隐瞒
Entry register|出入登记簿
Evidence presented|出示的证据
Claimed room|声称所在地点
Awaiting reply|等待回复
Write your reply|撰写回复
Cross-examination|当面对质
challenges left this discussion|本轮剩余质疑次数
Choose a guest and a record. Type your question. Sending it makes both public.|选择一位宾客和一条记录，输入你的问题。发送后问题和记录都会公开。
Photos and timed entries can verify location claims. Judge other answers yourself.|照片和出入记录可核对地点证词。其余回答由你判断。
Challenges open during discussions. You can still read the record.|仅讨论阶段可质疑。现在仍可查阅记录。
Finish with a private suspicion vote. Only totals are shown.|结束时匿名投出嫌疑票，仅公布总票数。
Your testimony|你的证词
Your actual locations|你的真实行踪
Time of claim|作证时段
Your public location claim|你公开声称所在的地点
Your own words|你想说的话
No more matching records|暂无其他相关记录
No statement yet|尚未作证
Questions for you|向你提出的问题
Public exchanges|公开问答
Guest statements|宾客证词
Private preview|仅你可见的预览
Choose a record|选择记录
Your question|你的问题
Send to publish your words and this record. Costs one challenge.|发送后将公开问题及记录。消耗一次质疑机会。
Send challenge|发起质疑
Public record|公开记录
Private evidence|私人证据
Question from|提问人
Your public reply|你的公开回复
Answer in your own words. Replies cost no challenges.|用自己的话回答。回复不消耗质疑次数。
Post reply|发表回复
Reply required|请先回复
How does this photograph fit your account of 9:30?|这张照片和你九点半的说法对得上吗？
What were you doing there, and who else was present?|你去那里做什么？还有谁在场？
How well do you know the other person in this letter?|你和信中的另一位有多熟？
What did you stand to lose if this threat became public?|如果威胁信曝光，你会失去什么？
This record names you. What happened to your assigned item?|记录上有你的名字。分给你的物品去哪儿了？
What were you trying to keep quiet in this note?|这张便条里，你想隐瞒什么？
I only stopped there for a moment.|我只在那里停留了一会儿。
I was waiting for someone.|我在等人。
I kept this photo to myself. Look at where I was when the clock struck.|这张照片我一直没拿出来。看看钟响时我在哪儿。
All right, I was there. I left someone out of the story.|好吧，我确实在那里。我漏提了一个人。
The register is wrong. I stand by my statement.|登记簿有误。我坚持原来的说法。
I went in alone. Whoever signed in after me can explain themselves.|我独自进去的。让下一个登记的人自己解释吧。
Fine. I lied about the room. Someone there knows why.|行，我谎报了地点。有人知道原因。
I stand by what I said. Are you certain that clock was right?|我坚持原来的说法。你确定那座钟准吗？
That is exactly where I said I was. Check who else had time to leave.|我说的就是那里。查查还有谁来得及离开。
You have a photograph. You still need to explain what happened before it.|你有照片，那拍照之前发生了什么？
One letter hardly makes us friends.|一封信能证明我们是朋友吗？
Ask them who wanted this kept quiet.|去问问对方，是谁要保密的。
I was being threatened. That gave me a reason to be afraid.|我受到了威胁。当然会怕。
I thought I was the only one. Who else got a letter?|我还以为只有我收到了。谁还收到了信？
I was protecting the recipient. I would do it again.|我在保护收信人。再来一次我也会这么做。
I wanted that secret buried. Read the note again.|我想永远保守这个秘密。你再看看便条。
I signed for it. I never said it stayed with me.|我是签收了，可我没说一直拿着它。
That list says who was assigned the item. Check whether anything changed hands.|名单只写了分配情况。去查查有没有人转手。
Answer your questions before moving on.|请先回答问题。
That challenge is unavailable.|这次质疑已无法发起。
That question has already closed.|该问题已结束。
`);
pairs(`
Quick file|随身档案
Question about this letter|针对此信提问
You connect the letters|你是两封信的中间人
Your real location|真实位置
You confided in|你向此人吐露过秘密
Possible defense · your choice|辩解思路 · 自由发挥
Possible defense|辩解思路
your choice|自由发挥
You committed the murder|你是凶手
You did not kill anyone|你没有杀人
Reconstruct the murder|还原案发经过
Match a trace to a list. Check corrections before accusing anyone. Two connected letters can explain a lie.|将痕迹与名单比对，指认前核查更正记录。两封相关信件可能解释说谎的原因。
Decide how much to reveal about your meeting.|你可以决定要透露多少会面细节。
How you killed them|你的作案经过
You struck the victim to stop your secret getting out. You left two traces.|为了阻止受害人揭发你的秘密，你动手杀了他。你留下了两条痕迹。
Cover story idea|掩饰思路
Claim you stayed here until the death. Check the register before naming a witness.|可以声称你一直在下方地点待到案发。说出证人姓名前先核对登记簿。
Why exposure matters|秘密曝光的代价
Sent you a written threat. Both the threat and your letter could expose you.|给你写了威胁信。威胁信和你的私人信件都可能让你暴露。
Knew your secret. Your private letter could expose you.|知道你的秘密。你的私人信件会让你暴露。
Protect the guest who trusted you|保护向你吐露秘密的宾客
Confidence broken|对方秘密已曝光
Confidence kept|对方秘密仍安全
Deals you were part of|你卷入的交易
What you witnessed|你亲历的事
Linked letters|关联信件
Both letters involve|两封信都涉及
Ask about the other letter|向此人追问另一封信
This connects three guests. It does not prove who killed the victim.|这能串起三位宾客的关系，尚不足以证明谁是凶手。
Composed|镇定
Rattled|慌张
Furious|震怒
You want the rest of the story? Read the other letter.|想知道后面发生了什么？去读另一封信吧。
Ask them why my name is on that letter.|去问问对方，为什么信里会有我的名字。
We both had a reason to keep quiet.|我们各有难言之隐。
Enough! I received a threat. Why does that make me a killer?|够了！收到威胁信就说明我是凶手吗？
`);
pairs(`
Threats, alibis and disputed locations appear as you uncover them.|这里会显示你发现的威胁、不在场证明及地点矛盾。
Connections|关系板
My relationships|我的关系
My board|我的关系板
Public board|公共关系板
Truth board|真相关系板
Filter connections|筛选关系
All types|全部类型
All connections|全部关系
Focus|聚焦人物
Murder|凶案
Hostility|敌意
Family|亲属
Business|工作与金钱
Romance|感情
Alliance|同盟
Unknown|未明
Ally|盟友
Liability|隐患
Leverage|把柄
Attachment|牵挂
They knew your secret.|对方知道你的秘密。
They know about|对方知道你的事
You know about|你知道对方的事
They challenged you in public.|对方曾公开质疑你。
I trusted them with my secret. I need them to stay quiet.|我把秘密告诉了对方。现在我得让对方保持沉默。
I told them too much. They could trade my secret for an alibi.|我说得太多了。对方可能用我的秘密换取不在场证明。
They trusted me. I intend to protect them unless they turn on me.|对方信任我。只要不背叛我，我就会保护对方。
Their confession buys me a bargaining chip. I will use it if cornered.|对方的坦白是我的筹码。被逼到绝境时我会用上它。
Kit was supposed to end our marriage. He can ruin the wedding.|基特本该解除我们的婚姻。他能毁掉这场婚礼。
Violet thinks I signed the papers. I need her to keep believing it.|薇奥莱特以为我签过字。我得让她继续相信。
I trust my oldest friend to protect my daughter’s privacy.|我相信老友会保护女儿的隐私。
I sold the photograph. If Lenora finds out, I lose my oldest friend.|我卖掉了照片。如果莱诺拉知道了，我就会失去最久的朋友。
You came after me. Now explain your own letter.|你竟然质疑我。先解释一下你自己的信吧。
Still married|婚姻仍有效
Old friends|老朋友
Spouses|夫妻
Father and son|父子
Runs the household|管理家务
Runs the kitchen|掌管厨房
Under contract|演出合约
Family physician|家庭医生
Co-stars|同台主演
Directs the company|执导剧团
Designs the costumes|设计戏服
Writing partners|合作编剧
Financial backer|出资人
Engaged|订婚
Best man|伴郎
First marriage|原配
Mother and son|母子
Supplied the rings|提供婚戒
Photographer|摄影师
On the guest list|受邀宾客
Blackwood household|布莱克伍德一家
Actress and director|演员与导演
Bride and best man|新娘与伴郎
Written threat|书面威胁
Knew my secret|知道我的秘密
Shared secret|共同秘密
Mistaken suspicion|错误猜测
Unverified suspicion|未经证实的猜测
Public challenge|公开质疑
Shared theory|公开推测
Personal theory|私人推测
Focus on board|查看关系
Documents exposing a secret|揭露秘密的文件
Clear suspicion|取消怀疑
Mark suspicious|标为可疑
New theory|新建推测
No known links here.|暂无已知关系。
Shoo Ink|赶走墨墨
Solid lines show known ties. Dashes show claims and theories.|实线代表已知关系，虚线代表说法与推测。
Drag between photos or choose New theory. Your pins stay private until shared.|拖动照片连线或选择新建推测。分享前仅你可见。
Edit|编辑
Restore|恢复
Cross out|划掉
Share theory|分享推测
Update public copy|更新公开副本
Withdraw|撤回
Delete|删除
Back to links|返回关系列表
Unpublished|未公开
Private notes|私人笔记
Connect two people|关联两人
From|起点
To|终点
Connection type|关系类型
Your theory|你的推测
Attach up to four clues|最多附加四条线索
Save privately|仅自己可见
Choose two different people.|请选择两个不同的人。
Choose up to four clues.|最多选择四条线索。
Publish or detach private evidence before sharing this theory.|请先公开或移除私人证据，再分享推测。
Publish to the table?|向全桌公开？
Everyone will see this copy. Private edits stay private.|所有人都能看到这个副本。之后的私人修改不会自动公开。
Publish theory|公开推测
Delete this private note?|删除这条私人笔记？
`);
for(const [en,cn] of Chapel.words)words.set(en,cn);
for(const [en,cn] of Aurelia.words)words.set(en,cn);
for(const [en,cn] of Victor.words)words.set(en,cn);
for(const [en,cn] of [...words]){
 if(en.startsWith('a ')||en.startsWith('an '))words.set(en[0].toUpperCase()+en.slice(1),cn)
}
const templates=[
 [/A torn envelope caught in Victor’s hand smells of (.+?)\. Each guest carried one personalised stationery set\./g,'维克托手中的破信封有$1香味。每人都随身带着一套定制信笺。'],
 [/A rehearsal photo taken at 9:30 PM shows (.+?) here — (.+?)\./g,'晚上九点半的彩排照片显示，$1当时位于$2。'],
 [/^Turn (\d+) of (\d+)$/,'回合 $1 / $2'],
 [/(.+?) caught a strip of (\w+) ribbon in his fist as the attacker struck\. Each guest wore a wrist ribbon\./g,'遇袭时，$1手中攥住了一截$2色腕带。每位来宾都戴了腕带。'],
 [/A (\w+) stone from the attacker’s lapel pin was embedded in the victim’s collar\. Each guest wore one pin\./g,'死者衣领里嵌着从凶手胸针上掉落的$1色宝石。每位来宾都戴了一枚胸针。'],
 [/The (\w+) and (\w+) groups traded ribbons before rehearsal\. They kept their own detachable hems\./g,'彩排前，$1和$2两组互换腕带，保留了各自的可拆卸镶边。'],
 [/The jeweller exchanged the (\w+) and (\w+) stones after the fitting\. The clasps stayed with their owners\./g,'试戴后，珠宝商调换了$1和$2宝石。搭扣仍归原主。'],

 [/The attacker dropped a portrait ticket stamped (.+?)\. The photographer used the lobby clock\. The sitting list uses station time\./g,'袭击者落下的摄影票上盖着 $1 的时间戳。摄影师按大堂时钟计时，拍摄名单使用车站时间。'],
 [/A blotter caught in the attacker’s glove smells of (.+?)\. Each guest carried one personalised stationery set\./g,'袭击者手套里的吸墨纸有$1香味。每人都随身带着一套定制信笺。'],
 [/The masked figure who struck (.+?) wore a cape in (.+?)\. From the stalls, the usher could see the fabric but no face\./g,'袭击$1的蒙面人穿着$2色披风。引座员从池座只能看到布料，看不见脸。'],
 [/A bead of (.+?) colour came loose from the attacker’s mask during the struggle\. Everyone wore a mask for the finale\./g,'搏斗中，袭击者面具上掉下一颗$1色珠子。终场时所有人都戴着面具。'],
 [/At portrait time the lobby clock ran (\d+) minutes (slow|fast) against station time\./g,(_,n,d)=>'拍照时，大堂时钟比车站时间'+(d==='slow'?'慢':'快')+n+'分钟。'],
 [/The (\w+) and (\w+) scent labels were reversed before delivery\. The order lists the original labels\./g,'送货前，$1和$2的标签贴反了。订单上写的是原标签。'],
 [/For the finale the (\w+) and (\w+) groups exchanged capes\. Each performer kept their own hem trim\./g,'终场时，$1和$2两组互换披风，各自保留原来的镶边。'],
 [/The (\w+) and (\w+) beads were switched between masks after fitting\. Clasps stayed in place\./g,'试戴后，$1和$2珠饰互换，搭扣未变。'],
 [/The attacker’s (ticket|cape|mask|envelope|pin|ribbon) had (.+?)\. Only these people received that detail — /g,(_,o,m)=>'袭击者的'+({pin:'胸针',ribbon:'腕带',ticket:'票',cape:'披风',mask:'面具',envelope:'信封'})[o]+'带有'+m+'。只有以下人员具备这项特征——'],
 [/The (\S+) entry covers /g,'记录中 $1 对应以下人员：'],
 [/Cross-check (.+?) against /g,'将$1与以下人员交叉比对：'],
 [/Only (.+?) fits\./g,'只有$1符合。'],
 [/The relevant (\w+) entry is (.+?)\. It matches /g,'相关$1记录为 $2，对应'],
 [/After comparing every detail, only (.+?) fits this trail\. Present the supporting clues if you want the others to see why\./g,'核对全部细节后，只有$1符合。出示相关证据，向其他人说明理由。'],
 [/My suspicion, unverified — /g,'我的猜测，尚未证实——'],
 [/I heard (.+?) quarrelling with (.+?) earlier\. I assumed they were still together at half past nine\./g,'先前我听到$1和$2吵架。我以为九点半时他们还在一起。'],
 [/The usher described a cape in (.+?)\. I thought it was (.+?) because of the way they moved\. I never saw a face\./g,'引座员说披风是$1色的。看走路姿势我以为是$2，我没看见脸。'],
 [/At 9:30 PM the mirror in the (.+?) caught (.+?) in the frame\./g,'晚上九点半，$1的镜中映出了$2。'],
 [/At (\d+:\d+ PM), (.+?) told me about /g,'$1，$2告诉了我一件事：'],
 [/A note from (.+?) to (.+?) references /g,'$1写给$2的便条提到了'],
 [/ wrote to (.+?) about /g,'给$1写信，提到了'],
 [/“By morning everyone will know\.”/g,'“明早所有人都会知道。”'],
 [/ confided in (.+?) about /g,'向$1透露了'],
 [/ and (.+?) discussed /g,'与$1讨论了'],
 [/ was present in /g,'当时位于'],
 [/ was involved in (.+?) with (.+?)\./g,'与$2发生了$1。'],
 [/ threatened to expose /g,'威胁要揭露'],
 [/(?<!You) killed (.+?) in the (.+?) at 9:30 PM\./g,'在晚上九点半于$2杀害了$1。'],
 [/You killed (.+?) in the (.+?) at 9:30 PM\. He threatened to expose your scandal\. Avoid conviction, and keep your correspondence private\./g,'你在晚上九点半于$2杀害了$1。死者威胁要揭发你的丑闻。避免被定罪，别让信件曝光。'],
 [/ died in the (.+?) at 9:30 PM\./g,'于晚上九点半在$1遇害。'],
 [/ knew\. You also confided in/g,'知道。你还告诉过'],
 [/^\. A note between you could expose you if someone presents it publicly\./g,'。如果有人公开你们的信件，你的秘密就会曝光。'],
 [/At half past nine\? I was in the /g,'九点半？我在'],
 [/I was in the /g,'我当时在'],
 [/Your actual location at 9:30 PM was /g,'晚上九点半你实际所在的位置是'],
 [/^Who killed (.+?)\?$/,'谁杀了$1？'],
 [/ voted for /g,'投给了'],[/ suspected /g,'怀疑'],[/ presented /g,'公开了'],[/ privately sent (.+?) to /g,'私下分享了$1给'],
 [/^Search /,'搜查 '],[/^✓ Review /,'✓ 回看 '],[/^Round /,'第 '],[/^Turn /,'回合 '],[/^Room /,'房间 '],
 [/ unused searches$/,' 次未使用的搜证机会'],[/ searches left$/,' 次剩余搜证'],[/ human players$/,' 名真人玩家'],[/ ready$/,' 已准备'],
 [/\b(\d+):(\d+) PM/g,'晚上$1:$2']
];
const escaped=s=>s.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&');
const token=new RegExp('(?<![A-Za-z])(?:'+[...words.keys()].filter(x=>x.length<100).sort((a,b)=>b.length-a.length).map(escaped).join('|')+')(?![A-Za-z])','g');
function translate(s){
 if(words.has(s))return words.get(s);
 if(s.startsWith('Ink scratches at the ')||s.startsWith('Ink paws at the door')){
  for(const [r,os] of Object.entries(E.rooms))for(const o of os){
   if(s==='Ink scratches at the '+o.toLowerCase()+' in the '+r+'.')return '墨墨在'+translate(r)+'的'+translate(o)+'旁边挠了几下。';
   if(s==='Ink paws at the door of the '+r+'. The hiding place begins with “'+o.slice(0,2)+'…”')return '墨墨挠了挠'+translate(r)+'的门。藏匿处的开头是「'+[...new Set(os.filter(x=>x.startsWith(o.slice(0,2))).map(x=>translate(x)[0]))].join(' / ')+'…」。'
  }
 }
 if(s.includes(' · '))return s.split(' · ').map(translate).join(' · ');
 for(const [re,rep] of templates)s=s.replace(re,rep);
 return s.replace(token,x=>words.get(x)).replace(/([\u3400-\u9fff])\.($| )/g,'$1。$2').replace(/([\u3400-\u9fff]), (?=[\u3400-\u9fff])/g,'$1、')
}
storyTranslation=translate;
let zh=read('raven.lang')==='zh';
const originals=new WeakMap(),switcher=document.createElement('button');
switcher.id='language';document.body.append(switcher);
function apply(){
 document.documentElement.lang=zh?'zh-CN':'en';
 switcher.textContent=zh?'English':'简体中文';
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  if(n.parentElement.closest('script,style,#language,#messages,textarea,[data-verbatim]')||!n.data.trim())continue;
  if(!originals.has(n))originals.set(n,n.data);
  const source=originals.get(n),next=zh?(n.parentElement.dataset.zh||source.replace(source.trim(),()=>translate(source.trim()))):source;
  if(n.data!==next)n.data=next
 }
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title]')){
  for(const attr of ['placeholder','aria-label','title'])if(el.hasAttribute(attr)){
   const key='data-en-'+attr;if(!el.hasAttribute(key))el.setAttribute(key,el.getAttribute(attr));
   el.setAttribute(attr,zh?translate(el.getAttribute(key)):el.getAttribute(key))
  }
 }
}
switcher.onclick=()=>{zh=!zh;write('raven.lang',zh?'zh':'en');apply()};
const observer=new MutationObserver(()=>{observer.disconnect();apply();watch()});
function watch(){observer.observe(document.body,{childList:true,subtree:true})}
apply();watch();
})();
