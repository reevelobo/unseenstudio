// webpack module 7674
const __module = function (t, e, n) {
  var r = n(9670),
    i = n(6077);
  t.exports =
    Object.setPrototypeOf ||
    ("__proto__" in {}
      ? (function () {
          var t,
            e = !1,
            n = {};
          try {
            (t = Object.getOwnPropertyDescriptor(Object.prototype, "__proto__").set).call(n, []),
              (e = n instanceof Array);
          } catch (t) {}
          return function (n, o) {
            return r(n), i(o), e ? t.call(n, o) : (n.__proto__ = o), n;
          };
        })()
      : void 0);
};
