// webpack module 7066
const __module = function (t, e, n) {
  "use strict";
  var r = n(9670);
  t.exports = function () {
    var t = r(this),
      e = "";
    return (
      t.global && (e += "g"),
      t.ignoreCase && (e += "i"),
      t.multiline && (e += "m"),
      t.dotAll && (e += "s"),
      t.unicode && (e += "u"),
      t.sticky && (e += "y"),
      e
    );
  };
};
