// webpack module 3948
const __module = function (t, e, n) {
  var r = n(7854),
    i = n(8324),
    o = n(6992),
    s = n(8880),
    a = n(5112),
    l = a("iterator"),
    u = a("toStringTag"),
    c = o.values;
  for (var h in i) {
    var d = r[h],
      p = d && d.prototype;
    if (p) {
      if (p[l] !== c)
        try {
          s(p, l, c);
        } catch (t) {
          p[l] = c;
        }
      if ((p[u] || s(p, u, h), i[h]))
        for (var f in o)
          if (p[f] !== o[f])
            try {
              s(p, f, o[f]);
            } catch (t) {
              p[f] = o[f];
            }
    }
  }
};
