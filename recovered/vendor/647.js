// webpack module 647
const __module = function (t, e, n) {
  var r = n(7908),
    i = Math.floor,
    o = "".replace,
    s = /\$([$&'`]|\d{1,2}|<[^>]*>)/g,
    a = /\$([$&'`]|\d{1,2})/g;
  t.exports = function (t, e, n, l, u, c) {
    var h = n + t.length,
      d = l.length,
      p = a;
    return (
      void 0 !== u && ((u = r(u)), (p = s)),
      o.call(c, p, function (r, o) {
        var s;
        switch (o.charAt(0)) {
          case "$":
            return "$";
          case "&":
            return t;
          case "`":
            return e.slice(0, n);
          case "'":
            return e.slice(h);
          case "<":
            s = u[o.slice(1, -1)];
            break;
          default:
            var a = +o;
            if (0 === a) return r;
            if (a > d) {
              var c = i(a / 10);
              return 0 === c
                ? r
                : c <= d
                  ? void 0 === l[c - 1]
                    ? o.charAt(1)
                    : l[c - 1] + o.charAt(1)
                  : r;
            }
            s = l[a - 1];
        }
        return void 0 === s ? "" : s;
      })
    );
  };
};
