// webpack module 8710
const __module = function (t, e, n) {
  var r = n(9958),
    i = n(4488),
    o = function (t) {
      return function (e, n) {
        var o,
          s,
          a = String(i(e)),
          l = r(n),
          u = a.length;
        return l < 0 || l >= u
          ? t
            ? ""
            : void 0
          : (o = a.charCodeAt(l)) < 55296 ||
              o > 56319 ||
              l + 1 === u ||
              (s = a.charCodeAt(l + 1)) < 56320 ||
              s > 57343
            ? t
              ? a.charAt(l)
              : o
            : t
              ? a.slice(l, l + 2)
              : s - 56320 + ((o - 55296) << 10) + 65536;
      };
    };
  t.exports = { codeAt: o(!1), charAt: o(!0) };
};
