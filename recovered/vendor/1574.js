// webpack module 1574
const __module = function (t, e, n) {
  "use strict";
  var r = n(9781),
    i = n(7293),
    o = n(1956),
    s = n(5181),
    a = n(5296),
    l = n(7908),
    u = n(8361),
    c = Object.assign,
    h = Object.defineProperty;
  t.exports =
    !c ||
    i(function () {
      if (
        r &&
        1 !==
          c(
            { b: 1 },
            c(
              h({}, "a", {
                enumerable: !0,
                get: function () {
                  h(this, "b", { value: 3, enumerable: !1 });
                },
              }),
              { b: 2 },
            ),
          ).b
      )
        return !0;
      var t = {},
        e = {},
        n = Symbol(),
        i = "abcdefghijklmnopqrst";
      return (
        (t[n] = 7),
        i.split("").forEach(function (t) {
          e[t] = t;
        }),
        7 != c({}, t)[n] || o(c({}, e)).join("") != i
      );
    })
      ? function (t, e) {
          for (var n = l(t), i = arguments.length, c = 1, h = s.f, d = a.f; i > c; )
            for (
              var p, f = u(arguments[c++]), m = h ? o(f).concat(h(f)) : o(f), v = m.length, g = 0;
              v > g;

            )
              (p = m[g++]), (r && !d.call(f, p)) || (n[p] = f[p]);
          return n;
        }
      : c;
};
