(function(root){
"use strict";
const STAFF=[
 {id:"elena",name:"Elena Novak",role:"Head Chef",initials:"EN"},
 {id:"mila",name:"Mila Petrova",role:"Line Cook",initials:"MP"},
 {id:"daniel",name:"Daniel Reed",role:"Prep Cook",initials:"DR"},
 {id:"theo",name:"Theo Banks",role:"Operations Manager",initials:"TB"}
];
const RECIPES={
 omelet:{id:"omelet",name:"Omelet with cheese",source:"Culinary Recipe Card 3",yield:"10 portions × 8 oz",portion:"6 oz ladle",station:"Hot line",equipment:["Range / pan","6 oz ladle","Spatula","Plate"],ingredients:["Eggs","Cheese","Seasoning","Cooking fat"],steps:[
  {title:"Подготовить ингредиенты",hint:"Проверьте яйца, сыр, чистоту рабочей поверхности и подготовьте порционный инструмент.",action:"Отметить mise en place"},
  {title:"Подготовить сковороду",hint:"Выберите исправную конфорку и равномерно подготовьте сковороду.",action:"Сковорода готова"},
  {title:"Приготовить омлет",hint:"Работайте с яйцом на сковороде, контролируя нагрев и структуру. Не допускайте подгорания.",action:"Омлет приготовлен"},
  {title:"Сформовать и подать",hint:"Сверните омлет, проверьте целостность и перенесите на чистую тарелку.",action:"Передать на контроль"}
 ]},
 pancakes:{id:"pancakes",name:"Pancakes",source:"Culinary Recipe Card 7",yield:"50 portions",portion:"2 oz batter per pancake",station:"Griddle",equipment:["Flat-top griddle","2 oz portion tool","Mixing bowl","Spatula"],ingredients:["Pancake batter","Cooking fat","Service garnish"],steps:[
  {title:"Подготовить рабочее место",hint:"Проверьте состав и консистенцию теста, подготовьте дозатор и чистую лопатку.",action:"Отметить mise en place"},
  {title:"Подготовить тесто",hint:"Тесто по карте рецептуры выдерживается 1 час. Не пропускайте этап отдыха.",action:"Тесто выдержано"},
  {title:"Разогреть поверхность",hint:"Убедитесь, что резервная жарочная поверхность стабильно работает.",action:"Поверхность готова"},
  {title:"Отсадить порции",hint:"Используйте порцию 2 oz на один блин. Сохраняйте одинаковый размер.",action:"Порции отсажены"},
  {title:"Перевернуть по признакам готовности",hint:"Переворачивайте, когда появляются пузырьки, а края начинают схватываться.",action:"Блины перевёрнуты"},
  {title:"Передать на контроль",hint:"Проверьте равномерность цвета, форму и одинаковый размер порций.",action:"Передать на контроль"}
 ]}
};
const initial={
 activeView:"board",selectedTicket:"K-104",incidentResolved:false,incidentChoice:"",
 incident:{id:"inc-04-01",title:"Сбой основной конфорки",description:"Основная конфорка не держит нагрев. До начала приготовления нужно изолировать неисправное оборудование и перевести заказ на резервную станцию.",status:"open",type:"project-authored"},
 tickets:[
 {id:"K-104",order:"ORD-104",table:"Стол 06",guest:"Семья Morgan",received:"18:24",due:"18:36",priority:"high",recipe:"omelet",quantity:2,status:"received",assignee:"",step:0,mise:false,quality:null,history:["18:24 · Заказ получен"],station:"Горячая линия"},
 {id:"K-105",order:"ORD-105",table:"Стол 02",guest:"A. Clarke",received:"18:27",due:"18:42",priority:"normal",recipe:"pancakes",quantity:3,status:"received",assignee:"",step:0,mise:false,quality:null,history:["18:27 · Заказ получен"],station:"Жарочная поверхность"}
 ],
 inventory:{Eggs:18,Cheese:8,Seasoning:12,"Cooking fat":10,"Pancake batter":12,"Service garnish":8},
 events:[],diningIdempotency:{}
};
let state=JSON.parse(JSON.stringify(initial));
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function selected(){return state.tickets.find(t=>t.id===state.selectedTicket)||state.tickets[0]}
function recipe(t){return RECIPES[t.recipe]}
function log(message){state.events.unshift({time:new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}),message});}
function statusLabel(s){return ({received:"Получен",acknowledged:"Принят",assigned:"Назначен",mise_en_place:"Mise en place",in_preparation:"В работе",quality_check:"Контроль качества",at_pass:"На раздаче",collected:"Забран официантом",served:"Выдан"})[s]||s}
function canStart(t){return !!t.assignee&&(t.recipe!=="omelet"||state.incidentResolved)}
function renderBoard(){
 const tickets=state.tickets.map(t=>{const r=recipe(t);return `<button class="ticket-card ${state.selectedTicket===t.id?"selected":""}" data-ticket="${t.id}">
 <div class="ticket-top"><span class="ticket-id">${t.id}</span><span class="priority ${t.priority}">${t.priority==="high"?"СРОЧНО":"ОБЫЧНЫЙ ПРИОРИТЕТ"}</span></div>
 <div class="ticket-dish">${esc(r.name)} <b>× ${t.quantity}</b></div><div class="ticket-guest">${esc(t.guest)} · ${esc(t.table)}</div>
 <div class="ticket-meta"><span>ПОЛУЧЕН ${t.received}</span><span>ДО ${t.due}</span></div>
 <div class="ticket-bottom"><span class="status-pill ${t.status}">${statusLabel(t.status)}</span><span>${t.assignee?STAFF.find(p=>p.id===t.assignee).name:"Не назначен"}</span></div>
 <div class="ticket-progress"><i style="width:${t.quality==="pass"?100:Math.round(t.step/r.steps.length*100)}%"></i></div></button>`}).join("");
 $("#mainPanel").innerHTML=`<div class="panel-heading"><div><span class="eyebrow">LIVE ORDER BOARD</span><h2>Очередь кухни</h2><p>Нажмите на тикет, чтобы открыть рабочую карту заказа.</p></div><span class="live-tag"><i></i> LIVE</span></div><div class="ticket-board">${tickets}</div><div class="board-note"><b>Порядок работы:</b> принять → назначить → mise en place → приготовление → контроль качества → раздача.</div>`;
 $("#mainPanel").querySelectorAll("[data-ticket]").forEach(b=>b.addEventListener("click",()=>{state.selectedTicket=b.dataset.ticket;render()}));
}
function renderDetail(){
 const t=selected(),r=recipe(t),person=STAFF.find(p=>p.id===t.assignee);
 const progress=Math.min(100,Math.round(t.step/r.steps.length*100));
 const steps=r.steps.map((s,i)=>`<div class="process-step ${i<t.step?"complete":i===t.step?"current":""}"><span class="step-index">${i<t.step?"✓":String(i+1).padStart(2,"0")}</span><div><b>${esc(s.title)}</b><small>${esc(s.hint)}</small></div>${i<t.step?'<span class="step-done">ГОТОВО</span>':i===t.step?'<span class="step-current">ТЕКУЩИЙ ЭТАП</span>':""}</div>`).join("");
 let action="";
 if(t.status==="served") action=t.feedback?'<div class="success-box">Заказ выдан. Отзыв гостя записан: '+esc(t.feedback)+'.</div>':'<div class="success-box">Заказ выдан гостю. Зафиксируйте обратную связь.</div><div class="quality-actions"><button class="btn primary" data-feedback="positive">Доволен</button><button class="btn" data-feedback="neutral">Нейтрально</button><button class="btn danger" data-feedback="complaint">Жалоба</button></div>';
 else if(t.status==="collected") action='<div class="success-box">Официант забрал блюдо с раздачи.</div><button class="btn primary full" id="markServed">Подтвердить подачу гостю →</button>';
 else if(t.status==="at_pass") action='<div class="success-box">Блюдо принято на раздаче. Ожидается официант.</div><button class="btn primary full" id="collectByWaiter">Официант забрал заказ →</button>';
 else if(t.quality==="pass") action='<div class="success-box">Контроль качества пройден. Заказ готов к передаче на раздачу.</div><button class="btn primary full" id="toPass">Передать на раздачу →</button>'; else if(t.status==="quality_check") action=`<div class="quality-box"><b>Контроль качества</b><p>Сверьте блюдо с рецептурой, размер порции, внешний вид и выполнение модификаторов.</p><div class="quality-actions"><button class="btn primary" id="qcPass">✓ Соответствует</button><button class="btn danger" id="qcFail">↻ Нужна переделка</button></div></div>`;
 else if(t.step<r.steps.length) action=`<button class="btn primary full" id="nextStep" ${!canStart(t)?"disabled":""}>${esc(r.steps[t.step].action)} →</button>${!t.assignee?'<small class="blocked-note">Сначала назначьте ответственного.</small>':t.recipe==="omelet"&&!state.incidentResolved?'<small class="blocked-note">Сначала устраните инцидент с оборудованием.</small>':""}`;
 else action="";
 if(t.recipe==="pancakes"&&t.step===3&&t.status!=="quality_check"){
  const poured=t.pouredPortions||0, target=t.quantity;
  action=`<div class="quality-box"><b>Порционирование теста</b><p>Карта рецептуры: <strong>2 oz на один блин</strong>. Заказ: ${target} порции. Отмеряйте порции одинаковым инструментом.</p><div class="portion-counter"><button class="btn" id="portionMinus" ${poured===0?"disabled":""}>−</button><strong>${poured} / ${target}</strong><button class="btn" id="portionPlus" ${poured>=target?"disabled":""}>+ 2 oz</button></div><small class="muted-note">Отмерено: ${poured*2} oz из ${target*2} oz теста. Количество рассчитано для текущего тикета.</small><button class="btn primary full" id="confirmPortions" ${poured!==target?"disabled":""}>Подтвердить порционирование →</button></div>`;
 }else if(t.recipe==="pancakes"&&t.step===4&&t.status!=="quality_check"){
  const cues=t.flipCues||{bubbles:false,edges:false};
  action=`<div class="quality-box"><b>Контроль момента переворота</b><p>Не переворачивайте блин только по таймеру. Проверьте оба визуальных признака, указанных в карте рецептуры.</p><label class="cue-check"><input type="checkbox" id="cueBubbles" ${cues.bubbles?"checked":""}> На поверхности появились пузырьки</label><label class="cue-check"><input type="checkbox" id="cueEdges" ${cues.edges?"checked":""}> Края начинают схватываться</label><button class="btn primary full" id="confirmFlip" ${!cues.bubbles||!cues.edges?"disabled":""}>Подтвердить переворот →</button></div>`;
 }
 $("#detailPanel").innerHTML=`<div class="detail-head"><div><span class="eyebrow">TICKET DETAIL · ${t.id}</span><h2>${esc(r.name)}</h2><p>${esc(t.order)} · ${esc(t.table)} · ${esc(t.guest)}</p></div><span class="status-pill ${t.status}">${statusLabel(t.status)}</span></div>
 <div class="recipe-source"><span>РЕЦЕПТУРА</span><b>${r.source}</b><small>${r.yield} · ${r.portion}</small></div>
 <div class="assignment-block"><label for="assigneeSelect">ОТВЕТСТВЕННЫЙ СОТРУДНИК</label><div class="assignment-row"><select id="assigneeSelect"><option value="">Назначить сотрудника…</option>${STAFF.map(p=>`<option value="${p.id}" ${p.id===t.assignee?"selected":""}>${p.name} · ${p.role}</option>`).join("")}</select><span class="avatar-small">${person?person.initials:"—"}</span></div>${person?'<small class="assigned-ok">Ответственный назначен. Изменение записано в смену.</small>':""}</div>
 <div class="detail-section"><div class="section-title"><b>Ингредиенты и mise en place</b><span>${t.mise?"ПОДГОТОВЛЕНО":"ПРОВЕРКА ЗАПАСОВ"}</span></div><div class="ingredient-list">${r.ingredients.map(name=>`<div><span>${esc(name)}</span><b>${state.inventory[name]??"—"} ед.</b></div>`).join("")}</div><small class="muted-note">Количество в остатках — демонстрационные условные единицы. Списание выполняется один раз при подтверждении подготовки.</small></div>
 <div class="detail-section"><div class="section-title"><b>Технологический процесс</b><span>${progress}%</span></div><div class="detail-progress"><i style="width:${progress}%"></i></div><div class="process-list">${steps}</div></div>
 <div class="detail-section equipment-section"><div class="section-title"><b>Оборудование станции</b><span>${r.station.toUpperCase()}</span></div><div class="equipment-tags">${r.equipment.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>
 <div class="action-area">${action}</div>
 <div class="ticket-history"><b>ИСТОРИЯ ТИКЕТА</b>${t.history.slice().reverse().map(x=>`<div>• ${esc(x)}</div>`).join("")}</div>`;
 $("#assigneeSelect").addEventListener("change",e=>{t.assignee=e.target.value;t.status=t.assignee?"assigned":"received";t.history.push(new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})+" · "+(t.assignee?"Назначен "+STAFF.find(p=>p.id===t.assignee).name:"Назначение снято"));log("Распределение: "+t.id+" → "+(t.assignee?STAFF.find(p=>p.id===t.assignee).name:"не назначен"));render()});
 const portionPlus=$("#portionPlus");if(portionPlus)portionPlus.addEventListener("click",()=>{t.pouredPortions=Math.min(t.quantity,(t.pouredPortions||0)+1);render()});
 const portionMinus=$("#portionMinus");if(portionMinus)portionMinus.addEventListener("click",()=>{t.pouredPortions=Math.max(0,(t.pouredPortions||0)-1);render()});
 const confirmPortions=$("#confirmPortions");if(confirmPortions)confirmPortions.addEventListener("click",()=>{if((t.pouredPortions||0)!==t.quantity)return;t.history.push("Порционирование подтверждено: "+t.quantity+" × 2 oz");log(t.id+": порционировано "+t.quantity+" блина по 2 oz");advance(t)});
 const cueBubbles=$("#cueBubbles");if(cueBubbles)cueBubbles.addEventListener("change",()=>{t.flipCues=t.flipCues||{bubbles:false,edges:false};t.flipCues.bubbles=cueBubbles.checked;render()});
 const cueEdges=$("#cueEdges");if(cueEdges)cueEdges.addEventListener("change",()=>{t.flipCues=t.flipCues||{bubbles:false,edges:false};t.flipCues.edges=cueEdges.checked;render()});
 const confirmFlip=$("#confirmFlip");if(confirmFlip)confirmFlip.addEventListener("click",()=>{if(!t.flipCues?.bubbles||!t.flipCues?.edges)return;t.history.push("Переворот выполнен по двум визуальным признакам готовности");log(t.id+": переворот разрешён — пузырьки и схватившиеся края подтверждены");advance(t)});
 const next=$("#nextStep");if(next)next.addEventListener("click",()=>advance(t));
 const qc=$("#qcPass");if(qc)qc.addEventListener("click",()=>{t.quality="pass";t.status="quality_check";t.history.push("Контроль качества пройден");log(t.id+": контроль качества пройден");render()});
 const fail=$("#qcFail");if(fail)fail.addEventListener("click",()=>{t.quality="fail";t.step=Math.max(0,t.step-1);t.status="in_preparation";t.history.push("Контроль не пройден · требуется переделка");log(t.id+": контроль не пройден, назначена переделка");render()});
 const pass=$("#toPass");if(pass)pass.addEventListener("click",()=>{t.status="at_pass";t.history.push("На раздаче · ожидает официанта");log(t.id+": блюдо передано на раздачу");render()});
 const collect=$("#collectByWaiter");if(collect)collect.addEventListener("click",()=>{t.status="collected";t.history.push("Официант забрал блюдо с раздачи");log(t.id+": официант подтвердил получение");render()});
 const served=$("#markServed");if(served)served.addEventListener("click",()=>{t.status="served";t.history.push("Подача гостю подтверждена");log(t.id+": заказ подан гостю");render()});
 $("#detailPanel").querySelectorAll("[data-feedback]").forEach(b=>b.addEventListener("click",()=>{t.feedback=b.dataset.feedback;t.history.push("Обратная связь гостя: "+t.feedback);log(t.id+": обратная связь гостя записана ("+t.feedback+")");render()}));
}
function advance(t){
 if(!canStart(t))return;
 const r=recipe(t),step=r.steps[t.step];
 if(t.step===0&&!t.mise){for(const item of r.ingredients){if((state.inventory[item]??0)<t.quantity){alert("Недостаточно ингредиента: "+item);return}}r.ingredients.forEach(item=>{state.inventory[item]-=t.quantity});t.mise=true;t.status="mise_en_place";log(t.id+": ингредиенты зарезервированы и подготовка подтверждена")}
 t.step++;
 if(t.step>=r.steps.length){t.status="quality_check";t.history.push("Приготовление завершено · ожидает контроль качества")}else{t.status="in_preparation";t.history.push(new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})+" · "+step.title+" — выполнено")}
 render();
}
function renderStations(){
 $("#mainPanel").innerHTML=`<div class="panel-heading"><div><span class="eyebrow">STATION & PEOPLE CONTROL</span><h2>Станции и распределение</h2><p>Активные рабочие зоны этого кейса. Доступны только станции, задействованные в текущих заказах.</p></div></div><div class="station-grid"><article class="station-card"><span class="station-number">01</span><h3>Горячая линия</h3><p>Омлеты · сковороды · плита</p><div class="station-state ${state.incidentResolved?"ready":"warning"}">${state.incidentResolved?"РЕЗЕРВНАЯ КОНФОРКА АКТИВНА":"ОСНОВНАЯ КОНФОРКА НЕИСПРАВНА"}</div><small>Заказ K-104 · ${state.tickets[0].assignee?STAFF.find(p=>p.id===state.tickets[0].assignee).name:"Ожидает назначения"}</small></article><article class="station-card"><span class="station-number">02</span><h3>Жарочная поверхность</h3><p>Блины · дозирование · переворот</p><div class="station-state ready">ГОТОВА К РАБОТЕ</div><small>Заказ K-105 · ${state.tickets[1].assignee?STAFF.find(p=>p.id===state.tickets[1].assignee).name:"Ожидает назначения"}</small></article></div><div class="team-roster"><div class="section-title"><b>Команда смены</b><span>РОЛИ И ОТВЕТСТВЕННОСТЬ</span></div>${STAFF.map(p=>`<div class="team-row"><span class="avatar-small">${p.initials}</span><span><b>${p.name}</b><small>${p.role}</small></span><span class="team-assignment">${state.tickets.some(t=>t.assignee===p.id)?"Назначен на заказ":"Свободен"}</span></div>`).join("")}</div>`;
 $("#detailPanel").innerHTML='<div class="detail-head"><div><span class="eyebrow">SHIFT BRIEFING</span><h2>Распределение работы</h2><p>Назначайте исполнителей в карточках заказов. Ответственность закрепляется за тикетом.</p></div></div><div class="briefing-card"><b>Перед началом сервиса</b><ul><li>Проверить оборудование и резервные рабочие места.</li><li>Распределить тикеты по компетенциям.</li><li>Подтвердить наличие ингредиентов.</li><li>Не передавать блюдо без контроля качества.</li></ul></div><button class="btn primary full" id="backBoard">Вернуться к доске заказов</button>';
 $("#backBoard").addEventListener("click",()=>{state.activeView="board";render()});
}
function renderIncident(){
 const i=state.incident;
 $("#mainPanel").innerHTML=`<div class="panel-heading"><div><span class="eyebrow">INCIDENT MANAGEMENT</span><h2>Журнал инцидентов</h2><p>Инциденты влияют на доступность станций, сроки и последовательность действий.</p></div></div><article class="incident-log-card"><div class="incident-log-top"><span class="incident-label">PROJECT-AUTHORED SCENARIO</span><span class="status-pill ${state.incidentResolved?"served":"received"}">${state.incidentResolved?"УСТРАНЁН":"ОТКРЫТ"}</span></div><h3>${esc(i.title)}</h3><p>${esc(i.description)}</p><div class="incident-facts"><span>КОД: ${i.id}</span><span>ЗОНА: HOT LINE</span><span>ТИП: EQUIPMENT FAILURE</span></div>${state.incidentResolved?'<div class="success-box">Неисправная конфорка выведена из эксплуатации. Резервная станция проверена и принята в работу.</div>':'<div class="resolution-choice"><b>Выберите корректный порядок действий</b><label><input type="radio" name="incidentChoice" value="isolate"> Изолировать неисправную конфорку, сообщить менеджеру, проверить резервную станцию и перенести работу.</label><label><input type="radio" name="incidentChoice" value="continue"> Продолжить работу на неисправной конфорке, контролируя нагрев вручную.</label><label><input type="radio" name="incidentChoice" value="ignore"> Не сообщать команде, чтобы не задерживать сервис.</label><button class="btn primary" id="submitIncident">Подтвердить решение</button><p class="feedback" id="incidentFeedback"></p></div>'}</article>`;
 $("#detailPanel").innerHTML='<div class="detail-head"><div><span class="eyebrow">OPERATIONAL CONTROL</span><h2>Правило эскалации</h2><p>Сценарий создан для тренировки управленческого решения; это не цитата из учебника.</p></div></div><div class="briefing-card"><b>Что фиксируем</b><ul><li>Опасность и затронутое оборудование.</li><li>Решение о выводе из эксплуатации.</li><li>Ответственного и альтернативную станцию.</li><li>Влияние на очередь и сроки заказов.</li></ul></div>';
 const submit=$("#submitIncident");if(submit)submit.addEventListener("click",()=>{const v=document.querySelector('input[name="incidentChoice"]:checked')?.value;const fb=$("#incidentFeedback");if(v!=="isolate"){fb.textContent="Решение небезопасно. Остановите использование неисправного оборудования, сообщите ответственному и проверьте альтернативу.";fb.className="feedback bad";return}state.incidentResolved=true;state.incidentChoice=v;state.incident.status="resolved";state.tickets[0].history.push("18:31 · Работа перенесена на резервную конфорку");log("Инцидент "+state.incident.id+" устранён: неисправное оборудование изолировано, резервная конфорка проверена.");render()});
}
function render(){
 $("#activeOrders").textContent=String(state.tickets.filter(t=>t.status!=="served").length).padStart(2,"0");
 $("#incidentBanner").classList.toggle("resolved",state.incidentResolved);
 $("#incidentTitle").textContent=state.incidentResolved?"Конфорка изолирована · резервная станция готова":state.incident.title;
 $("#incidentText").textContent=state.incidentResolved?"Работа перенесена на проверенную резервную конфорку. Инцидент зарегистрирован в журнале.":state.incident.description;
 $("#resolveIncident").textContent=state.incidentResolved?"Инцидент устранён":"Разобраться с инцидентом";
 $("#resolveIncident").disabled=state.incidentResolved;
 document.querySelectorAll(".view-tab").forEach(b=>b.classList.toggle("active",b.dataset.view===state.activeView));
 if(state.activeView==="board"){renderBoard();renderDetail()}else if(state.activeView==="stations")renderStations();else if(state.activeView==="dining"&&root.GSQDiningRoomV2)root.GSQDiningRoomV2.render();else renderIncident();
}
document.querySelectorAll(".view-tab").forEach(b=>b.addEventListener("click",()=>{state.activeView=b.dataset.view;render()}));
$("#resolveIncident").addEventListener("click",()=>{state.activeView="incident";render()});
$("#alertsButton").addEventListener("click",()=>{state.activeView="incident";render()});
function clock(){const d=new Date();$("#systemClock").textContent=d.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})}
clock();setInterval(clock,30000);render();
function createDiningTicket(input){
 if(input.idempotencyKey&&state.diningIdempotency[input.idempotencyKey])return {ok:true,duplicate:true,ticketId:state.diningIdempotency[input.idempotencyKey].ticketId,orderId:state.diningIdempotency[input.idempotencyKey].orderId};
 const recipeKey=input.recipe;
 if(!RECIPES[recipeKey])return {ok:false,error:"Неизвестная позиция меню."};
 const quantity=Number(input.quantity);
 if(!Number.isInteger(quantity)||quantity<1||quantity>12)return {ok:false,error:"Количество должно быть от 1 до 12."};
 const sequence=state.tickets.reduce((max,t)=>Math.max(max,Number((t.id.match(/(\\d+)$/)||[])[1]||0)),100)+1;
 const id="K-"+String(sequence).padStart(3,"0");
 const orderId="ORD-"+String(sequence).padStart(3,"0");
 const time=new Date().toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});
 const ticket={id,order:orderId,table:String(input.table||"Стол 01"),guest:String(input.guest||"Гость"),received:time,due:input.due||"18:55",priority:input.priority==="high"?"high":"normal",recipe:recipeKey,quantity,status:"received",assignee:"",step:0,mise:false,quality:null,history:[time+" · Заказ создан официантом из зала",time+" · Передан на кухню"],station:RECIPES[recipeKey].station,feedback:null,source:"dining-room",guestNote:String(input.note||"")};
 state.tickets.push(ticket);state.selectedTicket=id;state.activeView="board";
 if(input.idempotencyKey)state.diningIdempotency[input.idempotencyKey]={ticketId:id,orderId:orderId};
 log("Зал → кухня: "+orderId+" / "+id+" · "+ticket.table+" · "+RECIPES[recipeKey].name+" × "+quantity);
 render();
 return {ok:true,ticketId:id,orderId};
}
const api={getState:()=>JSON.parse(JSON.stringify(state)),recipes:RECIPES,staff:STAFF,createDiningTicket:createDiningTicket,openDining:()=>{state.activeView="dining";render()},refresh:render};
root.GSQKitchenSimV2=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);