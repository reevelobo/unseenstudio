// webpack module 3331
const __module = function (t, e, n) {
  "use strict";
  var r = n(7854),
    i = n(9781),
    o = n(4019),
    s = n(8880),
    a = n(2248),
    l = n(7293),
    u = n(5787),
    c = n(9958),
    h = n(7466),
    d = n(7067),
    p = n(1179),
    f = n(9518),
    m = n(7674),
    v = n(8006).f,
    g = n(3070).f,
    _ = n(1285),
    b = n(8003),
    y = n(9909),
    x = y.get,
    w = y.set,
    S = "ArrayBuffer",
    M = "DataView",
    T = "Wrong index",
    E = r.ArrayBuffer,
    A = E,
    C = r.DataView,
    P = C && C.prototype,
    R = Object.prototype,
    L = r.RangeError,
    k = p.pack,
    O = p.unpack,
    D = function (t) {
      return [255 & t];
    },
    I = function (t) {
      return [255 & t, (t >> 8) & 255];
    },
    U = function (t) {
      return [255 & t, (t >> 8) & 255, (t >> 16) & 255, (t >> 24) & 255];
    },
    F = function (t) {
      return (t[3] << 24) | (t[2] << 16) | (t[1] << 8) | t[0];
    },
    N = function (t) {
      return k(t, 23, 4);
    },
    B = function (t) {
      return k(t, 52, 8);
    },
    V = function (t, e) {
      g(t.prototype, e, {
        get: function () {
          return x(this)[e];
        },
      });
    },
    z = function (t, e, n, r) {
      var i = d(n),
        o = x(t);
      if (i + e > o.byteLength) throw L(T);
      var s = x(o.buffer).bytes,
        a = i + o.byteOffset,
        l = s.slice(a, a + e);
      return r ? l : l.reverse();
    },
    G = function (t, e, n, r, i, o) {
      var s = d(n),
        a = x(t);
      if (s + e > a.byteLength) throw L(T);
      for (var l = x(a.buffer).bytes, u = s + a.byteOffset, c = r(+i), h = 0; h < e; h++)
        l[u + h] = c[o ? h : e - h - 1];
    };
  if (o) {
    if (
      !l(function () {
        E(1);
      }) ||
      !l(function () {
        new E(-1);
      }) ||
      l(function () {
        return new E(), new E(1.5), new E(NaN), E.name != S;
      })
    ) {
      for (
        var H,
          j = ((A = function (t) {
            return u(this, A), new E(d(t));
          }).prototype = E.prototype),
          W = v(E),
          K = 0;
        W.length > K;

      )
        (H = W[K++]) in A || s(A, H, E[H]);
      j.constructor = A;
    }
    m && f(P) !== R && m(P, R);
    var q = new C(new A(2)),
      X = P.setInt8;
    q.setInt8(0, 2147483648),
      q.setInt8(1, 2147483649),
      (!q.getInt8(0) && q.getInt8(1)) ||
        a(
          P,
          {
            setInt8: function (t, e) {
              X.call(this, t, (e << 24) >> 24);
            },
            setUint8: function (t, e) {
              X.call(this, t, (e << 24) >> 24);
            },
          },
          { unsafe: !0 },
        );
  } else
    (A = function (t) {
      u(this, A, S);
      var e = d(t);
      w(this, { bytes: _.call(new Array(e), 0), byteLength: e }), i || (this.byteLength = e);
    }),
      (C = function (t, e, n) {
        u(this, C, M), u(t, A, M);
        var r = x(t).byteLength,
          o = c(e);
        if (o < 0 || o > r) throw L("Wrong offset");
        if (o + (n = void 0 === n ? r - o : h(n)) > r) throw L("Wrong length");
        w(this, { buffer: t, byteLength: n, byteOffset: o }),
          i || ((this.buffer = t), (this.byteLength = n), (this.byteOffset = o));
      }),
      i && (V(A, "byteLength"), V(C, "buffer"), V(C, "byteLength"), V(C, "byteOffset")),
      a(C.prototype, {
        getInt8: function (t) {
          return (z(this, 1, t)[0] << 24) >> 24;
        },
        getUint8: function (t) {
          return z(this, 1, t)[0];
        },
        getInt16: function (t) {
          var e = z(this, 2, t, arguments.length > 1 ? arguments[1] : void 0);
          return (((e[1] << 8) | e[0]) << 16) >> 16;
        },
        getUint16: function (t) {
          var e = z(this, 2, t, arguments.length > 1 ? arguments[1] : void 0);
          return (e[1] << 8) | e[0];
        },
        getInt32: function (t) {
          return F(z(this, 4, t, arguments.length > 1 ? arguments[1] : void 0));
        },
        getUint32: function (t) {
          return F(z(this, 4, t, arguments.length > 1 ? arguments[1] : void 0)) >>> 0;
        },
        getFloat32: function (t) {
          return O(z(this, 4, t, arguments.length > 1 ? arguments[1] : void 0), 23);
        },
        getFloat64: function (t) {
          return O(z(this, 8, t, arguments.length > 1 ? arguments[1] : void 0), 52);
        },
        setInt8: function (t, e) {
          G(this, 1, t, D, e);
        },
        setUint8: function (t, e) {
          G(this, 1, t, D, e);
        },
        setInt16: function (t, e) {
          G(this, 2, t, I, e, arguments.length > 2 ? arguments[2] : void 0);
        },
        setUint16: function (t, e) {
          G(this, 2, t, I, e, arguments.length > 2 ? arguments[2] : void 0);
        },
        setInt32: function (t, e) {
          G(this, 4, t, U, e, arguments.length > 2 ? arguments[2] : void 0);
        },
        setUint32: function (t, e) {
          G(this, 4, t, U, e, arguments.length > 2 ? arguments[2] : void 0);
        },
        setFloat32: function (t, e) {
          G(this, 4, t, N, e, arguments.length > 2 ? arguments[2] : void 0);
        },
        setFloat64: function (t, e) {
          G(this, 8, t, B, e, arguments.length > 2 ? arguments[2] : void 0);
        },
      });
  b(A, S), b(C, M), (t.exports = { ArrayBuffer: A, DataView: C });
};
