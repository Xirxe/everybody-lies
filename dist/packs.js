// Shared format. Reconstruct a bounded, plain data object on import and room creation.
const Packs=(()=>{
 function clean(p){
  function need(ok,key){if(!ok)throw Error('Check field / 请检查 · '+key)}
  function str(x,k,n=40,identifier=false){
   need(typeof x==='string'&&x.trim()&&x.length<=n&&!/[<>&\u0000-\u001f]/u.test(x),k);
   x=x.trim();
   if(identifier)need(!/[:|",]/.test(x)&&!(x in Object.prototype)&&x!=='No claim'&&!/^\d+$/.test(x),k);
   return x
  }
  const translation=(value,k)=>value?str(value,k,460):'';
  function list(a,k,n,fn){need(Array.isArray(a)&&a.length===n,k);return a.map(fn)}
  function unique(a,k){need(new Set(a.map(x=>x.toLowerCase())).size===a.length,k)}
  need(p?.version===1&&['hotel','theatre','wedding'].includes(p.base),'format');
  const victim=str(p.victim,'Victim',32,true);
  const cast=list(p.cast,'Cast',6,(x,i)=>{
   const t='Suspect '+(i+1);
   need(Number.isInteger(x.face)&&((x.face>=0&&x.face<14)||(x.face>=24&&x.face<=30)),t+' portrait');
   return {historyZh:translation(x.historyZh,t+' 中文背景'),stakesZh:translation(x.stakesZh,t+' 中文丑闻'),name:str(x.name,t+' name',32,true),role:str(x.role,t+' role'),face:x.face,history:str(x.history,t+' history',460),secret:str(x.secret,t+' secret',95),stakes:str(x.stakes,t+' stakes',460)}
  });
  unique([...cast.map(x=>x.name),victim,'The Detective'],'Names');
  unique(cast.map(x=>x.secret),'Secrets');
  const rooms=list(p.rooms,'Rooms',9,(r,i)=>{
   const name=str(r.name,'Room '+(i+1),30,true);
   const objects=list(r.objects,name,3,x=>str(x,name,27,true));unique(objects,name);
   return {name,objects}
  });
  unique(rooms.map(r=>r.name),'Room names');
  need(Number.isInteger(p.scene)&&p.scene>=0&&p.scene<9,'Scene');
  return {lineZh:translation(p.lineZh,'中文简介'),version:1,base:p.base,title:str(p.title,'Title',64),place:str(p.place,'Venue',55),line:str(p.line,'Premise',460),victim,cast,rooms,scene:p.scene}
 }
 function library(){try{return Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem('raven.packs')||'{}')).filter(([k])=>/^case-[a-z0-9-]+$/.test(k)).map(([k,p])=>[k,clean(p)]))}catch{return {}}}
 return {clean,library}
})();
if(typeof module==='object')module.exports=Packs;
