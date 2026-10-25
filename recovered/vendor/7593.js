// webpack module 7593
const __module = function (t, e, n) {
  var r = n(111);
  t.exports = function (t, e) {
    if (!r(t)) return t;
    var n, i;
    if (e && "function" == typeof (n = t.toString) && !r((i = n.call(t)))) return i;
    if ("function" == typeof (n = t.valueOf) && !r((i = n.call(t)))) return i;
    if (!e && "function" == typeof (n = t.toString) && !r((i = n.call(t)))) return i;
    throw TypeError("Can't convert object to primitive value");
  };
};
