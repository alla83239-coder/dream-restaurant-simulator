/* Golden Service Quest 4.6 · manager-call persistence + active learning academy */
(function(){
  'use strict';
  function persistCall(ev){
    S.activeCall=JSON.parse(JSON.stringify(ev));
    currentModal=null;
    save();
    sound('ring');
    renderCallOverlay();
  }
  // Outgoing calls used to live only in CUSTOM_CALLS. Persist the event itself,
  // just like incoming guest calls, so manager/founder calls survive a reload.
  outgoingEvent=function(contact){
    if(S.activeCall){
      const existing=activeCallEvent();
      if(existing){toast('Finish the current call first.','error');renderCallOverlay();return;}
      S.activeCall=null;
    }
    const isOwner=OWNERS.some(x=>x.id===contact.id);
    S.outgoingCount=(S.outgoingCount||0)+1;
    const id='outgoing-'+Date.now().toString(36)+'-'+S.outgoingCount;
    let prompt,choices;
    if(isOwner){
      prompt=`You are calling ${contact.name} (${contact.role}) for a decision. What will you confirm?`;
      choices=[
        {label:'Share the current numbers, name the decision needed and agree a follow-up time.',good:true,feedback:'The owner gets a concise update and a clear action to approve.',metrics:{teamwork:3,finance:2}},
        {label:'Ask for a blanket approval without explaining the budget or risk.',good:false,feedback:'A decision needs context, an owner and a timeframe.',metrics:{teamwork:-2,finance:-2}},
        {label:'Confirm who will brief the floor, kitchen and bar after the decision.',good:true,feedback:'The handoff plan reaches the departments affected by the decision.',metrics:{teamwork:4,service:2}}
      ];
    } else {
      prompt=`You are calling ${contact.name} to confirm a supplier detail before service. Which question will you ask?`;
      choices=[
        {label:'Confirm item specification, lot traceability, landed cost and exact delivery window.',good:true,feedback:'The order details are verified before the team relies on them.',metrics:{safety:3,finance:3,teamwork:2}},
        {label:'Ask the driver to substitute anything that is out of stock.',good:false,feedback:'Substitutions must be approved against the menu and allergen notes.',metrics:{safety:-4,finance:-2}},
        {label:'Ask who to contact if the delivery arrives outside its temperature range.',good:true,feedback:'A clear escalation contact is recorded for receiving.',metrics:{safety:4,teamwork:2}}
      ];
    }
    persistCall({id,title:'Outgoing call · '+contact.name,caller:contact.name,role:contact.role,portrait:contact.portrait,prompt,choices,direction:'outgoing'});
    save();
  };
  callBack=function(id){
    let ev=CALLS.find(x=>x.id===id)||CUSTOM_CALLS[id];
    if(!ev){const old=(S.callLog||[]).find(x=>x.id===id);if(old)ev={id:old.id,title:old.title,caller:old.caller,role:'Restaurant contact',direction:'incoming',prompt:'You are returning a missed call. Confirm the outstanding issue, agree an owner and set the next update time.',choices:[{label:'Confirm the outstanding fact, record an owner and share the next update time.',good:true,feedback:'The follow-up has an owner and a clear update time.',metrics:{teamwork:3,service:3}},{label:'Promise an outcome before checking with the responsible team.',good:false,feedback:'Verify the operational facts before making a new promise.',metrics:{service:-2,teamwork:-2}}]};}
    if(!ev){toast('This caller is no longer available.','error');return;}
    persistCall({id:'callback-'+id+'-'+Date.now().toString(36),title:'Outgoing call · follow-up',caller:ev.caller,role:ev.role||'Follow-up',portrait:ev.portrait,prompt:'You are calling '+ev.caller+' to follow up. Choose the action that closes the loop.',direction:'outgoing',choices:[{label:'Confirm the outstanding fact, record an owner and share the next update time.',good:true,feedback:'The follow-up has an owner and a clear update time.',metrics:{teamwork:3,service:3}},{label:'Promise an outcome before checking with the responsible team.',good:false,feedback:'Verify the operational facts before making a new promise.',metrics:{service:-2,teamwork:-2}}]});
  };

  const textbookCards=[
    {title:'HACCP & critical control points',pages:'EXCELLENT! · Coursebook study',detail:'Identify hazards, decide where control is essential, monitor the critical limit and record corrective action.',tag:'FOOD SAFETY',cases:['Cold-room temperature alarm','Suspected gas leak','Allergen cross-contact']},
    {title:'Food-transmitted infections',pages:'EXCELLENT! · Coursebook study',detail:'Recognise contamination routes, protect ready-to-eat food and prevent unsafe handling or storage.',tag:'CONTAMINATION',cases:['Guest reports illness','Raw-to-ready cross-contamination','Unsafe stock']},
    {title:'Preventive measures & safe storage',pages:'EXCELLENT! · Coursebook study',detail:'Use cleaning and disinfection correctly, protect storage zones and keep food safety controls visible.',tag:'PREVENTION',cases:['Unlabelled sanitiser','Broken glass near service','Refrigerator failure']},
    {title:'Team roles & kitchen organisation',pages:'EXCELLENT! · Coursebook study',detail:'Assign the response to a competent role, respect station responsibilities and coordinate the handoff.',tag:'TEAM COORDINATION',cases:['Conflict at the pass','Understaffed coffee bar','Equipment failure']},
    {title:'Ordering, receiving & storage',pages:'EXCELLENT! · Coursebook study',detail:'Check supplier documents, product condition, dates and temperature; accept, isolate or reject each lot.',tag:'SUPPLY CONTROL',cases:['Delivery outside temperature range','Damaged packaging','Missing traceability record']}
  ];
  function safeCount(){const o=opsEnsure();return (Object.keys(S.incidents||{}).length)+(o.incidentLog||[]).length;}
  function learningContinue(){currentModal=null;S.operations=S.operations||{};S.operations.workspace='';save();openManager('shift');}
  opsLearningWorkspace=function(){
    const o=opsEnsure(),resolved=safeCount(),bank=OPS_INCIDENT_BANK||[];
    const active=o.activeIncident;
    const scenarios=bank.map((x,i)=>`<button class="gsq-learning-case ${/allergy|gas|temperature|glass/i.test(x.risk+' '+x.title)?'critical':''}" data-action="ops-learning-start-case" data-index="${i}" ${active?'disabled':''}><span class="gsq-case-tag">${/allergy|gas|temperature|glass/i.test(x.risk+' '+x.title)?'PRIORITY SAFETY':'SCENARIO'}</span><b>${esc(x.title)}</b><small>${esc(x.area)} · ${esc(x.risk)}</small><span>Open scenario →</span></button>`).join('');
    const reading=textbookCards.map((x,i)=>`<article class="gsq-textbook-card"><span>${esc(x.tag)}</span><h3>${esc(x.title)}</h3><p>${esc(x.detail)}</p><small>${esc(x.pages)}</small></article>`).join('');
    return `<div class="ops-workspace-hero"><div><span class="eyebrow">Training room · evidence-based decisions</span><h2>Live learning & problem-solving</h2><p>Choose a situation at any time. A live shift is not required. Use the textbook reference, assign a competent lead and make a documented decision.</p></div><div class="gsq-learning-counter"><b>${resolved}</b><span>problems resolved</span></div></div>
      <section class="gsq-learning-section"><div class="section-head"><div><h3>Protect guests and team</h3><p>Priority scenarios are available immediately. Red labels indicate safety-critical situations — they are not locked.</p></div></div><div class="gsq-learning-cases">${scenarios}</div></section>
      ${active?`<section class="gsq-active-incident">${opsIncidentModal()}</section>`:'<div class="notice">Select any scenario above to start. You can practise before opening a live shift.</div>'}
      <section class="gsq-learning-section"><div class="section-head"><div><h3>Study desk · EXCELLENT!</h3><p>Short textbook references that support the decisions in each case.</p></div></div><div class="gsq-textbook-grid">${reading}</div></section>
      <section class="gsq-learning-history"><h3>Resolved problems · ${resolved}</h3>${(o.incidentLog||[]).slice().reverse().map(x=>`<div class="scoreline"><span>${esc(x.title)} · ${esc(x.lead||'Team')}</span><span class="tag good">Resolved</span></div>`).join('')}${Object.entries(S.incidents||{}).map(([id,n])=>{const x=INCIDENTS.find(z=>z.id===id);return x?`<div class="scoreline"><span>${esc(x.name)}</span><span class="tag good">Resolved</span></div>`:''}).join('')||'<p class="muted">Your completed textbook cases will appear here.</p>'}</section>
      <div class="gsq-learning-footer"><span>When you are ready, return to the restaurant dashboard.</span><button class="btn primary" data-action="ops-learning-continue">Continue →</button></div>`;
  };
  opsTriggerIncident=function(force,index){
    const o=opsEnsure();
    if(o.activeIncident){currentModal='ops-learning';renderModal();return;}
    const item=Number.isInteger(index)?OPS_INCIDENT_BANK[index]:OPS_INCIDENT_BANK[Math.floor(Math.random()*OPS_INCIDENT_BANK.length)];
    if(!item){toast('No scenario is available right now.','error');return;}
    o.incidentLead=null;o.activeIncident={...item,deadline:Date.now()+300000,trainingOnly:!o.shiftOpen};
    currentModal='ops-learning';save();sound('ring');renderModal();
  };
  opsIncidentAnswer=function(i){
    const o=opsEnsure(),x=o.activeIncident,v=x?.options[i];if(!v)return;
    deltaMetrics(v[1],v[2]);
    const positive=Object.entries(v[1]||{}).every(([k,n])=>n>=0);
    if(positive)award(8);else logError(x.title,v[0],x.options.find(z=>Object.values(z[1]||{}).every(n=>n>=0))?.[0]||'Stop the risk, protect people, assign a competent lead and record corrective action.');
    o.incidentLog.push({title:x.title,lead:o.incidentLead||x.roles[0],choice:v[0],feedback:v[2],at:new Date().toISOString(),trainingOnly:!!x.trainingOnly});
    o.incidentLead=null;o.activeIncident=null;save();toast(v[2],positive?'good':'error');
    currentModal='ops-learning';renderModal();
  };
  // The learning screen has its own completion path; do not redirect to shift control.
  const prevAction=opsAction;
  opsAction=function(action,b){
    if(action==='ops-learning-start-case'){opsTriggerIncident(true,Number(b.dataset.index));return true;}
    if(action==='ops-learning-continue'){learningContinue();return true;}
    return prevAction(action,b);
  };
  // Ensure the modal renderer keeps the learning workspace visible after every answer.
  const prevChallengeAnswer=opsChallengeAnswer;
  opsChallengeAnswer=function(i){prevChallengeAnswer(i);if(currentModal==='manager'||currentModal===null){currentModal='ops-learning';renderModal();}};
})();

// The dedicated Protect guests and team step shares its completion ledger with
// the on-demand learning room, so completed practice is never shown as zero.
(function(){
  const priorCanAdvance=canAdvance, priorRequirement=advanceRequirement;
  function allResolved(){return Object.keys(S.incidents||{}).length+(S.operations?.incidentLog||[]).length;}
  canAdvance=function(i){if(i===12)return allResolved()>=2;return priorCanAdvance(i)};
  advanceRequirement=function(i){if(i===12)return allResolved()<2?`Resolve at least two scenarios. ${allResolved()} resolved.`:'';return priorRequirement(i)};
  renderIncidents=function(){
    const count=allResolved();
    const cards=INCIDENTS.map(x=>{
      const done=S.incidents?.[x.id];
      const critical=/critical|emergency/i.test(x.risk);
      return `<article class="card gsq-protect-card ${done!=null?'selected':''} ${critical?'critical':''}"><div class="card-body"><div class="section-head"><div><h3>${esc(x.name)}</h3><span class="tag ${critical?'warn':'gold'}">${esc(x.risk)}</span></div>${portrait({type:'asset',asset:x.photo-1})}</div><p>${esc(x.desc)}</p>${done!=null?`<div class="outcome"><b>Decision recorded:</b> ${esc(x.options[done][0])}</div>`:`<div class="section"><strong>Choose the response</strong>${x.options.map((o,idx)=>`<button type="button" class="choice gsq-protect-choice" data-action="incident" data-id="${x.id}" data-index="${idx}">${esc(o[0])}</button>`).join('')}</div>`}</div></article>`;
    }).join('');
    const content=`<div class="notice danger"><b>Safety first.</b> Stop unsafe service, protect people, isolate the hazard or product, and make the required emergency call. Never improvise around gas, allergens or temperature abuse.</div>
      <div class="grid three"><div class="metric"><div class="metric-top"><span>Resolved scenarios</span><b>${count}</b></div></div><div class="metric"><div class="metric-top"><span>Safety score</span><b>${S.metrics.safety}</b></div></div><div class="metric"><div class="metric-top"><span>Critical cases</span><b>${INCIDENTS.filter(x=>/critical|emergency/i.test(x.risk)).length}</b></div></div></div>
      <div class="section"><div class="section-head"><div><h2>Protect guests and team</h2><p>Every case is open for practice. Red labels mark priority hazards; they do not lock the case.</p></div></div><div class="grid two">${cards}</div></div>
      <section class="gsq-textbook-grid"><article class="gsq-textbook-card"><span>EXCELLENT! · MODULE 6</span><h3>HACCP & critical control points</h3><p>Recognise hazards, monitor critical limits, keep records and apply corrective action.</p><small>Coursebook study</small></article><article class="gsq-textbook-card"><span>EXCELLENT! · MODULE 6</span><h3>Contamination & infection prevention</h3><p>Understand contamination routes and protect food through safe handling, cleaning and storage.</p><small>Coursebook study</small></article></section>
      <div class="gsq-learning-footer"><span>${count>=2?'Minimum practice requirement completed.':'Resolve two cases to unlock the next stage.'}</span><button class="btn primary" data-action="next" ${count>=2?'':'disabled'}>Continue →</button></div>`;
    stageShell('Live operation · screen 13 of 18','Practise safe decisions, record the outcome and apply the food-safety principles from the coursebook.',content,12);
  };
})();
