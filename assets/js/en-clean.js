/* One-time cleanup: strip non-English labels and glosses saved back when the UI was bilingual. */
(function () {
  "use strict";
  function clean() {
    var A = window.App;
    if (!A || !A.Store || !A.Store.data) return;
    var S = A.Store, D = window.DICT || {}, dirty = false;

    var hist = [];
    (S.data.history || []).forEach(function (h) {
      if (!h) return;
      if (typeof h.label === "string") {
        var n = h.label.replace(/[^\x20-\x7E]/g, "").replace(/\(done\)/g, "").replace(/\s{2,}/g, " ").trim();
        if (!n) { dirty = true; return; }
        if (n !== h.label) { h.label = n; dirty = true; }
      }
      hist.push(h);
    });
    if (hist.length !== (S.data.history || []).length) { S.data.history = hist; dirty = true; }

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
