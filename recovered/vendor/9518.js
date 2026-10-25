// webpack module 9518
const __module = function (t, e, n) {
  var r = n(6656),
    i = n(7908),
    o = n(6200),
    s = n(8544),
    a = o("IE_PROTO"),
    l = Object.prototype;
  t.exports = s
    ? Object.getPrototypeOf
    : function (t) {
        return (
          (t = i(t)),
          r(t, a)
            ? t[a]
            : "function" == typeof t.constructor && t instanceof t.constructor
              ? t.constructor.prototype
              : t instanceof Object
                ? l
                : null
        );
      };
};
