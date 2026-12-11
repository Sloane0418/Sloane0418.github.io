/* Morphology fallback for window.DICT: prices -> price, shipped -> ship, quickly -> quick */
(function () {
  var d = window.DICT || {};
  var memo = Object.create(null);
  var SKIP = { constructor: 1, toString: 1, toLocaleString: 1, valueOf: 1, hasOwnProperty: 1,
    isPrototypeOf: 1, propertyIsEnumerable: 1, __proto__: 1 };
  var RULES = [["ies", "y"], ["ied", "y"], ["es", ""], ["s", ""], ["ed", ""], ["d", ""],
    ["ing", ""], ["ly", ""], ["er", ""], ["est", ""]];
  var LONG = ["ing", "ed", "er", "est"];
  function has(k) { return Object.prototype.hasOwnProperty.call(d, k); }
  function find(k) {
    if (k.length < 3) return undefined;
    var cands = [], i, suf;
    for (i = 0; i < RULES.length; i++) {
      suf = RULES[i][0];
      if (k.slice(-suf.length) === suf && k.length - suf.length >= 3) cands.push(k.slice(0, -suf.length) + RULES[i][1]);
    }
    for (i = 0; i < LONG.length; i++) {
      suf = LONG[i];
      if (k.slice(-suf.length) === suf && k.length - suf.length - 1 >= 3) cands.push(k.slice(0, -suf.length - 1));
      cands.push(k.slice(0, -suf.length) + "e");
    }
    for (i = 0; i < cands.length; i++) if (has(cands[i])) return d[cands[i]];
    return undefined;
  }
  window.DICT = new Proxy(d, {
    get: function (t, k) {
      if (typeof k !== "string" || k in SKIP) return t[k];
      var v = t[k];
      if (v !== undefined) return v;
      if (k in memo) return memo[k];
      var r = find(k);
      memo[k] = r;
      return r;
    }
  });
})();
/* ------------------------------------------------------------------
   v2 — steadier speech input + per-sentence Chinese peek.
   Loaded early, but defers to DOMContentLoaded so App/Speech/NEWS exist.
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  function boot() {
    var S = window.Speech || null;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var NEWS = window.NEWS || [];

    /* ---------- 1. listen(): reconnect instead of giving up ---------- */
    var current = null;

    function listen(opt) {
      opt = opt || {};
      if (!SR) { if (opt.onError) opt.onError("unsupported"); return null; }
      if (current && current.abort) current.abort();          // never two at once
      if (S && S.cancel) S.cancel();

      var SILENCE = opt.silence || 3200;
      var START = opt.startMs || 6500;
      var MAXMS = opt.maxMs || 30000;
      var MAXRESTART = 80;

      var rec = null, finalText = "", tail = "";
      var active = true, finished = false, restarts = 0;
      var silentTimer = null, maxTimer = null;

      function out() { return (finalText + " " + tail).replace(/\s+/g, " ").trim(); }
      function stopTimers() {
        if (silentTimer) clearTimeout(silentTimer);
        if (maxTimer) clearTimeout(maxTimer);
        silentTimer = maxTimer = null;
      }
      function detach() {
        try { if (rec) { rec.onresult = rec.onerror = rec.onend = null; rec.abort(); } } catch (e) {}
      }
      function finish() {
        if (finished) return;
        finished = true; active = false; stopTimers();
        var text = out();
        setTimeout(function () {
          detach();
          current = null;
          if (!text) { if (opt.onError) opt.onError("no-speech"); else if (opt.onFinal) opt.onFinal(""); return; }
          if (opt.onFinal) opt.onFinal(text);
          if (opt.onEnd) opt.onEnd(text);
        }, 200);
      }
      function fail(err) {
        if (finished) return;
        finished = true; active = false; stopTimers(); detach();
        current = null;
        if (opt.onError) opt.onError(err);
      }
      function arm(ms) {
        if (silentTimer) clearTimeout(silentTimer);
        silentTimer = setTimeout(function () { if (active) finish(); }, ms);
      }

      rec = new SR();
      rec.lang = opt.lang || "en-US";
      rec.interimResults = true;
      rec.continuous = true;
      rec.maxAlternatives = 1;

      rec.onresult = function (e) {
        var interim = "";
        for (var i = e.resultIndex; i < e.results.length; i++) {
          var r = e.results[i];
          if (r.isFinal) finalText += r[0].transcript + " ";
          else interim += r[0].transcript;
        }
        tail = interim;
        arm(SILENCE);
        if (opt.onInterim) opt.onInterim(out());
      };

      rec.onerror = function (e) {
        var err = (e && e.error) || "error";
        if (err === "no-speech" || err === "aborted") return;      // segment ended, reconnect below
        if (err === "network" && restarts < 2) { restarts++; return; }
        fail(err);
      };

      /* Chrome ends a "continuous" session on a short pause; pick it back up
         and keep whatever half-sentence was still interim. */
      rec.onend = function () {
        if (!active) return;
        if (tail.trim()) { finalText += tail + " "; tail = ""; }
        if (restarts++ > MAXRESTART) { finish(); return; }
        setTimeout(function () {
          if (!active) return;
          try { rec.start(); } catch (e) { finish(); }
        }, 160);
      };

      try { rec.start(); } catch (e) { fail("start-failed"); return null; }
      arm(START);
      maxTimer = setTimeout(function () { if (active) finish(); }, MAXMS);

      current = {
        stop: finish,
        abort: function () {
          active = false; finished = true; stopTimers(); detach();
          if (current === this) current = null;
        },
        get text() { return out(); }
      };
      return current;
    }

    if (S && S.listen) S.listen = listen;

    /* ---------- 2. keep the mic looking "on" while it really is ---------- */
    var micBtn = null, live = false;
    document.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest('#btnMicFree,#csMic,[data-act="rec"]') : null;
      if (b) micBtn = b;
    }, true);
    setInterval(function () {
      if (!micBtn) return;
      if (live && !micBtn.classList.contains("rec")) micBtn.classList.add("rec");
    }, 400);

    if (S && S.listen) {
      var raw = S.listen;
      S.listen = function (opt) {
        var o = opt || {};
        var wrapF = o.onFinal, wrapE = o.onError;
        o.onFinal = function (t) { live = false; if (micBtn) micBtn.classList.remove("rec"); if (wrapF) wrapF(t); };
        o.onError = function (e) { live = false; if (micBtn) micBtn.classList.remove("rec"); if (wrapE) wrapE(e); };
        live = true;
        var h = raw(o);
        if (!h) { live = false; if (micBtn) micBtn.classList.remove("rec"); }
        return h;
      };
    }

    /* ---------- 3. eye per sentence: Chinese only when you tap it ---------- */
    var css = document.createElement("style");
    css.textContent = [
      ".sent .zh{display:none;margin:8px 0 2px;padding:9px 12px;font-size:13.5px;line-height:1.72;",
      "color:#3F4A45;background:#F7F5EE;border-left:3px solid #D9D3C3;border-radius:0 8px 8px 0}",
      ".sent .zh.show{display:block}",
      ".icon-btn.on{background:#0F6E5F;border-color:#0F6E5F;color:#fff}",
      '.icon-btn[data-act="zh"] svg{display:block}',
      '.icon-btn[data-act="zh"] .slash{display:none}',
      '.icon-btn[data-act="zh"].on .slash{display:block}',
      '.icon-btn[data-act="zh"]{font-size:13px;line-height:1}',
      "@media(min-width:641px){.sent .en{padding-right:136px}}",
      "@media(max-width:640px){.sent .zh{font-size:13px;line-height:1.68;padding:8px 10px}",
      '.icon-btn[data-act="zh"]{font-size:12px}}'
    ].join("");
    document.head.appendChild(css);

    function articleIndex() {
      var t = document.getElementById("artTitle");
      if (!t) return -1;
      var name = (t.textContent || "").trim();
      for (var i = 0; i < NEWS.length; i++) if (NEWS[i].t === name) return i;
      return -1;
    }

    function decorate() {
      var idx = articleIndex();
      if (idx < 0) return;
      var art = NEWS[idx];
      var box = document.getElementById("sentences");
      if (!box || !art) return;
      var sents = box.querySelectorAll(".sent");
      for (var i = 0; i < sents.length; i++) {
        var el = sents[i];
        var row = art.s[Number(el.dataset.i)];
        if (!row || !row[1]) continue;
        if (!el.querySelector(".zh")) {
          var p = document.createElement("p");
          p.className = "zh";
          p.textContent = row[1];
          var en = el.querySelector(".en");
          if (en && en.nextSibling) el.insertBefore(p, en.nextSibling);
          else el.appendChild(p);
        }
        var acts = el.querySelector(".sent-actions");
        if (acts && !acts.querySelector('[data-act="zh"]')) {
          var b = document.createElement("button");
          b.className = "icon-btn";
          b.dataset.act = "zh";
          b.title = "Show the Chinese meaning";
          b.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" ' +
            'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M1.6 12S5.6 5.2 12 5.2 22.4 12 22.4 12 18.4 18.8 12 18.8 1.6 12 1.6 12z"/>' +
            '<circle cx="12" cy="12" r="3.1"/>' +
            '<path class="slash" d="M4 20L20 4"/></svg>';
          acts.appendChild(b);
        }
      }
    }

    document.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest('#sentences [data-act="zh"]') : null;
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      var sent = b.closest(".sent");
      var zh = sent && sent.querySelector(".zh");
      if (!zh) return;
      var on = zh.classList.toggle("show");
      b.classList.toggle("on", on);
      b.title = on ? "Hide the Chinese meaning" : "Show the Chinese meaning";
    }, true);

    var box0 = document.getElementById("sentences");
    if (box0) {
      decorate();
      if (window.MutationObserver) {
        new MutationObserver(function () { requestAnimationFrame(decorate); })
          .observe(box0, { childList: true });
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 0); });
  } else {
    setTimeout(boot, 0);
  }
})();
