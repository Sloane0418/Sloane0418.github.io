# SpeakLab · 外贸口语训练台

一个纯静态的英语口语练习站，面向外贸 / 展会场景，零后端、零依赖，直接用浏览器打开即可。

线上地址：https://sloane0418.github.io/

## 功能

**1. 新闻跟读**
- 4 篇与汽配出口、韩系车、跨境出海关的英文语料（句级中文对照，标注来源）
- 点任意单词：音标、词性、中文释义、英文解释、英音 / 慢速发音，可一键加入生词本
- 点句子或 ▶：朗读整句，读到哪个词就高亮哪个词；支持 0.7×–1.15× 语速与整篇连播
- 点 🎤：说一句，浏览器语音识别做逐词对齐，给出分数、识别文本、漏读 / 读错的词（带音标），并可回放自己的录音与示范对比

**2. AI 情景训练**（参考可栗英语的场景练习逻辑）
- 8 个场景：展位破冰、产品报价、压价与异议、客户跟进电话、工厂参观、投诉与售后、日常闲聊、出差机场酒店
- 每个场景 5 轮：AI 客户先开口 → 你选一句或自己说 → 客户按你的说法回应 → 给“地道度”点评与替换表达
- 结束后出复盘：地道度评分、完成回合、带走的高分句子；支持中文隐藏、语音输入

**3. 我的记录**
- 今日分钟数、连续天数、跟读句数、平均分、生词本、最近练习
- 数据只存在本机 localStorage

## 技术说明

- 纯 HTML / CSS / JS，无构建步骤
- 发音：Web Speech API（speechSynthesis），自动挑选系统里质量最好的英文语音
- 评分：Web Speech Recognition 转写 + 词级 LCS 对齐，按覆盖率计分，数字不参与打分
- 语音识别需要 Chrome / Edge，并且站点必须是 https 或 localhost（GitHub Pages 满足）
- 词典为站内离线词库（`assets/js/data-dict.js`），覆盖全部语料词汇与常用短语

## 本地运行

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 目录

```
index.html
assets/css/style.css
assets/js/data-news.js     # 新闻语料
assets/js/data-dict.js     # 词条库
assets/js/data-scenes.js   # 情景脚本
assets/js/speech.js        # TTS / 识别 / 打分
assets/js/app.js           # 跟读页逻辑
assets/js/scene.js         # 情景训练逻辑
```

语料改写自公开报道（中汽协 / Harlink、Automotive News、AutoTech News、Hyundai Motor Group），仅用于语言练习。
