/* One-time cleanup: strip non-English labels saved back when the UI was bilingual. */
(function () {
  "use strict";
  function clean() {
    var A = window.App;
    if (!A || !A.Store || !A.Store.data) return;
    var S = A.Store, dirty = false;
    (S.data.history || []).forEach(function (h) {
      if (!h || typeof h.label !== "string") return;
      var n = h.label.replace(/[^\x20-\x7E]/g, "").replace(/\(done\)/g, "").trim();
      if (n !== h.label) { h.label = n; dirty = true; }
    });
    (S.data.vocab || []).forEach(function (v) {
      if (!v || typeof v.cn !== "string") return;
      if (v.cn) { v.cn = ""; dirty = true; }
    });
    if (dirty) { S.save(); A.renderMe(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", clean);
  else clean();
})();
