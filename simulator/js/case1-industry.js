/* Case 01 · Foodservice Industry mission stations.
   The scope is intentionally limited to concept, premises, design, start-up
   resource allocation, grant presentation and business plan. */
(function(){
"use strict";
var app=document.getElementById("app"),baseRender=window.render,baseHandle=window.handleAction;
var CATS=[
 ["rent","Premises rent / lease","Deposit, advance rent and lease-related start-up costs"],
 ["raw","Opening raw materials","Initial ingredients and non-food consumables"],
 ["equipment","Kitchen and service equipment","Major equipment required to establish the business"],
 ["utensils","Kitchen utensils and smallwares","Tools, cookware, tableware and small equipment"],
 ["payroll","Staff salaries","Initial payroll and wage reserve"],
 ["utilities","Utilities","Electricity, water, heating, waste and communications"],
 ["contingency","Contingency reserve","Unexpected start-up costs and price changes"]
];
function model(){
 S.academy=S.academy||{};
 S.academy.industryBudget=S.academy.industryBudget||{allocations:{},approved:false};
 S.academy.grantPitch=S.academy.grantPitch||{answers:{},submitted:false};
 /* Remove instructional copy accidentally persisted by earlier builds; it is not learner work. */
 var p=S.academy.grantPitch.answers||{};
 Object.keys(p).forEach(function(k){
  if(typeof p[k]==="string" && /Build a concise, evidence-based proposal:/i.test(p[k])) p[k]="";
 });
 S.academy.grantPitch.answers=p;
 return {budget:S.academy.industryBudget,pitch:S.academy.grantPitch};
}
function cash(){var value=Number(S.funds);return Number.isFinite(value)?Math.max(0,value):120000;}
function moneyFmt(n){return new Intl.NumberFormat("en-US",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n||0);}
function progressStrip(step){var labels=["Concept","Premises","Design","Budget","Grant pitch","Business plan"];var items=labels.map(function(label,index){var state=index<step?"done":index===step?"active":"";return "<li class=\""+state+"\">"+(index+1)+" - "+label+"</li>";}).join("");var percent=Math.round((step+1)/6*100);return "<div class=\"industry-progress\"><div><b>CASE 01 - THE FOODSERVICE INDUSTRY</b><span>STATION "+(step+1)+" OF 6</span></div><div class=\"industry-progress-track\"><i style=\"width:"+percent+"%\"></i></div><ol>"+items+"</ol></div>";}
function budgetScreen(){
 var m=model(),a=m.budget.allocations,total=CATS.reduce((n,x)=>n+Math.max(0,Number(a[x[0]])||0),0),left=cash()-total;
 var rows=CATS.map(function(x){return '<label class="industry-budget-row"><span><b>'+x[1]+'</b><small>'+x[2]+'</small></span><input type="number" min="0" step="100" data-industry-budget="'+x[0]+'" value="'+(a[x[0]]==null?"":String(a[x[0]]))+'" placeholder="0 €"></label>';}).join("");
 var valid=CATS.every(function(x){return Number(a[x[0]])>0;})&&total<=cash();
 return '<header class="academy-topbar"><div class="academy-brand"><span class="brand-mark">✦</span><span>GOLDEN SERVICE QUEST<small>CASE 01 · THE FOODSERVICE INDUSTRY</small></span></div><div class="academy-topstats"><span>AVAILABLE CAPITAL <b>'+moneyFmt(cash())+'</b></span></div></header><main class="industry-station"><button class="back-link" data-action="gsq-case-workspace">← CASE 01 WORKSPACE</button>'+progressStrip(3)+'<span class="eyebrow">STATION 04 · FINANCIAL PLANNING</span><h1>Allocate the start-up budget</h1><p class="lede">You have a limited amount of start-up capital. Decide how much to reserve for each category before the restaurant opens. Every allocation competes with the others: overspending is not allowed, and an underfunded category creates a business risk.</p><div class="industry-budget-layout"><section class="industry-budget-list">'+rows+'</section><aside class="industry-budget-summary"><span class="eyebrow">CAPITAL PLAN</span><div><small>Available capital</small><b>'+moneyFmt(cash())+'</b></div><div><small>Allocated</small><b data-budget-total>'+moneyFmt(total)+'</b></div><div><small>Unallocated</small><b data-budget-left class="'+(left<0?"negative":"")+'">'+moneyFmt(left)+'</b></div><p data-budget-guidance>'+(valid?"All seven categories have an allocation and the plan is within the available capital.":"Allocate a positive amount to every category and keep the total within available capital.")+'</p><button class="btn primary" data-action="industry-budget-approve" data-budget-approve '+(valid?"":"disabled")+'>'+(m.budget.approved?"Update approved budget":"Approve budget plan")+' →</button></aside></div><div class="industry-note">Planning exercise: allocations are start-up estimates. They do not place orders, purchase equipment or hire staff. Those operational decisions belong to later missions.</div><div class="industry-bottom"><span>CASE 01 · CONCEPT → PREMISES → DESIGN → BUDGET → GRANT</span><button class="btn primary" data-action="gsq-case-next" '+(m.budget.approved?"":"disabled")+'>Continue to grant presentation →</button></div></main>';
}
var PITCH=[
 ["concept","Business concept","What type of foodservice business are you proposing, and what makes the concept distinctive?"],
 ["need","Market opportunity","What customer need or opportunity does the concept address?"],
 ["audience","Target guests","Who are the intended guests? Describe the audience you plan to serve."],
 ["premises","Premises and design","Why are the selected premises and interior design suitable for this concept?"],
 ["budget","Use of start-up funds","Explain how the start-up budget is distributed across all seven cost categories."],
 ["grant","Grant request","How much development grant are you requesting, and what specific start-up costs will it support?"],
 ["outcome","Expected outcomes","What outcomes do you expect the grant to make possible? Distinguish plans from guaranteed results."]
];
function validPitchAnswer(value){var s=String(value||"").trim();return s.length>=35&&!/Build a concise, evidence-based proposal:/i.test(s);}
function grantScreen(){
 var m=model(),a=m.pitch.answers,fields=PITCH.map(function(x){return '<label class="industry-pitch-field"><b>'+x[1]+'</b><small>'+x[2]+'</small><textarea rows="3" data-industry-pitch="'+x[0]+'" placeholder="Prepare your presentation in English...">'+(a[x[0]]||"")+'</textarea></label>';}).join("");
 var complete=PITCH.every(function(x){return validPitchAnswer(a[x[0]]);});
 return '<header class="academy-topbar"><div class="academy-brand"><span class="brand-mark">✦</span><span>GOLDEN SERVICE QUEST<small>CASE 01 · THE FOODSERVICE INDUSTRY</small></span></div><div class="academy-topstats"><span>PROJECT <b>'+esc(S.concept||"Restaurant concept")+'</b></span></div></header><main class="industry-station"><button class="back-link" data-action="gsq-case-workspace">← CASE 01 WORKSPACE</button>'+progressStrip(4)+'<span class="eyebrow">STATION 05 · PROJECT PITCH</span><h1>Present your concept for a development grant</h1><p class="lede">The founders are applying for development funding. Build a concise, evidence-based proposal: explain the concept, the opportunity, the premises, the budget and the intended use of the grant. Do not promise results you cannot substantiate.</p><div class="industry-pitch-grid">'+fields+'</div><div class="industry-pitch-actions"><span>'+(complete?"All presentation sections are drafted. Review your figures before submitting.":"Complete each section with a clear, specific explanation.")+'</span><button class="btn primary" data-action="industry-grant-submit" '+(complete?"":"disabled")+'>'+(m.pitch.submitted?"Update grant presentation":"Submit grant presentation")+'</button></div><div class="industry-bottom"><span>THE BUSINESS PLAN WILL CONSOLIDATE YOUR PROJECT DECISIONS</span><button class="btn primary" data-action="gsq-case-next" '+(m.pitch.submitted?"":"disabled")+'>Continue to business plan →</button></div></main>';
}
app.addEventListener("input",function(e){
 var el=e.target;if(!el||!el.dataset)return;var m=model();
 if(el.dataset.industryBudget){m.budget.allocations[el.dataset.industryBudget]=el.value===""?"":Number(el.value);m.budget.approved=false;save();updateBudgetSummary();}
 if(el.dataset.industryPitch){m.pitch.answers[el.dataset.industryPitch]=el.value;m.pitch.submitted=false;save();updatePitchActions();}
});
function updatePitchActions(){
 var complete=PITCH.every(function(x){return validPitchAnswer(model().pitch.answers[x[0]]);});
 var submit=app.querySelector('[data-action="industry-grant-submit"]');
 var next=app.querySelector('.industry-bottom [data-action="gsq-case-next"]');
 if(submit)submit.disabled=!complete;
 if(next)next.disabled=!model().pitch.submitted;
 var note=app.querySelector(".industry-pitch-actions span");
 if(note)note.textContent=complete?"All presentation sections are drafted. Review your figures before submitting.":"Complete each section with a clear, specific explanation.";
}
function updateBudgetSummary(){
 var root=app.querySelector(".industry-budget-layout");if(!root)return;
 var allocations=model().budget.allocations,total=CATS.reduce(function(n,x){return n+Math.max(0,Number(allocations[x[0]])||0);},0),left=cash()-total;
 var valid=CATS.every(function(x){return Number(allocations[x[0]])>0;})&&total<=cash();
 var t=root.querySelector("[data-budget-total]"),l=root.querySelector("[data-budget-left]"),g=root.querySelector("[data-budget-guidance]"),b=root.querySelector("[data-budget-approve]");
 if(t)t.textContent=moneyFmt(total);if(l){l.textContent=moneyFmt(left);l.classList.toggle("negative",left<0);}
 if(g)g.textContent=valid?"All seven categories have an allocation and the plan is within the available capital.":"Allocate a positive amount to every category and keep the total within available capital.";
 if(b)b.disabled=!valid;
}
window.render=function(){
 if(Number(S.academy&&S.academy.activeCase)===1){
  var allowed=[19,21,22,2,3,4,26,27,28];
  if(allowed.indexOf(Number(S.view))<0){S.view=19;save();}
  if(Number(S.view)===27){app.innerHTML=budgetScreen();return;}
  if(Number(S.view)===28){app.innerHTML=grantScreen();return;}
 }
 return baseRender.apply(this,arguments);
};
function markRouteTask(index){
 S.academy=S.academy||{};S.academy.caseTaskDone=S.academy.caseTaskDone||{};
 var done=S.academy.caseTaskDone[1]=S.academy.caseTaskDone[1]||[],key=String(index);
 if(!done.includes(key)){done.push(key);if(typeof award==="function")award(5);}
}
window.handleAction=function(button){
 if(button&&button.dataset){
  var act=button.dataset.action,m=model();
  if(act==="gsq-case-workspace"){S.view=19;save();window.render();return true;}
  if(act==="gsq-case-next" && Number(S.view)===27){
   if(!m.budget.approved){toast("Approve the start-up budget before continuing.","error");return true;}
   markRouteTask(3);
   S.view=28;S.academy.caseRouteIndex=S.academy.caseRouteIndex||{};S.academy.caseRouteIndex[1]=4;save();window.render();return true;
  }
  if(act==="gsq-case-next" && Number(S.view)===28){
   if(!m.pitch.submitted){toast("Submit the complete grant presentation before continuing.","error");return true;}
   markRouteTask(4);
   S.view=26;S.academy.caseRouteIndex=S.academy.caseRouteIndex||{};S.academy.caseRouteIndex[1]=5;save();window.render();return true;
  }
  if(act==="industry-budget-approve"){
   app.querySelectorAll("[data-industry-budget]").forEach(function(el){m.budget.allocations[el.dataset.industryBudget]=el.value===""?"":Number(el.value);});
   var total=CATS.reduce(function(n,x){return n+Math.max(0,Number(m.budget.allocations[x[0]])||0);},0);
   m.budget.approved=CATS.every(function(x){return Number(m.budget.allocations[x[0]])>0;})&&total<=cash();
   if(!m.budget.approved){toast("Check all seven allocations and keep the total within available capital.","error");}
   save();window.render();return true;
  }
  if(act==="industry-grant-submit"){
   app.querySelectorAll("[data-industry-pitch]").forEach(function(el){m.pitch.answers[el.dataset.industryPitch]=el.value;});
   m.pitch.submitted=PITCH.every(function(x){return validPitchAnswer(m.pitch.answers[x[0]]);});
   if(!m.pitch.submitted)toast("Complete each part of the grant presentation before submitting.","error");
   save();window.render();return true;
  }
  if(Number(S.academy&&S.academy.activeCase)===1&&["manager","goto","phone","manager-tab","open-modal","case-open","open-hiring","hire","staff-role","staff-dept"].includes(act)){
   toast("This mission is limited to the Foodservice Industry project. Other restaurant operations unlock in later missions.","error");return true;
  }
 }
 return baseHandle.apply(this,arguments);
};
})();