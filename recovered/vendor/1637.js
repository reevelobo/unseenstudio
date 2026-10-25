// webpack module 1637
const __module = function (t, e, n) {
  "use strict";
  n(6992);
  var r = n(2109),
    i = n(5005),
    o = n(590),
    s = n(1320),
    a = n(2248),
    l = n(8003),
    u = n(4994),
    c = n(9909),
    h = n(5787),
    d = n(6656),
    p = n(9974),
    f = n(648),
    m = n(9670),
    v = n(111),
    g = n(30),
    _ = n(9114),
    b = n(8554),
    y = n(1246),
    x = n(5112),
    w = i("fetch"),
    S = i("Headers"),
    M = x("iterator"),
    T = "URLSearchParams",
    E = "URLSearchParamsIterator",
    A = c.set,
    C = c.getterFor(T),
    P = c.getterFor(E),
    R = /\+/g,
    L = Array(4),
    k = function (t) {
      return L[t - 1] || (L[t - 1] = RegExp("((?:%[\\da-f]{2}){" + t + "})", "gi"));
    },
    O = function (t) {
      try {
        return decodeURIComponent(t);
      } catch (e) {
        return t;
      }
    },
    D = function (t) {
      var e = t.replace(R, " "),
        n = 4;
      try {
        return decodeURIComponent(e);
      } catch (t) {
        for (; n; ) e = e.replace(k(n--), O);
        return e;
      }
    },
    I = /[!'()~]|%20/g,
    U = { "!": "%21", "'": "%27", "(": "%28", ")": "%29", "~": "%7E", "%20": "+" },
    F = function (t) {
      return U[t];
    },
    N = function (t) {
      return encodeURIComponent(t).replace(I, F);
    },
    B = function (t, e) {
      if (e)
        for (var n, r, i = e.split("&"), o = 0; o < i.length; )
          (n = i[o++]).length &&
            ((r = n.split("=")), t.push({ key: D(r.shift()), value: D(r.join("=")) }));
    },
    V = function (t) {
      (this.entries.length = 0), B(this.entries, t);
    },
    z = function (t, e) {
      if (t < e) throw TypeError("Not enough arguments");
    },
    G = u(
      function (t, e) {
        A(this, { type: E, iterator: b(C(t).entries), kind: e });
      },
      "Iterator",
      function () {
        var t = P(this),
          e = t.kind,
          n = t.iterator.next(),
          r = n.value;
        return (
          n.done || (n.value = "keys" === e ? r.key : "values" === e ? r.value : [r.key, r.value]),
          n
        );
      },
    ),
    H = function () {
      h(this, H, T);
      var t,
        e,
        n,
        r,
        i,
        o,
        s,
        a,
        l,
        u = arguments.length > 0 ? arguments[0] : void 0,
        c = this,
        p = [];
      if (
        (A(c, { type: T, entries: p, updateURL: function () {}, updateSearchParams: V }),
        void 0 !== u)
      )
        if (v(u))
          if ("function" == typeof (t = y(u)))
            for (n = (e = t.call(u)).next; !(r = n.call(e)).done; ) {
              if (
                (s = (o = (i = b(m(r.value))).next).call(i)).done ||
                (a = o.call(i)).done ||
                !o.call(i).done
              )
                throw TypeError("Expected sequence with length 2");
              p.push({ key: s.value + "", value: a.value + "" });
            }
          else for (l in u) d(u, l) && p.push({ key: l, value: u[l] + "" });
        else B(p, "string" == typeof u ? ("?" === u.charAt(0) ? u.slice(1) : u) : u + "");
    },
    j = H.prototype;
  a(
    j,
    {
      append: function (t, e) {
        z(arguments.length, 2);
        var n = C(this);
        n.entries.push({ key: t + "", value: e + "" }), n.updateURL();
      },
      delete: function (t) {
        z(arguments.length, 1);
        for (var e = C(this), n = e.entries, r = t + "", i = 0; i < n.length; )
          n[i].key === r ? n.splice(i, 1) : i++;
        e.updateURL();
      },
      get: function (t) {
        z(arguments.length, 1);
        for (var e = C(this).entries, n = t + "", r = 0; r < e.length; r++)
          if (e[r].key === n) return e[r].value;
        return null;
      },
      getAll: function (t) {
        z(arguments.length, 1);
        for (var e = C(this).entries, n = t + "", r = [], i = 0; i < e.length; i++)
          e[i].key === n && r.push(e[i].value);
        return r;
      },
      has: function (t) {
        z(arguments.length, 1);
        for (var e = C(this).entries, n = t + "", r = 0; r < e.length; )
          if (e[r++].key === n) return !0;
        return !1;
      },
      set: function (t, e) {
        z(arguments.length, 1);
        for (
          var n, r = C(this), i = r.entries, o = !1, s = t + "", a = e + "", l = 0;
          l < i.length;
          l++
        )
          (n = i[l]).key === s && (o ? i.splice(l--, 1) : ((o = !0), (n.value = a)));
        o || i.push({ key: s, value: a }), r.updateURL();
      },
      sort: function () {
        var t,
          e,
          n,
          r = C(this),
          i = r.entries,
          o = i.slice();
        for (i.length = 0, n = 0; n < o.length; n++) {
          for (t = o[n], e = 0; e < n; e++)
            if (i[e].key > t.key) {
              i.splice(e, 0, t);
              break;
            }
          e === n && i.push(t);
        }
        r.updateURL();
      },
      forEach: function (t) {
        for (
          var e,
            n = C(this).entries,
            r = p(t, arguments.length > 1 ? arguments[1] : void 0, 3),
            i = 0;
          i < n.length;

        )
          r((e = n[i++]).value, e.key, this);
      },
      keys: function () {
        return new G(this, "keys");
      },
      values: function () {
        return new G(this, "values");
      },
      entries: function () {
        return new G(this, "entries");
      },
    },
    { enumerable: !0 },
  ),
    s(j, M, j.entries),
    s(
      j,
      "toString",
      function () {
        for (var t, e = C(this).entries, n = [], r = 0; r < e.length; )
          (t = e[r++]), n.push(N(t.key) + "=" + N(t.value));
        return n.join("&");
      },
      { enumerable: !0 },
    ),
    l(H, T),
    r({ global: !0, forced: !o }, { URLSearchParams: H }),
    o ||
      "function" != typeof w ||
      "function" != typeof S ||
      r(
        { global: !0, enumerable: !0, forced: !0 },
        {
          fetch: function (t) {
            var e,
              n,
              r,
              i = [t];
            return (
              arguments.length > 1 &&
                (v((e = arguments[1])) &&
                  ((n = e.body),
                  f(n) === T &&
                    ((r = e.headers ? new S(e.headers) : new S()).has("content-type") ||
                      r.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"),
                    (e = g(e, { body: _(0, String(n)), headers: _(0, r) })))),
                i.push(e)),
              w.apply(this, i)
            );
          },
        },
      ),
    (t.exports = { URLSearchParams: H, getState: C });
};
