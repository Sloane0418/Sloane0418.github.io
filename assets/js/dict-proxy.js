/* Morphology fallback for window.DICT: prices -> price, shipped -> ship, quickly -> quick */
(function () {
  var d = window.DICT || {};
  var memo = Object.create(null);
  var SKIP = { constructor: 1, toString: 1, toLocaleString: 1, valueOf: 1, hasOwnProperty: 1,
    isPrototypeOf: 1, propertyIsEnumerable: 1, __proto__: 1 };
  var RULES = [["ies", "y"], ["ied", "y"], ["es", ""], ["s", ""], ["ed", ""], ["d", ""],
    ["ing", ""], ["ly", ""], ["er", ""], ["est", ""]];
  var LONG = ["ing", "ed", "er", "est"];
  function has(k) { return Object.prototype.hasOwnProperty.call(d, k); }
  function find(k) {
    if (k.length < 3) return undefined;
    var cands = [], i, suf;
    for (i = 0; i < RULES.length; i++) {
      suf = RULES[i][0];
      if (k.slice(-suf.length) === suf && k.length - suf.length >= 3) cands.push(k.slice(0, -suf.length) + RULES[i][1]);
    }
    for (i = 0; i < LONG.length; i++) {
      suf = LONG[i];
      if (k.slice(-suf.length) === suf && k.length - suf.length - 1 >= 3) cands.push(k.slice(0, -suf.length - 1));
      cands.push(k.slice(0, -suf.length) + "e");
    }
    for (i = 0; i < cands.length; i++) if (has(cands[i])) return d[cands[i]];
    return undefined;
  }
  window.DICT = new Proxy(d, {
    get: function (t, k) {
      if (typeof k !== "string" || k in SKIP) return t[k];
      var v = t[k];
      if (v !== undefined) return v;
      if (k in memo) return memo[k];
      var r = find(k);
      memo[k] = r;
      return r;
    }
  });
})();
