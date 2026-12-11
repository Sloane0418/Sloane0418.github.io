/* 紧凑场景格式解析器
 头部：id|难度|标题|副标题|场景标签|分钟|目标|关键词;关键词|图标
 N|对方英文|对方中文
 O|你的英文|你的中文|点评|地道度|对方反应英文|对方反应中文
*/
window.parseScenes = function (raw) {
  var out = [], cur = null, n = 0;
  raw.forEach(function (line) {
    if (!line) return;
    var p = line.split("|");
    if (p[0] === "N") {
      n += 1;
      var nid = "n" + n;
      cur.nodes[nid] = { npc: p[1], cn: p[2], options: [] };
      cur.order.push(nid);
      return;
    }
    if (p[0] === "O") {
      var opt = { en: p[1], cn: p[2], tip: p[3], score: Number(p[4] || 2) };
      if (p[5]) { opt.reaction = p[5]; opt.reactionCn = p[6] || ""; }
      cur.nodes["n" + n].options.push(opt);
      return;
    }
    cur = {
      id: p[0], icon: p[8] || "\ud83e\udde9", title: p[2], subtitle: p[3],
      level: p[1], minutes: Number(p[5]), scene: p[4], goal: p[6],
      bank: (p[7] || "").split(";"), order: [], nodes: {},
      _meta: { cat: "trade", level: p[1], cv: (out.length % 8) + 1 }
    };
    n = 0;
    out.push(cur);
  });
  return out;
};
