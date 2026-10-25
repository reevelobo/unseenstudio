// webpack module 2261
const __module = function (t, e, n) {
  "use strict";
  var r,
    i,
    o = n(7066),
    s = n(2999),
    a = n(2309),
    l = RegExp.prototype.exec,
    u = a("native-string-replace", String.prototype.replace),
    c = l,
    h =
      ((r = /a/),
      (i = /b*/g),
      l.call(r, "a"),
      l.call(i, "a"),
      0 !== r.lastIndex || 0 !== i.lastIndex),
    d = s.UNSUPPORTED_Y || s.BROKEN_CARET,
    p = void 0 !== /()??/.exec("")[1];
  (h || p || d) &&
    (c = function (t) {
      var e,
        n,
        r,
        i,
        s = this,
        a = d && s.sticky,
        c = o.call(s),
        f = s.source,
        m = 0,
        v = t;
      return (
        a &&
          (-1 === (c = c.replace("y", "")).indexOf("g") && (c += "g"),
          (v = String(t).slice(s.lastIndex)),
          s.lastIndex > 0 &&
            (!s.multiline || (s.multiline && "\n" !== t[s.lastIndex - 1])) &&
            ((f = "(?: " + f + ")"), (v = " " + v), m++),
          (n = new RegExp("^(?:" + f + ")", c))),
        p && (n = new RegExp("^" + f + "$(?!\\s)", c)),
        h && (e = s.lastIndex),
        (r = l.call(a ? n : s, v)),
        a
          ? r
            ? ((r.input = r.input.slice(m)),
              (r[0] = r[0].slice(m)),
              (r.index = s.lastIndex),
              (s.lastIndex += r[0].length))
            : (s.lastIndex = 0)
          : h && r && (s.lastIndex = s.global ? r.index + r[0].length : e),
        p &&
          r &&
          r.length > 1 &&
          u.call(r[0], n, function () {
            for (i = 1; i < arguments.length - 2; i++) void 0 === arguments[i] && (r[i] = void 0);
          }),
        r
      );
    }),
    (t.exports = c);
};
