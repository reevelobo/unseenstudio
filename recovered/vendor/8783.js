// webpack module 8783
const __module = function (t, e, n) {
  "use strict";
  var r = n(8710).charAt,
    i = n(9909),
    o = n(654),
    s = "String Iterator",
    a = i.set,
    l = i.getterFor(s);
  o(
    String,
    "String",
    function (t) {
      a(this, { type: s, string: String(t), index: 0 });
    },
    function () {
      var t,
        e = l(this),
        n = e.string,
        i = e.index;
      return i >= n.length
        ? { value: void 0, done: !0 }
        : ((t = r(n, i)), (e.index += t.length), { value: t, done: !1 });
    },
  );
};
