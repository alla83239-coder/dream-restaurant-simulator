(function () {
  "use strict";

  const FOUNDERS = [
    { id: "ava", name: "Ava Laurent", role: "Operations & restaurant design", image: "f0", intro: "Keeps the guest areas, opening plan and team handovers connected." },
    { id: "gabriel", name: "Gabriel Moretti", role: "Head chef & food safety", image: "f1", intro: "Leads kitchen practice, safe preparation and team training." },
    { id: "kenji", name: "Kenji Watanabe", role: "Finance & procurement", image: "f2", intro: "Tracks costs, supplier decisions and delivery records." },
    { id: "amara", name: "Amara Okafor", role: "Bar & beverage service", image: "f3", intro: "Builds the drinks offer and coaches responsible service." },
    { id: "nina", name: "Nina Park", role: "People & guest experience", image: "f4", intro: "Looks after the team, clear communication and guest care." }
  ];

  const GUIDE_BY_MISSION = [0, 1, 1, 1, 1, 2, 4, 0];

  const LABS = {
    "01-welcome": {
      focus: "Present Simple · routines and responsibilities",
      rule: "Use the Present Simple for regular duties, routines and facts.",
      example: "The manager checks the opening plan before every shift.",
      words: [
        ["opening shift", "the first work period before guests arrive", "We review the plan before the opening shift."],
        ["team briefing", "a short meeting before work begins", "The team briefing starts at 4 p.m."],
        ["responsibility", "a duty assigned to a person", "Food safety is Gabriel's responsibility."],
        ["handover", "the transfer of useful information to another person", "Add the delivery issue to the handover."]
      ],
      sentence: ["The manager", "checks the opening plan", "before every shift."]
    },
    "02-safety-inspection": {
      focus: "Imperatives · clear safety instructions",
      rule: "Use the base verb to give a direct instruction. Add please for a polite request.",
      example: "Keep the exit clear. Please report the damaged cable.",
      words: [
        ["hazard", "something that could cause injury or damage", "A wet floor is a hazard."],
        ["obstructed", "blocked so people cannot pass safely", "The emergency exit is obstructed."],
        ["report", "to tell the responsible person about a problem", "Report damaged equipment to the supervisor."],
        ["preventive action", "a step taken to stop harm before it happens", "A warning sign is a preventive action."]
      ],
      sentence: ["Keep the exit clear.", "Report hazards", "to the supervisor."]
    },
    "03-sanitation-challenge": {
      focus: "Sequence words · explaining a process",
      rule: "Use first, then and finally to make the order of a process clear.",
      example: "First clean the surface, then sanitize it, and finally record the task.",
      words: [
        ["contamination", "the presence of a harmful substance or organism in food", "Prevent contamination during preparation."],
        ["cross-contamination", "the transfer of a hazard from one food or surface to another", "Separate raw food to prevent cross-contamination."],
        ["sanitize", "to treat a clean surface to reduce harmful microorganisms", "Sanitize the worktop after cleaning it."],
        ["outbreak", "a rise in cases of an illness linked to a shared source", "The manager records evidence during an outbreak investigation."]
      ],
      sentence: ["First clean the surface,", "then sanitize it,", "and finally record the task."]
    },
    "04-safe-foodhandler": {
      focus: "Present Simple · describing safe routines",
      rule: "For he, she or it, add -s to most Present Simple verbs. Use do not / does not for negatives.",
      example: "The food handler washes their hands before handling food.",
      words: [
        ["food handler", "a person who works with food", "Every food handler follows the hygiene procedure."],
        ["protective clothing", "clothing worn to reduce workplace risks", "Wear clean protective clothing in the preparation area."],
        ["symptom", "a sign that someone may be ill", "Report a symptom before starting food work."],
        ["single-use", "intended to be used once and then discarded", "Change single-use gloves between tasks."]
      ],
      sentence: ["The food handler", "washes their hands", "before handling food."]
    },
    "05-haccp-investigation": {
      focus: "Zero Conditional · rules and predictable results",
      rule: "Use If + Present Simple, Present Simple to describe a rule or result that is generally true.",
      example: "If a critical limit is missed, the team takes corrective action.",
      words: [
        ["hazard analysis", "the process of identifying hazards and ways to control them", "The team completes a hazard analysis."],
        ["critical control point", "a step where control is essential to prevent or reduce a hazard", "Cooking may be a critical control point."],
        ["monitor", "to check and record a process over time", "We monitor the temperature and record it."],
        ["corrective action", "the response taken when a control is not working", "The supervisor records the corrective action."]
      ],
      sentence: ["If a critical limit is missed,", "the team takes corrective action", "and records the result."]
    },
    "06-follow-the-food": {
      focus: "Imperatives · receiving and storage steps",
      rule: "Use imperative verbs to give concise instructions in checklists and procedures.",
      example: "Check the delivery, record its temperature and store it safely.",
      words: [
        ["receiving", "the process of checking goods when they arrive", "Check each delivery during receiving."],
        ["temperature log", "a record of temperature checks", "Write the reading in the temperature log."],
        ["FIFO", "first in, first out: use older stock before newer stock", "Label the date and rotate stock using FIFO."],
        ["perishable", "likely to spoil unless kept under suitable conditions", "Store perishable food promptly."]
      ],
      sentence: ["Check every delivery,", "record its temperature,", "then store food safely."]
    },
    "07-emergency-response": {
      focus: "Modals · communicating responsibility",
      rule: "Use must for a strong requirement and should for advice. In an emergency, follow the site plan.",
      example: "Staff must keep exits clear. You should report the incident to a supervisor.",
      words: [
        ["evacuate", "to leave a building because it is unsafe", "Evacuate when the site plan instructs you to do so."],
        ["emergency services", "professional responders such as fire, police or medical services", "Contact emergency services when the plan requires it."],
        ["incident report", "a written record of what happened", "Complete an incident report after the event."],
        ["site plan", "the workplace's agreed instructions for an emergency", "Follow the site plan and your training."]
      ],
      sentence: ["Call emergency services,", "follow the site plan,", "and record the incident."]
    },
    "08-final-safety-audit": {
      focus: "Report language · describing evidence and findings",
      rule: "Use clear, factual verbs in reports. Separate what you observed from your recommendation.",
      example: "The inspection found a blocked exit. The report recommends immediate follow-up.",
      words: [
        ["inspection", "a structured check of a place, process or record", "The team prepares an inspection sheet."],
        ["finding", "a result discovered during a check", "Record each finding clearly."],
        ["evidence", "information that supports a statement or conclusion", "Attach evidence to the inspection report."],
        ["recommendation", "a suggested action based on the findings", "Present a practical recommendation to the team."]
      ],
      sentence: ["Record each finding,", "support it with evidence,", "and present a recommendation."]
    }
  };

  let originalRender;
  let originalLoadMission;
  let originalPersist;
  let story;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function currentMission() {
    return typeof state.pendingMission === "number" ? state.pendingMission : state.mission;
  }

  function currentLab() {
    const mission = MISSIONS[currentMission()];
    return { mission, lab: LABS[mission.id], guide: FOUNDERS[GUIDE_BY_MISSION[currentMission()] || 0] };
  }

  function setDashboard(html) {
    document.querySelector("#lesson").classList.add("hidden");
    document.querySelector("#dashboard").classList.remove("hidden");
    document.querySelector("#dashboard").innerHTML = html;
  }

  function portraitClass(founder) {
    return "founder-photo " + founder.image;
  }

  function saveStory() {
    if (!state.lms || !state.initialized) return;
    try {
      const raw = state.lms.LMSGetValue("cmi.suspend_data") || "{}";
      const data = JSON.parse(raw);
      data.profile = story.profile;
      data.labDone = story.labDone;
      data.labResults = story.labResults;
      data.labSessions = story.labSessions;
      let payload = JSON.stringify(data);
      if (payload.length > 3900) {
        delete data.responses;
        delete data.taskAnswers;
        payload = JSON.stringify(data);
      }
      if (payload.length <= 3900) {
        state.lms.LMSSetValue("cmi.suspend_data", payload);
        state.lms.LMSCommit("");
      }
    } catch (error) {
      console.warn("Story progress could not be saved to the LMS.", error);
    }
  }

  function renderWelcome() {
    setDashboard(`
      <section class="story-screen welcome-screen">
        <div class="story-copy">
          <div class="eyebrow">Golden Service Quest · professional English</div>
          <h1>Five friends.<br>One restaurant to build.</h1>
          <p>Join a founding team and learn the English you need to work safely, communicate clearly and make confident decisions in a real restaurant.</p>
          <form id="playerNameForm" class="name-form">
            <label for="playerName">What should the team call you?</label>
            <div class="name-entry"><input id="playerName" name="playerName" maxlength="32" autocomplete="given-name" placeholder="Enter your name" value="${escapeHtml(story.profile.name || "")}" required><button class="btn" type="submit">Meet the founders <span aria-hidden="true">→</span></button></div>
          </form>
          <div class="story-note"><span>01</span><span>Language Lab first</span><i></i><span>Then into the restaurant</span><i></i><span>Eight connected missions</span></div>
        </div>
        <div class="welcome-visual" role="img" aria-label="The five founding partners"><div class="welcome-team-panel"><div class="welcome-team-portraits">${FOUNDERS.map(founder => `<span class="welcome-team-photo founder-photo ${founder.image}" role="img" aria-label="${founder.name}"></span>`).join("")}</div><div class="welcome-visual-label"><span>THE FOUNDING TEAM</span><b>Everyone has a part to play.</b></div></div></div>
      </section>`);
    document.querySelector("#playerNameForm").addEventListener("submit", event => {
      event.preventDefault();
      const value = document.querySelector("#playerName").value.trim();
      if (!value) return;
      story.profile.name = value;
      state.view = "founders";
      saveStory();
      render();
    });
  }

  function renderFounders() {
    const name = escapeHtml(story.profile.name || "there");
    setDashboard(`
      <section class="founder-screen">
        <div class="founder-heading"><div><div class="eyebrow">Your founding team</div><h1>Welcome, ${name}.</h1><p>Choose the partner whose area you want to lead. They will guide you through the connected restaurant missions.</p></div><div class="founder-count">05 <span>FOUNDERS</span></div></div>
        <div class="founder-grid">${FOUNDERS.map((founder, index) => `<button class="founder-card" type="button" data-founder="${founder.id}" aria-pressed="${story.profile.founderId === founder.id}"><span class="founder-card-photo ${portraitClass(founder)}"></span><span class="founder-card-copy"><small>FOUNDING PARTNER 0${index + 1}</small><b>${founder.name}</b><strong>${founder.role}</strong><span>${founder.intro}</span><em>${story.profile.founderId === founder.id ? "Selected · continue" : "Choose this responsibility →"}</em></span></button>`).join("")}</div>
        <div class="founder-footer"><button class="btn secondary" type="button" id="backToName">Back</button><span>Your choice sets your role in the team; all eight mission scenarios remain in one shared route.</span><button class="btn" type="button" id="enterRoute" ${story.profile.founderId ? "" : "disabled"}>Open the case board <span aria-hidden="true">→</span></button></div>
      </section>`);
    document.querySelectorAll("[data-founder]").forEach(button => button.addEventListener("click", () => {
      story.profile.founderId = button.dataset.founder;
      saveStory();
      render();
    }));
    document.querySelector("#backToName").addEventListener("click", () => { state.view = "welcome"; render(); });
    document.querySelector("#enterRoute").addEventListener("click", () => {
      if (!story.profile.founderId) return;
      state.view = "home";
      saveStory();
      render();
    });
  }

  function decorateHome() {
    const dashboard = document.querySelector("#dashboard");
    const founder = FOUNDERS.find(item => item.id === story.profile.founderId) || FOUNDERS[0];
    const hero = dashboard.querySelector(".hero");
    if (hero) {
      hero.classList.add("story-route-hero");
      const eyebrow = hero.querySelector(".eyebrow");
      const title = hero.querySelector("h1");
      const paragraph = hero.querySelector("p");
      if (eyebrow) eyebrow.textContent = `Welcome to the team, ${story.profile.name || "partner"}`;
      if (title) title.innerHTML = "Five friends.<br>One restaurant to build.";
      if (paragraph) paragraph.textContent = `You are joining ${founder.name} in ${founder.role.toLowerCase()}. Begin each case in the Language Lab, then bring those words into the restaurant scenario.`;
      hero.insertAdjacentHTML("beforeend", `<div class="route-profile"><span class="route-profile-photo ${portraitClass(founder)}"></span><span><small>YOUR FOUNDING PARTNER</small><b>${founder.name}</b><em>${founder.role}</em></span><button type="button" id="changeFounder">Change role</button></div>`);
    }
    const cards = dashboard.querySelectorAll(".mission-card");
    cards.forEach((card, index) => {
      const mission = MISSIONS[index];
      const guide = FOUNDERS[GUIDE_BY_MISSION[index] || 0];
      const copy = card.querySelector(".card-copy");
      const tag = card.querySelector(".card-tag");
      const title = card.querySelector("h3");
      const paragraph = card.querySelector("p");
      card.classList.add("mission-photo-card");
      const done = state.done.includes(mission.id);
      const locked = index > 0 && !state.done.includes(MISSIONS[index - 1].id);
      const labDone = Boolean(story.labDone[mission.id]);
      card.innerHTML = `<span class="mission-art ${portraitClass(guide)}"><b>${mission.number}</b></span><span class="card-copy"><span class="mission-phase">CASE ${mission.number} · ${mission.tag.toUpperCase()}</span><h3>${mission.title}</h3><p>${mission.summary}</p><span class="mission-guide">${guide.name} · ${guide.role}</span><span class="card-tag">${done ? "Mission complete" : locked ? "Locked · finish the previous case" : labDone ? `Language Lab ${story.labResults[mission.id] ? `${story.labResults[mission.id].score}/5` : "complete"} · enter case` : "Start in Language Lab"}</span></span>`;
      if (tag && locked) card.classList.add("card-locked");
      if (!locked) card.setAttribute("aria-label", `${mission.title}: ${labDone ? "open mission" : "start Language Lab"}`);
    });
    const change = document.querySelector("#changeFounder");
    if (change) change.addEventListener("click", () => { state.view = "founders"; render(); });
  }

  function sessionFor(missionId) {
    if (!story.labSessions[missionId]) story.labSessions[missionId] = { selected: null, matches: {}, attempts: {}, flipped: {}, phrase: [], phraseChecks: 0, phraseCorrect: false };
    return story.labSessions[missionId];
  }

  function renderLanguageLab() {
    const { mission, lab, guide } = currentLab();
    const session = sessionFor(mission.id);
    const fromLesson = Boolean(story.returnToLesson);
    const step = session.step = Math.max(0, Math.min(2, Number(session.step || 0)));
    const attempted = lab.words.filter((_, index) => (session.attempts[index] || 0) > 0).length;
    const matched = Object.keys(session.matches).length;
    const labScore = matched + (session.phraseCorrect ? 1 : 0);
    const meanings = lab.words.map((word, index) => ({ id: index, text: word[1] })).sort((a, b) => ((a.id * 3 + mission.number.charCodeAt(1)) % 7) - ((b.id * 3 + mission.number.charCodeAt(1)) % 7));
    const labels = ["01 · Learn", "02 · Match", "03 · Build a phrase"];
    let panel = "";

    if (step === 0) {
      panel = `<div class="language-body"><div class="lab-section-head"><div><span class="section-label">VOCABULARY FLASHCARDS</span><h2>Words for this shift</h2><p>Tap a card to reveal its meaning and a restaurant example.</p></div><span class="lab-count">${Object.keys(session.flipped).filter(key => session.flipped[key]).length} / 4 reviewed</span></div><div class="flashcard-grid">${lab.words.map((word, index) => `<button type="button" class="flashcard ${session.flipped[index] ? "is-flipped" : ""}" data-flash="${index}" aria-expanded="${Boolean(session.flipped[index])}"><span class="flashcard-top"><small>CASE VOCABULARY · 0${index + 1}</small><b>${session.flipped[index] ? "MEANING & EXAMPLE" : "TAP TO REVEAL"}</b></span><strong>${word[0]}</strong>${session.flipped[index] ? `<span class="flashcard-meaning">${word[1]}</span><em>“${word[2]}”</em>` : `<span class="flashcard-hint">Professional English</span>`}</button>`).join("")}</div><div class="lab-grammar-card"><div><span class="section-label">GRAMMAR · ${lab.focus.split(" · ")[0].toUpperCase()}</span><h2>${lab.focus}</h2><p>${lab.rule}</p></div><div class="grammar-example"><small>EXAMPLE</small><b>${lab.example}</b></div></div></div>`;
    } else if (step === 1) {
      panel = `<div class="language-body"><section class="lab-task-card"><div class="lab-task-head"><div><span class="section-label">CASE VOCABULARY · MATCHING</span><h2>Connect each term to its meaning</h2><p>Select a term, then choose its meaning. Try each one at least once.</p></div><span class="lab-task-progress">${attempted} / 4 attempted · ${matched} matched</span></div><div class="matching-layout"><div class="term-list">${lab.words.map((word, index) => `<button type="button" class="term-chip ${session.selected === index ? "selected" : ""} ${session.matches[index] !== undefined ? "matched" : ""}" data-term="${index}" ${session.matches[index] !== undefined ? "disabled" : ""}><b>${word[0]}</b><small>${session.matches[index] !== undefined ? "Matched" : `Select term 0${index + 1}`}</small></button>`).join("")}</div><div class="meaning-list">${meanings.map(item => `<button type="button" class="meaning-chip ${session.selected !== undefined && session.selected !== null ? "ready" : ""}" data-meaning="${item.id}" ${session.selected === undefined || session.selected === null ? "disabled" : ""}>${item.text}</button>`).join("")}</div></div><p class="lab-feedback" id="matchFeedback" aria-live="polite">${session.feedback || "Select a term, then select the meaning that fits."}</p><div class="lab-analysis-box"><span>LEARNING NOTE</span><p>Incorrect matches are saved as review points. They never lock the restaurant case.</p></div></section></div>`;
    } else {
      const parts = lab.sentence.map((text, index) => ({ id: index, text }));
      const shuffled = parts.slice().sort((a, b) => ((a.id * 7 + mission.number.charCodeAt(1)) % 5) - ((b.id * 7 + mission.number.charCodeAt(1)) % 5));
      const placed = session.phrase.map(id => parts.find(part => part.id === id)).filter(Boolean);
      const bank = shuffled.filter(part => !session.phrase.includes(part.id));
      panel = `<div class="language-body"><section class="lab-task-card sequence-card"><div class="lab-task-head"><div><span class="section-label">GRAMMAR · SENTENCE BUILDING</span><h2>Put the work phrase in order</h2><p>Tap each part in the order you would say it. Tap a placed part to remove it.</p></div><span class="lab-task-progress">${session.phraseChecks ? (session.phraseCorrect ? "Sequence complete" : "Review recorded") : "One attempt required"}</span></div><div class="phrase-board ${session.phraseChecks ? (session.phraseCorrect ? "phrase-good" : "phrase-review") : ""}">${placed.length ? placed.map((part, index) => `<button type="button" class="phrase-token placed" data-remove-phrase="${part.id}"><span>${index + 1}</span>${part.text}</button>`).join("") : `<span class="phrase-placeholder">Build the sentence here</span>`}</div><div class="phrase-bank">${bank.map(part => `<button type="button" class="phrase-token" data-add-phrase="${part.id}">${part.text}<span aria-hidden="true">＋</span></button>`).join("")}</div><div class="phrase-actions"><button type="button" class="text-button" id="resetPhrase" ${session.phrase.length ? "" : "disabled"}>Reset phrase</button><button type="button" class="btn secondary" id="checkPhrase" ${session.phrase.length === parts.length ? "" : "disabled"}>Check sequence</button></div><p class="lab-feedback" aria-live="polite">${session.phraseChecks ? (session.phraseCorrect ? "Clear and natural. The sequence is correct." : "The order needs another look. Your attempt is recorded; you can continue.") : "Arrange the phrase parts, then check your sequence."}</p><div class="lab-result-card"><span class="result-medal">${labScore}/5</span><span><b>Language Lab progress</b><small>${matched}/4 vocabulary matches · ${session.phraseCorrect ? "sentence order correct" : session.phraseChecks ? "sentence order marked for review" : "sentence not checked yet"}</small><small>Focus area: ${lab.focus}. No answer key is shown.</small></span></div></section></div>`;
    }

    setDashboard(`<section class="language-screen"><div class="language-hero"><div class="language-guide founder-photo ${guide.image}"></div><div class="language-hero-copy"><div class="eyebrow">Language Lab · Case ${mission.number} of ${MISSIONS.length}</div><h1>${mission.title}</h1><p>${guide.name} is your guide. Learn the language, then use it inside the restaurant scenario.</p><div class="lab-steps">${labels.map((label, index) => `<span class="${index === step ? "current" : index < step ? "done" : ""}">${label}</span>`).join("")}</div></div><div class="lab-meter"><b>${step + 1}/3</b><span>LAB<br>SCREEN</span><i></i><b>${attempted}/4</b><span>WORDS<br>ATTEMPTED</span></div></div>${panel}<div class="lab-footer"><button class="btn secondary" type="button" id="labBack">${step ? "Back" : fromLesson ? "Return to station" : "Back to case board"}</button><span class="lab-analysis">${fromLesson ? `Previous lab result: ${(story.labResults[mission.id] || { score: 0 }).score}/5 · review this case's language practice at any time.` : "Learning errors are noted for reflection; they never lock the restaurant case."}</span><button class="btn" type="button" id="labNext" ${step === 1 && attempted < 4 ? "disabled" : step === 2 && !session.phraseChecks ? "disabled" : ""}>${step < 2 ? "Continue" : fromLesson ? "Return to station" : "Enter the restaurant"} <span aria-hidden="true">→</span></button></div></section>`);

    document.querySelectorAll("[data-flash]").forEach(button => button.addEventListener("click", () => { session.flipped[button.dataset.flash] = !session.flipped[button.dataset.flash]; saveStory(); render(); }));
    document.querySelectorAll("[data-term]").forEach(button => button.addEventListener("click", () => { session.selected = Number(button.dataset.term); session.feedback = `Now choose the meaning for “${lab.words[session.selected][0]}”.`; saveStory(); render(); }));
    document.querySelectorAll("[data-meaning]").forEach(button => button.addEventListener("click", () => {
      if (session.selected === undefined || session.selected === null) return;
      const term = session.selected, meaning = Number(button.dataset.meaning);
      session.attempts[term] = (session.attempts[term] || 0) + 1;
      if (term === meaning) { session.matches[term] = meaning; session.feedback = "Good match. Choose another term to continue."; session.selected = null; }
      else session.feedback = `That pairing needs another look. Try a different meaning for “${lab.words[term][0]}”.`;
      saveStory(); render();
    }));
    document.querySelectorAll("[data-add-phrase]").forEach(button => button.addEventListener("click", () => { const id = Number(button.dataset.addPhrase); if (!session.phrase.includes(id)) session.phrase.push(id); session.phraseCorrect = false; saveStory(); render(); }));
    document.querySelectorAll("[data-remove-phrase]").forEach(button => button.addEventListener("click", () => { const id = Number(button.dataset.removePhrase); session.phrase = session.phrase.filter(item => item !== id); session.phraseCorrect = false; saveStory(); render(); }));
    const reset = document.querySelector("#resetPhrase");
    if (reset) reset.addEventListener("click", () => { session.phrase = []; session.phraseCorrect = false; saveStory(); render(); });
    const check = document.querySelector("#checkPhrase");
    if (check) check.addEventListener("click", () => { session.phraseChecks += 1; session.phraseCorrect = session.phrase.length === lab.sentence.length && session.phrase.every((id, index) => id === index); saveStory(); render(); });
    document.querySelector("#labBack").addEventListener("click", () => {
      if (step > 0) session.step = step - 1;
      else if (fromLesson) { story.returnToLesson = false; state.view = "lesson"; }
      else state.view = "home";
      saveStory(); render();
    });
    document.querySelector("#labNext").addEventListener("click", () => {
      if (step < 2) { session.step = step + 1; saveStory(); render(); return; }
      if (fromLesson) { story.returnToLesson = false; state.view = "lesson"; saveStory(); render(); return; }
      story.labDone[mission.id] = true;
      story.labResults[mission.id] = { score: labScore, max: 5, matchErrors: Object.keys(session.attempts).reduce((sum, key) => sum + Math.max(0, session.attempts[key] - (session.matches[key] !== undefined ? 1 : 0)), 0), phraseCorrect: session.phraseCorrect };
      story.returnToLesson = false; state.view = "lesson"; saveStory(); originalLoadMission(currentMission());
    });
  }

  function decorateLesson() {
    const { mission, guide } = currentLab();
    const player = FOUNDERS.find(item => item.id === story.profile.founderId) || FOUNDERS[0];
    const head = document.querySelector(".lesson-head");
    if (!head || head.querySelector(".mission-story-strip")) return;
    const source = head.querySelector(".lesson-progress");
    const strip = document.createElement("div");
    strip.className = "mission-story-strip";
    strip.innerHTML = `<span class="story-guide-photo ${portraitClass(guide)}"></span><span><small>${escapeHtml(story.profile.name || "PARTNER")} · YOUR TEAM ROLE: ${escapeHtml(player.role.toUpperCase())}</small><b>${guide.name} · ${guide.role}</b></span><button type="button" id="reviewLanguageLab">Open Language Lab</button>`;
    if (source) source.before(strip); else head.append(strip);
    document.querySelector("#reviewLanguageLab").addEventListener("click", () => {
      state.pendingMission = state.mission;
      sessionFor(mission.id).step = 0;
      story.returnToLesson = true;
      state.view = "languageLab";
      render();
    });
  }

  function render() {
    const app = document.querySelector("#app");
    if (!story.profile.name && state.view !== "welcome") state.view = "welcome";
    else if (story.profile.name && !story.profile.founderId && state.view !== "founders" && state.view !== "welcome") state.view = "founders";
    const gated = state.view === "welcome" || state.view === "founders" || state.view === "languageLab";
    app.classList.toggle("story-gate-mode", gated);
    if (state.view === "welcome") return renderWelcome();
    if (state.view === "founders") return renderFounders();
    if (state.view === "languageLab") return renderLanguageLab();
    originalRender();
    app.classList.remove("story-gate-mode");
    if (state.view === "home") decorateHome();
    if (state.view === "lesson") decorateLesson();
  }

  function mount() {
    if (window.__GSQStoryMounted || typeof window.render !== "function" || typeof window.loadMission !== "function") return;
    window.__GSQStoryMounted = true;
    originalRender = window.render;
    originalLoadMission = window.loadMission;
    originalPersist = window.persist;
    const saved = (() => {
      try {
        if (!state.lms || !state.initialized) return {};
        return JSON.parse(state.lms.LMSGetValue("cmi.suspend_data") || "{}");
      } catch (error) { return {}; }
    })();
    story = {
      profile: saved.profile && typeof saved.profile === "object" ? saved.profile : { name: "", founderId: "" },
      labDone: saved.labDone && typeof saved.labDone === "object" ? saved.labDone : {},
      labResults: saved.labResults && typeof saved.labResults === "object" ? saved.labResults : {},
      labSessions: saved.labSessions && typeof saved.labSessions === "object" ? saved.labSessions : {},
      returnToLesson: false
    };
    state.pendingMission = null;
    state.view = story.profile.name && story.profile.founderId ? "home" : "welcome";
    window.persist = function () {
      originalPersist();
      saveStory();
    };
    window.loadMission = function (index) {
      const mission = MISSIONS[index];
      if (!mission) return;
      state.pendingMission = index;
      story.returnToLesson = false;
      if (state.done.includes(mission.id) || story.labDone[mission.id]) {
        originalLoadMission(index);
        return;
      }
      state.view = "languageLab";
      render();
    };
    window.render = render;
    render();
  }

  window.GSQStoryLayer = { mount };
})();
