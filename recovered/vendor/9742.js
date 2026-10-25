// webpack module 9742
const __module = function (t, e) {
  "use strict";
  (e.byteLength = function (t) {
    var e = l(t),
      n = e[0],
      r = e[1];
    return (3 * (n + r)) / 4 - r;
  }),
    (e.toByteArray = function (t) {
      var e,
        n,
        o = l(t),
        s = o[0],
        a = o[1],
        u = new i(
          (function (t, e, n) {
            return (3 * (e + n)) / 4 - n;
          })(0, s, a),
        ),
        c = 0,
        h = a > 0 ? s - 4 : s;
      for (n = 0; n < h; n += 4)
        (e =
          (r[t.charCodeAt(n)] << 18) |
          (r[t.charCodeAt(n + 1)] << 12) |
          (r[t.charCodeAt(n + 2)] << 6) |
          r[t.charCodeAt(n + 3)]),
          (u[c++] = (e >> 16) & 255),
          (u[c++] = (e >> 8) & 255),
          (u[c++] = 255 & e);
      2 === a &&
        ((e = (r[t.charCodeAt(n)] << 2) | (r[t.charCodeAt(n + 1)] >> 4)), (u[c++] = 255 & e));
      1 === a &&
        ((e =
          (r[t.charCodeAt(n)] << 10) |
          (r[t.charCodeAt(n + 1)] << 4) |
          (r[t.charCodeAt(n + 2)] >> 2)),
        (u[c++] = (e >> 8) & 255),
        (u[c++] = 255 & e));
      return u;
    }),
    (e.fromByteArray = function (t) {
      for (var e, r = t.length, i = r % 3, o = [], s = 16383, a = 0, l = r - i; a < l; a += s)
        o.push(u(t, a, a + s > l ? l : a + s));
      1 === i
        ? ((e = t[r - 1]), o.push(n[e >> 2] + n[(e << 4) & 63] + "=="))
        : 2 === i &&
          ((e = (t[r - 2] << 8) + t[r - 1]),
          o.push(n[e >> 10] + n[(e >> 4) & 63] + n[(e << 2) & 63] + "="));
      return o.join("");
    });
  for (
    var n = [],
      r = [],
      i = "undefined" != typeof Uint8Array ? Uint8Array : Array,
      o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
      s = 0,
      a = o.length;
    s < a;
    ++s
  )
    (n[s] = o[s]), (r[o.charCodeAt(s)] = s);
  function l(t) {
    var e = t.length;
    if (e % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var n = t.indexOf("=");
    return -1 === n && (n = e), [n, n === e ? 0 : 4 - (n % 4)];
  }
  function u(t, e, r) {
    for (var i, o, s = [], a = e; a < r; a += 3)
      (i = ((t[a] << 16) & 16711680) + ((t[a + 1] << 8) & 65280) + (255 & t[a + 2])),
        s.push(n[((o = i) >> 18) & 63] + n[(o >> 12) & 63] + n[(o >> 6) & 63] + n[63 & o]);
    return s.join("");
  }
  (r["-".charCodeAt(0)] = 62), (r["_".charCodeAt(0)] = 63);
};
