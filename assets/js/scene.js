/* 训练室：轮数选择 + 脚本轮 + 场景专属开放对话 + 复盘 */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const ITEMS = SceneLib.items;
  const BY_ID = SceneLib.byId;
  const renderAll = SceneLib.renderAll;
  const catOf = SceneLib.catOf;

  /* 兵底题库：只给没写专属题的场景（自定义课等）用 */
  const OPENQ = {
    trade: [["Anything else you'd like to know from our side?", "我们这边还有什么你想知道的？"]],
    daily: [["Anything else you'd like to add?", "还有别的想补充吗？"]],
    work: [["What's blocking your side right now?", "你那边现在卡在哪？"]],
    travel: [["Is there anything you'd recommend nearby?", "附近有什么你推荐的吗？"]]
  };
  const FRAMES = {
    trade: ["The main reason is …", "It depends on the quantity — …", "What I'd suggest is …"],
    daily: ["To be honest, …", "It depends — usually I …", "The thing is, …"],
    work: ["From my side, …", "What I'd do first is …", "To put it simply, …"],
    travel: ["If I were you, I'd …", "It's worth …", "The easiest way is …"]
  };
  const REACT = {
    3: ["That's clear — I've got what I need.", "说得很清楚，我要的信息都有了。"],
    2: ["Okay, I follow you. Could you give me one example?", "我大致跟上了，能举个例子吗？"],
    1: ["Sorry, I didn't quite catch that. Could you say it again, a bit slower?", "抱歉没听清，能慢一点再说一遍吗？"]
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
    lenRow.innerHTML = '<span>对话轮数</span>' + opts.map((v) =>
      '<button data-len="' + v + '" class="' + (v === total ? "on" : "") + '">' + v + " 轮" +
      (v === base ? " · 原课" : v > base ? " · 含开放对话" : "") + "</button>"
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
    const base = (s.order || []).length;
    const openN = Math.max(0, total - base);
    const estMin = Math.max(3, Math.round(s.minutes * total / Math.max(1, base)));
    $("#stSceneName").textContent = (s.icon || "🧩") + " " + s.title;
    $("#stSceneSub").textContent = s.scene + " · " + total + " 轮" +
      (openN ? "（含 " + openN + " 轮开放对话）" : "") + " · 约 " + estMin + " 分钟";
    $("#stGoal").textContent = s.goal;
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

  function npcBubble(text, cn) {
    const div = document.createElement("div");
    div.className = "msg";
    div.innerHTML = '<div class="avatar">🧑‍💼</div>' +
      '<div class="bubble"><p class="en">' + esc(text) + '</p><p class="cn">' + esc(cn || "") + "</p>" +
      '<button class="play">🔊 再听一遍</button></div>';
    $(".play", div).addEventListener("click", () => Speech.speak(text, { rate: 0.9 }));
    $("#chat").appendChild(div);
    scrollChat();
    Speech.speak(text, { rate: 0.92 });
  }

  function userBubble(text, cn) {
    const div = document.createElement("div");
    div.className = "msg me";
    div.innerHTML = '<div class="avatar">🙋</div><div class="bubble"><p class="en">' + esc(text) + "</p>" +
      (cn ? '<p class="cn">' + esc(cn) + "</p>" : "") + "</div>";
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
    npcBubble(node.npc, node.cn);

    const box = $("#options");
    box.innerHTML = "";
    node.options.forEach((o, idx) => {
      const b = document.createElement("button");
      b.className = "opt";
      b.dataset.i = idx;
      b.innerHTML = '<span class="o-en">' + esc(o.en) + '</span><span class="o-cn">' + esc(o.cn) + "</span>";
      b.addEventListener("click", () => choose(o));
      box.appendChild(b);
    });
    $("#replyArea").classList.remove("hidden");
    scrollChat();
  }

  /* 每门课自己的开放题（window.SOPEN），没写的才回退到分类题库 */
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
    if (k === 0) noteBubble("<b>开放对话：</b>脚本走完了。接下来只聊这门课的事，我随口问，你自由回答。");
    npcBubble(pair[0], pair[1]);

    const frames = FRAMES[c] || FRAMES.daily;
    $("#options").innerHTML =
      '<p class="open-hint">这轮没有选项，用这些句式起头就好：</p><div class="open-frames">' +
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

  function gradeLabel(sc) {
    if (sc >= 3) return "很地道";
    if (sc === 2) return "能用，但可以更准";
    return "对方可能听不太明白";
  }

  function choose(o) {
    if (busy) return;
    busy = true;
    Speech.cancel();
    userBubble(o.en, o.cn);
    picked.push(o.score || 1);
    $("#options").innerHTML = "";
    App.Store.practice("scene", cur.title, null, 40);

    setTimeout(() => {
      if (o.reaction) npcBubble(o.reaction, o.reactionCn);
      if (o.tip) {
        tips.push({ tip: o.tip, en: o.en, score: o.score });
        noteBubble("<b>" + gradeLabel(o.score) + "：</b>" + esc(o.tip));
      }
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
    userBubble(text, "");
    input.value = "";
    picked.push(best ? best.score : 2);
    App.Store.practice("scene", cur.title, null, 40);

    setTimeout(() => {
      if (best) {
        noteBubble("<b>参考说法：</b>" + esc(best.en) + "<br><span style='opacity:.8'>" + esc(best.tip) + "</span>");
        tips.push({ tip: best.tip, en: best.en, score: best.score });
        if (best.reaction) setTimeout(() => npcBubble(best.reaction, best.reactionCn), 500);
      }
      step++;
      setTimeout(() => renderTurn(), 900);
    }, 200);
  }

  function sendOpen(text, input) {
    busy = true;
    Speech.cancel();
    userBubble(text, "");
    input.value = "";

    const r = scoreFree(text, true);
    picked.push(r.sc);
    App.Store.practice("scene", cur.title, null, 40);

    const hitTxt = r.used.length
      ? "用上了本课词语：" + r.used.slice(0, 3).join("、")
      : "可以再用一个本课词，对方更好接话";
    const tipTxt = r.sc >= 3
      ? "说全了：有内容、有理由，句子也够长。"
      : r.sc === 2
        ? "意思到了，再补一句原因（because…）或一个具体例子。"
        : "太短了，容易被反问。至少给「是什么 + 为什么」两句。";
    tips.push({ tip: "开放对话：" + tipTxt, en: text, score: r.sc });
    noteBubble("<b>" + (r.sc >= 3 ? "回应得很自然" : r.sc === 2 ? "能听懂，可以再具体" : "对方会想再确认一遍") + "：</b>" +
      esc(tipTxt) + ' <span style="opacity:.8">（' + esc(hitTxt) + "）</span>");

    setTimeout(() => {
      const rc = REACT[r.sc];
      npcBubble(rc[0], rc[1]);
      step++;
      setTimeout(() => renderTurn(), 800);
    }, 220);
  }

  $("#btnSendFree").addEventListener("click", sendFree);
  $("#freeInput").addEventListener("keydown", (e) => { if (e.key === "Enter") sendFree(); });

  $("#btnMicFree").addEventListener("click", () => {
    if (!Speech.supported()) { App.toast("这个浏览器不支持语音识别，建议用 Chrome 或 Edge"); return; }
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
    const sendable = uniq.filter((t) => t.tip.indexOf("开放对话：") !== 0);
    const openTips = uniq.filter((t) => t.tip.indexOf("开放对话：") === 0);
    const openGood = openTips.filter((t) => (t.score || 0) >= 3).length;

    const r = $("#recap");
    r.classList.remove("hidden");
    r.innerHTML =
      "<h3>复盘 · " + esc(cur.title) + "</h3>" +
      '<p class="rsub">' + total + " 轮对话完成" + (openCount ? "，其中开放对话 " + openCount + " 轮" : "") + "。地道度按你选的说法和回答估算，满分 100。</p>" +
      '<div class="rrow">' +
      '<div class="rbox"><span>本轮地道度</span><strong>' + pct + " 分</strong></div>" +
      '<div class="rbox"><span>完成回合</span><strong>' + n + "</strong></div>" +
      '<div class="rbox"><span>收到提示</span><strong>' + uniq.length + "</strong></div>" +
      "</div>" +
      (openCount ? '<p class="rsub" style="margin-top:-6px">开放对话：' + openCount + " 轮，其中 " + openGood + " 轮说全了（有内容、有理由）。</p>" : "") +
      '<p class="reply-label" style="margin-bottom:6px">带走这几句</p>' +
      '<ul class="rlist">' + sendable.slice(0, 6).map((t) => "<li>" + esc(t.en) + "</li>").join("") + "</ul>" +
      '<div class="ractions"><button class="btn solid" id="rcAgain">再练一次</button>' +
      (total < 10 ? '<button class="btn ghost" id="rcLonger">挑战 10 轮</button>' : "") +
      '<button class="btn ghost" id="rcOther">回场景库</button></div>';

    $("#rcAgain").addEventListener("click", () => openScene(cur.id, total));
    const longer = $("#rcLonger");
    if (longer) longer.addEventListener("click", () => openScene(cur.id, 10));
    $("#rcOther").addEventListener("click", () => { closeScene(); window.App.switchView("scenes"); });

    App.Store.practice("scene", cur.title + "（完成）", pct, 30);
    scrollChat();
  }

  const head = $(".studio-head");
  const toggle = document.createElement("button");
  toggle.className = "btn ghost small";
  toggle.textContent = "中文 显示";
  toggle.addEventListener("click", () => {
    const off = $("#studio").classList.toggle("hide-cn");
    toggle.textContent = off ? "中文 隐藏" : "中文 显示";
    toggle.classList.toggle("on", off);
  });
  head.insertBefore(toggle, $(".studio-progress"));

  const fab = document.createElement("button");
  fab.className = "fab-custom";
  fab.innerHTML = "<span>＋</span>自定义课";
  fab.addEventListener("click", () => { if (window.Custom) Custom.form(); });
  $("#view-scenes").appendChild(fab);

  if (window.Custom) Custom.setOnChange(() => renderAll());

  window.Scenes = { open: openScene, items: ITEMS };
  renderAll();
})();
