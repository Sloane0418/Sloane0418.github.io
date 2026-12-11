/* 语音：TTS 朗读 + 浏览器语音识别 + 逐词对齐打分 */
window.Speech = (function () {
  let voices = [];
  let picked = null;
  let current = null;

  function score(v) {
    const n = (v.name || "").toLowerCase();
    const lang = (v.lang || "").toLowerCase();
    let s = 0;
    if (lang.startsWith("en")) s += 10;
    if (lang === "en-us" || lang === "en_us") s += 6;
    if (lang === "en-gb" || lang === "en_gb") s += 4;
    if (n.includes("google us english")) s += 14;
    if (n.includes("samantha")) s += 12;
    if (n.includes("aria") || n.includes("jenny") || n.includes("zira")) s += 10;
    if (n.includes("natural") || n.includes("neural")) s += 6;
    if (n.includes("google")) s += 4;
    return s;
  }

  function load() {
    if (!window.speechSynthesis) return;
    voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return;
    picked = voices.slice().sort((a, b) => score(b) - score(a))[0];
  }

  if (window.speechSynthesis) {
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }

  function cancel() {
    current = null;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  /**
   * 朗读文本
   * @param {string} text
   * @param {{rate?:number,onBoundary?:function,onEnd?:function}} opt
   */
  function speak(text, opt) {
    opt = opt || {};
    if (!window.speechSynthesis) {
      if (opt.onEnd) opt.onEnd();
      return;
    }
    cancel();
    if (!picked) load();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = (picked && picked.lang) || "en-US";
    if (picked) u.voice = picked;
    u.rate = opt.rate || 1;
    u.pitch = 1;
    u.onboundary = function (e) {
      if (opt.onBoundary && typeof e.charIndex === "number") opt.onBoundary(e.charIndex);
    };
    u.onend = function () {
      if (current === u) current = null;
      if (opt.onEnd) opt.onEnd();
    };
    u.onerror = function () {
      if (current === u) current = null;
      if (opt.onEnd) opt.onEnd();
    };
    current = u;
    window.speechSynthesis.speak(u);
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
