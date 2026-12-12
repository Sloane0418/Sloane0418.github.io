/* Studio: round picker, scripted rounds, lesson-specific open talk, recap. English only. */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const ITEMS = SceneLib.items;
  const ITEM = {};
  ITEMS.forEach((i) => { ITEM[i.id] = i; });
  const BY_ID = SceneLib.byId;
  const renderAll = SceneLib.renderAll;
  const catOf = SceneLib.catOf;

  /* Fallback questions: only for lessons without their own open-talk set (custom lessons). */
  const OPENQ = {
    trade: [["Anything else you'd like to know from our side?", ""]],
    daily: [["Anything else you'd like to add?", ""]],
    work: [["What's blocking your side right now?", ""]],
    travel: [["Is there anything you'd recommend nearby?", ""]]
  };
  const FRAMES = {
    trade: ["The main reason is …", "It depends on the quantity — …", "What I'd suggest is …",
      "In practice, we …", "Let me give you the numbers — …", "To put it simply, …"],
    daily: ["To be honest, …", "It depends — usually I …", "The thing is, …",
      "In my case, …", "Lately I've been …", "What I usually do is …"],
    work: ["From my side, …", "What I'd do first is …", "To put it simply, …",
      "The short answer is …", "What matters most here is …", "In practice, we …"],
    travel: ["If I were you, I'd …", "It's worth …", "The easiest way is …",
      "You could also …", "In my experience, …", "What I'd do is …"]
  };
  const REACT = {
    3: ["That's clear — I've got what I need.", "很清楚，我要的信息都有了。"],
    2: ["Okay, I follow you. Could you give me one example?", "好的，我明白。能给我一个例子吗？"],
    1: ["Right, I've got it. Let's keep going.", "好的，我记下了，我们继续。"]
  };
  /* Extra open rounds: same ground, sharper angle. Never a new topic. */
  const PUSH = {
    trade: [
      ["Let's stay on this order — say it again with a number in it.", "还是这个订单，这次带上一个具体数字。"],
      ["If I pushed back on the price, what would you say?", "如果我在价格上压你，你怎么接？"],
      ["What's the risk for me if we do it your way?", "按你的方案，我这边有什么风险？"],
      ["And what do you need from me to close this?", "要成这事，你需要我做什么？"],
      ["Same question, but a first order — what changes?", "同样的问题换成首单，有什么不同？"],
      ["One sentence, short version — go.", "一句话版本，来。"]
    ],
    daily: [
      ["Stick with that — give me one example from your own week.", "还说这个，举一个你自己这周的例子。"],
      ["What would you do if that didn't work?", "那要是不管用，你怎么办？"],
      ["How often does that come up for you?", "这事你多久遇到一次？"],
      ["What does that cost you, roughly?", "那大概让你花多少？"],
      ["One sentence, short version — go.", "一句话版本，来。"]
    ],
    work: [
      ["Stay on this — what's the first thing you'd do on Monday?", "还说这件，周一你第一件事做什么？"],
      ["Who else has to agree before this moves?", "还有谁点头这事才能推进？"],
      ["What's the risk if we don't decide this week?", "这周不定下来，风险是什么？"],
      ["What would you need from me to make it happen?", "你需要我做什么才能推成？"],
      ["One sentence, short version — go.", "一句话版本，来。"]
    ],
    travel: [
      ["Stay with that — what's the back-up if it falls through?", "还说这个，万一不行备选是什么？"],
      ["Roughly what would that cost me?", "那大概要花我多少钱？"],
      ["Anything I should watch out for?", "有什么要特别留意的吗？"],
      ["What would you do if there were no seats left?", "要是没位子了你怎么办？"],
      ["One sentence, short version — go.", "一句话版本，来。"]
    ]
  };
  const FB = {
    3: "Natural — that is how a buyer would actually say it.",
    2: "Understandable. Tighten it with a number or a reason.",
    1: "Too short — the buyer will have to ask again."
  };

  const EYE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" ' +
    'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M1.6 12S5.6 5.2 12 5.2 22.4 12 22.4 12 18.4 18.8 12 18.8 1.6 12 1.6 12z"/>' +
    '<circle cx="12" cy="12" r="3.1"/><path class="slash" d="M4 20L20 4"/></svg>';

  /* Speak lines one after another: two bubbles in quick succession must not cut each other. */
  const say = (function () {
    const q = [];
    let running = false;
    let guard = null;
    function next() {
      if (!q.length) { running = false; return; }
      const job = q.shift();
      running = true;
      let done = false;
      const wait = Math.max(1600, job.text.length * 88 + 800);
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(guard);
        setTimeout(next, 130);
      };
      guard = setTimeout(() => { try { Speech.cancel(); } catch (e) {} finish(); }, wait);
      Speech.speak(job.text, { rate: job.rate || 0.92, onEnd: finish });
    }
    return {
      push(text, rate) {
        const t = String(text || "").trim();
        if (!t) return;
        q.push({ text: t, rate: rate });
        if (!running) next();
      },
      clear() {
        q.length = 0;
        clearTimeout(guard);
        running = false;
      }
    };
  })();

  let cur = null;
  let plan = [];
  let total = 0;
  let step = 0;
  let picked = [];
  let tips = [];
  let busy = false;
  let asr = null;

  /* ---------- local styles for the bubble eyes, the draft card, the feedback block ---------- */
  const style = document.createElement("style");
  style.textContent = [
    ".msg .bubble .en.masked{filter:blur(5px);user-select:none}",
    ".msg .bubble .en.masked:hover{filter:blur(4px)}",
    ".msg .bubble .actions{display:flex;gap:6px;margin-top:9px;align-items:center}",
    ".msg .bubble .actions .icon-btn{width:28px;height:28px;border-radius:8px}",
    ".msg .bubble .actions .icon-btn .slash{display:none}",
    ".msg .bubble .actions .icon-btn.masked .slash{display:block}",
    ".msg .bubble .actions .icon-btn.on{background:#0F6E5F;border-color:#0F6E5F;color:#fff}",
    ".msg .bubble .cn{display:none}",
    ".msg .bubble .cn.show{display:block}",
    ".say-wrap{margin-top:10px;border-top:1px dashed var(--line);padding-top:12px}",
    ".mic-big{width:100%;justify-content:center;gap:8px;padding:13px 16px;font-size:14.5px;border-radius:12px}",
    ".mic-big.rec{background:var(--warm);border-color:var(--warm);animation:pulse 1.2s infinite}",
    ".say-hint{font-size:12px;color:var(--muted);margin:8px 2px 0;line-height:1.55}",
    ".draft{margin-top:10px;border:1px solid var(--line);background:#FBF9F4;border-radius:12px;padding:12px 14px}",
    ".draft.hidden{display:none}",
    ".draft .d-label{font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:#8A8578;margin-bottom:6px}",
    ".draft .d-text{font-size:15.5px;line-height:1.6;color:var(--ink);min-height:22px}",
    ".draft .d-actions{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}",
    ".msg.fb{align-self:stretch;max-width:100%}",
    ".msg.fb .bubble{width:100%;background:#FFFDF6;border:1px dashed #E3DCC8}",
    ".msg.fb .fb-h{font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:#8A8578;margin:10px 0 3px}",
    ".msg.fb .fb-h:first-child{margin-top:0}",
    ".msg.fb .fb-v{font-size:14px;line-height:1.6;color:#1E293B}",
    ".msg.fb .fb-fix{color:#0F6E5F;font-weight:600}",
    ".msg.fb .fb-ok{font-size:13px;color:#6B7280}",
    "@keyframes pulse{0%,100%{opacity:1}50%{opacity:.72}}"
  ].join("");
  document.head.appendChild(style);

  const lenRow = document.createElement("div");
  lenRow.className = "len-row";
  lenRow.id = "lenRow";
  $(".studio-body").insertBefore(lenRow, $(".goal-card"));

  function buildPlan(s, len) {
    const script = s.order || [];
    const L = len || script.length;
    const out = [];
    for (let i = 0; i < L; i++) {
      if (i < script.length) out.push({ type: "node", id: script[i] });
      else out.push({ type: "open", k: i - script.length });
    }
    return out;
  }

  function renderLen() {
    const base = cur.order.length;
    /* shortest run is 5 rounds, then 10, then 15 */
    const opts = [Math.max(5, base), 10, 15]
      .filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
    lenRow.innerHTML = '<span>Rounds</span>' + opts.map((v) =>
      '<button data-len="' + v + '" class="' + (v === total ? "on" : "") + '">' + v +
      (v === base ? " · as written" : v > base ? " · + open talk" : "") + "</button>"
    ).join("");
  }

  lenRow.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-len]");
    if (!b || !cur) return;
    const v = parseInt(b.dataset.len, 10);
    if (v === total) return;
    openScene(cur.id, v);
  });

  function openScene(id, len) {
    const s = BY_ID[id];
    if (!s) return;
    cur = s;
    plan = buildPlan(s, len);
    total = plan.length;
    step = 0; picked = []; tips = []; busy = false;
    const meta = ITEM[id] || {};
    const base = (s.order || []).length;
    const openN = Math.max(0, total - base);
    const estMin = Math.max(3, Math.round(s.minutes * total / Math.max(1, base)));
    $("#stSceneName").textContent = (s.icon || "🧩") + " " + (meta.title || s.title);
    $("#stSceneSub").textContent = (meta.scene || s.scene) + " · " + total + (total > 1 ? " rounds" : " round") +
      (openN ? " (" + openN + " open talk)" : "") + " · about " + estMin + " min";
    $("#stGoal").textContent = meta.goal || s.goal;
    $("#stBank").innerHTML = s.bank.map((b) => "<span>" + esc(b) + "</span>").join("");
    $("#chat").innerHTML = "";
    $("#recap").classList.add("hidden");
    $("#recap").innerHTML = "";
    $("#replyArea").classList.remove("hidden");
    $("#freeInput").value = "";
    hideDraft();
    $("#studio").classList.remove("hidden");
    document.body.style.overflow = "hidden";
    renderLen();
    updateProgress();
    setTimeout(() => renderTurn(), 120);
  }

  function closeScene() {
    $("#studio").classList.add("hidden");
    document.body.style.overflow = "";
    say.clear();
    Speech.cancel();
    if (asr && asr.abort) { try { asr.abort(); } catch (e) {} }
    asr = null;
    stopMicUI();
    renderAll();
  }

  $("#studioBack").addEventListener("click", closeScene);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#studio").classList.contains("hidden")) closeScene();
  });

  function updateProgress() {
    $("#stStep").textContent = Math.min(step + 1, total) + " / " + total;
    $("#stBar").style.width = (step / total) * 100 + "%";
  }

  function scrollChat() {
    const body = $(".studio-body");
    setTimeout(() => { body.scrollTop = body.scrollHeight; }, 60);
  }

  /* ---------- bubbles ---------- */

  /* The customer's line starts blurred: tap the first eye to read it, the second to see Chinese.
     Two consecutive lines are spoken in order (queued), never cutting each other off. */
  function npcBubble(text, cn) {
    const div = document.createElement("div");
    div.className = "msg";
    div.innerHTML =
      '<div class="avatar">🧑‍💼</div>' +
      '<div class="bubble">' +
        '<p class="en masked">' + esc(text) + "</p>" +
        (cn ? '<p class="cn">' + esc(cn) + "</p>" : "") +
        '<div class="actions">' +
          '<button class="icon-btn masked" data-e="en" title="Show what I said">' + EYE + "</button>" +
          (cn ? '<button class="icon-btn" data-e="cn" title="Show the Chinese meaning">' + EYE + "</button>" : "") +
          '<button class="icon-btn" data-e="play" title="Play again">🔊</button>' +
        "</div>" +
      "</div>";
    const en = $(".en", div);
    const cnEl = $(".cn", div);

    div.addEventListener("click", (e) => {
      const b = e.target.closest("[data-e]");
      if (!b) return;
      const what = b.dataset.e;
      if (what === "play") { Speech.speak(text, { rate: 0.9 }); return; }
      if (what === "en") {
        const hidden = en.classList.toggle("masked");
        b.classList.toggle("masked", hidden);
        return;
      }
      if (what === "cn" && cnEl) {
        const on = cnEl.classList.toggle("show");
        b.classList.toggle("on", on);
        if (on) { en.classList.remove("masked"); $('[data-e="en"]', div).classList.remove("masked"); }
      }
    });

    $("#chat").appendChild(div);
    scrollChat();
    say.push(text, 0.92);
  }

  function userBubble(text) {
    const div = document.createElement("div");
    div.className = "msg me";
    div.innerHTML = '<div class="avatar">🙋</div><div class="bubble"><p class="en">' + esc(text) + "</p></div>";
    $("#chat").appendChild(div);
    scrollChat();
    return div;
  }

  function noteBubble(html) {
    const div = document.createElement("div");
    div.className = "msg note";
    div.innerHTML = '<div class="bubble">' + html + "</div>";
    $("#chat").appendChild(div);
    scrollChat();
  }

  /* "Fixed" + "A better reply" under the answer you just gave. */
  function feedbackBubble(said, fixed, better, extra, slot) {
    const changed = fixed && fixed.toLowerCase() !== said.toLowerCase();
    const div = document.createElement("div");
    div.className = "msg fb";
    const row = (h, v, cls) =>
      "<p class='fb-h'>" + h + "</p><p class='fb-v " + (cls || "") + "'>" + esc(v) + "</p>";
    div.innerHTML = '<div class="bubble">' +
      row("You said", said) +
      (changed ? row("Grammar, tidied", fixed, "fb-fix") : "<p class='fb-h'>Grammar</p><p class='fb-ok'>No obvious slip — the sentence holds up.</p>") +
      (better && slot
        ? "<p class='fb-h'>Build it like this</p><p class='fb-v fb-fix'>" + esc(better) + "</p>" +
          "<p class='fb-v'>+ " + esc(slot) + "</p>"
        : better ? row("A better reply here", better, "fb-fix") : "") +
      (extra ? "<p class='fb-h'>Why</p><p class='fb-ok'>" + esc(extra) + "</p>" : "") +
      "</div>";
    $("#chat").appendChild(div);
    scrollChat();
  }

  function renderTurn() {
    if (step >= total) return finish();
    updateProgress();
    const item = plan[step];
    if (item.type === "open") return renderOpen(item.k);
    renderNode(item.id);
  }

  function renderNode(nodeId) {
    const node = cur.nodes[nodeId];
    if (!node) return finish();
    busy = false;
    npcBubble(node.npc, node.cn);

    const box = $("#options");
    box.innerHTML = "";
    node.options.forEach((o, idx) => {
      const b = document.createElement("button");
      b.className = "opt";
      b.dataset.i = idx;
      b.innerHTML = '<span class="o-en">' + esc(o.en) + "</span>";
      b.addEventListener("click", () => choose(o));
      box.appendChild(b);
    });
    $("#replyArea").classList.remove("hidden");
    scrollChat();
  }

  /* Every lesson has its own open-talk set (window.SOPEN); category pool is only a fallback. */
  function sceneQuestions(id) {
    const own = window.SOPEN && window.SOPEN[id];
    if (own && own.length) {
      return own.map((q) => {
        const i = q.indexOf("|");
        return i > 0 ? [q.slice(0, i), q.slice(i + 1)] : [q, ""];
      });
    }
    return (OPENQ[catOf(id)] || OPENQ.daily).slice();
  }

  function renderOpen(k) {
    busy = false;
    const c = catOf(cur.id);
    const pool = sceneQuestions(cur.id);
    let pair;
    if (k < pool.length) {
      pair = pool[k];                                  // this lesson's own questions first
    } else {
      const push = PUSH[c] || PUSH.daily;              // then the same ground, sharper
      pair = push[(k - pool.length) % push.length];
    }
    if (k === 0) noteBubble("<b>Open talk.</b> The scripted part is over. From here I only ask about this lesson — answer in your own words.");
    npcBubble(pair[0], pair[1]);

    const frames = FRAMES[c] || FRAMES.daily;
    const rot = frames.slice(k * 2 % frames.length).concat(frames.slice(0, k * 2 % frames.length)).slice(0, 3);
    $("#options").innerHTML =
      '<p class="open-hint">No options this round. Start with one of these (tap to drop it into your answer):</p>' +
      '<div class="open-frames">' +
      rot.map((f) => '<button type="button" data-frame="' + esc(f) + '">' + esc(f) + "</button>").join("") +
      "</div>";
    $("#replyArea").classList.remove("hidden");
    scrollChat();
  }

  $("#options").addEventListener("click", (e) => {
    const f = e.target.closest("[data-frame]");
    if (!f) return;
    const seed = f.dataset.frame.replace(/\s*…$/, " ");
    showDraft(seed, true);
    draftText.focus && draftText.focus();
  });

  /* ---------- rules-based tidy-up (small, predictable set) ---------- */
  const SINGULARS = {
    information: 1, advice: 1, equipment: 1, staff: 1, people: 1, furniture: 1,
    machinery: 1, knowledge: 1, feedback: 1, software: 1, hardware: 1, luggage: 1, data: 1
  };

  function polish(raw) {
    let s = " " + String(raw || "").replace(/\s+/g, " ").trim() + " ";
    if (!s.trim()) return "";

    // standalone lowercase i
    s = s.replace(/\bi\b/g, "I");
    // a / an by the next letter
    s = s.replace(/\ba\s+([aeiou])/gi, (m, v) => "an " + v);
    s = s.replace(/\ban\s+([bcdfgjklmnpqrstvwxyz])/gi, (m, v) => "a " + v);
    // agreement slips that come up a lot in reply drills
    s = s.replace(/\b(am|is|are)\s+agree\b/gi, "agree");
    s = s.replace(/\bdiscuss\s+about\b/gi, "discuss");
    s = s.replace(/\breply\s+back\b/gi, "reply");
    s = s.replace(/\bmore\s+(better|cheaper|easier|faster|bigger|smaller|higher|lower|shorter|longer)\b/gi, "$1");
    s = s.replace(/\bcan\s?not\b/gi, "cannot");
    s = s.replace(/\bhow\s+much\s+is\s+the\s+price\b/gi, "what is the price");
    s = s.replace(/\bprice\s+is\s+(expensive|cheap)\b/gi, (m, w) => "price is " + (w.toLowerCase() === "expensive" ? "high" : "low"));
    s = s.replace(/\bI\s+very\s+(like|need|want)\b/gi, "I really $1");
    s = s.replace(/\bthe\s+same\s+like\b/gi, "the same as");
    s = s.replace(/\baccording\s+to\s+my\s+opinion\b/gi, "in my opinion");
    // uncountable plurals
    s = s.replace(/\b(informations|advices|equipments|staffs|furnitures|machineries|knowledges|feedbacks|softwares|luggages|peoples)\b/gi,
      (m) => { const k = m.toLowerCase().replace(/s$/, ""); return SINGULARS[k] ? k : m; });
    // tidy spaces before punctuation, then capitalise and finish the sentence
    s = s.replace(/\s+([,.!?;:])/g, "$1").replace(/\s+/g, " ").trim();
    s = s.replace(/^([a-z])/, (m) => m.toUpperCase());
    if (!/[.!?]$/.test(s)) s += ".";
    return s;
  }

  function choose(o) {
    if (busy) return;
    busy = true;
    say.clear();
    Speech.cancel();
    hideDraft();
    userBubble(o.en);
    picked.push(o.score || 1);
    $("#options").innerHTML = "";
    App.Store.practice("scene", cur.title, null, 40);

    setTimeout(() => {
      const sc = o.score || 1;
      if (o.reaction) npcBubble(o.reaction, o.reactionCn);
      tips.push({ tip: FB[sc], en: o.en, score: sc });
      noteBubble("<b>" + (sc >= 3 ? "Good" : sc === 2 ? "Workable" : "Weak") + ":</b> " + esc(FB[sc]));
      step++;
      setTimeout(() => renderTurn(), 700);
    }, 220);
  }

  function scoreFree(text, isOpen) {
    const t = " " + text.toLowerCase() + " ";
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const used = [];
    (cur.bank || []).forEach((b) => {
      const key = String(b).toLowerCase().split(/\s+/).slice(0, 2).join(" ");
      if (key && t.indexOf(key) >= 0 && used.indexOf(b) < 0) used.push(b);
    });
    let sc = 1;
    if (words >= (isOpen ? 4 : 7)) sc++;
    if (isOpen) {
      const linkers = /\b(because|so|since|but|although|if|usually|actually|depends|to be honest)\b/i;
      if (words >= 11 || linkers.test(text)) sc++;
    } else if (used.length >= 1) {
      sc++;
    }
    return { sc: Math.min(3, sc), words: words, used: used };
  }

  /* One answer path for typed seeds and voice: nothing is sent until the user confirms. */
  function submit(text) {
    const body = String(text || "").trim();
    if (busy || !cur || !body) return;
    const item = plan[step];
    if (item && item.type === "open") return submitOpen(body);

    const node = cur.nodes[item ? item.id : cur.order[step]];
    const best = node ? node.options.slice().sort((a, b) => b.score - a.score)[0] : null;
    const fixed = polish(body);
    const r = scoreFree(body, false);
    const why = r.sc >= 3
      ? "Complete: a buyer could reply straight away."
      : r.sc === 2
        ? "The point is there — add one detail: a number, a spec, or a timeframe."
        : "Short, so the buyer has to ask again. Two sentences is enough.";

    busy = true;
    say.clear();
    Speech.cancel();
    hideDraft();
    userBubble(body);
    App.Store.practice("scene", cur.title, null, 40);
    picked.push(r.sc);

    feedbackBubble(body, fixed, best ? best.en : "", why);

    tips.push({ tip: why, en: (best && best.en) || body, score: r.sc });

    setTimeout(() => {
      if (best && best.reaction) npcBubble(best.reaction, best.reactionCn);
      step++;
      setTimeout(() => renderTurn(), 1200);
    }, 1500);
  }

  function submitOpen(text) {
    busy = true;
    say.clear();
    Speech.cancel();
    hideDraft();
    userBubble(text);

    const r = scoreFree(text, true);
    picked.push(r.sc);
    App.Store.practice("scene", cur.title, null, 40);

    const fixed = polish(text);
    const why = r.sc >= 3
      ? "Complete: what, a reason, and enough length for me to answer."
      : r.sc === 2
        ? "Fine as it stands — one more clause (because… / so…) would make it flow."
        : "Short for an open answer. Two sentences: what, and why.";
    feedbackBubble(text, fixed, "", why, "");

    tips.push({ tip: "Open talk: " + why, en: text, score: r.sc });

    setTimeout(() => {
      const rc = REACT[r.sc];
      npcBubble(rc[0], rc[1]);
      step++;
      setTimeout(() => renderTurn(), 900);
    }, 1500);
  }

  /* ---------- voice-only reply box ---------- */
  const input = $("#freeInput");
  const sendBtn = $("#btnSendFree");
  const micBtn = $("#btnMicFree");
  const label = $(".reply-label");

  if (input) input.style.display = "none";
  if (sendBtn) sendBtn.style.display = "none";
  if (label) label.textContent = "Pick a line, or say your own";

  const wrap = document.createElement("div");
  wrap.className = "say-wrap";
  wrap.innerHTML =
    '<button class="btn solid mic-big" id="bigMic">🎤 Tap and speak your answer</button>' +
    '<p class="say-hint">Speak, then pause. Nothing is sent until you tap “Use this answer”.</p>' +
    '<div class="draft hidden" id="draft">' +
      '<p class="d-label">What I heard</p>' +
      '<p class="d-text" id="draftText" contenteditable="true" spellcheck="false"></p>' +
      '<div class="d-actions">' +
        '<button class="btn solid small" id="draftUse">Use this answer</button>' +
        '<button class="btn ghost small" id="draftAgain">Say it again</button>' +
        '<button class="btn ghost small" id="draftClear">Clear</button>' +
      "</div>" +
    "</div>";
  const freeRow = $(".free-row");
  if (freeRow) { freeRow.parentNode.insertBefore(wrap, freeRow); freeRow.style.display = "none"; }
  else $("#replyArea").appendChild(wrap);

  const bigMic = $("#bigMic");
  const draft = $("#draft");
  const draftText = $("#draftText");

  function hideDraft() { if (draft) draft.classList.add("hidden"); }

  function showDraft(text, keepSeed) {
    if (!draft) return;
    draftText.textContent = text || "";
    draft.classList.remove("hidden");
    if (!keepSeed) draftText.focus();
  }

  function stopMicUI() {
    const b = $("#bigMic");
    if (!b) return;
    b.classList.remove("rec");
    b.textContent = "🎤 Tap and speak your answer";
  }

  function startMic() {
    if (!Speech.supported()) { App.toast("Speech recognition is not available here — use Chrome or Edge."); return; }
    if (asr) { if (asr.stop) asr.stop(); return; }
    say.clear();
    Speech.cancel();
    bigMic.classList.add("rec");
    bigMic.textContent = "🎤 Listening… tap again when you finish";
    showDraft("", true);
    asr = Speech.listen({
      onInterim: (t) => { if (draftText) draftText.textContent = t || ""; },
      onFinal: (t) => {
        asr = null;
        stopMicUI();
        if (!t || !t.trim()) {
          hideDraft();
          App.toast("Nothing came through — tap the mic and speak again.", 2600);
          return;
        }
        showDraft(t, false);
      },
      onError: (e) => {
        asr = null;
        stopMicUI();
        hideDraft();
        if (e === "not-allowed" || e === "service-not-allowed") App.toast("Microphone blocked — allow it in the address bar.", 3000);
        else if (e !== "no-speech") App.toast("Recognition failed (" + e + "). Try once more.", 2600);
      }
    });
  }

  bigMic.addEventListener("click", startMic);

  $("#draftUse").addEventListener("click", () => {
    const t = (draftText.textContent || "").trim();
    if (!t) { draftText.focus(); return; }
    if (asr) { if (asr.stop) asr.stop(); }
    submit(t);
  });

  $("#draftAgain").addEventListener("click", () => { hideDraft(); startMic(); });
  $("#draftClear").addEventListener("click", () => { draftText.textContent = ""; draftText.focus(); });

  draftText.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#draftUse").click(); }
  });

  function finish() {
    $("#replyArea").classList.add("hidden");
    hideDraft();
    $("#stStep").textContent = total + " / " + total;
    $("#stBar").style.width = "100%";
    const n = picked.length || 1;
    const pct = Math.round((picked.reduce((a, b) => a + b, 0) / (n * 3)) * 100);
    const openCount = plan.filter((p) => p.type === "open").length;
    const uniq = [];
    tips.forEach((t) => { if (!uniq.some((u) => u.tip === t.tip)) uniq.push(t); });
    const sendable = uniq.filter((t) => t.tip.indexOf("Open talk: ") !== 0);
    const openTips = uniq.filter((t) => t.tip.indexOf("Open talk: ") === 0);
    const openGood = openTips.filter((t) => (t.score || 0) >= 3).length;
    const meta = ITEM[cur.id] || {};

    const r = $("#recap");
    r.classList.remove("hidden");
    r.innerHTML =
      "<h3>Recap · " + esc(meta.title || cur.title) + "</h3>" +
      '<p class="rsub">' + total + (total > 1 ? " rounds" : " round") + " done" +
      (openCount ? ", " + openCount + " of them open talk" : "") +
      ". The score is estimated from the wording you chose.</p>" +
      '<div class="rrow">' +
      '<div class="rbox"><span>Score</span><strong>' + pct + "</strong></div>" +
      '<div class="rbox"><span>Rounds</span><strong>' + n + "</strong></div>" +
      '<div class="rbox"><span>Notes</span><strong>' + uniq.length + "</strong></div>" +
      "</div>" +
      (openCount ? '<p class="rsub" style="margin-top:-6px">Open talk: ' + openCount + " rounds, " + openGood + " of them complete.</p>" : "") +
      '<p class="reply-label" style="margin-bottom:6px">Take these away</p>' +
      '<ul class="rlist">' + sendable.slice(0, 6).map((t) => "<li>" + esc(t.en) + "</li>").join("") + "</ul>" +
      '<div class="ractions"><button class="btn solid" id="rcAgain">Run it again</button>' +
      (total < 10 ? '<button class="btn ghost" id="rcTen">Go to 10 rounds</button>' : "") +
      (total < 15 ? '<button class="btn ghost" id="rcFifteen">Go to 15 rounds</button>' : "") +
      '<button class="btn ghost" id="rcOther">Back to library</button></div>';

    $("#rcAgain").addEventListener("click", () => openScene(cur.id, total));
    const ten = $("#rcTen");
    if (ten) ten.addEventListener("click", () => openScene(cur.id, 10));
    const fifteen = $("#rcFifteen");
    if (fifteen) fifteen.addEventListener("click", () => openScene(cur.id, 15));
    $("#rcOther").addEventListener("click", () => { closeScene(); window.App.switchView("scenes"); });

    const title = meta.title || cur.title;
    App.Store.practice("scene", title + " (done)", pct, 30);
    scrollChat();
  }

  const fab = document.createElement("button");
  fab.className = "fab-custom";
  fab.innerHTML = "<span>＋</span>Custom lesson";
  fab.addEventListener("click", () => { if (window.Custom) Custom.form(); });
  $("#view-scenes").appendChild(fab);

  if (window.Custom) Custom.setOnChange(() => renderAll());

  window.Scenes = { open: openScene, items: ITEMS };
  renderAll();
})();
