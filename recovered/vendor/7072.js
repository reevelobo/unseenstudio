// webpack module 7072
const __module = function (t, e, n) {
  var r = n(5112)("iterator"),
    i = !1;
  try {
    var o = 0,
      s = {
        next: function () {
          return { done: !!o++ };
        },
        return: function () {
          i = !0;
        },
      };
    (s[r] = function () {
      return this;
    }),
      Array.from(s, function () {
        throw 2;
      });
  } catch (t) {}
  t.exports = function (t, e) {
    if (!e && !i) return !1;
    var n = !1;
    try {
      var o = {};
      (o[r] = function () {
        return {
          next: function () {
            return { done: (n = !0) };
          },
        };
      }),
        t(o);
    } catch (t) {}
    return n;
  };
};
