// webpack module 1320
const __module = function (t, e, n) {
  var r = n(7854),
    i = n(8880),
    o = n(6656),
    s = n(3505),
    a = n(2788),
    l = n(9909),
    u = l.get,
    c = l.enforce,
    h = String(String).split("String");
  (t.exports = function (t, e, n, a) {
    var l,
      u = !!a && !!a.unsafe,
      d = !!a && !!a.enumerable,
      p = !!a && !!a.noTargetGet;
    "function" == typeof n &&
      ("string" != typeof e || o(n, "name") || i(n, "name", e),
      (l = c(n)).source || (l.source = h.join("string" == typeof e ? e : ""))),
      t !== r
        ? (u ? !p && t[e] && (d = !0) : delete t[e], d ? (t[e] = n) : i(t, e, n))
        : d
          ? (t[e] = n)
          : s(e, n);
  })(Function.prototype, "toString", function () {
    return ("function" == typeof this && u(this).source) || a(this);
  });
};
