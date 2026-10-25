// webpack module 648
const __module = function (t, e, n) {
  var r = n(1694),
    i = n(4326),
    o = n(5112)("toStringTag"),
    s =
      "Arguments" ==
      i(
        (function () {
          return arguments;
        })(),
      );
  t.exports = r
    ? i
    : function (t) {
        var e, n, r;
        return void 0 === t
          ? "Undefined"
          : null === t
            ? "Null"
            : "string" ==
                typeof (n = (function (t, e) {
                  try {
                    return t[e];
                  } catch (t) {}
                })((e = Object(t)), o))
              ? n
              : s
                ? i(e)
                : "Object" == (r = i(e)) && "function" == typeof e.callee
                  ? "Arguments"
                  : r;
      };
};
