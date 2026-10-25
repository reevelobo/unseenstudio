// webpack module 260
const __module = function (t, e, n) {
  "use strict";
  var r,
    i = n(4019),
    o = n(9781),
    s = n(7854),
    a = n(111),
    l = n(6656),
    u = n(648),
    c = n(8880),
    h = n(1320),
    d = n(3070).f,
    p = n(9518),
    f = n(7674),
    m = n(5112),
    v = n(9711),
    g = s.Int8Array,
    _ = g && g.prototype,
    b = s.Uint8ClampedArray,
    y = b && b.prototype,
    x = g && p(g),
    w = _ && p(_),
    S = Object.prototype,
    M = S.isPrototypeOf,
    T = m("toStringTag"),
    E = v("TYPED_ARRAY_TAG"),
    A = i && !!f && "Opera" !== u(s.opera),
    C = !1,
    P = {
      Int8Array: 1,
      Uint8Array: 1,
      Uint8ClampedArray: 1,
      Int16Array: 2,
      Uint16Array: 2,
      Int32Array: 4,
      Uint32Array: 4,
      Float32Array: 4,
      Float64Array: 8,
    },
    R = { BigInt64Array: 8, BigUint64Array: 8 },
    L = function (t) {
      if (!a(t)) return !1;
      var e = u(t);
      return l(P, e) || l(R, e);
    };
  for (r in P) s[r] || (A = !1);
  if (
    (!A || "function" != typeof x || x === Function.prototype) &&
    ((x = function () {
      throw TypeError("Incorrect invocation");
    }),
    A)
  )
    for (r in P) s[r] && f(s[r], x);
  if ((!A || !w || w === S) && ((w = x.prototype), A)) for (r in P) s[r] && f(s[r].prototype, w);
  if ((A && p(y) !== w && f(y, w), o && !l(w, T)))
    for (r in ((C = !0),
    d(w, T, {
      get: function () {
        return a(this) ? this[E] : void 0;
      },
    }),
    P))
      s[r] && c(s[r], E, r);
  t.exports = {
    NATIVE_ARRAY_BUFFER_VIEWS: A,
    TYPED_ARRAY_TAG: C && E,
    aTypedArray: function (t) {
      if (L(t)) return t;
      throw TypeError("Target is not a typed array");
    },
    aTypedArrayConstructor: function (t) {
      if (f) {
        if (M.call(x, t)) return t;
      } else
        for (var e in P)
          if (l(P, r)) {
            var n = s[e];
            if (n && (t === n || M.call(n, t))) return t;
          }
      throw TypeError("Target is not a typed array constructor");
    },
    exportTypedArrayMethod: function (t, e, n) {
      if (o) {
        if (n)
          for (var r in P) {
            var i = s[r];
            if (i && l(i.prototype, t))
              try {
                delete i.prototype[t];
              } catch (t) {}
          }
        (w[t] && !n) || h(w, t, n ? e : (A && _[t]) || e);
      }
    },
    exportTypedArrayStaticMethod: function (t, e, n) {
      var r, i;
      if (o) {
        if (f) {
          if (n)
            for (r in P)
              if ((i = s[r]) && l(i, t))
                try {
                  delete i[t];
                } catch (t) {}
          if (x[t] && !n) return;
          try {
            return h(x, t, n ? e : (A && x[t]) || e);
          } catch (t) {}
        }
        for (r in P) !(i = s[r]) || (i[t] && !n) || h(i, t, e);
      }
    },
    isView: function (t) {
      if (!a(t)) return !1;
      var e = u(t);
      return "DataView" === e || l(P, e) || l(R, e);
    },
    isTypedArray: L,
    TypedArray: x,
    TypedArrayPrototype: w,
  };
};
