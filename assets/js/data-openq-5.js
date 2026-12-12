/* Open talk stays on the lesson: drop the field-wide angle questions so every
   lesson keeps only its own set, then scene.js adds same-ground pushes. */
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

  /* Appended by data-openq-4 / data-openq-5 before this file; they drift off topic. */
  const DROP = {
    "Let's go deeper — what usually goes wrong at this stage, and how do you catch it early?|再往深一点：这个环节常出什么问题，你们怎么提前发现？": 1,
    "Put a number on it: how much, how many, or how long?|给个具体数字：多少钱、多少量、多久？": 1,
    "Give me one real case — what happened, and what did it cost you?|举一个真实案例：发生了什么，损失多少？": 1,
    "If I could only give you half the volume, what would you change?|如果我量只有一半，你会怎么调整？": 1,
    "Let's go deeper — has that ever gone wrong for you? Tell me about one time.|再往深一点：这事你踩过坑吗？讲一次经历。": 1,
    "What would you do differently next time?|下次你会怎么做得不一样？": 1,
    "And what usually happens after that?|那之后一般会怎样？": 1,
    "What do most people get wrong about this?|这事大多数人容易搞错什么？": 1,
    "Let's go deeper — what's the risk if we don't decide this week?|再往深一点：这周不定下来有什么风险？": 1,
    "Who else has to agree before this moves?|还有谁点头这事才能推进？": 1,
    "How would you measure whether it worked?|你怎么衡量它有没有效果？": 1,
    "What would you do if you were in my seat?|你要坐在我这个位置会怎么做？": 1,
    "Let's go deeper — what's the back-up if that falls through?|再往深一点：万一不行，备选方案是什么？": 1,
    "Roughly how much would that cost me?|那大概要花我多少钱？": 1,
    "Is there a cheaper way to do the same thing?|有没有更便宜的同类办法？": 1,
    "Anything I should watch out for?|有什么需要特别留意的吗？": 1,
    "What would you need from me to make that happen?|需要我这边做什么，这事才能成？": 1,
    "Who else does this well, and what do they charge?|还有谁做得好，他们收多少？": 1,
    "What's the worst case if we get this wrong?|万一弄错，最坏的结果是什么？": 1,
    "If we started next month, what would you do first?|如果下个月就开始，你先做什么？": 1,
    "What would make that easier for you?|怎么做你会更方便？": 1,
    "Who would you usually ask about this?|这种事你一般问谁？": 1,
    "How often does that come up?|这事多久遇到一次？": 1,
    "If it went wrong, what would you do first?|要是出了岔子，你先做什么？": 1,
    "What would success look like in a month?|一个月后什么样算成功？": 1,
    "Who could take this over if you're away?|你不在的时候谁接手？": 1,
    "If you could only cut one thing, what would it be?|如果只能砍一项，你砍哪个？": 1,
    "How do we avoid this next time?|下次怎么避免？": 1,
    "What time of day would be safest?|一天里什么时间最稳妥？": 1,
    "Would that work on a Sunday?|周日也行吗？": 1,
    "Who should I ask if that doesn't work out?|万一不行，我该问谁？": 1,
    "How much time should I leave for it?|这事要留多少时间？": 1,
  };

  Object.keys(window.SOPEN).forEach(function (id) {
    if (!CAT[id]) return;
    window.SOPEN[id] = window.SOPEN[id].filter(function (q) { return !DROP[q]; });
  });
})();

/* The daily-pick line still said "5 or 10 available" from before the 15-round option. */
document.addEventListener("DOMContentLoaded", function () {
  function fixDaily() {
    const card = document.getElementById("dailyCard");
    if (!card) return;
    const paras = card.querySelectorAll("p");
    for (let i = 0; i < paras.length; i++) {
      const p = paras[i];
      if (p.textContent.indexOf("5 or 10 available") > -1) {
        p.textContent = p.textContent.replace("5 or 10 available", "5 / 10 / 15 available");
      }
    }
  }
  fixDaily();
  const card = document.getElementById("dailyCard");
  if (card && window.MutationObserver) {
    new MutationObserver(fixDaily).observe(card, { childList: true, subtree: true });
  }
});
