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
    trade: ["The main reason is …", "It depends on the quantity — …", "What I'd suggest is …"],
    daily: ["To be honest, …", "It depends — usually I …", "The thing is, …"],
    work: ["From my side, …", "What I'd do first is …", "To put it simply, …"],
    travel: ["If I were you, I'd …", "It's worth …", "The easiest way is …"]
  };
  const REACT = {
    3: "That's clear — I've got what I need.",
    2: "Okay, I follow you. Could you give me one example?",
    1: "Sorry, I didn't quite catch that. Could you say it again, a bit slower?"
  };
  const FB = {
    3: "Natural — that is how a buyer would actually say it.",
    2: "Understandable. Tighten it with a number or a reason.",
    1: "Too short — the buyer will have to ask again."
  };

  let cur = null;
  let plan = [];
  let total = 0;
  let step = 0;
  let picked = [];
  let tips = [];
  let busy = false;
  let asr = null;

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
    const opts = [base, 5, 10].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b);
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
    $("#studio").classList.remove("hidden");
    document.body.style.overflow = "hidden";
    renderLen();
    updateProgress();
    setTimeout(() => renderTurn(), 120);
  }

  function closeScene() {
    $("#studio").classList.add("hidden");
    document.body.style.overflow = "";
    Speech.cancel();
    if (asr && asr.abort) { try { asr.abort(); } catch (e) {} }
    asr = null;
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

  function npcBubble(text) {
    const div = document.createElement("div");
    div.className = "msg";
    div.innerHTML = '<div class="avatar">🧑‍💼</div>' +
      '<div class="bubble"><p class="en">' + esc(text) + "</p>" +
      '<button class="play">🔊 Play again</button></div>';
    $(".play", div).addEventListener("click", () => Speech.speak(text, { rate: 0.9 }));
    $("#chat").appendChild(div);
    scrollChat();
    Speech.speak(text, { rate: 0.92 });
  }

  function userBubble(text) {
    const div = document.createElement("div");
    div.className = "msg me";
    div.innerHTML = '<div class="avatar">🙋</div><div class="bubble"><p class="en">' + esc(text) + "</p></div>";
    $("#chat").appendChild(div);
    scrollChat();
  }

  function noteBubble(html) {
    const div = document.createElement("div");
    div.className = "msg note";
    div.innerHTML = '<div class="bubble">' + html + "</div>";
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
    npcBubble(node.npc);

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
    const pair = pool[k % pool.length];
    if (k === 0) noteBubble("<b>Open talk.</b> The scripted part is over. From here I only ask about this lesson — answer in your own words.");
    npcBubble(pair[0]);

    const frames = FRAMES[c] || FRAMES.daily;
    $("#options").innerHTML =
      '<p class="open-hint">No options this round. Start with one of these:</p><div class="open-frames">' +
      frames.map((f) => '<button type="button" data-frame="' + esc(f) + '">' + esc(f) + "</button>").join("") +
      "</div>";
    $("#replyArea").classList.remove("hidden");
    scrollChat();
  }

  $("#options").addEventListener("click", (e) => {
    const f = e.target.closest("[data-frame]");
    if (!f) return;
    const input = $("#freeInput");
    input.value = f.dataset.frame.replace(/\s*…$/, " ");
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  });

  function choose(o) {
    if (busy) return;
    busy = true;
    Speech.cancel();
    userBubble(o.en);
    picked.push(o.score || 1);
    $("#options").innerHTML = "";
    App.Store.practice("scene", cur.title, null, 40);

    setTimeout(() => {
      const sc = o.score || 1;
      if (o.reaction) npcBubble(o.reaction);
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
    if (words >= 8) sc++;
    if (isOpen) {
      const linkers = /\b(because|so|since|but|although|if|usually|actually|depends|to be honest)\b/i;
      if (words >= 14 || linkers.test(text)) sc++;
    } else if (used.length >= 1) {
      sc++;
    }
    return { sc: Math.min(3, sc), words: words, used: used };
  }

  function sendFree() {
    if (busy || !cur) return;
    const input = $("#freeInput");
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    const item = plan[step];
    if (item && item.type === "open") return sendOpen(text, input);

    const node = cur.nodes[item ? item.id : cur.order[step]];
    const best = node ? node.options.slice().sort((a, b) => b.score - a.score)[0] : null;

    busy = true;
    Speech.cancel();
    userBubble(text);
    input.value = "";
    picked.push(best ? best.score : 2);
    App.Store.practice("scene", cur.title, null, 40);

    setTimeout(() => {
      if (best) {
        noteBubble("<b>One way to say it:</b> " + esc(best.en));
        tips.push({ tip: FB[best.score || 1], en: best.en, score: best.score || 1 });
        if (best.reaction) setTimeout(() => npcBubble(best.reaction), 500);
      }
      step++;
      setTimeout(() => renderTurn(), 900);
    }, 200);
  }

  function sendOpen(text, input) {
    busy = true;
    Speech.cancel();
    userBubble(text);
    input.value = "";

    const r = scoreFree(text, true);
    picked.push(r.sc);
    App.Store.practice("scene", cur.title, null, 40);

    const hitTxt = r.used.length
      ? "You used: " + r.used.slice(0, 3).join(", ")
      : "Try one word from this lesson — it helps me answer";
    const tipTxt = r.sc >= 3
      ? "Complete: content, a reason, and enough length."
      : r.sc === 2
        ? "The idea is there. Add a reason (because…) or one example."
        : "Too short — it invites a follow-up question. Give me what and why.";
    tips.push({ tip: "Open talk: " + tipTxt, en: text, score: r.sc });
    noteBubble("<b>" + (r.sc >= 3 ? "Sounded natural" : r.sc === 2 ? "Clear enough, go deeper" : "I would ask again") + ":</b> " +
      esc(tipTxt) + ' <span style="opacity:.8">(' + esc(hitTxt) + ")</span>");

    setTimeout(() => {
      npcBubble(REACT[r.sc]);
      step++;
      setTimeout(() => renderTurn(), 800);
    }, 220);
  }

  $("#btnSendFree").addEventListener("click", sendFree);
  $("#freeInput").addEventListener("keydown", (e) => { if (e.key === "Enter") sendFree(); });

  $("#btnMicFree").addEventListener("click", () => {
    if (!Speech.supported()) { App.toast("Speech recognition is not available here — use Chrome or Edge."); return; }
    const btn = $("#btnMicFree");
    btn.classList.add("rec");
    Speech.cancel();
    asr = Speech.listen({
      onInterim: (t) => { $("#freeInput").value = t; },
      onFinal: (t) => { $("#freeInput").value = t; btn.classList.remove("rec"); }
    });
    setTimeout(() => btn.classList.remove("rec"), 8000);
  });

  function finish() {
    $("#replyArea").classList.add("hidden");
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
      (total < 10 ? '<button class="btn ghost" id="rcLonger">Go to 10 rounds</button>' : "") +
      '<button class="btn ghost" id="rcOther">Back to library</button></div>';

    $("#rcAgain").addEventListener("click", () => openScene(cur.id, total));
    const longer = $("#rcLonger");
    if (longer) longer.addEventListener("click", () => openScene(cur.id, 10));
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
