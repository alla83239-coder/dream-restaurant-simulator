/* Final startup pass: bootstrap runs before the mission modules are loaded.
   Saved screens 18+ therefore need one render after all wrappers are registered. */
(function () {
  "use strict";
  if (typeof window.render !== "function" || typeof S === "undefined") return;
  if (Number(S.view) >= 18) {
    try {
      window.render();
    } catch (error) {
      console.error("Golden Service Quest startup render failed:", error);
      var app = document.getElementById("app");
      if (app) {
        app.innerHTML = '<main style="max-width:760px;margin:8vh auto;padding:32px;color:#f5eee4;background:#211d1a;border:1px solid #8e744b;border-radius:16px;font:16px/1.6 Montserrat,Arial,sans-serif"><h1 style="margin-top:0">The restaurant is loading incorrectly</h1><p>Your saved progress is still in place. Reload the page once. If the problem continues, send us this error:</p><pre style="white-space:pre-wrap;color:#ffd9a1"></pre></main>';
        var pre = app.querySelector("pre");
        if (pre) pre.textContent = error && error.message ? error.message : String(error);
      }
    }
  }
})();
