/* 语音：TTS 朗读 + 浏览器语音识别 + 逐词对齐打分 */
window.Speech = (function () {
  let picked = null;
  let gen = 0;          // 每次朗读递增，旧朗读的回调一律作废
  let busy = false;
  let watchTimer = null;
  let holdTimer = null;
  let lastWordTap = 0;

  /* 选嗓音：优先本机嗓音（离线也能出声），网络嗓音容易被墙或超时 -> 点了没声 */
  function score(v) {
    const n = (v.name || "").toLowerCase();
    const lang = (v.lang || "").toLowerCase().replace("_", "-");
    let s = 0;
    if (lang.indexOf("en") === 0) s += 10;
    if (lang === "en-us") s += 6;
    if (lang === "en-gb") s += 4;
    if (v.localService === true) s += 30;              // 本机嗓音最要紧
    if (n.indexOf("natural") > -1 || n.indexOf("neural") > -1) s += 14;
    if (n.indexOf("samantha") > -1 || n.indexOf("aria") > -1 || n.indexOf("jenny") > -1 || n.indexOf("zira") > -1) s += 8;
    if (n.indexOf("google") > -1) s -= 6;              // google 嗓音多数要走网络
    return s;
  }

  function load() {
    if (!window.speechSynthesis) return;
    const list = window.speechSynthesis.getVoices() || [];
    if (!list.length) return;
    const english = list.filter((v) => (v.lang || "").toLowerCase().indexOf("en") === 0);
    const pool = english.length ? english : list;
    picked = pool.slice().sort((a, b) => score(b) - score(a))[0] || null;
  }

  if (window.speechSynthesis) {
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }

  /* 用户点了单词：紧接着由「连续朗读」排上队的下一句直接作废，
     免得点完单词页面还自己一句句往下读。 */
  if (typeof document !== "undefined") {
    document.addEventListener("click", function (e) {
      const t = e.target;
      if (t && t.closest && t.closest("#sentences .w")) lastWordTap = Date.now();
    }, true);
  }

  function clearHighlightWords() {
    const ws = document.querySelectorAll(".w.speaking");
    for (let i = 0; i < ws.length; i++) ws[i].classList.remove("speaking");
  }

  function cancelPendingChain(body) {
    if (body.indexOf(" ") === -1) return false;        // 单词本身不拦
    if (Date.now() - lastWordTap > 220) return false;
    const hot = document.querySelectorAll(".sent.playing");
    for (let i = 0; i < hot.length; i++) hot[i].classList.remove("playing");
    clearHighlightWords();
    return true;
  }

  function clearTimers() {
    if (watchTimer) { clearTimeout(watchTimer); watchTimer = null; }
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
  }

  /* 停止当前朗读：同时作废它的 onend，避免旧句子的"读完了"把链条带下去 */
  function cancel() {
    gen += 1;
    clearTimers();
    busy = false;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }

  function make(text, rate, my, opt, attempt, state) {
    const u = new SpeechSynthesisUtterance(text);
    const v = attempt === 0 ? picked : null;   // 第二次直接交给系统默认嗓音
    if (v) { u.voice = v; u.lang = v.lang || "en-US"; }
    else { u.lang = (picked && picked.lang) || "en-US"; }
    u.rate = rate || 1;
    u.pitch = 1;
    u.volume = 1;

    u.onstart = function () {
      if (my !== gen) return;
      state.started = true;
      if (opt.onStart) opt.onStart();
    };
    u.onboundary = function (e) {
      if (my !== gen) return;
      if (opt.onBoundary && typeof e.charIndex === "number") opt.onBoundary(e.charIndex);
    };
    u.onend = function () {
      if (my !== gen) return;          // 已被新的朗读接管，不再回调
      state.done = true;
      busy = false;
      clearTimers();
      if (opt.onEnd) opt.onEnd();
    };
    u.onerror = function () {
      if (my !== gen) return;
      busy = false;
      /* 嗓音不对/网络嗓音超时：换系统默认嗓音再试一次，别直接哑掉 */
      if (attempt === 0) {
        clearTimers();
        const delay = 120;
        holdTimer = setTimeout(function () {
          holdTimer = null;
          if (my !== gen || state.done) return;
          play(text, rate, my, opt, 1, state);
        }, delay);
        return;
      }
      state.done = true;
      clearTimers();
      if (opt.onEnd) opt.onEnd();
    };
    return u;
  }

  function play(text, rate, my, opt, attempt, state) {
    if (my !== gen) return;
    const synth = window.speechSynthesis;
    if (!synth) { if (opt.onEnd) opt.onEnd(); return; }
    let u;
    try {
      u = make(text, rate, my, opt, attempt, state);
    } catch (e) {
      if (opt.onEnd) opt.onEnd();
      return;
    }
    busy = true;
    try {
      synth.resume();                  // cancel 之后 Chrome 有时停在 paused
      synth.speak(u);
    } catch (e) {
      busy = false;
      if (opt.onEnd) opt.onEnd();
      return;
    }

    /* 看门狗：没出声才补救。已经在播（synth.speaking）就绝不打断，
       免得读到一半被 cancel 掐掉，听上去就是"点了没声"。 */
    const wait = attempt === 0 ? 1400 : 900;
    watchTimer = setTimeout(function () {
      watchTimer = null;
      if (my !== gen || state.done || state.started) return;
      const speaking = !!(synth.speaking || synth.pending);
      if (speaking) return;             // 正在播，只是没报 onstart
      if (attempt === 0) { play(text, rate, my, opt, 1, state); return; }
      busy = false;
      state.done = true;
      if (opt.onEnd) opt.onEnd();
    }, wait);
  }

  /**
   * 朗读文本。点一下就立刻读，不会因为上一次朗读还在队列里而哑火或补读。
   * @param {string} text
   * @param {{rate?:number,onStart?:function,onBoundary?:function,onEnd?:function}} opt
   */
  function speak(text, opt) {
    opt = opt || {};
    const body = (text || "").trim();
    if (!window.speechSynthesis || !body) {
      if (opt.onEnd) opt.onEnd();
      return;
    }
    if (cancelPendingChain(body)) { gen += 1; clearTimers(); return; }
    const synth = window.speechSynthesis;
    const my = (gen += 1);
    const rate = opt.rate || 1;
    const state = { started: false, done: false };
    clearTimers();

    const start = function () { play(body, rate, my, opt, 0, state); };

    if (busy || synth.speaking || synth.pending) {
      try { synth.cancel(); } catch (e) {}
      busy = false;
      holdTimer = setTimeout(function () { holdTimer = null; start(); }, 140);
    } else {
      start();
    }
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  function supported() {
    return !!(SR && window.speechSynthesis);
  }

  /**
   * 一次识别（说一句话）
   * @param {{lang?:string, onInterim?:function, onFinal?:function, onError?:function, onEnd?:function}} opt
   */
  function listen(opt) {
    opt = opt || {};
    if (!SR) {
      if (opt.onError) opt.onError("unsupported");
      return null;
    }
    cancel();
    const rec = new SR();
    rec.lang = opt.lang || "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    let finalText = "";
    let done = false;

    rec.onresult = function (e) {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript + " ";
        else interim += r[0].transcript;
      }
      if (opt.onInterim) opt.onInterim(finalText + interim);
    };
    rec.onerror = function (e) {
      done = true;
      if (opt.onError) opt.onError(e.error || "error");
    };
    rec.onend = function () {
      if (done) return;
      done = true;
      if (opt.onFinal) opt.onFinal(finalText.trim());
      if (opt.onEnd) opt.onEnd();
    };
    try {
      rec.start();
    } catch (err) {
      if (opt.onError) opt.onError("start-failed");
    }
    return rec;
  }

  /* ---------- 对齐与打分 ---------- */
  function norm(s) {
    return (s || "")
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[^a-z0-9' ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function words(s) {
    const t = norm(s);
    if (!t) return [];
    return t
      .split(" ")
      .filter((w) => w && !/^\d+$/.test(w))
      .map((w) => w.replace(/'s$/, ""));
  }

  /**
   * 最长公共子序列对齐，返回目标句中命中的词下标
   */
  function lcsMatch(target, spoken) {
    const a = words(target);
    const b = words(spoken);
    const n = a.length, m = b.length;
    if (!n) return { hit: [], total: 0, extra: b.length, targetWords: a };
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const hit = [];
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { hit.push(i); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    return { hit, total: n, extra: Math.max(0, m - hit.length), targetWords: a };
  }

  function scoreSentence(target, spoken) {
    const r = lcsMatch(target, spoken);
    if (!r.total) return { score: 0, hit: [], total: 0, words: [], missing: [] };
    const coverage = r.hit.length / r.total;
    const penalty = Math.min(0.12, r.extra * 0.02);
    const s = Math.max(0, Math.min(100, Math.round((coverage - penalty) * 100)));
    const hitSet = new Set(r.hit);
    const missing = [];
    r.targetWords.forEach((w, idx) => {
      if (!hitSet.has(idx)) missing.push({ word: w, index: idx });
    });
    return { score: s, hit: r.hit, total: r.total, words: r.targetWords, missing };
  }

  return { speak, cancel, listen, supported, scoreSentence };
})();
