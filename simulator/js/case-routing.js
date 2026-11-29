/* Golden Service Quest · case-first route controller
   Reuses the existing task screens, but gives each case its own ordered route. */
(function () {
  "use strict";

  var app = document.getElementById("app");
  var overlays = document.getElementById("overlays");
  var previousRender = window.render;
  var previousHandle = window.handleAction;
  var previousRenderModal = window.renderModal;
  var previousCanAdvance = window.canAdvance;

  var CASE_INFO = {
    1: { title: "Building the Restaurant", subtitle: "Five friends. One idea. A restaurant of their own.", image: "assets/images/asset-10.jpg", story: "Mara, Luca, Elena, Theo and Sara have pooled their experience and opening capital. Before a guest can arrive, they must decide what the restaurant is, how the space works and who will bring the idea to life.", activities: ["Concept cards", "Floor-plan drag & drop", "Menu and budget", "Candidate hiring"], tasks: [
      { view: 2, label: "Choose the restaurant concept", short: "Concept" },
      { view: 3, label: "Select the venue", short: "Venue" },
      { view: 4, label: "Design and place the restaurant zones", short: "Floor plan" },
      { view: 5, label: "Approve the opening budget", short: "Budget" },
      { view: 6, label: "Build the opening menu", short: "Menu" },
      { view: 7, label: "Place the ingredient order", short: "Suppliers" },
      { view: 8, label: "Recruit the restaurant team", short: "Team" }
    ] },
    2: { title: "The Supply Chain", subtitle: "A delivery is not accepted until it is checked.", image: "assets/images/asset-42.jpg", story: "Luca checks the opening delivery against the order. Compare the goods, inspect their condition, record discrepancies and store accepted products safely.", activities: ["Supplier comparison", "Delivery inspection", "Storage zoning", "Replacement order"], tasks: [
      { workspace: "receiving", label: "Inspect, accept and store the delivery", short: "Receiving" }
    ] },
    3: { title: "Orders & Guest Relations", subtitle: "Welcome guests and build the first table orders.", image: "assets/images/asset-58.jpg", story: "Mara and the front-of-house team handle live bookings, guest needs and table orders. Seat each party thoughtfully and send requests to the right service stations.", activities: ["Live guest calls", "Table & server assignment", "Order routing", "Dietary handoff"], tasks: [
      { view: 9, label: "Manage reservations and seating", short: "Bookings" },
      { view: 10, label: "Take and route table orders", short: "Orders" }
    ] },
    4: { title: "The Kitchen Under Pressure", subtitle: "The ticket rail is full. The team must stay precise.", image: "assets/images/asset-35.jpg", story: "Elena and the kitchen team receive live tickets. Assign every dish to a responsible cook, sequence preparation, meet pickup times and save successful recipes.", activities: ["Kitchen tickets", "Team responsibility", "Timed recipe simulator", "Recipe book"], tasks: [
      { view: 11, label: "Prepare and coordinate kitchen tickets", short: "Kitchen" },
      { view: 15, label: "Complete a recipe challenge", short: "Recipe Lab" }
    ] },
    5: { title: "Emergency Situations", subtitle: "Protect guests, the team and the restaurant.", image: "assets/images/asset-38.jpg", story: "Sara leads a safety response. Identify hazards, control immediate risks and record incidents so the team can prevent a repeat.", activities: ["Hazard decisions", "Emergency response", "Corrective action", "Incident report"], tasks: [
      { view: 12, label: "Complete the safety and incident response", short: "Safety" }
    ] },
    6: { title: "Catering & Delivery", subtitle: "Plan an event and deliver a complete guest experience.", image: "assets/images/asset-11.jpg", story: "Theo combines event operations and delivery logistics. Interpret the client brief, plan the menu and team, and prepare for transport, timing and dietary requirements.", activities: ["Event brief", "Portion & margin planner", "Staffing & logistics", "Catering order"], tasks: [
      { view: 13, label: "Complete the event planning challenge", short: "Event brief" },
      { view: 15, label: "Accept and prepare a catering order", short: "Catering" }
    ] },
    7: { title: "The Restaurant Critic", subtitle: "Bring the whole restaurant together for one final service.", image: "assets/images/asset-67.jpg", story: "Mara brings the five friends together for a final service. Demonstrate the restaurant’s identity, coordinate the stations and recover from an unexpected guest request.", activities: ["Integrated service", "Cross-case consequences", "Critic scenarios", "Final report"], tasks: [
      { view: 20, label: "Complete the final critic mission", short: "Final service" }
    ] }
  };

  var FLOOR_SLOTS = [
    { id: "rear", name: "REAR · PRODUCTION", description: "Near deliveries and the service pass", zone: "kitchen", icon: "♨" },
    { id: "service", name: "SERVICE EDGE · DRINKS", description: "Close to the dining area, with a clear work line", zone: "bar", icon: "◈" },
    { id: "guest", name: "GUEST CORE · SEATING", description: "Comfortable, accessible space for guests", zone: "lounge", icon: "⌂" },
    { id: "front", name: "FRONT · COFFEE & TAKEAWAY", description: "Easy to find from the entrance", zone: "coffee", icon: "☕" }
  ];

  function ensureRouteState() {
    S.academy = S.academy || {};
    S.academy.caseRouteVersion = Number(S.academy.caseRouteVersion) || 0;
    S.academy.caseRouteIndex = S.academy.caseRouteIndex || {};
    S.academy.caseRouteComplete = S.academy.caseRouteComplete || {};
    S.academy.caseTaskDone = S.academy.caseTaskDone || {};
    S.academy.caseRouteStarted = S.academy.caseRouteStarted || {};
    S.design = S.design || {};
    S.design.layout = S.design.layout || {};
    S.design.zones = S.design.zones || {};
    FLOOR_SLOTS.forEach(function (slot) { if (!(slot.zone in S.design.zones)) S.design.zones[slot.zone] = false; });
  }

  function currentCase() { return Number(S.academy && S.academy.activeCase) || 0; }
  function applyCaseBackdrop() {
    var info = CASE_INFO[currentCase()];
    var backdrop = document.querySelector(".app-shell") || app;
    if (info && S.view !== 18 && S.view !== 24) backdrop.style.setProperty("--run-bg", "url('" + info.image + "')");
    else backdrop.style.removeProperty("--run-bg");
  }
  function routeFor(id) { return CASE_INFO[id] && CASE_INFO[id].tasks || []; }
  function floorPlanCount() {
    var values = Object.values(S.design.layout || {});
    return new Set(values.filter(function (x) { return FLOOR_SLOTS.some(function (z) { return z.zone === x; }); })).size;
  }
  function floorPlanComplete() { return floorPlanCount() === FLOOR_SLOTS.length; }
  function floorPlanAccuracy() {
    return FLOOR_SLOTS.filter(function (slot) { return S.design.layout && S.design.layout[slot.id] === slot.zone; }).length;
  }
  window.gsqFloorPlanComplete = floorPlanComplete;

  function taskComplete(id, task) {
    if (!task) return false;
    if (task.workspace === "receiving") return !!(S.supplier && S.supplier.placed && S.operations && S.operations.received && S.operations.received.status === "stored");
    if (id === 6 && task.view === 15) return (S.orders || []).some(function (order) { return !!order.catering; });
    if (id === 7 && task.view === 20) return !!(S.academy && S.academy.criticComplete);
    if (id === 1 && task.view === 4) return !!(S.design.style && S.design.furniture && floorPlanComplete());
    return typeof previousCanAdvance === "function" ? previousCanAdvance(task.view) : true;
  }

  function caseChecksReady(id) {
    if (id === 1) {
      var staff = S.staff || {};
      var menu = Array.isArray(S.menu) ? S.menu : [];
      return !!(S.owner && S.name && S.concept && S.venue && S.design.style && S.design.furniture && floorPlanComplete() && S.budgetApproved && menu.length >= 8 && S.supplier.placed && Object.keys(staff).length >= POSITIONS.length);
    }
    if (id === 2) return !!(S.supplier.placed && S.operations && S.operations.received && S.operations.received.status === "stored");
    if (id === 3) return (S.reservations || []).some(function (r) { return r.status === "assigned" || r.status === "seated"; }) && (S.orders || []).length > 0;
    if (id === 4) return (S.orders || []).some(function (x) { return ["ready", "served", "feedback", "closed"].includes(x.status); }) && (S.cook && S.cook.done || []).length > 0;
    if (id === 5) return Object.keys(S.incidents || {}).length >= 2 || (S.operations && S.operations.incidentLog || []).length >= 2;
    if (id === 6) return (S.challenge && S.challenge.done || []).length > 0 && (S.orders || []).some(function (x) { return !!x.catering; });
    if (id === 7) return !!(S.academy && S.academy.criticComplete);
    return false;
  }

  function routeIsComplete(id) {
    return !!(S.academy.caseRouteComplete && S.academy.caseRouteComplete[id]) && caseChecksReady(id);
  }
  function firstUnfinishedIndex(id) {
    var tasks = routeFor(id);
    for (var i = 0; i < tasks.length; i++) if (!taskComplete(id, tasks[i])) return i;
    return tasks.length ? tasks.length - 1 : 0;
  }
  function moveToRouteIndex(id, index) {
    var tasks = routeFor(id), task = tasks[index];
    if (!task) { toast("This case has no available task.", "error"); return; }
    ensureRouteState();
    S.academy.activeCase = id;
    S.academy.caseRouteStarted[id] = true;
    S.academy.caseRouteIndex[id] = index;
    if (currentModal) { currentModal = null; overlays.innerHTML = ""; }
    if (task.workspace === "receiving") {
      S.view = 19;
      save();
      if (typeof opsOpenWorkspace === "function") opsOpenWorkspace("receiving");
      return;
    }
    S.view = task.view;
    save();
    window.render();
    window.scrollTo(0, 0);
  }
  function enterLanguageLab(id) {
    S.academy.activeCase = id;
    if (Number(S.academy.languageCaseId) !== id) {
      S.academy.languageCaseId = id;
      S.academy.languageStep = 0;
      S.academy.languageScore = 0;
      S.academy.languageFeedback = "";
    }
    S.view = 21;
    save();
    window.render();
    window.scrollTo(0, 0);
  }
  function beginCase(id) {
    ensureRouteState();
    id = Number(id) || currentCase();
    if (!CASE_INFO[id]) return;
    if (id > 1 && !(S.academy.caseDone || []).includes(id - 1)) { toast("Complete the previous case before starting this one.", "error"); return; }
    S.academy.activeCase = id;
    if (!(S.academy.languagePassed && S.academy.languagePassed[id])) {
      enterLanguageLab(id);
      return;
    }
    var index = firstUnfinishedIndex(id);
    if (routeFor(id).every(function (task) { return taskComplete(id, task); })) {
      S.academy.caseRouteComplete[id] = true;
      S.view = 22;
      save();
      window.render();
      return;
    }
    moveToRouteIndex(id, index);
  }
  function recordTask(id, index) {
    var list = S.academy.caseTaskDone[id] = S.academy.caseTaskDone[id] || [];
    var key = String(index);
    if (!list.includes(key)) { list.push(key); award(5); }
  }
  function nextTask() {
    var id = currentCase(), tasks = routeFor(id), index = Number(S.academy.caseRouteIndex[id]);
    if (!Number.isInteger(index) || !tasks[index]) { index = firstUnfinishedIndex(id); }
    var task = tasks[index];
    if (!taskComplete(id, task)) { toast(task && task.requirement || requirementFor(task) || "Complete the current case task before continuing.", "error"); return; }
    recordTask(id, index);
    if (index < tasks.length - 1) { moveToRouteIndex(id, index + 1); return; }
    if (!caseChecksReady(id)) { toast("Complete the remaining objectives in this case before opening its report.", "error"); return; }
    S.academy.caseRouteComplete[id] = true;
    S.view = 22;
    if (currentModal) { currentModal = null; overlays.innerHTML = ""; }
    save();
    window.render();
    window.scrollTo(0, 0);
  }
  function previousTask() {
    var id = currentCase(), tasks = routeFor(id), index = Number(S.academy.caseRouteIndex[id]);
    if (!Number.isInteger(index) || !tasks[index]) index = firstUnfinishedIndex(id);
    if (index <= 0) { S.view = 19; if (currentModal) { currentModal = null; overlays.innerHTML = ""; } save(); window.render(); return; }
    moveToRouteIndex(id, index - 1);
  }
  function requirementFor(task) {
    if (!task) return "Complete the current case task before continuing.";
    if (task.workspace === "receiving") return "Inspect all delivery items and confirm storage.";
    if (task.view === 4) return "Place all four required restaurant zones on the floor plan.";
    if (task.view === 15 && currentCase() === 6) return "Accept one catering order from the Catering section.";
    return advanceRequirement(task.view) || "Complete the task shown on this screen.";
  }
  function renderLanding(id) {
    ensureRouteState();
    var info = CASE_INFO[id], lang = !!(S.academy.languagePassed && S.academy.languagePassed[id]);
    var tasks = routeFor(id), index = firstUnfinishedIndex(id), complete = routeIsComplete(id);
    var list = tasks.map(function (task, i) {
      var done = taskComplete(id, task), active = lang && !complete && i === index;
      return '<li class="case-route-item ' + (done ? "done" : active ? "active" : "locked") + '"><span>' + (done ? "✓" : String(i + 1).padStart(2, "0")) + '</span><div><b>' + esc(task.label) + '</b><small>' + (done ? "Completed" : active ? "Next task" : "Complete the previous task first") + '</small></div></li>';
    }).join("");
    var progress = tasks.length ? Math.round(tasks.filter(function (task) { return taskComplete(id, task); }).length / tasks.length * 100) : 0;
    var mainAction = !lang
      ? '<button class="btn primary case-route-start" data-action="gsq-case-begin">Start with the Language Lab →</button>'
      : complete
        ? '<button class="btn primary case-route-start" data-action="case-review" data-id="' + id + '">Open case report →</button>'
        : '<button class="btn primary case-route-start" data-action="gsq-case-begin">Continue Case ' + String(id).padStart(2, "0") + ' →</button>';
    app.innerHTML = '<header class="academy-topbar"><button class="academy-brand" data-action="academy-hub"><span class="brand-mark">✦</span><span>GOLDEN SERVICE QUEST<small>CASE-BASED PROFESSIONAL ENGLISH</small></span></button><div class="academy-topstats"><span>PLAYER <b>' + esc(S.name || "Guest") + '</b></span><span>CASE <b>' + String(id).padStart(2, "0") + ' / 07</b></span><span>CASH <b>' + money((Number(S.funds) || 0) - (Number(S.spent) || 0)) + '</b></span><button class="btn ghost small" data-action="academy-hub">All cases</button></div></header><main class="case-route-landing"><button class="back-link" data-action="academy-hub">← CASE ACADEMY</button><section class="case-route-hero"><div><span class="eyebrow">CASE ' + String(id).padStart(2, "0") + ' · ORDERED MISSION</span><img class="case-route-photo" src="' + esc(info.image) + '" alt="' + esc(info.title + ' restaurant scene') + '" loading="lazy"><h1>' + esc(info.title) + '</h1><h2>' + esc(info.subtitle) + '</h2><p>' + esc(info.story) + '</p><div class="case-route-activities">' + info.activities.map(function (item) { return '<span class="tag">' + esc(item) + '</span>'; }).join("") + '</div><div class="case-route-progress"><span>' + (lang ? (complete ? "CASE TASKS COMPLETE" : "LANGUAGE LAB COMPLETE · RESTAURANT MISSION NEXT") : "FIRST · PROFESSIONAL ENGLISH LANGUAGE LAB") + '</span><b>' + progress + '%</b></div><div class="progress-mini"><span style="width:' + progress + '%"></span></div>' + mainAction + '</div><aside class="case-route-order"><span class="eyebrow">THIS CASE HAS ONE ROUTE</span><ol>' + list + '</ol></aside></section><div class="case-route-note">Each case starts in its Language Lab. Practical screens belong only to the case that introduces them; your saved restaurant and budget continue across cases.</div><div class="case-route-actions"><button class="btn ghost" data-action="academy-hub">Back to all cases</button>' + (lang ? '<button class="btn ghost" data-action="case-launch" data-target="language" data-case="' + id + '">Review Language Lab</button>' : '') + '</div></main>';
  }
  function renderRouteHeader() {
    var id = currentCase(), tasks = routeFor(id), index = Number(S.academy.caseRouteIndex[id]), task = tasks[index];
    if (!task || task.workspace) return;
    var stage = app.querySelector("#stage");
    if (!stage && id === 7 && Number(S.view) === 20) {
      var critic = app.querySelector(".critic-page,.critic-work,.critic-result");
      if (critic && !critic.querySelector(".case-route-progress-strip")) {
        var criticSteps = tasks.map(function (item, i) { return '<span class="case-route-step ' + (i < index ? "done" : i === index ? "active" : "locked") + '"><b>' + String(i + 1).padStart(2, "0") + '</b>' + esc(item.short) + '</span>'; }).join("");
        critic.insertAdjacentHTML("afterbegin", '<div class="case-route-progress-strip"><div><b>CASE 07 · ' + esc(CASE_INFO[7].title) + '</b><span>' + esc(task.label) + '</span></div><div class="case-route-steps">' + criticSteps + '</div></div>');
      }
      return;
    }
    if (!stage) return;
    var head = stage.querySelector(".stage-head");
    if (!head || stage.querySelector(".case-route-progress-strip")) return;
    var eyebrow = head.querySelector(".eyebrow");
    if (eyebrow) eyebrow.textContent = "CASE " + String(id).padStart(2, "0") + " · TASK " + String(index + 1).padStart(2, "0") + " OF " + String(tasks.length).padStart(2, "0");
    var nodes = tasks.map(function (item, i) { var status = i < index ? "done" : i === index ? "active" : "locked"; return '<span class="case-route-step ' + status + '"><b>' + String(i + 1).padStart(2, "0") + '</b>' + esc(item.short) + '</span>'; }).join("");
    head.insertAdjacentHTML("afterend", '<div class="case-route-progress-strip"><div><b>' + esc(CASE_INFO[id].title) + '</b><span>' + esc(task.label) + '</span></div><div class="case-route-steps">' + nodes + '</div></div>');
    var nav = stage.querySelector(".navigation");
    if (nav) {
      var back = nav.querySelector('[data-action="back"]'), next = nav.querySelector('[data-action="next"]');
      if (back) back.textContent = index === 0 ? "← Case overview" : "← Previous task";
      if (next) { next.disabled = !taskComplete(id, task); next.textContent = index === tasks.length - 1 ? "Finish case tasks →" : "Continue to " + tasks[index + 1].short + " →"; }
    }
    var ribbon = app.querySelector(".academy-return-ribbon");
    if (ribbon) {
      var review = ribbon.querySelector('[data-action="case-review"]');
      if (review && !routeIsComplete(id)) { review.disabled = true; review.textContent = "CASE REPORT AFTER TASKS"; }
      ribbon.querySelectorAll('[data-action="academy-hub"]').forEach(function (button) { button.textContent = "CASE OVERVIEW"; });
    }
  }
  function zoneText(id) { var z = ZONES.find(function (x) { return x[0] === id; }); return z ? z[1] : id; }
  function floorPlanHTML() {
    var slots = FLOOR_SLOTS.map(function (slot) {
      var placed = S.design.layout[slot.id], zone = ZONES.find(function (x) { return x[0] === placed; });
      var correct = placed === slot.zone;
      return '<button class="floor-plan-slot ' + (placed ? (correct ? "placed correct" : "placed review") : "empty") + '" data-action="floor-zone-place" data-slot="' + slot.id + '"><span class="floor-slot-icon">' + slot.icon + '</span><small>' + esc(slot.name) + '</small><b>' + (zone ? esc(zone[1]) : "Drop a zone here") + '</b><span>' + (zone ? (correct ? "Good operational fit" : "Review guest and service flow") : esc(slot.description)) + '</span>' + (placed ? '<i>Click to replace</i>' : '') + '</button>';
    }).join("");
    var bank = ZONES.map(function (zone) {
      var selected = S.design.floorSelected === zone[0], assigned = Object.values(S.design.layout).includes(zone[0]);
      return '<button class="floor-zone-chip ' + (selected ? "selected" : "") + ' ' + (assigned ? "assigned" : "") + '" draggable="true" data-zone="' + zone[0] + '" data-action="floor-zone-select" data-id="' + zone[0] + '"><b>' + esc(zone[1]) + '</b><small>' + esc(zone[2]) + '</small><span>' + (assigned ? "Placed · drag again to move" : "Drag to plan or select then click a slot") + '</span></button>';
    }).join("");
    var count = floorPlanCount(), accuracy = floorPlanAccuracy();
    return '<div class="floorplan-builder"><div class="floorplan-instructions"><div><span class="eyebrow">INTERACTIVE RESTAURANT FLOOR PLAN</span><h3>Place each zone where it will work best</h3><p>Drag a zone into the plan, or select it and click a destination. Think about deliveries, guest comfort, service distance and takeaway flow. All four zones must be placed before continuing.</p></div><div class="floorplan-score"><b>' + count + ' / 4</b><span>zones placed</span><small>' + accuracy + ' / 4 layout choices fit the workflow</small></div></div><div class="floorplan-layout" aria-label="Restaurant floor plan"><div class="floorplan-entrance">MAIN ENTRANCE ↓</div><div class="floorplan-slots">' + slots + '</div><div class="floorplan-flow"><span>Guest flow</span><i>→</i><span>Service flow</span><i>→</i><span>Kitchen pass</span></div></div><div class="floorplan-zone-bank"><div class="floorplan-bank-title"><b>ZONE CARDS</b><button class="btn ghost small" data-action="floor-zone-reset">Reset floor plan</button></div><div class="floorplan-zone-grid">' + bank + '</div></div><div class="notice ' + (count === 4 && accuracy === 4 ? "good" : count === 4 ? "warn" : "") + '">' + (count === 4 ? accuracy === 4 ? "The guest, drink, coffee and production zones support a clear service route." : "Every zone is placed. Consider the marked flow notes before you lock in the plan." : "Place the kitchen, bar, lounge and coffee bar on the plan to complete this task.") + '</div></div>';
  }
  function renderFloorPlan() {
    var content = app.querySelectorAll("#stage .section");
    for (var i = 0; i < content.length; i++) {
      var heading = content[i].querySelector("h2");
      if (heading && heading.textContent.trim() === "Confirm the floor plan") { content[i].outerHTML = '<section class="section floorplan-section"><h2>Place the restaurant zones</h2>' + floorPlanHTML() + '</section>'; break; }
    }
  }
  function assignZone(slotId, zoneId) {
    var slot = FLOOR_SLOTS.find(function (x) { return x.id === slotId; });
    if (!slot || !ZONES.some(function (x) { return x[0] === zoneId; })) return;
    var layout = S.design.layout || {};
    Object.keys(layout).forEach(function (key) { if (layout[key] === zoneId) delete layout[key]; });
    layout[slotId] = zoneId;
    S.design.layout = layout;
    S.design.floorSelected = null;
    S.design.zones = S.design.zones || {};
    ZONES.forEach(function (zone) { S.design.zones[zone[0]] = Object.values(layout).includes(zone[0]); });
    var record = S.academy.floorPlanRecord || (S.academy.floorPlanRecord = {});
    record[slotId] = zoneId;
    save();
    window.render();
  }
  function handleFloorAction(b) {
    var action = b.dataset.action;
    if (action === "floor-zone-select") { S.design.floorSelected = b.dataset.id; save(); window.render(); return true; }
    if (action === "floor-zone-place") {
      if (!S.design.floorSelected) { toast("Choose or drag a zone card first.", "error"); return true; }
      assignZone(b.dataset.slot, S.design.floorSelected); return true;
    }
    if (action === "floor-zone-reset") {
      S.design.layout = {}; S.design.zones = {}; FLOOR_SLOTS.forEach(function (slot) { S.design.zones[slot.zone] = false; }); S.design.floorSelected = null; save(); window.render(); return true;
    }
    return false;
  }
  function routeDragSetup() {
    if (!app || app.dataset.gsqFloorDragReady) return;
    app.dataset.gsqFloorDragReady = "1";
    app.addEventListener("dragstart", function (event) { var chip = event.target.closest(".floor-zone-chip"); if (!chip || !event.dataTransfer) return; event.dataTransfer.setData("text/plain", "gsq-zone:" + chip.dataset.zone); event.dataTransfer.effectAllowed = "move"; });
    app.addEventListener("dragover", function (event) { var slot = event.target.closest(".floor-plan-slot"); if (slot) { event.preventDefault(); event.dataTransfer.dropEffect = "move"; slot.classList.add("drag-over"); } });
    app.addEventListener("dragleave", function (event) { var slot = event.target.closest(".floor-plan-slot"); if (slot && !slot.contains(event.relatedTarget)) slot.classList.remove("drag-over"); });
    app.addEventListener("drop", function (event) { var slot = event.target.closest(".floor-plan-slot"); if (!slot || !event.dataTransfer) return; var raw = event.dataTransfer.getData("text/plain") || ""; if (!raw.startsWith("gsq-zone:")) return; event.preventDefault(); slot.classList.remove("drag-over"); assignZone(slot.dataset.slot, raw.slice(9)); });
  }

  function afterInteraction(action) {
    if (action === "gsq-case-begin") { beginCase(currentCase()); return true; }
    if (action === "gsq-start-practical") { beginCase(currentCase() || 1); return true; }
    if (action === "case-open") {
      var openId = Number(arguments[1] && arguments[1].dataset.id) || 1;
      if (!CASE_INFO[openId]) return true;
      if (openId > 1 && !(S.academy.caseDone || []).includes(openId - 1)) { toast("Complete the previous case before starting this one.", "error"); return true; }
      S.academy.activeCase = openId; S.view = 19; save(); window.render(); window.scrollTo(0, 0); return true;
    }
    if (action === "case-review") {
      var id = Number(arguments[1] && arguments[1].dataset.id) || currentCase() || 1;
      S.academy.activeCase = id;
      if (!routeIsComplete(id)) { beginCase(id); return true; }
      return false;
    }
    if (action === "case-launch") {
      var button = arguments[1], id = Number(button.dataset.case) || currentCase();
      if (!CASE_INFO[id]) return true;
      if (id > 1 && !(S.academy.caseDone || []).includes(id - 1)) { toast("Complete the previous case before starting this one.", "error"); return true; }
      S.academy.activeCase = id;
      if (button.dataset.target === "language") { enterLanguageLab(id); return true; }
      beginCase(id); return true;
    }
    if (action === "next") { nextTask(); return true; }
    if (action === "back") { previousTask(); return true; }
    if (action === "floor-zone-select" || action === "floor-zone-place" || action === "floor-zone-reset") return handleFloorAction(arguments[1]);
    if (action === "goto") { toast("Use this case’s task sequence to continue. Other work areas unlock in their own cases.", "error"); return true; }
    if (action === "manager" && currentCase() > 0) { toast("The restaurant dashboard opens after the current case task. Continue the case route in order.", "error"); return true; }
    if (action === "critic-finish" && currentCase() === 7) { S.academy.caseRouteComplete[7] = true; S.view = 22; save(); window.render(); return true; }
    if (action === "lab-finish" && currentCase() === 1) {
      S.academy.caseRouteIndex[1] = 0;
      previousHandle(arguments[1]);
      if (S.view >= 1 && S.view <= 17) {
        var labIndex = firstUnfinishedIndex(1);
        S.academy.caseRouteIndex[1] = labIndex;
        S.academy.caseRouteStarted[1] = true;
        S.view = routeFor(1)[labIndex].view;
        save(); window.render();
      }
      return true;
    }
    if (action === "case-complete" && !routeIsComplete(Number(arguments[1].dataset.id) || currentCase())) { toast("Complete this case’s ordered mission before closing it.", "error"); return true; }
    if (action === "close-modal" && currentCase() === 2 && currentModal === "ops-receiving" && !taskComplete(2, routeFor(2)[0])) { toast("Complete the delivery inspection before leaving this case task.", "error"); return true; }
    return false;
  }

  window.canAdvance = function (view) {
    if (currentCase() === 1 && Number(view) === 4) return !!(S.design.style && S.design.furniture && floorPlanComplete());
    if (currentCase() === 6 && Number(view) === 15 && Number(S.academy.caseRouteIndex[6]) === 1) return taskComplete(6, routeFor(6)[1]);
    return previousCanAdvance ? previousCanAdvance(view) : true;
  };

  var oldCase1Version = Number(S.academy && S.academy.caseRoutingVersion) || 0;
  ensureRouteState();
  if (oldCase1Version < 3) {
    var oldCaseOneWasComplete = !!(S.academy.caseRouteComplete && S.academy.caseRouteComplete[1] && caseChecksReady(1));
    S.academy.caseDone = oldCaseOneWasComplete ? [1] : [];
    S.academy.caseRouteComplete = oldCaseOneWasComplete ? { 1: true } : {};
    S.academy.caseTaskDone = {};
    S.academy.caseRouteIndex = {};
    S.academy.caseRouteStarted = {};
    S.academy.languagePassed = S.academy.languagePassed || {};
    delete S.academy.languagePassed[5];
    delete S.academy.languagePassed[6];
    S.academy.criticComplete = false;
    S.academy.activeCase = oldCaseOneWasComplete ? 2 : 1;
    S.academy.caseRoutingVersion = 3;
    if (S.name && S.owner) S.view = 19;
    S.academy.caseRouteMigrationPending = true;
    save();
  }

  window.render = function () {
    ensureRouteState();
    var id = currentCase();
    applyCaseBackdrop();
    if (id && S.view !== 18 && S.view !== 24) app.classList.add("case-route-active");
    else app.classList.remove("case-route-active");
    if (id && id < 3 && S.view !== 18 && S.view !== 24) app.classList.add("case-route-pre-service");
    else app.classList.remove("case-route-pre-service");
    if (!id && Number(S.view) === 17 && !(S.academy.caseDone || []).includes(7)) { S.view = 18; save(); previousRender(); return; }
    if (S.view === 19 && CASE_INFO[id]) { renderLanding(id); return; }
    if (S.view === 22 && CASE_INFO[id] && !routeIsComplete(id)) {
      if (S.academy.languagePassed && S.academy.languagePassed[id]) moveToRouteIndex(id, firstUnfinishedIndex(id));
      else { S.view = 21; save(); previousRender(); }
      return;
    }
    previousRender();
    applyCaseBackdrop();
    if (id && CASE_INFO[id] && S.view >= 1 && S.view <= 17) {
      renderRouteHeader();
      if (id === 1 && S.view === 4) renderFloorPlan();
      app.classList.add("case-route-active");
    } else if (id === 7 && Number(S.view) === 20) renderRouteHeader();
    if (!id && Number(S.view) === 17 && (S.academy.caseDone || []).includes(7)) {
      var reportNav = app.querySelector("#stage .navigation .nav-right");
      if (reportNav && !reportNav.querySelector('[data-action="academy-hub"]')) reportNav.insertAdjacentHTML("beforeend", '<button class="btn ghost" data-action="academy-hub">Return to case academy</button>');
    }
    if (S.academy.caseRouteMigrationPending) { S.academy.caseRouteMigrationPending = false; save(); }
  };

  window.handleAction = function (button) {
    if (!button || !button.dataset) return previousHandle(button);
    var action = button.dataset.action;
    if (afterInteraction(action, button)) return true;
    var result = previousHandle(button);
    return result;
  };

  if (typeof previousRenderModal === "function") {
    window.renderModal = function () {
      var result = previousRenderModal.apply(this, arguments);
      if (currentCase() === 2 && currentModal === "ops-receiving") {
        var host = overlays.querySelector(".ops-workspace-modal .modal-content");
        if (host && !host.querySelector(".case-route-modal-footer")) {
          var ready = taskComplete(2, routeFor(2)[0]);
          host.insertAdjacentHTML("beforeend", '<div class="case-route-modal-footer"><div><b>CASE 02 · SUPPLY CHAIN</b><span>' + (ready ? "Delivery stored · task complete" : "Inspect the delivery and confirm storage to continue") + '</span></div><button class="btn primary" data-action="gsq-case-next" ' + (ready ? "" : "disabled") + '>Continue to Case 02 report →</button></div>');
        }
      }
      return result;
    };
  }
  var baseHandleAfterRoute = window.handleAction;
  window.handleAction = function (button) {
    if (button && button.dataset && button.dataset.action === "gsq-case-next") { nextTask(); return true; }
    return baseHandleAfterRoute(button);
  };

  routeDragSetup();
  if (S.academy.caseRouteMigrationPending) { S.academy.caseRouteMigrationPending = false; save(); window.render(); }
  else if (S.view === 19 || S.view >= 1 && S.view <= 17 || S.view === 20 || S.view === 21 || S.view === 22) window.render();
})();
