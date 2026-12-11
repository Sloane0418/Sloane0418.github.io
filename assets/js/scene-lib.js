/* Scene library: categories, covers, list, low-score recommendations. All copy in English. */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const COVERS = window.COVERS || {};
  const SEN = window.SEN || {};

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

  /* Sub-fields, used to suggest a more basic lesson in the same area. */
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

  /* Heavier lessons: negotiation, price fights, incidents. Push them down when suggesting basics. */
  const ADV = { distributor: 1, competitor: 1, pricerise: 1, annual: 1, credit: 1, lc: 1, complaint: 1, delay: 1, inspection: 1, dinner: 1, techsupport: 1 };

  const CATS = [
    { id: "all", name: "All lessons" }, { id: "mine", name: "My lessons" },
    { id: "trade", name: "Trade shows" }, { id: "work", name: "Business" },
    { id: "daily", name: "Daily life" }, { id: "travel", name: "Travel" },
    { id: "recent", name: "Recent" }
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
    const en = SEN[s.id] || {};
    return {
      id: s.id, s: s, cat: m.cat, cv: m.cv || ((i % 8) + 1),
      title: en.t || s.title, sub: en.sub || s.subtitle, icon: s.icon || "🧩",
      rounds: (s.order || []).length, min: s.minutes,
      scene: en.sc || s.scene, goal: en.g || s.goal,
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

  function hist() { return (window.App && App.Store && App.Store.data.history) || []; }
  function stripDone(t) { return String(t || "").replace("（完成）", "").replace(" (done)", ""); }

  function counts() {
    const m = {};
    hist().forEach((x) => {
      if (x.type !== "scene") return;
      const t = stripDone(x.label);
      m[t] = (m[t] || 0) + 1;
    });
    return m;
  }

  function recentItems() {
    const out = [];
    hist().forEach((x) => {
      if (x.type !== "scene") return;
      const t = stripDone(x.label);
      const it = ITEMS.filter((i) => i.title === t || i.s.title === t)[0];
      if (it && !out.some((o) => o.id === it.id)) out.push(it);
    });
    return out;
  }

  function lastScores() {
    const m = {};
    hist().forEach((x) => {
      if (x.type !== "scene" || x.score == null) return;
      const t = stripDone(x.label);
      if (m[t] === undefined) m[t] = x.score;
    });
    return m;
  }

  function scoreOf(it, map) {
    if (map[it.title] != null) return map[it.title];
    if (map[it.s.title] != null) return map[it.s.title];
    return null;
  }

  function customs() {
    return (window.Custom ? Custom.all() : []).map((c) => ({
      id: c.id, custom: true, title: c.name,
      sub: c.who + " · " + c.points.length + (c.points.length > 1 ? " points" : " point"),
      icon: "✍️", cover: "", cat: "mine",
      rounds: 1, min: 2, scene: "Custom · script check"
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
      return '<button data-cat="' + c.id + '" class="' + (cat === c.id ? "active" : "") + '">' + esc(c.name) + "<i>" + n + "</i></button>";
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
      '<div class="dc-left"><span class="dc-tag">Daily pick</span>' +
      '<strong>' + it.icon + " " + esc(it.title) + '</strong>' +
      '<p>' + esc(it.sub) + " · " + it.rounds + " rounds as written, 5 or 10 available · about " + it.min + ' min</p></div>' +
      '<button class="btn solid small" data-daily="' + it.id + '">Start →</button>';
  }

  function cardHTML(it, lastScore) {
    const cm = counts();
    const n = cm[it.title] || 0;
    const badge = lastScore != null
      ? '<i class="pill lastscore' + (lastScore < 60 ? " low" : "") + '">Last ' + lastScore + '</i>'
      : "";
    const photo = it.cover && !it.custom;
    return (
      '<div class="lib-card' + (it.custom ? " is-custom" : "") + '" data-id="' + it.id + '"' + (it.custom ? ' data-custom="1"' : "") + ">" +
      '<div class="cv cv' + it.cv + (photo ? " has-photo" : "") + '">' +
      (photo ? '<img src="' + esc(it.cover) + '" alt="" loading="lazy">' : "") +
      '<span class="cv-emoji">' + it.icon + "</span>" +
      (it.custom ? '<button class="lc-del" data-del="' + it.id + '" title="Delete">×</button>' : "") +
      "</div>" +
      '<div class="lc-body"><h3>' + esc(it.title) + (it.custom ? '<i class="pill">Custom</i>' : '<i class="pill">' + it.rounds + ' rounds</i>') + badge + "</h3>" +
      "<p>" + esc(it.sub) + "</p>" +
      '<div class="lc-foot"><span>' + esc(it.scene) + (it.custom ? "" : " · " + it.min + " min") + "</span>" +
      (n ? '<span class="done">' + n + " times</span>" : "") + "</div></div>" +
      '<span class="lc-go">' + (it.custom ? "Run it →" : "Start →") + "</span></div>"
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
      const v = scoreOf(it, sc);
      if (v == null || v >= 60) return;
      const b = baseFor(it);
      if (b && !lows.some((r) => r.from.id === it.id)) lows.push({ from: it, to: b, score: v });
    });
    let html = "";
    if (lows.length) {
      html += '<div class="recobox"><strong>Build the basics first: ' + lows.length +
        (lows.length > 1 ? ' lessons under 60' : ' lesson under 60') + '</strong>' +
        '<p>Take the easiest lesson in the same sub-field — fewer rounds, shorter lines — then come back and retake this one.</p>' +
        lows.map((r) => '<div class="recorow"><span class="rfrom">' + esc(r.from.title) + " " + r.score + '</span>' +
          '<span class="rarrow">→</span><span class="rto">' + esc(r.to.title) + " · " + r.to.rounds + ' rounds</span>' +
          '<button class="btn solid small" data-rec-open="' + r.to.id + '">Practise</button></div>').join("") +
        "</div>";
    } else if (list.length) {
      html += '<div class="recobox ok">Nothing under 60 lately. Try pushing a lesson to 10 rounds.</div>';
    }
    html += list.length
      ? list.map((it) => cardHTML(it, scoreOf(it, sc))).join("")
      : '<p class="empty">No lessons practised yet. Start with a trade show or a daily life lesson.</p>';
    box.innerHTML = html;
  }

  function renderList() {
    const box = $("#libList");
    if (cat === "recent") { renderRecent(); return; }
    if (cat === "mine") {
      const mine = customs().filter(matched);
      box.innerHTML = '<div class="lib-card new-card" id="newCustomCard"><div class="nc-inner"><span>＋</span><strong>Create a custom lesson</strong><p>Paste your product, your price and your wording. I play the buyer and test you on it.</p></div></div>' + mine.map((c) => cardHTML(c)).join("") +
        (mine.length ? "" : '<p class="empty">No custom lessons yet. Tap the card above — two minutes to build one.</p>');
      return;
    }
    const list = filtered();
    if (!list.length) { box.innerHTML = '<p class="empty">Nothing in this category yet. Try another one or a different search.</p>'; return; }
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
