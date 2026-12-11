(function(){
  'use strict';
  function state(){
    S.academy=S.academy||{};
    S.academy.case02CostLab=S.academy.case02CostLab||{answers:{},specFlags:{},completed:false,checkedAt:null};
    var x=S.academy.case02CostLab;x.answers=x.answers||{};x.specFlags=x.specFlags||{};return x;
  }
  function val(k){var x=state().answers[k];return x===undefined?'':String(x)}
  function field(k,label,unit,placeholder){
    return '<label class="field"><span>'+label+'</span><div class="field-inline"><input type="number" step="any" min="0" data-case02-cost="'+k+'" value="'+val(k)+'" placeholder="'+placeholder+'" aria-label="'+label+'"><span class="muted">'+unit+'</span></div></label>';
  }
  function card(title,desc,fields,step){
    return '<article class="card"><div class="card-body"><div class="eyebrow">Cost control · '+step+'</div><h3>'+title+'</h3><p>'+desc+'</p><div class="grid two">'+fields+'</div></div></article>';
  }
  function panel(){
    var x=state(),done=x.completed;
    var specs=[['supplier','Name of the supplier'],['package','Package size, quantity or item count'],['form','Form of the item to purchase'],['limits','Costs and quality limitations']];
    return '<section class="section case02-cost-lab" id="case02-cost-lab"><div class="section-head"><div><div class="eyebrow">Culinary Essentials · Unit 4 · Chapter 14</div><h2>Cost & Purchasing Control Lab</h2><p>Complete the calculations and purchasing checks from Sections 14.1–14.2. The examples, terminology and units follow the chapter.</p></div><span class="tag '+(done?'good':'gold')+'">'+(done?'Lab completed':'Calculations to complete')+'</span></div>'+
      '<div class="grid two">'+
      card('1. Calculate unit cost','A 50 lb bag of sugar costs $22. Convert pounds to ounces, then calculate the cost of one ounce.',field('unitCost','Unit cost','$ / oz','0.0275')+'<div class="source-note">50 lb × 16 oz = 800 oz</div>','14.1')+
      card('2. Conduct a raw yield test','Two red bell peppers weigh 11 oz before trimming. Trim loss is 3 oz. Calculate yield weight and yield percentage.',field('rawYieldWeight','Yield weight','oz','8')+field('rawYieldPercent','Yield percentage','%','73'),'14.1')+
      card('3. Calculate cooking yield and shrinkage','A 20 lb raw turkey breast produces 46 portions of 6 oz each. Calculate total weight as served, shrinkage and shrinkage percentage.',field('asServedWeight','Total weight as served','lb','17.25')+field('shrinkage','Shrinkage','lb','2.75')+field('shrinkagePercent','Shrinkage percentage','%','13.75'),'14.1')+
      card('4. Cost a recipe and portion','Ingredient total is $6.86. Apply a 5% Q factor. The recipe yields 10 portions. Calculate Q factor, total recipe cost and cost per portion.',field('qFactor','Q factor','$','0.343')+field('recipeTotal','Total recipe cost','$','7.20')+field('portionCost','Cost per portion','$','0.72'),'14.1')+
      card('5. Calculate the periodic order','Use the Chapter 14 formula: parstock + production needs − stock on hand = order amount. Parstock is 20 units, production needs are 35 units and stock on hand is 12 units.',field('parstock','Parstock','units','20')+field('productionNeeds','Production needs','units','35')+field('stockOnHand','Stock on hand','units','12')+field('orderAmount','Order amount','units','43'),'14.2')+
      card('6. Reverse-calculate a roast-beef purchase','Chapter 14 Review: 27 portions × 9 oz AS; 25% cooking loss; trim loss is 10% of AP weight; AP price $4.50/lb. Calculate AP weight, daily cost and monthly cost for 24 service nights.',field('roastApWeight','AP weight','lb','22.5')+field('roastDailyCost','Daily food cost','$','101.25')+field('roastMonthlyCost','Monthly food cost','$','2430'),'Review')+
      card('6. Reverse-calculate a roast-beef purchase','Chapter 14 Review: 27 portions × 9 oz AS; 25% cooking loss; trim loss is 10% of AP weight; AP price $4.50/lb. Calculate AP weight, daily cost and monthly cost for 24 service nights.',field('roastApWeight','AP weight','lb','22.5')+field('roastDailyCost','Daily food cost','$','101.25')+field('roastMonthlyCost','Monthly food cost','$','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'0.0708')+field('piePortionCost','Cost per portion',','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'0.0708')+field('piePortionCost','Cost per portion',','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'0.0708')+field('piePortionCost','Cost per portion',','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'0.0708')+field('piePortionCost','Cost per portion',','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();,'101.25')+field('roastMonthlyCost','Monthly food cost',','2430'),'Review')+
      card('7. Financial literacy: eggs and pecan pie','A case of 30 dozen eggs costs $25.50. A pecan pie recipe costs $4.67 and yields 8 servings. Calculate unit cost per egg and cost per pie portion.',field('eggUnitCost','Cost per egg','$','0.0708')+field('piePortionCost','Cost per portion','$','0.58375'),'Review')+
      '</div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Purchasing procedure</div><h3>Six steps in foodservice purchasing</h3><ol><li>Develop the order.</li><li>Get price quotes from vendors.</li><li>Select the vendor and place the order.</li><li>Receive and store the order.</li><li>Evaluate and follow up on errors, if necessary.</li><li>Issue products to the production team in the kitchen.</li></ol><p class="source-note">The simulation follows this sequence: supplier comparison and order, receiving and storage, discrepancy follow-up, then stock issue.</p></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Specification example · Figure 14.3</div><h3>Fresh oranges · purchasing specification</h3><div class="scoreline"><span>Product size / count</span><strong>88 count</strong></div><div class="scoreline"><span>Package</span><strong>35 lb box · bulk</strong></div><div class="scoreline"><span>Form</span><strong>Fresh</strong></div><div class="scoreline"><span>Quality notes</span><strong>Firm and heavy in hand</strong></div><div class="scoreline"><span>Receiving indicator</span><strong>No mold or chalk-white coating</strong></div><div class="scoreline"><span>Acceptable substitutes</span><strong>Navel or Valencia</strong></div></div></div><div class="card"><div class="card-body"><div class="eyebrow">Section 14.2 · Food specifications</div><h3>Complete the written specification checklist</h3><p>A specification is a written, detailed description of what the operation needs to purchase. Check each element included in the chapter’s specification list.</p><div class="grid two">'+specs.map(function(z){return '<label class="choice"><input type="checkbox" data-case02-spec="'+z[0]+'" '+(x.specFlags[z[0]]?'checked':'')+'> '+z[1]+'</label>'}).join('')+'</div></div></div>'+
      '<div class="notice">Chapter 14 distinguishes AP price, unit cost, EP, AS portion, yield percentage, shrinkage, Q factor and cost per portion. Round money to two decimal places and percentages to the nearest whole number where appropriate.</div>'+
      '<div class="card-actions"><button class="btn primary" data-action="case02-cost-check">Check calculations</button><button class="btn ghost" data-action="case02-cost-reset">Reset answers</button><span class="source-note">'+(done?'Passed · saved in this restaurant run':'You can revise your answers and check again.')+'</span></div><div id="case02-cost-feedback" aria-live="polite"></div></section>';
  }
  function syncNavigation(){
    if(!S||S.view!==7)return;
    var next=document.querySelector('#stage .navigation [data-action="next"]');
    if(!next||!S.supplier||!S.supplier.placed)return;
    next.disabled=!state().completed;
    var nav=next.closest('.navigation'),note=nav&&nav.nextElementSibling;
    if(state().completed){if(note&&note.classList.contains('source-note')&&/Cost & Purchasing Control Lab/.test(note.textContent))note.remove();}
    else if(!note||!note.classList.contains('source-note')){var p=document.createElement('p');p.className='source-note';p.style.cssText='text-align:right;margin:8px 0 0';p.textContent='Complete the Chapter 14 Cost & Purchasing Control Lab before continuing.';nav.insertAdjacentElement('afterend',p);}
  }
  function inject(){
    if(!S||S.view!==7)return;
    var stage=document.querySelector('#stage'),nav=stage&&stage.querySelector('.navigation');
    if(!stage||!nav||stage.querySelector('#case02-cost-lab'))return;
    nav.insertAdjacentHTML('beforebegin',panel());
    syncNavigation();
  }
  var oldRenderProcurement=window.renderProcurement;
  if(typeof oldRenderProcurement==='function')window.renderProcurement=function(){oldRenderProcurement.apply(this,arguments);inject()};
  var oldRender=window.render;
  if(typeof oldRender==='function')window.render=function(){var r=oldRender.apply(this,arguments);inject();return r};
  function num(k){return Number(state().answers[k])}
  function near(a,b,t){return Number.isFinite(a)&&Math.abs(a-b)<=t}
  function updateStatus(){
    var tag=document.querySelector('#case02-cost-lab .section-head .tag');
    if(tag){tag.className='tag '+(state().completed?'good':'gold');tag.textContent=state().completed?'Lab completed':'Lab not yet complete'}
  }
  function check(){
    var tests=[
      ['unitCost',(near(num('unitCost'),0.0275,0.0006)||near(num('unitCost'),0.03,0.0006)),'Unit cost: $22 ÷ 800 oz = $0.0275 per ounce, rounded up to $0.03 as in the chapter.'],
      ['rawYieldWeight',near(num('rawYieldWeight'),8,0.01),'Yield weight: 11 oz − 3 oz = 8 oz.'],
      ['rawYieldPercent',near(num('rawYieldPercent'),72.727,0.6),'Yield percentage: 8 ÷ 11 × 100 = 72.7% (about 73%).'],
      ['asServedWeight',near(num('asServedWeight'),17.25,0.01),'Total weight as served: 46 × 6 oz = 276 oz; 276 ÷ 16 = 17.25 lb.'],
      ['shrinkage',near(num('shrinkage'),2.75,0.01),'Shrinkage: 20 lb − 17.25 lb = 2.75 lb.'],
      ['shrinkagePercent',near(num('shrinkagePercent'),13.75,0.1),'Shrinkage percentage: 2.75 ÷ 20 × 100 = 13.75%.'],
      ['qFactor',near(num('qFactor'),0.343,0.01),'Q factor: $6.86 × 5% = $0.343.'],
      ['recipeTotal',near(num('recipeTotal'),7.203,0.015),'Total recipe cost: $6.86 + $0.343 = $7.203, or $7.20 rounded.'],
      ['portionCost',near(num('portionCost'),0.72,0.005),'Cost per portion: $7.20 ÷ 10 = $0.72.'],
      ['parstock',near(num('parstock'),20,0.001),'Parstock is 20 units.'],
      ['productionNeeds',near(num('productionNeeds'),35,0.001),'Production needs are 35 units.'],
      ['stockOnHand',near(num('stockOnHand'),12,0.001),'Stock on hand is 12 units.'],
      ['orderAmount',near(num('orderAmount'),43,0.001),'Order amount: 20 + 35 − 12 = 43 units.'],
      ['roastApWeight',near(num('roastApWeight'),22.5,0.02),'Roast beef: 27 × 9 oz = 243 oz AS; ÷ 0.75 = 324 oz before cooking loss; ÷ 0.90 = 360 oz AP = 22.5 lb.'],
      ['roastDailyCost',near(num('roastDailyCost'),101.25,0.02),'Daily roast-beef cost: 22.5 lb × $4.50 = $101.25.'],
      ['roastMonthlyCost',near(num('roastMonthlyCost'),2430,0.1),'Monthly roast-beef cost: $101.25 × 24 service nights = $2,430.'],
      ['eggUnitCost',near(num('eggUnitCost'),25.5/360,0.001),'Egg unit cost: 30 dozen = 360 eggs; $25.50 ÷ 360 = $0.0708 per egg (about $0.07).'],
      ['piePortionCost',near(num('piePortionCost'),4.67/8,0.001),'Pecan pie cost per portion: $4.67 ÷ 8 = $0.58375 (about $0.58).']
    ];
    var specKeys=['supplier','package','form','limits'],missingSpecs=specKeys.filter(function(k){return !state().specFlags[k]});
    var failed=tests.filter(function(x){return !x[1]}),box=document.getElementById('case02-cost-feedback');
    if(!failed.length&&!missingSpecs.length){
      state().completed=true;state().checkedAt=new Date().toISOString();save();
      if(box)box.innerHTML='<div class="notice good"><strong>All calculations and specification checks are correct.</strong> The lab is complete and saved in this restaurant run.</div>';
      toast('Cost & Purchasing Control Lab passed.','good');
    }else{
      state().completed=false;save();
      if(box)box.innerHTML='<div class="notice danger"><strong>The lab is not complete yet.</strong><ul>'+failed.map(function(x){return '<li>'+x[2]+'</li>'}).join('')+(missingSpecs.length?'<li>Complete all four elements of the written specification: supplier, package size/quantity/item count, form, and costs/quality limitations.</li>':'')+'</ul>Review the calculations and checklist, then try again.</div>';
      toast('Review the calculations and specification checklist.','error');
    }
    updateStatus();
    syncNavigation();
  }
  function reset(){state().answers={};state().specFlags={};state().completed=false;state().checkedAt=null;save();render()}
  document.addEventListener('input',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Cost){state().answers[el.dataset.case02Cost]=el.value;state().completed=false;updateStatus();syncNavigation();save()}
  });
  document.addEventListener('change',function(e){
    var el=e.target;
    if(el&&el.dataset&&el.dataset.case02Spec){state().specFlags[el.dataset.case02Spec]=!!el.checked;state().completed=false;updateStatus();syncNavigation();save()}
  });
  window.gsqRenderCase02CostLab=panel;
  var previousHandle=window.handleAction;
  if(typeof previousHandle==='function')window.handleAction=function(b){
    var a=b&&b.dataset&&b.dataset.action;
    if(a==='case02-cost-check'){check();return true}
    if(a==='case02-cost-reset'){reset();return true}
    return previousHandle.apply(this,arguments);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();