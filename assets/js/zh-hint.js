/* Tap a label: show what it means in Chinese. English stays the only thing on screen until you ask. */
(function () {
  "use strict";

  /* ---------- dictionary: English label -> [Chinese, one-line note] ---------- */
  const MAP = {
    /* top tabs */
    Shadowing: ["影子跟读", "听一句、读一句，系统给这句的发音覆盖度打分，标出没读清的词。"],
    "Role-play": ["情景角色扮演", "我扮客户先说一句，你用英文答；答完给 Natural / Understandable / Too short 三档反馈。"],
    "My records": ["我的记录", "连续练习天数、累计句数、平均分、生词本和最近练习历史。"],

    /* categories */
    "All lessons": ["全部课程", "共 66 门：外贸展会 41、日常生活 17、职场商务 4、出差旅行 4。"],
    "My lessons": ["我的课", "你自己建的自定义课，用真实产品、报价和话术生成。"],
    "Trade shows": ["展会与外贸", "展位接待、报价、压价、交期、单证、认证这一类谈判场景。"],
    Business: ["职场商务", "开会汇报、同事协作、自我介绍、产品演示。"],
    "Daily life": ["日常生活", "点单、理发、看病、租房、快递、银行、邻里这些生活场景。"],
    Travel: ["出差旅行", "机场酒店、海关入境、展馆问路、打车。"],
    Recent: ["最近学过", "按你练过的课倒序；复盘分低于 60 会自动推荐同领域更基础的一门。"],

    /* news sidebar */
    Today: ["今日语料", "按当天日期轮换抽取的一组文章，总长控制在 1000–1200 词。"],
    All: ["全部文章", "库里 30 篇全放开，按需自己挑。"],
    "By region": ["按地区筛选", "展开国家与地区索引，用来挑口音和话题背景。"],
    "Hide regions": ["收起地区", "把地区索引收回去，只留行业。"],
    Shuffle: ["换一批", "重新抽一组今日文章，索引和正文一起换。"],
    "How to train": ["怎么练", "点词看释义，点句子听读；按🎤读一句，会给出分数和漏读的词。"],

    /* reader toolbar */
    Speed: ["语速", "朗读速度，0.7 倍最慢，1.15 倍偏快。"],
    "Read all": ["全文朗读", "从第一句开始连续朗读，句与句之间自动停顿。"],
    Stop: ["停止朗读", "中断当前朗读。"],
    "Clear scores": ["清除评分", "清掉本页已生成的评分卡，方便重新练一遍。"],
    Source: ["原文出处", "这条语料改编自的公开报道，点开看原稿。"],
    Focus: ["本篇重点", "这条新闻里最值得练的说法和表达。"],
    "Speech recognition works in Chrome / Edge": ["语音识别环境", "评分用到浏览器语音识别，Chrome 和 Edge 支持最好。"],

    /* scene cards */
    "Daily pick": ["每日推荐", "每天轮换一门外贸课，不知道练什么就从这里进。"],
    Start: ["开始", "进入这门课的训练室。"],
    "Run it": ["开始练", "进入这门自定义课。"],
    Custom: ["自定义课", "你自己建的那门课。"],
    Practise: ["去练这门", "先打基础：点它进入同领域更基础的一门课。"],
    "Create a custom lesson": ["新建自定义课", "填产品、对方身份、开场白和要说到的要点，两分钟建一门。"],
    "New custom lesson": ["新建自定义课", "把你真实要说的话变成一场训练。"],

    /* studio */
    Goal: ["本场目标", "这一场必须说到的几件事，说到才算过关。"],
    Rounds: ["对话轮数", "这门课的来回数，可以选原课长度，也可以拉长到 5 轮或 10 轮。"],
    "as written": ["按原课长度", "保持这门课原本设计的轮数。"],
    "open talk": ["开放对话", "额外加的开放轮：题目仍是这门课的专属话题，答案不限选项。"],
    Exit: ["退出", "关掉训练室，回到课程列表。"],
    "Pick a line, or write your own": ["选一句，或自己写", "点现成选项也行，自己敲英文也行，两种都算作答。"],
    Send: ["发送", "提交这一句回答。"],
    "Play again": ["再听一遍", "重播客户这句话。"],
    Continue: ["继续", "进入下一轮。"],
    "Open talk": ["开放对话轮", "没有标准答案，用完整句子把想法说清楚就行。"],

    /* feedback */
    Natural: ["地道", "这句话客户就是这么说的，可以直接搬去展会用。"],
    Understandable: ["听得懂", "意思到了，但补个数字或理由会更像生意人。"],
    "Too short": ["太短", "太短了，客户会追问，需要再说一层。"],

    /* recap */
    Recap: ["复盘", "这一场的得分、轮数和要点回顾。"],
    Score: ["得分", "综合句长、要点覆盖和表达完整度算出来的分。"],
    Notes: ["要点", "这一场你要说到的关键信息。"],
    "Take these away": ["带走这几句", "下一场可以直接复用的句子。"],
    "Run it again": ["再练一遍", "同一门课重新开始。"],
    "Go to 10 rounds": ["加到 10 轮", "把这场拉长到 10 轮，含开放对话。"],
    "Back to library": ["回到课程库", "关掉训练室。"],

    /* records */
    Glossary: ["生词本", "跟读时点词存下来的词，点一行可以再听一遍读音。"],
    "Recent practice": ["最近练习", "最近 24 条练习记录，带分数。"],
    "Day streak": ["连续天数", "连着练了多少天，断一天就归零。"],
    "Sentences read": ["累计句数", "一共跟读并评分的句子数。"],
    "Average score": ["平均分", "所有评分句的平均值。"],
    "Minutes total": ["累计分钟", "总练习时长，按句计 30 秒累加。"],
    "Clear all": ["清空记录", "删掉全部练习记录和生词本，不能撤回。"],

    /* word popover */
    "Say it": ["朗读", "按正常语速读这个词。"],
    Slow: ["慢速", "放慢到 0.55 倍，听清每个音。"],
    Save: ["收藏", "存进生词本，回「我的记录」还能再听。"],
    Saved: ["已收藏", "再点一次就从生词本移除。"],

    /* sentence score panel */
    "Read again": ["再读一次", "重录这一句，分数会覆盖旧的。"],
    "Hear the model": ["听范读", "用慢速放一遍标准读法。"],
    "My take": ["我的录音", "播放你刚才那遍的原声，对比一下。"],
    Heard: ["识别到的内容", "浏览器听写出来的句子，和原文比对算覆盖度。"],
    Listening: ["正在听", "现在开始读整句，读完自动停。"],

    /* custom lesson form */
    Cancel: ["取消", "不保存，关掉弹窗。"],
    "Save and start": ["保存并开始", "存下这门课，立刻进训练室。"],
    "Check it": ["检查要点", "对照要点清单，看你漏了哪几条。"],
    "Say it again": ["再说一遍", "清掉结果，重新作答。"],
    "Finish and save": ["完成并记录", "把这次得分记进练习历史。"],

    /* news chrome */
    "Today's set": ["今日这一组", "今天抽到的文章与总词数。"],
    Filtered: ["已筛选", "当前筛选条件下的文章数与词数。"],
    "Compiled from public reports": ["据公开报道整理", "语料改编自公开新闻，仅用于口语练习。"]
  };

  /* ---------- industry / region terms ---------- */
  const INDUSTRY = {
    Automotive: "汽车", "Chips & AI": "芯片与人工智能", Shipping: "航运物流", Retail: "消费零售",
    Energy: "能源", Manufacturing: "制造业", "Macro trade": "宏观贸易", Agriculture: "农业",
    Pharma: "医药", Aviation: "航空", Mining: "矿业"
  };
  const REGION = {
    China: "中国", "Japan & Korea": "日韩", Europe: "欧洲", "United States": "美国", Global: "全球",
    "SE Asia": "东南亚", "Middle East": "中东", "Latin America": "拉美", India: "印度",
    Netherlands: "荷兰", Thailand: "泰国", Bangladesh: "孟加拉", Brazil: "巴西",
    "Saudi Arabia": "沙特", "South Korea": "韩国", Australia: "澳大利亚", France: "法国",
    Japan: "日本", Indonesia: "印尼"
  };

  /* ---------- dynamic patterns ---------- */
  const RULES = [
    [/^(\d+)\s+rounds?$/i, (m) => ["对话轮数", "这门课共 " + m[1] + " 个来回，可在训练室里改成 5 或 10 轮。"]],
    [/^(\d+)\s+·\s+as written$/i, (m) => ["按原课长度", "保持原本设计的 " + m[1] + " 轮，不加开放对话。"]],
    [/^(\d+)\s+·\s+\+\s+open talk$/i, () => ["加开放对话", "在原有轮数后追加开放轮，题目仍属这门课的话题。"]],
    [/^Last\s+(\d+)$/i, (m) => ["上次得分", "上次拿到 " + m[1] + " 分；低于 60 会在「最近学过」推荐同领域更基础的课。"]],
    [/^(\d+)\s+times$/i, (m) => ["已练次数", "这门课你已经练了 " + m[1] + " 次。"]],
    [/^B([12])$/i, (m) => ["文本难度", m[1] === "1" ? "B1 中高级：能讲清事实，遇到抽象话题会卡。" : "B2 中高级偏上：能连续表达观点，用词偶有偏差。"]],
    [/^(\d+)\s+sentences?$/i, (m) => ["句子数", "这条语料共 " + m[1] + " 句，可按句练。"]],
    [/^about\s+(\d+)\s+words$/i, (m) => ["总词数", "约 " + m[1] + " 词，控制在 1000–1200 之间。"]],
    [/^minutes?\s+total$/i, () => ["累计分钟", "总练习时长。"]]
  ];

  /* ---------- tooltip ---------- */
  const style = document.createElement("style");
  style.textContent =
    ".zh-hint{position:fixed;z-index:99999;max-width:272px;background:#FFFDF7;border:1px solid #E3DCC9;" +
    "border-radius:11px;box-shadow:0 10px 26px rgba(18,32,27,.16);padding:9px 12px 10px;opacity:0;" +
    "transform:translateY(5px);transition:opacity .14s ease,transform .14s ease;pointer-events:none;font-family:inherit}" +
    ".zh-hint.on{opacity:1;transform:none}" +
    ".zh-hint b{display:block;font-size:14.5px;line-height:1.35;color:#0F3D33;font-weight:700}" +
    ".zh-hint i{display:block;font-style:normal;font-size:10.5px;letter-spacing:.04em;color:#9AA0A6;margin-bottom:2px;text-transform:uppercase}" +
    ".zh-hint p{margin:5px 0 0;font-size:12px;line-height:1.55;color:#4B5563}";
  document.head.appendChild(style);

  const tip = document.createElement("div");
  tip.className = "zh-hint";
  document.body.appendChild(tip);

  let timer = null;
  let lastKey = "";

  function norm(t) {
    let s = String(t || "").split("\n")[0].replace(/\s+/g, " ").trim();
    s = s.replace(/^[^A-Za-z0-9]+/, "").replace(/[^A-Za-z0-9)]+$/, "");
    if (!/^\d/.test(s)) s = s.replace(/\s*\d+$/, "");
    return s.trim();
  }

  function lookup(text) {
    if (!text) return null;
    if (MAP[text]) return { en: text, cn: MAP[text][0], note: MAP[text][1] || "" };
    if (INDUSTRY[text]) return { en: text, cn: INDUSTRY[text], note: "新闻主题：这条属于该行业。" };
    if (REGION[text]) return { en: text, cn: REGION[text], note: "新闻地区：这条报道来自该市场。" };
    for (let i = 0; i < RULES.length; i++) {
      const m = text.match(RULES[i][0]);
      if (m) {
        const pair = RULES[i][1](m);
        if (pair) return { en: text, cn: pair[0], note: pair[1] || "" };
      }
    }
    return null;
  }

  function escapeHTML(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function hide() {
    tip.classList.remove("on");
    clearTimeout(timer);
  }

  function show(el, data) {
    clearTimeout(timer);
    tip.innerHTML = "<i>" + escapeHTML(data.en) + "</i><b>" + escapeHTML(data.cn) + "</b>" +
      (data.note ? "<p>" + escapeHTML(data.note) + "</p>" : "");
    tip.classList.add("on");

    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth || 272;
    const h = tip.offsetHeight || 80;
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(10, Math.min(left, window.innerWidth - w - 10));
    let top = r.bottom + 8;
    if (top + h > window.innerHeight - 10) top = Math.max(10, r.top - h - 8);
    tip.style.left = left + "px";
    tip.style.top = top + "px";

    timer = setTimeout(hide, 4200);
  }

  /* ---------- which elements count as labels ---------- */
  const SEL = [
    ".tab", "#catRail button", ".nchip", ".pill", ".lc-go", ".dc-tag", ".goal-label",
    ".len-row button", ".btn", ".icon-btn", ".side-label", ".stat-label", ".tool-group label",
    ".reply-label", ".open-hint", ".level", ".i-tag", ".art-tip", ".dc-left strong",
    ".cmodal-sub", ".cmodal-card label", ".goal-bank span", ".today"
  ].join(",");

  document.addEventListener("click", function (e) {
    if (tip.contains(e.target)) return;
    const el = e.target.closest(SEL);
    if (!el) { hide(); return; }
    if (el.closest("#sentences") || el.closest(".popover")) { hide(); return; }

    /* capture phase: read the label before this same click changes it ("Read all" -> "Stop") */
    const data = lookup(norm(el.innerText || el.textContent));
    if (!data) { hide(); return; }

    /* informational pills ("3 rounds", "Last 42") only peek — they must not open the lesson */
    if (el.matches(".pill") && el.closest(".lib-card")) {
      e.stopPropagation();
      e.preventDefault();
    }

    if (data.en + data.cn === lastKey && tip.classList.contains("on")) { hide(); lastKey = ""; return; }
    lastKey = data.en + data.cn;
    show(el, data);
  }, true);

  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
  window.addEventListener("scroll", hide, { passive: true });
  window.addEventListener("resize", hide);

  /* one-time hint in English only, so nothing Chinese shows up unasked */
  try {
    if (!localStorage.getItem("speaklab.zh.v1")) {
      localStorage.setItem("speaklab.zh.v1", "1");
      setTimeout(function () {
        if (window.App && App.toast) App.toast("Tap any label to see it in Chinese.", 4200);
      }, 1400);
    }
  } catch (err) {}

  window.ZhHint = { lookup: lookup, map: MAP };
})();
