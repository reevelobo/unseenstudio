// webpack module 9843
const __module = function (t, e, n) {
  "use strict";
  var r = n(2109),
    i = n(7854),
    o = n(9781),
    s = n(3832),
    a = n(260),
    l = n(3331),
    u = n(5787),
    c = n(9114),
    h = n(8880),
    d = n(7466),
    p = n(7067),
    f = n(4590),
    m = n(7593),
    v = n(6656),
    g = n(648),
    _ = n(111),
    b = n(30),
    y = n(7674),
    x = n(8006).f,
    w = n(7321),
    S = n(2092).forEach,
    M = n(6340),
    T = n(3070),
    E = n(1236),
    A = n(9909),
    C = n(9587),
    P = A.get,
    R = A.set,
    L = T.f,
    k = E.f,
    O = Math.round,
    D = i.RangeError,
    I = l.ArrayBuffer,
    U = l.DataView,
    F = a.NATIVE_ARRAY_BUFFER_VIEWS,
    N = a.TYPED_ARRAY_TAG,
    B = a.TypedArray,
    V = a.TypedArrayPrototype,
    z = a.aTypedArrayConstructor,
    G = a.isTypedArray,
    H = "BYTES_PER_ELEMENT",
    j = "Wrong length",
    W = function (t, e) {
      for (var n = 0, r = e.length, i = new (z(t))(r); r > n; ) i[n] = e[n++];
      return i;
    },
    K = function (t, e) {
      L(t, e, {
        get: function () {
          return P(this)[e];
        },
      });
    },
    q = function (t) {
      var e;
      return t instanceof I || "ArrayBuffer" == (e = g(t)) || "SharedArrayBuffer" == e;
    },
    X = function (t, e) {
      return G(t) && "symbol" != typeof e && e in t && String(+e) == String(e);
    },
    Y = function (t, e) {
      return X(t, (e = m(e, !0))) ? c(2, t[e]) : k(t, e);
    },
    $ = function (t, e, n) {
      return !(X(t, (e = m(e, !0))) && _(n) && v(n, "value")) ||
        v(n, "get") ||
        v(n, "set") ||
        n.configurable ||
        (v(n, "writable") && !n.writable) ||
        (v(n, "enumerable") && !n.enumerable)
        ? L(t, e, n)
        : ((t[e] = n.value), t);
    };
  o
    ? (F ||
        ((E.f = Y),
        (T.f = $),
        K(V, "buffer"),
        K(V, "byteOffset"),
        K(V, "byteLength"),
        K(V, "length")),
      r(
        { target: "Object", stat: !0, forced: !F },
        { getOwnPropertyDescriptor: Y, defineProperty: $ },
      ),
      (t.exports = function (t, e, n) {
        var o = t.match(/\d+$/)[0] / 8,
          a = t + (n ? "Clamped" : "") + "Array",
          l = "get" + t,
          c = "set" + t,
          m = i[a],
          v = m,
          g = v && v.prototype,
          T = {},
          E = function (t, e) {
            L(t, e, {
              get: function () {
                return (function (t, e) {
                  var n = P(t);
                  return n.view[l](e * o + n.byteOffset, !0);
                })(this, e);
              },
              set: function (t) {
                return (function (t, e, r) {
                  var i = P(t);
                  n && (r = (r = O(r)) < 0 ? 0 : r > 255 ? 255 : 255 & r),
                    i.view[c](e * o + i.byteOffset, r, !0);
                })(this, e, t);
              },
              enumerable: !0,
            });
          };
        F
          ? s &&
            ((v = e(function (t, e, n, r) {
              return (
                u(t, v, a),
                C(
                  _(e)
                    ? q(e)
                      ? void 0 !== r
                        ? new m(e, f(n, o), r)
                        : void 0 !== n
                          ? new m(e, f(n, o))
                          : new m(e)
                      : G(e)
                        ? W(v, e)
                        : w.call(v, e)
                    : new m(p(e)),
                  t,
                  v,
                )
              );
            })),
            y && y(v, B),
            S(x(m), function (t) {
              t in v || h(v, t, m[t]);
            }),
            (v.prototype = g))
          : ((v = e(function (t, e, n, r) {
              u(t, v, a);
              var i,
                s,
                l,
                c = 0,
                h = 0;
              if (_(e)) {
                if (!q(e)) return G(e) ? W(v, e) : w.call(v, e);
                (i = e), (h = f(n, o));
                var m = e.byteLength;
                if (void 0 === r) {
                  if (m % o) throw D(j);
                  if ((s = m - h) < 0) throw D(j);
                } else if ((s = d(r) * o) + h > m) throw D(j);
                l = s / o;
              } else (l = p(e)), (i = new I((s = l * o)));
              for (
                R(t, { buffer: i, byteOffset: h, byteLength: s, length: l, view: new U(i) });
                c < l;

              )
                E(t, c++);
            })),
            y && y(v, B),
            (g = v.prototype = b(V))),
          g.constructor !== v && h(g, "constructor", v),
          N && h(g, N, a),
          (T[a] = v),
          r({ global: !0, forced: v != m, sham: !F }, T),
          H in v || h(v, H, o),
          H in g || h(g, H, o),
          M(a);
      }))
    : (t.exports = function () {});
};
