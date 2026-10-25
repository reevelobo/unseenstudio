// webpack module 7651
const __module = function (t, e, n) {
  var r = n(4326),
    i = n(2261);
  t.exports = function (t, e) {
    var n = t.exec;
    if ("function" == typeof n) {
      var o = n.call(t, e);
      if ("object" != typeof o)
        throw TypeError("RegExp exec method returned something other than an Object or null");
      return o;
    }
    if ("RegExp" !== r(t)) throw TypeError("RegExp#exec called on incompatible receiver");
    return i.call(t, e);
  };
};
