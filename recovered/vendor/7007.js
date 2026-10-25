// webpack module 7007
const __module = function (t, e, n) {
  "use strict";
  n(4916);
  var r = n(1320),
    i = n(7293),
    o = n(5112),
    s = n(8880),
    a = o("species"),
    l = !i(function () {
      var t = /./;
      return (
        (t.exec = function () {
          var t = [];
          return (t.groups = { a: "7" }), t;
        }),
        "7" !== "".replace(t, "$<a>")
      );
    }),
    u = "$0" === "a".replace(/./, "$0"),
    c = o("replace"),
    h = !!/./[c] && "" === /./[c]("a", "$0"),
    d = !i(function () {
      var t = /(?:)/,
        e = t.exec;
      t.exec = function () {
        return e.apply(this, arguments);
      };
      var n = "ab".split(t);
      return 2 !== n.length || "a" !== n[0] || "b" !== n[1];
    });
  t.exports = function (t, e, n, c) {
    var p = o(t),
      f = !i(function () {
        var e = {};
        return (
          (e[p] = function () {
            return 7;
          }),
          7 != ""[t](e)
        );
      }),
      m =
        f &&
        !i(function () {
          var e = !1,
            n = /a/;
          return (
            "split" === t &&
              (((n = {}).constructor = {}),
              (n.constructor[a] = function () {
                return n;
              }),
              (n.flags = ""),
              (n[p] = /./[p])),
            (n.exec = function () {
              return (e = !0), null;
            }),
            n[p](""),
            !e
          );
        });
    if (!f || !m || ("replace" === t && (!l || !u || h)) || ("split" === t && !d)) {
      var v = /./[p],
        g = n(
          p,
          ""[t],
          function (t, e, n, r, i) {
            return e.exec === RegExp.prototype.exec
              ? f && !i
                ? { done: !0, value: v.call(e, n, r) }
                : { done: !0, value: t.call(n, e, r) }
              : { done: !1 };
          },
          { REPLACE_KEEPS_$0: u, REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE: h },
        ),
        _ = g[0],
        b = g[1];
      r(String.prototype, t, _),
        r(
          RegExp.prototype,
          p,
          2 == e
            ? function (t, e) {
                return b.call(t, this, e);
              }
            : function (t) {
                return b.call(t, this);
              },
        );
    }
    c && s(RegExp.prototype[p], "sham", !0);
  };
};
