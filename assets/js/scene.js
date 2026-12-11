/* 情景训练：场景选择 + 对话引擎 */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  let filter = "all";
  let cur = null;   // 当前场景
  let step = 0;     // 第几轮
  let picked = [];  // 本轮选择的分数
  let tips = [];    // 收到的地道表达提示
  let busy = false;
  let asr = null;

  /* ---------- 场景卡片 ---------- */
  function renderGrid() {
    const list = SCENARIOS.filter((s) => filter === "all" || s.tag === filter);
    $("#sceneGrid").innerHTML = list.map((s) => (
      '<div class="scene-card" data-id="' + s.id + '">' +
      '<div class="sc-top"><span class="icon">' + s.icon + "</span>" +
      '<span class="tags"><span>' + esc(s.tag) + "</span><span>" + esc(s.level) + "</span></span></div>" +
      "<h3>" + esc(s.title) + "</h3>" +
      '<p class="sub">' + esc(s.subtitle) + "</p>" +
      '<div class="sc-foot"><span>' + esc(s.scene) + " · " + s.minutes + " 分钟</span>" +
      '<span class="start">开始 →</span></div></div>'
    )).join("");
  }

  $("#sceneFilter").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    filter = b.dataset.f;
    $$(".chip", $("#sceneFilter")).forEach((c) => c.classList.toggle("active", c === b));
    renderGrid();
  });

  $("#sceneGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".scene-card");
    if (!card) return;
    openScene(card.dataset.id);
  });

  /* ---------- 训练室 ---------- */
  function openScene(id) {
    const s = SCENARIOS.find((x) => x.id === id);
    if (!s) return;
    cur = s; step = 0; picked = []; tips = []; busy = false;
    $("#stSceneName").textContent = s.icon + " " + s.title;
    $("#stSceneSub").textContent = s.scene + " · " + s.level;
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
      b.addEventListener("click", () => choose(o, b));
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

  function choose(o, btn) {
    if (busy) return;
    busy = true;
    Speech.cancel();
    userBubble(o.en, o.cn);
    picked.push(o.score || 1);
    $("#options").innerHTML = "";
    const secs = 40;
    App.Store.practice("scene", cur.title, null, secs);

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
      '<button class="btn ghost" id="rcOther">换个场景</button></div>';

    $("#rcAgain").addEventListener("click", () => openScene(cur.id));
    $("#rcOther").addEventListener("click", closeScene);

    App.Store.practice("scene", cur.title + "（完成）", pct, 30);
    scrollChat();
  }

  renderGrid();

  // 顶部中英对照开关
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

  window.Scenes = { open: openScene };
})();
