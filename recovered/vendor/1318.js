// webpack module 1318
const __module = function (t, e, n) {
  var r = n(5656),
    i = n(7466),
    o = n(1400),
    s = function (t) {
      return function (e, n, s) {
        var a,
          l = r(e),
          u = i(l.length),
          c = o(s, u);
        if (t && n != n) {
          for (; u > c; ) if ((a = l[c++]) != a) return !0;
        } else for (; u > c; c++) if ((t || c in l) && l[c] === n) return t || c || 0;
        return !t && -1;
      };
    };
  t.exports = { includes: s(!0), indexOf: s(!1) };
};
