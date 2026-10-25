// webpack module 1179
const __module = function (t) {
  var e = Math.abs,
    n = Math.pow,
    r = Math.floor,
    i = Math.log,
    o = Math.LN2;
  t.exports = {
    pack: function (t, s, a) {
      var l,
        u,
        c,
        h = new Array(a),
        d = 8 * a - s - 1,
        p = (1 << d) - 1,
        f = p >> 1,
        m = 23 === s ? n(2, -24) - n(2, -77) : 0,
        v = t < 0 || (0 === t && 1 / t < 0) ? 1 : 0,
        g = 0;
      for (
        (t = e(t)) != t || t === 1 / 0
          ? ((u = t != t ? 1 : 0), (l = p))
          : ((l = r(i(t) / o)),
            t * (c = n(2, -l)) < 1 && (l--, (c *= 2)),
            (t += l + f >= 1 ? m / c : m * n(2, 1 - f)) * c >= 2 && (l++, (c /= 2)),
            l + f >= p
              ? ((u = 0), (l = p))
              : l + f >= 1
                ? ((u = (t * c - 1) * n(2, s)), (l += f))
                : ((u = t * n(2, f - 1) * n(2, s)), (l = 0)));
        s >= 8;
        h[g++] = 255 & u, u /= 256, s -= 8
      );
      for (l = (l << s) | u, d += s; d > 0; h[g++] = 255 & l, l /= 256, d -= 8);
      return (h[--g] |= 128 * v), h;
    },
    unpack: function (t, e) {
      var r,
        i = t.length,
        o = 8 * i - e - 1,
        s = (1 << o) - 1,
        a = s >> 1,
        l = o - 7,
        u = i - 1,
        c = t[u--],
        h = 127 & c;
      for (c >>= 7; l > 0; h = 256 * h + t[u], u--, l -= 8);
      for (r = h & ((1 << -l) - 1), h >>= -l, l += e; l > 0; r = 256 * r + t[u], u--, l -= 8);
      if (0 === h) h = 1 - a;
      else {
        if (h === s) return r ? NaN : c ? -1 / 0 : 1 / 0;
        (r += n(2, e)), (h -= a);
      }
      return (c ? -1 : 1) * r * n(2, h - e);
    },
  };
};
