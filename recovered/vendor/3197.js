// webpack module 3197
const __module = function (t) {
  "use strict";
  var e = 2147483647,
    n = /[^\0-\u007E]/,
    r = /[.\u3002\uFF0E\uFF61]/g,
    i = "Overflow: input needs wider integers to process",
    o = Math.floor,
    s = String.fromCharCode,
    a = function (t) {
      return t + 22 + 75 * (t < 26);
    },
    l = function (t, e, n) {
      var r = 0;
      for (t = n ? o(t / 700) : t >> 1, t += o(t / e); t > 455; r += 36) t = o(t / 35);
      return o(r + (36 * t) / (t + 38));
    },
    u = function (t) {
      var n = [];
      t = (function (t) {
        for (var e = [], n = 0, r = t.length; n < r; ) {
          var i = t.charCodeAt(n++);
          if (i >= 55296 && i <= 56319 && n < r) {
            var o = t.charCodeAt(n++);
            56320 == (64512 & o)
              ? e.push(((1023 & i) << 10) + (1023 & o) + 65536)
              : (e.push(i), n--);
          } else e.push(i);
        }
        return e;
      })(t);
      var r,
        u,
        c = t.length,
        h = 128,
        d = 0,
        p = 72;
      for (r = 0; r < t.length; r++) (u = t[r]) < 128 && n.push(s(u));
      var f = n.length,
        m = f;
      for (f && n.push("-"); m < c; ) {
        var v = e;
        for (r = 0; r < t.length; r++) (u = t[r]) >= h && u < v && (v = u);
        var g = m + 1;
        if (v - h > o((e - d) / g)) throw RangeError(i);
        for (d += (v - h) * g, h = v, r = 0; r < t.length; r++) {
          if ((u = t[r]) < h && ++d > e) throw RangeError(i);
          if (u == h) {
            for (var _ = d, b = 36; ; b += 36) {
              var y = b <= p ? 1 : b >= p + 26 ? 26 : b - p;
              if (_ < y) break;
              var x = _ - y,
                w = 36 - y;
              n.push(s(a(y + (x % w)))), (_ = o(x / w));
            }
            n.push(s(a(_))), (p = l(d, g, m == f)), (d = 0), ++m;
          }
        }
        ++d, ++h;
      }
      return n.join("");
    };
  t.exports = function (t) {
    var e,
      i,
      o = [],
      s = t.toLowerCase().replace(r, ".").split(".");
    for (e = 0; e < s.length; e++) (i = s[e]), o.push(n.test(i) ? "xn--" + u(i) : i);
    return o.join(".");
  };
};
