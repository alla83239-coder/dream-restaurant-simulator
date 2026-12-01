/* Golden Service Quest · persistent restaurant performance engine
   Deterministic KPI consequences are recorded when an ordered case task is completed.
   State is stored through the existing SCORM save() pipeline; no browser storage is used. */
(function(){
  "use strict";
  var app=document.getElementById("app");
  var baseRender=window.render, baseHandle=window.handleAction;
  var EFFECTS={
    "1:0":{label:"Restaurant concept approved",why:"A clear concept aligns the offer, target guest and operating model.",d:{reputation:3,finance:2,teamwork:1}},
    "1:1":{label:"Venue selected",why:"Location and premises shape accessibility, capacity and fixed costs.",d:{finance:-2,service:2,reputation:1}},
    "1:2":{label:"Floor plan validated",why:"Separated, connected work zones reduce unnecessary movement and service friction.",d:{service:3,safety:2,teamwork:2}},
    "1:3":{label:"Opening budget approved",why:"A controlled opening budget protects liquidity before revenue stabilises.",d:{finance:3,teamwork:1}},
    "1:4":{label:"Starter menu built",why:"A balanced menu links guest value with production capacity and ingredient use.",d:{quality:3,finance:2}},
    "1:5":{label:"Opening order placed",why:"The first purchasing decision affects availability, cash and waste exposure.",d:{finance:-1,safety:1,quality:1}},
    "1:6":{label:"Team recruited",why:"Role coverage and capability determine workload distribution and consistency.",d:{teamwork:4,service:2}},
    "1:7":{label:"Marketing campaign prepared",why:"A coherent promise and evidence can strengthen guest expectations and reputation.",d:{reputation:2,finance:1}},
    "1:8":{label:"Business plan submitted",why:"A joined-up plan connects market, operations, people and financial assumptions.",d:{finance:3,reputation:2,teamwork:1}},
    "2:0":{label:"Delivery inspected and stored",why:"Acceptance checks and correct storage protect food safety, stock value and traceability.",d:{safety:5,quality:3,finance:1}},
    "3:0":{label:"Menu and food cost reviewed",why:"Recipe-level costing supports viable prices without losing sight of guest value.",d:{finance:3,quality:2}},
    "3:1":{label:"Recipe tested and adapted",why:"A tested method improves repeatability and makes adaptation evidence-based.",d:{quality:5,safety:2,teamwork:1}},
    "4:0":{label:"Guests welcomed and seated",why:"A controlled arrival sequence supports first impressions and table flow.",d:{service:3,reputation:2}},
    "4:1":{label:"Orders captured and routed",why:"Accurate order communication reduces errors between front and back of house.",d:{service:3,quality:2,teamwork:1}},
    "4:2":{label:"Kitchen pass coordinated",why:"A coordinated pass protects timing, completeness and plate consistency.",d:{service:4,quality:3,teamwork:2}},
    "4:3":{label:"Guest complaint addressed",why:"Service recovery can rebuild trust when the response is timely and appropriate.",d:{service:2,reputation:3}},
    "5:0":{label:"Safety response completed",why:"Hazard control and corrective action take priority over service speed.",d:{safety:6,reputation:1}},
    "6:0":{label:"Event plan completed",why:"Cover counts, portions and timing must fit the event brief and production capacity.",d:{finance:2,teamwork:2,quality:2}},
    "6:1":{label:"Catering order prepared",why:"Packaging, transport and holding controls protect quality beyond the kitchen.",d:{quality:3,safety:3,service:2}},
    "7:0":{label:"Critic mission completed",why:"The final review reflects accumulated decisions across the restaurant.",d:{reputation:5,service:2,quality:2}}
  };
  function ensure(){
    S.academy=S.academy||{};
    S.academy.restaurantModel=S.academy.restaurantModel||{version:1,ledger:[],applied:{}};
    S.metrics=S.metrics||{service:55,quality:55,safety:55,finance:55,teamwork:55,reputation:55};
    return S.academy.restaurantModel;
  }
  function clamp(n){return Math.max(0,Math.min(100,Number(n)||0));}
  function apply(caseId,index){
    var model=ensure(),key=caseId+":"+index;
    if(model.applied[key])return;
    var effect=EFFECTS[key];if(!effect)return;
    Object.keys(effect.d).forEach(function(k){S.metrics[k]=clamp((Number(S.metrics[k])||55)+effect.d[k]);});
    model.applied[key]=true;
    model.ledger.unshift({key:key,label:effect.label,why:effect.why,delta:effect.d,at:Date.now()});
    model.ledger=model.ledger.slice(0,30);
    S.academy.restaurantHealth=Math.round(Object.keys(S.metrics).filter(function(k){return ["service","quality","safety","finance","teamwork","reputation"].includes(k);}).reduce(function(n,k){return n+clamp(S.metrics[k]);},0)/6);
    save();
  }
  function metricsMarkup(){
    ensure();
    var labels={finance:"Financial health",service:"Guest service",quality:"Product quality",safety:"Food safety",teamwork:"Team performance",reputation:"Reputation"};
    var order=["finance","service","quality","safety","teamwork","reputation"];
    var cards=order.map(function(k){var n=clamp(S.metrics[k]);return '<div class="sim-kpi"><div><span>'+labels[k]+'</span><b>'+Math.round(n)+'</b></div><i><em style="width:'+n+'%"></em></i></div>';}).join("");
    var entries=(S.academy.restaurantModel.ledger||[]).slice(0,4).map(function(x){return '<li><b>'+esc(x.label)+'</b><small>'+esc(x.why)+'</small></li>';}).join("");
    if(!entries)entries='<li class="sim-empty">Your decisions will appear here as you complete case tasks.</li>';
    return '<section class="sim-performance"><div class="sim-performance-head"><div><span class="eyebrow">ONE RESTAURANT · SEVEN CASES</span><h2>Restaurant performance</h2><p>Every completed operational task leaves a trace in the same business model.</p></div><div class="sim-health"><span>BUSINESS HEALTH</span><b>'+Math.round(S.academy.restaurantHealth||55)+'</b><small>/ 100</small></div></div><div class="sim-kpi-grid">'+cards+'</div><details class="sim-ledger"><summary>Manager’s decision log <span>'+((S.academy.restaurantModel.ledger||[]).length)+' recorded</span></summary><ol>'+entries+'</ol></details></section>';
  }
  function caseIndex(){
    var c=Number(S.academy&&S.academy.activeCase)||0;
    var i=Number(S.academy&&S.academy.caseRouteIndex&&S.academy.caseRouteIndex[c]);
    return {c:c,i:Number.isInteger(i)?i:0};
  }
  window.render=function(){
    var r=baseRender.apply(this,arguments);
    if(Number(S.view)===19 && S.academy&&S.academy.activeCase){
      var host=app.querySelector(".case-route-landing .case-route-note");
      if(host&&!app.querySelector(".sim-performance"))host.insertAdjacentHTML("beforebegin",metricsMarkup());
    }
    return r;
  };
  window.handleAction=function(button){
    var before=caseIndex(),action=button&&button.dataset&&button.dataset.action;
    var result=baseHandle.apply(this,arguments);
    if((action==="next"||action==="gsq-case-next")&&before.c>0){
      var done=(S.academy.caseTaskDone&&S.academy.caseTaskDone[before.c]||[]);
      var taskKey=String(before.i);
      if(done.indexOf(taskKey)>=0)apply(before.c,before.i);
    }
    return result;
  };
  ensure();
  if(typeof save==="function")save();
})();