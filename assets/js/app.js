/* Core: daily news index / shadowing / word card / sentence scoring / records. English UI. */
(function () {
  "use strict";

  const NEWS = window.NEWS || [];
  const DICT = window.DICT || {};
  const TPN = window.TPN || {};
  const RGN = window.RGN || {};
  const NEN = window.NEN || {};
  const SRC = window.NEWSSRC || "Compiled from public reports";
  const tpEn = (x) => TPN[x] || x;
  const rgEn = (x) => RGN[x] || x;

  const KEY = "speaklab.v1";
  const Store = {
    data: { days: {}, vocab: [], history: [] },
    load() {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) this.data = Object.assign({ days: {}, vocab: [], history: [] }, JSON.parse(raw));
      } catch (e) {}
      return this;
    },
    save() {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) {}
    },
    todayKey() {
      const d = new Date();
      const p = (n) => String(n).padStart(2, "0");
      return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
    },
    day() {
      const k = this.todayKey();
      if (!this.data.days[k]) this.data.days[k] = { seconds: 0, sentences: 0, scores: [] };
      return this.data.days[k];
    },
    practice(type, label, score, seconds) {
      const d = this.day();
      d.seconds += seconds;
      if (type === "sentence") d.sentences += 1;
      if (typeof score === "number") d.scores.push(score);
      this.data.history.unshift({ t: Date.now(), type, label, score });
      this.data.history = this.data.history.slice(0, 60);
      this.save();
      App.refreshToday();
    },
    vocabAdd(entry) {
      if (this.data.vocab.some((v) => v.word === entry.word)) return false;
      this.data.vocab.unshift(Object.assign({ t: Date.now() }, entry));
      this.data.vocab = this.data.vocab.slice(0, 200);
      this.save();
      App.renderMe();
      return true;
    },
    vocabHas(w) { return this.data.vocab.some((v) => v.word === w); },
    vocabRemove(w) {
      this.data.vocab = this.data.vocab.filter((v) => v.word !== w);
      this.save();
      App.renderMe();
    },
    stats() {
      const days = this.data.days;
      const keys = Object.keys(days).filter((k) => days[k].sentences > 0 || days[k].seconds > 0);
      let streak = 0;
      const d = new Date();
      for (;;) {
        const p = (n) => String(n).padStart(2, "0");
        const k = d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
        const rec = days[k];
        if (rec && (rec.sentences > 0 || rec.seconds > 0)) { streak++; d.setDate(d.getDate() - 1); }
        else break;
      }
      let sentences = 0, secs = 0;
      const all = [];
      keys.forEach((k) => { sentences += days[k].sentences; secs += days[k].seconds; all.push(...days[k].scores); });
      const avg = all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : null;
      return { streak, sentences, minutes: Math.round(secs / 60), avg, activeDays: keys.length };
    }
  };
  Store.load();

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  let toastTimer = null;
  function toast(msg, ms) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), ms || 2200);
  }

  const state = { article: 0, rate: 1, playAll: false, recording: null, filter: "today", shift: 0, rg: false };

  const TARGET_MIN = 1000;
  const TARGET_MAX = 1200;

  function dayIndex() { return Math.floor(Date.now() / 86400000); }

  function dailySet() {
    const n = NEWS.length;
    if (!n) return [];
    const start = (((dayIndex() + state.shift) * 13) % n + n) % n;
    const out = [];
    let words = 0;
    for (let k = 0; k < n; k++) {
      const i = (start + k) % n;
      const w = wordsOf(NEWS[i]);
      if (words >= TARGET_MIN && (words + w > TARGET_MAX || out.length >= 16)) break;
      out.push(i);
      words += w;
      if (words >= TARGET_MIN) break;
    }
    return out;
  }

  function wordsOf(a) {
    return a.s.reduce((n, row) => n + row[0].split(/\s+/).filter(Boolean).length, 0);
  }

  function todayLabel() {
    const d = new Date();
    return (d.getMonth() + 1) + "/" + d.getDate();
  }

  function currentIndices() {
    if (state.filter === "today") return dailySet();
    return NEWS.map((_, i) => i).filter((i) => {
      const a = NEWS[i];
      if (state.filter === "all") return true;
      if (state.filter.indexOf("tp:") === 0) return a.tp === state.filter.slice(3);
      if (state.filter.indexOf("rg:") === 0) return a.rg === state.filter.slice(3);
      return true;
    });
  }

  function renderChips() {
    const tps = [], rgs = [];
    NEWS.forEach((a) => {
      if (tps.indexOf(a.tp) < 0) tps.push(a.tp);
      if (rgs.indexOf(a.rg) < 0) rgs.push(a.rg);
    });
    let html = [{ id: "today", name: "Today" }, { id: "all", name: "All" }].map((d) =>
      '<button class="nchip' + (state.filter === d.id ? " active" : "") + '" data-f="' + esc(d.id) + '">' + esc(d.name) + "</button>"
    ).join("");
    html += tps.map((t) => (
      '<button class="nchip' + (state.filter === "tp:" + t ? " active" : "") + '" data-f="tp:' + esc(t) + '">' + esc(tpEn(t)) + "</button>"
    )).join("");
    if (state.rg) {
      html += rgs.map((r) => (
        '<button class="nchip' + (state.filter === "rg:" + r ? " active" : "") + '" data-f="rg:' + esc(r) + '">' + esc(rgEn(r)) + "</button>"
      )).join("");
    }
    html += '<button class="nchip more' + (state.rg ? " on" : "") + '" data-f="__rg">' + (state.rg ? "Hide regions" : "By region ▾") + "</button>";
    const box = $("#newsChips");
    if (box) box.innerHTML = html;
  }

  function renderMeta() {
    const meta = $("#newsMeta");
    if (!meta) return;
    const idx = currentIndices();
    const words = idx.reduce((n, i) => n + wordsOf(NEWS[i]), 0);
    if (state.filter === "today") {
      meta.textContent = "Today · " + idx.length + (idx.length > 1 ? " articles" : " article") + " · about " + words + " words · " + todayLabel();
    } else {
      meta.textContent = "Filtered · " + idx.length + (idx.length > 1 ? " articles" : " article") + " · about " + words + " words";
    }
    const sh = $("#btnShuffle");
    if (sh) sh.classList.toggle("hidden", state.filter !== "today");
  }

  function switchView(name) {
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.view === name));
    $$(".view").forEach((v) => v.classList.toggle("hidden", v.id !== "view-" + name));
    Speech.cancel();
    if (name === "me") App.renderMe();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (b) switchView(b.dataset.view);
  });

  const WORD_RE = /[A-Za-z0-9][A-Za-z0-9'\-]*/g;

  function dictLookup(raw) {
    const w = raw.toLowerCase();
    if (DICT[w]) return { key: w, entry: DICT[w] };
    if (w.endsWith("'s") && DICT[w.slice(0, -2)]) return { key: w.slice(0, -2), entry: DICT[w.slice(0, -2)] };
    if (w.endsWith("s") && DICT[w.slice(0, -1)]) return { key: w.slice(0, -1), entry: DICT[w.slice(0, -1)] };
    if (w.endsWith("es") && DICT[w.slice(0, -2)]) return { key: w.slice(0, -2), entry: DICT[w.slice(0, -2)] };
    if (w.endsWith("ed") && DICT[w.slice(0, -2)]) return { key: w.slice(0, -2), entry: DICT[w.slice(0, -2)] };
    if (w.endsWith("ing") && DICT[w.slice(0, -3)]) return { key: w.slice(0, -3), entry: DICT[w.slice(0, -3)] };
    return null;
  }

  function tokenize(text) {
    const out = [];
    let m;
    WORD_RE.lastIndex = 0;
    while ((m = WORD_RE.exec(text))) {
      if (!/[A-Za-z]/.test(m[0])) continue;
      out.push({ text: m[0], start: m.index, end: m.index + m[0].length });
    }
    return out;
  }

  function buildSpans(text) {
    const toks = tokenize(text);
    const spans = [];
    let i = 0;
    while (i < toks.length) {
      let merged = null;
      for (let len = 3; len >= 2; len--) {
        if (i + len > toks.length) continue;
        const slice = toks.slice(i, i + len);
        const gapOK = slice.every((t, k) => k === 0 || text.slice(slice[k - 1].end, t.start) === " ");
        if (!gapOK) continue;
        const phrase = slice.map((t) => t.text).join(" ").toLowerCase();
        if (DICT[phrase]) { merged = { text: slice.map((t) => t.text).join(" "), start: slice[0].start, end: slice[len - 1].end, key: phrase, entry: DICT[phrase], phrase: true }; break; }
      }
      if (merged) { spans.push(merged); i += merged.text.split(" ").length; continue; }
      const t = toks[i];
      const hit = dictLookup(t.text);
      spans.push({ text: t.text, start: t.start, end: t.end, key: hit ? hit.key : t.text.toLowerCase(), entry: hit ? hit.entry : null, phrase: false });
      i++;
    }
    return spans;
  }

  function sentenceHTML(text) {
    const spans = buildSpans(text);
    let html = "", cursor = 0;
    spans.forEach((sp) => {
      html += esc(text.slice(cursor, sp.start));
      html += '<span class="w' + (sp.phrase ? " phrase" : "") + '" data-s="' + sp.start + '" data-e="' + sp.end + '" data-k="' + esc(sp.key) + '">' + esc(sp.text) + "</span>";
      cursor = sp.end;
    });
    html += esc(text.slice(cursor));
    return { html, spans };
  }

  const pop = $("#popover");
  let popKey = null;

  function openPop(spanEl, opts) {
    const key = spanEl.dataset.k;
    const hit = DICT[key] || (dictLookup(key) || {}).entry;
    const surface = spanEl.textContent;
    popKey = key;
    $("#popWord").textContent = surface;
    if (hit) {
      $("#popIpa").textContent = hit[0] || "";
      $("#popPos").textContent = hit[1] || "";
      $("#popEn").textContent = hit[3] || "";
      $("#popIpa").style.display = hit[0] ? "" : "none";
      $("#popPos").style.display = hit[1] ? "" : "none";
    } else {
      $("#popIpa").textContent = "";
      $("#popPos").textContent = "";
      $("#popEn").textContent = "Not in the glossary yet. Tap the speaker to hear it, and keep the sentence in mind.";
      $("#popIpa").style.display = "none";
      $("#popPos").style.display = "none";
    }
    const btnSave = $('[data-a="save"]', pop);
    btnSave.textContent = Store.vocabHas(key) ? "★ Saved" : "☆ Save";
    btnSave.classList.toggle("saved", Store.vocabHas(key));

    pop.classList.remove("hidden");
    const r = spanEl.getBoundingClientRect();
    const pw = 274, ph = pop.offsetHeight || 150;
    let left = r.left + r.width / 2 - pw / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - pw - 12));
    let top = r.top - ph - 10;
    if (top < 70) top = r.bottom + 10;
    pop.style.left = left + "px";
    pop.style.top = top + "px";

    if (!opts || opts.say !== false) Speech.speak(surface, { rate: 0.92 });
  }

  function closePop() { pop.classList.add("hidden"); popKey = null; }

  pop.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const word = $("#popWord").textContent;
    if (b.dataset.a === "say") Speech.speak(word, { rate: 0.95 });
    if (b.dataset.a === "slow") Speech.speak(word, { rate: 0.55 });
    if (b.dataset.a === "save") {
      if (Store.vocabHas(popKey)) { Store.vocabRemove(popKey); b.textContent = "☆ Save"; b.classList.remove("saved"); toast("Removed from glossary"); }
      else {
        const hit = DICT[popKey] || ["", "", "", ""];
        Store.vocabAdd({ word: popKey, surface: word, ipa: hit[0], pos: hit[1], en: hit[3] });
        b.textContent = "★ Saved"; b.classList.add("saved"); toast("Added to glossary");
      }
    }
  });
  document.addEventListener("click", (e) => {
    if (!pop.classList.contains("hidden") && !pop.contains(e.target) && !e.target.closest(".w")) closePop();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closePop(); Speech.cancel(); } });
  window.addEventListener("scroll", () => { if (!pop.classList.contains("hidden")) closePop(); }, { passive: true });

  function renderList() {
    const idx = currentIndices();
    if (!idx.length) { $("#articleList").innerHTML = '<p class="empty">No articles under this filter.</p>'; return; }
    if (idx.indexOf(state.article) < 0) state.article = idx[0];
    $("#articleList").innerHTML = idx.map((i) => {
      const a = NEWS[i];
      return '<button class="art-item' + (i === state.article ? " active" : "") + '" data-i="' + i + '">' +
        '<span class="i-tag">' + esc(tpEn(a.tp)) + " · " + esc(rgEn(a.rg)) + " · " + esc(a.lv) + "</span>" +
        '<span class="i-title">' + esc(a.t) + "</span></button>";
    }).join("");
  }

  $("#articleList").addEventListener("click", (e) => {
    const b = e.target.closest(".art-item");
    if (!b) return;
    state.playAll = false;
    $("#btnPlayAll").classList.remove("on");
    $("#btnPlayAll").textContent = "▶ Read all";
    Speech.cancel();
    state.article = Number(b.dataset.i);
    renderList();
    renderArticle();
  });

  const chipBox = $("#newsChips");
  if (chipBox) chipBox.addEventListener("click", (e) => {
    const b = e.target.closest(".nchip");
    if (!b) return;
    Speech.cancel();
    if (b.dataset.f === "__rg") {
      state.rg = !state.rg;
      renderChips();
      return;
    }
    state.filter = b.dataset.f;
    renderChips();
    renderMeta();
    renderList();
    renderArticle();
  });

  const shuffleBtn = $("#btnShuffle");
  if (shuffleBtn) shuffleBtn.addEventListener("click", () => {
    state.shift += 1;
    Speech.cancel();
    renderMeta();
    renderList();
    renderArticle();
    toast("New batch: today's set was redrawn");
  });

  function renderArticle() {
    const a = NEWS[state.article];
    if (!a) return;
    $("#artKicker").textContent = (tpEn(a.tp) + " · " + rgEn(a.rg) + " · " + a.lv + " · " + a.s.length + " sentences").toUpperCase();
    $("#artTitle").textContent = a.t;
    $("#artSource").textContent = SRC;
    const link = $("#artLink");
    if (link) link.style.display = a.url ? "" : "none";
    if (a.url && link) link.href = a.url;
    $("#artLevel").textContent = a.lv;
    $("#artTip").textContent = NEN[a.id] ? "Focus: " + NEN[a.id] : "";

    const box = $("#sentences");
    box.innerHTML = a.s.map((row, i) => {
      const r = sentenceHTML(row[0]);
      return (
        '<div class="sent" data-i="' + i + '">' +
        '<span class="num">' + (i + 1) + "</span>" +
        '<p class="en">' + r.html + "</p>" +
        '<div class="sent-actions">' +
        '<button class="icon-btn" data-act="play" title="Read at normal speed">▶</button>' +
        '<button class="icon-btn" data-act="slow" title="Read slowly">🐢</button>' +
        '<button class="icon-btn" data-act="rec" title="Score my reading">🎤</button>' +
        "</div></div>"
      );
    }).join("");

    $$(".sent", box).forEach((el) => { el._spans = null; });
  }

  let playingIdx = -1;

  function spansOf(sentEl, i) {
    if (!sentEl._spans) sentEl._spans = buildSpans(NEWS[state.article].s[i][0]);
    return sentEl._spans;
  }

  function clearHighlight() {
    $$(".w.speaking").forEach((w) => w.classList.remove("speaking"));
    $$(".sent.playing").forEach((s) => s.classList.remove("playing"));
  }

  function highlightAt(sentEl, charIndex) {
    const spans = spansOf(sentEl, Number(sentEl.dataset.i));
    let target = null;
    for (const sp of spans) { if (charIndex >= sp.start && charIndex < sp.end) { target = sp; break; } }
    if (!target && spans.length) target = spans[spans.length - 1];
    if (!target) return;
    $$(".w", sentEl).forEach((w) => {
      const on = Number(w.dataset.s) === target.start;
      w.classList.toggle("speaking", on);
    });
  }

  function playSentence(i, slow) {
    const sent = $('.sent[data-i="' + i + '"]');
    if (!sent) return;
    clearHighlight();
    playingIdx = i;
    sent.classList.add("playing");
    const text = NEWS[state.article].s[i][0];
    Speech.speak(text, {
      rate: slow ? 0.72 : state.rate,
      onBoundary: (ci) => highlightAt(sent, ci),
      onEnd: () => {
        clearHighlight();
        if (state.playAll && playingIdx === i) {
          const next = i + 1;
          if (next < NEWS[state.article].s.length) setTimeout(() => playSentence(next), 380);
          else { state.playAll = false; $("#btnPlayAll").classList.remove("on"); $("#btnPlayAll").textContent = "▶ Read all"; }
        }
      }
    });
  }

  $("#btnPlayAll").addEventListener("click", () => {
    const btn = $("#btnPlayAll");
    if (state.playAll) {
      state.playAll = false; Speech.cancel(); clearHighlight();
      btn.classList.remove("on"); btn.textContent = "▶ Read all";
      return;
    }
    state.playAll = true;
    btn.classList.add("on"); btn.textContent = "⏸ Stop";
    playSentence(0);
  });

  $("#rate").addEventListener("change", (e) => { state.rate = Number(e.target.value); });
  $("#btnResetScore").addEventListener("click", () => {
    $$(".score").forEach((s) => s.remove());
    toast("Scores cleared on this page");
  });

  function ringClass(score) {
    if (score >= 80) return "";
    if (score >= 55) return "mid";
    return "low";
  }

  function renderScore(sentEl, i, spoken, result) {
    const a = NEWS[state.article];
    const old = $(".score", sentEl);
    if (old) old.remove();
    const missChips = result.missing.slice(0, 8).map((m) => {
      const d = dictLookup(m.word);
      const ipa = d ? d.entry[0] : "";
      return '<button class="wordchip" data-w="' + esc(m.word) + '">' + esc(m.word) + "<i>" + esc(ipa || "") + "</i></button>";
    }).join("");

    const div = document.createElement("div");
    div.className = "score";
    div.innerHTML =
      '<div class="ring ' + ringClass(result.score) + '" style="--p:' + result.score + '"><span>' + result.score + "</span></div>" +
      '<div class="score-body">' +
      '<p class="heard"><b>Heard:</b> ' + (spoken ? esc(spoken) : "(no sound — try again closer to the mic)") + "</p>" +
      (result.missing.length
        ? '<div class="miss-line"><b>' + result.missing.length + ' words missed or unclear:</b><div class="wordchips">' + missChips + "</div></div>"
        : '<p class="perfect">✦ Every word landed. Keep that pace.</p>') +
      '<div class="score-actions">' +
      '<button class="btn small" data-a="retry">🎤 Read again</button>' +
      '<button class="btn small" data-a="demo">🐢 Hear the model</button>' +
      "</div></div>";
    sentEl.appendChild(div);

    div.addEventListener("click", (e) => {
      const chip = e.target.closest(".wordchip");
      if (chip) { Speech.speak(chip.dataset.w, { rate: 0.62 }); return; }
      const b = e.target.closest("button[data-a]");
      if (!b) return;
      if (b.dataset.a === "retry") record(i);
      if (b.dataset.a === "demo") Speech.speak(a.s[i][0], { rate: 0.68 });
    });

    Store.practice("sentence", a.s[i][0].slice(0, 46) + "…", result.score, 30);
  }

  function record(i) {
    const sentEl = $('.sent[data-i="' + i + '"]');
    if (!sentEl) return;
    if (!window.Speech.supported()) {
      toast("Speech recognition is not available here — use Chrome or Edge.");
      return;
    }
    if (state.recording) { state.recording.abort && state.recording.abort(); }
    Speech.cancel();
    const btn = $('[data-act="rec"]', sentEl);
    btn.classList.add("rec");
    const tip = document.createElement("div");
    tip.className = "score";
    tip.innerHTML = '<div class="ring" style="--p:0"><span>🎙</span></div><div class="score-body"><p class="heard"><b>Listening…</b> read the whole sentence</p><p class="heard" id="liveTxt" style="color:var(--muted)"></p></div>';
    const old = $(".score", sentEl);
    if (old) old.remove();
    sentEl.appendChild(tip);

    let mediaRec = null;
    let chunks = [];
    const stopMedia = () => { try { if (mediaRec && mediaRec.state === "recording") mediaRec.stop(); } catch (e) {} };
    if (window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
        mediaRec = new MediaRecorder(stream);
        mediaRec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
        mediaRec.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          if (!chunks.length) return;
          const url = URL.createObjectURL(new Blob(chunks, { type: chunks[0].type || "audio/webm" }));
          const panel = $('.sent[data-i="' + i + '"] .score');
          const actions = panel && panel.querySelector(".score-actions");
          if (!actions || actions.querySelector('[data-a="mine"]')) return;
          const b = document.createElement("button");
          b.className = "btn small";
          b.dataset.a = "mine";
          b.textContent = "▶ My take";
          b.addEventListener("click", (ev) => { ev.stopPropagation(); new Audio(url).play(); });
          actions.appendChild(b);
        };
        mediaRec.start();
      }).catch(() => {});
    }

    state.recording = Speech.listen({
      onInterim: (t) => { const el = $("#liveTxt"); if (el) el.textContent = t; },
      onFinal: (t) => {
        btn.classList.remove("rec");
        state.recording = null;
        stopMedia();
        const result = Speech.scoreSentence(NEWS[state.article].s[i][0], t);
        renderScore(sentEl, i, t, result);
      },
      onError: (err) => {
        btn.classList.remove("rec");
        state.recording = null;
        stopMedia();
        tip.remove();
        if (err === "not-allowed" || err === "service-not-allowed") toast("Microphone blocked — allow it in the address bar and retry.", 3200);
        else if (err === "no-speech") toast("No sound caught — tap 🎤 and try again.");
        else if (err === "unsupported") toast("Speech recognition is not available here — use Chrome or Edge.");
        else toast("Recognition failed (" + err + "). Try once more.");
      }
    });
  }

  $("#sentences").addEventListener("click", (e) => {
    const sentEl = e.target.closest(".sent");
    if (!sentEl) return;
    const i = Number(sentEl.dataset.i);
    const w = e.target.closest(".w");
    if (w) { openPop(w); return; }
    const act = e.target.closest("[data-act]");
    if (act) {
      const a = act.dataset.act;
      if (a === "play") playSentence(i, false);
      if (a === "slow") playSentence(i, true);
      if (a === "rec") record(i);
      return;
    }
    if (e.target.closest(".score")) return;
    playSentence(i, false);
  });

  function refreshToday() {
    const d = Store.day();
    const mins = Math.floor(d.seconds / 60);
    $("#todayMin").textContent = Math.min(mins, 999) + " / 15";
    const dot = $(".dot", $("#todayChip"));
    if (dot) dot.style.background = mins >= 15 ? "#2E7D4F" : "#0F6E5F";
  }

  function renderMe() {
    const s = Store.stats();
    $("#stDays").textContent = s.streak;
    $("#stSent").textContent = s.sentences;
    $("#stAvg").textContent = s.avg === null ? "—" : s.avg;
    $("#stMin").textContent = s.minutes;

    const vocab = Store.data.vocab;
    $("#vocabCount").textContent = vocab.length ? "(" + vocab.length + ")" : "";
    $("#vocabList").innerHTML = vocab.length
      ? vocab.map((v) => (
        '<div class="vrow" data-w="' + esc(v.word) + '">' +
        "<b>" + esc(v.surface || v.word) + "</b>" +
        '<span class="v-ipa">' + esc(v.ipa || "") + "</span>" +
        '<span class="v-cn">' + esc(v.en || "") + "</span>" +
        '<button class="v-del" title="Remove">×</button></div>'
      )).join("")
      : '<p class="empty">No words saved yet. Tap any word while reading, then pick ☆ Save.</p>';

    const hist = Store.data.history.slice(0, 24);
    $("#historyList").innerHTML = hist.length
      ? hist.map((h) => {
        const d = new Date(h.t);
        const t = (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
        const label = h.type === "scene" ? "Scene · " + h.label : h.type === "custom" ? "Custom · " + h.label : h.label;
        return '<div class="hrow"><time>' + t + '</time><div class="h-main">' + esc(label) + "</div>" +
          (typeof h.score === "number" ? '<span class="h-score">' + h.score + "</span>" : "") + "</div>";
      }).join("")
      : '<p class="empty">No practice yet. Open Shadowing and read the first sentence.</p>';
  }

  $("#vocabList").addEventListener("click", (e) => {
    const row = e.target.closest(".vrow");
    if (!row) return;
    if (e.target.closest(".v-del")) { Store.vocabRemove(row.dataset.w); return; }
    Speech.speak(row.dataset.w, { rate: 0.75 });
  });

  $("#btnClearAll").addEventListener("click", () => {
    if (!confirm("Clear all practice records and the glossary? This cannot be undone.")) return;
    localStorage.removeItem(KEY);
    Store.data = { days: {}, vocab: [], history: [] };
    refreshToday(); renderMe();
    toast("Cleared");
  });

  const App = {
    switchView, refreshToday, renderMe, Store, toast, state,
    dailySet, wordsOf
  };
  window.App = App;

  renderChips();
  renderMeta();
  renderList();
  renderArticle();
  refreshToday();
  renderMe();
  if (!window.Speech.supported()) {
    setTimeout(() => toast("Open this in Chrome or Edge to use speech scoring.", 4200), 900);
  }
})();
