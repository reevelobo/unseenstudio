// webpack module 3070
const __module = function (t, e, n) {
  var r = n(9781),
    i = n(4664),
    o = n(9670),
    s = n(7593),
    a = Object.defineProperty;
  e.f = r
    ? a
    : function (t, e, n) {
        if ((o(t), (e = s(e, !0)), o(n), i))
          try {
            return a(t, e, n);
          } catch (t) {}
        if ("get" in n || "set" in n) throw TypeError("Accessors not supported");
        return "value" in n && (t[e] = n.value), t;
      };
};
