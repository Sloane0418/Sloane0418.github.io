/* 自定义课：把自己的产品与话术变成一场训练 */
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

  /* ================= 输入弹窗 ================= */
  const modal = document.createElement("div");
  modal.className = "cmodal hidden";
  modal.innerHTML =
    '<div class="cmodal-card">' +
    '<header><strong>创建自定义课</strong><button class="cx" data-a="close">×</button></header>' +
    '<p class="cmodal-sub">把你真实要说的内容变成一场训练：我扮客户问一句，你用英文把要点说全，系统逐条检查你漏了什么。</p>' +
    '<label>课名<input id="cName" placeholder="例：给沙特客户报 NEXO 大灯"></label>' +
    '<label>对方的身份<input id="cWho" placeholder="例：沙特采购经理 Ahmed"></label>' +
    '<label>对方开场白（英文）<textarea id="cOpen" rows="2" placeholder="例：Thanks for the samples. What can you offer on the LED headlamps?"></textarea></label>' +
    '<label>开场白中文<textarea id="cOpenCn" rows="1" placeholder="例：谢谢样品。LED 大灯你们能给什么方案？"></textarea></label>' +
    '<label>你要说到的要点（每行一条：关键词,关键词 | 中文提示 | 示范句）' +
    '<textarea id="cPoints" rows="5" placeholder="MOQ, minimum order | 最小起订量 | Our MOQ is 50 sets per reference.\nlead time, delivery | 交期 | Thirty days after deposit.\nprice, FOB | 报价 | It is USD 42 per set FOB Ningbo."></textarea></label>' +
    '<p class="cmodal-hint">关键词只管英文；提示写中文方便你回忆；示范句会在我判你漏说时显示。</p>' +
    '<div class="cmodal-actions"><button class="btn ghost" data-a="cancel">取消</button><button class="btn solid" data-a="save">保存并开始</button></div>' +
    "</div>";
  document.body.appendChild(modal);

  function openForm() {
    $("#cName").value = "";
    $("#cWho").value = "";
    $("#cOpen").value = "";
    $("#cOpenCn").value = "";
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
      if (!name) { App.toast("先给这门课起个名字"); return; }
      if (!points.length) { App.toast("至少写一条要点，格式：关键词 | 提示 | 示范句"); return; }
      const item = {
        id: "c" + Date.now().toString(36),
        name: name,
        who: $("#cWho").value.trim() || "客户",
        openEn: $("#cOpen").value.trim() || "Tell me what you can offer.",
        openCn: $("#cOpenCn").value.trim() || "说说你能提供什么。",
        points: points,
        created: Date.now()
      };
      list.unshift(item);
      save(list);
      modal.classList.add("hidden");
      App.toast("已保存，开始第一遍");
      if (onChange) onChange();
      open(item.id);
    }
  });

  /* ================= 训练舞台 ================= */
  const stage = document.createElement("div");
  stage.className = "studio hidden";
  stage.innerHTML =
    '<div class="studio-inner">' +
    '<header class="studio-head">' +
    '<button class="btn ghost small" data-a="back">← 退出</button>' +
    '<div class="studio-title"><strong id="csName"></strong><span id="csSub"></span></div>' +
    '<div class="studio-progress"><span id="csCount"></span><div class="pbar"><i id="csBar"></i></div></div>' +
    "</header>" +
    '<div class="studio-body">' +
    '<div class="goal-card"><span class="goal-label">本场目标</span><p id="csGoal"></p><div class="goal-bank" id="csBank"></div></div>' +
    '<div id="csChat"></div>' +
    '<div class="reply-area" id="csReply">' +
    '<p class="reply-label">用英文回一句，或点🎤说</p>' +
    '<textarea id="csInput" rows="3" placeholder="Your answer in English..."></textarea>' +
    '<div class="reply-actions"><button class="mic-btn" id="csMic">🎤</button><button class="btn solid" id="csSend">提交检查</button></div>' +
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
      b.textContent = "🔊 再听一遍";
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
    $("#csSub").textContent = it.who + " · 自定义 · " + it.points.length + " 个要点";
    $("#csGoal").textContent = "把 " + it.points.length + " 个要点都说出来，漏了会当场提示。";
    $("#csBank").innerHTML = it.points.map((p) => "<span>" + esc(p.hint || p.kw[0]) + "</span>").join("");
    $("#csChat").innerHTML = "";
    $("#csResult").innerHTML = "";
    $("#csReply").classList.remove("hidden");
    $("#csInput").value = "";
    $("#csCount").textContent = it.points.length + " 个要点";
    $("#csBar").style.width = "0%";
    stage.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    bubble(it.openEn, it.openCn, false);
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
        (!ok && p.demo ? '<i>' + esc(p.demo) + "</i>" : "") + "</li>";
    }).join("");

    $("#csResult").innerHTML =
      '<div class="cres"><div class="ring ' + (r.pct >= 80 ? "" : r.pct >= 50 ? "mid" : "low") + '" style="--p:' + r.pct + '"><span>' + r.pct + '</span></div>' +
      '<div class="cres-body"><p><b>要点覆盖 ' + r.n + " / " + cur.points.length + '</b>　漏掉的已给示范句。</p>' +
      '<ul class="cpoints">' + rows + "</ul>" +
      '<div class="cres-actions"><button class="btn solid small" data-a="again">再说一遍</button>' +
      '<button class="btn ghost small" data-a="done">完成并记录</button></div></div></div>';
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
    if (!Speech.supported()) { App.toast("这个浏览器不支持语音识别，用 Chrome 或 Edge 试试"); return; }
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
    if (!confirm("删掉这门自定义课？")) return;
    list = list.filter((x) => x.id !== id);
    save(list);
    if (onChange) onChange();
    App.toast("已删除");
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
