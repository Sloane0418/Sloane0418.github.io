/* One-time cleanup: strip non-English labels and glosses saved back when the UI was bilingual. */
(function () {
  "use strict";
  function clean() {
    var A = window.App;
    if (!A || !A.Store || !A.Store.data) return;
    var S = A.Store, D = window.DICT || {}, dirty = false;

    (S.data.history || []).forEach(function (h) {
      if (!h || typeof h.label !== "string") return;
      var n = h.label.replace(/[^\x20-\x7E]/g, "").replace(/\(done\)/g, "").replace(/\s{2,}/g, " ").trim();
      if (!n) n = "Earlier lesson";
      if (n !== h.label) { h.label = n; dirty = true; }
    });

    (S.data.vocab || []).forEach(function (v) {
      if (!v) return;
      if (typeof v.cn === "string" && v.cn) { v.cn = ""; dirty = true; }
      if (!v.en && D[v.word] && D[v.word][3]) { v.en = D[v.word][3]; dirty = true; }
    });

    if (dirty) { S.save(); A.renderMe(); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", clean);
  else clean();
})();
