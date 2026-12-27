'use strict';
// Portrait indexes are zero-based, read left to right across the cast sheet.
const settings={
 hotel:{faces:[0,1,2,3,4,5,14],victim:6,caption:'New Year’s Eve · 1934',
 synopsis:'Snow has closed the mountain road. At 9:30, hotelier Victor Blackwood dies before he can make his announcement. Six dinner guests remain. Can a photograph put one of them in the right place at the wrong time?',
 plan:[0,6,1,2,7,5,3,8,4],icons:['bed','bed','key','pot','piano','flower','desk','bell','plate']},
 theatre:{faces:[8,9,10,11,12,13,14],victim:7,caption:'Opening night · 9:30 PM',
 synopsis:'The audience applauds for seven minutes. Laurent Marot never gets up for his bow. Six suspects wore masks tonight. Can you work out who was actually inside the costume the usher saw?',
 plan:[0,6,3,1,8,4,2,7,5],icons:['mirror','cup','desk','coat','piano','seat','rope','bell','curtain']}
};
function faceAt(i,size=42){
 if(i>=24)return '<span aria-hidden="true" class="face vowFace" style="--size:'+size+'px;background-position:'+((i%4)*100/3)+'% '+(i<28?59:95)+'%"></span>';
 return '<span aria-hidden="true" class="face" style="--size:'+size+'px;background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*100/3)+'%"></span>'
}
function face(id,size=42,mood){
 const i=E.cast.findIndex(p=>p.id===id);
 if(i>=0&&i<6&&['hotel','theatre','wedding'].includes(episode)){
  const row=mood==='Furious'?2:mood==='Rattled'?1:0;
  return '<span aria-hidden="true" class="face inked" style="--size:'+size+'px;background-image:url('+episode+'-cast.webp);background-position:'+i*20+'% '+row*50+'%"></span>'
 }
 return i<0?'':faceAt(settings[episode].faces[i],size)
}
function brief(ep){
 const s=settings[ep],c=episodes[ep];
 return '<div class="brief"><div class="row">'+faceAt(s.victim,54)+'<div><small>'+s.caption+'</small><br><b>'+c.victim+' · Victim</b></div></div><p>'+authored(s.synopsis,casePacks[ep]?.lineZh)+'</p><em>'+c.place+' · Six suspects</em></div>'
}
function castRow(){
 return '<div class="castRow">'+join(E.cast.map(p=>'<button type="button" data-seat="'+p.id+'" aria-pressed="'+(p.id==='detective')+'" title="'+h(p.name+' · '+p.role)+'">'+face(p.id,51)+'<span>'+p.name.replace('Lady ','').replace('The ','').replace('Dr. ','').replace('Mrs. ','').replace('Madame ','').split(' ')[0]+'</span></button>'))+'<button type="button" data-seat="random" aria-pressed="false"><b style="font-size:34px">?</b>Random</button></div>'
}
function reflectSeat(){
 for(const item of game.querySelectorAll('[data-seat]'))item.setAttribute('aria-pressed',String(item.dataset.seat===$('role').value))
}
document.addEventListener('change',e=>{
 if(e.target.id==='role')reflectSeat();
 if(e.target.id==='episode')$('hostBrief').innerHTML=brief(e.target.value)
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-seat]');
 if(b){$('role').value=b.dataset.seat;reflectSeat()}
});
const drawings={
 bed:'M3 19V6m0 10h26v4M4 10h7v5M12 9h14q3 0 3 3v4M4 19h24',
 key:'M13 12a5 5 0 1 0 0 .1M13 12h16m-3 0v5m-4-5v3',
 pot:'M3 10h26M6 11v7q0 3 3 3h14q3 0 3-3v-7M7 8Q16 2 25 8M16 5V3',
 piano:'M3 5h26v15H3zM8 6v13m5-13v13m6-13v13m5-13v13M9 6v7m5-7v7m11-7v7',
 flower:'M16 15Q1 15 5 6Q15 6 16 15Q16 4 27 6Q27 15 16 15M16 12Q11 7 16 2Q21 7 16 12M10 16l2 6h8l2-6z',
 desk:'M3 12h26v3H3zM6 16v5m20-5v5M10 12V8M5 8l3-5h4l3 5zM18 10h7',
 bell:'M3 20h26M6 17a10 10 0 0 1 20 0zM16 7V4m-3 0h6',
 plate:'M23 12a7 7 0 1 0 0 .1M5 3v18M3 3v6h4V3m21 18V3l-2 9h2',
 mirror:'M24 10a8 8 0 1 0 0 .1M16 18v4m-5 0h10M12 11l5-5m-2 7 4-4',
 cup:'M5 8h18q0 10-9 10T5 8M23 9q10 0-1 6M4 21h22M12 5V2m5 3V2',
 coat:'M13 6a3 3 0 1 1 3 3v2L2 19h28L16 11',
 seat:'M7 12V7q0-4 4-4h10q4 0 4 4v5M4 11h5v4h14v-4h5v8H4zM7 19v3m18-3v3',
 rope:'M4 3h24M12 3v12a5 5 0 1 0 10 0V3m-5 0v13',
 curtain:'M3 21V3h26v18l-5-6Q17 13 16 4Q15 13 8 15L3 21M8 15l3 6m13-6-3 6'
};
function floorPlan(room,a){
 const s=settings[episode],names=Object.keys(E.rooms);
 return '<nav aria-label="Venue map" class="floor">'+join(s.plan.map(i=>{
  const r=names[i],current=room===r,objects=E.rooms[r],count=objects.filter(o=>a.searched.includes(r+'|'+o)).length;
  return '<button aria-label="'+h(r)+'" aria-current="'+(current?'location':'false')+'" data-do="room:'+h(r)+'">'+
   (current?face(g.player,34):'<svg aria-hidden="true" viewBox="0 0 32 24"><path d="'+drawings[s.icons[i]]+'"/></svg>')+
   '<b>'+r+'</b><span class="pips" title="'+count+' of '+objects.length+' searched">'+objects.map((_,j)=>'<i class="'+(j<count?'done':'')+'"></i>').join('')+'</span></button>'
 } ))+'</nav><div class="legend">Your portrait marks your room · Filled dots track searches</div>'
}
