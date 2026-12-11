/* Golden Service Quest · persistent restaurant desktop shell
   The desktop is a mission-aware workspace. Applications appear only when
   their professional scope is introduced by the active case. */
(function(){
"use strict";
var app=document.getElementById("app");
var baseRender=window.render, baseHandle=window.handleAction;
var CATALOG={
1:[
 ["browser","Browser","⌕",2],["business","Business plan","▤",26],["property","Property","⌂",3],["studio","Interior studio","▦",4],["finance","Finance","€",27],["grants","Grant office","✦",28]
],
2:[
 ["mail","Messages","✉",null],["calendar","Calendar","▦",null],["finance","Finance","€",null],["suppliers","Suppliers","⇄",7],["inventory","Inventory","▤","receiving"]
],
3:[
 ["mail","Messages","✉",null],["calendar","Calendar","▦",null],["finance","Finance","€",null],["menu","Menu studio","▧",6],["recipes","Recipe lab","♨",15]
],
4:[
 ["mail","Messages","✉",null],["calendar","Calendar","▦",null],["reservations","Reservations","▦",9],["pos","POS & orders","▣",10],["staff","Team","♙",8],["kitchen","Kitchen pass","♨",11],["guestcare","Guest care","♡",14]
],
5:[["mail","Messages","✉",null],["safety","Safety & HACCP","✓",12]],
6:[["mail","Messages","✉",null],["calendar","Calendar","▦",null],["events","Events","◇",13],["delivery","Delivery","⇢",15]],
7:[["mail","Messages","✉",null],["calendar","Calendar","▦",null],["reputation","Reputation","★",20]]
};
var LABELS={1:"Founder workspace",2:"Supply chain office",3:"Menu development",4:"Restaurant operations",5:"Safety command",6:"Events & delivery",7:"Restaurant review"};
function esc(v){return String(v==null?"":v).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function current(){return Number(S.academy&&S.academy.activeCase)||0}
function case1Assessment(){
 var a=S.academy||{}, budget=a.industryBudget||{}, pitch=a.grantPitch||{}, practical=a.dreamPractical||{};
 var allocations=budget.allocations||{}, budgetTotal=Object.keys(allocations).reduce(function(n,k){return n+Math.max(0,Number(allocations[k])||0);},0);
 var answers=pitch.answers||{}, pitchKeys=["concept","need","audience","premises","budget","grant","outcome"];
 var pitchChars=pitchKeys.reduce(function(n,k){return n+String(answers[k]||"").trim().length;},0);
 var plan=practical.plan||{}, planKeys=["executive","concept","market","venue","design","resources","funding","outcomes"];
 var planWords=planKeys.reduce(function(n,k){var v=String(plan[k]||"").trim();return n+(v?v.split(/\\s+/).length:0);},0);
 var layout=(S.design&&S.design.layout)||{}, accuracy=[["rear","kitchen"],["service","bar"],["guest","lounge"],["front","coffee"]].filter(function(x){return layout[x[0]]===x[1];}).length;
 var score=0;
 if(S.name&&S.concept)score+=15;
 if(S.venue)score+=15;
 score+=15*(accuracy/4);
 if(budget.approved)score+=15;
 score+=20*Math.min(1,pitchChars/(pitchKeys.length*100));
 score+=20*Math.min(1,planWords/(planKeys.length*60));
 score=Math.max(0,Math.min(100,Math.round(score)));
 return {score:score,budgetTotal:budgetTotal,grant:Math.round(budgetTotal*.20*score/100),accuracy:accuracy,pitchChars:pitchChars,planWords:planWords};
}
function case1Ready(){
 var a=S.academy||{}, budget=a.industryBudget||{}, pitch=a.grantPitch||{}, practical=a.dreamPractical||{};
 return !!(S.name&&S.concept&&S.venue&&S.design&&S.design.style&&S.design.furniture&&typeof window.gsqFloorPlanComplete==="function"&&window.gsqFloorPlanComplete()&&budget.approved&&pitch.submitted&&practical.businessPlanComplete);
}
function openCase1Report(){
 S.academy=S.academy||{};
 S.academy.activeCase=1;
 S.academy.caseRouteIndex=S.academy.caseRouteIndex||{};
 S.academy.caseRouteIndex[1]=5;
 if(!case1Ready()){
  toast("Case 01 is not ready yet. Complete the concept, premises, floor plan, approved budget, grant proposal and submitted Business Plan.","error");
  S.view=19;save();window.render();return true;
 }
 S.academy.caseRouteComplete=S.academy.caseRouteComplete||{};
 S.academy.caseRouteComplete[1]=true;
 awardCase1Grant();
 S.view=22;save();window.render();window.scrollTo(0,0);
 return true;
}
function awardCase1Grant(){
 S.academy=S.academy||{};
 if(S.academy.case1GrantAward)return S.academy.case1GrantAward;
 var result=case1Assessment(), amount=result.grant;
 S.academy.case1GrantAward={amount:amount,score:result.score,budgetTotal:result.budgetTotal,accuracy:result.accuracy,planWords:result.planWords,awardedAt:new Date().toISOString(),basis:"20% of the approved start-up budget, adjusted by the Case 01 assessment score."};
 if(amount>0){
  S.funds=(Number(S.funds)||0)+amount;
  S.funding=S.funding||{};
  S.funding.grant=true;
  S.ledger=S.ledger||[];
  S.ledger.push({label:"Case 01 development grant",amount:-amount,kind:"grant",at:new Date().toISOString()});
  S.actionNotes=S.actionNotes||[];
  S.actionNotes.unshift("Case 01 development grant awarded: "+amount+" ("+result.score+"/100 assessment).");
 }
 save();
 return S.academy.case1GrantAward;
}
function renderCase1Report(){
 var result=S.academy.case1GrantAward||awardCase1Grant();
 var a=S.academy||{},budget=a.industryBudget||{},pitch=a.grantPitch||{},practical=a.dreamPractical||{};
 var checks=[
  ["Restaurant concept",!!(S.name&&S.concept)],
  ["Premises selected",!!S.venue],
  ["Interior design and floor plan",!!(S.design&&S.design.style&&S.design.furniture&&typeof window.gsqFloorPlanComplete==="function"&&window.gsqFloorPlanComplete())],
  ["Start-up budget approved",!!budget.approved],
  ["Development grant proposal submitted",!!pitch.submitted],
  ["Business plan submitted",!!practical.businessPlanComplete]
 ];
 return '<main class="case1-report"><span class="eyebrow">CASE 01 · FINAL CASE REPORT</span><h1>The Foodservice Industry</h1><p class="case-wrap-lede">Your business proposal has been assessed. The development grant is calculated from the approved start-up budget and the quality of the submitted work.</p><section class="case-wrap-summary"><h2>Development grant awarded</h2><div class="scoreline"><span>Grant payment</span><strong>'+money(result.amount)+'</strong></div><div class="scoreline"><span>Assessment score</span><strong>'+result.score+' / 100</strong></div><p>Grant model: 20% of approved start-up budget, adjusted by the assessment score.</p></section><div class="case-wrap-checks">'+checks.map(function(x){return '<div class="case-wrap-check '+(x[1]?'done':'pending')+'"><span>'+(x[1]?'✓':'○')+'</span><b>'+x[0]+'</b><em>'+(x[1]?'COMPLETE':'NOT COMPLETE')+'</em></div>';}).join("")+'</div><section class="case1-report-summary"><h2>Assessment details</h2><div class="scoreline"><span>Approved start-up budget</span><strong>'+money(result.budgetTotal)+'</strong></div><div class="scoreline"><span>Floor-plan workflow accuracy</span><strong>'+result.accuracy+'/4</strong></div><div class="scoreline"><span>Business plan</span><strong>'+result.planWords+' words</strong></div></section><div class="case-wrap-actions"><button class="btn primary" data-action="case-complete" data-id="1">Complete CASE 01 and unlock Case 02 →</button><button class="btn ghost" data-action="case1-report-back">Review business plan</button><button class="btn ghost" data-action="academy-hub">All cases</button></div></main>';
}

function currentIndex(){return Number(S.academy&&S.academy.caseRouteIndex&&S.academy.caseRouteIndex[current()])||0}
function route(){
 var routes={
 1:[{view:2},{view:3},{view:4},{view:27},{view:28},{view:26}],
 2:[{view:7},{workspace:"receiving"}],
 3:[{view:6},{view:15}],
 4:[{view:8},{view:9},{view:10},{view:11},{view:14}],
 5:[{view:12}],
 6:[{view:13},{view:15}],
 7:[{view:20}]
 };
 return routes[current()]||[];
}
function appsFor(id){return CATALOG[id]||[]}
function appState(item,id){
 var tasks=route(),idx=tasks.findIndex(function(t){return t.view===item[3]||(item[3]==="receiving"&&t.workspace==="receiving")});
 if(item[3]===null)return "utility";
 if(idx<0)return "locked";
 if(idx<=currentIndex())return "available";
 return "locked";
}
function frame(content){
 var id=current();if(!id||!CATALOG[id]||S.view===18||S.view===24)return content;
 var items=appsFor(id),active=items.filter(function(x){return appState(x,id)==="available"}).length;
 var icons=items.map(function(x){
  var state=appState(x,id);
  return '<button class="gsq-app-icon '+state+'" data-action="gsq-desktop-open" data-app="'+esc(x[0])+'" '+(state==="locked"?'disabled aria-disabled="true"':'')+'><span>'+x[2]+'</span><b>'+esc(x[1])+'</b></button>';
 }).join("");
 var cash=typeof money==="function"?money((Number(S.funds)||0)-(Number(S.spent)||0)):"";
 return '<div class="gsq-desktop"><header class="gsq-desktop-bar"><div class="gsq-desktop-brand"><span class="gsq-desktop-mark">✦</span><span>GOLDEN SERVICE QUEST<small>RESTAURANT OPERATING SYSTEM</small></span></div><div class="gsq-desktop-context"><span>CASE '+String(id).padStart(2,"0")+' / 07</span><b>'+esc(LABELS[id])+'</b></div><div class="gsq-desktop-user"><span>'+esc(S.name||"Player")+'</span><b>'+esc(cash)+'</b><button data-action="gsq-desktop-home" title="Mission workspace">⌂</button></div></header><div class="gsq-desktop-body"><aside class="gsq-desktop-dock"><div class="gsq-dock-caption">WORKSPACE</div>'+icons+'<div class="gsq-dock-spacer"></div><button class="gsq-app-icon utility" data-action="gsq-desktop-home"><span>⌂</span><b>Mission</b></button></aside><main class="gsq-desktop-window"><div class="gsq-window-chrome"><span class="gsq-window-dots"><i></i><i></i><i></i></span><span>'+esc(LABELS[id])+' · '+active+' applications available</span><span class="gsq-window-status">● SAVED VIA LMS</span></div><div class="gsq-window-content">'+content+'</div></main></div><footer class="gsq-desktop-taskbar"><span>● RESTAURANT SYSTEM ONLINE</span><span>'+new Date().toLocaleDateString("en-GB")+'</span></footer></div>';
}
window.render=function(){
 var caseId=current(),view=Number(S.view);
 if(caseId===1 && [2,3,4,19,21,22,26,27,28].indexOf(view)<0){
  S.view=19;save();view=19;
 }
 /* Case 01 report is a terminal screen for this mission. Do not pass it
    through legacy render wrappers: case-routing can otherwise redirect it
    back into a practical task before the report is painted. */
 if(caseId===1 && view===22){
  if(!case1Ready()){
   S.academy.caseRouteComplete=S.academy.caseRouteComplete||{};
   S.academy.caseRouteComplete[1]=false;
   S.view=19;save();
   baseRender();
  }else{
   app.innerHTML=renderCase1Report();
  }
 }else{
  baseRender();
 }
 if(current() && S.view!==18 && S.view!==24){
  var legacyDashboard=app.querySelector(".dashboard");
  if(legacyDashboard) legacyDashboard.remove();
  var legacyRibbon=app.querySelector(".academy-return-ribbon");
  if(legacyRibbon) legacyRibbon.remove();
 }
 if(!app.querySelector(".gsq-desktop")) app.innerHTML=frame(app.innerHTML);
};
function openApp(button){
 var id=current(),key=button.dataset.app,items=appsFor(id),item=items.find(function(x){return x[0]===key});
 if(!item)return true;
 if(item[3]===null){toast("This workspace utility will be connected to the case storyline.", "good");return true;}
 var tasks=route(),idx=tasks.findIndex(function(t){return t.view===item[3]||(item[3]==="receiving"&&t.workspace==="receiving")});
 if(idx<0||idx>currentIndex()){toast("This application unlocks when the previous mission task is complete.","error");return true;}
 S.academy.caseRouteIndex[id]=idx;
 if(item[3]==="receiving"){S.view=19;save();window.render();if(typeof opsOpenWorkspace==="function")opsOpenWorkspace("receiving");return true;}
 S.view=Number(item[3]);save();window.render();window.scrollTo(0,0);return true;
}
window.handleAction=function(button){
 if(button&&button.dataset){
  if(button.dataset.action==="gsq-desktop-open")return openApp(button);
  if(button.dataset.action==="gsq-desktop-home"){S.view=19;save();window.render();window.scrollTo(0,0);return true;}
  if(button.dataset.action==="gsq-case-next" && Number(S.view)===26){
   if(current()!==1){S.academy=S.academy||{};S.academy.activeCase=1;}
   return openCase1Report();
  }
  if(button.dataset.action==="case-review" && Number(button.dataset.id)===1){
   return openCase1Report();
  }
  if(button.dataset.action==="case1-report-back"){S.academy.activeCase=1;S.academy.caseRouteIndex=S.academy.caseRouteIndex||{};S.academy.caseRouteIndex[1]=5;S.view=26;save();window.render();window.scrollTo(0,0);return true;}
  if(button.dataset.action==="case-complete" && Number(button.dataset.id)===1){
   if(!case1Ready()){toast("Complete all six Case 01 objectives before closing this mission.","error");S.view=19;save();window.render();return true;}
   S.academy.caseRouteComplete=S.academy.caseRouteComplete||{};S.academy.caseRouteComplete[1]=true;
   S.academy.caseDone=Array.isArray(S.academy.caseDone)?S.academy.caseDone:[];
   if(S.academy.caseDone.indexOf(1)<0)S.academy.caseDone.push(1);
   S.academy.activeCase=2;S.academy.caseRouteIndex=S.academy.caseRouteIndex||{};S.academy.caseRouteIndex[2]=0;
   S.view=19;save();window.render();window.scrollTo(0,0);return true;
  }
 }
 return baseHandle(button);
};
if(S.academy&&Number(S.academy.activeCase)>0)window.render();
})();