const HotelCast=(()=>{
const baseCast=[
{id:"eleanor",name:"Eleanor Blackwood",role:"The Wife",color:"#a45669",initial:"EB",home:"Suite 101",trait:"Poised, protective, quietly ruthless",secrets:["a planned separation and concealed savings","a disputed marriage settlement","a secret sale of family heirlooms"]},
{id:"julian",name:"Julian Blackwood",role:"The Heir",color:"#b38b50",initial:"JB",home:"Suite 102",trait:"Charming, impulsive, proud",secrets:["gambling debts paid with hotel funds","a forged family signature","a disputed inheritance claim"]},
{id:"finch",name:"Mrs. Finch",role:"The Housekeeper",color:"#718b70",initial:"MF",home:"Staff quarters",trait:"Observant, loyal, reserved",secrets:["a suppressed family birth record","an unauthorized payment to a former employee","a stolen letter from Victor"]},
{id:"hugo",name:"Hugo Bell",role:"The Chef",color:"#b96a47",initial:"HB",home:"Kitchen",trait:"Theatrical, volatile, competitive",secrets:["unpaid wages and a planned walkout","a forged culinary award","a secret competing restaurant venture"]},
{id:"vivienne",name:"Vivienne Vale",role:"The Entertainer",color:"#9369a1",initial:"VV",home:"Lounge",trait:"Witty, ambitious, guarded",secrets:["a concealed former identity","a contract Victor threatened to cancel","a private relationship Victor opposed"]},
{id:"arthur",name:"Dr. Arthur Graves",role:"The Physician",color:"#548f94",initial:"AG",home:"Conservatory",trait:"Precise, anxious, defensive",secrets:["an altered professional record","an outstanding debt to Victor","a disputed confidential diagnosis"]},
{id:"detective",name:"The Detective",role:"Investigator",color:"#5e789d",initial:"D",home:"Lobby",trait:"Curious, persistent, impartial"}
];
const rooms={"Suite 101":["Dressing table","Travel case","Writing desk"],"Suite 102":["Bedside drawer","Suitcase","Coat rack"],"Staff quarters":["Locker","Laundry basket","Noticeboard"],"Kitchen":["Recipe book","Pantry","Counter"],"Lounge":["Piano bench","Bar cabinet","Side table"],"Conservatory":["Plant shelf","Garden bench","Cabinet"],"Owner’s study":["Desk","Clock","Bookcase","Safe"],"Lobby":["Reception register","Key rack","Lost property","Bell desk"],"Dining room":["Sideboard","Reserved table","Menu stand"]};
return {baseCast,rooms}
})();
if(typeof module==='object')module.exports=HotelCast;
