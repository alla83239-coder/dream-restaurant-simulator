/* Golden Service Quest 4.5 · reliable live incoming calls
   Store generated calls as serializable objects in S.activeCall. This avoids
   losing the caller when CUSTOM_CALLS (an in-memory registry) is reset on reload. */
(function(){
  opsGenerateGuestCall = function(){
    const o = opsEnsure();
    if (!o.shiftOpen) { toast('Open the shift before accepting new guest calls.','error'); return; }

    // A previous generated call may have survived in saved progress while its
    // temporary CUSTOM_CALLS registry did not. Clear only this orphaned state.
    if (S.activeCall) {
      let existing = null;
      try { existing = activeCallEvent(); } catch (_) { existing = null; }
      if (existing && Array.isArray(existing.choices) && existing.choices.length) {
        toast('Finish the current call first.','error');
        try { renderCallOverlay(); } catch (_) {}
        return;
      }
      S.activeCall = null;
      currentModal = null;
    }

    const n = (Number(o.guestSequence)||0) + 1;
    o.guestSequence = n;
    const names = ['Maya Thompson','Oliver Reed','Sofia Bennett','Daniel Brooks','Amelia Carter','Ethan Walker','Nora Hughes','Leo Morgan'];
    const name = names[(n-1)%names.length];
    const partyOptions = [2,3,4,5,6,8];
    const times = ['19:00','19:30','20:00','18:30'];
    const party = partyOptions[Math.floor(Math.random()*partyOptions.length)];
    const time = times[Math.floor(Math.random()*times.length)];
    const local = Math.random()<.38;
    const needs = local
      ? 'Guest requests a regional Siberian adaptation; discuss options before confirming.'
      : ['No declared dietary requirements','Vegetarian guest; confirm ingredients','One guest requests dairy-free options','Nut allergy declared; verify cross-contact controls'][Math.floor(Math.random()*4)];
    const id = 'live-guest-'+Date.now().toString(36)+'-'+n;
    const ev = {
      id,
      title:'New guest reservation · call '+n,
      caller:name,
      role:'Guest booking request',
      portrait:{type:'asset',asset:(n%12)+1},
      direction:'incoming',
      prompt:`${name} is calling to reserve a table for ${party}. ${needs} They prefer ${time}. Confirm the request and capture the details.`,
      choices:[
        {label:'Confirm party size, time, dietary notes and contact details; add the reservation for the host team.',good:true,feedback:'The guest request is recorded for seating and service assignment.',metrics:{service:3,teamwork:2},reservation:{name,party,event:local?'Regional menu request':'Dinner reservation',needs,time}},
        {label:'Promise a table before checking capacity or the guest requirements.',good:false,feedback:'Capacity and guest requirements must be checked before confirming.',metrics:{service:-4,teamwork:-2}},
        {label:'Ask the guest to call back later without recording the request.',good:false,feedback:'The opportunity and guest details are lost.',metrics:{service:-3,reputation:-2}}
      ]
    };

    // Object form is supported by activeCallEvent() and persists with SCORM/local saves.
    S.activeCall = ev;
    o.nextCallAt = Date.now()+60000+Math.random()*60000;
    currentModal = null;
    save();
    try { sound('ring'); } catch (_) {}
    try { renderCallOverlay(); }
    catch (err) {
      S.activeCall = null;
      save();
      console.error('Incoming call render failed:',err);
      toast('The call could not be displayed. Please try again.','error');
      render();
    }
  };

  // If the app is resumed with an older string key whose temporary caller
  // object is gone, remove the orphan so the call desk cannot remain locked.
  try {
    if (S.activeCall && typeof S.activeCall === 'string' && !activeCallEvent()) {
      S.activeCall = null;
      save();
    }
  } catch (_) {}
})();
