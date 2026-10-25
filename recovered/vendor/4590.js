// webpack module 4590
const __module = function (t, e, n) {
  var r = n(3002);
  t.exports = function (t, e) {
    var n = r(t);
    if (n % e) throw RangeError("Wrong offset");
    return n;
  };
};
