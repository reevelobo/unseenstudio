// webpack module 3383
const __module = function (t, e, n) {
  "use strict";
  var r,
    i,
    o,
    s = n(7293),
    a = n(9518),
    l = n(8880),
    u = n(6656),
    c = n(5112),
    h = n(1913),
    d = c("iterator"),
    p = !1;
  [].keys && ("next" in (o = [].keys()) ? (i = a(a(o))) !== Object.prototype && (r = i) : (p = !0));
  var f =
    null == r ||
    s(function () {
      var t = {};
      return r[d].call(t) !== t;
    });
  f && (r = {}),
    (h && !f) ||
      u(r, d) ||
      l(r, d, function () {
        return this;
      }),
    (t.exports = { IteratorPrototype: r, BUGGY_SAFARI_ITERATORS: p });
};
