// webpack module 8457
const __module = function (t, e, n) {
  "use strict";
  var r = n(9974),
    i = n(7908),
    o = n(3411),
    s = n(7659),
    a = n(7466),
    l = n(6135),
    u = n(1246);
  t.exports = function (t) {
    var e,
      n,
      c,
      h,
      d,
      p,
      f = i(t),
      m = "function" == typeof this ? this : Array,
      v = arguments.length,
      g = v > 1 ? arguments[1] : void 0,
      _ = void 0 !== g,
      b = u(f),
      y = 0;
    if ((_ && (g = r(g, v > 2 ? arguments[2] : void 0, 2)), null == b || (m == Array && s(b))))
      for (n = new m((e = a(f.length))); e > y; y++) (p = _ ? g(f[y], y) : f[y]), l(n, y, p);
    else
      for (d = (h = b.call(f)).next, n = new m(); !(c = d.call(h)).done; y++)
        (p = _ ? o(h, g, [c.value, y], !0) : c.value), l(n, y, p);
    return (n.length = y), n;
  };
};
