// webpack module 1285
const __module = function (t, e, n) {
  "use strict";
  var r = n(7908),
    i = n(1400),
    o = n(7466);
  t.exports = function (t) {
    for (
      var e = r(this),
        n = o(e.length),
        s = arguments.length,
        a = i(s > 1 ? arguments[1] : void 0, n),
        l = s > 2 ? arguments[2] : void 0,
        u = void 0 === l ? n : i(l, n);
      u > a;

    )
      e[a++] = t;
    return e;
  };
};
