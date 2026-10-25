// webpack module 654
const __module = function (t, e, n) {
  "use strict";
  var r = n(2109),
    i = n(4994),
    o = n(9518),
    s = n(7674),
    a = n(8003),
    l = n(8880),
    u = n(1320),
    c = n(5112),
    h = n(1913),
    d = n(7497),
    p = n(3383),
    f = p.IteratorPrototype,
    m = p.BUGGY_SAFARI_ITERATORS,
    v = c("iterator"),
    g = "keys",
    _ = "values",
    b = "entries",
    y = function () {
      return this;
    };
  t.exports = function (t, e, n, c, p, x, w) {
    i(n, e, c);
    var S,
      M,
      T,
      E = function (t) {
        if (t === p && L) return L;
        if (!m && t in P) return P[t];
        switch (t) {
          case g:
          case _:
          case b:
            return function () {
              return new n(this, t);
            };
        }
        return function () {
          return new n(this);
        };
      },
      A = e + " Iterator",
      C = !1,
      P = t.prototype,
      R = P[v] || P["@@iterator"] || (p && P[p]),
      L = (!m && R) || E(p),
      k = ("Array" == e && P.entries) || R;
    if (
      (k &&
        ((S = o(k.call(new t()))),
        f !== Object.prototype &&
          S.next &&
          (h || o(S) === f || (s ? s(S, f) : "function" != typeof S[v] && l(S, v, y)),
          a(S, A, !0, !0),
          h && (d[A] = y))),
      p == _ &&
        R &&
        R.name !== _ &&
        ((C = !0),
        (L = function () {
          return R.call(this);
        })),
      (h && !w) || P[v] === L || l(P, v, L),
      (d[e] = L),
      p)
    )
      if (((M = { values: E(_), keys: x ? L : E(g), entries: E(b) }), w))
        for (T in M) (m || C || !(T in P)) && u(P, T, M[T]);
      else r({ target: e, proto: !0, forced: m || C }, M);
    return M;
  };
};
