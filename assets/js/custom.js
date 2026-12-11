/* Custom lesson: turn your own product and wording into one training run. English UI. */
(function () {
  "use strict";

  const KEY = "speaklab.custom.v1";
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }

  let list = load();
  let onChange = null;
  let cur = null;
  let asr = null;

  /* ================= build form ================= */
  const modal = document.createElement("div");
  modal.className = "cmodal hidden";
  modal.innerHTML =
    '<div class="cmodal-card">' +
    '<header><strong>New custom lesson</strong><button class="cx" data-a="close">×</button></header>' +
    '<p class="cmodal-sub">Turn what you actually have to say into one run: I play the buyer and ask, you answer in English, and the checker lists what you left out.</p>' +
    '<label>Lesson name<input id="cName" placeholder="e.g. Quote NEXO headlamps to a Saudi buyer"></label>' +
    '<label>Who is on the other side<input id="cWho" placeholder="e.g. Ahmed, purchasing manager, Riyadh"></label>' +
    '<label>Their opening line (English)<textarea id="cOpen" rows="2" placeholder="e.g. Thanks for the samples. What can you offer on the LED headlamps?"></textarea></label>' +
    '<label>Key points you must cover (one per line: keywords | label | model line)' +
    '<textarea id="cPoints" rows="5" placeholder="MOQ, minimum order | minimum order | Our MOQ is 50 sets per reference.\nlead time, delivery | lead time | Thirty days after deposit.\nprice, FOB | price | It is USD 42 per set FOB Ningbo."></textarea></label>' +
    '<p class="cmodal-hint">Keywords are matched in English only. The label is what shows on the checklist, and the model line appears when you miss that point.</p>' +
    '<div class="cmodal-actions"><button class="btn ghost" data-a="cancel">Cancel</button><button class="btn solid" data-a="save">Save and start</button></div>' +
    "</div>";
  document.body.appendChild(modal);

  function openForm() {
    $("#cName").value = "";
    $("#cWho").value = "";
    $("#cOpen").value = "";
    $("#cPoints").value = "";
    modal.classList.remove("hidden");
    setTimeout(() => $("#cName").focus(), 80);
  }

  function parsePoints(raw) {
    return String(raw || "").split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
      const p = line.split("|");
      return {
        kw: String(p[0] || "").split(/[,，;；]/).map((s) => s.trim().toLowerCase()).filter(Boolean),
        hint: String(p[1] || "").trim(),
        demo: String(p[2] || "").trim()
      };
    }).filter((p) => p.kw.length);
  }

  modal.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (!b) return;
    if (b.dataset.a === "close" || b.dataset.a === "cancel") { modal.classList.add("hidden"); return; }
    if (b.dataset.a === "save") {
      const name = $("#cName").value.trim();
      const points = parsePoints($("#cPoints").value);
      if (!name) { App.toast("Give the lesson a name first"); return; }
      if (!points.length) { App.toast("Add at least one key point: keywords | label | model line"); return; }
      const item = {
        id: "c" + Date.now().toString(36),
        name: name,
        who: $("#cWho").value.trim() || "the buyer",
        openEn: $("#cOpen").value.trim() || "Tell me what you can offer.",
        openCn: "",
        points: points,
        created: Date.now()
      };
      list.unshift(item);
      save(list);
      modal.classList.add("hidden");
      App.toast("Saved. First run starting.");
      if (onChange) onChange();
      open(item.id);
    }
  });

  /* ================= training stage ================= */
  const stage = document.createElement("div");
  stage.className = "studio hidden";
  stage.innerHTML =
    '<div class="studio-inner">' +
    '<header class="studio-head">' +
    '<button class="btn ghost small" data-a="back">← Exit</button>' +
    '<div class="studio-title"><strong id="csName"></strong><span id="csSub"></span></div>' +
    '<div class="studio-progress"><span id="csCount"></span><div class="pbar"><i id="csBar"></i></div></div>' +
    "</header>" +
    '<div class="studio-body">' +
    '<div class="goal-card"><span class="goal-label">Goal</span><p id="csGoal"></p><div class="goal-bank" id="csBank"></div></div>' +
    '<div id="csChat"></div>' +
    '<div class="reply-area" id="csReply">' +
    '<p class="reply-label">Answer in one English turn, or tap 🎤 and speak</p>' +
    '<textarea id="csInput" rows="3" placeholder="Your answer in English..."></textarea>' +
    '<div class="reply-actions"><button class="mic-btn" id="csMic">🎤</button><button class="btn solid" id="csSend">Check it</button></div>' +
    "</div>" +
    '<div id="csResult"></div>' +
    "</div></div>";
  document.body.appendChild(stage);

  function findBy(id) { return list.filter((x) => x.id === id)[0]; }

  function bubble(text, cn, mine) {
    const d = document.createElement("div");
    d.className = "msg" + (mine ? " me" : "");
    d.innerHTML = '<div class="avatar">' + (mine ? "🙋" : "🧑‍💼") + "</div>" +
      '<div class="bubble"><p class="en">' + esc(text) + "</p>" + (cn ? '<p class="cn">' + esc(cn) + "</p>" : "") + "</div>";
    if (!mine) {
      const b = document.createElement("button");
      b.className = "play";
      b.textContent = "🔊 Play again";
      b.addEventListener("click", () => Speech.speak(text, { rate: 0.9 }));
      d.querySelector(".bubble").appendChild(b);
    }
    $("#csChat").appendChild(d);
    scroll();
  }

  function scroll() {
    const b = stage.querySelector(".studio-body");
    setTimeout(() => { b.scrollTop = b.scrollHeight; }, 60);
  }

  function open(id) {
    const it = findBy(id);
    if (!it) return;
    cur = it;
    $("#csName").textContent = "✍️ " + it.name;
    $("#csSub").textContent = it.who + " · custom · " + it.points.length + (it.points.length > 1 ? " key points" : " key point");
    $("#csGoal").textContent = "Cover all " + it.points.length + " key points in your answer. Anything missing is flagged right away.";
    $("#csBank").innerHTML = it.points.map((p) => "<span>" + esc(p.hint || p.kw[0]) + "</span>").join("");
    $("#csChat").innerHTML = "";
    $("#csResult").innerHTML = "";
    $("#csReply").classList.remove("hidden");
    $("#csInput").value = "";
    $("#csCount").textContent = it.points.length + (it.points.length > 1 ? " points" : " point");
    $("#csBar").style.width = "0%";
    stage.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    bubble(it.openEn, "", false);
    Speech.speak(it.openEn, { rate: 0.92 });
  }

  function close() {
    stage.classList.add("hidden");
    document.body.style.overflow = "";
    Speech.cancel();
    if (asr && asr.abort) { try { asr.abort(); } catch (e) {} }
    asr = null;
    cur = null;
  }

  function evaluate(text) {
    const t = " " + String(text).toLowerCase().replace(/[^a-z0-9\s']/g, " ").replace(/\s+/g, " ") + " ";
    const hits = cur.points.map((p) => p.kw.some((k) => k && t.indexOf(" " + k + " ") >= 0));
    const n = hits.filter(Boolean).length;
    return { hits: hits, n: n, pct: Math.round((n / cur.points.length) * 100) };
  }

  function submit() {
    if (!cur) return;
    const text = $("#csInput").value.trim();
    if (!text) { $("#csInput").focus(); return; }
    Speech.cancel();
    bubble(text, "", true);
    $("#csInput").value = "";
    const r = evaluate(text);
    $("#csBar").style.width = r.pct + "%";

    const rows = cur.points.map((p, i) => {
      const ok = r.hits[i];
      return '<li class="cpoint ' + (ok ? "ok" : "no") + '"><b>' + (ok ? "✓" : "✗") + " " + esc(p.hint || p.kw[0]) + "</b>" +
        (!ok && p.demo ? "<i>" + esc(p.demo) + "</i>" : "") + "</li>";
    }).join("");

    $("#csResult").innerHTML =
      '<div class="cres"><div class="ring ' + (r.pct >= 80 ? "" : r.pct >= 50 ? "mid" : "low") + '" style="--p:' + r.pct + '"><span>' + r.pct + "</span></div>" +
      '<div class="cres-body"><p><b>Points covered: ' + r.n + " / " + cur.points.length + "</b> — model lines are shown for anything missing.</p>" +
      '<ul class="cpoints">' + rows + "</ul>" +
      '<div class="cres-actions"><button class="btn solid small" data-a="again">Say it again</button>' +
      '<button class="btn ghost small" data-a="done">Finish and save</button></div></div></div>';
    scroll();
    App.Store.practice("custom", cur.name, r.pct, 90);
  }

  stage.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (!b) return;
    if (b.dataset.a === "back") close();
    if (b.dataset.a === "again") {
      $("#csResult").innerHTML = "";
      $("#csInput").focus();
    }
    if (b.dataset.a === "done") { close(); App.renderMe(); }
  });

  $("#csSend").addEventListener("click", submit);
  $("#csInput").addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit(); });
  $("#csMic").addEventListener("click", () => {
    if (!Speech.supported()) { App.toast("This browser has no speech recognition — use Chrome or Edge."); return; }
    const btn = $("#csMic");
    btn.classList.add("rec");
    Speech.cancel();
    asr = Speech.listen({
      onInterim: (t) => { $("#csInput").value = t; },
      onFinal: (t) => { $("#csInput").value = t; btn.classList.remove("rec"); }
    });
    setTimeout(() => btn.classList.remove("rec"), 8000);
  });

  function remove(id) {
    if (!confirm("Delete this custom lesson?")) return;
    list = list.filter((x) => x.id !== id);
    save(list);
    if (onChange) onChange();
    App.toast("Deleted");
  }

  window.Custom = {
    all: () => list,
    open: open,
    form: openForm,
    remove: remove,
    setOnChange: (fn) => { onChange = fn; },
    count: () => list.length
  };
})();
