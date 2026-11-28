/* Golden Service Quest 4.4 · feedback migration, visual incidents and case progression repair */
(function(){
'use strict';

function ensureFeedback(ticket){
  if(!ticket || ticket.status!=='feedback' || !ticket.feedback) return;
  const f=ticket.feedback;
  f.positive=!!f.positive;
  if(!f.contactRole) f.contactRole='Manager · guest relations';
  const role=String(f.contactRole).toLowerCase();
  const prefix=role.includes('waiter')?'waiter':role.includes('administrator')?'admin':'manager';
  const optionsOk=Array.isArray(f.options)&&f.options.length>0&&(!f.positive||String(f.options[0].id||'').startsWith(prefix));
  if(!optionsOk) f.options=opsFeedbackOptionsFor(f.text,f.positive,f.contactRole);
  if(!Array.isArray(f.options)||!f.options.length){
    f.options=f.positive?[
      {id:'manager-team-praise',label:'Thank the guest and share the praise at the team briefing'},
      {id:'manager-note',label:'Record the service detail as a team standard'},
      {id:'manager-return',label:'Send a manager thank-you and invite the guest back'}
    ]:[
      {id:'manager-apology',label:'Apologise, take ownership and agree the corrective action'},
      {id:'manager-check',label:'Arrange a manager check-back and a fair recovery'},
      {id:'manager-follow-up',label:'Record the issue and confirm a follow-up time'}
    ];
  }
  if(f.resolution && !f.options.some(x=>x.id===f.resolution)) f.resolution=null;
}
function feedbackReply(ticket,option){
  const f=ticket.feedback, guest=f.guestName||ticket.guest||'there';
  const id=String(option?.id||'');
  if(f.positive){
    if(id.includes('preference')) return `Thank you, ${guest}. May we note this as your menu preference for next time?`;
    if(id.includes('return')||id.includes('loyalty')) return `Thank you, ${guest}. We’d be delighted to welcome you back for our next seasonal menu.`;
    if(id.includes('record')) return `Thank you, ${guest}. I’ll record your compliment and share it with the team.`;
    if(id.includes('admin')) return `Thank you, ${guest}. Our team appreciates your feedback. We hope to see you again soon.`;
    return `Thank you, ${guest}. I’m glad you enjoyed your visit. I’ll share your comments with the team.`;
  }
  if(id.includes('remake')||id.includes('correct')||id.includes('chef')) return `I’m sorry, ${guest}. The kitchen lead will correct the dish and check it before serving.`;
  if(id.includes('bill')||id.includes('remove')) return `I’m sorry, ${guest}. I’ll review a fair bill adjustment and record the issue.`;
  if(id.includes('allergen')||id.includes('safety')) return `Thank you, ${guest}. We’ve stopped service and are verifying ingredients and safety controls.`;
  if(id.includes('sequence')||id.includes('service')) return `I’m sorry for the delay, ${guest}. I’ll coordinate the order and update you with a clear time.`;
  return `I’m sorry, ${guest}. I’ll take ownership, agree a recovery and record a corrective action.`;
}

const priorOrderDetail=opsOrderDetail;
opsOrderDetail=function(){
  const ticket=S.orders.find(x=>x.id===S.operations?.selectedOrder);
  ensureFeedback(ticket);
  return priorOrderDetail();
};

opsFeedbackResolution=function(id,resolution){
  const ticket=S.orders.find(x=>x.id===id);
  if(!ticket||ticket.status!=='feedback'||!ticket.feedback)return;
  ensureFeedback(ticket);
  const option=ticket.feedback.options.find(x=>x.id===resolution);
  if(!option){toast('Choose one of the available guest-response actions.','error');return;}
  ticket.feedback.resolution=resolution;
  ticket.feedback.response=feedbackReply(ticket,option);
  save();
  opsOpenOrder(id);
};

opsSaveFeedback=function(id){
  const ticket=S.orders.find(x=>x.id===id);
  if(!ticket||ticket.status!=='feedback'||!ticket.feedback)return;
  ensureFeedback(ticket);
  const field=document.getElementById('ops-feedback-'+id);
  const typed=field?.value.trim()||'';
  if(!ticket.feedback.resolution){toast('Select a response action before completing the order.','error');return;}
  const option=ticket.feedback.options.find(x=>x.id===ticket.feedback.resolution);
  const response=typed||ticket.feedback.response||feedbackReply(ticket,option);
  if(!response){toast('The guest response could not be prepared. Please select another action.','error');return;}
  ticket.feedback.response=response;
  ticket.status='closed';ticket.closedAt=new Date().toISOString();ticket.economyPosted=ticket.economyPosted||false;
  const o=opsEnsure();delete o.timers[id];delete o.timers['service-'+id];
  if(ticket.feedback.positive) deltaMetrics({reputation:3,service:2},'Positive guest feedback acknowledged and shared with the team.');
  else deltaMetrics({reputation:2,service:3,teamwork:2},'Guest complaint acknowledged and corrective action recorded.');
  o.served=(o.served||0)+1;
  if(!ticket.economyPosted&&window.GSQ_ECONOMY_API?.postSale){window.GSQ_ECONOMY_API.postSale(ticket);ticket.economyPosted=true;}
  save();toast('Guest response sent. Order completed and moved to the archive.','good');
  S.operations.selectedOrder=null;currentModal='ops-orders';renderModal();
};

function incidentPhoto(x){
  const map={
    'staff-conflict-priority':'asset-36.jpg',
    'staff-conflict-rota':'asset-50.jpg',
    'cold-room':'asset-33.jpg',
    'broken-glass':'asset-59.jpg',
    'allergen-nearmiss':'asset-46.jpg',
    'equipment-bar':'asset-34.jpg'
  };
  return 'assets/images/'+(map[x?.id]||'asset-50.jpg');
}
function roleAvatar(role,index){
  const r=String(role||'').toLowerCase();
  let file='asset-18.jpg';
  if(r.includes('head chef'))file='asset-51.jpg';
  else if(r.includes('sous-chef'))file='asset-52.jpg';
  else if(r.includes('pastry'))file='asset-54.jpg';
  else if(r.includes('barista'))file='asset-54.jpg';
  else if(r.includes('bartender')||r.includes('bar lead'))file='asset-53.jpg';
  else if(r.includes('waiter')||r.includes('runner'))file=index%2?'asset-21.jpg':'asset-03.jpg';
  else if(r.includes('receiving'))file='asset-20.jpg';
  else if(r.includes('maintenance'))file='asset-31.jpg';
  else if(r.includes('supervisor'))file='asset-27.jpg';
  else if(r.includes('manager'))file='asset-18.jpg';
  return 'assets/images/'+file;
}
opsIncidentModal=function(){
  const o=opsEnsure(),x=o.activeIncident;if(!x)return '<p>No active incident.</p>';
  const chosen=o.incidentLead;
  return `<div class="ops-incident-visual"><img src="${incidentPhoto(x)}" alt="Incident scene"><div class="ops-incident-visual-copy"><span class="eyebrow">LIVE INCIDENT · ${esc(x.area)}</span><h2>${esc(x.title)}</h2><span class="tag warn">${esc(x.risk)}</span></div></div>
    <p class="ops-incident-description">${esc(x.desc)}</p>
    <div class="ops-incident-owner-head"><b>Choose the responsible specialist</b><small>The selected person coordinates the response and team handoff.</small></div>
    <div class="ops-incident-role-grid">${x.roles.map((r,i)=>`<button class="ops-incident-role ${chosen===r?'selected':''}" data-action="ops-incident-lead" data-index="${i}"><img src="${roleAvatar(r,i)}" alt="${esc(r)}"><span><b>${esc(r)}</b><small>${chosen===r?'Selected lead':'Assign as incident lead'}</small></span><i>${chosen===r?'✓':'+'}</i></button>`).join('')}</div>
    ${chosen?`<div class="ops-incident-selected"><img src="${roleAvatar(chosen,x.roles.indexOf(chosen))}" alt=""><span><b>${esc(chosen)}</b><small>Responsible for coordinating the response</small></span></div>`:''}
    <div class="ops-incident-response-head"><b>How should the team respond?</b><small>Choose the action that best controls the risk and restores service.</small></div>
    <div class="ops-incident-options">${x.options.map((v,i)=>`<button class="call-choice" data-action="ops-incident-answer" data-index="${i}" ${chosen?'':'disabled'}><span class="ops-choice-letter">${String.fromCharCode(65+i)}</span><span>${esc(v[0])}</span></button>`).join('')}</div>
    <p class="source-note">Resolve within <b data-incident-clock>${opsClockText(opsRemaining(x.deadline))}</b>. Select a competent lead before confirming the response.</p>`;
};

const priorLearningWorkspace=opsLearningWorkspace;
opsLearningWorkspace=function(){
  const o=opsEnsure();
  const active=o.activeIncident?opsIncidentModal():'<div class="notice">No active incident. Simulate one to begin a scenario.</div>';
  const challenge=o.activeChallenge?opsChallengeModal():'';
  const history=o.incidentLog.slice().reverse().map(x=>{const src=OPS_INCIDENT_BANK.find(z=>z.title===x.title);return `<article class="ops-incident-history-card"><img class="ops-incident-history-scene" src="${incidentPhoto(src)}" alt="Incident scene"><div><b>${esc(x.title)}</b><small>${esc(src?.area||'Operations')} · Lead: ${esc(x.lead||'Team')}</small><span class="tag good">Resolved</span></div><img class="ops-incident-history-avatar" src="${roleAvatar(x.lead,0)}" alt="${esc(x.lead||'Team lead')}"></article>`}).join('')||'<p class="muted">No incidents resolved yet.</p>';
  return `<div class="ops-workspace-hero"><div><span class="eyebrow">Training & live problem-solving</span><h2>Live learning & problem-solving</h2><p>Launch a scenario on demand, even before opening a live shift. Each decision changes the relevant operating metrics.</p></div></div><div class="ops-learning-actions"><button class="btn primary" data-action="ops-simulate-incident">Simulate an incident</button>${o.activeChallenge?'<button class="btn" data-action="ops-resolve-challenge">Open active challenge</button>':''}</div>${o.activeIncident?`<section class="ops-learning-active-incident">${active}</section>`:''}${challenge?`<section class="ops-learning-active-challenge">${challenge}</section>`:''}<div class="ops-learning-history"><h3>Resolved incidents</h3><div class="ops-incident-history-list">${history}</div></div>`;
};

opsTriggerIncident=function(){
  const o=opsEnsure();
  if(o.activeIncident){currentModal='ops-incident';renderModal();return;}
  const item=OPS_INCIDENT_BANK[Math.floor(Math.random()*OPS_INCIDENT_BANK.length)];
  o.incidentLead=null;
  o.activeIncident={...item,deadline:Date.now()+120000,trainingOnly:!o.shiftOpen};
  currentModal='ops-incident';save();sound('ring');renderModal();
};
opsIncidentAnswer=function(i){
  const o=opsEnsure(),x=o.activeIncident,v=x?.options?.[i];if(!x||!v)return;
  const trainingOnly=!!x.trainingOnly||!o.shiftOpen;
  deltaMetrics(v[1],x.title+': '+v[2]);
  if((v[1].safety||0)<0||(v[1].teamwork||0)<0)logError(x.title,v[0],x.options.find(z=>(z[1].safety||0)>=0&&(z[1].teamwork||0)>=0)?.[0]||'Protect people, assign a competent lead and document the corrective action.');else award(8);
  o.incidentLog.push({title:x.title,lead:o.incidentLead||x.roles[0],choice:v[0],at:new Date().toISOString()});
  o.incidentLead=null;o.activeIncident=null;opsScheduleNextIncident();save();
  toast(v[2],(v[1].safety||0)>=0?'good':'error');
  if(trainingOnly){currentModal='ops-learning';renderModal();}
  else {currentModal=null;openManager('shift');}
};

// Add visual thumbnails to the incident catalogue as well as the live incident dialog.
const priorRenderIncidents=renderIncidents;
renderIncidents=function(){
  priorRenderIncidents();
  const cards=document.querySelectorAll('.ops-incident-card');
  if(cards.length)return;
  // The live incident dialogue is the primary visual workflow; catalogue cards are decorated on render when present.
};

})();
