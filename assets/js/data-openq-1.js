/* 开放对话题库（外贸 1/2）：每门课专属，不再按大类兜底
   格式："英文问题|中文" */
window.SOPEN = Object.assign(window.SOPEN || {}, {
  booth: [
    "So what exactly do you make? Give me the short version.|你们到底做什么？简短说一下。",
    "Which markets are you strongest in right now?|你们现在在哪些市场做得最好？",
    "How do I get your catalogue after the show?|展会后怎么拿到你们的目录？"
  ],
  quote: [
    "Walk me through how this price is built up.|这个价格是怎么构成的，给我拆一下。",
    "Is the tooling cost one-off, or charged on every order?|模具费是一次性还是每单都收？",
    "How does the price change if we move from FOB to CIF?|从 FOB 改 CIF 价格怎么变？"
  ],
  price: [
    "Your price is eight percent above the last quote — why?|你们比上次报价高了八个点，为什么？",
    "Which part of the cost has gone up the most?|哪部分成本涨得最多？",
    "What would it take to lock this price for a year?|要锁价一年，需要什么条件？"
  ],
  follow: [
    "Where are we on the samples I asked about last week?|上周要的样品现在什么进展？",
    "What's the next step on your side?|你们下一步要做什么？",
    "When can I expect the offer in writing?|什么时候能给我书面报价？"
  ],
  factory: [
    "How many units can this line run in a month?|这条线一个月能跑多少件？",
    "Which certifications does the plant hold?|工厂有哪些认证？",
    "What's your defect rate, and how do you track it?|你们不良率多少，怎么统计的？"
  ],
  complaint: [
    "Three units from the last batch failed on arrival — what happened?|上批有三个到货就坏了，怎么回事？",
    "What's your corrective action, and by when?|纠正措施是什么，什么时候完成？",
    "Will you cover the freight for the replacements?|换货的运费你们承担吗？"
  ],
  invite: [
    "Are you free for a coffee once the hall closes?|闭馆后有空喝杯咖啡吗？",
    "Who's the right person to talk to about purchasing?|采购应该找谁谈？",
    "Could you send the agenda before I come over?|我来之前能先发个议程吗？"
  ],
  sample: [
    "How long does a customized sample take?|定制样品要多久？",
    "Do you charge for samples, and is the fee refundable?|样品收费吗，能退吗？",
    "Can you ship it on my courier account?|能用我的快递账号寄吗？"
  ],
  payment: [
    "Would you take thirty percent deposit and the rest against documents?|30% 定金，余款见单付，可以吗？",
    "Which currency do you invoice in?|你们用什么币种开票？",
    "What payment terms do you give on repeat orders?|返单的付款条件是什么？"
  ],
  shipping: [
    "Which port would you ship from?|从哪个港口出？",
    "How long is transit to Rotterdam, door to door?|到鹿特丹门到门要多久？",
    "Can you consolidate with another supplier's cargo?|能和另一家的货拼柜吗？"
  ],
  catalog: [
    "Which part numbers fit a 2018 Elantra?|哪些件号适配 2018 伊兰特？",
    "Do you have an OEM cross-reference list?|有 OEM 对照表吗？",
    "How often is the catalogue updated?|目录多久更新一次？"
  ],
  reorder: [
    "We need the same spec again — how fast can you ship?|同规格再订一批，多快能发？",
    "Has anything changed since the last batch?|上批之后有什么变动吗？",
    "Can you hold stock for us between orders?|两单之间能帮我们备货吗？"
  ],
  meetup: [
    "What brings you to the show this year?|今年来展会主要想看什么？",
    "Shall we sit down for twenty minutes tomorrow?|明天坐二十分钟聊聊？",
    "Who else on your team should join us?|你们团队还有谁应该一起？"
  ],
  lead: [
    "We're looking at about two containers a year — does that work?|我们一年大概两个柜，你们能接吗？",
    "What do you need from us to quote properly?|要报得准，需要我们提供什么？",
    "Who signs off on new suppliers at your end?|你们那边谁定新供应商？"
  ],
  aboutfactory: [
    "How big is the plant, and how many shifts do you run?|工厂多大，几班倒？",
    "Do you make everything in-house, or outsource some parts?|全部自产还是部分外協？",
    "Could you host an audit before our first order?|首单前能接受一次审核吗？"
  ],
  headlight: [
    "What's the difference between your LED version and OEM?|你们的 LED 版和原厂有什么区别？",
    "Is it plug-and-play, or does the wiring need changing?|是即插即用还是要改线？",
    "What warranty do you give on light output?|光衰保修多久？"
  ],
  crossref: [
    "Can you confirm this cross-reference before I place the order?|下单前能确认这个对照号吗？",
    "What happens if the part doesn't fit?|装不上怎么办？",
    "Do you still have the tooling for discontinued numbers?|停产件号的模具还留着吗？"
  ],
  moq: [
    "Your MOQ is high for a trial order — can we start smaller?|试单起订量偏高，能先少一点吗？",
    "Does the MOQ differ by part number?|不同件号的起订量不一样吗？",
    "If we mix three models in one order, is that one MOQ?|三个型号混一单算一个起订量吗？"
  ],
  incoterm: [
    "Which Incoterm do you usually work on?|你们通常做哪个贸易术语？",
    "Under CIF, who arranges the insurance?|CIF 下谁买保险？",
    "Can you do DAP to our warehouse?|能做 DAP 送到我们仓库吗？"
  ],
  samplefee: [
    "Is the sample fee deducted from the first order?|样品费能从首单里扣吗？",
    "How much is courier for two kilos to Hamburg?|两公斤到汉堡运费多少？",
    "Could you send one free unit for evaluation?|能给一个免费样品做评估吗？"
  ]
});
