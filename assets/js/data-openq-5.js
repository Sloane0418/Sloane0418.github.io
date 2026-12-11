/* Open talk, third block: four more follow-up angles per field, so a 15-round run
   (twelve open rounds on a three-line lesson) never comes back to the same wording. */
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

  const MORE = {
  trade: [
    "What would you need from me to make that happen?|需要我这边做什么，这事才能成？",
    "Who else does this well, and what do they charge?|还有谁做得好，他们收多少？",
    "What's the worst case if we get this wrong?|万一弄错，最坏的结果是什么？",
    "If we started next month, what would you do first?|如果下个月就开始，你先做什么？",
  ],
  daily: [
    "What would make that easier for you?|怎么做你会更方便？",
    "Who would you usually ask about this?|这种事你一般问谁？",
    "How often does that come up?|这事多久遇到一次？",
    "If it went wrong, what would you do first?|要是出了岔子，你先做什么？",
  ],
  work: [
    "What would success look like in a month?|一个月后什么样算成功？",
    "Who could take this over if you're away?|你不在的时候谁接手？",
    "If you could only cut one thing, what would it be?|如果只能砍一项，你砍哪个？",
    "How do we avoid this next time?|下次怎么避免？",
  ],
  travel: [
    "What time of day would be safest?|一天里什么时间最稳妥？",
    "Would that work on a Sunday?|周日也行吗？",
    "Who should I ask if that doesn't work out?|万一不行，我该问谁？",
    "How much time should I leave for it?|这事要留多少时间？",
  ],
  };

  Object.keys(window.SOPEN).forEach(function (id) {
    const set = MORE[CAT[id]];
    if (!set) return;
    const list = window.SOPEN[id];
    set.forEach(function (line) {
      if (list.indexOf(line) < 0) list.push(line);
    });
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
