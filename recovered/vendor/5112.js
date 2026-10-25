// webpack module 5112
const __module = function (t, e, n) {
  var r = n(7854),
    i = n(2309),
    o = n(6656),
    s = n(9711),
    a = n(133),
    l = n(3307),
    u = i("wks"),
    c = r.Symbol,
    h = l ? c : (c && c.withoutSetter) || s;
  t.exports = function (t) {
    return (
      (o(u, t) && (a || "string" == typeof u[t])) ||
        (a && o(c, t) ? (u[t] = c[t]) : (u[t] = h("Symbol." + t))),
      u[t]
    );
  };
};
