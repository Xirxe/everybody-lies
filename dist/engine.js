/* Pure domain logic. The browser is a demo host; move this module to an authoritative server for multiplayer. */
(function(root){
const SeasonData=typeof module==="object"?require("./season"):Season;
function create(episode="hotel",pack=null){
if(episode==='wedding')pack=typeof module==='object'?require('./wedding'):Wedding;
const stage=(pack?.base||episode)==="theatre";
"use strict";
const baseCast=[
{id:"eleanor",name:"Eleanor Blackwood",role:"The Wife",color:"#a45669",initial:"EB",home:"Suite 101",trait:"Poised, protective, quietly ruthless",secrets:["a planned separation and concealed savings","a disputed marriage settlement","a secret sale of family heirlooms"]},
{id:"julian",name:"Julian Blackwood",role:"The Heir",color:"#b38b50",initial:"JB",home:"Suite 102",trait:"Charming, impulsive, proud",secrets:["gambling debts paid with hotel funds","a forged family signature","a disputed inheritance claim"]},
{id:"finch",name:"Mrs. Finch",role:"The Housekeeper",color:"#718b70",initial:"MF",home:"Staff quarters",trait:"Observant, loyal, reserved",secrets:["a suppressed family birth record","an unauthorized payment to a former employee","a stolen letter from Victor"]},
{id:"hugo",name:"Hugo Bell",role:"The Chef",color:"#b96a47",initial:"HB",home:"Kitchen",trait:"Theatrical, volatile, competitive",secrets:["unpaid wages and a planned walkout","a forged culinary award","a secret competing restaurant venture"]},
{id:"vivienne",name:"Vivienne Vale",role:"The Entertainer",color:"#9369a1",initial:"VV",home:"Lounge",trait:"Witty, ambitious, guarded",secrets:["a concealed former identity","a contract Victor threatened to cancel","a private relationship Victor opposed"]},
{id:"arthur",name:"Dr. Arthur Graves",role:"The Physician",color:"#548f94",initial:"AG",home:"Conservatory",trait:"Precise, anxious, defensive",secrets:["an altered professional record","an outstanding debt to Victor","a disputed confidential diagnosis"]},
{id:"detective",name:"The Detective",role:"Investigator",color:"#5e789d",initial:"D",home:"Lobby",trait:"Curious, persistent, impartial"}
];
const site=pack?.rooms.map(x=>x.name);
const cast=pack?baseCast.map((p,i)=>i===6?{...p,home:site[7]}:{...p,name:pack.cast[i].name,role:pack.cast[i].role,initial:pack.cast[i].name.split(' ').map(x=>x[0]).join('').slice(0,2),home:site[i],secrets:[pack.cast[i].secret]}):stage?SeasonData.configure(baseCast):baseCast;
const suspects=cast.slice(0,6), ids=suspects.map(x=>x.id), name=id=>cast.find(x=>x.id===id)?.name||pack?.victim||(stage?"Laurent Marot":"Victor Blackwood");
const rooms=pack?Object.fromEntries(pack.rooms.map(r=>[r.name,r.objects])):stage?SeasonData.venues:{"Suite 101":["Dressing table","Travel case","Writing desk"],"Suite 102":["Bedside drawer","Suitcase","Coat rack"],"Staff quarters":["Locker","Laundry basket","Noticeboard"],"Kitchen":["Recipe book","Pantry","Counter"],"Lounge":["Piano bench","Bar cabinet","Side table"],"Conservatory":["Plant shelf","Garden bench","Cabinet"],"Owner’s study":["Desk","Clock","Bookcase","Safe"],"Lobby":["Reception register","Key rack","Lost property","Bell desk"],"Dining room":["Sideboard","Reserved table","Menu stand"]};
const times=["8:00 PM","8:30 PM","9:00 PM","9:30 PM","10:00 PM"];
const clone=x=>JSON.parse(JSON.stringify(x));
function rng(seed){let h=2166136261;for(const c of String(seed)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return ()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
function generate(seed,level="Standard"){
if(!SeasonData.order.includes(level))throw Error("Unknown difficulty");
const victim=pack?pack.victim:stage?"Laurent":"Victor";
seed=String(seed);const r=rng(seed),pick=a=>a[Math.floor(r()*a.length)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const culprit=pick(ids), order=shuffle(ids), deathRoom=pack?site[pack.scene]:stage?"Main stage":pick(["Owner’s study","Dining room","Conservatory"]), incident=pick(["a fatal confrontation","a deliberate fatal attack","a fatal struggle"]);
const book=episode==='wedding'?(typeof module==='object'?require('./chapel'):Chapel):stage&&!pack?(typeof module==='object'?require('./aurelia'):Aurelia):episode==='hotel'&&!pack?(typeof module==='object'?require('./victor'):Victor):null;
const scenario=book?.cast(seed,rng);
const secrets=Object.fromEntries(suspects.map((p,i)=>[p.id,scenario?.variants?p.secrets[scenario.variants[i]]:pick(p.secrets)]));
const relationships=[],events=[],evidence=[],witnesses=[];const codeMap=Object.fromEntries(shuffle(ids).map((id,i)=>[id,["RAVEN","IVY","MOON","LARK","ONYX","ASH"][i]]));
const slots={}; const addEvent=(slot,room,actors,description)=>{const e={id:"T"+String(events.length+1).padStart(2,"0"),slot,time:times[slot],room,actors,description};events.push(e);return e};
const put=(title,room,description,eventId,kind,facts=[],related=[])=>{const occupied=evidence.filter(e=>e.room===room).map(e=>e.object);const free=rooms[room].filter(o=>!occupied.includes(o));const object=pick(free.length?free:rooms[room]);const e={id:"E"+String(evidence.length+1).padStart(2,"0"),title,room,object,description,eventId,kind,facts,related};evidence.push(e);return e};
addEvent(0,pack?site[7]:stage?"Main stage":"Dining room",[...ids,"victor"],episode==="wedding"?"The wedding party gathers for rehearsal.":pack?"The guests assemble.":stage?"The company gathers for the overture.":"The New Year’s dinner begins.");
// A cycle of confidential relationships is connected by construction; two disjoint meeting rounds establish each edge.
for(let i=0;i<6;i++){const a=order[i],b=order[(i+1)%6],slot=i%2?2:1,room=(pack?[site[6],site[7],site[8]]:stage?["Wardrobe","Lobby","Backstage"]:["Lounge","Lobby","Kitchen"])[Math.floor(i/2)];const type=pick(["confidence","favor","private agreement"]);relationships.push({a,b,type,description:name(a)+" confided in "+name(b)+" about "+secrets[a]+".",secretOwner:a});const e=addEvent(slot,room,[a,b],name(a)+" and "+name(b)+" discussed "+secrets[a]+".");const clueRoom=pick([suspects.find(p=>p.id===a).home,room]);put("Private correspondence",clueRoom,"A note from "+name(a)+" to "+name(b)+" references "+secrets[a]+".",e.id,"Secret",[{type:"relationship",a,b}],[a,b]);witnesses.push({id:"W"+(witnesses.length+1),actor:b,eventId:e.id,text:"At "+times[slot]+", "+name(a)+" told me about "+secrets[a]+".",claim:{type:"location",subject:a,slot,room}})}
// At the decisive moment every suspect has precisely one location; independent records constrain candidates.
const alternatives=shuffle(Object.keys(rooms).filter(x=>x!==deathRoom)).slice(0,5);let k=0;
for(const id of ids){
 const room=id===culprit?deathRoom:alternatives[k++];
 addEvent(3,room,id===culprit?[id,"victor"]:[id],id===culprit?name(id)+" was involved in "+incident+" with "+victim+".":name(id)+" was present in "+room+".")
}
const motive=victim+" threatened to expose "+secrets[culprit]+".";
addEvent(4,deathRoom,["detective"],"The detective arrives after the death is reported.");
events.sort((a,b)=>a.slot-b.slot||a.id.localeCompare(b.id));
const dossiers={};
for(const p of cast){const id=p.id,isC=id===culprit;dossiers[id]={id,role:isC?"Murderer":id==="detective"?"Investigator":"Innocent",secret:secrets[id]||"No private scandal.",background:id==="detective"?"You arrived after the incident. Establish the truth.":isC?motive:victim+" knew about "+secrets[id]+".",timeline:events.filter(e=>e.actors.includes(id)).map(e=>({id:e.id,slot:e.slot,time:e.time,room:e.room,description:e.description})),knowledge:witnesses.filter(w=>w.actor===id).map(w=>({...w})),relationships:relationships.filter(e=>e.a===id||e.b===id),objectives:isC?["Avoid conviction","Keep your secret out of the public record"]:id==="detective"?["Identify the responsible party","Establish the motive"]:["Identify the responsible party","Protect your private secret"]};}
return SeasonData.build({seed,culprit,motive,incident,deathRoom,events,evidence,relationships,witnesses,dossiers},{scenario,book,ids,name,rooms,stage,level,rng,pack,episode,weddingPlots:pack?.base==='wedding'?(typeof module==='object'?require('./wedding'):Wedding).plots:null});
}
function solve(evidence){const facts=evidence.flatMap(x=>x.facts||[]),crime=facts.find(f=>f.type==="crime"),code=facts.find(f=>f.type==="code"),reg=facts.find(f=>f.type==="registry");let candidates=[...ids];
for(const zone of ['trace','sighting']){
 const result=SeasonData.infer(evidence.filter(e=>e.link?.zone===zone));
 if(result)candidates=candidates.filter(x=>result.candidates.includes(x))
}
if(crime||evidence.some(e=>e.link))for(const f of facts.filter(f=>f.type==="location"&&f.slot===(crime?.slot??3)&&f.room!==crime?.room))candidates=candidates.filter(x=>x!==f.subject);if(code&&reg)candidates=candidates.filter(x=>reg.map[x]===code.code);return candidates;}
function validate(c){const errors=[],checks=[];const check=(label,ok)=>{checks.push({label,ok:!!ok});if(!ok)errors.push(label)};
const evIds=new Set(c.events.map(e=>e.id));check("Every clue traces to a historical event",c.evidence.every(e=>evIds.has(e.eventId)));
check("No overlapping character locations",c.events.every(e=>e.actors.every(id=>c.events.filter(t=>t.slot===e.slot&&t.actors.includes(id)).length===1)));
check("All six suspects have an event in each pre-incident slot",ids.every(id=>[0,1,2,3].every(slot=>c.events.some(e=>e.slot===slot&&e.actors.includes(id)))));
check("Witnesses attended the events they describe",c.witnesses.every(w=>c.events.some(e=>e.id===w.eventId&&e.actors.includes(w.actor)&&e.actors.includes(w.claim.subject)&&e.room===w.claim.room)));
check("Every clue is searchable",c.evidence.every(e=>rooms[e.room]?.includes(e.object)));
check("Two independent deduction paths agree",c.routes.every(({zone})=>{
 const pool=c.evidence.filter(e=>e.link?.zone===zone);
 const result=SeasonData.infer(pool);
 return result?.complete&&result.candidates.join()===c.culprit&&pool.length<=7&&pool.every(x=>solve(pool.filter(y=>y!==x)).length>1)
}));
check("All evidence yields a unique culprit",solve(c.evidence).join()===c.culprit);
check("Motive evidence exists",c.evidence.some(e=>e.kind==="Motive"&&e.related.includes(c.culprit)));
check("Private dossier timeline matches assigned events",cast.every(p=>c.dossiers[p.id].timeline.every(t=>c.events.some(e=>e.id===t.id&&e.actors.includes(p.id)))));
const seen=new Set([ids[0]]);for(let i=0;i<6;i++)for(const l of c.relationships){if(seen.has(l.a)||seen.has(l.b)){seen.add(l.a);seen.add(l.b)}}check("Relationship network connects the entire cast",seen.size===6);
return {ok:!errors.length,checks,errors,candidates:solve(c.evidence)};
}
function createSession(c){return {case:c,actors:Object.fromEntries(cast.map(p=>[p.id,{controller:p.id==="detective"?"human":"npc",inventory:[],room:site?.[7]||"Lobby"}])),publicEvidence:[],testimony:[],challenges:[],chat:[],revision:0}}
function view(s,id){const p=s.actors[id];if(!p)throw Error("Invalid actor");const visible=new Set([...p.inventory,...s.publicEvidence]);return clone({identity:(()=>{const {secrets,...identity}=cast.find(x=>x.id===id);return identity})(),dossier:s.case.dossiers[id],room:p.room,controller:p.controller,evidence:s.case.evidence.filter(e=>visible.has(e.id)).map(({id,title,room,object,description,link,facts,location,kind,related,thread})=>({id,title,room,object,description,link,kind,related,thread,location:location||facts?.find(f=>f.type==="location")})),publicEvidence:s.publicEvidence,testimony:s.testimony,challenges:s.challenges,chat:s.chat,revision:s.revision});}
function act(s,id,a){const p=s.actors[id];if(!p)throw Error("Invalid actor");switch(a.type){
case "move":if(!rooms[a.room])throw Error("Invalid room");p.room=a.room;break;
case "search":if(!rooms[p.room].includes(a.object))throw Error("Object not in room");for(const e of s.case.evidence.filter(e=>e.room===p.room&&e.object===a.object))if(!p.inventory.includes(e.id))p.inventory.push(e.id);break;
case "share":if(!p.inventory.includes(a.evidence)&&!s.publicEvidence.includes(a.evidence))throw Error("Evidence not known");if(a.recipient==="all"){if(!s.publicEvidence.includes(a.evidence))s.publicEvidence.push(a.evidence)}else{const target=s.actors[a.recipient];if(!target)throw Error("Invalid recipient");if(!target.inventory.includes(a.evidence))target.inventory.push(a.evidence)}break;
case "testify":if(!ids.includes(a.subject)||!Number.isInteger(a.slot)||a.slot<0||a.slot>3||!(a.room==="No claim"||rooms[a.room])||typeof a.text!=="string"||!a.text.trim())throw Error("Invalid statement");s.testimony.push({id:"S"+(s.testimony.length+1),actor:id,human:p.controller==='human',subject:a.subject,slot:a.slot,room:a.room,text:a.text.slice(0,600)});break;
case "chat":if(typeof a.text!=="string"||!a.text.trim())throw Error("Message required");s.chat.push({actor:id,text:a.text.slice(0,600)});break;
case "challenge":{const t=s.testimony.find(t=>t.id===a.statement);const e=s.case.evidence.find(e=>e.id===a.evidence);if(!t||!e||(!p.inventory.includes(e.id)&&!s.publicEvidence.includes(e.id)))throw Error("Unknown statement or evidence");const f=e.facts.find(f=>f.type==="location"&&f.subject===t.subject&&f.slot===t.slot);const result=!f||t.room==="No claim"?"No direct location comparison":f.room===t.room?"Corroborated location":"Conflicting location claim";if(!s.publicEvidence.includes(e.id))s.publicEvidence.push(e.id);s.challenges.push({actor:id,statement:t.id,evidence:e.id,result});break;}
default:throw Error("Unknown action");
}s.revision++;return view(s,id);}
function npcStep(s,id){if(s.actors[id].controller!=="npc")throw Error("Not an NPC");const v=view(s,id);const r=rng(s.case.seed+id+s.revision);const available=Object.keys(rooms);if(v.evidence.length&&r()<.4){const e=v.evidence.find(e=>!v.publicEvidence.includes(e.id)&&!(v.dossier.secret!=="No private scandal."&&e.description.includes(v.dossier.secret)));if(e)return act(s,id,{type:"share",evidence:e.id,recipient:"all"})}if(r()<.45)return act(s,id,{type:"move",room:available[Math.floor(r()*available.length)]});const objects=rooms[v.room];return act(s,id,{type:"search",object:objects[Math.floor(r()*objects.length)]});}
return {create,stage,rng,cast,ids,name,rooms,times,generate,solve,validate,createSession,view,act,npcStep};
}
const api=create();if(typeof module!=="undefined")module.exports=api;else root.Engine=api;
})(typeof globalThis!=="undefined"?globalThis:this);
