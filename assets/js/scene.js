/* 情景训练：场景库（分类 / 难度 / 搜索 / 我的AI课）+ 对话引擎 */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const COVERS = window.COVERS || {};

  /* ---------- 场景库元信息（分类 / 难度 / 封面） ---------- */
  const LIB = {
    booth: { cat: "trade", level: "A2", cv: 1 },
    quote: { cat: "trade", level: "B1", cv: 2 },
    price: { cat: "trade", level: "B1", cv: 3 },
    follow: { cat: "trade", level: "B1", cv: 4 },
    factory: { cat: "trade", level: "B1", cv: 5 },
    complaint: { cat: "trade", level: "B1", cv: 6 },
    invite: { cat: "trade", level: "A2", cv: 7 },
    sample: { cat: "trade", level: "B1", cv: 8 },
    payment: { cat: "trade", level: "B1", cv: 1 },
    shipping: { cat: "trade", level: "A2", cv: 2 },
    catalog: { cat: "trade", level: "A2", cv: 3 },
    reorder: { cat: "trade", level: "B1", cv: 4 },
    smalltalk: { cat: "daily", level: "A2", cv: 5 },
    restaurant: { cat: "daily", level: "A1", cv: 6 },
    shopping: { cat: "daily", level: "A2", cv: 7 },
    taxi: { cat: "travel", level: "A2", cv: 8 },
    travel: { cat: "travel", level: "A1", cv: 1 },
    customs: { cat: "travel", level: "A2", cv: 2 },
    wayfinding: { cat: "travel", level: "A1", cv: 3 },
    meeting: { cat: "work", level: "B1", cv: 4 },
    colleague: { cat: "work", level: "A2", cv: 5 },
    interview: { cat: "work", level: "A2", cv: 6 },
    presentation: { cat: "work", level: "B1", cv: 7 }
  };

  const CATS = [
    { id: "all", name: "全部课程" },
    { id: "mine", name: "我的AI课" },
    { id: "trade", name: "外贸展会" },
    { id: "work", name: "职场商务" },
    { id: "daily", name: "日常生活" },
    { id: "travel", name: "出国旅游" },
    { id: "recent", name: "最近学过" }
  ];

  const RAW = [].concat(window.SCENARIOS || [], window.SCENARIOS_B || [], window.SCENARIOS_C || [], window.SCENARIOS_D || [], window.SCENARIOS_E || []);
  const BY_ID = {};
  RAW.forEach((s) => { BY_ID[s.id] = s; });

  const ITEMS = RAW.map((s, i) => {
    const m = LIB[s.id] || s._meta || { cat: "trade", level: "A2", cv: (i % 8) + 1 };
    return {
      id: s.id, s: s, cat: m.cat, level: m.level, cv: m.cv || ((i % 8) + 1),
      title: s.title, sub: s.subtitle, icon: s.icon || "🧩",
      rounds: (s.order || []).length, min: s.minutes, scene: s.scene,
      cover: COVERS[s.id] || ""
    };
  });

  /* ---------- 状态 ---------- */
  let cat = "all";
  let lvl = "all";
  let q = "";
  let cur = null;
  let step = 0;
  let picked = [];
  let tips = [];
  let busy = false;
  let asr = null;

  /* ---------- 本地练习次数 ---------- */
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
      icon: "✍️", level: "DIY", cover: "", cat: "mine",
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

  function filtered() {
    return ITEMS.filter((it) => inCat(it) && (lvl === "all" || it.level === lvl) && matched(it));
  }

  /* ---------- 左侧分类 ---------- */
  function renderRail() {
    const html = CATS.map((c) => {
      let n;
      if (c.id === "all") n = ITEMS.length + customs().length;
      else if (c.id === "recent") n = recentItems().length;
      else if (c.id === "mine") n = customs().length;
      else n = ITEMS.filter((i) => i.cat === c.id).length;
      return '<button data-cat="' + c.id + '" class="' + (cat === c.id ? "active" : "") + '">' + esc(c.name) + "<i>" + n + " 课</i></button>";
    }).join("");
    $("#catRail").innerHTML = html;
  }

  /* ---------- 难度筛选 ---------- */
  function renderChips() {
    const pool = ITEMS.filter(inCat);
    const defs = [{ id: "all", name: "全部难度" }, { id: "A1", name: "A1 入门" }, { id: "A2", name: "A2 初级" }, { id: "B1", name: "B1 中级" }];
    $("#levelChips").innerHTML = defs.map((d) => {
      const n = d.id === "all" ? pool.length : pool.filter((i) => i.level === d.id).length;
      return '<button class="chip' + (lvl === d.id ? " active" : "") + '" data-lvl="' + d.id + '">' + esc(d.name) + (n ? "" : " · 0") + "</button>";
    }).join("");
  }

  /* ---------- 每日一练 ---------- */
  function renderDaily() {
    const pool = ITEMS.filter((i) => i.cat === "trade" && i.level !== "B1");
    const pool2 = pool.length ? pool : ITEMS;
    const idx = Math.floor(Date.now() / 86400000) % pool2.length;
    const it = pool2[idx];
    $("#dailyCard").innerHTML =
      '<div class="dc-left"><span class="dc-tag">每日一练</span>' +
      '<strong>' + it.icon + " " + esc(it.title) + '</strong>' +
      '<p>' + esc(it.sub) + " · " + it.rounds + " 轮 · 约 " + it.min + ' 分钟</p></div>' +
      '<button class="btn solid small" data-daily="' + it.id + '">开始 →</button>';
  }

  /* ---------- 场景列表 ---------- */
  function cardHTML(it) {
    const cm = counts();
    const n = cm[it.title] || 0;
    const photo = it.cover && !it.custom;
    return (
      '<div class="lib-card' + (it.custom ? " is-custom" : "") + '" data-id="' + it.id + '">' +
      '<div class="cv cv' + it.cv + (photo ? " has-photo" : "") + '">' +
      (photo ? '<img src="' + esc(it.cover) + '" alt="" loading="lazy">' : "") +
      '<span class="cv-emoji">' + it.icon + "</span><b>" + esc(it.level) + "</b>" +
      (it.custom ? '<button class="lc-del" data-del="' + it.id + '" title="删除">×</button>' : "") +
      "</div>" +
      '<div class="lc-body"><h3>' + esc(it.title) + (it.custom ? '<i class="pill">自定义</i>' : '<i class="pill">' + it.rounds + ' 轮</i>') + "</h3>" +
      "<p>" + esc(it.sub) + "</p>" +
      '<div class="lc-foot"><span>' + esc(it.scene) + (it.custom ? "" : " · " + it.min + " 分钟") + "</span>" +
      (n ? '<span class="done">已练 ' + n + " 次</span>" : "") + "</div></div>" +
      '<span class="lc-go">' + (it.custom ? "练一遍 →" : "开始 →") + "</span></div>"
    );
  }

  function renderList() {
    const box = $("#libList");
    if (cat === "mine" || cat === "all") {
      const mine = customs().filter(matched);
      if (cat === "mine") {
        const rest = mine.map(cardHTML).join("");
        box.innerHTML = '<div class="lib-card new-card" id="newCustomCard"><div class="nc-inner"><span>＋</span><strong>创建自定义课</strong><p>把你的产品、报价、话术写成要点，我来扮客户考你。</p></div></div>' + rest +
          (mine.length ? "" : '<p class="empty">还没有自定义课。点上面的卡片，两分钟就能建一门。</p>');
        return;
      }
    }
    const list = filtered();
    if (!list.length) {
      box.innerHTML = '<p class="empty">这个分类下还没有场景，换个分类或搜别的词试试。</p>';
      return;
    }
    box.innerHTML = list.map(cardHTML).join("");
  }

  function renderAll() {
    renderRail();
    renderChips();
    renderDaily();
    renderList();
  }

  $("#catRail").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    cat = b.dataset.cat;
    renderAll();
  });

  $("#levelChips").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-lvl]");
    if (!b) return;
    lvl = b.dataset.lvl;
    renderChips();
    renderList();
  });

  $("#sceneSearch").addEventListener("input", (e) => {
    q = e.target.value.trim().toLowerCase();
    renderList();
  });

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
    if (id && id.indexOf("c") === 0 && window.Custom) Custom.open(id);
    else openScene(id);
  });

  /* 封面加载失败时退回渐变色块 */
  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList.contains("has-photo")) {
      t.parentNode.classList.remove("has-photo");
      t.remove();
    }
  }, true);

  /* ---------- 训练室 ---------- */
  function openScene(id) {
    const s = BY_ID[id];
    if (!s) return;
    const meta = LIB[id] || s._meta || { level: "A2", cat: "trade" };
    cur = s;
    cur._meta = meta;
    step = 0; picked = []; tips = []; busy = false;
    $("#stSceneName").textContent = (s.icon || "🧩") + " " + s.title;
    $("#stSceneSub").textContent = s.scene + " · " + meta.level + " · " + s.order.length + " 轮";
    $("#stGoal").textContent = s.goal;
    $("#stBank").innerHTML = s.bank.map((b) => "<span>" + esc(b) + "</span>").join("");
    $("#chat").innerHTML = "";
    $("#recap").classList.add("hidden");
    $("#recap").innerHTML = "";
    $("#replyArea").classList.remove("hidden");
    $("#freeInput").value = "";
    $("#studio").classList.remove("hidden");
    document.body.style.overflow = "hidden";
    updateProgress();
    setTimeout(() => renderNode(s.order[0]), 120);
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
    const total = cur.order.length;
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

  function renderNode(nodeId) {
    if (step >= cur.order.length) return finish();
    updateProgress();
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

  function gradeLabel(sc) {
    if (sc >= 3) return "很地道";
    if (sc === 2) return "能用，但可以更准";
    return "客户可能听不太懂";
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
      setTimeout(() => renderNode(cur.order[step]), 700);
    }, 220);
  }

  /* ---------- 自由回答 ---------- */
  function sendFree() {
    if (busy || !cur) return;
    const input = $("#freeInput");
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    const node = cur.nodes[cur.order[step]];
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
      setTimeout(() => renderNode(cur.order[step]), 900);
    }, 200);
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

  /* ---------- 复盘 ---------- */
  function finish() {
    $("#replyArea").classList.add("hidden");
    $("#stStep").textContent = cur.order.length + " / " + cur.order.length;
    $("#stBar").style.width = "100%";
    const total = picked.length || 1;
    const pct = Math.round((picked.reduce((a, b) => a + b, 0) / (total * 3)) * 100);
    const uniq = [];
    tips.forEach((t) => { if (!uniq.some((u) => u.tip === t.tip)) uniq.push(t); });

    const r = $("#recap");
    r.classList.remove("hidden");
    r.innerHTML =
      "<h3>复盘 · " + esc(cur.title) + "</h3>" +
      '<p class="rsub">' + total + " 轮对话完成。地道度按你选的说法估算，满分 100。</p>" +
      '<div class="rrow">' +
      '<div class="rbox"><span>本轮地道度</span><strong>' + pct + " 分</strong></div>" +
      '<div class="rbox"><span>完成回合</span><strong>' + total + "</strong></div>" +
      '<div class="rbox"><span>收到提示</span><strong>' + uniq.length + "</strong></div>" +
      "</div>" +
      '<p class="reply-label" style="margin-bottom:6px">带走这几句</p>' +
      '<ul class="rlist">' + uniq.slice(0, 6).map((t) => "<li>" + esc(t.en) + "</li>").join("") + "</ul>" +
      '<div class="ractions"><button class="btn solid" id="rcAgain">再练一次</button>' +
      '<button class="btn ghost" id="rcOther">回场景库</button></div>';

    $("#rcAgain").addEventListener("click", () => openScene(cur.id));
    $("#rcOther").addEventListener("click", () => { closeScene(); window.App.switchView("scenes"); });

    App.Store.practice("scene", cur.title + "（完成）", pct, 30);
    scrollChat();
  }

  /* ---------- 中英对照开关 ---------- */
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

  /* ---------- 浮动新建按钮 ---------- */
  const fab = document.createElement("button");
  fab.className = "fab-custom";
  fab.innerHTML = "<span>＋</span>自定义课";
  fab.addEventListener("click", () => { if (window.Custom) Custom.form(); });
  $("#view-scenes").appendChild(fab);

  if (window.Custom) Custom.setOnChange(() => renderAll());

  renderAll();
  window.Scenes = { open: openScene, items: ITEMS };
})();
