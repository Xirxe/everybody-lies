'use strict';
const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let zh=localStorage.getItem('raven.lang')==='zh',db=Packs.library(),id='',draft,stepN=0,who=0,roomN=0,dirty=false;
const t=(en,cn)=>zh?cn:en;
const labels={ 'Main menu':'主菜单','Case Creator':'案件工坊','My cases':'我的案件','New case':'新建案件','Import JSON':'导入 JSON','Saved in this browser. Export a copy to move it elsewhere.':'仅保存在此浏览器中。可导出备份。','Save case':'保存案件','Test 60 seeds':'测试 60 局','Export JSON':'导出 JSON','Save & play':'保存并试玩'};
const bases=['hotel','theatre','wedding'];
function template(base){
 if(base==='wedding')return Packs.clean({...Wedding,version:1,title:Wedding.title+' · Remix'});
 const e=Engine.create(base),s=settings[base];
 return {version:1,base,title:episodes[base].title+' · Remix',place:episodes[base].place,victim:episodes[base].victim,line:s.synopsis,scene:base==='hotel'?6:8,
 cast:e.cast.slice(0,6).map((x,i)=>({name:x.name,role:x.role,history:base==='hotel'?Stories[x.id][0]:Season.theatre[i][5],secret:x.secrets[0],stakes:base==='hotel'?Stories[x.id][1]:Season.theatre[i][6],face:s.faces[i]})),
 rooms:Object.entries(e.rooms).map(([name,objects])=>({name,objects:objects.slice(0,3)}))}
}
function status(msg=''){$('status').textContent=msg}
function canLeave(){return !dirty||confirm(t('Discard unsaved edits?','舍弃未保存的修改？'))}
function load(key,p){id=key;draft=structuredClone(p);stepN=who=roomN=0;dirty=!key;status();render()}
function field(obj,k,label,n=40){
 return '<label>'+label+(n>100?'<textarea maxlength="'+n+'" data-key="'+k+'">'+esc(obj[k]??'')+'</textarea>':'<input maxlength="'+n+'" data-key="'+k+'" value="'+esc(obj[k]??'')+'">')+'</label>'
}
const button=(cmd,k,label,active)=>'<button type="button" data-act="'+cmd+'" data-index="'+k+'" class="'+(active?'on':'')+'">'+label+'</button>';
function render(){
 document.documentElement.lang=t('en','zh-CN');
 for(const el of document.querySelectorAll('header a,header h2,aside small,aside>button,aside p,footer button')){
  el.dataset.key??=el.textContent;el.textContent=zh?labels[el.dataset.key]:el.dataset.key
 }
 $('lang').textContent=t('简体中文','English');
 $('shelf').innerHTML=Object.entries(db).map(([k,p])=>button('load',k,esc(p.title),k===id)).join('');
 $('steps').innerHTML=[t('Case file','案卷'),t('Six suspects','六名嫌疑人'),t('Venue map','场景地图')].map((x,i)=>button('tab',i,x,i===stepN)).join('');
 let html='',p=draft;
 if(stepN===0){
  html='<div class="row">'+button('base',0,t('Portraits & scent','照片与香气'),p.base==='hotel')+button('base',1,t('Capes & masks','披风与面具'),p.base==='theatre')+button('base',2,t('Ribbons & pins','腕带与胸针'),p.base==='wedding')+'</div><p class="muted">'+t('Choose the evidence system. Keep the two trails plausible in your story. The victim threatens to expose a secret at 9:30 PM.','选择线索机制，确保故事与两条证据链吻合。死者威胁要揭露秘密，晚上九点半遇害。')+'</p>'+
   field(p,'title',t('Case title','案件名'),64)+'<div class="grid">'+field(p,'place',t('Venue','地点'),55)+field(p,'victim',t('Victim','死者'),32)+'</div>'+field(p,'line',t('Public briefing · no spoilers','公开简介 · 请勿剧透'),460)+field(p,'lineZh',t('Chinese briefing · optional','中文简介 · 可选'),460)+
   '<p class="muted">'+t('Write in either language. Add optional Chinese versions of the briefing and private stories. Use bilingual names and short secrets for mixed groups. Avoid <, > and &. Names and search labels must also avoid colons, commas, double quotes and pipes.','可用中英文创作。简介和个人故事可另填中文版本。混合语言组可使用双语姓名和秘密短语。请勿使用尖括号或 & 符号。名称及搜索标签还需避免英文冒号、逗号、双引号及竖线。')+'</p><div class="row">'+button('reset',0,t('Load hotel template','载入酒店模板'))+button('reset',1,t('Load theatre template','载入剧院模板'))+button('reset',2,t('Load wedding template','载入婚礼模板'))+(id?button('copy',0,t('Duplicate','复制'))+button('delete',0,t('Delete','删除')):'')+'</div>'
 }else if(stepN===1){
  const x=p.cast[who];
  html='<div class="row portraits">'+p.cast.map((y,i)=>button('who',i,faceAt(y.face,36)+esc(y.name),i===who)).join('')+'</div><div class="grid">'+field(x,'name',t('Name','姓名'),32)+field(x,'role',t('Public role','公开身份'))+'</div>'+
   field(x,'history',t('Private backstory','个人背景'),460)+field(x,'secret',t('Secret · short phrase for clues','秘密 · 用于线索的短语'),95)+field(x,'stakes',t('What happened and what you stand to lose','丑闻始末与代价'),460)+field(x,'historyZh',t('Chinese backstory · optional','中文人物背景 · 可选'),460)+field(x,'stakesZh',t('Chinese scandal details · optional','中文丑闻详情 · 可选'),460)+
   '<details><summary>'+t('Change portrait','更换头像')+'</summary><div class="row portraits">'+[...Array(14).keys(),24,25,26,27,28,29,30].map(i=>button('portrait',i,faceAt(i,38),x.face===i)).join('')+'</div></details>'
 }else{
  const r=p.rooms[roomN];
  html='<p class="muted">'+t('Rooms 1–6 belong to suspects in cast order. Everyone starts in room 8. The star marks the murder scene.','前六个房间依次对应六名嫌疑人。所有人从八号房间开始搜证。星号表示案发现场。')+'</p><div class="roomGrid">'+p.rooms.map((y,i)=>button('room',i,(i===p.scene?'★ ':'')+(i+1)+' · '+esc(y.name),roomN===i)).join('')+'</div>'+field(r,'name',t('Room','房间'),30)+r.objects.map((o,i)=>field(r.objects,i,t('Search spot ','搜索点 ')+(i+1),27)).join('')+button('scene',roomN,t('Set murder scene','设为案发现场'),p.scene===roomN)
 }
 $('editor').innerHTML=html
}
function checked(count){
 const p=Packs.clean(draft),e=Engine.create('custom',p);
 for(let i=0;i<count;i++){
  const result=e.validate(e.generate('workshop-'+i,Season.order[i%3]));
  if(!result.ok)throw Error(result.errors.join(', '))
 }
 return p
}
function save(){
 const p=checked(3),key=id||'case-'+Array.from(crypto.getRandomValues(new Uint32Array(4)),v=>v.toString(36)).join('-'),next={...Packs.library(),[key]:p};
 localStorage.setItem('raven.packs',JSON.stringify(next));db=next;id=key;draft=structuredClone(p);dirty=false;render();status(t('Saved · available in solo play and online hosting.','已保存 · 单人及联机建房均可选。'))
}
$('editor').oninput=e=>{
 const k=e.target.dataset.key,obj=stepN===0?draft:stepN===1?draft.cast[who]:k==='name'?draft.rooms[roomN]:draft.rooms[roomN].objects;
 obj[k]=e.target.value;dirty=true;status();
 const el=document.querySelector('[data-act="room"][data-index="'+roomN+'"]');
 if(el&&k==='name')el.textContent=(roomN===draft.scene?'★ ':'')+(roomN+1)+' · '+obj[k]
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const key=b.dataset.index,n=Number(key);
 try{
 switch(b.dataset.act||b.id){
 case 'lang':zh=!zh;localStorage.setItem('raven.lang',zh?'zh':'en');break;
 case 'tab':stepN=n;break;
 case 'room':roomN=n;break;
 case 'who':who=n;break;
 case 'portrait':draft.cast[who].face=n;dirty=true;break;
 case 'scene':draft.scene=n;dirty=true;break;
 case 'base':draft.base=bases[n];dirty=true;break;
 case 'load':if(canLeave())load(key,db[key]);return;
 case 'add':if(canLeave())load('',template('hotel'));return;
 case 'reset':if(canLeave())load('',template(bases[n]));return;
 case 'copy':load('',{...draft,title:draft.title.slice(0,55)+' · Copy'});return;
 case 'delete':if(confirm(t('Delete this saved case?','删除此案件？'))){const next=Packs.library();delete next[id];localStorage.setItem('raven.packs',JSON.stringify(next));db=next;load('',template('hotel'))}return;
 case 'import':$('file').click();return;
 case 'validate':checked(60);status(t('60 cases passed · both paths solve uniquely across three difficulties.','60 局测试通过 · 三种难度的两条线索链均能独立锁定凶手。'));return;
 case 'save':save();return;
 case 'play':save();location.href='index.html?play='+id;return;
 case 'export':{
 const p=checked(3),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(p,null,2)],{type:'application/json'}));a.download='case-'+p.title.replace(/[^\p{L}\p{N}]+/gu,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);status(t('Export contains all private stories. Share only with authors.','导出文件包含所有秘密，请仅与作者分享。'));return}
 default:return
 }
 status();render()
 }catch(err){status(err.message)}
});
$('file').onchange=async e=>{
 try{const f=e.target.files[0];if(!f)return;if(f.size>64000)throw Error('64 KB max');
 const p=Packs.clean(JSON.parse(await f.text()));if(canLeave())load('',p)}
 catch(err){status(err.message)}finally{e.target.value=''}
};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}});
load('',template('hotel'));dirty=false;
document.getElementById('editor').addEventListener('submit',e=>e.preventDefault());
