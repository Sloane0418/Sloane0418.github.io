/* 扩充场景包 C：日常生活 / 职场商务 / 出国旅游 */
window.SCENARIOS_C = [
  {
    id: "restaurant", icon: "🍽️", title: "在餐厅用餐", subtitle: "点餐、推荐、结账三件套",
    level: "A1", minutes: 5, scene: "法兰克福 · 展会晚餐",
    goal: "用完整句点餐，并学会让服务员推荐。",
    bank: ["a table for two", "medium, please", "the bill, please"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Good evening. A table for two?",
        cn: "晚上好，两位吗？",
        options: [
          { en: "Yes, please — by the window if you have one.", cn: "是的，有靠窗的位置就太好了。", reaction: "Follow me, the corner table is free.", reactionCn: "跟我来，角落那张空着。", tip: "加一句位置偏好，比只说 yes 自然得多。", score: 3 },
          { en: "Two.", cn: "两位。", reaction: "…Right this way.", reactionCn: "……这边请。", tip: "能说完整句就说完整句：A table for two, please。", score: 1 },
          { en: "For two, thanks — we have a booking under Lin.", cn: "两位，谢谢。我们订了位，姓林。", reaction: "Lin… yes, table nine.", reactionCn: "林……找到了，九号桌。", tip: "有预订就报名字，服务员查得快。", score: 3 }
        ]
      },
      n2: {
        npc: "Are you ready to order?",
        cn: "可以点餐了吗？",
        options: [
          { en: "Could I have the steak, medium, with a green salad?", cn: "我要牛排，五分熟，配一份蔬菜沙拉。", reaction: "Steak medium, salad. Got it.", reactionCn: "牛排五分，沙拉，记下了。", tip: "Could I have… 比 I want… 礼貌得多。", score: 3 },
          { en: "I want steak.", cn: "我要牛排。", reaction: "How would you like it cooked?", reactionCn: "要几分熟？", tip: "补上熟度和配菜，少一轮对话。", score: 1 },
          { en: "What do you recommend tonight?", cn: "今晚您推荐什么？", reaction: "The pork knuckle is our specialty.", reactionCn: "猪肘是我们的招牌。", tip: "不会点的时候让服务员推荐，是最实用的句子。", score: 3 }
        ]
      },
      n3: {
        npc: "Anything to drink?",
        cn: "需要喝点什么吗？",
        options: [
          { en: "A glass of red wine, and still water for the table.", cn: "一杯红酒，再给桌上一瓶常温水。", reaction: "Coming right up.", reactionCn: "马上来。", tip: "酒 + 水一起说，显得熟练。", score: 3 },
          { en: "Water.", cn: "水。", reaction: "Still or sparkling?", reactionCn: "普通水还是气泡水？", tip: "欧洲餐厅会追问 still / sparkling，先说清。", score: 1 },
          { en: "Just sparkling water, please. And could we have the bill together?", cn: "就气泡水，谢谢。顺便能一起把账结了？", reaction: "Of course, I'll bring it with the food.", reactionCn: "当然，我跟菜一起送来。", tip: "一起结账（one bill）提前说，免得分单尴尬。", score: 3 }
        ]
      }
    }
  },
  {
    id: "shopping", icon: "🛍️", title: "购物与退换", subtitle: "试穿、换码、开退税单",
    level: "A2", minutes: 5, scene: "商场 · 出差顺路买礼物",
    goal: "把尺码、颜色、退换条件说清楚。",
    bank: ["size medium, in navy", "could I try it on", "exchange it for a large"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Can I help you find something?",
        cn: "需要帮您找什么吗？",
        options: [
          { en: "Yes — I'm looking for a jacket, size medium, in navy.", cn: "是，我在找一件外套，中号，藏青色。", reaction: "This way, we have three in navy.", reactionCn: "这边，藏青色有三款。", tip: "品类 + 尺码 + 颜色，三秒说清需求。", score: 3 },
          { en: "Just looking.", cn: "随便看看。", reaction: "Sure, call me if you need anything.", reactionCn: "好，需要就叫我。", tip: "真在找东西时别用 just looking。", score: 1 },
          { en: "I'm looking for a gift, around fifty euros.", cn: "我在找礼物，五十欧左右。", reaction: "For a man or a woman?", reactionCn: "送男士还是女士？", tip: "报预算，店员会直接把范围缩小。", score: 3 }
        ]
      },
      n2: {
        npc: "Here's one. Would you like to try it on?",
        cn: "这件，要试穿吗？",
        options: [
          { en: "Yes, please. Where's the fitting room?", cn: "好，试衣间在哪？", reaction: "Back left, next to the mirror.", reactionCn: "左后方，镜子旁边。", tip: "try it on 是“试穿”的固定搭配。", score: 3 },
          { en: "No.", cn: "不。", reaction: "Okay. Let me know if you change your mind.", reactionCn: "好，改主意叫我。", tip: "否定后补一句：Do you have it in a smaller size？", score: 1 },
          { en: "Yes — and do you have it in a smaller size as well?", cn: "好。另外有小一号的吗？", reaction: "I'll bring a small while you try that one.", reactionCn: "您先试这件，我去拿小号。", tip: "一次问两件事，效率高一倍。", score: 3 }
        ]
      },
      n3: {
        npc: "How does it fit?",
        cn: "合身吗？",
        options: [
          { en: "It's a bit tight. Could I exchange it for a large?", cn: "有点紧，能换个大号吗？", reaction: "Large is in stock. I'll swap it.", reactionCn: "大号有货，我给您换。", tip: "a bit tight 比 too small 委婉。", score: 3 },
          { en: "I want to return.", cn: "我要退货。", reaction: "Do you have the receipt?", reactionCn: "有小票吗？", tip: "退换先想好：换码还是退款，有没有小票。", score: 1 },
          { en: "I'd like to exchange it — I still have the receipt and the tag.", cn: "我想换一件，小票和吊牌都在。", reaction: "Perfect, no problem at all.", reactionCn: "很好，完全没问题。", tip: "主动亮出小票和吊牌，店员会直接办。", score: 3 }
        ]
      }
    }
  },
  {
    id: "taxi", icon: "🚕", title: "打车与问路", subtitle: "从机场到酒店，别只说地名",
    level: "A1", minutes: 4, scene: "法兰克福机场 · 出租车",
    goal: "目的地、路线、付款、发票，四句搞定。",
    bank: ["the exhibition centre, please", "by card", "a receipt, please"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Where to?",
        cn: "去哪儿？",
        options: [
          { en: "The exhibition centre, Hall 4, please.", cn: "展馆 4 号馆，谢谢。", reaction: "Messe, Hall 4. Twenty minutes.", reactionCn: "展馆 4 号馆，二十分钟。", tip: "目的地 + 具体入口，司机不用再问。", score: 3 },
          { en: "Exhibition.", cn: "展览。", reaction: "Which one? There are two.", reactionCn: "哪个展馆？有两个。", tip: "地名要说全：Messe Frankfurt / Hall 4。", score: 1 },
          { en: "Messe Frankfurt, please — the main entrance.", cn: "法兰克福展馆，正门，谢谢。", reaction: "Main entrance, got it.", reactionCn: "正门，明白。", tip: "说英文名（Messe）司机一秒就懂。", score: 3 }
        ]
      },
      n2: {
        npc: "It's about twenty minutes with the traffic.",
        cn: "堵车的话大概二十分钟。",
        options: [
          { en: "That's fine. Could you drop me at gate four?", cn: "没关系。能把我放在 4 号门吗？", reaction: "Gate four, sure.", reactionCn: "4 号门，可以。", tip: "drop me at… 是“把我放在某处”的地道说法。", score: 3 },
          { en: "Ok.", cn: "好。", reaction: "…", reactionCn: "……", tip: "无话可说时问一句 how much, roughly。", score: 1 },
          { en: "No problem. How much will it be, roughly?", cn: "没问题。大概多少钱？", reaction: "Around forty euros.", reactionCn: "四十欧左右。", tip: "roughly 让报价不显得质疑。", score: 3 }
        ]
      },
      n3: {
        npc: "Here we are. Forty-two euros.",
        cn: "到了，四十二欧。",
        options: [
          { en: "By card, please. And could I get a receipt?", cn: "刷卡，谢谢。能给我一张发票吗？", reaction: "Card and receipt, one moment.", reactionCn: "刷卡加发票，稍等。", tip: "发票要提前说，很多车机不支持后补。", score: 3 },
          { en: "Too expensive.", cn: "太贵了。", reaction: "It's the fixed airport rate.", reactionCn: "机场是固定价。", tip: "先确认是打表还是固定价，再讨论价格。", score: 1 },
          { en: "Card, please — and a receipt for my expenses.", cn: "刷卡，再给我一张报销用的发票。", reaction: "Sure, I'll print it.", reactionCn: "好，我打印一张。", tip: "for my expenses 比 for my company 更常用。", score: 3 }
        ]
      }
    }
  },
  {
    id: "meeting", icon: "📊", title: "会议汇报", subtitle: "三十秒说清进展与阻塞",
    level: "B1", minutes: 7, scene: "公司周会 · 视频",
    goal: "用“结论 + 数字 + 需要的支持”结构发言。",
    bank: ["quick update on Europe", "the salt-spray report", "a decision by Thursday"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Can you give us a quick update on the Europe accounts?",
        cn: "欧洲客户那边简单说一下？",
        options: [
          { en: "Three new accounts this quarter; Poland is the biggest at two hundred thousand.", cn: "本季度三个新客户，波兰最大，二十万美金。", reaction: "Three accounts — good. Who's the contact?", reactionCn: "三个客户，不错。对接人是谁？", tip: "结论 + 数字，开场就把重点给完。", score: 3 },
          { en: "It's going well.", cn: "进展不错。", reaction: "Can you be specific?", reactionCn: "能具体点吗？", tip: "“不错”要被追问，直接上数字。", score: 1 },
          { en: "Two signed, one in negotiation — I'll walk through the numbers.", cn: "两家已签，一家在谈，我带大家过一遍数字。", reaction: "Go ahead.", reactionCn: "请讲。", tip: "signed / in negotiation 是内部会议的高频状态词。", score: 3 }
        ]
      },
      n2: {
        npc: "What's blocking the German deal?",
        cn: "德国那单卡在哪？",
        options: [
          { en: "One document: the salt-spray test. Everything else is agreed.", cn: "就一份文件：盐雾测试。其他都谈完了。", reaction: "So we're close.", reactionCn: "那就是快了。", tip: "先说“只差一样”，会议气氛会立刻轻。", score: 3 },
          { en: "Nothing, it's fine.", cn: "没什么，挺好的。", reaction: "Then why is it not closed?", reactionCn: "那为什么没签？", tip: "否认问题等于让老板追问。", score: 1 },
          { en: "Their quality team wants a salt-spray report — we should have it Friday.", cn: "他们质量部要盐雾报告，我们周五能出。", reaction: "Friday. Noted.", reactionCn: "周五，记下了。", tip: "阻塞 + 解决时间，一句话说完。", score: 3 }
        ]
      },
      n3: {
        npc: "What do you need from us?",
        cn: "需要我们做什么？",
        options: [
          { en: "A decision by Thursday on the two-year warranty, or we lose the slot.", cn: "周四前定两年质保，否则档期就没了。", reaction: "Thursday. I'll decide tomorrow.", reactionCn: "周四，我明天定。", tip: "要支持时，说清事项、截止日、不做的后果。", score: 3 },
          { en: "I need help.", cn: "我需要帮助。", reaction: "With what, exactly?", reactionCn: "具体哪方面？", tip: "要具体到一件事，否则等于没提。", score: 1 },
          { en: "Approval to offer a two-year warranty on the first batch.", cn: "批准首批给两年质保。", reaction: "Two years is long. Send me the cost.", reactionCn: "两年有点长，把成本发我。", tip: "请求要可执行，老板才好拍板。", score: 3 }
        ]
      }
    }
  },
  {
    id: "colleague", icon: "🤝", title: "同事协作", subtitle: "催进度但不伤感情",
    level: "A2", minutes: 5, scene: "办公室 + 群聊",
    goal: "用“我需要什么 + 什么时候要”代替催促。",
    bank: ["when do you think you'll have it", "a rough draft is fine", "tell me by noon"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Hi, I'm still working on the packing list.",
        cn: "嗨，装箱单我还在弄。",
        options: [
          { en: "No rush — when do you think you'll have it? I need it for the booking.", cn: "不急，你大概什么时候能好？我订舱要用。", reaction: "Tomorrow morning, I think.", reactionCn: "我想明早吧。", tip: "说清用途（订舱），对方才知道优先级。", score: 3 },
          { en: "Hurry up.", cn: "快点。", reaction: "I'm doing three things at once.", reactionCn: "我同时在弄三件事。", tip: "催促不如给一个具体时点。", score: 1 },
          { en: "Thanks. Could I get a rough draft today, even if the numbers change?", cn: "谢谢。今天能给我个草稿吗？数字后面改也行。", reaction: "Rough draft by five, yes.", reactionCn: "五点前给草稿，可以。", tip: "愿意接受草稿，是推动协作的好办法。", score: 3 }
        ]
      },
      n2: {
        npc: "Probably tomorrow afternoon.",
        cn: "大概明天下午。",
        options: [
          { en: "Tomorrow afternoon works. I'll book the vessel after that.", cn: "明天下午可以，我之后就订舱。", reaction: "Good, that gives me room.", reactionCn: "好，那我还有余地。", tip: "确认 + 说出你的下一步，双方都清楚。", score: 3 },
          { en: "Too late.", cn: "太晚了。", reaction: "Well, I can't go faster.", reactionCn: "那我快不了。", tip: "说“太晚”不如说“最晚什么时候”。", score: 1 },
          { en: "If it slips, tell me by noon so I can move the booking.", cn: "如果要拖，中午前告诉我，我好改订舱。", reaction: "Deal — I'll message you by noon either way.", reactionCn: "行，中午前我一定告诉你。", tip: "给一个“上报截止时间”，比反复催有效。", score: 3 }
        ]
      },
      n3: {
        npc: "Sorry for the delay — the factory changed the carton size.",
        cn: "抱歉拖了，工厂改了纸箱尺寸。",
        options: [
          { en: "Thanks for flagging it. New carton size means new CBM — send it over.", cn: "谢谢你提前说。箱规变了体积就变，发我吧。", reaction: "Sending now. CBM is up eight percent.", reactionCn: "马上发。体积涨了八个点。", tip: "CBM（立方米）变了，运费就会变，要立刻跟进。", score: 3 },
          { en: "That's a problem.", cn: "这有问题。", reaction: "I know. That's why I told you.", reactionCn: "我知道，所以才告诉你。", tip: "别评价问题，直接说下一步要什么。", score: 1 },
          { en: "Good to know. Send me the new size and I'll update the docs.", cn: "知道了。把新尺寸发我，我改单据。", reaction: "On it.", reactionCn: "马上。", tip: "主动接手单据，协作印象会很好。", score: 3 }
        ]
      }
    }
  },
  {
    id: "interview", icon: "🧑‍💼", title: "英文自我介绍", subtitle: "面试和展会开口都用得上",
    level: "A2", minutes: 6, scene: "面试间 · 或客户第一次见你",
    goal: "30 秒讲完：做什么、做多久、能带来什么。",
    bank: ["five years in export sales", "mainly Hyundai and Kia parts", "I can bring those customers"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Tell me a little about yourself.",
        cn: "简单介绍一下自己。",
        options: [
          { en: "I've been in export sales for five years, mainly auto parts for Hyundai and Kia.", cn: "我做外贸五年了，主要是现代和起亚的汽配。", reaction: "Five years in one product line — solid.", reactionCn: "五年做一个品类，很扎实。", tip: "年限 + 品类，两句话就立住专业形象。", score: 3 },
          { en: "I am a hard-working person.", cn: "我是个努力的人。", reaction: "Everyone says that. What do you actually do?", reactionCn: "大家都这么说，你具体做什么？", tip: "形容词不构成介绍，先说行业和年限。", score: 1 },
          { en: "Five years in auto parts export — I handle Europe and the Middle East.", cn: "汽配出口五年，负责欧洲和中东。", reaction: "Europe and the Middle East — good coverage.", reactionCn: "欧洲和中东，覆盖面不错。", tip: "带上市场区域，比只说岗位更有信息量。", score: 3 }
        ]
      },
      n2: {
        npc: "Why do you want to join us?",
        cn: "为什么想来我们公司？",
        options: [
          { en: "Your product line fits my customers; I think I can grow your European accounts.", cn: "你们的产品线正好对我的客户，我能在欧洲客户上做出增量。", reaction: "That's the answer I hoped for.", reactionCn: "这正是我想听到的。", tip: "把“我想来”翻译成“我能带来什么”。", score: 3 },
          { en: "Because I need a job.", cn: "因为我需要工作。", reaction: "…Okay.", reactionCn: "……好吧。", tip: "诚实但不是理由，换成匹配度。", score: 1 },
          { en: "You sell into markets I already know, so I can start fast.", cn: "你们卖的市场我已经熟，能马上上手。", reaction: "Fast start matters to us.", reactionCn: "能快速上手对我们很重要。", tip: "start fast 是面试里的加分表达。", score: 3 }
        ]
      },
      n3: {
        npc: "What's your weakness?",
        cn: "你的缺点是什么？",
        options: [
          { en: "I used to over-promise on lead times — now I confirm with the factory first.", cn: "我以前交期答应得太快，现在都先跟工厂确认。", reaction: "Honest, and you fixed it. Good.", reactionCn: "坦诚，而且已改，很好。", tip: "缺点 + 已做的改进，是标准的答法。", score: 3 },
          { en: "I have no weakness.", cn: "我没有缺点。", reaction: "Everyone has one.", reactionCn: "每个人都有。", tip: "这句会被直接判为不真诚。", score: 1 },
          { en: "My written English is stronger than my spoken — I'm training it every day.", cn: "我读写比口语强，现在每天练。", reaction: "That's fixable, and you're working on it.", reactionCn: "这能改善，而且你在做。", tip: "把真实短板说出来并接上行动，可信度最高。", score: 3 }
        ]
      }
    }
  },
  {
    id: "presentation", icon: "🖥️", title: "产品演示", subtitle: "边操作边讲解，不让场面冷",
    level: "B1", minutes: 7, scene: "客户来访 · 现场演示",
    goal: "用“动作 + 结果 + 参数”讲清功能。",
    bank: ["let me plug it in", "it reads the fault codes", "back to 2005"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Show us how it works.",
        cn: "给我们演示一下怎么用。",
        options: [
          { en: "Sure. Let me plug it into this car — you'll see the live data on screen.", cn: "好。我把它插到这台车上，屏幕上就能看到实时数据。", reaction: "Live data, that's what we need.", reactionCn: "实时数据，正是我们要的。", tip: "说“我现在做什么 + 你会看到什么”，演示不冷场。", score: 3 },
          { en: "It's very easy.", cn: "很简单的。", reaction: "…Can you show me?", reactionCn: "……能演示一下吗？", tip: "“简单”不是演示，动作才是。", score: 1 },
          { en: "Two steps: plug in, then choose the model. It reads the fault codes in ten seconds.", cn: "两步：插上，选车型。十秒读出故障码。", reaction: "Ten seconds is fast.", reactionCn: "十秒挺快。", tip: "把操作拆成两步 + 一个数字，客户记得住。", score: 3 }
        ]
      },
      n2: {
        npc: "Does it work with older models?",
        cn: "老款车能用吗？",
        options: [
          { en: "It covers 2005 onwards — I can show you the model list.", cn: "2005 年以后的都支持，我可以给您看车型清单。", reaction: "2005 is enough for our market.", reactionCn: "2005 年对我们市场够了。", score: 3, tip: "给年份区间 + 一份清单，比 yes 可信。" },
          { en: "Yes.", cn: "能。", reaction: "Which years exactly?", reactionCn: "具体哪些年份？", tip: "一个 yes 会引来三个追问。", score: 1 },
          { en: "Yes, back to 2005 for most Hyundai and Kia models.", cn: "可以，多数现代起亚车型能回到 2005 年。", reaction: "Good, that covers our fleet.", reactionCn: "好，我们的车队都覆盖了。", tip: "加一句 most 是诚实的限定，反而更可信。", score: 3 }
        ]
      },
      n3: {
        npc: "What about software updates?",
        cn: "软件升级怎么算？",
        options: [
          { en: "Two years free, then a yearly subscription — about forty dollars.", cn: "两年免费，之后年费大约四十美元。", reaction: "Forty a year is reasonable.", reactionCn: "一年四十，合理。", tip: "免费期 + 后续价格，一次说完。", score: 3 },
          { en: "Updates are free.", cn: "升级免费。", reaction: "Free forever?", reactionCn: "永远免费？", tip: "“免费”要说清期限，否则后面要返工。", score: 1 },
          { en: "Free updates for two years, then forty dollars a year per device.", cn: "两年免费，之后每台每年四十美元。", reaction: "Per device — noted.", reactionCn: "按台算，记下了。", tip: "per device 这类计价单位必须说，避免歧义。", score: 3 }
        ]
      }
    }
  },
  {
    id: "customs", icon: "🛂", title: "海关入境", subtitle: "商务访问怎么答最顺",
    level: "A2", minutes: 5, scene: "法兰克福机场 · 边检",
    goal: "目的、停留、申报三问答清楚，不紧张。",
    bank: ["here for the trade fair", "five nights", "samples, no commercial value"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "What's the purpose of your visit?",
        cn: "您此行的目的是？",
        options: [
          { en: "Business — I'm here for the trade fair, five days.", cn: "商务，来参加展会，五天。", reaction: "Which fair?", reactionCn: "哪个展会？", tip: "商务就是 business，别随口说 tourism。", score: 3 },
          { en: "Tourism.", cn: "旅游。", reaction: "Then why the samples in your bag?", reactionCn: "那包里的样品怎么解释？", tip: "目的与行李不符，会被反复盘问。", score: 1 },
          { en: "Business. I have an invitation letter from the fair organiser.", cn: "商务，我有主办方的邀请函。", reaction: "Invitation letter, please.", reactionCn: "请出示邀请函。", tip: "主动说手里有邀请函，边检会快很多。", score: 3 }
        ]
      },
      n2: {
        npc: "How long will you stay?",
        cn: "停留多久？",
        options: [
          { en: "Five nights — my return ticket is here.", cn: "五晚，返程机票在这。", reaction: "Thank you. Next.", reactionCn: "谢谢，下一位。", tip: "停留时长 + 返程票，是最有力的回答。", score: 3 },
          { en: "Not long.", cn: "不久。", reaction: "How many days?", reactionCn: "几天？", tip: "“不久”不算答案，给天数。", score: 1 },
          { en: "Five days, then I fly back on Sunday.", cn: "五天，周日飞回去。", reaction: "Sunday. Fine.", reactionCn: "周日，可以。", tip: "加一个具体日子，可信度更高。", score: 3 }
        ]
      },
      n3: {
        npc: "Any goods to declare?",
        cn: "有需要申报的物品吗？",
        options: [
          { en: "Only samples for display — no commercial value.", cn: "只有展示用样品，没有商业价值。", reaction: "Samples for display, understood.", reactionCn: "展示样品，明白。", tip: "no commercial value 是样品入境的标准说法。", score: 3 },
          { en: "No.", cn: "没有。", reaction: "What's in the box?", reactionCn: "箱子里是什么？", tip: "有样品就如实说，别一句 no。", score: 1 },
          { en: "Some samples for our booth — here's the list.", cn: "一些展位用样品，这是清单。", reaction: "List, thank you. Go ahead.", reactionCn: "清单，谢谢，可以走了。", tip: "有清单的旅客几乎不会被开箱。", score: 3 }
        ]
      }
    }
  },
  {
    id: "wayfinding", icon: "🧭", title: "展馆问路", subtitle: "在巨大展馆里不迷路",
    level: "A1", minutes: 4, scene: "上海 · 展馆通道",
    goal: "问路要说清起点、终点，并复述确认。",
    bank: ["how do I get to Hall 4", "up the escalator, then left", "you've saved me ten minutes"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Can I help you?",
        cn: "需要帮忙吗？",
        options: [
          { en: "Yes — how do I get to Hall 4 from here?", cn: "是的，从这里怎么去 4 号馆？", reaction: "Straight on, then up the escalator.", reactionCn: "一直走，然后上扶梯。", tip: "how do I get to… from here 是最实用的问路句。", score: 3 },
          { en: "Where is Hall 4?", cn: "4 号馆在哪？", reaction: "It's far. Which entrance are you at?", reactionCn: "挺远的，你在哪个入口？", tip: "能问，但加上 from here 对方才好指路。", score: 2 },
          { en: "Sorry, I'm looking for Hall 4, booth C21.", cn: "不好意思，我在找 4 号馆 C21 展位。", reaction: "Hall 4 is that way, C21 is inside.", reactionCn: "4 号馆往那边，C21 在里面。", tip: "连带展位号一起说，对方能直接指到底。", score: 3 }
        ]
      },
      n2: {
        npc: "Take the escalator up, then follow the signs.",
        cn: "上扶梯，然后跟着指示牌走。",
        options: [
          { en: "Got it — up the escalator, then left?", cn: "明白，上扶梯然后左转？", reaction: "Yes, left after the coffee stand.", reactionCn: "对，咖啡摊后面左转。", tip: "复述一遍，听错方向就惨了。", score: 3 },
          { en: "Ok.", cn: "好。", reaction: "…", reactionCn: "……", tip: "不复述就等于没听清也装懂。", score: 1 },
          { en: "Thanks. Is it faster to walk outside?", cn: "谢谢。从外面走会不会更快？", reaction: "Outside is faster at this hour, yes.", reactionCn: "这个点外面确实更快。", tip: "忙的时候问“哪条更快”很实用。", score: 3 }
        ]
      },
      n3: {
        npc: "Yes, left after the coffee stand.",
        cn: "对，咖啡摊后面左转。",
        options: [
          { en: "Perfect, thank you — you've saved me ten minutes.", cn: "太好了，谢谢，您帮我省了十分钟。", reaction: "Enjoy the show!", reactionCn: "看展愉快！", tip: "具体感谢（省了十分钟）比 thanks 更暖。", score: 3 },
          { en: "Bye.", cn: "再见。", reaction: "Bye.", reactionCn: "再见。", tip: "一句具体感谢，常常能换来一张名片。", score: 1 },
          { en: "Thanks a lot. Have a good show.", cn: "多谢，祝您看展顺利。", reaction: "You too!", reactionCn: "你也是！", tip: "Have a good show 是展会里的地道客套。", score: 3 }
        ]
      }
    }
  }
];
