// webpack module 4155
const __module = function (t) {
  var e,
    n,
    r = (t.exports = {});
  function i() {
    throw new Error("setTimeout has not been defined");
  }
  function o() {
    throw new Error("clearTimeout has not been defined");
  }
  function s(t) {
    if (e === setTimeout) return setTimeout(t, 0);
    if ((e === i || !e) && setTimeout) return (e = setTimeout), setTimeout(t, 0);
    try {
      return e(t, 0);
    } catch (n) {
      try {
        return e.call(null, t, 0);
      } catch (n) {
        return e.call(this, t, 0);
      }
    }
  }
  !(function () {
    try {
      e = "function" == typeof setTimeout ? setTimeout : i;
    } catch (t) {
      e = i;
    }
    try {
      n = "function" == typeof clearTimeout ? clearTimeout : o;
    } catch (t) {
      n = o;
    }
  })();
  var a,
    l = [],
    u = !1,
    c = -1;
  function h() {
    u && a && ((u = !1), a.length ? (l = a.concat(l)) : (c = -1), l.length && d());
  }
  function d() {
    if (!u) {
      var t = s(h);
      u = !0;
      for (var e = l.length; e; ) {
        for (a = l, l = []; ++c < e; ) a && a[c].run();
        (c = -1), (e = l.length);
      }
      (a = null),
        (u = !1),
        (function (t) {
          if (n === clearTimeout) return clearTimeout(t);
          if ((n === o || !n) && clearTimeout) return (n = clearTimeout), clearTimeout(t);
          try {
            n(t);
          } catch (e) {
            try {
              return n.call(null, t);
            } catch (e) {
              return n.call(this, t);
            }
          }
        })(t);
    }
  }
  function p(t, e) {
    (this.fun = t), (this.array = e);
  }
  function f() {}
  (r.nextTick = function (t) {
    var e = new Array(arguments.length - 1);
    if (arguments.length > 1) for (var n = 1; n < arguments.length; n++) e[n - 1] = arguments[n];
    l.push(new p(t, e)), 1 !== l.length || u || s(d);
  }),
    (p.prototype.run = function () {
      this.fun.apply(null, this.array);
    }),
    (r.title = "browser"),
    (r.browser = !0),
    (r.env = {}),
    (r.argv = []),
    (r.version = ""),
    (r.versions = {}),
    (r.on = f),
    (r.addListener = f),
    (r.once = f),
    (r.off = f),
    (r.removeListener = f),
    (r.removeAllListeners = f),
    (r.emit = f),
    (r.prependListener = f),
    (r.prependOnceListener = f),
    (r.listeners = function (t) {
      return [];
    }),
    (r.binding = function (t) {
      throw new Error("process.binding is not supported");
    }),
    (r.cwd = function () {
      return "/";
    }),
    (r.chdir = function (t) {
      throw new Error("process.chdir is not supported");
    }),
    (r.umask = function () {
      return 0;
    });
};
