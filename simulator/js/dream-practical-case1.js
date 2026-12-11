/* Golden Service Quest · Case 01 practical deliverables
   Restores the archived Marketing Campaign and 14-part Business Plan stations. */
(function () {
  "use strict";
  var app = document.getElementById("app");
  var baseRender = window.render;
  var baseHandle = window.handleAction;
  var PLAN_SECTIONS = [
    ["executive","Executive Summary","Present the restaurant project, its purpose and the key decisions in this proposal."],
    ["concept","Business Concept and Format","Describe the foodservice concept, its format, distinctive features and value proposition."],
    ["market","Market Opportunity and Target Guests","Describe the opportunity and the guest group the concept is designed to serve."],
    ["venue","Premises and Location","Explain the premises choice, location, lease assumptions and suitability for the concept."],
    ["design","Premises Design and Layout","Describe the interior design, guest areas and planned use of the space."],
    ["resources","Start-up Resources and Budget","Explain the allocation for rent, raw materials, equipment, utensils, salaries, utilities and contingency."],
    ["funding","Funding and Grant Proposal","State the required development funding, intended use and rationale for the request."],
    ["outcomes","Implementation and Expected Outcomes","Outline the planned start-up steps and realistic outcomes. Separate estimates from guaranteed results."]
  ];  function practicalState() {
    S.academy = S.academy || {};
    S.academy.dreamPractical = S.academy.dreamPractical || { marketing: {}, plan: {} };
    var q = S.academy.dreamPractical;
    q.marketing = q.marketing || {};
    q.plan = q.plan || {};
    /* Clear the generic lead paragraph if an older build accidentally stored it as every section's answer. */
    var boilerplate = "Bring every decision together. Your concept, market, location, team, design and marketing campaign must form one coherent business proposal.";
    Object.keys(q.plan).forEach(function (key) {
      if (typeof q.plan[key] === "string" && q.plan[key].trim() === boilerplate) q.plan[key] = "";
    });
    return q;
  }
  function wordCount(value) {
    var text = String(value || "").trim();
    return text ? text.split(/\s+/).length : 0;
  }
  function shell(content) {
    var cash = (Number(S.funds) || 0) - (Number(S.spent) || 0);
    return '<header class="academy-topbar lab-topbar"><button class="academy-brand" data-action="gsq-case-workspace"><span class="brand-mark">✦</span><span>GOLDEN SERVICE QUEST<small>PROFESSIONAL ENGLISH · RESTAURANT SIMULATION</small></span></button><div class="academy-topstats"><span>PLAYER <b>' + esc(S.name || "Guest") + '</b></span><span>CASH <b>' + money(cash) + '</b></span></div></header>' + content;
  }
  function marketingScreen() {
    var q = practicalState(), m = q.marketing;
    var fields = [["problem","Problem · guest need"],["promise","Promise · value offered"],["proof","Proof · evidence"],["proposal","Proposal · action"],["message","Final advertisement in English"]];
    var form = fields.map(function (f) {
      return '<label class="dream-plan-field"><span>' + f[1] + '</span><textarea rows="' + (f[0] === "message" ? 4 : 2) + '" data-dream-marketing="' + f[0] + '" placeholder="Write in English...">' + esc(m[f[0]] || "") + '</textarea></label>';
    }).join("");
    return shell('<main class="dream-shell"><div class="dream-main"><button class="back-link" data-action="gsq-case-workspace">← CASE 01 WORKSPACE</button><span class="eyebrow">CASE 01 · STATION 09</span><h1>Restaurant Marketing</h1><p class="lede">Create a campaign using the four-step model: Problem → Promise → Proof → Proposal. Communicate the value of the offer, not only a discount.</p><div class="dream-marketing-form"><div class="dream-section-heading"><div><span class="eyebrow">CAMPAIGN BUILDER</span><h2>Build your message</h2></div><span class="tag gold">4-PART MODEL</span></div>' + form + '<div class="dream-marketing-budget"><label>Campaign cost (€)<input type="number" min="0" data-dream-marketing="cost" value="' + esc(m.cost || "") + '" placeholder="Enter campaign budget"></label><label>Expected additional guests<input type="number" min="0" data-dream-marketing="guests" value="' + esc(m.guests || "") + '" placeholder="Your model assumption"></label><label>Average spend per guest (€)<input type="number" min="0" step="0.01" data-dream-marketing="spend" value="' + esc(m.spend || "") + '" placeholder="Your model assumption"></label></div><div class="dream-marketing-actions"><button class="btn primary" data-action="dream-save-marketing">Save campaign</button></div>' + (q.marketingComplete ? '<div class="dream-feedback good">Campaign saved. Modelled gross sales: €' + (Number(m.guests || 0) * Number(m.spend || 0)).toFixed(2) + '. Modelled net after campaign cost: €' + (Number(m.guests || 0) * Number(m.spend || 0) - Number(m.cost || 0)).toFixed(2) + '. These are learner assumptions, not guaranteed revenue.</div>' : "") + '<div class="dream-bottom"><div><b>Campaign record</b><small>Available funds: ' + money(cash) + ' · Forecasts are model assumptions.</small></div><button class="btn primary" data-action="gsq-case-next" ' + (q.marketingComplete ? "" : "disabled") + '>Continue to Business Plan →</button></div></div></main>');
  }
  function businessPlanScreen() {
    var q = practicalState(), p = q.plan;
    var sections = PLAN_SECTIONS.map(function (x) {
      var value = p[x[0]] || "";
      return '<label class="dream-plan-field"><span>' + x[1] + '</span><small>' + x[2] + '</small><textarea rows="4" data-dream-plan="' + x[0] + '" placeholder="Develop this section in English...">' + esc(value) + '</textarea><em>' + wordCount(value) + ' words</em></label>';
    }).join("");
    var total = PLAN_SECTIONS.reduce(function (n, x) { return n + wordCount(p[x[0]]); }, 0);
    var completed = PLAN_SECTIONS.filter(function (x) { return wordCount(p[x[0]]) >= 20; }).length;
    return shell('<main class="dream-shell"><div class="dream-main"><button class="back-link" data-action="gsq-case-workspace">← CASE 01 WORKSPACE</button><span class="eyebrow">CASE 01 · FINAL PRODUCT</span><h1>The Business Plan</h1><p class="lede">Bring every decision together. Your concept, market, location, team, design and marketing campaign must form one coherent business proposal.</p><div class="dream-plan-summary"><div><span class="eyebrow">DOCUMENT PROGRESS</span><b>' + completed + ' / ' + PLAN_SECTIONS.length + ' sections</b></div><div><span class="eyebrow">TOTAL LENGTH</span><b>' + total + ' words</b></div><button class="btn ghost" data-action="dream-export-plan">Export draft ↓</button></div><div class="dream-plan-grid">' + sections + '</div><div class="dream-bottom"><div><b>Submission standard</b><small>Complete all 8 sections with at least 20 words each. Review accuracy and consistency before submission.</small></div><button class="btn primary" data-action="dream-submit-plan" ' + (completed === PLAN_SECTIONS.length ? "" : "disabled") + '>Submit Business Plan →</button></div>' + (q.businessPlanComplete ? '<div class="dream-feedback good">Business plan submitted and saved. The final product is linked to the decisions recorded in Case 01.</div>' : "") + '<div class="dream-bottom"><div><b>Case 01 route</b><small>Marketing campaign · Business plan · Case review</small></div><button class="btn primary" data-action="gsq-case-next" ' + (q.businessPlanComplete ? "" : "disabled") + '>Complete Case 01 →</button></div></div></main>');
  }
  function updatePlanProgress() {
    var q = practicalState(), p = q.plan;
    var total = PLAN_SECTIONS.reduce(function (n, x) { return n + wordCount(p[x[0]]); }, 0);
    var completed = PLAN_SECTIONS.filter(function (x) { return wordCount(p[x[0]]) >= 20; }).length;
    var summary = app.querySelector(".dream-plan-summary");
    if (summary) {
      var metrics = summary.querySelectorAll("div b");
      if (metrics[0]) metrics[0].textContent = completed + " / " + PLAN_SECTIONS.length + " sections";
      if (metrics[1]) metrics[1].textContent = total + " words";
    }
    app.querySelectorAll("[data-dream-plan]").forEach(function (field) {
      var count = field.parentElement.querySelector("em");
      if (count) count.textContent = wordCount(field.value) + " words";
    });
    var submit = app.querySelector('[data-action="dream-submit-plan"]');
    if (submit) submit.disabled = completed !== PLAN_SECTIONS.length;
  }
  app.addEventListener("input", function (event) {
    var el = event.target;
    if (!el || !el.dataset) return;
    var q = practicalState();
    if (el.dataset.dreamMarketing) { q.marketing[el.dataset.dreamMarketing] = el.value; q.marketingComplete = false; save(); }
    if (el.dataset.dreamPlan) { q.plan[el.dataset.dreamPlan] = el.value; q.businessPlanComplete = false; save(); updatePlanProgress(); }
  });
  window.render = function () {
    if (Number(S.view) === 25) { app.innerHTML = marketingScreen(); return; }
    if (Number(S.view) === 26) { app.innerHTML = businessPlanScreen(); return; }
    return baseRender.apply(this, arguments);
  };
  window.handleAction = function (button) {
    if (button && button.dataset) {
      var action = button.dataset.action, q = practicalState();
      if (action === "dream-save-marketing") {
        app.querySelectorAll("[data-dream-marketing]").forEach(function (el) { q.marketing[el.dataset.dreamMarketing] = el.value; });
        q.marketingComplete = ["problem","promise","proof","proposal","message"].every(function (key) { return String(q.marketing[key] || "").trim().length >= 15; }) && q.marketing.cost !== "" && Number(q.marketing.cost) >= 0 && q.marketing.guests !== "" && Number(q.marketing.guests) >= 0 && q.marketing.spend !== "" && Number(q.marketing.spend) >= 0;
        save(); window.render(); return true;
      }
      if (action === "dream-submit-plan") {
        app.querySelectorAll("[data-dream-plan]").forEach(function (el) { q.plan[el.dataset.dreamPlan] = el.value; });
        q.businessPlanComplete = PLAN_SECTIONS.every(function (x) { return wordCount(q.plan[x[0]]) >= 20; });
        save(); window.render(); return true;
      }
      if (action === "dream-export-plan") {
        app.querySelectorAll("[data-dream-plan]").forEach(function (el) { q.plan[el.dataset.dreamPlan] = el.value; });
        var text = "DREAM RESTAURANT — BUSINESS PLAN\\n\\n" + PLAN_SECTIONS.map(function (x) { return x[1] + "\\n" + (q.plan[x[0]] || ""); }).join("\\n\\n");
        var blob = new Blob([text], { type: "text/plain;charset=utf-8" }), url = URL.createObjectURL(blob), link = document.createElement("a");
        link.href = url; link.download = "Dream_Restaurant_Business_Plan.txt"; link.click(); URL.revokeObjectURL(url); return true;
      }
    }
    return typeof baseHandle === "function" ? baseHandle.apply(this, arguments) : false;
  };
})();