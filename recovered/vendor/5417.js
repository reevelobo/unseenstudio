// webpack module 5417
const __module = function (t, e, n) {
  var r = n(111),
    i = n(3157),
    o = n(5112)("species");
  t.exports = function (t, e) {
    var n;
    return (
      i(t) &&
        ("function" != typeof (n = t.constructor) || (n !== Array && !i(n.prototype))
          ? r(n) && null === (n = n[o]) && (n = void 0)
          : (n = void 0)),
      new (void 0 === n ? Array : n)(0 === e ? 0 : e)
    );
  };
};
