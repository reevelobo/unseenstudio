// webpack module 5005
const __module = function (t, e, n) {
  var r = n(857),
    i = n(7854),
    o = function (t) {
      return "function" == typeof t ? t : void 0;
    };
  t.exports = function (t, e) {
    return arguments.length < 2 ? o(r[t]) || o(i[t]) : (r[t] && r[t][e]) || (i[t] && i[t][e]);
  };
};
