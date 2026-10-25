// webpack module 645
const __module = function (t, e) {
  (e.read = function (t, e, n, r, i) {
    var o,
      s,
      a = 8 * i - r - 1,
      l = (1 << a) - 1,
      u = l >> 1,
      c = -7,
      h = n ? i - 1 : 0,
      d = n ? -1 : 1,
      p = t[e + h];
    for (
      h += d, o = p & ((1 << -c) - 1), p >>= -c, c += a;
      c > 0;
      o = 256 * o + t[e + h], h += d, c -= 8
    );
    for (s = o & ((1 << -c) - 1), o >>= -c, c += r; c > 0; s = 256 * s + t[e + h], h += d, c -= 8);
    if (0 === o) o = 1 - u;
    else {
      if (o === l) return s ? NaN : (1 / 0) * (p ? -1 : 1);
      (s += Math.pow(2, r)), (o -= u);
    }
    return (p ? -1 : 1) * s * Math.pow(2, o - r);
  }),
    (e.write = function (t, e, n, r, i, o) {
      var s,
        a,
        l,
        u = 8 * o - i - 1,
        c = (1 << u) - 1,
        h = c >> 1,
        d = 23 === i ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
        p = r ? 0 : o - 1,
        f = r ? 1 : -1,
        m = e < 0 || (0 === e && 1 / e < 0) ? 1 : 0;
      for (
        e = Math.abs(e),
          isNaN(e) || e === 1 / 0
            ? ((a = isNaN(e) ? 1 : 0), (s = c))
            : ((s = Math.floor(Math.log(e) / Math.LN2)),
              e * (l = Math.pow(2, -s)) < 1 && (s--, (l *= 2)),
              (e += s + h >= 1 ? d / l : d * Math.pow(2, 1 - h)) * l >= 2 && (s++, (l /= 2)),
              s + h >= c
                ? ((a = 0), (s = c))
                : s + h >= 1
                  ? ((a = (e * l - 1) * Math.pow(2, i)), (s += h))
                  : ((a = e * Math.pow(2, h - 1) * Math.pow(2, i)), (s = 0)));
        i >= 8;
        t[n + p] = 255 & a, p += f, a /= 256, i -= 8
      );
      for (s = (s << i) | a, u += i; u > 0; t[n + p] = 255 & s, p += f, s /= 256, u -= 8);
      t[n + p - f] |= 128 * m;
    });
};
