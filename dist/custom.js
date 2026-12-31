function authored(source,translation){
 return translation?'<span data-zh="'+h(translation)+'">'+h(source)+'</span>':h(source)
}
const casePacks=Object.create(null);
function registerPack(key,p,visible=true){
 casePacks[key]=p;
 const original=settings[p.base]||settings.hotel;
 settings[key]={...original,faces:[...p.cast.map(x=>x.face),14],caption:'9:30 PM',synopsis:p.line,plan:[0,1,2,3,4,5,6,7,8]};
 Object.defineProperty(episodes,key,{value:{title:p.title,place:p.place,victim:p.victim,line:p.line,stars:'✦',focus:episodes[p.base]?.focus||"Wedding ribbons & lapel pins"},enumerable:visible,configurable:true})
}
registerPack('wedding',Wedding);
Object.assign(episodes.wedding,{stars:'★★★',focus:'The funeral & the fatal rehearsal'});
Object.assign(settings.wedding,{victim:30,caption:'Midnight vows · 1936',icons:['mirror','desk','flower','seat','key','mirror','bell','flower','curtain']});
for(const [key,p] of Object.entries(Packs.library()))registerPack(key,p);
function customLine(i){
 const p=casePacks[episode],x=p.cast[i-3];
 if(episode==='wedding'){
  if(x)return [x.role,x.name,authored('“'+x.quip+'”','“'+x.quipZh+'”'),p.place];
  return [
   ['Midnight vows · 1936',p.place,authored(p.line,p.lineZh),authored('Alice, the groom’s little girl, is safe with her governess. The organist is still playing the entrance march.','新郎的小女儿爱丽丝由家庭教师照看，平安无事。管风琴师还在弹入场曲。')],
   ['Edgar · Master of ceremonies','The officiant',authored('Edgar asked if anyone knew of an impediment. “Yes,” said Lenora. “Yes,” said Kit. “Oh, for God’s sake,” said Violet.','埃德加问有谁反对这门婚事。“我。”莱诺拉说。“我。”基特说。“老天爷啊。”薇奥莱特说。'),authored('“One at a time, please. I have only the one pen.”','“请一个一个来。我只有一支笔。”')],
   ['Ink · Assistant detective','The ring bearer',authored('The cushion is empty. Ink rattles when she walks.','戒枕空空如也。墨墨走起路来叮当响。'),authored('“Please search the chapel,” says Edgar. “I shall search the cat.”','“请各位搜查礼拜堂，”埃德加说，“猫交给我。”')]
  ][i]
 }
 if(x)return [x.role,x.name,p.place,'Everyone has something to hide.'];
 return [[p.place,p.title,authored(p.line,p.lineZh),episodes[p.base].focus],['9:30 PM',p.victim,p.place,'One of you did it'],['Edgar · Rules of the house','How to play','Everyone has something to hide.','Pin related pieces of evidence below. Compare a physical trace with a list, then account for any changes. Your findings stay on your screen.']][i]
}
