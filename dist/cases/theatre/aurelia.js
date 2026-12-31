// The cue and Laurent's intended audience are independent of the culprit.
const Aurelia=(()=>{
 const words=new Map();
 function l(en,cn){words.set(en,cn);return en}
 const preview=l('Laurent Marot loved a standing ovation. Tonight he promised to give six people in the company their first proper credit, by reading their secrets aloud at the curtain call. Six masks left the stage. One came back. The house applauded his death for seven minutes.','洛朗·马罗最爱全场起立鼓掌。今晚，他答应在谢幕时让剧团里六个人好好出一次名，亲口念出他们的秘密。六名面具客退场，只有一人折返。观众为他的死鼓了七分钟掌。');
 const exit=l('At 9:25 six masked figures leave the stage.','九点二十五分，六名面具客退场。');
 const opening=l(exit+' The script calls for Laurent to die alone. At 9:30 one mask returns.','九点二十五分，六名面具客退场。剧本里，洛朗应该独自死去。九点半，一名面具客折返。');
 const second=l('One blow. Laurent falls on cue. In the front row, a critic underlines the word “inspired” twice.','只一下，洛朗应声倒地，分秒不差。前排的剧评家在“神来之笔”下面划了两道线。');
 const focus=l('Stage cues & mistaken identity','舞台提示与身份错认');
 const plans=[
 [l('The live broadcast','电台直播'),l('A red light still burns above the footlights. Nobody told the radio producer to cut the feed.','脚灯上方的红灯还亮着。没人通知电台导播切断信号。'),l('Keep the microphone live through the bows. I have six names to thank, and six little stories their families ought to hear.','谢幕时别关麦克风。我要感谢六个人，顺便给他们的家人讲六个小故事。'),l('Laurent was going to broadcast your secret to every wireless in the city.','洛朗要让全城的收音机播出你的秘密。')],
 [l('The morning edition','明晨头版'),l('The theatre critic has brought a stenographer and six blank portrait mounts.','剧评家带了一位速记员和六张空白相框卡。'),l('Leave room on the front page. Six portraits, six confessions. I shall supply the confessions myself at the bows.','头版留给我。六张照片，六份自白。谢幕时我亲自替他们念。'),l('Laurent had promised your secret to the morning paper.','洛朗答应把你的秘密交给晨报。')],
 [l('The touring contract','巡演合约'),l('Six unsigned contracts lie in the royal box. A fountain pen leaks onto the top sheet.','贵宾包厢里放着六份未签的合约。钢笔漏了墨，洇湿了第一页。'),l('Wait until my curtain speech before signing. Once you hear what these six have done, you may prefer a solo tour.','等我谢幕致辞后再签。听完这六个人的事，你们或许更想安排我独自巡演。'),l('Laurent meant to use your secret to get you dropped from the tour.','洛朗要揭开你的秘密，把你踢出巡演。')]
 ];
 const scenes=[
 [l('The velvet ghost','丝绒幽灵'),l('The usher saw a sweep of velvet just as the masked figure struck Laurent with the sceptre.','引座员看见丝绒一闪，面具客用权杖击倒了洛朗。'),l('You came back in your cape and struck Laurent with the sceptre. The usher saw the fabric.','你披着斗篷折返，用权杖击倒洛朗。引座员看到了那块布料。')],
 [l('The silent bell','无声之铃'),l('In the blackout, a single ankle bell rang as the masked figure struck with the bronze crown. Each dancer had a bell.','熄灯时，面具客用铜冠行凶，响起一声脚铃。每位舞者都戴着铃。'),l('You came back as the lights faded and struck Laurent with the crown. You forgot to muffle your bell.','灯光暗下时你折返，用铜冠击倒洛朗。你忘了捂住脚铃。')],
 [l('The painted moon','彩绘月亮'),l('The masked figure struck with the moon staff. Fresh paint on its grip took a perfect print of the attacker’s glove.','面具客用月杖行凶。杖柄油漆未干，清晰印下了凶手的手套纹路。'),l('You returned for the moon staff and struck Laurent. Wet paint lifted the pattern of your glove.','你折返拿起月杖击倒了洛朗。没干的油漆印下了手套的花纹。')]
 ];
 const props=[null,
 [[l('low','低音'),l('middle','中音'),l('high','高音')],l('Orchestra recording','乐池录音'),l('Bell tuning chart','脚铃音高表'),l('A second echo','第二声回响'),l('The conductor’s pencil','指挥的铅笔批注'),l('The recording caught one bell. Its pitch was','录音里只响了一只铃，音高为'),l('Rehearsal pitches','彩排音高'),l('The echo comes from a twin clapper. These performers wore twin clappers','回声来自双铃舌。这些人佩戴双铃舌'),l('Two pitches were exchanged before the finale. Clappers stayed with their owners','终场前两组音高互换，铃舌仍归原主')],
 [[l('stars','星形'),l('waves','波纹'),l('roses','玫瑰')],l('Wet paint','湿漆'),l('Glove designs','手套图样'),l('The thumbprint','拇指印'),l('Wardrobe erratum','服装间更正单'),l('The paint on the staff bears a glove print','杖柄油漆上留下手套印'),l('Original palm patterns','原定掌心花纹'),l('The print has a patched thumb. These gloves were patched','拇指处有补丁。这些手套打过补丁'),l('Two palm patterns were exchanged before stitching. The thumb repairs did not change','缝制前调换了两组掌心花纹，拇指修补记录没变')]
 ];
 const plots=[
 [l('The phantom encore','幽灵返场'),l('paid for a second curtain call','花钱买了第二次谢幕'),l('hired a dozen people to applaud','雇了十二个人鼓掌'),l('thought the cheering was for the understudy','以为掌声是给替补的')],
 [l('The understudy’s flowers','替补的花束'),l('ordered roses under Laurent’s name','以洛朗的名义订了玫瑰'),l('slipped a resignation into the bouquet','把辞呈塞进花束'),l('mistook the note for a love letter','误把那张纸条当成情书')],
 [l('The pirate recording','盗录唱片'),l('sold the rights to a secret recording','卖掉了秘密录音的版权'),l('hid a wax cylinder in the scenery','把录音蜡筒藏进布景'),l('believed the cylinder held a confession','以为蜡筒里录的是自白')]
 ];
 const paper=l('Laurent’s instructions for the bows','洛朗的谢幕指示');
 const check=l('Check the finale revision.','请核对终场更改记录。');
 const same=l('No changes after rehearsal.','彩排后没有改动。');
 const only=l('Only one performer fits','只有一人符合');
 const heard=l('The usher described a familiar walk. I think I know who it was','听引座员描述那人的步态，我觉得是');
 function cast(seed,rng){
  const r=rng(seed+'|aurelia-1'),pick=()=>Math.floor(r()*3);
  const i=pick(),j=pick(),k=pick();
  return {scene:scenes[i],act:plans[j],prop:props[i],plots:[plots[k],plots[(k+1+(r()<.5?0:1))%3]]}
 }
 function trail(p,make,a,b,rows,second,list,twist,standard,killer){
  const record=[p[6],...rows.map(([key,ids])=>key+' — '+list(ids))];
  const detail=[p[7],list(second)],change=[p[8],a,b];
  make(0,'observation',[p[5],a,twist?check:same].join(' · '),{value:a});
  make(1,'list',record.join(' · '),{pairs:rows});
  if(twist)make(3,'correction',change.join(' · '),{swap:[a,b]});
  if(standard)make(2,'detail',detail.join(' · '),{members:second});
  return [p[5],a,...record,...(twist?change:[]),...(standard?detail:[]),only,killer].join(' · ')
 }
 return {words,preview,exit,opening,second,focus,cast,trail,paper,heard}
})();
if(typeof module==='object')module.exports=Aurelia;
