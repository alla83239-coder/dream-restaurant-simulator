function handleAction(b){const a=b.dataset.action,id=b.dataset.id;switch(a){
 case'ops-open-shift':case'ops-close-shift':case'ops-new-call':case'ops-resume-ticket':case'ops-dish-owner':case'ops-adapt-open':case'ops-adapt-menu':case'ops-adapt-choice':case'ops-adapt-replacement':case'ops-adapt-save':case'ops-challenge-answer':case'ops-incident-answer':case'ops-simulate-incident':case'ops-arrive':case'ops-stock-decision':case'ops-stock-page':case'ops-store':case'ops-topup':case'ops-place-topup':case'ops-serve':case'ops-close-order':case'ops-request-feedback':case'ops-feedback-save':case'ops-feedback-resolution':case'ops-incident-lead':case'ops-learning-start-case':case'ops-learning-continue':case'study-open':case'study-back':case'study-answer':case'study-finish':case'study-menu-toggle':case'study-menu-save':case'study-menu-apply':if(opsAction(a,b))break;break;
 case'save-progress':save();toast(SCORM_API&&SCORM_INITIALIZED?'Progress saved to the LMS and this browser.':(LOCAL_SAVE_OK?'Progress saved in this browser.':'Browser storage is unavailable; download a backup instead.'),LOCAL_SAVE_OK?'good':'error');break;
 case'backup-progress':downloadProgressBackup();break;
 case'restore-progress':$('progressImport')?.click();break;
 case'login':{const n=$('playerName')?.value.trim()||'';if(!n){toast('Enter your name to begin.','error');$('playerName')?.focus();return}S.name=n.slice(0,40);S.view=1;save();render();break}
 case'owner':pickOwner(id);break;
 case'concept':{S.concept=id;const c=CONCEPTS.find(x=>x.id===id);if(c){S.design.palette=c.palette;S.actionNotes.unshift('Selected concept: '+c.name)}ownerEdge('concept');save();render();break}
 case'video-seen':S.video.restaurantSeen=true;award(2);toast('Concept video marked as reviewed.','good');render();break;
 case'concept-quiz':{const old=S.video[b.dataset.q];const answer=b.dataset.q==='q1'?'clear-identity':'guest-fit';S.video[b.dataset.q]=id;if(old!==id){if(id===answer){deltaMetrics({language:2,service:1});award(2)}else{deltaMetrics({language:-2});logError('Concept video check',id,'Use guest fit, a clear identity and consistent service.')}}render();break}
 case'venue':selectVenue(id);break;
 case'style':setStyle(id);break;
 case'palette':changePalette(id);break;
 case'furniture':setFurniture(id);break;
 case'zone':toggleZone(id);break;
 case'extra':toggleExtra(id,Number(b.dataset.cost));break;
 case'budget-approve':S.budgetApproved=true;ownerEdge('budget');deltaMetrics({finance:3});award(4);toast('Opening budget approved. Purchases will still be checked against remaining cash.','good');render();break;
 case'funding':acceptFunding(id);break;
 case'bonus-task':openBonus(id);break;
 case'bonus-answer':resolveBonus(Number(b.dataset.index));break;
 case'menu-tab':S.menuTab=id;save();render();break;
 case'menu-toggle':toggleMenu(id);break;
 case'procurement':gotoStep(7);break;
 case'calendar-open':if(!S.calendarYear){const d=new Date(S.supplier.date+'T12:00:00');S.calendarYear=d.getFullYear();S.calendarMonth=d.getMonth()}S.calendarOpen=!S.calendarOpen;render();break;
 case'calendar-month':{let d=new Date(S.calendarYear,S.calendarMonth+Number(b.dataset.delta),1);S.calendarYear=d.getFullYear();S.calendarMonth=d.getMonth();save();render();break}
 case'calendar-day':S.supplier.date=b.dataset.date;S.calendarOpen=false;save();render();break;
 case'delivery-time':S.supplier.time=id;save();render();break;
 case'covers':changeCovers(Number(b.dataset.delta));break;
 case'covers-set':if(!S.supplier.placed){S.supplier.covers=clamp(Number(b.dataset.value),6,60);save();render()}break;
 case'supplier':chooseSupplier(b.dataset.group,id);break;
 case'place-order':placeSupplierOrder();break;
 case'staff-role':S.staffRole=clamp(Number(b.dataset.index),0,POSITIONS.length-1);save();render();break;
 case'staff-dept':{const i=POSITIONS.findIndex(x=>x.dept===id);if(i>=0){S.staffRole=i;save();render()}break}
 case'hire':hireCandidate(b.dataset.role,b.dataset.candidate);break;
 case'reservation':selectReservation(id);break;
 case'table':selectTable(id);break;
 case'server':selectServer(id);break;
 case'assign-reservation':assignReservation();break;
 case'active-table':{S.activeTable=id;const r=S.reservations.find(x=>x.id===id);if(r&&r.status==='assigned')r.status='seated';save();render();break}
 case'add-cart':addToCart(id);break;
 case'cart-change':cartChange(id,Number(b.dataset.delta));break;
 case'send-order':sendTableOrder();break;
 case'ticket-assign':ticketAssign(b.dataset.ticket,id);break;
 case'kitchen-station':S.kitchenStation=id;save();render();break;
 case'ticket-item-owner':{const t=S.orders.find(x=>x.id===b.dataset.ticket);const item=t?.items[Number(b.dataset.index)];const c=Object.values(S.staff).find(x=>x.id===id);if(t&&item&&c&&t.status==='queued'){item.owner=c.id;save();render()}break;}
 case'ticket-start':ticketStart(b.dataset.ticket);break;
 case'ticket-ready':ticketReady(b.dataset.ticket);break;
 case'incident':resolveIncident(id,Number(b.dataset.index));break;
 case'challenge-start':startChallenge(id);break;
 case'challenge-answer':challengeAnswer(Number(b.dataset.index));break;
 case'challenge-exit':S.challenge.active=null;S.challenge.step=0;save();render();break;
 case'publish-review':publishReview(id);break;
 case'recipe-select':startCook(id,S.view!==15);break;
 case'cook-tab':S.cook.category=id;save();render();break;
 case'catering-order':createCateringOrder(id);break;
 case'cook-sequence':{S.cook.seqPick=S.cook.seqPick||[];const v=Number(b.dataset.index);if(!S.cook.seqPick.includes(v))S.cook.seqPick.push(v);save();if(currentModal==='cook')renderModal();else render();break}
 case'cook-match':S.cook.matches=S.cook.matches||{};S.cook.matches[b.dataset.row]=Number(b.dataset.choice);save();if(currentModal==='cook')renderModal();else render();break;
 case'cook-sequence-reset':S.cook.seqPick=[];S.cook.seqOrder=[2,0,3,1];save();if(currentModal==='cook')renderModal();else render();break;
 case'cook-task-submit':submitCookTask();break;
 case'cook-siberian':{opsAction('cook-siberian',b);break}
 case'siberian-task':{currentModal='siberian';renderModal();break}
 case'siberian-answer':resolveSiberian(Number(b.dataset.index));break;
 case'cook-timer-toggle':gsqToggleCookPause();break;
 case'ops-open-workspace':opsOpenWorkspace(b.dataset.workspace);break;
 case'ops-order-open':opsOpenOrder(b.dataset.ticket);break;
 case'ops-order-back':S.operations.selectedOrder=null;currentModal='ops-orders';save();renderModal();break;
 case'cook-answer':cookAnswer(Number(b.dataset.index));break;  case'cook-pick':gsqCookPick(b.dataset.kind,Number(b.dataset.choice),Number(b.dataset.row));break;  case'cook-incident':gsqCookIncident(Number(b.dataset.choice));break;  case'cook-submit':gsqCookSubmit();break;  case'cook-retry':retryCookChallenge();break;
 case'cook-done':finishCook(id);break;
 case'cook-next-order':startNextCookOrder();break;
 case'cook-exit':if(window._gsqCookTimer)clearInterval(window._gsqCookTimer);S.cook.active=null;S.cook.step=0;S.cook.modalFlow=false;currentModal=null;save();render();break;
 case'guide-tab':selectGuide(id);if(currentModal==='manager')renderModal();break;
 case'guide-reviewed':markGuide();break;
 case'next':moveStep(S.view+1);break;
 case'back':moveStep(S.view-1);break;
 case'goto':currentModal=null;gotoStep(b.dataset.step);break;
 case'manager':openManager(b.dataset.section||'overview');break;
 case'manager-tab':openManagerTab(id);break;
 case'phone':phonePanel();break;
 case'outgoing':{const c=OUTGOING_CONTACTS.find(x=>x.id===id);if(c)outgoingEvent(c);break}
 case'call-answer':answerCall(Number(b.dataset.index));break;
 case'call-snooze':snoozeCall();break;
 case'call-return':callBack(id);break;
 case'close-modal':closeModal();break;
 case'sound':toggleSound();break;
 case'open-hiring':{currentModal=null;S.view=8;const first=POSITIONS.findIndex(p=>!S.staff[p.id]);S.staffRole=Math.max(0,first);save();render();break}
 case'buy-equipment':buyEquipment(id);break;
 case'renovate':buyRenovation(id);break;
 case'palette-manager':changePalette(id);break;
 case'cancel-order':cancelIngredientOrder();break;
 case'video-note':S.videoNotes=S.videoNotes||[];if(!S.videoNotes.includes(id)){S.videoNotes.push(id);deltaMetrics({language:1,teamwork:1});award(2);toast('Training note saved.','good')}break;
 case'speak':playPhrase(b.dataset.text||'');break;
 case'print':window.print();break;
 case'export':exportReport();break;
 default:break
 }}
function exportReport(){const payload={course:'Golden Service Quest 4.0 · Restaurant Case Academy',economy:{salesRevenue:S.economy?.revenue||0,cogs:S.economy?.cogs||0,payroll:S.economy?.payroll||0,operatingCosts:S.economy?.operatingCosts||0,discounts:S.economy?.discounts||0,netOperatingProfit:S.economy?.netProfit||0,bonusIngredients:S.economy?.ingredients||{},bonusIngredientsUsed:S.economy?.ingredientsUsed||0,unlockedRecipes:S.economy?.unlockedRecipes||[],developmentUpgrades:S.economy?.upgrades||[]},name:S.name,owner:OWNERS.find(x=>x.id===S.owner),concept:CONCEPTS.find(x=>x.id===S.concept),venue:VENUES.find(x=>x.id===S.venue),score:S.score||scoreNow(),xp:S.xp,budget:{start:S.startFunds,total:S.funds,spent:S.spent,left:S.funds-S.spent,loanRepayment:S.funding.loan?27500:0},metrics:S.metrics,badges:S.badges,menu:S.menu.map(id=>({item:MENU.find(x=>x.id===id)?.name,price:S.prices[id]})),suppliers:S.supplier,team:Object.fromEntries(Object.entries(S.staff).map(([k,c])=>[k,{name:c.name,age:c.age,gender:c.gender,monthly:c.monthly,skills:[...c.hard,...c.soft]}])),reservations:S.reservations,orders:S.orders,incidents:S.incidents,challenges:S.challenge.done,reviews:S.reviews,cooking:S.cook.done,studyDesk:S.studyDesk||{},operations:S.operations,errors:S.errors,calls:S.callLog,actions:S.actionNotes};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Golden_Service_Quest_Restaurant_Report.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
document.addEventListener('click',e=>{const target=e.target;if(target instanceof Element&&target.classList.contains('modal-backdrop')){closeModal();return}const b=target instanceof Element?target.closest('[data-action]'):null;if(!b)return;if(b.disabled)return;sound('click');(window.handleAction||handleAction)(b)});
document.addEventListener('change',e=>{if(e.target?.id==='progressImport'){const f=e.target.files?.[0];if(f)importProgressBackup(f);e.target.value=''}});
document.addEventListener('input',e=>{const el=e.target;if(el instanceof HTMLInputElement&&el.dataset.price){setMenuPrice(el.dataset.price,el.value)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target?.id==='playerName'){e.preventDefault();(window.handleAction||handleAction)({dataset:{action:'login'}})}if(e.key==='Escape'&&currentModal){closeModal()}});
window.addEventListener('beforeunload',()=>{save();if(SCORM_API&&SCORM_INITIALIZED){try{SCORM_API.LMSSetValue('cmi.core.exit',SCORM_STATUS==='completed'?'':'suspend');SCORM_API.LMSCommit('');SCORM_API.LMSFinish('')}catch(e){}}});
window.addEventListener('pagehide',()=>{if(SCORM_API&&SCORM_INITIALIZED){try{scormWrite()}catch(e){}}});
document.addEventListener('dragstart',e=>{const seq=e.target.closest('[data-seq-drag]');if(seq&&e.dataTransfer){e.dataTransfer.setData('text/plain','seq:'+seq.dataset.seqDrag);e.dataTransfer.effectAllowed='move';seq.classList.add('dragging');return}const el=e.target.closest('[data-drag-tool]');if(el&&e.dataTransfer){e.dataTransfer.setData('text/plain','tool:'+el.dataset.dragTool);e.dataTransfer.effectAllowed='move'}});
document.addEventListener('dragend',e=>{e.target.closest?.('[data-seq-drag]')?.classList.remove('dragging');document.querySelectorAll('.sequence-drag-card.drag-over').forEach(x=>x.classList.remove('drag-over'))});
document.addEventListener('dragover',e=>{const seq=e.target.closest('[data-seq-drop]');if(seq){e.preventDefault();seq.classList.add('drag-over');return}if(e.target.closest('[data-drop-zone]'))e.preventDefault()});
document.addEventListener('dragleave',e=>{e.target.closest?.('[data-seq-drop]')?.classList.remove('drag-over')});
document.addEventListener('drop',e=>{const seq=e.target.closest('[data-seq-drop]');if(seq){e.preventDefault();const raw=e.dataTransfer?.getData('text/plain')||'';if(raw.startsWith('seq:')){const from=Number(raw.slice(4)),to=Number(seq.dataset.seqDrop),order=(S.cook.seqOrder||[2,0,3,1]).slice(),a=order.indexOf(from);if(a>=0&&to>=0&&to<order.length){order.splice(a,1);order.splice(to,0,from);S.cook.seqOrder=order;save();if(currentModal==='cook')renderModal();else render()}}return}const zone=e.target.closest('[data-drop-zone]');if(!zone)return;e.preventDefault();const raw=e.dataTransfer?.getData('text/plain')||'';if(raw.startsWith('tool:')){const v=Number(raw.slice(5));if(Number.isFinite(v)){S.cook.dropTool=v;save();if(currentModal==='cook')renderModal();else render()}}});
scormInit();restoreState();opsEnsure();if(S.view===17)SCORM_STATUS='completed';if(S.view<18)render();opsStartClock();if(S.cook?.active&&S.cook.modalFlow){currentModal='cook';renderModal()}
