/* Golden Service Quest · Case 08 — Michelin Celebration & Franchise
   Project-authored operational capstone. It does not replace the separate
   Module 1 Final Safety Audit project or claim unverified EXCELLENT! sources. */
(function () {
  "use strict";
  var app = document.getElementById("app");
  var KEYS = ["brief","concept","menu","budget","floor","production","incident","franchise"];
  var TITLES = [
    "The Michelin Celebration Brief",
    "Gala Concept & Guest Protocol",
    "Michelin Gala Menu",
    "Event Budget & Procurement",
    "Room Plan & Team Deployment",
    "Kitchen Production & Service Pass",
    "The Unexpected Incident",
    "Event Review & Franchise Readiness"
  ];
  var DESCRIPTIONS = [
    "A milestone event is confirmed: the restaurant will host a gala banquet celebrating its Michelin recognition. Establish the client brief, guest scale and event constraints before making operational commitments.",
    "Define the event identity and the guest journey. Plan arrival, VIP protocol, press access, speeches and the transition from reception to dinner.",
    "Build a coherent multi-course gala menu. Account for the restaurant's established signature, production capacity, dietary requests and allergen communication.",
    "Set an event budget, estimate the cost envelope and make a controlled supplier decision. A prestigious event still needs financial discipline.",
    "Plan the room and allocate people to real responsibilities. The floor plan, guest circulation, service stations and kitchen capacity must agree.",
    "Coordinate mise en place, station readiness, production sequence, quality control and the pass. Do not trade safety or quality for speed.",
    "A VIP guest discloses a severe allergy after the printed menu has been approved. Protect the guest, stop the affected service and coordinate a verified response.",
    "Review the event against evidence, capture lessons and decide whether the restaurant is ready to offer a repeatable franchise model."
  ];
  function state() {
    S.academy = S.academy || {};
    var a = S.academy.michelinCase8 = S.academy.michelinCase8 || {};
    S.academy.case8 = S.academy.case8 || { approved:false, incident:{equipment:null,allergen:null} };
    a.fields = a.fields || {};
    a.completed = a.completed || {};
    a.incidentActions = Array.isArray(a.incidentActions) ? a.incidentActions : [];
    a.franchiseChecks = a.franchiseChecks || {};
    return a;
  }
  function escHtml(value) { return typeof esc === "function" ? esc(String(value == null ? "" : value)) : String(value == null ? "" : value).replace(/[&<>"']/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]);}); }
  function currentIndex() {
    var n = Number(S.academy && S.academy.caseRouteIndex && S.academy.caseRouteIndex[8]);
    return Number.isInteger(n) && n >= 0 && n < 8 ? n : 0;
  }
  function complete(key) { return !!state().completed[key]; }
  function allComplete() { return KEYS.every(complete) && !!(S.academy.case8 && S.academy.case8.approved); }
  function choice(field, value, label, selected) {
    return '<button type="button" class="m8-choice '+(selected===value?'selected':'')+'" data-action="michelin-choice" data-field="'+field+'" data-value="'+value+'">'+label+'</button>';
  }
  function textField(id,label,value,placeholder) {
    return '<label class="m8-field"><span>'+label+'</span><input id="'+id+'" value="'+escHtml(value||"")+'" placeholder="'+escHtml(placeholder||"")+'"></label>';
  }
  function textarea(id,label,value,placeholder) {
    return '<label class="m8-field"><span>'+label+'</span><textarea id="'+id+'" rows="4" placeholder="'+escHtml(placeholder||"")+'">'+escHtml(value||"")+'</textarea></label>';
  }
  function toggle(field,label,checked) {
    return '<button type="button" class="m8-check '+(checked?'checked':'')+'" data-action="michelin-toggle" data-field="'+field+'"><span>'+(checked?'✓':'＋')+'</span>'+label+'</button>';
  }
  function formFor(i,a) {
    var f=a.fields, html="";
    if(i===0) {
      html = '<div class="m8-grid">'+textField("m8-client","Event client / host",f.client,"Restaurant ownership team")+
        '<label class="m8-field"><span>Guest count</span><select id="m8-covers"><option value="80" '+(String(f.covers||"120")==="80"?"selected":"")+'>80 guests</option><option value="120" '+(String(f.covers||"120")==="120"?"selected":"")+'>120 guests</option><option value="160" '+(String(f.covers||"120")==="160"?"selected":"")+'>160 guests</option></select></label>'+
        '<label class="m8-field"><span>Event date</span><input id="m8-date" type="date" value="'+escHtml(f.date||"")+'"></label></div>'+
        '<div class="m8-note">Planning assumption: this is a fictional simulation event. Confirm the guest count and date before you commit menu, staffing or supplier costs.</div>';
    } else if(i===1) {
      html = '<h3>Choose the gala direction</h3><div class="m8-choice-grid">'+
        choice("theme","heritage","Heritage & culinary story",f.theme)+choice("theme","modern","Modern Michelin experience",f.theme)+choice("theme","siberian","Siberian seasonal identity",f.theme)+
        '</div>'+textarea("m8-protocol","Describe the guest journey and VIP / press protocol",f.protocol,"Arrival and welcome, seating, speeches, press access, service sequence and departure…");
    } else if(i===2) {
      html = '<h3>Select the menu architecture</h3><div class="m8-choice-grid">'+
        choice("menuStyle","six-course","Six-course tasting menu",f.menuStyle)+choice("menuStyle","five-course","Five-course gala menu",f.menuStyle)+choice("menuStyle","regional","Regional celebration menu",f.menuStyle)+
        '</div>'+textarea("m8-menu","Menu outline and production notes",f.menu,"List each course, its key ingredients, method, signature element and planned service temperature/quality check…")+
        '<div class="m8-note">Record allergens per dish in the restaurant recipe/allergen system. This screen is a planning brief, not an allergen verification tool.</div>';
    } else if(i===3) {
      html = '<div class="m8-grid">'+
        '<label class="m8-field"><span>Approved event budget (simulation currency)</span><input id="m8-budget" type="number" min="1" value="'+escHtml(f.budget||"")+'"></label>'+
        '<label class="m8-field"><span>Estimated total event cost</span><input id="m8-cost" type="number" min="1" value="'+escHtml(f.cost||"")+'"></label><label class="m8-field"><span>Ticket revenue per guest</span><input id="m8-ticket" type="number" min="1" value="'+escHtml(f.ticketPrice||"")+'"></label></div>'+
        '<h3>Supplier decision</h3><div class="m8-choice-grid">'+choice("supplier","confirmed","Written availability and terms confirmed",f.supplier)+choice("supplier","pending","Availability still pending",f.supplier)+choice("supplier","substitute","Approved alternative supplier confirmed",f.supplier)+'</div>'+
        '<div class="m8-note">The cost and budget values are scenario inputs, not industry benchmarks. Include food, beverage, labour, hire, décor, transport and contingency in your estimate.</div>';
    } else if(i===4) {
      var covers=Number(f.covers)||120, minFoh=Math.ceil(covers/12), minBoh=Math.ceil(covers/15);
      html = '<h3>Choose a room configuration</h3><div class="m8-choice-grid">'+choice("layout","rounds","Round tables · formal banquet",f.layout)+choice("layout","long","Long tables · shared celebration",f.layout)+choice("layout","hybrid","Hybrid · VIP and press zones",f.layout)+'</div>'+
        '<div class="m8-grid"><label class="m8-field"><span>Front-of-house team</span><input id="m8-foh" type="number" min="1" value="'+escHtml(f.foh||"")+'"></label><label class="m8-field"><span>Kitchen / production team</span><input id="m8-boh" type="number" min="1" value="'+escHtml(f.boh||"")+'"></label></div>'+
        '<div class="m8-note">Simulation planning checks (not legal staffing ratios): for this exercise, plan at least 1 FOH team member per 12 guests and 1 kitchen/production team member per 15 guests. Adjust for service style, layout, skill and local requirements.</div>'+
        '<p class="m8-rule">For '+covers+' guests, the planning floor is '+minFoh+' FOH and '+minBoh+' kitchen / production team members.</p>';
    } else if(i===5) {
      var steps=[["mise","Mise en place and station readiness"],["brief","Team briefing and ticket / dietary review"],["production","Coordinated course production"],["quality","Quality and allergen-control verification"],["pass","Pass release and synchronized service"]];
      html='<h3>Confirm the production sequence</h3><p class="m8-muted">Select each operational stage in the correct order. The sequence is part of the production control plan.</p><div class="m8-sequence">'+steps.map(function(s,n){return '<button class="m8-sequence-item '+(a.productionSequence&&a.productionSequence.includes(s[0])?'selected':'')+'" data-action="michelin-sequence" data-step="'+s[0]+'"><b>'+(a.productionSequence&&a.productionSequence.includes(s[0])?a.productionSequence.indexOf(s[0])+1:n+1)+'</b><span>'+s[1]+'</span></button>';}).join('')+'</div><button class="btn ghost small" data-action="michelin-sequence-reset">Reset sequence</button>';
    } else if(i===6) {
      html='<div class="m8-alert"><b>LIVE INCIDENT · VIP ALLERGY DISCLOSURE</b><p>A VIP guest tells the maître d’ that they have a severe allergy. The printed menu has already been approved and the first course is approaching the pass.</p></div><h3>Record all three immediate controls</h3>'+
        toggle("stop","Stop the affected dish / ticket and prevent service",a.incidentActions.includes("stop"))+
        toggle("verify","Confirm the exact allergy and verify ingredients and cross-contact controls with the responsible kitchen lead",a.incidentActions.includes("verify"))+
        toggle("communicate","Communicate honestly with the guest and coordinate a verified alternative before resuming",a.incidentActions.includes("communicate"))+
        '<div class="m8-note">Never promise that a dish is safe until ingredients, preparation and cross-contact controls have been checked. If safety cannot be verified, do not serve it.</div>';
    } else {
      html=textarea("m8-franchise","Franchise operating model and readiness summary",f.franchise,"Explain the restaurant concept, repeatable guest promise, standardized recipes, supplier specifications, training, food-safety controls, service standards, quality assurance, financial model and support required by a franchisee…")+
        '<h3>Franchise readiness evidence</h3>'+
        toggle("recipes","Standardized recipes, yields, portions and quality specifications",a.franchiseChecks.recipes)+
        toggle("suppliers","Supplier specifications, purchasing controls and traceability",a.franchiseChecks.suppliers)+
        toggle("training","Role descriptions, onboarding and staff training",a.franchiseChecks.training)+
        toggle("safety","Food-safety, allergen and incident-control procedures",a.franchiseChecks.safety)+
        toggle("service","Guest journey, service standards and complaint recovery",a.franchiseChecks.service)+
        toggle("finance","Unit economics, start-up costs and ongoing reporting",a.franchiseChecks.finance);
    }
    return html;
  }
  function render() {
    var a=state(),i=currentIndex(),key=KEYS[i],done=complete(key),steps=KEYS.map(function(k,n){return '<span class="m8-progress-step '+(n<i?'done':n===i?'active':'')+'">'+(n+1)+'</span>';}).join("");
    app.innerHTML='<main class="m8-case"><header class="m8-header"><div><span class="eyebrow">GOLDEN SERVICE QUEST · CASE 08</span><h1>Michelin Celebration <em>& Franchise</em></h1><p>A full-scale gala, a restaurant milestone and the next business decision.</p></div><div class="m8-mark">✦</div></header>'+
      '<section class="m8-story"><span class="eyebrow">THE BRIEFING · MARA KOVAČ</span><p>The restaurant has earned Michelin recognition. The team must now deliver a gala banquet worthy of the achievement. The event will bring together VIP guests, press, partners and the restaurant team. Every operational decision will become evidence for the next question: can this restaurant reproduce its standards in a second location?</p></section>'+
      '<div class="m8-progress"><div class="m8-progress-label"><span>EVENT DELIVERY & FRANCHISE READINESS</span><b>'+KEYS.filter(complete).length+' / 8</b></div><div class="m8-progress-track"><span style="width:'+(KEYS.filter(complete).length/8*100)+'%"></span></div><div class="m8-progress-steps">'+steps+'</div></div>'+
      '<section class="m8-task"><div class="m8-task-head"><div><span class="eyebrow">STAGE '+String(i+1).padStart(2,"0")+' · '+(done?'COMPLETED':'ACTIVE WORK')+'</span><h2>'+TITLES[i]+'</h2></div><span class="m8-task-index">'+String(i+1).padStart(2,"0")+' / 08</span></div><p class="m8-description">'+DESCRIPTIONS[i]+'</p>'+formFor(i,a)+
      '<div class="m8-actions">'+(i>0?'<button class="btn ghost" data-action="michelin-back">← Previous stage</button>':'<button class="btn ghost" data-action="academy-hub">Case Academy</button>')+
      '<button class="btn primary" data-action="michelin-submit">'+(done?'Update and save stage':'Save stage & continue')+' →</button></div></section>'+
      '<footer class="m8-footer"><span>PROJECT-AUTHORED EVENT SIMULATION</span><span>Module 1 Final Safety Audit remains a separate learning project.</span></footer></main>';
  }
  function collect(i) {
    var a=state(),f=a.fields;
    function val(id){var el=document.getElementById(id);return el?el.value.trim():"";}
    if(i===0){f.client=val("m8-client");f.covers=val("m8-covers");f.date=val("m8-date");return !!f.client&&Number(f.covers)>=80&&!!f.date;}
    if(i===1){f.protocol=val("m8-protocol");return !!f.theme&&f.protocol.split(/\s+/).filter(Boolean).length>=25;}
    if(i===2){f.menu=val("m8-menu");return !!f.menuStyle&&f.menu.split(/\s+/).filter(Boolean).length>=30;}
    if(i===3){f.budget=val("m8-budget");f.cost=val("m8-cost");f.ticketPrice=val("m8-ticket");var covers=Number(f.covers)||120,available=Math.max(0,Number(S.funds||0)-Number(S.spent||0));return Number(f.budget)>0&&Number(f.cost)>0&&Number(f.cost)<=Number(f.budget)&&Number(f.budget)<=available&&Number(f.ticketPrice)>0&&covers*Number(f.ticketPrice)>=Number(f.cost)&&["confirmed","substitute"].includes(f.supplier);}
    if(i===4){f.foh=val("m8-foh");f.boh=val("m8-boh");var c=Number(f.covers)||120;return !!f.layout&&Number(f.foh)>=Math.ceil(c/12)&&Number(f.boh)>=Math.ceil(c/15);}
    if(i===5){return JSON.stringify(a.productionSequence||[])===JSON.stringify(["mise","brief","production","quality","pass"]);}
    if(i===6){return ["stop","verify","communicate"].every(function(x){return a.incidentActions.includes(x);});}
    if(i===7){f.franchise=val("m8-franchise");return f.franchise.split(/\s+/).filter(Boolean).length>=80&&["recipes","suppliers","training","safety","service","finance"].every(function(x){return !!a.franchiseChecks[x];});}
    return false;
  }
  function handle(button) {
    var a=state(),field=button.dataset.field,value=button.dataset.value,action=button.dataset.action,i=currentIndex();
    if(action==="michelin-choice"){a.fields[field]=value;save();render();return true;}
    if(action==="michelin-toggle"){
      if(i===6){var arr=a.incidentActions,at=arr.indexOf(field);if(at>=0)arr.splice(at,1);else arr.push(field);}
      else a.franchiseChecks[field]=!a.franchiseChecks[field];
      save();render();return true;
    }
    if(action==="michelin-sequence"){a.productionSequence=a.productionSequence||[];if(!a.productionSequence.includes(button.dataset.step))a.productionSequence.push(button.dataset.step);save();render();return true;}
    if(action==="michelin-sequence-reset"){a.productionSequence=[];save();render();return true;}
    if(action==="michelin-submit"){
      if(!collect(i)){toast("Complete the required fields and resolve the validation notes before continuing.","error");save();render();return true;}
      a.completed[KEYS[i]]=true;
      if(i===7){var cap=S.academy.case8=S.academy.case8||{};cap.approved=true;cap.guests=Number(a.fields.covers)||120;cap.budget=Number(a.fields.budget)||0;cap.price=Number(a.fields.ticketPrice)||0;cap.incident={equipment:"safe",allergen:"safe"};cap.franchise=a.fields.franchise||"";}
      save();
      if(i<7){S.academy.caseRouteIndex[8]=i+1;save();render();}
      else {S.academy.caseRouteComplete=S.academy.caseRouteComplete||{};S.academy.caseRouteComplete[8]=true;S.view=22;save();window.render();toast("Michelin Celebration & Franchise project completed. Review the case report to close the campaign.","success");}
      return true;
    }
    if(action==="michelin-back"){S.academy.caseRouteIndex[8]=Math.max(0,i-1);save();render();return true;}
    return false;
  }
  window.GSQ_CASE08={render:render,handle:handle,isComplete:complete,allComplete:allComplete,keys:KEYS.slice()};
  var previousRender=window.render, previousHandle=window.handleAction;
  window.render=function(){if(Number(S.view)===33&&Number(S.academy&&S.academy.activeCase)===8){render();return;}return previousRender.apply(this,arguments);};
  window.handleAction=function(button){if(button&&Number(S.view)===33&&Number(S.academy&&S.academy.activeCase)===8&&handle(button))return true;return previousHandle.apply(this,arguments);};
  if(Number(S.view)===33&&Number(S.academy&&S.academy.activeCase)===8)render();
})();