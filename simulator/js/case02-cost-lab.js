(function(){
  'use strict';
  function state(){S.academy=S.academy||{};S.academy.case02CostLab=S.academy.case02CostLab||{answers:{},completed:false,checkedAt:null};return S.academy.case02CostLab}
  function val(k){var x=state().answers[k];return x===undefined?'':String(x)}
  function field(k,label,unit,placeholder){return '<label class="field"><span>'+label+'</span><div class="field-inline"><input type="number" step="any" min="0" data-case02-cost="'+k+'" value="'+val(k)+'" placeholder="'+placeholder+'" aria-label="'+label+'"><span class="muted">'+unit+'</span></div></label>'}
  function card(title,desc,fields,step){return '<article class="card"><div class="card-body"><div class="eyebrow">Cost control · '+step+'</div><h3>'+title+'</h3><p>'+desc+'</p><div class="grid two">'+fields+'</div></div></article>'}
  function panel(){
    var x=state();
    var done=x.completed;
    return '<section class="section case02-cost-lab" id="case02-cost-lab"><div class="section-head"><div><div class="eyebrow">Culinary Essentials · Unit 4 · Chapter 14</div><h2>Cost Control Lab · Calculate Food Costs</h2><p>Complete the calculations from Sections 14.1–14.2. Enter the calculated results; the examples and units follow the chapter.</p></div><span class="tag '+(done?'good':'gold')+'">'+(done?'All calculations passed':'4 calculations to complete')+'</span></div>'+
      '<div class="grid two">'+
      card('1. Calculate unit cost','A 50 lb bag of sugar costs $22. Convert pounds to ounces, then calculate the cost of one ounce.',field('unitCost','Unit cost','$ / oz','0.0275')+'<div class="source-note">50 lb × 16 oz = 800 oz</div>','14.1')+
      card('2. Conduct a raw yield test','Two red bell peppers weigh 11 oz before trimming. Trim loss is 3 oz. Calculate yield weight and yield percentage.',field('rawYieldWeight','Yield weight','oz','8')+field('rawYieldPercent','Yield percentage','%','73'),'14.1')+
      card('3. Calculate cooking yield and shrinkage','A 20 lb raw turkey breast produces 46 portions of 6 oz each. Calculate total weight as served, shrinkage and shrinkage percentage.',field('asServedWeight','Total weight as served','lb','17.25')+field('shrinkage','Shrinkage','lb','2.75')+field('shrinkagePercent','Shrinkage percentage','%','13.75'),'14.1')+
      card('4. Cost a recipe and portion','Ingredient total is $6.86. Apply a 5% Q factor. The recipe yields 10 portions. Calculate Q factor, total recipe cost and cost per portion.',field('qFactor','Q factor','$','0.343')+field('recipeTotal','Total recipe cost','$','7.20')+field('portionCost','Cost per portion','$','0.72'),'14.1')+
      '</div><div class="notice">The chapter distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
  }
  var oldRender=window.renderProcurement;
  if(typeof oldRender==='function')window.renderProcurement=function(){oldRender.apply(this,arguments);inject()};
  var oldRenderAll=window.render;
  if(typeof oldRenderAll==='function')window.render=function(){var r=oldRenderAll.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function check(){
    var a=state().answers;
    var tests=[
      ['unitCost',near(num('unitCost'),0.0275,0.0006),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.']
    ];
    var failed=tests.filter(x=>!x[1]),box=document.getElementById('case02-cost-feedback');
    if(!failed.length){state().completed=true;state().checkedAt=new Date().toISOString();save();if(box)box.innerHTML='<div class="notice good"><strong>All calculations are correct.</strong> The cost-control lab is complete and saved. You can continue the purchasing workflow.</div>';toast('Cost Control Lab passed.','good');}
    else{state().completed=false;save();if(box)box.innerHTML='<div class="notice danger"><strong>Not all calculations are correct yet.</strong><ul>'+failed.map(x=>'<li>'+x[2]+'</li>').join('')+'</ul>Review the calculations and try again.</div>';toast('Review the calculations marked in the feedback.','error');}
    inject();
  }
  function reset(){state().answers={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){var el=e.target;if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;save()}});
  var oldAction=window.handleAction;
  if(typeof oldAction==='function')window.handleAction=function(b){var a=b&&b.dataset&&b.dataset.action;if(a==='case02-cost-check'){check();return}if(a==='case02-cost-reset'){reset();return}return oldAction.apply(this,arguments)};
  var oldRequirement=window.advanceRequirement;
  if(typeof oldRequirement==='function')window.advanceRequirement=function(i){var r=oldRequirement.apply(this,arguments);if(i===7&&!state().completed)return r||'Complete the Chapter 14 Cost Control Lab calculations.';return r};
  var oldCaseChecks=window.caseChecksReady;
  if(typeof oldCaseChecks==='function')window.caseChecksReady=function(id){var ready=oldCaseChecks.apply(this,arguments);return id===2?!!(ready&&state().completed):ready};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();