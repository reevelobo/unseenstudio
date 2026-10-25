// webpack module 7321
const __module = function (t, e, n) {
  var r = n(7908),
    i = n(7466),
    o = n(1246),
    s = n(7659),
    a = n(9974),
    l = n(260).aTypedArrayConstructor;
  t.exports = function (t) {
    var e,
      n,
      u,
      c,
      h,
      d,
      p = r(t),
      f = arguments.length,
      m = f > 1 ? arguments[1] : void 0,
      v = void 0 !== m,
      g = o(p);
    if (null != g && !s(g))
      for (d = (h = g.call(p)).next, p = []; !(c = d.call(h)).done; ) p.push(c.value);
    for (
      v && f > 2 && (m = a(m, arguments[2], 2)), n = i(p.length), u = new (l(this))(n), e = 0;
      n > e;
      e++
    )
      u[e] = v ? m(p[e], e) : p[e];
    return u;
  };
};
