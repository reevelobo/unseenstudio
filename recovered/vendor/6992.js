// webpack module 6992
const __module = function (t, e, n) {
  "use strict";
  var r = n(5656),
    i = n(1223),
    o = n(7497),
    s = n(9909),
    a = n(654),
    l = "Array Iterator",
    u = s.set,
    c = s.getterFor(l);
  (t.exports = a(
    Array,
    "Array",
    function (t, e) {
      u(this, { type: l, target: r(t), index: 0, kind: e });
    },
    function () {
      var t = c(this),
        e = t.target,
        n = t.kind,
        r = t.index++;
      return !e || r >= e.length
        ? ((t.target = void 0), { value: void 0, done: !0 })
        : "keys" == n
          ? { value: r, done: !1 }
          : "values" == n
            ? { value: e[r], done: !1 }
            : { value: [r, e[r]], done: !1 };
    },
    "values",
  )),
    (o.Arguments = o.Array),
    i("keys"),
    i("values"),
    i("entries");
};
