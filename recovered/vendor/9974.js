// webpack module 9974
const __module = function (t, e, n) {
  var r = n(3099);
  t.exports = function (t, e, n) {
    if ((r(t), void 0 === e)) return t;
    switch (n) {
      case 0:
        return function () {
          return t.call(e);
        };
      case 1:
        return function (n) {
          return t.call(e, n);
        };
      case 2:
        return function (n, r) {
          return t.call(e, n, r);
        };
      case 3:
        return function (n, r, i) {
          return t.call(e, n, r, i);
        };
    }
    return function () {
      return t.apply(e, arguments);
    };
  };
};
