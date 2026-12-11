/* 扩充场景包 B：外贸展会进阶 */
window.SCENARIOS_B = [
  {
    id: "invite", icon: "📨", title: "展前邀约", subtitle: "把老客户约到你的展位上",
    level: "A2", minutes: 5, scene: "邮件 + 电话 · 展前两周",
    goal: "三句话说完：展位号、具体时段、来了看什么。",
    bank: ["Hall 4.1, booth C21", "twenty minutes on the 25th", "samples for the Sportage"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Hello, this is Marta from Novak Auto in Poland.",
        cn: "你好，我是波兰 Novak Auto 的 Marta。",
        options: [
          { en: "Hi Marta, this is Lin from Sunrise Auto Parts — we met at last year's show.", cn: "Marta 您好，我是 Sunrise 汽配的林，我们去年展会上见过。", reaction: "Yes, I remember — the brake pads.", reactionCn: "记得，做刹车片的。", tip: "对方自报家门后，立刻回名字 + 公司 + 上一次交集。", score: 3 },
          { en: "Hello, who are you?", cn: "你好，你是谁？", reaction: "…I just told you.", reactionCn: "……我刚说了。", tip: "这句会直接失分，至少回一句自己的名字。", score: 1 },
          { en: "Good morning, Marta. Are you coming to the Shanghai show this year?", cn: "早上好 Marta。今年上海展您来吗？", reaction: "We are, actually.", reactionCn: "来，我们确实来。", tip: "把话题引到展会上，比寒暄更容易往下走。", score: 3 }
        ]
      },
      n2: {
        npc: "We'll be there on the 25th and 26th.",
        cn: "我们 25、26 号在。",
        options: [
          { en: "Great. We're in Hall 4.1, booth C21 — could we book twenty minutes on the 25th?", cn: "太好了。我们在 4.1 馆 C21，25 号能约二十分钟吗？", reaction: "Twenty minutes works. Morning?", reactionCn: "二十分钟可以，上午？", tip: "展位号 + 时段 + 时长，三样一次说清。", score: 3 },
          { en: "Come to our booth anytime.", cn: "随时来我们展位。", reaction: "I'll try, but the hall is huge.", reactionCn: "我尽量，但展馆太大了。", tip: "没展位号也没时间，客户基本来不了。", score: 1 },
          { en: "Perfect timing. Shall I hold ten a.m. on the 25th for you?", cn: "时间正好。我给您留 25 号上午十点？", reaction: "Ten is good for us.", reactionCn: "十点可以。", tip: "主动给一个具体时间，客户只需要说 yes。", score: 3 }
        ]
      },
      n3: {
        npc: "And what would you like to show us?",
        cn: "您想让我们看什么？",
        options: [
          { en: "Three things: the new ceramic pad line, a cost comparison, and samples for the Sportage.", cn: "三样：新陶瓷片系列、成本对比、狮跑样品。", reaction: "The comparison is what my boss wants.", reactionCn: "对比表正是我老板要的。", tip: "说三个具体的东西，客户才知道值不值得来。", score: 3 },
          { en: "Everything we have.", cn: "我们所有的东西。", reaction: "That's a lot to look at in twenty minutes.", reactionCn: "二十分钟看不了那么多。", tip: "范围太大等于没有重点。", score: 1 },
          { en: "The ceramic pads and a price list for your ten fastest-moving part numbers.", cn: "陶瓷片，加上你们量最大的十个件号的价格表。", reaction: "Send the list in advance?
Sure, I'll bring it.", reactionCn: "提前发我？", tip: "提前把资料发过去，见面时直接谈结论。", score: 3 }
        ]
      }
    }
  },
  {
    id: "sample", icon: "📦", title: "样品与打样", subtitle: "样品费、开模、首单怎么衔接",
    level: "B1", minutes: 7, scene: "视频会议 · 打样阶段",
    goal: "把样品费、交期、首单价格一次说清，不糊。",
    bank: ["samples are free, freight collect", "fifteen days for the mould", "valid for sixty days"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Can you send two samples before we place an order?",
        cn: "下单前能先寄两个样品吗？",
        options: [
          { en: "Of course. Samples are free; you cover the courier, about thirty-five dollars.", cn: "当然。样品免费，快递费您出，大约三十五美元。", reaction: "Fair enough. Send them to our Warsaw office.", reactionCn: "合理，寄到我们华沙办公室。", tip: "sample 与 courier 分开说，客户不会觉得被收智商税。", score: 3 },
          { en: "Each sample costs one hundred dollars.", cn: "每个样品一百美元。", reaction: "A hundred? Our other supplier sends them free.", reactionCn: "一百？别家都是免费的。", tip: "直接收样品费容易丢单，先免样品、收运费。", score: 1 },
          { en: "Sure — free samples on freight collect. Shall I send them today?", cn: "可以，样品免费、运费到付。今天寄出？", reaction: "Yes, please. Today is better.", reactionCn: "好，今天最好。", tip: "freight collect（运费到付）是外贸里最省事的分担方式。", score: 3 }
        ]
      },
      n2: {
        npc: "And how long for a customised pad with our logo?",
        cn: "如果打我们 logo 的定制片，要多久？",
        options: [
          { en: "About fifteen days for the mould, then seven days for the first batch.", cn: "开模大约十五天，首批再生产七天。", reaction: "Twenty-two days. That fits our plan.", reactionCn: "二十二天，能排进我们的计划。", tip: "把工序拆开报时间，比一个总数可信。", score: 3 },
          { en: "Maybe a month.", cn: "大概一个月吧。", reaction: "A month is vague. I need dates.", reactionCn: "一个月太模糊，我要具体日期。", tip: "给区间不如给节点：模具 + 生产。", score: 1 },
          { en: "Fifteen days for tooling, then a week to run the batch — so about three weeks in total.", cn: "开模十五天，再生产一周，一共三周左右。", reaction: "Good. Send me the tooling cost.", reactionCn: "好，把开模费发我。", tip: "最后给一个总数，客户才好排计划。", score: 3 }
        ]
      },
      n3: {
        npc: "If the sample passes, we'll order five hundred sets.",
        cn: "如果样品过了，我们订五百套。",
        options: [
          { en: "Then let's lock the price now: eleven twenty, valid for sixty days.", cn: "那我们把价格定下来：11.20，有效期六十天。", reaction: "Locked. I'll confirm after the test.", reactionCn: "定了，测试完我确认。", tip: "样品阶段就锁价，后面不用重谈。", score: 3 },
          { en: "Great, thank you.", cn: "太好了，谢谢。", reaction: "…So what's the price for five hundred?", reactionCn: "……那五百套是什么价？", tip: "客户给了量，你就要给价，别只说谢谢。", score: 1 },
          { en: "Perfect. I'll put the sample and the price sheet in one parcel.", cn: "好。我把样品和报价单放同一个包裹。", reaction: "Smart. Less paperwork for us.", reactionCn: "聪明，我们少跑流程。", tip: "资料跟样品一起走，客户试的时候手里就有价。", score: 3 }
        ]
      }
    }
  },
  {
    id: "payment", icon: "🏦", title: "付款方式", subtitle: "T/T 还是 L/C，怎么答不僵",
    level: "B1", minutes: 6, scene: "邮件 + 电话 · 首单付款",
    goal: "给出条件而不是态度：比例、时点、可替代方案。",
    bank: ["30/70 against the B/L copy", "L/C at sight, irrevocable", "within seven days of the PI"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "What payment terms do you offer?",
        cn: "你们的付款方式是什么？",
        options: [
          { en: "Thirty percent deposit, seventy percent against the B/L copy.", cn: "百分之三十定金，百分之七十见提单副本付款。", reaction: "Standard. Our finance team will accept that.", reactionCn: "常规做法，财务能接受。", tip: "比例 + 单据，一句话就是完整条件。", score: 3 },
          { en: "One hundred percent T/T in advance.", cn: "百分百预付。", reaction: "Nobody pays that on a first order.", reactionCn: "首单没人这么付。", tip: "条件太硬，等于把客户推给对手。", score: 1 },
          { en: "30/70 by T/T — and we can take an L/C at sight if you prefer.", cn: "30/70 电汇；如果你们习惯，我们也可以收即期信用证。", reaction: "Good to have the option.", reactionCn: "有得选就好。", tip: "多给一个选项，谈判不会第一句就僵。", score: 3 }
        ]
      },
      n2: {
        npc: "Our finance team prefers L/C.",
        cn: "我们财务更想用信用证。",
        options: [
          { en: "No problem. L/C at sight is fine — please make it irrevocable.", cn: "没问题，即期信用证可以，请做成不可撤销的。", reaction: "Irrevocable, understood.", reactionCn: "不可撤销，明白。", tip: "irrevocable 是 L/C 的关键限定词，说得出就显专业。", score: 3 },
          { en: "L/C is too much paperwork for us.", cn: "信用证对我们来说太麻烦了。", reaction: "Then we have a problem.", reactionCn: "那就有问题了。", tip: "别说麻烦，说条件：开证行、即期、费用归属。", score: 1 },
          { en: "We can work with an L/C — just note the bank charges are on your side.", cn: "信用证可以，只是银行费用由你们承担。", reaction: "Agreed. Send the beneficiary details.", reactionCn: "同意，把收款人信息发我。", tip: "费用归属提前说清，后面不吵。", score: 3 }
        ]
      },
      n3: {
        npc: "When do you need the deposit?",
        cn: "定金什么时候要？",
        options: [
          { en: "Within seven days of the PI, so we can hold your production slot.", cn: "PI 后七天内，这样能保住您的生产档期。", reaction: "Seven days is doable.", reactionCn: "七天可以。", tip: "给截止日 + 理由（保档期），比催款好听。", score: 3 },
          { en: "As soon as possible.", cn: "越快越好。", reaction: "That's not a date.", reactionCn: "这不算日期。", tip: "“越快越好”在商务里等于没信息。", score: 1 },
          { en: "Before we book the space — usually a week after the PI.", cn: "在订舱之前，一般是 PI 后一周。", reaction: "Then I'll start the process tomorrow.", reactionCn: "那我明天走流程。", tip: "把付款和你的动作绑在一起，客户更容易配合。", score: 3 }
        ]
      }
    }
  },
  {
    id: "shipping", icon: "🚢", title: "订舱与交期", subtitle: "船期、拼柜、单据一次说清",
    level: "A2", minutes: 6, scene: "电话 · 出货安排",
    goal: "交期拆成生产 + 船期，并主动推单据。",
    bank: ["twenty days production", "one 40HQ, mixed", "S/O and loading photos"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "When can you ship five hundred sets?",
        cn: "五百套什么时候能出？",
        options: [
          { en: "Twenty days for production, then the next vessel on the eighteenth.", cn: "生产二十天，下一班船十八号。", reaction: "So mid-next-month arrival. Noted.", reactionCn: "那就是下月中到货，记下了。", tip: "生产期 + 船期分开报，客户自己就能算出到货。", score: 3 },
          { en: "Very soon, don't worry.", cn: "很快，别担心。", reaction: "I need a date, not reassurance.", reactionCn: "我要日期，不是安慰。", tip: "“很快”在交期上等于没说。", score: 1 },
          { en: "Twenty days production; after that I'll book the first available vessel.", cn: "生产二十天，之后我订最早的船。", reaction: "Fine, but tell me the vessel name.", reactionCn: "行，但把船名告诉我。", tip: "加一句会告知船名，客户更放心。", score: 2 }
        ]
      },
      n2: {
        npc: "Can you mix it with filters in one container?",
        cn: "能跟滤清器拼一个柜吗？",
        options: [
          { en: "Yes — pads and filters in one 40HQ is no problem.", cn: "可以，刹车片和滤清器拼一个 40HQ 没问题。", reaction: "Perfect, that saves us a container.", reactionCn: "太好了，省一个柜。", tip: "箱型 + 品类，一句话就答完了。", score: 3 },
          { en: "Only full containers.", cn: "只能整柜。", reaction: "Then we'll buy less this time.", reactionCn: "那这次我们少买点。", tip: "先看看能不能拼，别一口回绝。", score: 1 },
          { en: "We can mix, as long as each item is over two hundred sets.", cn: "可以拼，只要每个品种两百套以上。", reaction: "Both are over that. Good.", reactionCn: "两个都超过两百，行。", tip: "给拼柜门槛，规则清楚反而更好谈。", score: 3 }
        ]
      },
      n3: {
        npc: "Please send the booking confirmation.",
        cn: "把订舱确认发我。",
        options: [
          { en: "I'll send the S/O today, plus loading photos before departure.", cn: "今天发订舱单，开船前再发装柜照片。", reaction: "Photos before departure — I like that.", reactionCn: "开船前发照片，这个好。", tip: "S/O 与装柜照片是两个加分动作。", score: 3 },
          { en: "Ok.", cn: "好的。", reaction: "…And?", reactionCn: "……然后呢？", tip: "单据名 + 时间点，才叫确认。", score: 1 },
          { en: "Booking confirmed by email this afternoon, with ETD and ETA.", cn: "今天下午邮件确认订舱，附开船和到港时间。", reaction: "ETD and ETA — that's what I need.", reactionCn: "开船到港时间，正是我要的。", tip: "ETD / ETA 是出口高频缩写，用对很专业。", score: 3 }
        ]
      }
    }
  },
  {
    id: "catalog", icon: "📕", title: "新品推荐", subtitle: "发目录不是发文件，是给理由",
    level: "A2", minutes: 5, scene: "邮件 + 电话 · 老客户唤醒",
    goal: "一句话讲清新品对客户的好处，再给最小行动。",
    bank: ["a new ceramic pad line", 
"new items on page twelve", "thirty percent longer life"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "Do you have anything new for Hyundai?",
        cn: "现代这边有新品吗？",
        options: [
          { en: "Yes — a new ceramic pad line for the Tucson and Santa Fe.", cn: "有，途胜和胜达的新陶瓷片系列。", reaction: "We sell a lot of Tucson parts.", reactionCn: "途胜件我们卖得很多。", tip: "车型 + 品类，客户立刻知道跟自己有没有关系。", score: 3 },
          { en: "We have many products.", cn: "我们产品很多。", reaction: "Which ones are new?", reactionCn: "哪些是新的？", tip: "“很多”不是信息，说具体的两三条线。", score: 1 },
          { en: "Two new lines: ceramic pads and LED headlamps for the 2023 models.", cn: "两条新品线：陶瓷片，还有 2023 款的 LED 大灯。", reaction: "The headlamps interest me.", reactionCn: "大灯我有兴趣。", tip: "一次给两条线，客户至少会对一条有反应。", score: 3 }
        ]
      },
      n2: {
        npc: "Send me the catalogue.",
        cn: "把目录发我。",
        options: [
          { en: "Sending now — the new items are on page twelve.", cn: "马上发，新品在第十二页。", reaction: "Page twelve, got it.", reactionCn: "第十二页，好。", tip: "给页码，客户不会在一百页里迷路。", score: 3 },
          { en: "It's too big to email.", cn: "文件太大，邮件发不了。", reaction: "Then send a link.", reactionCn: "那就发链接。", tip: "文件大就发精选页，别把问题丢回客户。", score: 1 },
          { en: "I'll send a short PDF with only the new items and their prices.", cn: "我发一个短 PDF，只含新品和价格。", reaction: "Short is better. My inbox is a mess.", reactionCn: "短的更好，我邮箱已经爆了。", tip: "只发新品，打开率会高很多。", score: 3 }
        ]
      },
      n3: {
        npc: "What's the advantage of ceramic?",
        cn: "陶瓷片有什么优势？",
        options: [
          { en: "Less dust, quieter braking, and about thirty percent longer life.", cn: "粉尘少、刹车更安静，寿命长约三成。", reaction: "Longer life — that sells in fleets.", reactionCn: "寿命长，车队客户吃这套。", tip: "三个具体好处，比“质量很好”有力十倍。", score: 3 },
          { en: "It's better quality.", cn: "质量更好。", reaction: "Everyone says that.", reactionCn: "大家都这么说。", tip: "“更好”要落到粉尘、噪音、寿命。", score: 1 },
          { en: "Lower dust and noise, and pads last longer — fleets save on labour.", cn: "粉尘噪音都低，片子更耐用，车队省工时。", reaction: "Labour cost — that's the real saving.", reactionCn: "工时费，那才是真省钱。", tip: "把产品优势翻译成客户的钱，最有说服力。", score: 3 }
        ]
      }
    }
  },
  {
    id: "reorder", icon: "🔁", title: "返单与涨价", subtitle: "客户要返单，但你得涨 3%",
    level: "B1", minutes: 7, scene: "电话 · 第二次返单",
    goal: "先接住返单，再用成本事实谈涨价。",
    bank: ["same spec, same quantity", "pull it forward by a week", "three percent from January"],
    order: ["n1", "n2", "n3"],
    nodes: {
      n1: {
        npc: "We'd like to repeat the last order.",
        cn: "我们想按上次的订单再下一单。",
        options: [
          { en: "Glad to hear it. Same spec, same quantity?", cn: "太好了。同规格、同数量吗？", reaction: "Same spec. Maybe a bit more.", reactionCn: "规格一样，数量可能多一点。", tip: "返单先确认两件事：规格、数量。", score: 3 },
          { en: "Ok.", cn: "好的。", reaction: "…Can you confirm the details?", reactionCn: "……能确认下细节吗？", tip: "一个字回复，客户会觉得你不在乎这单。", score: 1 },
          { en: "Happy to. I'll check stock and confirm within the day.", cn: "没问题。我查一下库存，今天内确认。", reaction: "Good, we need it fast.", reactionCn: "好，我们要得快。", tip: "给一个明确的回复时点，节奏就由你掌握。", score: 3 }
        ]
      },
      n2: {
        npc: "Same as before, but we need it faster.",
        cn: "跟上次一样，但要更快。",
        options: [
          { en: "If you confirm this week, I can move you to an earlier vessel.", cn: "这周确认的话，我能把您挪到更早的船。", reaction: "Then I'll confirm by Thursday.", reactionCn: "那我周四前确认。", tip: "把“快”换成可执行的条件（本周确认 + 早班船）。", score: 3 },
          { en: "Impossible.", cn: "不可能。", reaction: "Then we'll look at another supplier.", reactionCn: "那我们看看别家。", tip: "先给条件，再说限制。", score: 1 },
          { en: "We can pull it forward by a week if the deposit lands today.", cn: "今天到定金的话，可以提前一周。", reaction: "A week helps. I'll push finance.", reactionCn: "提前一周有用，我催财务。", tip: "pull forward（提前）是排产谈判的常用说法。", score: 3 }
        ]
      },
      n3: {
        npc: "By the way, is the price still the same?",
        cn: "对了，价格还是原来那个吗？",
        options: [
          { en: "I can hold the old price for this order; the next one will be three percent higher.", cn: "这单我按原价，下一单会涨三个点。", reaction: "Three percent from the next order. Fair warning.", reactionCn: "下一单涨三个点，提前说清楚就行。", tip: "老单保价、新单涨价，是最容易接受的过渡。", score: 3 },
          { en: "Yes, same.", cn: "是的，一样。", reaction: "Great. Same price forever then.", reactionCn: "好，那就永远这个价。", tip: "成本在涨还硬撑，后面更难开口。", score: 1 },
          { en: "Steel is up eight percent, so I have to add three percent from January.", cn: "钢材涨了八个点，所以一月份起我得加三个点。", reaction: "Eight percent? Send me the mill notice.", reactionCn: "涨八个点？把钢厂通知发我。", tip: "报涨幅时带上依据，客户就不会觉得是借口。", score: 3 }
        ]
      }
    }
  }
];
