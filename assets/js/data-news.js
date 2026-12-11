/* 每日语料：18 篇，覆盖多个行业与地区；按日期每天抽 7 篇（约 1000-1100 词）
   t 标题 / tn 中文标题 / tp 行业 / rg 地区 / lv 难度 / src 来源 / tip 学习要点 / s 句子 [[英,中]] */
window.NEWS = [
  { id: "autoparts", tp: "汽车", rg: "中国", lv: "B2", src: "综合公开报道",
    t: "China Auto Parts Exports Keep Climbing", tn: "中国汽配出口继续上行",
    tip: "外贸报价常用句式：climbed to … up … percent from a year earlier",
    s: [
      ["China's exports of auto parts climbed to about 79 billion dollars in the first nine months of 2026, up roughly ten percent from a year earlier.", "2026 年前九个月，中国汽车零部件出口约 790 亿美元，同比增长约一成。"],
      ["Growth came mostly from replacement parts for older cars, which still dominate roads in Africa, the Middle East and Latin America.", "增长主要来自老车的替换件，非洲、中东和拉美路上的车仍以老旧车型为主。"],
      ["Suppliers in Zhejiang and Guangdong say buyers now ask for smaller first orders and faster repeat shipments.", "浙江和广东的供应商说，买家现在首单更小，返单更快。"],
      ["Korean brands remain a steady niche, with lamps, brake pads and body panels selling well where Hyundai and Kia are strong.", "韩系车仍是稳定的细分市场，在现代和起亚保有量高的地区，大灯、刹车片和车身覆盖件卖得好。"],
      ["At the same time, buyers are comparing Chinese suppliers on certification and delivery, not only on price.", "同时，买家比的不只是价格，还有认证和交期。"],
      ["For exporters, the message is simple: the order goes to the supplier who answers technical questions fastest.", "对出口商来说道理很简单：谁能最快回答技术问题，单就给谁。"]
    ] },

  { id: "hyundai", tp: "汽车", rg: "日韩", lv: "B2", src: "综合公开报道",
    t: "Hyundai and Kia Add EV Capacity in Korea", tn: "现代起亚在韩国扩充电动车产能",
    tip: "讲到产能与车型时常用的搭配：convert capacity to, localise components",
    s: [
      ["Hyundai and Kia plan to add electric vehicle capacity at their domestic plants over the next two years.", "现代和起亚计划未来两年在韩国本土工厂扩充电动车产能。"],
      ["The group wants to keep hybrid lines running while it converts part of its assembly capacity to battery models.", "集团希望在保留混动产线的同时，把部分组装产能转给电池车型。"],
      ["Suppliers are being asked to localise battery housings, thermal parts and interior components.", "供应商被要求本地化电池箱体、热管理件和内饰件。"],
      ["Korean parts makers say the change is welcome, but tooling costs are rising and volumes are still small.", "韩国零部件厂说方向是好事，但模具成本在涨，量还小。"],
      ["For overseas buyers, the shift means more Korean-made components will be available for export programmes.", "对海外买家来说，这意味着更多韩国产零部件会进入出口体系。"],
      ["It also means Chinese suppliers of Korean car parts need to keep their catalogues updated model by model.", "这也意味着做韩系车件的中国供应商得一个车型一个车型地更新目录。"]
    ] },

  { id: "eusuppliers", tp: "汽车", rg: "欧洲", lv: "B2", src: "综合公开报道",
    t: "European Suppliers Cut Jobs as the EV Shift Speeds Up", tn: "电动化加快，欧洲供应商裁员",
    tip: "谈判中常用：the risk is longer lead times；who owns the tooling",
    s: [
      ["Several German and Italian auto suppliers announced job cuts this year as the shift to electric cars changes what parts are needed.", "今年多家德国和意大利汽配企业宣布裁员，因为电动化改变了所需零件的结构。"],
      ["An electric car needs fewer moving engine parts, so machining and casting volumes fall.", "电动车需要的发动机运动件更少，机加工和铸造的量因此下降。"],
      ["Companies that make battery trays, thermal systems and power electronics are hiring instead.", "做电池托盘、热管理和电力电子的企业反而在招人。"],
      ["Unions say the transition is happening faster than retraining programmes can follow.", "工会说转型速度快过再培训的节奏。"],
      ["For buyers, the risk is longer lead times when a supplier restructures a plant.", "对买家来说，供应商重组工厂时，风险就是交期变长。"],
      ["Smart purchasing teams now ask two questions: who owns the tooling, and who can take over if a plant closes.", "聪明的采购现在会问两个问题：模具归谁，工厂关了谁能接手。"]
    ] },

  { id: "aimemory", tp: "芯片 AI", rg: "美国", lv: "B2", src: "综合公开报道",
    t: "AI Servers Squeeze the Memory Market", tn: "AI 服务器抽紧存储供应",
    tip: "描述供应紧张的短语：sold out for the coming quarters, sign long term contracts",
    s: [
      ["Demand for AI servers is absorbing most of the world's advanced memory output, according to industry reports.", "据行业报道，AI 服务器需求正在吸走全球大部分先进存储产能。"],
      ["High bandwidth memory, used next to AI chips, is sold out for the coming quarters at the main makers.", "配合 AI 芯片使用的高带宽内存在主要厂商处未来几个季度已卖完。"],
      ["That pressure is spilling into ordinary DRAM and flash, where prices have risen through the year.", "压力溢到普通内存和闪存，价格全年上行。"],
      ["Server makers are signing long term contracts to secure supply, leaving smaller buyers to wait.", "服务器厂商签长约锁供应，小买家只能等。"],
      ["Consumer devices such as laptops and phones feel it first, with fewer promotions and higher prices.", "笔记本和手机等消费设备最先感受到，促销变少、价格变高。"],
      ["The lesson for any business that buys electronics is to plan capacity earlier than usual.", "对任何采购电子件的企业来说，教训是产能要提前规划。"]
    ] },

  { id: "packaging", tp: "芯片 AI", rg: "日韩", lv: "B2", src: "综合公开报道",
    t: "Japan and Korea Race for Advanced Packaging", tn: "日韩抢先进封装产能",
    tip: "bottleneck / strategic 这类词的商用语境",
    s: [
      ["Japan and Korea are both investing heavily in advanced chip packaging, the step where chips are assembled into modules.", "日本和韩国都在大举投资先进封装，也就是把芯片组装成模组的环节。"],
      ["Japan is funding new plants and research centres, hoping to rebuild a domestic supply chain.", "日本资助新厂和研究中心，希望重建本土供应链。"],
      ["Korea's large chip makers are expanding packaging lines close to their memory fabs.", "韩国大型芯片厂在存储厂附近扩建封装线。"],
      ["Packaging is becoming a bottleneck for AI hardware, so capacity there is now strategic.", "封装正成为 AI 硬件的瓶颈，产能因此具备战略意义。"],
      ["Equipment and materials suppliers in both countries report fuller order books.", "两国的设备与材料供应商订单都在变满。"],
      ["The competition is good news for buyers, because more capacity usually means shorter lead times later.", "这种竞争对买家是好事，产能多了，后面交期就更短。"]
    ] },

  { id: "chinaegequip", tp: "芯片 AI", rg: "中国", lv: "B2", src: "综合公开报道",
    t: "China Keeps Buying Chip Equipment", tn: "中国芯片设备采购保持高位",
    tip: "mature node（成熟制程）是车规芯片话题的关键词",
    s: [
      ["Chinese chip makers continued to buy production equipment at a high level this year, trade data suggests.", "贸易数据表明，中国芯片厂今年设备采购仍处高位。"],
      ["Much of the spending went into mature node capacity for cars, appliances and industrial control.", "大部分投在服务汽车、家电和工业控制的成熟制程。"],
      ["Domestic equipment makers are winning more orders, especially in cleaning, etching and testing steps.", "国产设备厂拿到更多订单，尤其在清洗、蚀刻和测试环节。"],
      ["Analysts say the aim is to reduce dependence on imported tools for everyday chips.", "分析师认为目标是在通用芯片上减少对进口设备的依赖。"],
      ["Automotive chip supply is slowly improving as a result, though advanced chips remain tight.", "车规芯片供应因此缓慢改善，但先进芯片仍然紧张。"],
      ["For exporters of car electronics, this means longer design cycles but fewer sudden shortages.", "对汽车电子出口商来说，设计周期变长，但突发缺货变少。"]
    ] },

  { id: "redsea", tp: "航运物流", rg: "全球", lv: "B2", src: "综合公开报道",
    t: "Red Sea Diversions Keep Freight Rates Firm", tn: "绕行红海，运价维持高位",
    tip: "book earlier / keep a second routing option：跟客户说方案时直接用",
    s: [
      ["Many container lines are still routing ships around the Cape of Good Hope instead of the Red Sea.", "许多集装箱班轮仍绕好望角而行，不走红海。"],
      ["The longer route adds around ten days and absorbs ship capacity that would otherwise be spare.", "绕行多出约十天，也占掉了原本闲置的运力。"],
      ["Spot rates from Asia to Europe have stayed firm, though below the peaks of previous years.", "亚欧现货运价维持高位，但低于前几年的峰值。"],
      ["Carriers are using the tight market to push for higher contract prices in the next season.", "船公司借紧张行情推动下一季合约价上涨。"],
      ["Exporters say the bigger problem is uncertainty, not the rate itself.", "出口商说更大的问题是不确定，而不是运价本身。"],
      ["Shippers are advised to book earlier and to keep a second routing option ready.", "建议货主提前订舱，并准备好第二条路线。"]
    ] },

  { id: "cnports", tp: "航运物流", rg: "中国", lv: "B1", src: "综合公开报道",
    t: "Chinese Ports Report a Busy Export Season", tn: "中国港口迎来繁忙出口季",
    tip: "confirm space before promising a delivery date：展会跟客户报交期时能直接用",
    s: [
      ["Container throughput at major Chinese ports stayed high through the autumn shipping season.", "秋季出货季，中国主要港口集装箱吞吐量保持高位。"],
      ["Terminal operators in Ningbo, Shanghai and Shenzhen reported steady bookings for Europe and the Middle East.", "宁波、上海和深圳的码头运营方称，去欧洲和中东的订舱稳定。"],
      ["Space on some routes sells out two to three weeks ahead during peak weeks.", "旺季时部分航线提前两三周就订不到舱。"],
      ["Freight forwarders say customers now book earlier and accept split shipments more often.", "货代说客户现在订得更早，也更接受分批出。"],
      ["Ports are also investing in automation to keep yard operations fast during surges.", "港口也在投自动化，保证高峰时堆场效率。"],
      ["For small exporters, the practical advice is to confirm space before promising a delivery date.", "对小出口商来说，实用建议是先确认舱位再承诺交期。"]
    ] },

  { id: "usports", tp: "航运物流", rg: "美国", lv: "B2", src: "综合公开报道",
    t: "US Ports Move Ahead with Automation", tn: "美国港口推自动化",
    tip: "demurrage（滞港费）、turn time（周转时间）是物流客户常用词",
    s: [
      ["Several large US container terminals are expanding automated gates and yard cranes after a long labour dispute.", "经过长时间劳资谈判，美国多个大型集装箱码头在扩建自动闸口和堆场吊机。"],
      ["The new contracts include training funds so workers can move into maintenance and control room roles.", "新合约含培训基金，让工人转向维修和中控岗位。"],
      ["Terminal operators say automation shortens truck turn times and reduces errors.", "码头方说自动化缩短卡车周转时间、减少差错。"],
      ["Unions remain cautious, arguing that automation should add capacity rather than cut jobs.", "工会仍谨慎，认为自动化应该增产能而不是减岗位。"],
      ["Importers are watching closely because port speed affects inventory planning.", "进口商密切关注，因为港口速度直接影响库存计划。"],
      ["Faster terminals usually mean lower demurrage costs for importers and steadier schedules.", "码头更快，通常意味着进口商滞港费更低、船期更稳。"]
    ] },

  { id: "seaonline", tp: "消费零售", rg: "东南亚", lv: "B1", src: "综合公开报道",
    t: "Southeast Asia's Online Shopping Keeps Growing", tn: "东南亚网购继续增长",
    tip: "local warehousing 比 global website 更重要，这句适合讲给客户听",
    s: [
      ["Online retail in Vietnam, Indonesia and the Philippines grew faster than in most other regions this year.", "今年越南、印尼和菲律宾的网络零售增速快于大多数地区。"],
      ["Live commerce and short video shopping are now mainstream channels for daily goods.", "直播和短视频带货已成为日用品的常规渠道。"],
      ["Sellers say logistics, not demand, is the main limit, especially outside big cities.", "卖家说主要瓶颈是物流而不是需求，大城市以外尤其明显。"],
      ["Warehousing investment is rising near Jakarta, Ho Chi Minh City and Manila.", "雅加达、胡志明市和马尼拉周边的仓储投资在上升。"],
      ["Payment habits are shifting too, with digital wallets gaining ground over cash on delivery.", "支付习惯也在变，电子钱包正在取代货到付款。"],
      ["For brands entering the region, local warehousing and local customer service matter more than a global website.", "对进入该地区的品牌来说，本地仓和本地客服比全球官网更重要。"]
    ] },

  { id: "gulfretail", tp: "消费零售", rg: "中东", lv: "B1", src: "综合公开报道",
    t: "Gulf Retail Spending Stays Strong", tn: "海湾零售消费保持强劲",
    tip: "small, frequent shipments（小批量高频）是中东客户常见需求",
    s: [
      ["Retail and tourism spending in the Gulf continued to grow as more visitors stayed longer.", "随着更多游客停留更久，海湾地区的零售和旅游支出继续增长。"],
      ["Shopping malls in Dubai, Riyadh and Doha report higher footfall in the evenings.", "迪拜、利雅得和多哈的商场晚间客流上升。"],
      ["Governments are investing in entertainment and events to support the non-oil economy.", "各国政府投资娱乐和活动，支撑非石油经济。"],
      ["Importers say customers want faster restocking and more variety in mid-price ranges.", "进口商说客户要更快补货，中价位段要更多选择。"],
      ["Online grocery and quick delivery services are expanding beyond the largest cities.", "生鲜电商和即时配送正从大城市向外扩。"],
      ["For suppliers, the region rewards companies that can handle small, frequent shipments.", "对供应商来说，这个地区奖赏能做小批量高频出货的公司。"]
    ] },

  { id: "oil", tp: "能源", rg: "全球", lv: "B1", src: "综合公开报道",
    t: "Oil Prices Stay in a Range", tn: "油价维持区间波动",
    tip: "stable costs make planning easier：谈价格稳定性的表达",
    s: [
      ["Oil prices traded in a narrow range this year as supply rose and demand grew slowly.", "今年油价窄幅波动，供应增加而需求增长缓慢。"],
      ["Producers outside the main alliance added barrels, while some members held output steady.", "主联盟之外的产油国在增产，部分成员国维持产量。"],
      ["Weak demand from construction and freight kept a ceiling on prices.", "建筑和货运需求偏弱，给价格设了上限。"],
      ["Refiners benefited from stable crude costs and healthy margins on diesel.", "炼厂受益于原油成本稳定和柴油利润良好。"],
      ["Analysts expect the range to hold unless a supply disruption appears.", "分析师预计除非供应中断，区间仍将维持。"],
      ["For manufacturers, stable energy prices make cost planning easier than a sudden spike.", "对制造企业来说，能源价格稳定比突然飙升更利于成本规划。"]
    ] },

  { id: "charging", tp: "能源", rg: "中国", lv: "B1", src: "综合公开报道",
    t: "China Expands Charging and Battery Swap", tn: "中国加快充电与换电布局",
    tip: "build-out（基建铺设）与 parts suppliers 的关联说法",
    s: [
      ["China added charging points and battery swap stations at a fast pace this year.", "中国今年快速新增充电桩和换电站。"],
      ["Most new public chargers were built in cities, but highway coverage improved as well.", "新增公共充电桩多在城市，高速沿线覆盖也在改善。"],
      ["Battery swap is gaining support for taxis and heavy trucks that cannot wait long to charge.", "换电在出租车和重卡上获得支持，因为它们等不起充电。"],
      ["Utilities are testing smart charging to shift demand away from evening peaks.", "电力公司测试有序充电，把需求从晚高峰移开。"],
      ["The build-out supports electric car sales in smaller cities where home charging is limited.", "这轮建设支撑了家充条件有限的中小城市电动车销售。"],
      ["It also creates demand for cables, connectors and power electronics, a market for parts suppliers.", "它也带来线缆、连接器和电力电子需求，对零部件厂是机会。"]
    ] },

  { id: "mexico", tp: "制造业", rg: "拉美", lv: "B1", src: "综合公开报道",
    t: "Mexico Attracts More Factory Investment", tn: "墨西哥吸引更多工厂投资",
    tip: "the main constraint is not land but … 句式适合描述瓶颈",
    s: [
      ["Mexico continued to attract manufacturing investment as companies shortened their supply chains.", "随着企业缩短供应链，墨西哥继续吸引制造业投资。"],
      ["New plants are concentrated in the north, close to the US border and rail links.", "新厂集中在北部，靠近美国边境和铁路。"],
      ["Appliance, auto parts and electronics projects lead the list.", "家电、汽配和电子项目排在前列。"],
      ["The main constraint is not land but skilled workers and reliable electricity.", "主要瓶颈不是土地，而是熟练工人和稳定电力。"],
      ["Industrial parks report waiting lists for space near Monterrey and Guadalajara.", "蒙特雷和瓜达拉哈拉附近的工业园出现等位名单。"],
      ["Suppliers that can deliver small batches quickly are winning business from new plants.", "能快速交小批量的供应商正在从新厂拿到订单。"]
    ] },

  { id: "india", tp: "制造业", rg: "印度", lv: "B2", src: "综合公开报道",
    t: "India's Electronics Manufacturing Expands", tn: "印度电子制造扩张",
    tip: "from a sales market to a partner market：描述市场角色转变",
    s: [
      ["India's electronics production grew again this year, supported by incentive schemes and rising domestic demand.", "在激励政策和内需带动下，印度电子制造今年继续增长。"],
      ["Assembly of phones and laptops expanded, and component suppliers followed.", "手机和笔记本组装扩大，零部件供应商随之进入。"],
      ["The government wants more of the value chain, from displays to battery packs, built locally.", "政府希望更多环节本地化，从显示到电池包。"],
      ["Companies say land, power and customs speed still vary a lot between states.", "企业说各邦在土地、电力和通关速度上差异仍很大。"],
      ["A growing domestic market makes local production more attractive than pure export assembly.", "增长的内需让本地生产比纯出口组装更有吸引力。"],
      ["For foreign suppliers, India is shifting from a sales market to a partner market.", "对外国供应商来说，印度正从销售市场变成合作市场。"]
    ] },

  { id: "vietnam", tp: "制造业", rg: "东南亚", lv: "B1", src: "综合公开报道",
    t: "Vietnam Moves Up the Supply Chain", tn: "越南向供应链上游移动",
    tip: "a second base rather than a replacement：谈产能布局时的常用说法",
    s: [
      ["Vietnam is moving beyond simple assembly into component production for electronics and vehicles.", "越南正从简单组装走向电子和汽车的零部件生产。"],
      ["Wages are rising, but they remain lower than in coastal China.", "工资在涨，但仍低于中国沿海。"],
      ["Factories report shortages of engineers and middle managers rather than of workers.", "工厂缺的是工程师和中层管理，而不是普工。"],
      ["Ports and roads are being upgraded, though congestion appears in peak months.", "港口和道路在升级，但旺季仍会拥堵。"],
      ["Suppliers say lead times for local materials are still longer than in China.", "供应商说本地材料的交期仍比中国长。"],
      ["The country is becoming a second base rather than a replacement for Chinese production.", "这个国家正成为第二基地，而不是中国产能的替代。"]
    ] },

  { id: "wto", tp: "宏观贸易", rg: "全球", lv: "B2", src: "综合公开报道",
    t: "Global Trade Grows, but Cautiously", tn: "全球贸易温和增长",
    tip: "hold more inventory in more locations：库存策略的标准表述",
    s: [
      ["World merchandise trade grew modestly this year, slower than in the post-pandemic rebound.", "今年全球货物贸易温和增长，慢于疫情后的反弹。"],
      ["Trade in services and digital delivery expanded faster than goods.", "服务贸易和数字交付增长快于货物。"],
      ["New tariffs and export controls added uncertainty to planning for many manufacturers.", "新关税和出口管制给许多制造企业的计划增加不确定性。"],
      ["Companies responded by holding more inventory in more locations.", "企业的应对是更多地点、更多库存。"],
      ["Regional trade within Asia and within Europe held up better than long-haul routes.", "亚洲内部和欧洲内部的区域贸易好于远洋航线。"],
      ["Economists expect trade to keep growing, but with more volatility than a decade ago.", "经济学家预计贸易继续增长，但波动比十年前更大。"]
    ] },

  { id: "brazil", tp: "宏观贸易", rg: "拉美", lv: "B1", src: "综合公开报道",
    t: "Brazil's Farm Exports Depend on China", tn: "巴西农产品出口依赖中国",
    tip: "sign longer contracts to secure supply：谈长单锁供应",
    s: [
      ["Brazil's farm exports reached another strong year, with China taking the largest share.", "巴西农产品出口又迎来一个强劲年份，中国占最大份额。"],
      ["Soybeans, beef and corn dominate the shipments, moved through Santos and northern ports.", "大豆、牛肉和玉米是主力，多经桑托斯和北部港口出货。"],
      ["Weather swings remain the biggest risk for output and for freight planning.", "天气波动仍是产量和物流计划的最大风险。"],
      ["Chinese buyers increasingly sign longer contracts to secure supply.", "中国买家越来越多签长约锁定供应。"],
      ["Brazilian exporters are investing in storage to reduce losses during harvest peaks.", "巴西出口商投资仓储，减少收割高峰的损耗。"],
      ["The relationship shows how one large buyer can shape a whole country's logistics.", "这种关系说明一个大买家能如何塑造一国的物流。"]
    ] }
];
