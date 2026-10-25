// webpack module 9909
const __module = function (t, e, n) {
  var r,
    i,
    o,
    s = n(8536),
    a = n(7854),
    l = n(111),
    u = n(8880),
    c = n(6656),
    h = n(5465),
    d = n(6200),
    p = n(3501),
    f = "Object already initialized",
    m = a.WeakMap;
  if (s) {
    var v = h.state || (h.state = new m()),
      g = v.get,
      _ = v.has,
      b = v.set;
    (r = function (t, e) {
      if (_.call(v, t)) throw new TypeError(f);
      return (e.facade = t), b.call(v, t, e), e;
    }),
      (i = function (t) {
        return g.call(v, t) || {};
      }),
      (o = function (t) {
        return _.call(v, t);
      });
  } else {
    var y = d("state");
    (p[y] = !0),
      (r = function (t, e) {
        if (c(t, y)) throw new TypeError(f);
        return (e.facade = t), u(t, y, e), e;
      }),
      (i = function (t) {
        return c(t, y) ? t[y] : {};
      }),
      (o = function (t) {
        return c(t, y);
      });
  }
  t.exports = {
    set: r,
    get: i,
    has: o,
    enforce: function (t) {
      return o(t) ? i(t) : r(t, {});
    },
    getterFor: function (t) {
      return function (e) {
        var n;
        if (!l(e) || (n = i(e)).type !== t)
          throw TypeError("Incompatible receiver, " + t + " required");
        return n;
      };
    },
  };
};
