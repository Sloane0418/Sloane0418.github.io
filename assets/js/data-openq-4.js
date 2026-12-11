/* Open talk, extra round: three more questions per lesson, plus a follow-up set that
   is appended to every lesson so the second pass through a 10/15-round run
   asks the same ground from a sharper angle instead of repeating wording. */
window.SOPEN = window.SOPEN || {};
(function () {
  "use strict";
  const CAT = {
    booth: "trade",
    quote: "trade",
    price: "trade",
    follow: "trade",
    factory: "trade",
    complaint: "trade",
    smalltalk: "daily",
    travel: "travel",
    invite: "trade",
    sample: "trade",
    payment: "trade",
    shipping: "trade",
    catalog: "trade",
    reorder: "trade",
    restaurant: "daily",
    shopping: "daily",
    taxi: "travel",
    meeting: "work",
    colleague: "work",
    interview: "work",
    presentation: "work",
    customs: "travel",
    wayfinding: "travel",
    meetup: "trade",
    lead: "trade",
    aboutfactory: "trade",
    headlight: "trade",
    crossref: "trade",
    moq: "trade",
    incoterm: "trade",
    samplefee: "trade",
    leadtime: "trade",
    delay: "trade",
    packing: "trade",
    cert: "trade",
    lc: "trade",
    pricerise: "trade",
    annual: "trade",
    competitor: "trade",
    techsupport: "trade",
    return: "trade",
    pickup: "trade",
    inspection: "trade",
    dinner: "trade",
    email: "trade",
    voicemail: "trade",
    videocall: "trade",
    docs: "trade",
    space: "trade",
    distributor: "trade",
    newproduct: "trade",
    credit: "trade",
    coffee: "daily",
    barber: "daily",
    doctor: "daily",
    gym: "daily",
    rent: "daily",
    parcel: "daily",
    bank: "daily",
    sim: "daily",
    neighbor: "daily",
    weekend: "daily",
    grocery: "daily",
    cinema: "daily",
    pet: "daily",
    sports: "daily"
  };

  const EXTRA = {
  booth: [
    "Which product are buyers asking about most this week?|这周买家问得最多的是哪款产品？",
    "Do you supply the aftermarket, or the dealers directly?|你们是供售后市场，还是直接给经销商？",
    "How long have you been exporting to Europe?|你们做欧洲市场多久了？",
  ],
  quote: [
    "What's the unit price at five hundred, and at a thousand?|五百件和一千件分别什么价？",
    "How long is this quotation valid?|这个报价有效期多久？",
    "Which part of the price is fixed, and which moves with the exchange rate?|报价里哪部分是固定的，哪部分随汇率走？",
  ],
  price: [
    "What's your target price, so we're not guessing?|你们的目标价是多少，别让我们猜。",
    "If we double the volume, how far can you come down?|如果我们量翻倍，你能降多少？",
    "Where exactly did the raw material go up?|原材料到底是哪一块涨了？",
  ],
  follow: [
    "Did the samples reach you, and what did your team say?|样品收到了吗，你们团队怎么说？",
    "Is anything still missing from our side?|我们这边还有什么没给到的？",
    "Who else is quoting you on this?|还有谁在给你们报价？",
  ],
  factory: [
    "How many people work on this line per shift?|这条线一个班多少人？",
    "If a machine goes down, who fixes it and how fast?|设备坏了谁修，多快能好？",
    "Can I see the QC station and the packing area?|能看看质检工位和包装区吗？",
  ],
  complaint: [
    "How many units from that batch are affected?|那批货有多少件有问题？",
    "Do you want the faulty ones back, or should we scrap them?|坏的件要退回，还是我们直接报废？",
    "How do you make sure it doesn't happen on the next run?|下一批怎么保证不再出现？",
  ],
  smalltalk: [
    "How many shows do you do in a year?|你们一年跑几个展会？",
    "Is Frankfurt what you expected?|法兰克福跟你想的一样吗？",
    "Do you get any time off after the show?|展会之后能休息几天吗？",
  ],
  travel: [
    "Is there a shuttle, or should I take a taxi?|有班车吗，还是打车？",
    "Could I get a room away from the street?|能给我一间不临街的房间吗？",
    "What time is checkout, and can I leave my bag here?|几点退房？行李能寄存在这儿吗？",
  ],
  invite: [
    "Which hall are you in, and what's your stand number?|你们在哪个馆，几号展位？",
    "Would Tuesday morning or Wednesday afternoon suit you better?|周二上午还是周三下午更合适？",
    "Shall I bring some samples over to your booth?|要我带些样品到你展位吗？",
  ],
  sample: [
    "What do you need to start — a drawing or a photo?|开始做样品需要什么，图纸还是照片？",
    "Can the sample carry our logo and packaging?|样品能带我们的logo和包装吗？",
    "If the sample is approved, how soon can you run production?|样品确认后多久能投产？",
  ],
  payment: [
    "How much deposit on a first order, and when is it due?|首单定金多少，什么时候付？",
    "Do you accept payment from a third-party company?|接受第三方公司付款吗？",
    "What happens if the documents arrive late?|单据晚了怎么办？",
  ],
  shipping: [
    "Which shipping line do you normally use?|你们一般用哪家船公司？",
    "What's the cut-off for this week's vessel?|这周船的截关是什么时候？",
    "If we miss it, when's the next sailing?|赶不上的话下一班是什么时候？",
  ],
  catalog: [
    "Which models move fastest in Europe right now?|欧洲现在走得最快的是哪些车型？",
    "Can you send the price list in Excel, with weights?|能发带重量的Excel报价表吗？",
    "How do you handle superseded part numbers?|替代的件号你们怎么处理？",
  ],
  reorder: [
    "How much of the three percent is freight?|这百分之三里运费占多少？",
    "Can you ship half now and half next month?|能不能现在发一半，下个月发一半？",
    "Is the packing the same as last time?|包装跟上次一样吗？",
  ],
  restaurant: [
    "What's the local speciality here?|这儿有什么本地特色菜？",
    "Could we get the starters to share?|前菜能大家一起分吗？",
    "Is service included, or do we tip?|服务费含了吗，还是要给小费？",
  ],
  shopping: [
    "Do you have this in another colour?|这个有其他颜色吗？",
    "How long do I have to return it?|退货期限是多久？",
    "Could you gift-wrap it?|能帮我礼品包装吗？",
  ],
  taxi: [
    "How long will it take at this hour?|这个点过去要多久？",
    "Could you drop me at the side entrance?|能把我放在侧门吗？",
    "Can I have a receipt, please?|能给我一张发票吗？",
  ],
  meeting: [
    "Where are we against the plan?|跟计划比现在到哪一步了？",
    "What slipped, and why?|什么延期了，为什么？",
    "What do you need from me to unblock it?|需要我做什么才能解开？",
  ],
  colleague: [
    "When can I get it, even a rough version?|什么时候能给我，草稿也行？",
    "Do you need my data before you start?|你需要我先给数据吗？",
    "Shall I take the client call while you finish?|你先做，我去接客户电话？",
  ],
  interview: [
    "What do you know about our products?|你了解我们哪些产品？",
    "Tell me about a deal you lost — what did you learn?|讲一个你丢掉的单子，你学到什么？",
    "Where do you want to be in three years?|三年后你想做到什么位置？",
  ],
  presentation: [
    "Who is this aimed at, installers or end users?|这是给安装商还是终端用户的？",
    "What's the payback time for the customer?|客户多久能回本？",
    "Can you run the same demo on the older model?|旧款也能这样演示一遍吗？",
  ],
  customs: [
    "What's the purpose of your visit?|你此行的目的是什么？",
    "How long are you staying, and where?|待多久，住哪里？",
    "Are these samples for business or personal use?|这些样品是商务用还是自用？",
  ],
  wayfinding: [
    "Where is Hall 9, and how far is it?|9号馆在哪，走多远？",
    "Is there a shuttle between the halls?|馆之间有摆渡车吗？",
    "Where do I collect my badge?|胸卡在哪儿领？",
  ],
  meetup: [
    "Which day is worse for you, Tuesday or Wednesday?|周二和周三哪天你更忙？",
    "Shall we meet at your booth or mine?|在你们展位还是我们展位见？",
    "Can you send an invite so it's in my calendar?|能发个邀请到我日历里吗？",
  ],
  lead: [
    "What's a typical first-year order size for you?|你们首年一般下多少量？",
    "How soon do you need the goods?|货什么时候要？",
    "Can we start with one model and grow from there?|能不能先做一个型号，再往上加？",
  ],
  aboutfactory: [
    "How long have you been making these parts?|你们做这些件多久了？",
    "Which parts do you buy in, and from whom?|哪些件是外购的，从哪家买？",
    "Can I see the line running on video first?|能先看一段产线运行的视频吗？",
  ],
  headlight: [
    "What's the lumen output and the colour temperature?|流明和色温是多少？",
    "Is the housing the same shape as the OEM part?|外壳形状跟原厂件一样吗？",
    "How do you handle condensation complaints?|起雾的投诉你们怎么处理？",
  ],
  crossref: [
    "Which OEM number does this replace exactly?|这个准确替换哪个原厂号？",
    "Do you have a drawing with the dimensions?|有带尺寸的图纸吗？",
    "Could you check two more numbers for me?|再帮我核两个号可以吗？",
  ],
  moq: [
    "What's the MOQ on your fastest-moving items?|你们最好卖的品项起订量是多少？",
    "If we commit for a year, does the MOQ drop?|我们包一年的话，起订量能降吗？",
    "Can the first order be one mixed pallet?|首单能拼一个托盘吗？",
  ],
  incoterm: [
    "What's the price difference between FOB and CIF?|FOB和CIF差多少钱？",
    "Can you quote EXW as well, for comparison?|能再报个EXW给我对比吗？",
    "Under DAP, who clears customs at your end?|DAP条款下，目的地清关谁负责？",
  ],
  samplefee: [
    "How do you invoice the sample fee?|样品费怎么开票？",
    "Can the courier go on our account?|快递能走我们的账号吗？",
    "How long does the sample take to arrive?|样品多久能到？",
  ],
  leadtime: [
    "What's your lead time on repeat orders?|返单的交期是多少？",
    "How much of that is production, and how much is booking?|其中生产占几天，订舱占几天？",
    "Can you hold a production slot for us?|能帮我们留一个产位吗？",
  ],
  delay: [
    "Which vessel are we on now, and what's the new ETA?|现在上的是哪条船，新ETA是几号？",
    "Is the delay at the factory or at the port?|延迟是工厂的问题还是港口的问题？",
    "What can you do to protect our launch date?|怎么保住我们的上市日期？",
  ],
  packing: [
    "What's the carton size and the gross weight?|箱规和毛重是多少？",
    "Can the shipping marks follow our template?|唛头能按我们的模板做吗？",
    "Are the pallets heat-treated for export?|托盘做过热处理吗？",
  ],
  cert: [
    "Which lab issued the report, and when?|报告是哪家实验室出的，什么时候？",
    "Is the certificate valid in our market?|这个证书在我们市场有效吗？",
    "How long does a new test take?|新做一次测试要多久？",
  ],
  lc: [
    "Which bank issues the L/C, and is it confirmed?|哪家银行开证，是保兑的吗？",
    "Can you accept a scanned copy first?|能先接受扫描件吗？",
    "What's the latest shipment date on the L/C?|信用证最迟装运期是哪天？",
  ],
  pricerise: [
    "How much of the rise is steel, and how much is freight?|涨幅里钢材占多少，运费占多少？",
    "Can we phase the increase over two quarters?|能不能分两个季度涨？",
    "What if the raw material comes back down?|原材料回落了怎么办？",
  ],
  annual: [
    "What's the minimum volume for the annual price?|年价的最低量是多少？",
    "How do we handle a shortfall at year end?|年底没做够量怎么处理？",
    "Can we review the numbers every quarter?|能不能每季度复盘一次？",
  ],
  competitor: [
    "What's their lead time compared with yours?|他们交期比你们怎么样？",
    "Are they making it themselves or trading it?|他们是自产还是贸易？",
    "What happens to your price if we double the volume?|我们量翻倍，你价格怎么变？",
  ],
  techsupport: [
    "How fast can your engineer respond on a weekday?|工作日工程师多快能回复？",
    "Do you have a video of the fitting procedure?|有安装流程的视频吗？",
    "What's the warranty process for a failed unit?|坏件的保修流程是怎样的？",
  ],
  return: [
    "Do you need photos before we send it back?|退回之前需要先拍照吗？",
    "Can you send the correct part first, and we return after?|能不能先发对的件，我们再退？",
    "Is there a restocking fee?|有没有退货手续费？",
  ],
  pickup: [
    "What's the driver's number in case I'm delayed?|万一我延误了，司机电话是多少？",
    "How long is the drive from the airport to the hotel?|机场到酒店要开多久？",
    "Could we stop at the factory on the way?|路上能先去一趟工厂吗？",
  ],
  inspection: [
    "Which inspection company do you normally work with?|你们一般跟哪家验货公司合作？",
    "How many pieces will they check?|他们抽检多少件？",
    "Can I get the report the same day?|报告当天能出吗？",
  ],
  dinner: [
    "What's this dish, and how should I eat it?|这是什么菜，怎么吃？",
    "Is it polite to toast at the start?|一开局要敬酒吗？",
    "Can we split the bill, or is that awkward here?|能AA吗，在这儿会不会不合适？",
  ],
  email: [
    "Could you put the part numbers in the subject line?|能在主题里写上件号吗？",
    "What's your WhatsApp for quick questions?|有WhatsApp吗，方便问快问题？",
    "Shall I send the PO as a PDF or through your portal?|PO是发PDF还是走你们系统？",
  ],
  voicemail: [
    "What's the best window to reach you, morning or afternoon?|你上午还是下午方便接电话？",
    "Should I call your mobile or the office line?|打你手机还是办公室座机？",
    "Can you reply by email if a call is hard?|不方便接就邮件回我，可以吗？",
  ],
  videocall: [
    "Can you hear me now, or shall we switch to audio only?|现在能听到吗，还是只走语音？",
    "Shall I send the file so you can follow along?|要不要把文件发你，你对着看？",
    "Can we record this so both teams have it?|能录一下给双方团队吗？",
  ],
  docs: [
    "Which documents go by courier, and which by email?|哪些单据走快递，哪些发邮件？",
    "Can the invoice show the HS code?|发票上能打HS编码吗？",
    "Who signs the certificate of origin?|产地证由谁签？",
  ],
  space: [
    "Can you find space on another line this week?|这周能在别的船公司找到舱位吗？",
    "What's the surcharge if part of it goes by air?|一部分走空运要加多少钱？",
    "Which items should we prioritise?|哪几个品项先走？",
  ],
  distributor: [
    "What's the minimum first order for exclusivity?|拿独家最低首单是多少？",
    "How do you handle another buyer in our region?|区域内出现别的买家你们怎么处理？",
    "Can we review the target after six months?|半年后能重新看目标吗？",
  ],
  newproduct: [
    "What's the warranty on the new line?|新系列的保修是多久？",
    "Can we test fifty units before the full order?|能不能先试五十件再下大单？",
    "When will the catalogue include it?|目录什么时候能加上？",
  ],
  credit: [
    "What credit limit would you start us on?|一开始给我们多少信用额度？",
    "Do you need bank references or financials?|需要银行资信还是财务报表？",
    "Can we split the balance over two months?|余款能分两个月付吗？",
  ],
  coffee: [
    "Which bean is the house blend?|店里的招牌拼配是什么豆？",
    "Could I get that with oat milk?|能换成燕麦奶吗？",
    "Is there a seat by the window?|有靠窗的位子吗？",
  ],
  barber: [
    "Could you leave the top a bit longer?|上面稍微留长一点可以吗？",
    "How long does a cut take?|剪一次要多久？",
    "Do I need to book next time?|下次要预约吗？",
  ],
  doctor: [
    "Do I take it before or after food?|是饭前还是饭后吃？",
    "How long until it starts working?|多久能见效？",
    "Could I get a sick note for work?|能给我开张病假条吗？",
  ],
  gym: [
    "What's included in the membership?|会员费包含哪些？",
    "Is there a contract, or is it month to month?|要签长约，还是按月付？",
    "When are the quietest hours?|什么时段人最少？",
  ],
  rent: [
    "How much notice do I give before moving out?|退租要提前多久通知？",
    "Are utilities included in the rent?|房租含水电网吗？",
    "When could I move in?|什么时候能搬进来？",
  ],
  parcel: [
    "Where's the nearest depot to me?|离我最近的网点在哪？",
    "Could you redirect it to my office?|能改送到我办公室吗？",
    "What happens if I'm not home?|我不在家会怎么处理？",
  ],
  bank: [
    "What do I need to bring to open it?|开户需要带什么？",
    "How long does the card take to arrive?|卡多久能寄到？",
    "Can I do all of this in the app?|这些都能在App上办吗？",
  ],
  sim: [
    "How much data do I get for that price?|这个价包含多少流量？",
    "Can I top up while I'm abroad?|我在国外能充值吗？",
    "Do I need ID to register?|注册需要身份证件吗？",
  ],
  neighbor: [
    "Who do I call if it happens again at night?|晚上再出问题我该打给谁？",
    "Will the water be off during the repair?|维修的时候会停水吗？",
    "Could you check the ceiling in my flat too?|能顺便看看我家的天花板吗？",
  ],
  weekend: [
    "What time works best for you?|你几点最方便？",
    "Shall we eat first, or walk first?|先吃还是先逛？",
    "Do you need a lift?|要我去接你吗？",
  ],
  grocery: [
    "Is this the same as the one on the shelf above?|这个跟上面那层的一样吗？",
    "How fresh is the fish today?|今天的鱼新鲜吗？",
    "Do you have self-checkout?|有自助结账吗？",
  ],
  cinema: [
    "How long is that one?|那部片长多少？",
    "Is it dubbed or subtitled?|是配音还是字幕？",
    "Could I move seats if the row is empty?|如果那排有空位，我能换座吗？",
  ],
  pet: [
    "How much is the consultation plus the vaccine?|诊费加疫苗一共多少钱？",
    "Should I change her food?|需要给她换粮吗？",
    "When should I bring her back?|什么时候再带她来复查？",
  ],
  sports: [
    "How much is the court per hour?|场地一小时多少钱？",
    "Do we need indoor shoes?|需要换室内鞋吗？",
    "Can we book the same slot next week?|下周同一时间还能订吗？",
  ],
  };

  const ANGLE = {
  trade: [
    "Let's go deeper — what usually goes wrong at this stage, and how do you catch it early?|再往深一点：这个环节常出什么问题，你们怎么提前发现？",
    "Put a number on it: how much, how many, or how long?|给个具体数字：多少钱、多少量、多久？",
    "Give me one real case — what happened, and what did it cost you?|举一个真实案例：发生了什么，损失多少？",
    "If I could only give you half the volume, what would you change?|如果我量只有一半，你会怎么调整？",
  ],
  daily: [
    "Let's go deeper — has that ever gone wrong for you? Tell me about one time.|再往深一点：这事你踩过坑吗？讲一次经历。",
    "What would you do differently next time?|下次你会怎么做得不一样？",
    "And what usually happens after that?|那之后一般会怎样？",
    "What do most people get wrong about this?|这事大多数人容易搞错什么？",
  ],
  work: [
    "Let's go deeper — what's the risk if we don't decide this week?|再往深一点：这周不定下来有什么风险？",
    "Who else has to agree before this moves?|还有谁点头这事才能推进？",
    "How would you measure whether it worked?|你怎么衡量它有没有效果？",
    "What would you do if you were in my seat?|你要坐在我这个位置会怎么做？",
  ],
  travel: [
    "Let's go deeper — what's the back-up if that falls through?|再往深一点：万一不行，备选方案是什么？",
    "Roughly how much would that cost me?|那大概要花我多少钱？",
    "Is there a cheaper way to do the same thing?|有没有更便宜的同类办法？",
    "Anything I should watch out for?|有什么需要特别留意的吗？",
  ],
  };

  Object.keys(EXTRA).forEach(function (id) {
    const list = window.SOPEN[id] || (window.SOPEN[id] = []);
    EXTRA[id].forEach(function (line) {
      if (list.indexOf(line) < 0) list.push(line);
    });
  });

  Object.keys(window.SOPEN).forEach(function (id) {
    const set = ANGLE[CAT[id]];
    if (!set) return;
    const list = window.SOPEN[id];
    set.forEach(function (line) {
      if (list.indexOf(line) < 0) list.push(line);
    });
  });
})();
