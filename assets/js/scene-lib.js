/* 情景训练：场景库（分类 + 封面 + 列表 + 低分推荐） */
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

  /* 子领域：推荐“同域的基础场景”用（同一分类里再细一层） */
  const DOM = {
    booth: "booth", invite: "booth", meetup: "booth", lead: "booth", follow: "booth", space: "booth",
    quote: "price", price: "price", pricerise: "price", competitor: "price", moq: "price",
    incoterm: "price", annual: "price", samplefee: "price", lc: "price", credit: "price",
    shipping: "order", leadtime: "order", delay: "order", packing: "order", docs: "order",
    reorder: "order", payment: "order", return: "order",
    complaint: "quality", inspection: "quality", techsupport: "quality", sample: "quality", catalog: "quality",
    factory: "visit", aboutfactory: "visit", headlight: "visit", crossref: "visit",
    newproduct: "visit", distributor: "visit",
    dinner: "social", email: "social", voicemail: "social", videocall: "social",
    smalltalk: "eat", restaurant: "eat", coffee: "eat", weekend: "eat",
    shopping: "shop", grocery: "shop", cinema: "fun", sports: "fun", gym: "fun",
    barber: "self", doctor: "self", pet: "self", rent: "home", neighbor: "home", parcel: "home",
    bank: "admin", sim: "admin", taxi: "move", travel: "move", customs: "move", wayfinding: "move",
    meeting: "work", colleague: "work", interview: "work", presentation: "work"
  };

  /* 偏“难”的课：谈条件、谈价格、处理事故，推荐基础课时排到后面 */
  const ADV = { distributor: 1, competitor: 1, pricerise: 1, annual: 1, credit: 1, lc: 1, complaint: 1, delay: 1, inspection: 1, dinner: 1, techsupport: 1 };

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

  function domOf(id) { return DOM[id] || id; }

  let cat = "all";
  let q = "";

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

  function lastScores() {
    const m = {};
    const h = (window.App && App.Store && App.Store.data.history) || [];
    h.forEach((x) => {
      if (x.type !== "scene" || x.score == null) return;
      const t = String(x.label || "").replace("（完成）", "");
      if (m[t] === undefined) m[t] = x.score;
    });
    return m;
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

  function cardHTML(it, lastScore) {
    const cm = counts();
    const n = cm[it.title] || 0;
    const badge = lastScore != null
      ? '<i class="pill lastscore' + (lastScore < 60 ? " low" : "") + '">上次 ' + lastScore + " 分</i>"
      : "";
    const photo = it.cover && !it.custom;
    return (
      '<div class="lib-card' + (it.custom ? " is-custom" : "") + '" data-id="' + it.id + '"' + (it.custom ? ' data-custom="1"' : "") + ">" +
      '<div class="cv cv' + it.cv + (photo ? " has-photo" : "") + '">' +
      (photo ? '<img src="' + esc(it.cover) + '" alt="" loading="lazy">' : "") +
      '<span class="cv-emoji">' + it.icon + "</span>" +
      (it.custom ? '<button class="lc-del" data-del="' + it.id + '" title="删除">×</button>' : "") +
      "</div>" +
      '<div class="lc-body"><h3>' + esc(it.title) + (it.custom ? '<i class="pill">自定义</i>' : '<i class="pill">' + it.rounds + ' 轮起</i>') + badge + "</h3>" +
      "<p>" + esc(it.sub) + "</p>" +
      '<div class="lc-foot"><span>' + esc(it.scene) + (it.custom ? "" : " · " + it.min + " 分钟") + "</span>" +
      (n ? '<span class="done">已练 ' + n + " 次</span>" : "") + "</div></div>" +
      '<span class="lc-go">' + (it.custom ? "练一遍 →" : "开始 →") + "</span></div>"
    );
  }

  function weightOf(it) {
    const s = it.s || {};
    let words = 0, n = 0;
    (s.order || []).forEach((k) => {
      const nd = s.nodes && s.nodes[k];
      if (!nd) return;
      words += String(nd.npc || "").split(/\s+/).filter(Boolean).length; n++;
      (nd.options || []).forEach((o) => {
        words += String(o.en || "").split(/\s+/).filter(Boolean).length; n++;
      });
    });
    const base = (it.rounds || 0) * 30 + (n ? Math.round((words / n) * 5) : 60);
    return base + (ADV[it.id] ? 200 : 0);
  }

  /* 同子领域里挑最基础的一门；没有同域的就退到同分类 */
  function baseFor(it) {
    const same = ITEMS.filter((x) => !x.custom && x.id !== it.id && domOf(x.id) === domOf(it.id));
    const pool = same.length ? same : ITEMS.filter((x) => x.cat === it.cat && x.id !== it.id && !x.custom);
    if (!pool.length) return null;
    return pool.slice().sort((a, b) => weightOf(a) - weightOf(b))[0];
  }

  function renderRecent() {
    const box = $("#libList");
    const list = filtered();
    const sc = lastScores();
    const lows = [];
    list.forEach((it) => {
      const v = sc[it.title];
      if (v == null || v >= 60) return;
      const b = baseFor(it);
      if (b && !lows.some((r) => r.from.id === it.id)) lows.push({ from: it, to: b, score: v });
    });
    let html = "";
    if (lows.length) {
      html += '<div class="recobox"><strong>先补基础：' + lows.length + ' 门复盘低于 60 分</strong>' +
        '<p>在同一个子领域里挑最基础的一门（轮数少、句子短），把句式练顺再回来重刷。</p>' +
        lows.map((r) => '<div class="recorow"><span class="rfrom">' + esc(r.from.title) + " " + r.score + ' 分</span>' +
          '<span class="rarrow">→</span><span class="rto">' + esc(r.to.title) + " · " + r.to.rounds + ' 轮</span>' +
          '<button class="btn solid small" data-rec-open="' + r.to.id + '">去练</button></div>').join("") +
        "</div>";
    } else if (list.length) {
      html += '<div class="recobox ok">最近没有低于 60 分的场次，可以试着把轮数加到 10。</div>';
    }
    html += list.length
      ? list.map((it) => cardHTML(it, sc[it.title])).join("")
      : '<p class="empty">还没练过场景。先去外贸展会或日常生活挑一门。</p>';
    box.innerHTML = html;
  }

  function renderList() {
    const box = $("#libList");
    if (cat === "recent") { renderRecent(); return; }
    if (cat === "mine") {
      const mine = customs().filter(matched);
      box.innerHTML = '<div class="lib-card new-card" id="newCustomCard"><div class="nc-inner"><span>＋</span><strong>创建自定义课</strong><p>把你的产品、报价、话术写成要点，我来扮客户考你。</p></div></div>' + mine.map((c) => cardHTML(c)).join("") +
        (mine.length ? "" : '<p class="empty">还没有自定义课。点上面的卡片，两分钟就能建一门。</p>');
      return;
    }
    const list = filtered();
    if (!list.length) { box.innerHTML = '<p class="empty">这个分类下还没有场景，换个分类或搜别的词试试。</p>'; return; }
    box.innerHTML = list.map((it) => cardHTML(it)).join("");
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
    if (b && window.Scenes) window.Scenes.open(b.dataset.daily);
  });

  $("#libList").addEventListener("click", (e) => {
    if (e.target.closest("#newCustomCard")) { if (window.Custom) Custom.form(); return; }
    const del = e.target.closest("[data-del]");
    if (del) { e.stopPropagation(); if (window.Custom) Custom.remove(del.dataset.del); return; }
    const rec = e.target.closest("[data-rec-open]");
    if (rec && window.Scenes) { window.Scenes.open(rec.dataset.recOpen); return; }
    const card = e.target.closest(".lib-card");
    if (!card) return;
    const id = card.dataset.id;
    if (card.dataset.custom && window.Custom) Custom.open(id);
    else if (window.Scenes) window.Scenes.open(id);
  });

  document.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList.contains("has-photo")) {
      t.parentNode.classList.remove("has-photo");
      t.remove();
    }
  }, true);

  window.SceneLib = { items: ITEMS, byId: BY_ID, renderAll: renderAll, catOf: catOf };
  renderAll();
})();
