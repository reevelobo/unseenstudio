// webpack module 2999
const __module = function (t, e, n) {
  "use strict";
  var r = n(7293);
  function i(t, e) {
    return RegExp(t, e);
  }
  (e.UNSUPPORTED_Y = r(function () {
    var t = i("a", "y");
    return (t.lastIndex = 2), null != t.exec("abcd");
  })),
    (e.BROKEN_CARET = r(function () {
      var t = i("^r", "gy");
      return (t.lastIndex = 2), null != t.exec("str");
    }));
};
