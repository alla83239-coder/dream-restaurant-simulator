/* Golden Service Quest · case 01 language lab
   Adds a separate founder selection, case academy and a source-aligned English Lab.
   Existing restaurant simulation, economy, media, SCORM and case completion remain in place. */
(function () {
  "use strict";
  var renderBase = window.render;
  var actionBase = window.handleAction;
  var app = document.getElementById("app");
  var CASES = [
    { id: 1, title: "Hospitality & Catering", subtitle: "Build a restaurant from the first decision.", image: "assets/images/asset-10.jpg", focus: "The World of Hospitality", lead: "Mara Kovač · Restaurant manager", activities: ["Concept cards", "Floor-plan drag & drop", "Budget and menu", "Hiring"] },
    { id: 2, title: "The Supply Chain", subtitle: "Choose suppliers, check deliveries and protect stock.", image: "assets/images/asset-42.jpg", focus: "Food stores and supplies", lead: "Luca Ferraro · Procurement", activities: ["Supplier comparison", "Delivery inspection", "Storage zoning", "Replacement order"] },
    { id: 3, title: "Orders & Guest Relations", subtitle: "Listen closely, coordinate the floor and recover service.", image: "assets/images/asset-58.jpg", focus: "Service", lead: "Mara Kovač · Guest experience", activities: ["Live calls", "Table assignment", "Order routing", "Dietary handoff"] },
    { id: 4, title: "The Kitchen Under Pressure", subtitle: "Keep quality and communication steady during service.", image: "assets/images/asset-35.jpg", focus: "Kitchen, food preparation and safety", lead: "Elena Novak · Head chef", activities: ["Kitchen tickets", "Team roles", "Timed recipe simulator", "Recipe book"] },
    { id: 5, title: "Emergency Situations", subtitle: "Protect guests, the team and the restaurant.", image: "assets/images/asset-38.jpg", focus: "Safety and Nutrition", lead: "Sara Haddad · Safety & compliance", activities: ["Hazard decisions", "Emergency response", "Corrective action", "Incident report"] },
    { id: 6, title: "Catering & Delivery", subtitle: "Turn a client brief into a well-run event.", image: "assets/images/asset-11.jpg", focus: "Events and buffet service", lead: "Theo Banks · Operations & events", activities: ["Event brief", "Portion planner", "Staffing & logistics", "Delivery simulation"] },
    { id: 7, title: "The Restaurant Critic", subtitle: "Bring the whole team and every skill together.", image: "assets/images/asset-67.jpg", focus: "Integrated professional English", lead: "Mara Kovač · Restaurant manager", activities: ["Integrated service", "Guest recovery", "Critic scenarios", "Final report"] }
  ];
  var INITIAL_WORDS = ["commercial", "nonprofit", "welfare", "profit"];
  var EXTRA_WORDS = ["subsidised", "canteen", "provision", "reception", "fullboard", "tray", "rating", "facilities", "checkin", "postcode", "booking", "reserve"];
  var TERMS = {
    commercial: { word: "commercial catering", pos: "noun phrase", translation: "коммерческое питание", context: "The main aim is to make a profit.", example: "The hotel provides commercial catering." },
    nonprofit: { word: "non-profit catering", pos: "noun phrase", translation: "некоммерческое питание", context: "Food service provided as a social service.", example: "The school canteen is part of non-profit catering." },
    welfare: { word: "welfare", pos: "noun", translation: "социальное обеспечение; социальное питание", context: "Welfare catering serves a limited market.", example: "Welfare catering is available in hospitals and schools." },
    profit: { word: "profit", pos: "noun", translation: "прибыль", context: "Money a business earns after costs.", example: "A commercial restaurant aims to make a profit." },
    subsidised: { word: "subsidised price", pos: "noun phrase", translation: "субсидированная цена", context: "A customer pays less because the service is supported.", example: "Employees can have lunch at a subsidised price." },
    canteen: { word: "canteen", pos: "noun", translation: "столовая", context: "A place that serves meals at a workplace or school.", example: "The factory canteen serves lunch at noon." },
    provision: { word: "provision", pos: "noun", translation: "обеспечение; предоставление", context: "The act of supplying food or a service.", example: "The provision of food is part of the contract." },
    reception: { word: "reception", pos: "noun", translation: "стойка регистрации", context: "The front desk in a hotel.", example: "Please ask at reception for your room key." },
    fullboard: { word: "full board", pos: "noun phrase", translation: "полный пансион", context: "Accommodation with all main meals included.", example: "The booking includes full board." },
    tray: { word: "hospitality tray", pos: "noun phrase", translation: "набор для приготовления напитков в номере", context: "Items in a hotel room for making hot drinks.", example: "The hospitality tray has tea, coffee and a kettle." },
    rating: { word: "rating", pos: "noun", translation: "оценка; рейтинг", context: "A score given to a service or product.", example: "The guest gave the service a four-star rating." },
    facilities: { word: "facilities", pos: "plural noun", translation: "удобства; инфраструктура", context: "Services or equipment available to guests.", example: "The hotel facilities include a gym." },
    checkin: { word: "check in", pos: "verb", translation: "зарегистрироваться при заселении", context: "To arrive and register at a hotel.", example: "The guest would like to check in, please." },
    postcode: { word: "postcode", pos: "noun", translation: "почтовый индекс", context: "A group of letters and numbers in a postal address.", example: "Could you confirm your postcode?" },
    booking: { word: "booking", pos: "noun", translation: "бронирование", context: "An arrangement to use a service at a particular time.", example: "I would like to change my booking." },
    reserve: { word: "reserve a table", pos: "verb phrase", translation: "забронировать столик", context: "To arrange a table in advance.", example: "Could I reserve a table for two?" }
  };
  var VOCAB_CATEGORIES = [
    { id: "catering", label: "Catering & business", image: "asset-10.jpg", alt: "Restaurant dining room" },
    { id: "hospitality", label: "Hospitality", image: "asset-11.jpg", alt: "Restaurant hospitality setting" },
    { id: "guest-service", label: "Guest service", image: "asset-58.jpg", alt: "Guests at a restaurant" }
  ];
  var TERM_CATEGORY = {
    commercial:"catering", nonprofit:"catering", welfare:"catering", profit:"catering", subsidised:"catering", canteen:"catering", provision:"catering",
    fullboard:"hospitality", tray:"hospitality", checkin:"hospitality", facilities:"hospitality",
    reception:"guest-service", rating:"guest-service", postcode:"guest-service", booking:"guest-service", reserve:"guest-service"
  };
  var VOCAB_MATCH = [
    ["profit", "Money a business aims to make after its costs."],
    ["commercial", "Food and drink provided by a business that aims to make money."],
    ["nonprofit", "Food service whose main aim is a social service, not profit."],
    ["welfare", "Catering for a limited group, often through a contract."],
    ["subsidised", "A price reduced with financial support."],
    ["canteen", "A place serving meals in a workplace or school."]
  ];
  var READING_MATCH = [
    ["ra", "Commercial · main aim", "To make a profit."],
    ["rb", "Welfare · main aim", "To provide a non-profit-making social service."],
    ["rc", "Commercial · market", "Open to a general market; competes with other outlets."],
    ["rd", "Welfare · market", "Open to a limited market; usually contracts outside suppliers."],
    ["re", "Commercial · considerations", "Balance food costs, product quality and customer satisfaction."],
    ["rf", "Welfare · price", "Provide good catering at reduced prices."],
    ["rg", "Commercial · examples", "Hotels, restaurants, pubs, bars, cafés, transport and events."],
    ["rh", "Welfare · examples", "Factory and office canteens, hospitals, schools and prisons."]
  ];
  var GRAMMAR = [
    { prompt: "The restaurant ___ at seven every morning.", options: ["opens", "is opening", "open"], answer: 0, note: "Present Simple · a regular opening time." },
    { prompt: "Tonight we ___ a set menu for forty guests.", options: ["serve", "are serving", "serves"], answer: 1, note: "Present Continuous · an arrangement for tonight." },
    { prompt: "The kitchen ___ fresh herbs before each service.", options: ["is using", "use", "uses"], answer: 2, note: "Present Simple · a regular procedure." },
    { prompt: "If a guest ___ online, the system ___ a confirmation email.", options: ["books / sends", "is booking / is sending", "book / send"], answer: 0, note: "Zero Conditional · if + Present Simple, Present Simple." },
    { prompt: "If the order ___ incomplete, the server ___ the kitchen lead.", options: ["is / contacts", "will be / contact", "be / is contacting"], answer: 0, note: "Zero Conditional · a general procedure." },
    { prompt: "We ___ the dining room now; the first guests arrive in ten minutes.", options: ["prepare", "are preparing", "prepares"], answer: 1, note: "Present Continuous · an action happening now." }
  ];
  var TRUE_FALSE = [
    ["The hotel is in East London.", "F"],
    ["The woman thinks the rating system looks complicated.", "T"],
    ["She decides it is actually easy enough.", "T"],
    ["The hotel staff are unfriendly and unhelpful.", "F"],
    ["The hotel rooms are on special offer.", "T"],
    ["The gym is very big.", "F"],
    ["The hotel and rooms are clean and tidy.", "T"],
    ["The woman would definitely recommend the hotel to friends and family.", "F"]
  ];
  var HOTEL_FORM = [
    ["surname", "Surname", "Norris"], ["firstName", "First name", "Lee"], ["address", "Address", "16 Orchard Road"],
    ["city", "City", "Oxford"], ["country", "Country", "UK"], ["postcode", "Postcode", "OX3 2JF"],
    ["telephone", "Telephone", "01865 364297"], ["mobile", "Mobile", "07983 560891"], ["email", "Email", "leenorris@yahoo.co.uk"],
    ["room", "Room type", "Double room, single occupancy with bath"], ["board", "Board", "Half board"],
    ["arrival", "Arrival date", "20/09"], ["departure", "Departure date", "23/09"], ["nights", "Total nights", "3"],
    ["card", "Credit card", "Visa"], ["signature", "Signature", "Lee Norris"], ["roomNumber", "Room number", "214"]
  ];
  var WRITING_PHRASES = [
    ["p1", "Dear Ms Lee,"], ["p2", "Could you please confirm your delivery service level agreement?"],
    ["p3", "We would also like to know your delivery days and time window."],
    ["p4", "Please confirm the minimum order and any delivery charge."],
    ["p5", "Thank you for your help."], ["p6", "Kind regards,"], ["p7", "Mara"]
  ];
  var WRITING_ORDER = ["p1", "p2", "p3", "p4", "p5", "p6", "p7"];
  function state() {
    S.academy = S.academy || {};
    S.academy.caseDone = Array.isArray(S.academy.caseDone) ? S.academy.caseDone : [];
    S.academy.languagePassed = S.academy.languagePassed || {};
    S.academy.caseClosed = S.academy.caseClosed || {};
    S.academy.lab = S.academy.lab || {};
    var l = S.academy.lab;
    if (!S.academy.caseFlowVersion) {
      S.academy.caseDone = [];
      S.academy.languagePassed = {};
      S.academy.caseClosed = {};
      S.academy.caseReady = {};
      S.academy.activeCase = 0;
      S.academy.lab = l = {};
      S.academy.caseFlowVersion = 53;
      S.academy.caseFlowResetPending = true;
      S.view = 0;
    } else if (Number(S.academy.caseFlowVersion) < 53) {
      var requiredLab = ["vocabulary", "grammar", "reading", "listening", "writing"];
      var oldLabProgress = l.done || {};
      var hasPassedLab = !!S.academy.languagePassed[1] || requiredLab.every(function (x) { return !!oldLabProgress[x]; });
      S.academy.caseFlowVersion = 53;
      if (Number(S.academy.activeCase || 1) === 1) {
        if (!hasPassedLab && (S.view === 19 || S.view === 22 || S.view >= 2 && S.view <= 17)) {
          S.academy.activeCase = 1;
          S.view = 21;
          S.academy.case1RouteMigrationPending = true;
        } else if (hasPassedLab && (S.view === 19 || S.view === 21 || S.view === 22 || S.view >= 2 && S.view <= 17)) {
          S.academy.activeCase = 1;
          S.academy.case1PracticalStarted = true;
          S.view = firstIncompletePracticalView();
          S.academy.case1RouteMigrationPending = true;
        }
      }
    }
    l.activeTab = l.activeTab || "vocabulary";
    l.unlockedWords = Array.isArray(l.unlockedWords) ? l.unlockedWords : INITIAL_WORDS.slice();
    l.revealed = l.revealed || {};
    l.maps = l.maps || {};
    l.results = l.results || {};
    l.done = l.done || {};
    l.forms = l.forms || {};
    l.tf = l.tf || {};
    l.grammarAnswers = l.grammarAnswers || {};
    l.grammarStep = Number.isInteger(l.grammarStep) ? l.grammarStep : 0;
    l.grammarPage = Number.isInteger(l.grammarPage) ? l.grammarPage : 0;
    l.listen102Page = Number.isInteger(l.listen102Page) ? l.listen102Page : 0;
    l.track = l.track || "102";
    l.phrases = l.phrases || {};
    l.transcriptOpen = l.transcriptOpen || {};
    l.flashcardCategory = l.flashcardCategory || "all";
    l.flashcardIndex = Number.isInteger(l.flashcardIndex) ? l.flashcardIndex : 0;
    l.vocabMode = l.vocabMode || "cards";
    l.readingPage = Number.isInteger(l.readingPage) ? l.readingPage : 0;
    return l;
  }
  function cleanText(value) { return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " "); }
  function shellTop() {
    var remaining = (Number(S.funds) || 0) - (Number(S.spent) || 0);
    return '<header class="academy-topbar lab-topbar"><button class="academy-brand" data-action="gsq-go-cases"><span class="brand-mark">✦</span><span>GOLDEN SERVICE QUEST<small>PROFESSIONAL ENGLISH · RESTAURANT SIMULATION</small></span></button><div class="academy-topstats"><span>PLAYER <b>' + esc(S.name || "Guest") + '</b></span><span>CASH <b>' + money(remaining) + '</b></span><span>XP <b>' + (S.xp || 0) + '</b></span><button class="btn ghost small" data-action="phone">Calls</button><button class="btn ghost small" data-action="manager" data-section="overview">Restaurant dashboard</button></div></header>';
  }
  function founderScreen() {
    state();
    var cards = OWNERS.map(function (o, i) {
      return '<button class="founder-role-card ' + (S.owner === o.id ? "selected" : "") + '" data-action="gsq-select-founder" data-id="' + esc(o.id) + '"><span class="founder-role-photo">' + portrait({ type: "asset", asset: OWNER_PICS[o.pic] }) + '</span><span class="founder-role-copy"><b>' + esc(o.name) + '</b><strong>' + esc(o.role) + '</strong><small>' + esc(o.focus) + '</small><em>' + (S.owner === o.id ? "YOUR STORY PERSPECTIVE" : "SELECT THIS ROLE") + '</em></span></button>';
    }).join("");
    app.innerHTML = shellTop() + '<main class="gsq-founders-page"><section class="gsq-founder-hero"><div><span class="eyebrow">CHAPTER 01 · THE FOUNDING TEAM</span><h1>Five friends.<br><em>One restaurant.</em></h1><p>Each founder owns a professional area. Choose whose perspective will guide your decisions; the whole team remains part of the same restaurant.</p></div><div class="founder-hero-image"></div></section><div class="section-title"><div><span class="eyebrow">CHOOSE YOUR ROLE</span><h2>Who will lead your story?</h2></div><p>Your choice shapes the viewpoint and team messages in the simulation.</p></div><section class="founder-role-grid">' + cards + '</section><div class="founder-screen-actions"><span class="tag gold">ONE SHARED RESTAURANT · FIVE FRIENDS · ONE SHARED RESTAURANT</span><button class="btn primary" data-action="gsq-founder-continue" ' + (S.owner ? "" : "disabled") + '>Continue to case academy →</button></div></main>';
  }
  function caseListScreen() {
    state();
    var done = S.academy.caseDone;
    var cards = CASES.map(function (c) {
      var unlocked = c.id === 1 || done.indexOf(c.id - 1) >= 0;
      var complete = done.indexOf(c.id) >= 0;
      return '<article class="case-card ' + (unlocked ? "" : "locked") + ' ' + (complete ? "complete" : "") + '" style="--case-image:url(\'' + c.image + '\')"><div class="case-card-image"></div><div class="case-card-content"><div class="case-meta"><span>' + esc(c.focus) + '</span><b>' + (complete ? "COMPLETED" : unlocked ? "AVAILABLE" : "LOCKED") + '</b></div><div class="case-number">CASE ' + String(c.id).padStart(2, "0") + ' / ' + String(CASES.length).padStart(2, "0") + '</div><h2>' + esc(c.title) + '</h2><p class="case-subtitle">' + esc(c.subtitle) + '</p><div class="case-activity-tags">' + c.activities.map(function (item) { return '<span class="tag">' + esc(item) + '</span>'; }).join("") + '</div><div class="case-card-foot"><span>' + esc(c.lead) + '</span><button class="btn ' + (unlocked ? "primary" : "ghost") + ' small" data-action="gsq-open-case" data-id="' + c.id + '" ' + (unlocked ? "" : "disabled") + '>' + (complete ? "Review case" : unlocked ? "Open case" : "Complete the previous case") + '</button></div></div></article>';
    }).join("");
    var current = done.length ? Math.min(CASES.length, done.length + 1) : 1;
    app.innerHTML = shellTop() + '<main class="gsq-case-academy"><section class="case-academy-heading"><div><span class="eyebrow">YOUR LEARNING PATH</span><h1>One restaurant.<br><em>Connected cases.</em></h1><p>Cases unlock in order. Language practice, restaurant decisions and your shared budget carry forward through the story.</p></div><aside><span>YOUR NEXT CASE</span><b>' + String(current).padStart(2, "0") + ' / ' + CASES.length + '</b><small>' + esc((CASES[current - 1] || CASES[0]).title) + '</small></aside></section><div class="case-grid">' + cards + '</div><section class="case-academy-foot"><div><b>' + esc(S.name || "Your restaurant") + '</b><span>' + esc(OWNERS.find(function (o) { return o.id === S.owner; })?.name || "Founding team") + ' · ' + money((Number(S.funds) || 0) - (Number(S.spent) || 0)) + ' available</span></div><div><button class="btn ghost small" data-action="save-progress">Save progress</button><button class="btn ghost small" data-action="manager" data-section="overview">Restaurant dashboard</button></div></section></main>';
  }
  function caseOneScreen() {
    var l = state();
    var passed = !!S.academy.languagePassed[1];
    var labDone = ["vocabulary", "grammar", "reading", "listening", "writing"].every(function (x) { return !!l.done[x]; });
    app.innerHTML = shellTop() + '<main class="case-one-page"><button class="back-link" data-action="gsq-go-cases">← CASE ACADEMY</button><section class="case-detail-hero" style="--case-image:url(\'assets/images/asset-10.jpg\')"><div class="case-detail-copy"><span class="eyebrow">CASE 01 · THE WORLD OF HOSPITALITY</span><h1>Hospitality &amp; Catering</h1><h2>Build a restaurant that can serve its guests and its community.</h2><p>The five founders are ready to open a restaurant. Begin with professional English through the Language Lab, then use that language to plan the concept, location, interior, budget, menu, purchases and team.</p><div class="case-lead"><span>YOUR FOUNDER PERSPECTIVE</span><b>' + esc((OWNERS.find(function (o) { return o.id === S.owner; }) || {}).name || "Founding team") + '</b></div></div></section><div class="case-one-grid"><section class="case-brief-panel"><span class="eyebrow">THE STORY</span><h2>One shared opening plan</h2><p>Read the first case in the Language Lab. Then return to the same restaurant simulation to choose a concept and venue, design the zones, approve the opening budget, build a menu, place the supplier order and recruit the full team.</p><div class="case-one-grant"><span>LANGUAGE LAB REWARD</span><b>$80,000 opening grant</b><small>Added to the shared restaurant cash once, after the required lab tasks are attempted.</small></div><div class="case-one-progress"><b>Case record</b><span>' + (passed ? "Language Lab complete · opening grant awarded" : labDone ? "Lab tasks ready to complete" : "Language Lab is the first step") + '</span></div><button class="btn ghost" data-action="case-review" data-id="1">View case checklist &amp; results</button></section><section class="case-modules-panel"><div class="section-title"><div><span class="eyebrow">CASE WORKSPACE</span><h2>Learning before launch</h2></div><span class="tag ' + (passed ? "good" : "gold") + '">' + (passed ? "LAB COMPLETE" : "LAB FIRST") + '</span></div><button class="case-module language-module" data-action="gsq-open-lab"><span class="module-index">EN</span><span><b>Professional English Lab</b><small>Vocabulary · grammar · reading · listening · video · writing</small></span><span class="tag ' + (passed ? "good" : "gold") + '">' + (passed ? "REVIEW" : "6 TABS") + '</span></button>' + (passed ? '<div class="case-module"><span class="module-index">01</span><span><b>Restaurant opening simulation</b><small>Concept · venue · interior · funding · menu · suppliers · recruitment</small></span><button class="btn primary small" data-action="gsq-start-practical">Continue to practical simulation →</button></div>' : '<div class="case-locked-note"><b>Practical simulation</b><span>Complete the required Language Lab activities to receive the opening grant and continue.</span></div>') + '<div class="case-module"><span class="module-index">✓</span><span><b>Case review &amp; completion</b><small>See case objectives, strengths and next steps.</small></span><button class="btn ghost small" data-action="case-review" data-id="1">Open review</button></div><button class="btn ghost" data-action="gsq-go-cases">Return to case academy</button></section></div></main>';
  }
  function caseOneChecks() {
    var zones = S.design && S.design.zones || {}, staff = S.staff || {}, menu = Array.isArray(S.menu) ? S.menu : [];
    return [
      ["Founder perspective and restaurant name", !!S.owner && !!S.name],
      ["Restaurant concept selected", !!S.concept && !!(S.video && S.video.restaurantSeen) && !!(S.video && S.video.q1) && !!(S.video && S.video.q2)],
      ["Venue selected", !!S.venue],
      ["Interior style and furniture selected", !!(S.design && S.design.style) && !!(S.design && S.design.furniture)],
      ["Kitchen, bar, lounge and coffee-bar zones placed on the floor plan", typeof window.gsqFloorPlanComplete === "function" && window.gsqFloorPlanComplete()],
      ["Opening budget approved", !!S.budgetApproved],
      ["Opening menu contains at least eight dishes", menu.length >= 8],
      ["Opening supplier order placed", !!(S.supplier && S.supplier.placed)],
      ["All restaurant team positions filled", Object.keys(staff).length >= POSITIONS.length],
      ["Professional English Lab completed", !!(S.academy.languagePassed && S.academy.languagePassed[1])],
      ["Case 01 opening mission completed", caseOnePracticalComplete()]
    ];
  }
  function caseOnePracticalComplete() {
    var completed = S.academy && S.academy.caseRouteComplete;
    return !!(completed && completed[1]) && !!S.owner && !!S.name && !!S.concept && !!(S.video && S.video.restaurantSeen && S.video.q1 && S.video.q2) && !!S.venue && !!(S.design && S.design.style && S.design.furniture) && typeof window.gsqFloorPlanComplete === "function" && window.gsqFloorPlanComplete() && !!S.budgetApproved && Array.isArray(S.menu) && S.menu.length >= 8 && !!(S.supplier && S.supplier.placed) && Object.keys(S.staff || {}).length >= POSITIONS.length;
  }
  function firstIncompletePracticalView() {
    for (var step = 2; step <= 8; step++) {
      if (!canAdvance(step)) return step;
    }
    return 8;
  }
  function lockCaseReviewButtons() {
    if (caseOnePracticalComplete()) return;
    app.querySelectorAll('[data-action="case-review"][data-id="1"]').forEach(function (button) {
      button.disabled = true;
      button.textContent = "Available after the restaurant simulation";
    });
  }
  function caseOneReview() {
    if (!S.academy.languagePassed[1]) {
      S.academy.activeCase = 1; S.view = 21; save(); languageLabScreen(); return;
    }
    if (!caseOnePracticalComplete()) {
      S.academy.activeCase = 1; S.view = firstIncompletePracticalView(); save(); renderBase(); window.scrollTo(0, 0); return;
    }
    var checks = caseOneChecks();
    var ready = checks.every(function (x) { return x[1]; });
    var metricLabels = { language: "Professional English", service: "Guest service", quality: "Food & service quality", safety: "Safety", finance: "Financial judgement", teamwork: "Teamwork", reputation: "Reputation" };
    var metrics = Object.keys(metricLabels).map(function (k) { return [metricLabels[k], Number(S.metrics && S.metrics[k] || 0)]; }).sort(function (a, b) { return b[1] - a[1]; });
    var strengths = metrics.slice(0, 3).map(function (x) { return '<li><b>' + esc(x[0]) + '</b><span>' + x[1] + ' / 100</span></li>'; }).join("");
    var focus = metrics.slice(-3).reverse().map(function (x) { return '<li><b>' + esc(x[0]) + '</b><span>' + x[1] + ' / 100</span></li>'; }).join("");
    var labs = Object.keys(state().results).map(function (k) { var r = S.academy.lab.results[k]; return '<div class="lab-result-row"><span>' + esc(k.replace(/^track/, "Audio ")) + '</span><b>' + r.score + ' / ' + r.total + '</b></div>'; }).join("") || '<p class="muted">Complete a Language Lab activity to add it to the report.</p>';
    var checklist = checks.map(function (x) { return '<div class="case-result-check ' + (x[1] ? "done" : "pending") + '"><span>' + (x[1] ? "✓" : "○") + '</span><b>' + esc(x[0]) + '</b><em>' + (x[1] ? "COMPLETE" : "TO DO") + '</em></div>'; }).join("");
    app.innerHTML = shellTop() + '<main class="case-one-review"><button class="back-link" data-action="gsq-case-workspace">← CASE 01 WORKSPACE</button><span class="eyebrow">CASE 01 · RESULTS &amp; REFLECTION</span><h1>Your opening plan</h1><p class="case-result-lede">Review the restaurant progress and the skills used in this case. This report does not reveal answer keys. A mistake does not block the next case; practical objectives only confirm that the opening work was completed.</p><div class="case-result-score"><span>RESTAURANT PERFORMANCE</span><b>' + scoreNow() + '<small> / 100</small></b><em>' + (ready ? "Case objectives complete" : "Opening work in progress") + '</em></div><div class="case-result-grid"><section class="case-result-panel"><h2>Case objectives</h2>' + checklist + '<div class="case-result-actions">' + (S.academy.caseDone.indexOf(1) >= 0 ? '<span class="tag good">CASE 01 COMPLETE</span>' : '<button class="btn primary" data-action="case-complete" data-id="1" ' + (ready ? "" : "disabled") + '>Complete case &amp; unlock Case 02 →</button>') + '<button class="btn ghost" data-action="academy-hub">Back to case academy</button></div></section><section class="case-result-panel"><h2>Strengths</h2><ul class="case-result-metrics">' + strengths + '</ul><h2>Areas to strengthen</h2><ul class="case-result-metrics focus">' + focus + '</ul><h2>Language Lab record</h2><div class="lab-results-list">' + labs + '</div><p class="case-result-note">Scores show progress only; the report does not display the correct options or reproduce the learner’s mistakes.</p></section></div><section class="case-result-reward"><div><span class="eyebrow">CASE 01 REWARD</span><h2>Language Foundation</h2><p>The $80,000 opening grant is recorded in the restaurant ledger. Finish the practical objectives to earn the Opening Team badge and unlock the next case.</p></div><span class="badge-large">✦</span></section></main>';
  }
  function labRequiredCount(l) {
    return ["vocabulary", "grammar", "reading", "listening", "writing"].filter(function (x) { return !!l.done[x]; }).length;
  }
  function savedLabResult(l, key, unit) {
    var result = l.results && l.results[key];
    if (!result || typeof result.score !== "number" || typeof result.total !== "number") return "Practice saved · score details unavailable";
    return result.score + " / " + result.total + " " + unit + " · saved";
  }
  function labRouteChecklist(l) {
    var steps = [["vocabulary", "Vocabulary"], ["grammar", "Grammar"], ["reading", "Reading"], ["listening", "Listening · 3 tracks"], ["writing", "Writing"]];
    return steps.map(function (x, i) { return '<span class="lab-route-step ' + (l.done[x[0]] ? "done" : "") + '"><i>' + (l.done[x[0]] ? "✓" : String(i + 1)) + '</i>' + x[1] + '</span>'; }).join("") + '<span class="lab-route-step optional ' + (l.done.video ? "done" : "") + '"><i>' + (l.done.video ? "✓" : "○") + '</i>Video · optional</span>';
  }
  function tabsHTML(l) {
    var list = [["vocabulary", "📖 Vocabulary"], ["grammar", "📐 Grammar"], ["reading", "📚 Reading"], ["listening", "🎧 Listening"], ["video", "🎬 Video"], ["writing", "✍ Writing"]];
    return list.map(function (t) {
      return '<button class="lab-tab ' + (l.activeTab === t[0] ? "active" : "") + '" data-action="lab-tab" data-id="' + t[0] + '"><span>' + t[1] + '</span>' + (l.done[t[0]] ? '<i>✓</i>' : "") + '</button>';
    }).join("");
  }
  function articleNote(title, text) {
    return '<div class="lab-note"><b>' + title + '</b><p>' + text + '</p></div>';
  }
  function vocabularyHTML(l) {
    var words = l.unlockedWords.filter(function (id) { return !!TERMS[id]; });
    var activeCategory = l.flashcardCategory || "all";
    var visible = activeCategory === "all" ? words : words.filter(function (id) { return TERM_CATEGORY[id] === activeCategory; });
    if (!visible.length && words.length) { activeCategory = "all"; visible = words; }
    var cardIndex = Math.max(0, Math.min(visible.length - 1, Number(l.flashcardIndex) || 0));
    var termId = visible[cardIndex], term = termId ? TERMS[termId] : null;
    var category = VOCAB_CATEGORIES.find(function (x) { return x.id === (term && TERM_CATEGORY[termId]); }) || VOCAB_CATEGORIES[0];
    var categoryButtons = '<button class="lab-vocab-category ' + (activeCategory === "all" ? "active" : "") + '" data-action="lab-category" data-id="all">All words <b>' + words.length + '</b></button>' + VOCAB_CATEGORIES.map(function (x) {
      var count = words.filter(function (id) { return TERM_CATEGORY[id] === x.id; }).length;
      return '<button class="lab-vocab-category ' + (activeCategory === x.id ? "active" : "") + '" data-action="lab-category" data-id="' + x.id + '"' + (count ? "" : " disabled") + '>' + esc(x.label) + ' <b>' + count + '</b></button>';
    }).join("");
    var flashcard = term ? '<article class="lab-flashcard"><img class="lab-flashcard-image" src="assets/images/' + category.image + '" alt="' + esc(category.alt) + '"><div class="lab-flashcard-copy"><div class="lab-flashcard-meta"><span>' + esc(category.label) + '</span><b>' + (cardIndex + 1) + ' / ' + visible.length + '</b></div><span class="eyebrow">' + esc(term.pos) + '</span><h3>' + esc(term.word) + '</h3><p>' + esc(term.context) + '</p><blockquote>' + esc(term.example) + '</blockquote><div class="lab-flashcard-meaning ' + (l.revealed[termId] ? "revealed" : "") + '">' + (l.revealed[termId] ? '<b>Meaning</b><span>' + esc(term.translation) + '</span>' : '<span>Reveal the meaning when you are ready.</span>') + '</div><div class="lab-flashcard-actions"><button class="btn ghost small" data-action="lab-translation" data-id="' + termId + '">' + (l.revealed[termId] ? "Hide meaning" : "Reveal meaning") + '</button><button class="btn ghost small" data-action="lab-word-review" data-id="' + termId + '">' + (l.reviewWords && l.reviewWords.indexOf(termId) >= 0 ? "Saved for review ✓" : "Save for review") + '</button></div><div class="lab-flashcard-nav"><button class="small-btn" data-action="lab-flashcard-step" data-step="-1"' + (cardIndex === 0 ? " disabled" : "") + '>← Previous</button><button class="small-btn" data-action="lab-flashcard-step" data-step="1"' + (cardIndex >= visible.length - 1 ? " disabled" : "") + '>Next card →</button></div></div></article>' : '<div class="empty">New words will appear here as you complete the reading and listening activities.</div>';
    var matchCards = VOCAB_MATCH.slice().sort(function (a, b) { return a[0] > b[0] ? 1 : -1; }).map(function (x) {
      return '<button class="lab-match-chip lab-drag-source ' + (l.selected && l.selected.kind === "vocab" && l.selected.item === x[0] ? "picked" : "") + '" draggable="true" data-kind="vocab" data-item="' + x[0] + '" data-action="lab-pick" data-id="' + x[0] + '">' + esc(TERMS[x[0]].word) + '</button>';
    }).join("");
    var slots = VOCAB_MATCH.map(function (x) {
      var v = l.maps.vocab && l.maps.vocab[x[0]];
      return '<button class="lab-match-slot lab-drop-target ' + (v ? "filled" : "") + '" data-kind="vocab" data-slot="' + x[0] + '" data-action="lab-slot"><small>Meaning</small><span>' + esc(x[1]) + '</span><b>' + (v ? esc(TERMS[v].word) : "Choose a matching term") + '</b></button>';
    }).join("");
    var matching = '<div class="lab-match-layout"><div class="lab-match-chips">' + matchCards + '</div><div class="lab-match-slots">' + slots + '</div></div><div class="lab-task-actions"><button class="btn primary" data-action="lab-vocab-check">Check matching task</button><span class="lab-inline-status">' + (l.done.vocabulary ? savedLabResult(l, "vocabulary", "matched") : "Errors do not block the next section.") + '</span></div>';
    return '<section class="lab-panel lab-vocabulary-panel"><div class="lab-section-heading"><div><span class="eyebrow">CASE WORDS · BUILD YOUR GLOSSARY</span><h2>Vocabulary flashcards</h2><p>Review words by topic. Reveal the meaning when you need it; new terms appear as you progress.</p></div><span class="tag gold">' + words.length + ' WORDS</span></div><div class="lab-vocab-categories" aria-label="Vocabulary categories">' + categoryButtons + '</div><div class="lab-vocab-modes"><button class="lab-vocab-mode ' + (l.vocabMode === "cards" ? "active" : "") + '" data-action="lab-vocab-mode" data-id="cards">Flashcards</button><button class="lab-vocab-mode ' + (l.vocabMode === "match" ? "active" : "") + '" data-action="lab-vocab-mode" data-id="match">Matching practice</button></div>' + (l.vocabMode === "match" ? matching : flashcard) + '</section>';
  }
  function grammarInfographicHTML() {
    return '<section class="grammar-infographic" aria-label="Grammar infographic"><div class="grammar-infographic-hero"><div class="grammar-infographic-art" aria-hidden="true"><span>IF</span><b>→</b><span>RESULT</span><i></i><em></em></div><div class="grammar-infographic-intro"><span class="grammar-kicker">GRAMMAR MAP</span><h3>Connect the situation to its result</h3><p>First decide whether you are describing a routine, an action in progress or a result that is generally true. The verb form makes that relationship clear.</p><div class="grammar-key"><span><i class="key-situation"></i> Situation</span><b>→</b><span><i class="key-result"></i> Result</span></div></div></div><div class="grammar-poster-grid"><article class="grammar-poster-card simple"><div class="grammar-poster-title"><span>01</span><div><small>ROUTINES · FACTS · TIMETABLES</small><h4>Present Simple</h4></div></div><p class="grammar-purpose">Use it for regular procedures, facts and scheduled times.</p><div class="grammar-formula"><small>FORM</small><b>subject + base verb</b><span>he / she / it + verb <strong>-s</strong></span></div><div class="grammar-example"><small>IN THE RESTAURANT</small><p>The restaurant <strong>opens</strong> at seven every morning.</p></div><div class="grammar-caution"><b>Watch out</b><span>With he, she or it, add <strong>-s</strong>: The kitchen <em>prepares</em> fresh stock daily.</span></div></article><article class="grammar-poster-card continuous"><div class="grammar-poster-title"><span>02</span><div><small>NOW · TEMPORARY · ARRANGED</small><h4>Present Continuous</h4></div></div><p class="grammar-purpose">Use it for something happening now or a temporary arrangement.</p><div class="grammar-formula"><small>FORM</small><b>am / is / are + verb-ing</b><span>subject + be + present participle</span></div><div class="grammar-example"><small>IN THE RESTAURANT</small><p>We <strong>are serving</strong> a set menu for forty guests tonight.</p></div><div class="grammar-caution"><b>Watch out</b><span>Keep the verb <strong>be</strong>: We <em>are preparing</em>, not “we preparing”.</span></div></article><article class="grammar-poster-card zero"><div class="grammar-poster-title"><span>03</span><div><small>GENERAL RULES · PROCEDURES</small><h4>Zero Conditional</h4></div></div><p class="grammar-purpose">Use it for a result that is generally or always true when a condition is met.</p><div class="grammar-formula"><small>FORM</small><b>if / when + Present Simple</b><span>→ Present Simple</span></div><div class="grammar-example"><small>IN THE RESTAURANT</small><p>If a guest <strong>books</strong> online, the system <strong>sends</strong> a confirmation.</p></div><div class="grammar-caution"><b>Watch out</b><span>For a general procedure, use Present Simple in both parts. Do not add <em>will</em>.</span></div></article></div><details class="grammar-next-card"><summary><span><small>LOOK AHEAD · CASE 05 · SAFETY &amp; COMPLIANCE</small><b>Second and Third Conditionals</b></span><i>Open grammar card</i></summary><div class="grammar-next-intro"><p>The same situation → result map helps the team talk about hypothetical safety decisions and past incidents.</p><span>CONDITIONALS · NEXT STEP</span></div><div class="grammar-conditional-grid"><article><small>02 · HYPOTHETICAL NOW OR FUTURE</small><h4>Second Conditional</h4><p>Imagine an unlikely or unreal situation in the present or future.</p><div class="grammar-formula"><small>FORM</small><b>If + Past Simple</b><span>→ would / could / might + base verb</span></div><div class="grammar-example"><small>KITCHEN SAFETY</small><p>If we <strong>cooled</strong> meat products quickly, it <strong>would prevent</strong> germs from breeding.</p></div></article><article><small>03 · UNREAL PAST</small><h4>Third Conditional</h4><p>Look back at a past situation that did not happen and imagine a different result.</p><div class="grammar-formula"><small>FORM</small><b>If + Past Perfect</b><span>→ would / could / might have + past participle</span></div><div class="grammar-example"><small>KITCHEN SAFETY</small><p>If the team <strong>had logged</strong> the fridge temperature, they <strong>would have noticed</strong> the fault earlier.</p></div></article></div><div class="grammar-common-error"><b>Common error</b><span>Do not put <em>would</em> in the <strong>if-clause</strong>: say “If we <strong>cooled</strong> it…” or “If we <strong>had cooled</strong> it…”.</span></div></details></section>';
  }
  function grammarHTML(l) {
    if (l.grammarPage === 0) {
      return '<section class="lab-panel lab-grammar-overview"><div class="lab-section-heading"><div><span class="eyebrow">GRAMMAR MAP · 1 OF 2</span><h2>Present Simple · Present Continuous · Zero Conditional</h2><p>Use the form that fits the restaurant situation.</p></div><span class="tag gold">REFERENCE</span></div>' + grammarInfographicHTML() + '</section>';
    }
    var i = Math.min(l.grammarStep, GRAMMAR.length - 1);
    var q = GRAMMAR[i];
    var answered = l.grammarAnswers[i] !== undefined;
    var options = q.options.map(function (x, n) {
      return '<button class="lab-option ' + (answered && l.grammarAnswers[i] === n ? "selected" : "") + '" data-action="lab-grammar-answer" data-index="' + i + '" data-choice="' + n + '"><span>' + String.fromCharCode(65 + n) + '</span><b>' + esc(x) + '</b></button>';
    }).join("");
    var progress = Math.min(GRAMMAR.length, Object.keys(l.grammarAnswers).length);
    return '<section class="lab-panel lab-grammar-practice"><div class="lab-section-heading"><div><span class="eyebrow">GRAMMAR PRACTICE · 2 OF 2</span><h2>Apply the rule</h2><p>Choose the form that completes the sentence. You can review the map again at any time.</p></div><span class="tag gold">ITEM ' + Math.min(i + 1, GRAMMAR.length) + ' / ' + GRAMMAR.length + '</span></div><button class="btn ghost small lab-grammar-review" data-action="lab-grammar-back">← Review grammar map</button><div class="lab-task-card"><div class="lab-task-count">ITEM ' + Math.min(i + 1, GRAMMAR.length) + ' / ' + GRAMMAR.length + '</div><h3>' + esc(q.prompt) + '</h3><div class="lab-options-grid">' + options + '</div><p class="lab-soft-feedback">' + (answered ? "Response recorded. No answer key is shown." : "Choose the form that completes the sentence.") + '</p><div class="lab-task-actions"><button class="btn primary" data-action="lab-grammar-next" ' + (answered ? "" : "disabled") + '>' + (i === GRAMMAR.length - 1 ? "Finish grammar practice" : "Next item →") + '</button><span class="lab-inline-status">' + progress + ' responses saved</span></div></div><div class="lab-rule-foot">Rule for this item: ' + esc(q.note) + '</div></section>';
  }
  var CATERING_TEXT = "Catering is the provision of food and drink and it is divided into two basic sectors: commercial businesses, where the main aim is to make a profit, and non-commercial businesses (welfare), where the main aim is to provide a non-profit-making social service. Further differences between the two sectors include the fact that commercial catering is open to a general market and competes with other catering outlets, so it needs to balance food production costs, product quality and customer satisfaction. In contrast, welfare catering services are open to a limited market, usually contract outside suppliers and provide good catering at reduced prices. Commercial catering is usually found in hotels, restaurants, pubs, bars and cafés, but it can also be found in the transport industry in places such as railway stations, airports or motorway service stations and on trains, ships or aeroplanes. Catering at private events such as wedding receptions or public events including rock concerts or football matches is also considered commercial. Welfare catering ranges from providing food for workers at a subsidised price in factory or office block canteens to catering in hospitals, schools or prisons, where people pay nothing or very little for the service.";
  function readingHTML(l) {
    if (l.readingPage === 0) {
      return '<section class="lab-panel lab-reading-panel"><div class="lab-section-heading"><div><span class="eyebrow">READING · CASE BRIEFING · 1 OF 2</span><h2>Commercial and welfare catering</h2><p>Read the briefing, then continue to the comparison activity.</p></div><span class="tag gold">READING</span></div><div class="reading-layout"><article class="reading-passage"><div class="reading-passage-head"><span>THE TWO CATERING MODELS</span><b>Business · Welfare</b></div><p>' + esc(CATERING_TEXT) + '</p></article><aside class="reading-prompts"><b>Before you read</b><p>Where do people eat at work or school in your area? Do they pay the full price?</p><div class="reading-diagram"><span>COMMERCIAL</span><b>Profit + open market</b><i>↔</i><span>WELFARE</span><b>Social service + limited market</b></div></aside></div></section>';
    }
    var chips = READING_MATCH.slice().sort(function (a, b) { return a[0] > b[0] ? 1 : -1; }).map(function (x) {
      return '<button class="lab-match-chip lab-drag-source ' + (l.selected && l.selected.kind === "reading" && l.selected.item === x[0] ? "picked" : "") + '" draggable="true" data-kind="reading" data-item="' + x[0] + '" data-action="lab-pick" data-id="' + x[0] + '">' + esc(x[2]) + '</button>';
    }).join("");
    var slots = READING_MATCH.map(function (x) {
      var v = l.maps.reading && l.maps.reading[x[0]];
      return '<button class="lab-match-slot lab-drop-target ' + (v ? "filled" : "") + '" data-kind="reading" data-slot="' + x[0] + '" data-action="lab-slot"><small>' + esc(x[1]) + '</small><b>' + (v ? esc(READING_MATCH.find(function (r) { return r[0] === v; })[2]) : "Choose the matching statement") + '</b></button>';
    }).join("");
    return '<section class="lab-panel lab-reading-panel"><div class="lab-section-heading"><div><span class="eyebrow">READING · COMPARISON · 2 OF 2</span><h2>Match the catering models</h2><p>Drag each statement to its description, or select the statement and its destination.</p></div><span class="tag gold">PRACTICE</span></div><div class="reading-compare-diagram"><div><b>COMMERCIAL</b><span>Profit · open market · customer satisfaction</span></div><i>VS</i><div><b>WELFARE</b><span>Social service · limited market · subsidised prices</span></div></div><div class="lab-match-layout reading-match"><div class="lab-match-chips">' + chips + '</div><div class="lab-match-slots">' + slots + '</div></div><div class="lab-task-actions"><button class="btn ghost" data-action="lab-reading-back">← Back to briefing</button><button class="btn primary" data-action="lab-reading-check">Check comparison</button><span class="lab-inline-status">' + (l.done.reading ? savedLabResult(l, "reading", "matches") : "You can retry; mistakes do not lock the case.") + '</span></div></section>';
  }
  function audioTabs(l) {
    var tabs = [["102", "1.02 · Hotel review"], ["104", "1.04 · Hotel check-in"], ["106", "1.06 · Restaurant booking"]];
    return '<div class="lab-audio-tabs">' + tabs.map(function (x) {
      return '<button class="lab-audio-tab ' + (l.track === x[0] ? "active" : "") + '" data-action="lab-track" data-id="' + x[0] + '">' + x[1] + (l.done["track" + x[0]] ? " ✓" : "") + '</button>';
    }).join("") + '</div>';
  }
  function transcriptHTML(l, track, text) {
    return '<div class="lab-transcript"><button class="btn ghost small" data-action="lab-transcript" data-id="' + track + '">' + (l.transcriptOpen[track] ? "Hide transcript ▲" : "Show transcript ▼") + '</button>' + (l.transcriptOpen[track] ? '<pre>' + esc(text) + '</pre>' : "") + '</div>';
  }
  var TRANSCRIPT_102 = "Now let me see... What are you reviewing? Accommodation? Catering? Entertainment? Other (please specify)? Accommodation. Enter the name of the company and its location. It’s the Plaza Hotel and that’s in West London. Purpose of visit? Not business but pleasure. OK. Rating. This part looks a bit complicated. Oh, I see. It’s one star for terrible, two stars for poor, three stars for OK, four stars for good and five stars for excellent. That’s actually easy enough. So rate the following things by shading the appropriate number of stars. Service. I suppose that means the hotel staff. Well, I think they are very friendly and helpful but a bit slow, so I think I’d say good for service. What’s next? Cost. Well, it’s a very nice hotel and the rooms are on special offer, so excellent for cost. Facilities. The rooms don’t have internet Wi-Fi access and the gym is very small and overcrowded, so I think the facilities are just OK. What’s the last category? Quality. The general quality of the hotel and the rooms is good. Everything is clean and tidy. Big question: would you recommend it to your friends and family? Maybe. Not having Wi-Fi access is a bit of a problem. Click here to submit your review. Good!";
  var TRANSCRIPT_104 = "Receptionist: Good afternoon, Sir. Can I help you?\nCustomer: Yes, I’d like to check in, please.\nReceptionist: What’s your name, Sir?\nCustomer: It’s Mr Norris.\nReceptionist: Could you spell your surname for me, please?\nCustomer: N-O-R-R-I-S.\nReceptionist: Oh yes. Lee Norris. Could you just confirm your address, please, Sir?\nCustomer: It’s 16 Orchard Road. That’s Oxford, UK.\nReceptionist: Do you know the postcode?\nCustomer: Yes, I do. It’s O-X-3-2-J-F.\nReceptionist: And your contact numbers, please, Sir?\nCustomer: My mobile number is 07983 560891 and my home number is 01865 364297.\nReceptionist: Do you have an email address, Mr Norris?\nCustomer: Yes, it’s leenorris@yahoo.co.uk.\nReceptionist: Thank you. And you’ve booked a double room, single occupancy with a bath.\nCustomer: That’s correct.\nReceptionist: And you booked full board.\nCustomer: No, just half board.\nReceptionist: Half board. OK, so you’re staying with us for a total of three nights from 20th September until 23rd September.\nCustomer: Yes, that’s right.\nReceptionist: How would you like to pay, Mr Norris?\nCustomer: By Visa card.\nReceptionist: OK. Just sign the bottom here for me, Sir. You’re in room 214 on the second floor.\nCustomer: Thank you.\nReceptionist: Enjoy your stay with us!";
  var TRANSCRIPT_106 = "Waiter: Good afternoon, Grissino Restaurant. (1) Can I help you?\nMrs Taylor: Yes. You can. (2) I’d like to reserve a table, please.\nWaiter: (3) Certainly, Madam. For what day, please?\nMrs Taylor: For today.\nWaiter: OK, so that’s the 9th. And what time?\nMrs Taylor: Half past nine, please.\nWaiter: And (4) for how many people?\nMrs Taylor: Just two.\nWaiter: (5) Can I have your name, please?\nMrs Taylor: Mrs Taylor.\nWaiter: Could you spell that, please, Madam?\nMrs Taylor: Yes, it’s T-A-Y-L-O-R.\nWaiter: Thank you. So, that’s a table for two at nine-thirty this evening. Thank you very much, Mrs Taylor. (6) See you this evening.\nMrs Taylor: Lovely. Goodbye.";
  function stars(name, max, selected) {
    var arr = [];
    for (var i = 1; i <= max; i++) arr.push('<button type="button" class="lab-star ' + (Number(selected) >= i ? "on" : "") + '" data-action="lab-form-choice" data-track="102" data-field="' + name + '" data-value="' + i + '" aria-label="' + i + ' stars">★</button>');
    return '<span class="lab-stars">' + arr.join("") + '</span>';
  }
  function choiceRow(track, name, options, current) {
    return '<div class="lab-choice-row"><b>' + esc(name) + '</b><div>' + options.map(function (x) {
      return '<button type="button" class="lab-choice-chip ' + (current === x[0] ? "active" : "") + '" data-action="lab-form-choice" data-track="' + track + '" data-field="' + x[1] + '" data-value="' + esc(x[0]) + '">' + esc(x[0]) + '</button>';
    }).join("") + '</div></div>';
  }
  function listen102(l) {
    var form = l.forms["102"] || {}, tf = l.tf["102"] || {};
    var statements = TRUE_FALSE.map(function (x, i) {
      return '<div class="lab-tf-row"><span><b>' + (i + 1) + '.</b> ' + esc(x[0]) + '</span><div><button class="lab-tf ' + (tf[i] === "T" ? "active" : "") + '" data-action="lab-tf" data-index="' + i + '" data-value="T">True</button><button class="lab-tf ' + (tf[i] === "F" ? "active" : "") + '" data-action="lab-tf" data-index="' + i + '" data-value="F">False</button></div></div>';
    }).join("");
    var ratingRows = [["service", "Service"], ["cost", "Cost"], ["facilities", "Facilities"], ["quality", "Quality"]].map(function (x) {
      return '<div class="lab-rating-row"><b>' + x[1] + '</b>' + stars(x[0], 5, form[x[0]]) + '</div>';
    }).join("");
    var formHTML = '<div class="lab-review-form"><h3>Guest review form</h3><p>Listen and complete the review. Ratings: 1 terrible · 2 poor · 3 OK · 4 good · 5 excellent.</p>' + choiceRow("102", "What is being reviewed?", [["Accommodation", "reviewType"], ["Catering", "reviewType"], ["Entertainment", "reviewType"], ["Other", "reviewType"]], form.reviewType) + '<div class="lab-form-grid"><label>Company / venue<input data-lab-field="venue" data-track="102" value="' + esc(form.venue || "") + '" placeholder="Type what you hear"></label><label>Location<input data-lab-field="location" data-track="102" value="' + esc(form.location || "") + '" placeholder="Type what you hear"></label></div>' + choiceRow("102", "Purpose of visit", [["Business", "purpose"], ["Pleasure", "purpose"]], form.purpose) + '<div class="lab-ratings">' + ratingRows + '</div>' + choiceRow("102", "Would you recommend it?", [["Yes", "recommend"], ["No", "recommend"], ["Maybe", "recommend"]], form.recommend) + '</div>';
    var practice = l.listen102Page === 1;
    var task = practice ? '<div class="lab-tf-list"><h3>Listen again · True or False</h3>' + statements + '</div>' + transcriptHTML(l, "102", TRANSCRIPT_102) : formHTML;
    var actions = practice ? '<div class="lab-task-actions"><button class="btn ghost" data-action="lab-listen102-back">← Back to review form</button><button class="btn primary" data-action="lab-check-track" data-id="102">Save track 1.02</button><span class="lab-inline-status">' + (l.done.track102 ? savedLabResult(l, "track102", "listening points") : "Complete what you can; no pass mark is required.") + '</span></div>' : '<div class="lab-task-actions"><span class="lab-inline-status">FORM · STEP 1 OF 2</span><button class="btn primary" data-action="lab-listen102-next">Continue to True / False →</button></div>';
    return '<section class="lab-panel lab-listen102-panel"><div class="lab-section-heading"><div><span class="eyebrow">LISTENING · GUEST REVIEW</span><h2>Listening 1.02 · Complete a guest review</h2><p>Listen to the original track. Complete the form, then check eight statements.</p></div><span class="tag gold">AUDIO 1.02</span></div><audio class="lab-audio-player" controls preload="metadata" src="assets/audio/module-1-track-02.mp3">Your browser does not support this audio file.</audio>' + task + actions + '</section>';
  }
  function listen104(l) {
    var form = l.forms["104"] || {};
    var inputs = HOTEL_FORM.map(function (x) {
      return '<label>' + esc(x[1]) + '<input data-lab-field="' + x[0] + '" data-track="104" value="' + esc(form[x[0]] || "") + '" placeholder="Listen and complete"></label>';
    }).join("");
    return '<section class="lab-panel"><div class="lab-section-heading"><div><span class="eyebrow">LISTENING · HOTEL CHECK-IN</span><h2>Listening 1.04 · Hotel check-in</h2><p>Listen to a guest checking in at the InterContinental Paris. Complete the registration form using the details you hear.</p></div><span class="tag gold">AUDIO 1.04</span></div><audio class="lab-audio-player" controls preload="metadata" src="assets/audio/module-1-track-04.mp3">Your browser does not support this audio file.</audio><div class="lab-hotel-form"><div class="lab-form-title">HOTEL INTERCONTINENTAL · PARIS</div><div class="lab-hotel-fields">' + inputs + '</div></div>' + transcriptHTML(l, "104", TRANSCRIPT_104) + '<div class="lab-task-actions"><button class="btn primary" data-action="lab-check-track" data-id="104">Save registration form</button><span class="lab-inline-status">' + (l.done.track104 ? (savedLabResult(l, "track104", "form fields matched")) : "The form saves partial work; mistakes do not block the case.") + '</span></div></section>';
  }
  function listen106(l) {
    var phrases = WRITING_PHRASES.map(function (x) {
      return '<button class="lab-phrase-chip lab-drag-source ' + (l.selected && l.selected.kind === "phrase" && l.selected.item === x[0] ? "picked" : "") + '" draggable="true" data-kind="phrase" data-item="' + x[0] + '" data-action="lab-pick" data-id="' + x[0] + '">' + esc(x[1]) + '</button>';
    }).join("");
    var map = l.phrases["106"] || {};
    var slotItems = [
      ["1", "Opening · waiter"], ["2", "Booking request · guest"], ["3", "Polite follow-up · waiter"],
      ["4", "Party size · waiter"], ["5", "Guest name · waiter"], ["6", "Closing · waiter"]
    ].map(function (x) {
      return '<button class="lab-phrase-slot lab-drop-target ' + (map[x[0]] ? "filled" : "") + '" data-kind="phrase" data-slot="' + x[0] + '" data-action="lab-phrase-slot"><small>' + x[0] + ' · ' + x[1] + '</small><b>' + (map[x[0]] ? esc(WRITING_PHRASES.find(function (p) { return p[0] === map[x[0]]; })[1]) : "Drop or select a phrase") + '</b></button>';
    }).join("");
    return '<section class="lab-panel"><div class="lab-section-heading"><div><span class="eyebrow">LISTENING · RESTAURANT BOOKING</span><h2>Listening 1.06 · Mrs Taylor calls Grissino</h2><p>Use the phrase bank to restore the telephone conversation.</p></div><span class="tag gold">AUDIO 1.06</span></div><audio class="lab-audio-player" controls preload="metadata" src="assets/audio/module-1-track-06.mp3">Your browser does not support this audio file.</audio><div class="lab-phrase-work"><div class="lab-phrase-bank"><h3>Phrase bank</h3>' + phrases + '</div><div class="lab-phrase-targets"><h3>Complete the dialogue</h3>' + slotItems + '</div></div>' + transcriptHTML(l, "106", TRANSCRIPT_106) + '<div class="lab-task-actions"><button class="btn primary" data-action="lab-check-track" data-id="106">Check dialogue</button><span class="lab-inline-status">' + (l.done.track106 ? (savedLabResult(l, "track106", "phrases in place")) : "You can attempt every gap; mistakes do not block progress.") + '</span></div></section>';
  }
  function listeningHTML(l) {
    var body = l.track === "102" ? listen102(l) : l.track === "104" ? listen104(l) : listen106(l);
    var completed = ["track102", "track104", "track106"].filter(function (x) { return !!l.done[x]; }).length;
    return '<section class="lab-listening-page">' + audioTabs(l) + '<div class="lab-audio-progress"><span>LISTENING PRACTICE · ' + completed + ' / 3 TRACKS ATTEMPTED</span><span>Original English audio</span></div>' + body + '</section>';
  }
  function videoHTML(l) {
    return '<section class="lab-panel lab-video-panel"><div class="lab-section-heading"><div><span class="eyebrow">CASE 01 · RESTAURANT CONCEPT</span><h2>Jamie’s Italian London · Opening a restaurant</h2><p>Connect the story to the choices you will make for your own restaurant.</p></div><span class="tag">OPTIONAL VIDEO</span></div><div class="lab-video-content"><div class="lab-video-media"><div class="lab-video-frame"><iframe src="https://vk.ru/video_ext.php?oid=-230647050&amp;id=456241278&amp;hash=f0e84dafdefcc169" title="Jamie’s Italian London | Opening a restaurant in London" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div><div class="lab-video-fallback"><span>If the embedded player is blocked, open the original video.</span><a class="btn ghost small" href="https://vk.ru/video_ext.php?oid=-230647050&amp;id=456241278&amp;hash=f0e84dafdefcc169" target="_blank" rel="noopener">Open video ↗</a></div></div><div class="lab-video-notes"><div class="lab-note-grid"><label>Before viewing · What makes a restaurant concept easy to recognise?<textarea data-lab-field="videoBefore" data-track="video" placeholder="Write a short prediction in English.">' + esc((l.forms.video || {}).videoBefore || "") + '</textarea></label><label>While viewing · Note one decision about the restaurant or its location.<textarea data-lab-field="videoDuring" data-track="video" placeholder="Write one detail you noticed.">' + esc((l.forms.video || {}).videoDuring || "") + '</textarea></label><label>After viewing · What would you keep or adapt?<textarea data-lab-field="videoAfter" data-track="video" placeholder="Write one idea and explain why.">' + esc((l.forms.video || {}).videoAfter || "") + '</textarea></label></div><div class="lab-task-actions"><button class="btn primary" data-action="lab-video-save">Save viewing notes</button><span class="lab-inline-status">' + (l.done.video ? "Your reflection is saved. This video is optional." : "Optional · the other sections stay available.") + '</span></div></div></div></section>';
  }
  function writingHTML(l) {
    var phrases = WRITING_PHRASES.map(function (x) {
      return '<button class="lab-phrase-chip lab-drag-source ' + (l.selected && l.selected.kind === "writing" && l.selected.item === x[0] ? "picked" : "") + '" draggable="true" data-kind="writing" data-item="' + x[0] + '" data-action="lab-pick" data-id="' + x[0] + '">' + esc(x[1]) + '</button>';
    }).join("");
    var map = l.phrases.email || {};
    var slotItems = WRITING_ORDER.map(function (x, i) {
      var text = map[String(i + 1)] ? WRITING_PHRASES.find(function (p) { return p[0] === map[String(i + 1)]; })[1] : "Drop a phrase here";
      return '<button class="lab-phrase-slot lab-drop-target ' + (map[String(i + 1)] ? "filled" : "") + '" data-kind="writing" data-slot="' + (i + 1) + '" data-action="lab-email-slot"><small>EMAIL LINE ' + (i + 1) + '</small><b>' + esc(text) + '</b></button>';
    }).join("");
    return '<section class="lab-panel"><div class="lab-section-heading"><div><span class="eyebrow">WRITING · SUPPLIER EMAIL</span><h2>Put the email in a professional order</h2><p>You are the restaurant manager. Arrange the phrases into a 35–45 word email asking a supplier about the SLA and delivery schedule.</p></div><span class="tag gold">DRAG TO ORDER</span></div><div class="email-brief"><b>From Mara · Restaurant manager</b><p>We are comparing suppliers before the opening order. Ask about service-level commitments, delivery days and costs in a polite, concise email.</p></div><div class="lab-phrase-work"><div class="lab-phrase-bank"><h3>Phrase bank</h3>' + phrases + '</div><div class="lab-phrase-targets"><h3>Email draft</h3>' + slotItems + '</div></div><div class="lab-task-actions"><button class="btn primary" data-action="lab-writing-check">Check email order</button><span class="lab-inline-status">' + (l.done.writing ? (savedLabResult(l, "writing", "criteria met")) : "Drag, or click a phrase and then an email line. The meaning stays yours.") + '</span></div></section>';
  }
  function tabBody(l) {
    if (l.activeTab === "vocabulary") return vocabularyHTML(l);
    if (l.activeTab === "grammar") return grammarHTML(l);
    if (l.activeTab === "reading") return readingHTML(l);
    if (l.activeTab === "listening") return listeningHTML(l);
    if (l.activeTab === "video") return videoHTML(l);
    return writingHTML(l);
  }
  function languageLabScreen() {
    var l = state();
    var requiredTabs = ["vocabulary", "grammar", "reading", "listening", "writing"];
    var done = requiredTabs.every(function (x) { return !!l.done[x]; });
    var score = Object.keys(l.results).reduce(function (n, k) { return n + (Number(l.results[k].score) || 0); }, 0);
    var max = Object.keys(l.results).reduce(function (n, k) { return n + (Number(l.results[k].total) || 0); }, 0);
    var nextPracticalView = firstIncompletePracticalView();
    var nextPracticalLabel = nextPracticalView === 2 ? "restaurant concept" : "restaurant simulation";
    var order = ["vocabulary", "grammar", "reading", "listening", "video", "writing"];
    var labels = { vocabulary: "Vocabulary", grammar: "Grammar", reading: "Reading", listening: "Listening", video: "Video", writing: "Writing" };
    var tabIndex = Math.max(0, order.indexOf(l.activeTab)), nextTab = order[Math.min(order.length - 1, tabIndex + 1)];
    var internalReadingNext = l.activeTab === "reading" && l.readingPage === 0;
    var internalGrammarNext = l.activeTab === "grammar" && l.grammarPage === 0;
    var finishScreen = l.activeTab === "writing";
    var nextAction = internalReadingNext ? "lab-reading-next" : internalGrammarNext ? "lab-grammar-open-practice" : finishScreen ? "lab-finish" : "lab-continue-tab";
    var nextText = internalReadingNext ? "Continue to comparison →" : internalGrammarNext ? "Continue to grammar practice →" :
      finishScreen ? (done ? "Complete Language Lab & enter the restaurant →" : "Complete required activities to enter the restaurant") :
      l.activeTab === "video" ? "Skip optional video · continue to Writing →" : "Continue to " + labels[nextTab] + " →";
    app.innerHTML = shellTop() + '<main class="language-lab-shell"><div class="lab-head"><div><button class="back-link" data-action="gsq-case-workspace">← CASE 01 WORKSPACE</button><span class="eyebrow">CHAPTER 1 · THE WORLD OF HOSPITALITY</span><h1>Professional English <em>Language Lab</em></h1><p>Work through the learning screens in order. You can move on at any time; mistakes do not lock you out.</p></div><div class="lab-score-card"><span>LANGUAGE XP</span><b>' + score + (max ? " / " + max : "") + '</b><small>' + labRequiredCount(l) + ' / 5 activities attempted</small></div></div><nav class="lab-tabs" aria-label="Language Lab sections">' + tabsHTML(l) + '</nav><div class="lab-body">' + tabBody(l) + '</div><footer class="lab-footer"><div class="lab-footer-progress"><span class="eyebrow">REQUIRED ACTIVITY PROGRESS</span><div class="lab-route-checklist" aria-label="Required activities progress">' + labRouteChecklist(l) + '</div></div><div class="lab-footer-bottom"><button class="btn ghost" data-action="gsq-case-workspace">Save &amp; return to case</button><span class="lab-screen-count">SCREEN ' + (tabIndex + 1) + ' OF 6</span><button class="btn primary" data-action="' + nextAction + '"' + (finishScreen && !done ? " disabled" : "") + '>' + esc(nextText) + '</button></div></footer></main>';
  }
  function markWords(ids) {
    var l = state();
    ids.forEach(function (id) { if (l.unlockedWords.indexOf(id) < 0) l.unlockedWords.push(id); });
  }
  function saveResult(key, score, total, xp, markDone) {
    var l = state();
    var first = !l.results[key];
    l.results[key] = { score: score, total: total, attempted: true };
    if (markDone) l.done[markDone] = true;
    if (first && xp) award(Math.max(2, Math.round(xp * (0.25 + 0.75 * (total ? score / total : 0)))));
    if (first && score > 0) S.metrics.language = clamp((S.metrics.language || 50) + Math.min(4, score));
    save();
  }
  function moveLab(area, slot, item) {
    var l = state();
    l.maps[area] = l.maps[area] || {};
    if (slot) {
      l.maps[area][slot] = item;
      l.selected = null;
    } else {
      l.selected = { kind: area, item: item };
    }
    save();
    window.render();
  }
  function placePhrase(area, slot, item) {
    var l = state();
    l.phrases[area] = l.phrases[area] || {};
    l.phrases[area][String(slot)] = item;
    l.selected = null;
    save();
    window.render();
  }
  function textInputValue(name, track) {
    var f = state().forms[track] || {};
    return f[name] || "";
  }
  function completeLab() {
    var l = state();
    var grantAdded = !l.grantAwarded;
    var required = ["vocabulary", "grammar", "reading", "listening", "writing"];
    if (!required.every(function (x) { return !!l.done[x]; })) {
      toast("Save each required Language Lab activity to continue. Incorrect answers do not block you.", "error");
      return;
    }
    S.academy.languagePassed[1] = true;
    if (grantAdded) {
      addFunds(80000, "Professional English Lab · opening grant", "grant");
      l.grantAwarded = true;
      if (!S.badges.some(function (b) { return b.id === "language-foundation"; })) S.badges.push({ id: "language-foundation", label: "Language Foundation" });
      award(20);
      S.actionNotes.unshift("Case 01 Language Lab completed; an $80,000 opening grant was added to the shared restaurant budget.");
    }
    S.academy.activeCase = 1;
    S.academy.case1PracticalStarted = true;
    S.view = firstIncompletePracticalView();
    save();
    toast(grantAdded ? "Language Lab complete. The $80,000 opening grant is in the ledger. The Case 01 simulation starts now." : "Language Lab complete. Your opening grant is already in the ledger. The Case 01 simulation starts now.", "good");
    window.render();
    window.scrollTo(0, 0);
  }
  function openCase(id) {
    var l = state();
    id = Number(id) || 1;
    if (id > 1 && S.academy.caseDone.indexOf(id - 1) < 0) {
      toast("Complete the previous case to unlock this chapter.", "error");
      return;
    }
    S.academy.activeCase = id;
    if (id === 1) {
      S.view = 19;
      save();
      window.render();
    } else {
      S.view = 19;
      save();
      renderBase();
    }
  }
  function gradeTrack102(l) {
    var f = l.forms["102"] || {}, tf = l.tf["102"] || {}, score = 0, total = 17;
    if (f.reviewType === "Accommodation") score++;
    if (cleanText(f.venue).indexOf("plaza hotel") >= 0) score++;
    if (cleanText(f.location).indexOf("west london") >= 0) score++;
    if (f.purpose === "Pleasure") score++;
    [["service", "4"], ["cost", "5"], ["facilities", "3"], ["quality", "4"]].forEach(function (x) { if (String(f[x[0]]) === x[1]) score++; });
    if (f.recommend === "Maybe") score++;
    TRUE_FALSE.forEach(function (x, i) { if (tf[i] === x[1]) score++; });
    return { score: score, total: total };
  }
  function gradeTrack104(l) {
    var f = l.forms["104"] || {}, score = 0;
    HOTEL_FORM.forEach(function (x) {
      var expected = cleanText(x[2]), actual = cleanText(f[x[0]]);
      if (actual && (actual === expected || actual.indexOf(expected) >= 0 || expected.indexOf(actual) === 0)) score++;
    });
    return { score: score, total: HOTEL_FORM.length };
  }
  function gradeTrack106(l) {
    var map = l.phrases["106"] || {}, score = 0;
    WRITING_ORDER.forEach(function (x, i) { if (map[String(i + 1)] === x) score++; });
    return { score: score, total: WRITING_ORDER.length };
  }
  function handleCustom(b) {
    if (!b || !b.dataset) return false;
    var a = b.dataset.action, l = state();
    if (a === "login") {
      var name = document.getElementById("playerName");
      if (!name || !name.value.trim()) { toast("Enter your name to begin.", "error"); name && name.focus(); return true; }
      S.name = name.value.trim().slice(0, 40);
      S.view = 23;
      save();
      window.render();
      return true;
    }
    if (a === "gsq-select-founder") {
      S.owner = b.dataset.id;
      S.academy.founderChosen = true;
      S.actionNotes.unshift("Founder perspective selected: " + ((OWNERS.find(function (x) { return x.id === S.owner; }) || {}).name || S.owner));
      save(); window.render(); return true;
    }
    if (a === "gsq-founder-continue") {
      if (!S.owner) { toast("Choose a founder perspective first.", "error"); return true; }
      S.view = 24; save(); window.render(); return true;
    }
    if (a === "gsq-go-cases" || a === "academy-hub") { S.view = 24; save(); window.render(); return true; }
    if (a === "gsq-case-workspace") { S.academy.activeCase = 1; S.view = 19; save(); window.render(); return true; }
    if (a === "gsq-open-case") { openCase(b.dataset.id); return true; }
    if (a === "case-open" && Number(b.dataset.id) === 1) { openCase(1); return true; }
    if (a === "case-review" && Number(b.dataset.id || 1) === 1 && !caseOnePracticalComplete()) {
      S.academy.activeCase = 1;
      S.view = S.academy.languagePassed[1] ? firstIncompletePracticalView() : 21;
      save(); window.render(); window.scrollTo(0, 0); return true;
    }
    if (a === "gsq-open-lab" || (a === "case-launch" && b.dataset.target === "language" && Number(b.dataset.case) === 1)) {
      S.academy.activeCase = 1; S.view = 21; save(); window.render(); return true;
    }
    if (a === "gsq-start-practical") {
      if (!S.academy.languagePassed[1]) { toast("Complete the required Language Lab activities first.", "error"); return true; }
      S.academy.activeCase = 1; S.academy.case1PracticalStarted = true; S.view = firstIncompletePracticalView(); save(); window.render(); window.scrollTo(0, 0); return true;
    }
    if (a === "lab-tab") { l.activeTab = b.dataset.id; l.selected = null; save(); window.render(); return true; }
    if (a === "lab-continue-tab" || a === "lab-previous-tab") {
      var tabOrder = ["vocabulary", "grammar", "reading", "listening", "video", "writing"];
      var currentTabIndex = Math.max(0, tabOrder.indexOf(l.activeTab));
      var tabDelta = a === "lab-previous-tab" ? -1 : 1;
      l.activeTab = tabOrder[Math.max(0, Math.min(tabOrder.length - 1, currentTabIndex + tabDelta))];
      l.selected = null; save(); window.render(); window.scrollTo(0, 0); return true;
    }
    if (a === "lab-category") { l.flashcardCategory = b.dataset.id || "all"; l.flashcardIndex = 0; l.vocabMode = "cards"; save(); window.render(); return true; }
    if (a === "lab-vocab-mode") { l.vocabMode = b.dataset.id === "match" ? "match" : "cards"; l.selected = null; save(); window.render(); return true; }
    if (a === "lab-flashcard-step") {
      var cardCategory = l.flashcardCategory || "all";
      var cardWords = l.unlockedWords.filter(function (id) { return !!TERMS[id] && (cardCategory === "all" || TERM_CATEGORY[id] === cardCategory); });
      l.flashcardIndex = Math.max(0, Math.min(cardWords.length - 1, (Number(l.flashcardIndex) || 0) + (Number(b.dataset.step) || 0)));
      save(); window.render(); return true;
    }
    if (a === "lab-translation") { l.revealed[b.dataset.id] = !l.revealed[b.dataset.id]; save(); window.render(); return true; }
    if (a === "lab-word-review") { l.reviewWords = l.reviewWords || []; var wi = l.reviewWords.indexOf(b.dataset.id); if (wi < 0) l.reviewWords.push(b.dataset.id); else l.reviewWords.splice(wi, 1); save(); window.render(); return true; }
    if (a === "lab-pick") { moveLab(b.dataset.kind, null, b.dataset.id); return true; }
    if (a === "lab-slot") {
      if (!l.selected || l.selected.kind !== b.dataset.kind) { toast("Choose a matching word first.", "error"); return true; }
      moveLab(b.dataset.kind, b.dataset.slot, l.selected.item); return true;
    }
    if (a === "lab-vocab-check") {
      var vm = l.maps.vocab || {}, vs = 0;
      VOCAB_MATCH.forEach(function (x) { if (vm[x[0]] === x[0]) vs++; });
      saveResult("vocabulary", vs, VOCAB_MATCH.length, 8, "vocabulary");
      markWords(["subsidised", "canteen"]);
      window.render(); return true;
    }
    if (a === "lab-grammar-answer") {
      var qi = Number(b.dataset.index), choice = Number(b.dataset.choice);
      if (l.grammarAnswers[qi] === undefined) {
        l.grammarAnswers[qi] = choice;
        l.grammarCorrect = l.grammarCorrect || {};
        l.grammarCorrect[qi] = choice === GRAMMAR[qi].answer;
        if (l.grammarCorrect[qi]) award(1);
        l.grammarStep = qi;
        if (Object.keys(l.grammarAnswers).length === GRAMMAR.length) l.done.grammar = true;
        l.results.grammar = { score: Object.values(l.grammarCorrect).filter(Boolean).length, total: GRAMMAR.length, attempted: true };
        save();
      }
      window.render(); return true;
    }
    if (a === "lab-grammar-open-practice") { l.grammarPage = 1; save(); window.render(); window.scrollTo(0, 0); return true; }
    if (a === "lab-grammar-back") { l.grammarPage = 0; save(); window.render(); window.scrollTo(0, 0); return true; }
    if (a === "lab-grammar-next") {
      if (l.grammarStep < GRAMMAR.length - 1) l.grammarStep++;
      else { l.done.grammar = true; }
      save(); window.render(); return true;
    }
    if (a === "lab-listen102-next") { l.listen102Page = 1; save(); window.render(); window.scrollTo(0, 0); return true; }
    if (a === "lab-listen102-back") { l.listen102Page = 0; save(); window.render(); window.scrollTo(0, 0); return true; }
    if (a === "lab-reading-next") { l.readingPage = 1; l.selected = null; save(); window.render(); window.scrollTo(0, 0); return true; }
    if (a === "lab-reading-back") { l.readingPage = 0; l.selected = null; save(); window.render(); window.scrollTo(0, 0); return true; }
    if (a === "lab-reading-check") {
      var rm = l.maps.reading || {}, rs = 0;
      READING_MATCH.forEach(function (x) { if (rm[x[0]] === x[0]) rs++; });
      saveResult("reading", rs, READING_MATCH.length, 10, "reading");
      markWords(["subsidised", "canteen", "provision", "welfare", "profit", "commercial"]);
      window.render(); return true;
    }
    if (a === "lab-track") { l.track = b.dataset.id; l.selected = null; save(); window.render(); return true; }
    if (a === "lab-transcript") { l.transcriptOpen[b.dataset.id] = !l.transcriptOpen[b.dataset.id]; save(); window.render(); return true; }
    if (a === "lab-form-choice") {
      var t = b.dataset.track, f = l.forms[t] || {};
      f[b.dataset.field] = b.dataset.value;
      l.forms[t] = f; save(); window.render(); return true;
    }
    if (a === "lab-tf") {
      l.tf["102"] = l.tf["102"] || {};
      l.tf["102"][b.dataset.index] = b.dataset.value;
      save(); window.render(); return true;
    }
    if (a === "lab-check-track") {
      var track = b.dataset.id, result;
      if (track === "102") { result = gradeTrack102(l); saveResult("track102", result.score, result.total, 10, "track102"); markWords(["rating", "facilities"]); }
      if (track === "104") { result = gradeTrack104(l); saveResult("track104", result.score, result.total, 10, "track104"); markWords(["checkin", "postcode", "fullboard"]); }
      if (track === "106") { result = gradeTrack106(l); saveResult("track106", result.score, result.total, 8, "track106"); markWords(["booking", "reserve", "reception"]); }
      l.done.listening = !!(l.done.track102 && l.done.track104 && l.done.track106);
      window.render(); return true;
    }
    if (a === "lab-phrase-slot" || a === "lab-email-slot") {
      if (!l.selected || l.selected.kind !== (a === "lab-email-slot" ? "writing" : "phrase")) { toast("Choose a phrase first.", "error"); return true; }
      placePhrase(a === "lab-email-slot" ? "email" : "106", b.dataset.slot, l.selected.item); return true;
    }
    if (a === "lab-writing-check") {
      var em = l.phrases.email || {}, es = 0;
      WRITING_ORDER.forEach(function (x, i) { if (em[String(i + 1)] === x) es++; });
      var criteria = (es === 7 ? 1 : 0) + (em["2"] === "p2" && em["3"] === "p3" && em["4"] === "p4" ? 1 : 0);
      saveResult("writing", Math.min(2, criteria), 2, 10, "writing");
      window.render(); return true;
    }
    if (a === "lab-video-save") {
      var vf = l.forms.video || {};
      var filled = ["videoBefore", "videoDuring", "videoAfter"].filter(function (x) { return String(vf[x] || "").trim().length >= 8; }).length;
      saveResult("video", filled, 3, 5, "video");
      window.render(); return true;
    }
    if (a === "case-complete" && Number(b.dataset.id) === 1) {
      var ready = caseOneChecks().every(function (x) { return x[1]; });
      if (ready) {
        S.academy.case1Rewards = S.academy.case1Rewards || {};
        if (!S.academy.case1Rewards.teamBadge) {
          S.academy.case1Rewards.teamBadge = true;
          if (!S.badges.some(function (x) { return x.id === "opening-team"; })) S.badges.push({ id: "opening-team", label: "Opening Team" });
        }
      }
      var result = actionBase(b);
      if (ready && S.academy.caseDone.indexOf(1) >= 0) toast("Case 01 is complete. Case 02 is now available.", "good");
      return result;
    }
    if (a === "academy-new-game") {
      var resetResult = actionBase(b);
      S.academy = S.academy || {};
      S.academy.caseFlowVersion = 53;
      S.academy.caseFlowResetPending = false;
      save();
      return resetResult;
    }
    if (a === "lab-finish") { completeLab(); return true; }
    return false;
  }
  function attachLabRibbon() {
    if (!S.academy || !S.academy.activeCase || S.academy.activeCase !== 1 || S.view < 1 || S.view > 17) return;
    var ribbon = document.querySelector(".academy-return-ribbon");
    if (!ribbon || ribbon.querySelector('[data-action="gsq-open-lab"]')) return;
    var buttons = ribbon.querySelector("div");
    if (buttons) {
      buttons.insertAdjacentHTML("afterbegin", '<button class="btn ghost small" data-action="gsq-open-lab">LANGUAGE LAB</button>');
      var reviewButton = buttons.querySelector('[data-action="case-review"]');
      if (reviewButton && !caseOnePracticalComplete()) {
        reviewButton.disabled = true;
        reviewButton.textContent = "RESULTS AFTER CASE";
        reviewButton.title = "Complete the restaurant stations before opening the case report.";
      }
    }
  }
  if (app && !app.dataset.gsqLabListeners) {
    app.dataset.gsqLabListeners = "1";
    app.addEventListener("input", function (ev) {
      var el = ev.target;
      if (!el || !el.dataset || !el.dataset.labField) return;
      var l = state(), key = el.dataset.track, form = l.forms[key] || {};
      form[el.dataset.labField] = el.value;
      l.forms[key] = form;
      save();
    });
    app.addEventListener("dragstart", function (ev) {
      var source = ev.target.closest(".lab-drag-source");
      if (!source || !ev.dataTransfer) return;
      ev.dataTransfer.setData("text/plain", JSON.stringify({ kind: source.dataset.kind, item: source.dataset.item }));
      ev.dataTransfer.effectAllowed = "move";
    });
    app.addEventListener("dragover", function (ev) {
      if (ev.target.closest(".lab-drop-target")) { ev.preventDefault(); ev.dataTransfer.dropEffect = "move"; }
    });
    app.addEventListener("drop", function (ev) {
      var target = ev.target.closest(".lab-drop-target");
      if (!target || !ev.dataTransfer) return;
      ev.preventDefault();
      try {
        var data = JSON.parse(ev.dataTransfer.getData("text/plain"));
        if (target.dataset.kind !== data.kind) return;
        if (data.kind === "vocab" || data.kind === "reading") moveLab(data.kind, target.dataset.slot, data.item);
        else if (data.kind === "phrase") placePhrase("106", target.dataset.slot, data.item);
        else if (data.kind === "writing") placePhrase("email", target.dataset.slot, data.item);
      } catch (_) {}
    });
  }
  window.render = function () {
    if (S.view === 23) return founderScreen();
    if (S.view === 24 || S.view === 18) return caseListScreen();
    if (S.view === 19 && Number(S.academy && S.academy.activeCase || 1) === 1) { caseOneScreen(); lockCaseReviewButtons(); return; }
    if (S.view === 21 && Number(S.academy && S.academy.activeCase || 1) === 1) return languageLabScreen();
    if (S.view === 22 && Number(S.academy && S.academy.activeCase || 1) === 1) return caseOneReview();
    var result = renderBase();
    attachLabRibbon();
    return result;
  };
  window.handleAction = function (button) {
    if (handleCustom(button)) return;
    return actionBase(button);
  };
  var boot = state();
  if (S.academy.caseFlowResetPending) {
    S.academy.caseFlowResetPending = false;
    save();
    if (typeof window.showStart === "function") window.showStart();
  }
  if (S.view === 18) S.view = S.owner ? 24 : 23;
  if (S.view === 1 && S.name && S.owner) S.view = 24;
  if (S.view === 19 && !S.academy.activeCase) S.academy.activeCase = 1;
  if (S.academy.case1RouteMigrationPending) {
    S.academy.case1RouteMigrationPending = false;
    save(); window.render(); window.scrollTo(0, 0);
  } else if (S.view === 23 || S.view === 24 || S.view === 19 || S.view === 21) window.render();
})();



