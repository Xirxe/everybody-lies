// This authored episode uses the same six seat IDs and nine-room grid as the editor.
const Wedding={
 base:'wedding',title:'A Wedding at Midnight',place:'Saint Orla’s Chapel',victim:'Sebastian Rook',scene:8,
 line:'Sebastian Rook was getting married for the second time. His first wife had been dead for three years. His bride had been married for two. At eight, the deceased arrived in a black veil and asked for a seat in the front row. At 9:30, the groom died at rehearsal. The wedding cake had already been paid for.',
 lineZh:'塞巴斯蒂安·鲁克准备第二次结婚。前妻已死了三年，新娘已婚两年。八点，死者戴着黑面纱，要求坐在第一排。九点半，新郎死在婚礼彩排现场。婚礼蛋糕的钱已经付了。',
 cast:[
 ['Violet Wynn','The bride','a marriage still on the books',
 'You married Kit above a fish shop two years ago. When you separated, he promised to file the annulment. Now dozens of families depend on the mill your father lost. Sebastian offered to save it for a wedding and a photograph.',
 'Sebastian sent proof of your marriage with the bouquet. Kit never filed the papers. Without financing the mill closes on Monday. Find the bank’s missing reply before the ceremony.',
 '两年前你在鱼店楼上嫁给了基特。分开时他答应撤销婚姻。父亲失去了磨坊，几十户人家靠它谋生。塞巴斯蒂安答应救磨坊，条件是一场婚礼和一张合照。',
 '塞巴斯蒂安随花束送来结婚证明。基特根本没办手续。没有资金，磨坊周一就关门。婚礼前找到银行失踪的回信。',
 'Which husband would you like me to identify?','你希望我指认哪一位丈夫？'],
 ['Kit Mercer','The best man','intercepted bank letters and an unfiled annulment',
 'Violet asked you to end your marriage. You still love her. You kept the papers unsigned and agreed to stand beside her new groom. You told yourself a little more time would save everything.',
 'You intercepted the bank’s letters and tried to refinance the mill behind Violet’s back. Sebastian caught you. Stop the ceremony and find another way to save the mill. Violet has just learned you are still married.',
 '薇奥莱特要你撤销婚姻。你还爱她，没签文件，却答应给新郎当伴郎。你告诉自己，再多一点时间就能挽回一切。',
 '你截留银行的信，背着薇奥莱特为磨坊申请新贷款。塞巴斯蒂安发现了。阻止婚礼，另想办法救磨坊。薇奥莱特刚得知你们仍是夫妻。',
 'I had a lovely speech. Several parts are now in poor taste.','我本来写了篇好致辞。现在有几段不太合适了。'],
 ['Lenora Rook','The first wife','a death staged for insurance',
 'Three winters ago Sebastian gambled away the family fortune. You staged a boating accident together for the insurance. He promised to bring baby Alice overseas in six weeks. From a hired carriage you watched him weep over a coffin full of wet sand.',
 'He kept Alice and the payout. He sent you photographs and threatened to use your signed confession. When Alice’s message mentioned a new mother you came home. He gave you until the 11:45 train. Prove he planned the fraud and get your daughter back.',
 '三年前塞巴斯蒂安赌光了家产。你们合谋制造翻船假象骗保。他答应六周后带小爱丽丝去海外团聚。你坐在租来的马车里，看他对着装满湿沙的棺材痛哭。',
 '他留下女儿和赔款，寄来照片，用你的认罪书威胁你。爱丽丝提到新妈妈，你便回来了。他逼你坐十一点四十五分的车走。证明骗保是他策划的，夺回女儿。',
 'I sent a wreath. It seemed only fair.','我送了花圈。礼尚往来嘛。'],
 ['Lady Agatha Rook','Mother of the groom','a forged guardianship order',
 'You buried Lenora in good faith. You raised Alice for three years. Six months ago you found out her mother was alive. This morning Alice asked if the veiled visitor was the woman in her photograph.',
 'You forged a court seal to turn temporary care into permanent guardianship. Sebastian kept the original. Keep Alice with you and recover the real order before Lenora sees it.',
 '你真以为莱诺拉死了。三年来你把爱丽丝养大。半年前你才知道她母亲还活着。今天早上，爱丽丝问戴面纱的访客是不是照片里的女人。',
 '你伪造法院印章，把临时照护改为永久监护。塞巴斯蒂安留着原件。赶在莱诺拉看到之前拿回原件，留下爱丽丝。',
 'The seating plan took me six weeks. Nobody move.','座位表我排了六个星期。都别动。'],
 ['Benedict Pike','The jeweller','two counterfeit wedding bands',
 'Your father made the chapel windows. At his bench you keep an odd receipt. Two weeks after Lenora’s funeral Sebastian asked you to enlarge her wedding ring. You never dared ask why.',
 'You pawned both wedding bands for your father’s care and supplied plated copies. Sebastian scratched one against a pew. Find the pawn ticket and protect your family business.',
 '父亲制作了教堂的彩窗。工作台里有一张奇怪的收据。莱诺拉葬礼两周后，塞巴斯蒂安要你改大她的婚戒。你一直不敢问原因。',
 '你为了父亲的护理费典当两枚婚戒，换上镀金仿品。塞巴斯蒂安在长椅上刮了一下就发现了。找到当票，保住家业。',
 'If the cat coughs, please bring me a saucer.','猫要是咳嗽，劳驾给我拿个小碟子。'],
 ['Dahlia Finch','The photographer','a funeral photograph sold twice',
 'Lenora was your first paying client and your oldest friend. You photographed her funeral. When you developed the plate you saw her face in a carriage window, watching her own burial.',
 'Sebastian bought the negative. You promised there were no copies. Yesterday you sold a second print to the newspaper. Retrieve the editor’s telegram before Lenora learns who sold her family’s story.',
 '莱诺拉是第一位付钱请你拍照的客人，也是你最老的朋友。你拍下她的葬礼。洗出底片时，你看见她正隔着马车窗看自己下葬。',
 '塞巴斯蒂安买下底片。你保证没有副本，昨天却卖了一张给报社。在莱诺拉知道是谁出卖她家之前拿回编辑的电报。',
 'I charge extra for a second exposure.','二次曝光，另加钱。']
 ].map(([name,role,secret,history,stakes,historyZh,stakesZh,quip,quipZh],i)=>({name,role,secret,history,stakes,historyZh,stakesZh,quip,quipZh,face:24+i})),
 rooms:[
 ['Bridal suite','Bouquet','Veil box','Vanity'],['Vestry','Hymnal','Cassock','Lectern'],['Mourning room','Hatpin','Wreath','Guest book'],
 ['Family pew','Kneeler','Prayer book','Handbag'],['Workshop','Loupe','Ring pillow','Workbench'],['Darkroom','Drying rack','Camera','Print tray'],
 ['Bell tower','Bell rope','Stone ledge','Toolbox'],['Cloister','Gift table','Coat rail','Card basket'],['Chancel','Altar','Candelabra','Rose arch']
 ].map(([name,...objects])=>({name,objects})),
 plots:[
 ['The mourning rings','pawned a pair of antique mourning rings','signed the pawnbroker’s receipt','has mistaken the receipt for a wedding invoice'],
 ['A room for two','booked a carriage for two under a false name','hid the coachman’s advance','believes the bride is running away'],
 ['The wedding edition','promised a reporter the guest list','has pocketed the reporter’s deposit','thinks the payment was a wedding gift']
 ]
};
if(typeof module==='object')module.exports=Wedding;
