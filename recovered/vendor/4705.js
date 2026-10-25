// webpack module 4705
const __module = function (t, e, n) {
  var r = n(7293),
    i = /#|\.prototype\./,
    o = function (t, e) {
      var n = a[s(t)];
      return n == u || (n != l && ("function" == typeof e ? r(e) : !!e));
    },
    s = (o.normalize = function (t) {
      return String(t).replace(i, ".").toLowerCase();
    }),
    a = (o.data = {}),
    l = (o.NATIVE = "N"),
    u = (o.POLYFILL = "P");
  t.exports = o;
};
