// webpack module 3832
const __module = function (t, e, n) {
  var r = n(7854),
    i = n(7293),
    o = n(7072),
    s = n(260).NATIVE_ARRAY_BUFFER_VIEWS,
    a = r.ArrayBuffer,
    l = r.Int8Array;
  t.exports =
    !s ||
    !i(function () {
      l(1);
    }) ||
    !i(function () {
      new l(-1);
    }) ||
    !o(function (t) {
      new l(), new l(null), new l(1.5), new l(t);
    }, !0) ||
    i(function () {
      return 1 !== new l(new a(2), 1, void 0).length;
    });
};
