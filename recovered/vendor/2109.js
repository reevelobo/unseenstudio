// webpack module 2109
const __module = function (t, e, n) {
  var r = n(7854),
    i = n(1236).f,
    o = n(8880),
    s = n(1320),
    a = n(3505),
    l = n(9920),
    u = n(4705);
  t.exports = function (t, e) {
    var n,
      c,
      h,
      d,
      p,
      f = t.target,
      m = t.global,
      v = t.stat;
    if ((n = m ? r : v ? r[f] || a(f, {}) : (r[f] || {}).prototype))
      for (c in e) {
        if (
          ((d = e[c]),
          (h = t.noTargetGet ? (p = i(n, c)) && p.value : n[c]),
          !u(m ? c : f + (v ? "." : "#") + c, t.forced) && void 0 !== h)
        ) {
          if (typeof d == typeof h) continue;
          l(d, h);
        }
        (t.sham || (h && h.sham)) && o(d, "sham", !0), s(n, c, d, t);
      }
  };
};
