// This authored episode uses the same six seat IDs and nine-room grid as the editor.
const Wedding={
 base:'wedding',title:'A Wedding at Midnight',place:'Saint Orla’s Chapel',victim:'Sebastian Rook',scene:8,
 line:'At 9:30 the groom falls dead during rehearsal. At midnight he was due to marry Violet. His first wife, buried three winters ago, has just asked for a seat in the front row.',
 lineZh:'晚上九点半，新郎在彩排时倒地身亡。本该在午夜与他成婚的是薇奥莱特。可三年前就已下葬的前妻刚刚现身，要求坐在第一排。',
 cast:[
 ['Violet Wynn','The bride','a marriage still on the books',
 'You and Kit married over a fish shop for the price of a good lunch. You kept the receipt. He kept the certificate. When your father lost the mill, Sebastian offered to save it for a wedding and a photograph.',
 'Kit never filed the annulment. Sebastian had a certified copy delivered with your bouquet. If the bank learns there can be no wedding, the mill closes on Monday. Kit is standing beside the groom.',
 '你和基特在鱼店楼上成了婚，花了一顿午饭的钱。你留着收据，他留着证书。父亲失去磨坊后，塞巴斯蒂安答应救它，条件是一场婚礼和一张合照。',
 '基特根本没办婚姻撤销手续。塞巴斯蒂安把证书副本夹在捧花里送来。银行若知道婚礼办不成，磨坊周一就得关门。基特此刻正站在新郎身旁。',
 'Which husband would you like me to identify?','你希望我指认哪一位丈夫？'],
 ['Kit Mercer','The best man','blackmail over a rigged raffle',
 'Violet asked you to end your marriage. Instead you learned to tie Sebastian’s bow tie and accepted his invitation to stand at the altar. You can still see the little nick your ring left on her finger.',
 'You caught Edgar drawing his own ticket in the chapel raffle. You threatened to tell the bishop unless he skipped the objections. Sebastian found your demand tucked inside the order of service. Violet still thinks you signed the papers.',
 '薇奥莱特要你解除婚姻。你却学会了给塞巴斯蒂安打领结，还答应做他的伴郎。她手指上仍有你那枚戒指留下的细痕。',
 '你撞见埃德加在教堂抽奖时抽中了自己的票。你威胁他跳过询问异议的环节，否则就告诉主教。塞巴斯蒂安在仪式单里找到了你的勒索信。薇奥莱特还以为你签了字。',
 'I had a lovely speech. Several parts are now in poor taste.','我本来写了篇好致辞。现在有几段不太合适了。'],
 ['Lenora Rook','The first wife','a death staged for insurance',
 'You sat in a hired carriage and watched your own funeral. Sebastian wept so convincingly that for one ridiculous minute you wondered if he missed you.',
 'The coffin held wet sand. Sebastian kept the insurance money and your daughter. Tonight he offered you a choice in writing. Leave on the last train or face a fraud charge alone. You came for your child.',
 '你坐在租来的马车里看完了自己的葬礼。塞巴斯蒂安哭得情真意切，有那么荒唐的一分钟，你竟以为他真的想你。',
 '棺材里装的是湿沙。保险金和女儿都被他留下了。今晚他写信让你二选一，坐末班车走，或者独自承担骗保罪。你回来只为带走孩子。',
 'I sent a wreath. It seemed only fair.','我送了花圈。礼尚往来嘛。'],
 ['Lady Agatha Rook','Mother of the groom','a forged guardianship order',
 'For three years your granddaughter has slept with her hand wrapped around your thumb. This morning she asked whether the lady in the black veil was the mother in her photograph.',
 'You forged a court seal to make yourself the child’s permanent guardian. Sebastian had the real order in his pocket. He planned to read it aloud at supper and sell your silence to Lenora.',
 '三年来孙女每晚都握着你的拇指入睡。今早她问你，黑纱下的女人是不是照片里的妈妈。',
 '你伪造法院印章，想成为孩子的永久监护人。塞巴斯蒂安口袋里有真正的裁定书。他打算在晚宴上宣读，再找莱诺拉讨价还价。',
 'The seating plan took me six weeks. Nobody move.','座位表我排了六个星期。都别动。'],
 ['Benedict Pike','The jeweller','two counterfeit wedding bands',
 'Your father set the stones in the chapel windows. You work at his bench with a magnifying glass and a tremor that gets worse whenever someone watches.',
 'You pawned the wedding bands for your father’s care and delivered plated copies. Sebastian scratched one against a pew. He promised to display both rings in your shop window beside the pawn ticket.',
 '礼拜堂彩窗上的宝石出自父亲之手。如今你坐在他的工作台前，握着放大镜，有人看时手抖得更厉害。',
 '为了支付父亲的护理费，你典当婚戒，交了镀金赝品。塞巴斯蒂安拿戒指在长椅上一刮就发现了。他扬言要把两枚戒指和当票一起摆进你的橱窗。',
 'If the cat coughs, please bring me a saucer.','猫要是咳嗽，劳驾给我拿个小碟子。'],
 ['Dahlia Finch','The photographer','a funeral photograph sold twice',
 'Lenora was the first person who paid you to take a portrait. Three years later you photographed her funeral and spotted her face in the carriage window when you developed the plate.',
 'You sold Sebastian the negative and promised there were no copies. Yesterday you sold a second print to a newspaper. He had the editor’s telegram. If Lenora learns who put her daughter on the front page, you lose your oldest friend.',
 '莱诺拉是第一个花钱请你拍肖像的人。三年后你拍了她的葬礼，冲洗底片时在马车窗里看到了她的脸。',
 '你把底片卖给塞巴斯蒂安，保证没有副本。昨天你又卖了一张给报社。他手里有编辑的电报。莱诺拉若知道是谁让女儿上了头版，你就会失去最老的朋友。',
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
