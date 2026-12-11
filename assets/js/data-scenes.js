/* AI 情景训练脚本：每个场景 5 轮，三个可选回答（附中文、NPC 回应、地道度提示） */
window.SCENARIOS = [
  {
    id: "booth", icon: "🏷️", title: "展位破冰", subtitle: "客户第一次走到你的展位",
    tag: "商务", level: "入门", minutes: 6, scene: "上海 · 法兰克福汽配展",
    goal: "三句话内说清“我们做什么”，并问出客户的车型和量级。",
    bank: ["full-range parts for Hyundai and Kia", "What models do you service most?", "Shall we meet at 2 p.m. tomorrow?"],
    order: ["n1", "n2", "n3", "n4", "n5"],
    nodes: {
      n1: {
        npc: "Hi there. So what does your company make?",
        cn: "你好，你们公司是做什么产品的？",
        options: [
          { en: "Hi, welcome! We make full-range parts for Hyundai and Kia — from body panels to engine parts.", cn: "您好，欢迎！我们做现代和起亚车型的全车件，从车身覆盖件到发动机件都有。", reaction: "Hyundai and Kia — that's exactly what we need. We run a repair chain in Poland.", reactionCn: "现代和起亚，正好是我们需要的。我们在波兰做连锁修理厂。", tip: "full-range parts 比 all kinds of parts 更专业，客户一听就知道你懂行。", score: 3 },
          { en: "Hello. We are a auto parts factory.", cn: "你好，我们是一家汽配工厂。", reaction: "Okay… and which car brands do you cover?", reactionCn: "好的……那你们覆盖哪些车系？", tip: "两处小错：a auto → an auto；a parts factory 更自然。补一句车系，客户才接得上话。", score: 1 },
          { en: "Morning! Come in, have a seat. Can I get you a coffee first?", cn: "早上好！进来坐，先给您来杯咖啡？", reaction: "Thanks, that's kind. I've got twenty minutes before my next meeting.", reactionCn: "谢谢，太客气了。我下个会前有二十分钟。", tip: "展会开场先给舒适感很好，但要马上接一句业务问题，否则容易聊成客套。", score: 2 }
        ]
      },
      n2: {
        npc: "We're a repair chain, about forty shops. We buy from a local distributor now, but the price is killing us.",
        cn: "我们是连锁修理厂，大概四十家店。现在从本地经销商拿货，但价格压得我们很难受。",
        options: [
          { en: "Understood. Which models do you service most? I'll show you the fast-moving items.", cn: "明白。你们修得最多的是哪些车型？我给您看走得最快的那几款。", reaction: "Mostly Elantra, Tucson and Sportage.", reactionCn: "主要是伊兰特、途胜和狮跑。", tip: "fast-moving items（畅销件/快消件）是采购常用词，比 best sellers 更贴行业。", score: 3 },
          { en: "Our price is very cheap — twenty percent lower than others.", cn: "我们的价格很便宜，比别家低百分之二十。", reaction: "Twenty percent? Everyone says that. Show me the numbers.", reactionCn: "低百分之二十？大家都这么说。拿数据给我看。", tip: "一上来只说便宜，客户只会盯着价格谈；先问型号再报价，你才掌握节奏。", score: 1 },
          { en: "Forty shops is serious volume. Let's start with your top ten part numbers.", cn: "四十家店是相当大的量。我们先从你们量最大的十个件号开始吧。", reaction: "Good idea. I have the list on my phone.", reactionCn: "好主意，我手机里就有清单。", tip: "serious volume 是地道说法，等于“这个量是认真的”，比 big quantity 更自然。", score: 3 }
        ]
      },
      n3: {
        npc: "Can you send me a price list for those?",
        cn: "这些能发我一份价目表吗？",
        options: [
          { en: "Sure. Can I have your card? I'll send the list tonight with our MOQ and lead time.", cn: "当然。可以给我一张名片吗？我今晚把清单发过去，附上起订量和交期。", reaction: "Here you go. MOQ matters a lot for us.", reactionCn: "给你。起订量对我们很关键。", tip: "MOQ（起订量）和 lead time（交期）是报价必带的两项，客户最关心。", score: 3 },
          { en: "Yes yes, I send you now.", cn: "好好，我现在就发给你。", reaction: "Now? You don't have my email yet.", reactionCn: "现在？你还没有我的邮箱吧。", tip: "“现在就发”要落到具体渠道：by email / on WhatsApp tonight。", score: 1 },
          { en: "Happy to. Should I send it to your email, or is WhatsApp easier for you?", cn: "很乐意。发邮箱，还是 WhatsApp 更方便？", reaction: "WhatsApp is easier — I check it on the floor.", reactionCn: "WhatsApp 更方便，我在车间也看。", tip: "让客户选渠道，回复率会明显高一些。", score: 3 }
        ]
      },
      n4: {
        npc: "One more thing — how fast can you ship to Gdansk?",
        cn: "还有一件事，发货到格但斯克要多久？",
        options: [
          { en: "We ship from Ningbo. About twenty-five days port to port, and we can do a mixed container.", cn: "我们从宁波出。港到港大约二十五天，也可以拼柜。", reaction: "Twenty-five days is workable. Mixed container helps us a lot.", reactionCn: "二十五天可以接受，拼柜对我们帮助很大。", tip: "port to port 说清楚是港到港，避免客户误以为是门到门。", score: 3 },
          { en: "It depends. Maybe one month, maybe more.", cn: "看情况，可能一个月，也可能更久。", reaction: "That's too vague for my planning.", reactionCn: "这个说法我没法做计划。", tip: "给区间 + 起运港，客户才敢排计划：about 25 days from Ningbo。", score: 1 },
          { en: "About twenty-five days by sea. If you need urgent items, we can quote air freight as well.", cn: "海运大约二十五天。如果有急件，我们也可以报空运。", reaction: "Good to know. We sometimes need urgent parts.", reactionCn: "知道了，我们有时确实要急件。", tip: "主动给备选方案（air freight），比只回答一个问题更有价值。", score: 3 }
        ]
      },
      n5: {
        npc: "Okay, I'll talk to my boss and come back to you tomorrow.",
        cn: "好，我跟老板聊一下，明天再来找你。",
        options: [
          { en: "Perfect. Shall we meet at two tomorrow? I'll have the samples ready.", cn: "太好了。明天两点见？我把样品准备好。", reaction: "Two works. I'll bring my boss along.", reactionCn: "两点可以，我把老板也带来。", tip: "把“回头再说”变成确定时间，是展会拿单最关键的一步。", score: 3 },
          { en: "Ok, I wait for your message.", cn: "好的，我等您消息。", reaction: "Sure… if I remember.", reactionCn: "行……如果我记得的话。", tip: "被动等待基本等于丢单。主动约下一次见面。", score: 1 },
          { en: "Sounds good. I'll send a one-page summary tonight so you can forward it to him.", cn: "好的。我今晚发一页纸的要点，您可以直接转给他。", reaction: "That would help — he won't read a long email.", reactionCn: "这有用，他不会看长邮件。", tip: "one-page summary 帮客户在内部说话，是外贸里的隐藏加分项。", score: 3 }
        ]
      }
    }
  },
  {
    id: "quote", icon: "💰", title: "产品报价", subtitle: "从询价到 PI，把条件说全",
    tag: "商务", level: "进阶", minutes: 7, scene: "邮件 + 电话 · 报价谈判",
    goal: "报价四要素说全：单价、贸易术语、起订量、有效期。",
    bank: ["FOB Ningbo", "USD 11.80 per set", "MOQ 200 sets", "valid for 30 days"],
    order: ["n1", "n2", "n3", "n4", "n5"],
    nodes: {
      n1: {
        npc: "Can you quote me for two hundred sets of brake pads for a Kia Sportage?",
        cn: "起亚狮跑刹车片两百套，能报个价吗？",
        options: [
          { en: "I can. Let me confirm two things first: model year, and front or rear axle?", cn: "可以。先确认两件事：年款，以及前轮还是后轮？", reaction: "2020, front. Good that you asked — the 2021 takes a different pad.", reactionCn: "2020 款，前轮。你问得对，2021 款的片子不一样。", tip: "报价前确认年款和前后轮，这是专业度最直接的体现。", score: 3 },
          { en: "Two hundred sets, twelve dollars each.", cn: "两百套，每套十二美元。", reaction: "Twelve dollars FOB? CIF? And for which year?", reactionCn: "十二美元是 FOB 还是 CIF？哪一年的车？", tip: "只给单价，客户会反问一堆；带上术语和年款，显得可信。", score: 1 },
          { en: "Sure. Is it for the 2020 model? The pad size changed in 2021.", cn: "可以。是 2020 款吗？2021 款的片子尺寸变了。", reaction: "2020. You know the model well.", reactionCn: "2020 款。你对车型挺熟。", tip: "点出车型差异，客户会立刻把你和“只会报价的供应商”区分开。", score: 3 }
        ]
      },
      n2: {
        npc: "So, what's your price?",
        cn: "那你们什么价？",
        options: [
          { en: "USD 11.80 per set FOB Ningbo, MOQ 200 sets, thirty days lead time. The quote is valid for thirty days.", cn: "每套 11.80 美元，宁波 FOB，起订量 200 套，交期三十天。报价有效期三十天。", reaction: "Clear. That makes it easy to compare.", reactionCn: "很清楚，这样我好比较。", tip: "一价四要素：单价 + 贸易术语 + 起订量 + 有效期。一次说完最省来回。", score: 3 },
          { en: "USD 11.80.", cn: "11.80 美元。", reaction: "That's all? FOB or CIF?", reactionCn: "就这些？FOB 还是 CIF？", tip: "报价太短，客户会追问三四轮；补上术语和有效期。", score: 1 },
          { en: "USD 11.80 FOB Ningbo. At two hundred sets I can hold that price for a month.", cn: "11.80 美元，宁波 FOB。两百套的话，这个价我可以保一个月。", reaction: "A month gives me time to plan.", reactionCn: "一个月的话我有时间安排。", tip: "有效期配合数量说，既有紧迫感又不显得催。", score: 3 }
        ]
      },
      n3: {
        npc: "Can you do CIF Hamburg instead?",
        cn: "能不能改成 CIF 汉堡？",
        options: [
          { en: "Yes. CIF Hamburg comes to USD 12.60 per set with sea freight included.", cn: "可以。CIF 汉堡每套 12.60 美元，含海运费。", reaction: "Twelve sixty. Noted.", reactionCn: "12.60，记下了。", tip: "客户要 CIF 就直接给 CIF 价，中间加一句 includes sea freight 更清楚。", score: 3 },
          { en: "CIF is more expensive, you know.", cn: "CIF 会贵一些，你知道的。", reaction: "I know. How much more?", reactionCn: "我知道，贵多少？", tip: "客户要的是数字，不是解释。先给价，再解释。", score: 1 },
          { en: "Let me check the current freight rate and confirm the CIF price by tomorrow morning.", cn: "我查一下当前运价，明早给您确认 CIF 价。", reaction: "Fine, but I need it before Thursday.", reactionCn: "行，但周四前必须给我。", tip: "不确定运费时这样答稳妥，但要给出明确时间点。", score: 2 }
        ]
      },
      n4: {
        npc: "And what are your payment terms?",
        cn: "付款条件呢？",
        options: [
          { en: "Thirty percent deposit, seventy percent against the B/L copy. That's standard for a first order.", cn: "百分之三十定金，百分之七十见提单副本付款。首单我们通常是这样。", reaction: "Okay. Can you do 20/80 for the second order?", reactionCn: "好。第二单能不能 20/80？", tip: "给出行业标准条件 + 一句“首单”，给后面留谈判空间。", score: 3 },
          { en: "One hundred percent in advance.", cn: "百分之百预付。", reaction: "That's not how we work with any supplier.", reactionCn: "我们跟任何供应商都不这么做。", tip: "一句堵死容易丢单；至少给一个过渡方案。", score: 1 },
          { en: "Standard is 30/70. If you prefer an L/C at sight, we can work with that too.", cn: "标准是 30/70。如果你们更想用即期信用证，我们也可以配合。", reaction: "Good. L/C is possible on our side.", reactionCn: "好，我们这边 L/C 也可以。", tip: "多给一个付款选项，谈判就不容易僵住。", score: 3 }
        ]
      },
      n5: {
        npc: "Okay, send me the proforma invoice.",
        cn: "好，发我形式发票吧。",
        options: [
          { en: "Will do — PI with the HS code and packing details in your inbox within the hour.", cn: "好的，一小时内把 PI 发到您邮箱，附 HS 编码和包装明细。", reaction: "Perfect. HS code saves my broker a call.", reactionCn: "很好，有 HS 编码我货代就不用问了。", tip: "PI（形式发票）和 HS code 是外贸高频，客户清关要用。", score: 3 },
          { en: "Ok, I send you.", cn: "好，我发给你。", reaction: "When? I need it today.", reactionCn: "什么时候？我今天就要。", tip: "加时间承诺：within the hour / by 5 p.m. your time。", score: 1 },
          { en: "On it. I'll also attach our catalogue in case you need other items.", cn: "马上。顺便附上目录，万一下次还要别的件。", reaction: "Please do — we also buy filters.", reactionCn: "发吧，我们也买滤清器。", tip: "在客户最配合的时刻顺带交叉销售，成本最低。", score: 3 }
        ]
      }
    }
  },
  {
    id: "price", icon: "⚖️", title: "压价与异议", subtitle: "客户说“你比别家贵 15%”",
    tag: "商务", level: "挑战", minutes: 8, scene: "视频会议 · 价格谈判",
    goal: "不硬降价，用总成本和质量差异把谈判拉回价值。",
    bank: ["compared like for like", "over three years", "That's my best on this spec"],
    order: ["n1", "n2", "n3", "n4", "n5"],
    nodes: {
      n1: {
        npc: "Your price is fifteen percent higher than our current supplier.",
        cn: "你们的价格比我们现在的供应商高百分之十五。",
        options: [
          { en: "May I ask what you're comparing with? If it's a budget brand, the friction material is different.", cn: "能问一下你们对比的是哪款吗？如果是低价品牌，摩擦材料是不一样的。", reaction: "It's a local brand, not OE grade.", reactionCn: "是本地品牌，不是原厂级别。", tip: "先问对比基准，才有谈价值的空间——这是谈判里的第一步。", score: 3 },
          { en: "We can give you ten percent off right away.", cn: "我们可以马上给你打九折。", reaction: "So your first price was too high?", reactionCn: "那说明你第一次报的价有水份？", tip: "立刻降价会伤信任。先问原因，再决定给不给。", score: 1 },
          { en: "That's fair feedback. Can I show you where the difference comes from — the coating and the warranty?", cn: "这个反馈很实在。我能说明差在哪吗？涂层和质保。", reaction: "Go ahead, I have five minutes.", reactionCn: "说吧，我有五分钟。", tip: "先接纳反馈（fair feedback），客户才愿意听你解释。", score: 3 }
        ]
      },
      n2: {
        npc: "They quote nine dollars. You're at eleven eighty.",
        cn: "他们报九美元，你要 11.80。",
        options: [
          { en: "Ours is OE grade with a two-year warranty. Over three years, the cheaper pad costs you more in returns.", cn: "我们是原厂级别，两年质保。拉长到三年看，便宜的片退货成本更高。", reaction: "Returns… we do get a lot of those.", reactionCn: "退货……我们确实退了不少。", tip: "把单价换算成总成本（TCO），是压价最有效的反驳。", score: 3 },
          { en: "Okay, we can do nine fifty for you.", cn: "好，那我们给你 9.50。", reaction: "And if I ask again, will it be nine?", reactionCn: "那我再问一次，是不是就 9 美元了？", tip: "没有理由的降价，客户会一直试探底线。", score: 1 },
          { en: "If price is the only factor, I can offer a value line at nine eighty — but I'd rather you compare like for like.", cn: "如果只看价格，我有一条 9.80 的经济线；不过我更希望你在同级别之间比较。", reaction: "Send me both, then.", reactionCn: "那两条都发我吧。", tip: "给低价选项但保留主力产品，是常见的外贸分层策略。", score: 2 }
        ]
      },
      n3: {
        npc: "Honestly, my boss only looks at the unit price.",
        cn: "说实话，我老板只看单价。",
        options: [
          { en: "Then let's build the numbers for him: one page, cost per ten thousand kilometres.", cn: "那我们替他算：一页纸，按每万公里成本对比。", reaction: "That he would read.", reactionCn: "这个他会看。", tip: "把决策者需要的东西做出来，你就变成了客户的内部盟友。", score: 3 },
          { en: "Your boss doesn't understand the industry.", cn: "你老板不懂这个行业。", reaction: "Careful. He's been in this business thirty years.", reactionCn: "注意点，他做这行三十年了。", tip: "永远不要评价客户的上司。换成“我给一份他能快速看的材料”。", score: 1 },
          { en: "I understand. I'll put the comparison on one page so he can see the full picture.", cn: "理解。我把对比做成一页，他一眼能看清全貌。", reaction: "Good. Keep it short.", reactionCn: "好，别太长。", tip: "one page 是关键限定词，客户知道你真的懂他的处境。", score: 3 }
        ]
      },
      n4: {
        npc: "Fine. What can you do on five hundred sets?",
        cn: "行。五百套你能给什么价？",
        options: [
          { en: "At five hundred sets I can do eleven twenty and cover the tooling fee. That's my best on this spec.", cn: "五百套我可以做到 11.20，并承担开模费。这个规格上这是最好了。", reaction: "Eleven twenty. Let me write that down.", reactionCn: "11.20，我记一下。", tip: "给让步时加一句“这就是我的底线”，价格才守得住。", score: 3 },
          { en: "Okay, ten dollars.", cn: "好，十美元。", reaction: "Ten? Then you had room all along.", reactionCn: "十美元？那说明你一直有空间。", tip: "一次让太多，后面所有报价都会被怀疑。", score: 1 },
          { en: "Let me check with my manager — five hundred sets should qualify for a better tier.", cn: "我跟经理确认一下，五百套应该能进更好的档位。", reaction: "Okay, but I need it today.", reactionCn: "行，但今天要给我。", tip: "“回去问经理”可以缓冲，但要给明确回复时间。", score: 2 }
        ]
      },
      n5: {
        npc: "Send me the offer. I'll discuss it with him.",
        cn: "把报价发我，我和他商量。",
        options: [
          { en: "Will do. I'll add a one-page cost comparison and a sample offer.", cn: "好的。我附一页成本对比，再加一个样品方案。", reaction: "The sample offer helps. He likes to test first.", reactionCn: "样品方案有用，他喜欢先试。", tip: "把“发报价”升级成“发决策材料”，成交率差别很大。", score: 3 },
          { en: "OK.", cn: "好的。", reaction: "…That's it?", reactionCn: "……就这样？", tip: "一个字回复会让客户觉得你不重视这单。", score: 1 },
          { en: "Sending it in an hour. Shall we talk on Friday to close the details?", cn: "一小时后发您。我们周五通个话把细节定下来？", reaction: "Friday afternoon works.", reactionCn: "周五下午可以。", tip: "报价必带下一步动作，否则邮件会沉底。", score: 3 }
        ]
      }
    }
  },
  {
    id: "follow", icon: "📞", title: "客户跟进电话", subtitle: "对方很忙，你只有两分钟",
    tag: "商务", level: "进阶", minutes: 6, scene: "电话 · 展会后第三周",
    goal: "用“名字 + 公司 + 上次场景”开场，两分钟内给出一个具体进展。",
    bank: ["This is Lin from Sunrise Auto Parts", "Is now a good time?", "two minutes"],
    order: ["n1", "n2", "n3", "n4", "n5"],
    nodes: {
      n1: {
        npc: "Hello? Who's speaking, please?",
        cn: "喂？请问哪位？",
        options: [
          { en: "Hi Mr Novak, this is Lin from Sunrise Auto Parts — we met at Automechanika Shanghai.", cn: "诺瓦克先生您好，我是 Sunrise 汽配的林，我们在上海汽配展见过。", reaction: "Ah yes, the brake pad people. Good to hear from you.", reactionCn: "啊对，做刹车片的。很高兴接到你电话。", tip: "电话黄金三件套：名字 + 公司 + 上次见面场景。缺一个对方就要多想三秒。", score: 3 },
          { en: "It's me, Lin.", cn: "是我，林。", reaction: "Lin who? Sorry, I get a lot of calls.", reactionCn: "哪个林？抱歉，我电话很多。", tip: "只报名字等于让客户做记忆题，一定要带公司和场景。", score: 1 },
          { en: "Good morning, Lin from Sunrise. Is now a good time for two minutes?", cn: "早上好，我是 Sunrise 的林。现在方便说两分钟吗？", reaction: "Two minutes I have. Go ahead.", reactionCn: "两分钟有，你说。", tip: "先问“方便吗”再讲内容，是电话礼貌也是效率。", score: 3 }
        ]
      },
      n2: {
        npc: "I'm actually a bit busy right now.",
        cn: "我现在有点忙。",
        options: [
          { en: "No problem — two minutes. I'm calling about the brake pad quote you asked for.", cn: "没关系，就两分钟。我是为您要的刹车片报价打来的。", reaction: "Right, the quote. Go on.", reactionCn: "对，报价。你说。", tip: "“就两分钟 + 一个明确主题”，客户几乎不会拒绝。", score: 3 },
          { en: "Ok, bye then.", cn: "好，那再见。", reaction: "…Okay. Bye.", reactionCn: "……好，再见。", tip: "客户说忙不等于拒绝，是让你把话说短。", score: 1 },
          { en: "I'll keep it short: the samples shipped yesterday, tracking is in your inbox.", cn: "我长话短说：样品昨天寄出了，单号在您邮箱。", reaction: "That's useful. Thanks for the update.", reactionCn: "这有用，谢谢告知。", tip: "忙的时候只给“新信息”，别铺垫，效果最好。", score: 3 }
        ]
      },
      n3: {
        npc: "Good. Any change on the price?",
        cn: "好。价格有变化吗？",
        options: [
          { en: "The price holds until the end of the month. After that, steel costs may push it up three percent.", cn: "价格保到月底。之后钢材涨价，可能上调百分之三。", reaction: "Three percent? Then I should decide soon.", reactionCn: "百分之三？那我得早点定。", tip: "用真实的成本变化 + 截止日期，比“快来买”有说服力得多。", score: 3 },
          { en: "Same price as before.", cn: "跟之前一样。", reaction: "Okay. Nothing new then.", reactionCn: "好，那就没什么新消息。", tip: "“没变化”是最弱的信息；补一句有效期或数量档位。", score: 1 },
          { en: "For five hundred sets I can hold eleven twenty until December thirty-first.", cn: "五百套的话，11.20 可以保到 12 月 31 日。", reaction: "Noted. Eleven twenty until year end.", reactionCn: "记下了，11.20 到年底。", tip: "价格 + 数量 + 截止日，三样一起说，客户才能做决定。", score: 3 }
        ]
      },
      n4: {
        npc: "Let me check with my team first.",
        cn: "我先跟团队确认一下。",
        options: [
          { en: "Of course. Shall I call you back on Thursday, or would Friday suit you better?", cn: "当然。我周四回电，还是周五更合适？", reaction: "Thursday morning is better for me.", reactionCn: "周四上午对我更好。", tip: "给两个时间让客户选，比问“什么时候方便”更容易得到答案。", score: 3 },
          { en: "Ok, you check, I wait.", cn: "好，你确认，我等。", reaction: "I'll be in touch… at some point.", reactionCn: "我会联系的……某个时候吧。", tip: "“等你消息”是跟进里最常见的时间黑洞。", score: 1 },
          { en: "Take your time. I'll send a one-page summary so your team has the numbers.", cn: "不着急。我发一页要点，团队手上好有数据。", reaction: "Good, they like numbers.", reactionCn: "好，他们喜欢看数据。", tip: "帮客户在内部开会时说话，是隐性加分。", score: 3 }
        ]
      },
      n5: {
        npc: "Thursday works for me.",
        cn: "周四可以。",
        options: [
          { en: "Thursday ten a.m. your time — I'll put it in the calendar and send an invite.", cn: "你们那边周四上午十点，我加到日历并发出邀请。", reaction: "Perfect. See you Thursday.", reactionCn: "好，周四见。", tip: "确认具体时间 + 发日历邀请，避免“周四”变成“下周”。", score: 3 },
          { en: "Ok.", cn: "好的。", reaction: "Okay… bye.", reactionCn: "好……再见。", tip: "电话结束前必须锁定时间、方式和议题。", score: 1 },
          { en: "Booked. I'll send a short agenda before we speak.", cn: "定了。通话前我发一份简短议程。", reaction: "An agenda — you're organised. I like that.", reactionCn: "还有议程，你很条理，我喜欢。", tip: "给议程能让客户提前准备，通话效率翻倍。", score: 3 }
        ]
      }
    }
  },
  {
    id: "factory", icon: "🏭", title: "工厂参观接待", subtitle: "带客户走产线，回答质量与产能",
    tag: "商务", level: "进阶", minutes: 7, scene: "温州 · 工厂车间",
    goal: "用具体数字和检测项介绍产线，不靠“很好、没问题”。",
    bank: ["IATF 16949 certified", "salt-spray test", "sixty thousand sets a month"],
    order: ["n1", "n2", "n3", "n4", "n5"],
    nodes: {
      n1: {
        npc: "Thanks for having us. How big is this plant?",
        cn: "谢谢你接待。这个厂有多大？",
        options: [
          { en: "This facility is twelve thousand square metres with four production lines and about one hundred and eighty staff.", cn: "这个厂一万二千平方米，四条产线，大约一百八十名员工。", reaction: "Bigger than I expected.", reactionCn: "比我预期的大。", tip: "面积 + 产线数 + 人数，三个数字就让客户有画面。", score: 3 },
          { en: "It's very big, you will see.", cn: "很大，你看了就知道。", reaction: "Okay… let's walk.", reactionCn: "好吧……那我们走。", tip: "“very big”没有信息量；宁可说 three workshops。", score: 1 },
          { en: "Let me walk you through it: stamping, welding, coating, then assembly.", cn: "我带您走一遍：冲压、焊接、涂装，最后总装。", reaction: "Good, I like to see the whole flow.", reactionCn: "好，我喜欢看完整流程。", tip: "参观讲解按工序顺序走，客户脑子里的地图就清楚了。", score: 3 }
        ]
      },
      n2: {
        npc: "And what's your quality control like?",
        cn: "你们的质量控制怎么样？",
        options: [
          { en: "Every batch is checked against the OE drawing, and we run a salt-spray test on the coating.", cn: "每一批都按原厂图纸检验，涂层要做盐雾测试。", reaction: "Salt spray — how many hours?", reactionCn: "盐雾测试，多少小时？", tip: "salt-spray test（盐雾测试）是汽配必问项，答得出细节就赢了。", score: 3 },
          { en: "Our quality is very good, no problem.", cn: "我们的质量很好，没问题。", reaction: "Everyone says that. Show me the records.", reactionCn: "大家都这么说。给我看记录。", tip: "形容词不如名词：说检测项目和记录，客户才信。", score: 1 },
          { en: "We're IATF 16949 certified, and every shipment comes with an inspection report.", cn: "我们通过了 IATF 16949 认证，每批出货都附检验报告。", reaction: "IATF — that's what our auditor asks for.", reactionCn: "IATF，审核员就问这个。", tip: "IATF 16949 是汽车行业质量体系，说出编号比说“很规范”有力。", score: 3 }
        ]
      },
      n3: {
        npc: "Do you make the moulds yourselves?",
        cn: "模具是你们自己做的吗？",
        options: [
          { en: "Yes — in-house tooling, so we can adjust a mould in about ten days.", cn: "是，自有模具车间，改一套模具大约十天。", reaction: "Ten days is fast. That matters for us.", reactionCn: "十天很快，这对我们很重要。", tip: "in-house tooling 是“自有模具能力”的地道说法。", score: 3 },
          { en: "We buy them from another factory.", cn: "我们从别的厂买。", reaction: "So changes take longer, I guess.", reactionCn: "那改模应该更慢吧。", tip: "诚实很好，但要补一句如何管控交期，否则只剩缺点。", score: 2 },
          { en: "We have our own tooling shop — that's how we keep lead times short.", cn: "我们有自己的模具车间，交期就是这样压下来的。", reaction: "Make sense. Can I see it?", reactionCn: "有道理，能去看看吗？", tip: "把能力翻译成客户利益（lead times short），说服力更强。", score: 3 }
        ]
      },
      n4: {
        npc: "What about capacity for a big order?",
        cn: "大订单的产能怎么样？",
        options: [
          { en: "We can run sixty thousand sets a month. For a big order we add a second shift.", cn: "月产能六万套。大单我们就加一个班次。", reaction: "Sixty thousand. That covers our peak season.", reactionCn: "六万套，够我们旺季用。", tip: "产能要给数字，再给“如何提产”，客户才放心。", score: 3 },
          { en: "We can do it, no problem.", cn: "能做，没问题。", reaction: "How many exactly?", reactionCn: "具体能做多少？", tip: "“没问题”答不了“多少”。", score: 1 },
          { en: "It depends on the item — let me show you the capacity sheet by line.", cn: "看具体产品，我给您看按产线分的产能表。", reaction: "A capacity sheet — very professional.", reactionCn: "还有产能表，很专业。", tip: "拿文件回答，比口头承诺更可信。", score: 2 }
        ]
      },
      n5: {
        npc: "This looks good. Let's talk numbers later.",
        cn: "看起来不错，数字我们晚点谈。",
        options: [
          { en: "Happy to. Let's finish with the QC lab — that's the part buyers remember.", cn: "好的。最后去看实验室吧，采购最记得的就是这一站。", reaction: "Yes, let's. That's why I came.", reactionCn: "好，去吧。我正是为这个来的。", tip: "把参观终点设在实验室，是最有效的收尾设计。", score: 3 },
          { en: "Ok, thank you.", cn: "好，谢谢。", reaction: "Sure.", reactionCn: "好。", tip: "参观结束前一定要给一个“记忆点”。", score: 1 },
          { en: "Great. I'll have the capacity sheet and price list ready before you leave.", cn: "好的。您走之前我把产能表和价格表准备好。", reaction: "Perfect. I'll take them to my boss.", reactionCn: "好，我带回去给老板。", tip: "离厂前把资料交到手上，客户回程路上就会看。", score: 3 }
        ]
      }
    }
  },
  {
    id: "complaint", icon: "🛠️", title: "投诉与售后", subtitle: "到货 30 套受损，客户很生气",
    tag: "商务", level: "挑战", minutes: 8, scene: "视频通话 · 到货检验",
    goal: "先道歉取证，再给方案，最后给预防措施。",
    bank: ["I'm sorry to hear that.", "at our cost", "corrective action report"],
    order: ["n1", "n2", "n3", "n4", "n5"],
    nodes: {
      n1: {
        npc: "We just opened the container. Thirty sets of pads are damaged.",
        cn: "我们刚开柜，三十套刹车片受损了。",
        options: [
          { en: "I'm sorry to hear that. Can you send me photos of the cartons and the packing list?", cn: "很抱歉听到这个。能发我纸箱照片和装箱单吗？", reaction: "Sending now. The outer cartons are wet.", reactionCn: "现在发。外箱是湿的。", tip: "先道歉 + 先取证，不要先解释责任——顺序反了就吵起来。", score: 3 },
          { en: "That's impossible. Our packing is perfect.", cn: "不可能，我们的包装非常好。", reaction: "So you're saying we did it?", reactionCn: "所以你是说我们自己弄坏的？", tip: "第一时间否认是外贸大忌，先把事实拿全。", score: 1 },
          { en: "Thank you for telling me straight away. Let's fix it today — photos and carton numbers, please.", cn: "谢谢您马上告诉我。我们今天解决，请发照片和箱号。", reaction: "Photos are on the way.", reactionCn: "照片在发了。", tip: "“fix it today”表明态度，客户情绪会立刻降一半。", score: 3 }
        ]
      },
      n2: {
        npc: "Photos sent. Looks like water damage.",
        cn: "照片发了。看起来是进水受潮。",
        options: [
          { en: "Thank you. It looks like moisture in transit. We'll replace the thirty sets in your next shipment at our cost.", cn: "谢谢。看起来是运输中受潮。这三十套我们在下批货里免费补发。", reaction: "At your cost — that's fair.", reactionCn: "你们承担，这样公平。", tip: "at our cost（我方承担）是售后里最关键的一句。", score: 3 },
          { en: "Not our problem — it's the shipping line.", cn: "不是我们的问题，是船公司的事。", reaction: "I bought from you, not from them.", reactionCn: "我是跟你买的，不是跟船公司买。", tip: "客户只认合同相对方；内部追责是你的工作，不是他的。", score: 1 },
          { en: "I'll open a claim with the forwarder and send you replacements either way.", cn: "我向货代索赔，不管结果如何都先给您补货。", reaction: "Good, I don't want to wait for the claim.", reactionCn: "好，我不想等索赔结果。", tip: "either way（无论如何）把客户和理赔流程切开，非常实用。", score: 3 }
        ]
      },
      n3: {
        npc: "We also lost a week of sales.",
        cn: "我们还损失了一周的销售。",
        options: [
          { en: "I understand the impact. I'll air-freight ten sets this week so you can keep serving your customers.", cn: "我理解影响。这周我空运十套过去，让您能继续卖。", reaction: "Air freight? That's expensive for you.", reactionCn: "空运？这对你们成本很高。", tip: "用空运解决“断货”，成本比赔钱低，客户感受却更强。", score: 3 },
          { en: "Sorry about that.", cn: "抱歉。", reaction: "Sorry doesn't fill my shelf.", reactionCn: "抱歉填不满我的货架。", tip: "道歉之后必须跟动作，否则只是礼貌。", score: 1 },
          { en: "Let's do this: ten sets by air this week, the rest by sea, and I'll cover the air cost.", cn: "这样办：这周空运十套，其余走海运，空运费我承担。", reaction: "Deal. That keeps my line running.", reactionCn: "行，这样我的线就不断了。", tip: "方案要有节奏（先空后海），客户才看得到你在排优先级。", score: 3 }
        ]
      },
      n4: {
        npc: "And how do we stop this happening again?",
        cn: "怎么保证不再发生？",
        options: [
          { en: "We'll add a desiccant to every carton and send you loading photos before each shipment.", cn: "每个纸箱加干燥剂，每次出货前发装柜照片给您。", reaction: "Desiccant and photos — that's concrete.", reactionCn: "干燥剂加照片，这才具体。", tip: "预防措施要可验证：加什么、发什么照片。", score: 3 },
          { en: "We will be more careful next time.", cn: "我们下次会更小心。", reaction: "That's what you said last time.", reactionCn: "上次你也这么说。", tip: "“更小心”不是措施，是空话。", score: 1 },
          { en: "Two changes: desiccant packs inside, and a photo report before loading.", cn: "两个改动：内加干燥剂，装柜前出一份照片报告。", reaction: "Send that in writing, please.", reactionCn: "请书面发我。", tip: "客户要求书面，说明你答对了；主动给书面更好。", score: 3 }
        ]
      },
      n5: {
        npc: "Okay, let's see how it goes.",
        cn: "好，看你表现。",
        options: [
          { en: "I'll send a corrective action report by Friday. Thank you for giving us the chance.", cn: "周五前我发一份纠正措施报告。谢谢您给我们机会。", reaction: "A CAR — good. Our auditor will want it too.", reactionCn: "纠正措施报告，好，我们审核员也要。", tip: "corrective action report（CAR）是标准术语，用出来立刻专业。", score: 3 },
          { en: "Ok, bye.", cn: "好，再见。", reaction: "…Bye.", reactionCn: "……再见。", tip: "投诉收尾必须留一份书面闭环，否则下次还会被翻旧账。", score: 1 },
          { en: "You'll have the report Friday, and I'll check in after your next delivery.", cn: "报告周五给您，下批货到了我再跟进一次。", reaction: "Good. Follow-up matters.", reactionCn: "好，跟进很重要。", tip: "主动约定回访，把一次事故变成一次信任建设。", score: 3 }
        ]
      }
    }
  },
  {
    id: "smalltalk", icon: "☕", title: "日常闲聊", subtitle: "展会晚餐前的那十分钟",
    tag: "日常", level: "入门", minutes: 5, scene: "法兰克福 · 展馆咖啡区",
    goal: "用细节回答 small talk，而不是 yes / no。",
    bank: ["Eleven hours with a transfer", "Third time, actually", "Count me in."],
    order: ["n1", "n2", "n3", "n4", "n5"],
    nodes: {
      n1: {
        npc: "Long flight? You came all the way from Wenzhou, right?",
        cn: "飞行很久吧？你是从温州过来的对吧？",
        options: [
          { en: "Yeah, about eleven hours with the transfer. I slept most of it, luckily.", cn: "是啊，转机一共十一个小时左右。还好我大部分时间都在睡。", reaction: "Eleven hours — I'd be a zombie.", reactionCn: "十一个小时，我会变成僵尸。", tip: "回答 small talk 的公式：数字 + 一个细节 + 一点感受。", score: 3 },
          { en: "Yes, very long.", cn: "是的，很长。", reaction: "Right… so, coffee?", reactionCn: "嗯……那，喝咖啡？", tip: "两个字回答会让对话停住，补一个细节。", score: 1 },
          { en: "Eleven hours. I watched two movies and still couldn't sleep.", cn: "十一个小时。我看了两部电影，还是没睡着。", reaction: "Ha! Which ones?", reactionCn: "哈哈，哪两部？", tip: "带情绪的小细节最容易让对话继续。", score: 3 }
        ]
      },
      n2: {
        npc: "Is this your first time in Frankfurt?",
        cn: "这是你第一次来法兰克福吗？",
        options: [
          { en: "Third time, actually. I still get lost in the main station, though.", cn: "其实是第三次。不过我在中央车站还是会迷路。", reaction: "That station is a maze. Everyone gets lost.", reactionCn: "那个车站像迷宫，谁都会迷路。", tip: "自嘲式细节是拉近距离最快的办法。", score: 3 },
          { en: "No.", cn: "不是。", reaction: "Ah. Okay.", reactionCn: "哦，好吧。", tip: "否定要跟信息：Second time, last year for the same show。", score: 1 },
          { en: "Second time. Last year I only saw the exhibition hall and the hotel.", cn: "第二次。去年我只看了展馆和酒店。", reaction: "That's the trade fair life.", reactionCn: "这就是参展人生。", tip: "对比两次经历，句子自然就长了。", score: 3 }
        ]
      },
      n3: {
        npc: "How's the food here, by the way?",
        cn: "对了，这边的吃的怎么样？",
        options: [
          { en: "Honestly, I miss rice. But the bread here is too good to complain about.", cn: "说实话我想念米饭。不过这里的面包好吃到没得抱怨。", reaction: "Ha! Wait till you try the pretzels.", reactionCn: "哈哈，等你试了碱水结再说。", tip: "too good to complain about 是很地道的吐槽句式。", score: 3 },
          { en: "It's okay.", cn: "还行。", reaction: "Just okay? Hmm.", reactionCn: "只是还行？嗯。", tip: "想聊下去就给一个具体的东西：bread, sausage, coffee。", score: 1 },
          { en: "I've had pork knuckle twice already — my waistline is not happy.", cn: "我已经吃了两次猪肘，腰围不太高兴。", reaction: "Two already? You're a local now.", reactionCn: "已经两次？你算本地人了。", tip: "waistline is not happy 这种拟人说法很自然，比 I'm fat 好得多。", score: 3 }
        ]
      },
      n4: {
        npc: "Do you travel a lot for work?",
        cn: "你出差多吗？",
        options: [
          { en: "About six trips a year — mostly Europe and the Middle East.", cn: "一年大概六趟，主要是欧洲和中东。", reaction: "That's a lot of airports.", reactionCn: "那得跑不少机场。", tip: "频率 + 区域，两秒说清楚你的工作节奏。", score: 3 },
          { en: "Sometimes.", cn: "有时候。", reaction: "Okay.", reactionCn: "哦。", tip: "给个数字，对话就有抓手。", score: 1 },
          { en: "Enough to know which airports have good coffee.", cn: "多到能记住哪个机场的咖啡好喝。", reaction: "Ha! Which one wins?", reactionCn: "哈哈，哪家最强？", tip: "幽默回答比数据更容易打开话匣子。", score: 3 }
        ]
      },
      n5: {
        npc: "Ha! Let's grab dinner tonight.",
        cn: "哈哈，今晚一起吃个饭吧。",
        options: [
          { en: "I'd love to. I know a place near the river — my treat.", cn: "好啊。我知道河边有家店，我请。", reaction: "You're the guest, but okay!", reactionCn: "你才是客人，不过也行！", tip: "my treat（我请）是高频口语，注意别说成 I treat you。", score: 3 },
          { en: "Okay.", cn: "好。", reaction: "…Great.", reactionCn: "……好。", tip: "接受邀请时加时间地点，才算真的约成。", score: 1 },
          { en: "Count me in. Seven at the hotel lobby?", cn: "算我一个。七点酒店大堂？", reaction: "Seven it is. See you there.", reactionCn: "就七点，到时见。", tip: "Count me in 是很自然的答应方式。", score: 3 }
        ]
      }
    }
  },
  {
    id: "travel", icon: "✈️", title: "出差：机场与酒店", subtitle: "值机、延误、入住一气呑成",
    tag: "日常", level: "入门", minutes: 6, scene: "浦东机场 → 法兰克福酒店",
    goal: "把需求说具体：座位、行李、改签、延迟退房。",
    bank: ["an aisle seat, please", "Will I still make my connection?", "late checkout"],
    order: ["n1", "n2", "n3", "n4", "n5"],
    nodes: {
      n1: {
        npc: "Passport, please. Any bags to check?",
        cn: "护照。有行李要托运吗？",
        options: [
          { en: "One suitcase, and an aisle seat if possible, please.", cn: "一个箱子。方便的话给我一个靠走道的座位。", reaction: "Aisle, 32C. Gate closes at 10:40.", reactionCn: "走道 32C。10:40 关闸。", tip: "aisle seat（走道座）比 window seat 更常被出差的人提到。", score: 3 },
          { en: "Yes, one bag.", cn: "是的，一个包。", reaction: "Window or aisle?", reactionCn: "靠窗还是靠走道？", tip: "一次把要求说全，能少两轮对话。", score: 1 },
          { en: "Just this one, and could I keep my carry-on with me?", cn: "就这一个，随身包我能自己带着吗？", reaction: "Yes, as long as it fits the sizer.", reactionCn: "可以，只要放得进尺寸框。", tip: "carry-on（随身行李）是机场高频词。", score: 3 }
        ]
      },
      n2: {
        npc: "Your flight is delayed by two hours, I'm afraid.",
        cn: "抱歉，您的航班延误两小时。",
        options: [
          { en: "Thanks for telling me. Will I still make my connection in Dubai?", cn: "谢谢告知。我在迪拜还能赶上转机吗？", reaction: "You should — the connection has a three-hour buffer.", reactionCn: "应该可以，转机有仨小时缓冲。", tip: "延误时先问 connection，这是最要紧的信息。", score: 3 },
          { en: "Oh no.", cn: "哎呀。", reaction: "I know. Sorry about that.", reactionCn: "我知道，很抱歉。", tip: "感叹之后要问一个具体问题，才有用。", score: 1 },
          { en: "Is there an earlier flight I could switch to?", cn: "有没有更早的航班可以改？", reaction: "Let me check… there's one at 1:20.", reactionCn: "我查一下……有一点二十的。", tip: "主动问改签（switch to），比在原地等更有效。", score: 3 }
        ]
      },
      n3: {
        npc: "Good evening. Do you have a reservation?",
        cn: "晚上好，有预订吗？",
        options: [
          { en: "Yes, under Lin, for three nights. Here's my confirmation.", cn: "有，姓林，三晚。这是确认单。", reaction: "Found it. Room 508, breakfast included.", reactionCn: "找到了，508 房，含早餐。", tip: "姓名 + 晚数 + 确认单，三步入住最顺。", score: 3 },
          { en: "Yes, I book.", cn: "是的，我订了。", reaction: "Under which name?", reactionCn: "用什么名字订的？", tip: "时态小错：I booked / I have a booking。", score: 1 },
          { en: "I do — Lin, three nights, booked through the exhibition travel desk.", cn: "有，姓林，三晚，通过展会差旅台订的。", reaction: "The travel desk group — got it.", reactionCn: "差旅台那批，找到了。", tip: "说出预订渠道，前台查得更快。", score: 3 }
        ]
      },
      n4: {
        npc: "Breakfast is from 6:30 to 10. Anything else?",
        cn: "早餐六点半到十点。还有别的需要吗？",
        options: [
          { en: "Could I get a late checkout on Friday? My flight is in the evening.", cn: "周五能延迟退房吗？我的航班在晚上。", reaction: "Two p.m. is fine, no charge.", reactionCn: "两点可以，不收费。", tip: "late checkout 要主动问，很多酒店免费给。", score: 3 },
          { en: "No.", cn: "没有。", reaction: "Alright. Enjoy your stay.", reactionCn: "好的，祝您入住愉快。", tip: "入住时提一个需求（安静房、延迟退房）几乎稳赚。", score: 1 },
          { en: "A quiet room away from the lift would be great, if you have one.", cn: "如果有的话，给我一间离电梯远、安静的房间就太好了。", reaction: "Let me see… 512 is at the end of the corridor.", reactionCn: "我看看……512 在走廊尽头。", tip: "条件句 if you have one 让请求更礼貌。", score: 3 }
        ]
      },
      n5: {
        npc: "Room 508. Enjoy your stay.",
        cn: "508 房，祝您入住愉快。",
        options: [
          { en: "Thank you. Could you also book me a taxi for 8 a.m. tomorrow?", cn: "谢谢。能帮我订明早八点的出租车吗？", reaction: "Certainly. To the exhibition centre?", reactionCn: "当然。去展馆吗？", tip: "前台能代办的事很多：taxi、printer、late checkout。", score: 3 },
          { en: "Ok, thanks.", cn: "好，谢谢。", reaction: "You're welcome.", reactionCn: "不客气。", tip: "顺手把明天的交通安排好，早上会轻松很多。", score: 1 },
          { en: "Thanks. And is there a printer I can use for the booth materials?", cn: "谢谢。有打印机可以打印展位资料吗？", reaction: "Business centre, second floor, 24 hours.", reactionCn: "二楼商务中心，24 小时。", tip: "展会前打印物料是真实痛点，这句用得上。", score: 3 }
        ]
      }
    }
  }
];
