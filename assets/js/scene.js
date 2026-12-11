/* 情景训练：场景库 + 对话引擎
   全部课程统一按雅思/托福 5.5–6.5 “能和外国人顺畅交流”的口语水平写。
   每门课可选 3（原课）/ 5 / 10 轮；脚本走完后自动进入开放对话。 */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const COVERS = window.COVERS || {};

  const LIB = {
    booth: { cat: "trade", cv: 1 }, quote: { cat: "trade", cv: 2 }, price: { cat: "trade", cv: 3 },
    follow: { cat: "trade", cv: 4 }, factory: { cat: "trade", cv: 5 }, complaint: { cat: "trade", cv: 6 },
    invite: { cat: "trade", cv: 7 }, sample: { cat: "trade", cv: 8 }, payment: { cat: "trade", cv: 1 },
    shipping: { cat: "trade", cv: 2 }, catalog: { cat: "trade", cv: 3 }, reorder: { cat: "trade", cv: 4 },
    smalltalk: { cat: "daily", cv: 5 }, restaurant: { cat: "daily", cv: 6 }, shopping: { cat: "daily", cv: 7 },
    coffee: { cat: "daily", cv: 2 }, barber: { cat: "daily", cv: 4 }, doctor: { cat: "daily", cv: 6 },
    gym: { cat: "daily", cv: 8 }, rent: { cat: "daily", cv: 1 }, parcel: { cat: "daily", cv: 3 },
    bank: { cat: "daily", cv: 5 }, sim: { cat: "daily", cv: 7 }, neighbor: { cat: "daily", cv: 2 },
    weekend: { cat: "daily", cv: 4 }, grocery: { cat: "daily", cv: 6 }, cinema: { cat: "daily", cv: 8 },
    pet: { cat: "daily", cv: 1 }, sports: { cat: "daily", cv: 3 },
    taxi: { cat: "travel", cv: 8 }, travel: { cat: "travel", cv: 1 },
    customs: { cat: "travel", cv: 2 }, wayfinding: { cat: "travel", cv: 3 },
    meeting: { cat: "work", cv: 4 }, colleague: { cat: "work", cv: 5 },
    interview: { cat: "work", cv: 6 }, presentation: { cat: "work", cv: 7 }
  };

  const CATS = [
    { id: "all", name: "全部课程" }, { id: "mine", name: "我的AI课" },
    { id: "trade", name: "外贸展会" }, { id: "work", name: "职场商务" },
    { id: "daily", name: "日常生活" }, { id: "travel", name: "出国旅游" },
    { id: "recent", name: "最近学过" }
  ];

  const RAW = [].concat(
    window.SCENARIOS || [], window.SCENARIOS_B || [], window.SCENARIOS_C || [],
    window.SCENARIOS_D || [], window.SCENARIOS_E || [],
    window.SCENARIOS_F || [], window.SCENARIOS_G || []
  );
  const BY_ID = {};
  RAW.forEach((s) => { BY_ID[s.id] = s; });

  const ITEMS = RAW.map((s, i) => {
    const m = LIB[s.id] || s._meta || { cat: "trade" };
    return {
      id: s.id, s: s, cat: m.cat, cv: m.cv || ((i % 8) + 1),
      title: s.title, sub: s.subtitle, icon: s.icon || "🧩",
      rounds: (s.order || []).length, min: s.minutes, scene: s.scene,
      cover: COVERS[s.id] || ""
    };
  });

  function catOf(id) {
    if (LIB[id] && LIB[id].cat) return LIB[id].cat;
    const s = BY_ID[id];
    if (s && s._meta && s._meta.cat) return s._meta.cat;
    return "trade";
  }

  const OPENQ = {
    trade: [
      ["Before we go further — how do you usually handle after-sales in our market?", "先问一句，你们在我们市场一般怎么处理售后？"],
      ["What's a realistic lead time if we order twice as much?", "如果我们订双倍量，实际交期是多久？"],
      ["Which of your models sells best here, and why?", "你们哪款在我们这卖得最好，为什么？"],
      ["If I visit your factory next month, what would you show me first?", "我下月去你们工厂，你最先带我看什么？"],
      ["What's the biggest complaint your customers have had this year?", "今年客户最大的抱怨是什么？"],
      ["If I asked for a lower price, what could you take out of the offer?", "如果我要降价，你能去掉哪些部分？"]
    ],
    daily: [
      ["By the way, is this your first time in this city?", "顺便问，你是第一次来这个城市吗？"],
      ["What do you usually do after work?", "你下班后一般做什么？"],
      ["Any plans for the weekend?", "周末有安排吗？"],
      ["How long have you been living around here?", "你在这一带住多久了？"],
      ["What's the one thing you'd change about this place?", "这地方你最想改的一点是什么？"],
      ["Do you prefer eating out or cooking at home, and why?", "你更喜欢外面吃还是自己做？为什么？"]
    ],
    work: [
      ["Could you walk me through how your team is set up?", "你能说说你们团队怎么分工吗？"],
      ["What's the part of this job you find hardest?", "这份工作你觉得最难的是哪部分？"],
      ["If we had to cut the budget by twenty percent, where would you start?", "如果预算砍两成，你从哪开始省？"],
      ["How do you usually follow up after a meeting like this?", "这种会开完你一般怎么跟进？"],
      ["What would you need from me to move faster?", "要我提供什么你能推进得快些？"],
      ["How do you handle it when two colleagues disagree?", "两个同事意见不合你怎么处理？"]
    ],
    travel: [
      ["How many days are you staying, and what's on your list?", "你待几天，想去哪些地方？"],
      ["Do you prefer trains or flights for this route?", "这条线路你更喜欢火车还是飞机？"],
      ["What's the local food I shouldn't miss?", "有什么本地吃的不能错过？"],
      ["Is it safe to walk around at night here?", "这一带晚上走路安全吗？"],
      ["Which season would you come back in?", "你会挑哪个季节再来？"],
      ["Any tips for getting around without a car?", "没车的话怎么出行方便？"]
    ]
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

  let cat = "all";
  let q = "";
  let cur = null;
  let plan = [];
  let total = 0;
  let step = 0;
  let picked = [];
  let tips = [];
  let busy = false;
  let asr = null;

  function counts() {
    const m = {};
    const h = (window.App && App.Store && App.Store.data.history) || [];
    h.forEach((x) => {
      if (x.type !== "scene") return;
      const t = String(x.label || "").replace("（完成）", "");
      m[t] = (m[t] || 0) + 1;
    });
    return m;
  }

  function recentItems() {
    const out = [];
    const h = (window.App && App.Store && App.Store.data.history) || [];
    h.forEach((x) => {
      if (x.type !== "scene") return;
      const t = String(x.label || "").replace("（完成）", "");
      const it = ITEMS.filter((i) => i.title === t)[0];
      if (it && !out.some((o) => o.id === it.id)) out.push(it);
    });
    return out;
  }

  function customs() {
    return (window.Custom ? Custom.all() : []).map((c) => ({
      id: c.id, custom: true, title: c.name,
      sub: c.who + " · " + c.points.length + " 个要点",
      icon: "✍️", cover: "", cat: "mine",
      rounds: 1, min: 2, scene: "自定义 · 话术自查"
    }));
  }

  function inCat(it) {
    if (cat === "all") return true;
    if (cat === "mine") return !!it.custom;
    if (cat === "recent") return recentItems().some((r) => r.id === it.id);
    return it.cat === cat;
  }

  function matched(it) {
    if (!q) return true;
    const hay = (it.title + " " + it.sub + " " + it.scene).toLowerCase();
    return q.split(/\s+/).every((w) => hay.indexOf(w) >= 0);
  }

  function filtered() { return ITEMS.filter((it) => inCat(it) && matched(it)); }

  function renderRail() {
    const html = CATS.map((c) => {
      let n;
      if (c.id === "all") n = ITEMS.length;
      else if (c.id === "recent") n = recentItems().length;
      else if (c.id === "mine") n = customs().length;
      else n = ITEMS.filter((i) => i.cat === c.id).length;
      return '<button data-cat="' + c.id + '" class="' + (cat === c.id ? "active" : "") + '">' + esc(c.name) + "<i>" + n + " 课</i></button>";
    }).join("");
    $("#catRail").innerHTML = html;
  }

  function renderDaily() {
    const card = $("#dailyCard");
    if (cat === "mine") { card.style.display = "none"; return; }
    card.style.display = "";
    const pool = ITEMS.filter((i) => i.cat === "trade");
    const pool2 = pool.length ? pool : ITEMS;
    const idx = Math.floor(Date.now() / 86400000) % pool2.length;
    const it = pool2[idx];
    card.innerHTML =
      '<div class="dc-left"><span class="dc-tag">每日一练</span>' +
      '<strong>' + it.icon + " " + esc(it.title) + '</strong>' +
      '<p>' + esc(it.sub) + " · 原课 " + it.rounds + " 轮，可选 5 / 10 轮 · 约 " + it.min + ' 分钟</p></div>' +
      '<button class="btn solid small" data-daily="' + it.id + '">开始 →</button>';
  }

  function cardHTML(it) {
    const cm = counts();
    const n = cm[it.title] || 0;
    const photo = it.cover && !it.custom;
    return (
      '<div class="lib-card' + (it.custom ? " is-custom" : "") + '" data-id="' + it.id + '"' + (it.custom ? ' data-custom="1"' : "") + ">" +
      '<div class="cv cv' + it.cv + (photo ? " has-photo" : "") + '">' +
      (photo ? '<img src="' + esc(it.cover) + '" alt="" loading="lazy">' : "") +
      '<span class="cv-emoji">' + it.icon + "</span>" +
      (it.custom ? '<button class="lc-del" data-del="' + it.id + '" title="删除">×</button>' : "") +
      "</div>" +
      '<div class="lc-body"><h3>' + esc(it.title) + (it.custom ? '<i class="pill">自定义</i>' : '<i class="pill">' + it.rounds + ' 轮起</i>') + "</h3>" +
      "<p>" + esc(it.sub) + "</p>" +
      '<div class="lc-foot"><span>' + esc(it.scene) + (it.custom ? "" : " · " + it.min + " 分钟") + "</span>" +
      (n ? '<span class="done">已练 ' + n + " 次</span>" : "") + "</div></div>" +
      '<span class="lc-go">' + (it.custom ? "练一遍 →" : "开始 →") + "</span></div>"
    );
  }

  function renderList() {
    const box = $("#libList");
    if (cat === "mine") {
      const mine = customs().filter(matched);
      box.innerHTML = '<div class="lib-card new-card" id="newCustomCard"><div class="nc-inner"><span>＋</span><strong>创建自定义课</strong><p>把你的产品、报价、话术写成要点，我来扮客户考你。</p></div></div>' + mine.map(cardHTML).join("") +
        (mine.length ? "" : '<p class="empty">还没有自定义课。点上面的卡片，两分钟就能建一门。</p>');
      return;
    }
    const list = filtered();
    if (!list.length) { box.innerHTML = '<p class="empty">这个分类下还没有场景，换个分类或搜别的词试试。</p>'; return; }
    box.innerHTML = list.map(cardHTML).join("");
  }

  function renderAll() { renderRail(); renderDaily(); renderList(); }

  $("#catRail").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    cat = b.dataset.cat;
    renderAll();
  });

  $("#sceneSearch").addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); renderList(); });

  $("#dailyCard").addEventListener("click", (e) => {
    const b = e.target.closest("[data-daily]");
    if (b) openScene(b.dataset.daily);
  });

  $("#libList").addEventListener("click", (e) => {
    if (e.target.closest("#newCustomCard")) { if (window.Custom) Custom.form(); return; }
    const del = e.target.closest("[data-del]");
    if (del) { e.stopPropagation(); if (window.Custom) Custom.remove(del.dataset.del); return; }
    const card = e.target.closest(".lib-card");
    if (!card) return;
    const id = card.dataset.id;
    if (card.dataset.custom && window.Custom) Custom.open(id);
    else openScene(id);
  });

  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList.contains("has-photo")) {
      t.parentNode.classList.remove("has-photo");
      t.remove();
    }
  }, true);

  /* ---------- 训练室 ---------- */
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

  function renderOpen(k) {
    busy = false;
    const c = catOf(cur.id);
    const pool = OPENQ[c] || OPENQ.daily;
    const pair = pool[k % pool.length];
    if (k === 0) noteBubble("<b>开放对话：</b>脚本走完了。接下来我随口问，你自由回答，不用挑选项。");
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

  renderAll();
  window.Scenes = { open: openScene, items: ITEMS };
})();
