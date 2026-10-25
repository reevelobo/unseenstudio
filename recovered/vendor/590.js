// webpack module 590
const __module = function (t, e, n) {
  var r = n(7293),
    i = n(5112),
    o = n(1913),
    s = i("iterator");
  t.exports = !r(function () {
    var t = new URL("b?a=1&b=2&c=3", "http://a"),
      e = t.searchParams,
      n = "";
    return (
      (t.pathname = "c%20d"),
      e.forEach(function (t, r) {
        e.delete("b"), (n += r + t);
      }),
      (o && !t.toJSON) ||
        !e.sort ||
        "http://a/c%20d?a=1&c=3" !== t.href ||
        "3" !== e.get("c") ||
        "a=1" !== String(new URLSearchParams("?a=1")) ||
        !e[s] ||
        "a" !== new URL("https://a@b").username ||
        "b" !== new URLSearchParams(new URLSearchParams("a=b")).get("a") ||
        "xn--e1aybc" !== new URL("http://тест").host ||
        "#%D0%B1" !== new URL("http://a#б").hash ||
        "a1c3" !== n ||
        "x" !== new URL("http://x", void 0).host
    );
  });
};
