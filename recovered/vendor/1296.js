// webpack module 1296
const __module = function (t, e, n) {
  var r = /^\s+|\s+$/g,
    i = /^[-+]0x[0-9a-f]+$/i,
    o = /^0b[01]+$/i,
    s = /^0o[0-7]+$/i,
    a = parseInt,
    l = "object" == typeof n.g && n.g && n.g.Object === Object && n.g,
    u = "object" == typeof self && self && self.Object === Object && self,
    c = l || u || Function("return this")(),
    h = Object.prototype.toString,
    d = Math.max,
    p = Math.min,
    f = function () {
      return c.Date.now();
    };
  function m(t) {
    var e = typeof t;
    return !!t && ("object" == e || "function" == e);
  }
  function v(t) {
    if ("number" == typeof t) return t;
    if (
      (function (t) {
        return (
          "symbol" == typeof t ||
          ((function (t) {
            return !!t && "object" == typeof t;
          })(t) &&
            "[object Symbol]" == h.call(t))
        );
      })(t)
    )
      return NaN;
    if (m(t)) {
      var e = "function" == typeof t.valueOf ? t.valueOf() : t;
      t = m(e) ? e + "" : e;
    }
    if ("string" != typeof t) return 0 === t ? t : +t;
    t = t.replace(r, "");
    var n = o.test(t);
    return n || s.test(t) ? a(t.slice(2), n ? 2 : 8) : i.test(t) ? NaN : +t;
  }
  t.exports = function (t, e, n) {
    var r,
      i,
      o,
      s,
      a,
      l,
      u = 0,
      c = !1,
      h = !1,
      g = !0;
    if ("function" != typeof t) throw new TypeError("Expected a function");
    function _(e) {
      var n = r,
        o = i;
      return (r = i = void 0), (u = e), (s = t.apply(o, n));
    }
    function b(t) {
      return (u = t), (a = setTimeout(x, e)), c ? _(t) : s;
    }
    function y(t) {
      var n = t - l;
      return void 0 === l || n >= e || n < 0 || (h && t - u >= o);
    }
    function x() {
      var t = f();
      if (y(t)) return w(t);
      a = setTimeout(
        x,
        (function (t) {
          var n = e - (t - l);
          return h ? p(n, o - (t - u)) : n;
        })(t),
      );
    }
    function w(t) {
      return (a = void 0), g && r ? _(t) : ((r = i = void 0), s);
    }
    function S() {
      var t = f(),
        n = y(t);
      if (((r = arguments), (i = this), (l = t), n)) {
        if (void 0 === a) return b(l);
        if (h) return (a = setTimeout(x, e)), _(l);
      }
      return void 0 === a && (a = setTimeout(x, e)), s;
    }
    return (
      (e = v(e) || 0),
      m(n) &&
        ((c = !!n.leading),
        (o = (h = "maxWait" in n) ? d(v(n.maxWait) || 0, e) : o),
        (g = "trailing" in n ? !!n.trailing : g)),
      (S.cancel = function () {
        void 0 !== a && clearTimeout(a), (u = 0), (r = l = i = a = void 0);
      }),
      (S.flush = function () {
        return void 0 === a ? s : w(f());
      }),
      S
    );
  };
};
