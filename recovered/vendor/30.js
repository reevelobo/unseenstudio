// webpack module 30
const __module = function (t, e, n) {
  var r,
    i = n(9670),
    o = n(6048),
    s = n(748),
    a = n(3501),
    l = n(490),
    u = n(317),
    c = n(6200),
    h = c("IE_PROTO"),
    d = function () {},
    p = function (t) {
      return "<script>" + t + "</" + "script>";
    },
    f = function () {
      try {
        r = document.domain && new ActiveXObject("htmlfile");
      } catch (t) {}
      var t, e;
      f = r
        ? (function (t) {
            t.write(p("")), t.close();
            var e = t.parentWindow.Object;
            return (t = null), e;
          })(r)
        : (((e = u("iframe")).style.display = "none"),
          l.appendChild(e),
          (e.src = String("javascript:")),
          (t = e.contentWindow.document).open(),
          t.write(p("document.F=Object")),
          t.close(),
          t.F);
      for (var n = s.length; n--; ) delete f.prototype[s[n]];
      return f();
    };
  (a[h] = !0),
    (t.exports =
      Object.create ||
      function (t, e) {
        var n;
        return (
          null !== t
            ? ((d.prototype = i(t)), (n = new d()), (d.prototype = null), (n[h] = t))
            : (n = f()),
          void 0 === e ? n : o(n, e)
        );
      });
};
