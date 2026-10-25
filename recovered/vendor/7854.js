// webpack module 7854
const __module = function (t, e, n) {
  var r = function (t) {
    return t && t.Math == Math && t;
  };
  t.exports =
    r("object" == typeof globalThis && globalThis) ||
    r("object" == typeof window && window) ||
    r("object" == typeof self && self) ||
    r("object" == typeof n.g && n.g) ||
    (function () {
      return this;
    })() ||
    Function("return this")();
};
