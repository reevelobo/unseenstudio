// webpack module 5500
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    Wj: function () {
      return zl;
    },
  });
  var r =
    "undefined" != typeof globalThis
      ? globalThis
      : "undefined" != typeof window
        ? window
        : void 0 !== n.g
          ? n.g
          : "undefined" != typeof self
            ? self
            : {};
  function i(t, e) {
    return t((e = { exports: {} }), e.exports), e.exports;
  }
  var o,
    s,
    a,
    l = function (t) {
      return t && t.Math == Math && t;
    },
    u =
      l("object" == typeof globalThis && globalThis) ||
      l("object" == typeof window && window) ||
      l("object" == typeof self && self) ||
      l("object" == typeof r && r) ||
      Function("return this")(),
    c = function (t) {
      try {
        return !!t();
      } catch (t) {
        return !0;
      }
    },
    h = !c(function () {
      return (
        7 !=
        Object.defineProperty({}, "a", {
          get: function () {
            return 7;
          },
        }).a
      );
    }),
    d = {}.propertyIsEnumerable,
    p = Object.getOwnPropertyDescriptor,
    f = {
      f:
        p && !d.call({ 1: 2 }, 1)
          ? function (t) {
              var e = p(this, t);
              return !!e && e.enumerable;
            }
          : d,
    },
    m = function (t, e) {
      return { enumerable: !(1 & t), configurable: !(2 & t), writable: !(4 & t), value: e };
    },
    v = {}.toString,
    g = function (t) {
      return v.call(t).slice(8, -1);
    },
    _ = "".split,
    b = c(function () {
      return !Object("z").propertyIsEnumerable(0);
    })
      ? function (t) {
          return "String" == g(t) ? _.call(t, "") : Object(t);
        }
      : Object,
    y = function (t) {
      if (null == t) throw TypeError("Can't call method on " + t);
      return t;
    },
    x = function (t) {
      return b(y(t));
    },
    w = function (t) {
      return "object" == typeof t ? null !== t : "function" == typeof t;
    },
    S = function (t, e) {
      if (!w(t)) return t;
      var n, r;
      if (e && "function" == typeof (n = t.toString) && !w((r = n.call(t)))) return r;
      if ("function" == typeof (n = t.valueOf) && !w((r = n.call(t)))) return r;
      if (!e && "function" == typeof (n = t.toString) && !w((r = n.call(t)))) return r;
      throw TypeError("Can't convert object to primitive value");
    },
    M = {}.hasOwnProperty,
    T = function (t, e) {
      return M.call(t, e);
    },
    E = u.document,
    A = w(E) && w(E.createElement),
    C = function (t) {
      return A ? E.createElement(t) : {};
    },
    P =
      !h &&
      !c(function () {
        return (
          7 !=
          Object.defineProperty(C("div"), "a", {
            get: function () {
              return 7;
            },
          }).a
        );
      }),
    R = Object.getOwnPropertyDescriptor,
    L = {
      f: h
        ? R
        : function (t, e) {
            if (((t = x(t)), (e = S(e, !0)), P))
              try {
                return R(t, e);
              } catch (t) {}
            if (T(t, e)) return m(!f.f.call(t, e), t[e]);
          },
    },
    k = function (t) {
      if (!w(t)) throw TypeError(String(t) + " is not an object");
      return t;
    },
    O = Object.defineProperty,
    D = {
      f: h
        ? O
        : function (t, e, n) {
            if ((k(t), (e = S(e, !0)), k(n), P))
              try {
                return O(t, e, n);
              } catch (t) {}
            if ("get" in n || "set" in n) throw TypeError("Accessors not supported");
            return "value" in n && (t[e] = n.value), t;
          },
    },
    I = h
      ? function (t, e, n) {
          return D.f(t, e, m(1, n));
        }
      : function (t, e, n) {
          return (t[e] = n), t;
        },
    U = function (t, e) {
      try {
        I(u, t, e);
      } catch (n) {
        u[t] = e;
      }
      return e;
    },
    F = "__core-js_shared__",
    N = u[F] || U(F, {}),
    B = i(function (t) {
      (t.exports = function (t, e) {
        return N[t] || (N[t] = void 0 !== e ? e : {});
      })("versions", []).push({
        version: "3.3.6",
        mode: "global",
        copyright: "© 2019 Denis Pushkarev (zloirock.ru)",
      });
    }),
    V = B("native-function-to-string", Function.toString),
    z = u.WeakMap,
    G = "function" == typeof z && /native code/.test(V.call(z)),
    H = 0,
    j = Math.random(),
    W = function (t) {
      return "Symbol(" + String(void 0 === t ? "" : t) + ")_" + (++H + j).toString(36);
    },
    K = B("keys"),
    q = function (t) {
      return K[t] || (K[t] = W(t));
    },
    X = {},
    Y = u.WeakMap;
  if (G) {
    var $ = new Y(),
      Z = $.get,
      J = $.has,
      Q = $.set;
    (o = function (t, e) {
      return Q.call($, t, e), e;
    }),
      (s = function (t) {
        return Z.call($, t) || {};
      }),
      (a = function (t) {
        return J.call($, t);
      });
  } else {
    var tt = q("state");
    (X[tt] = !0),
      (o = function (t, e) {
        return I(t, tt, e), e;
      }),
      (s = function (t) {
        return T(t, tt) ? t[tt] : {};
      }),
      (a = function (t) {
        return T(t, tt);
      });
  }
  var et,
    nt,
    rt = {
      set: o,
      get: s,
      has: a,
      enforce: function (t) {
        return a(t) ? s(t) : o(t, {});
      },
      getterFor: function (t) {
        return function (e) {
          var n;
          if (!w(e) || (n = s(e)).type !== t)
            throw TypeError("Incompatible receiver, " + t + " required");
          return n;
        };
      },
    },
    it = i(function (t) {
      var e = rt.get,
        n = rt.enforce,
        r = String(V).split("toString");
      B("inspectSource", function (t) {
        return V.call(t);
      }),
        (t.exports = function (t, e, i, o) {
          var s = !!o && !!o.unsafe,
            a = !!o && !!o.enumerable,
            l = !!o && !!o.noTargetGet;
          "function" == typeof i &&
            ("string" != typeof e || T(i, "name") || I(i, "name", e),
            (n(i).source = r.join("string" == typeof e ? e : ""))),
            t !== u
              ? (s ? !l && t[e] && (a = !0) : delete t[e], a ? (t[e] = i) : I(t, e, i))
              : a
                ? (t[e] = i)
                : U(e, i);
        })(Function.prototype, "toString", function () {
          return ("function" == typeof this && e(this).source) || V.call(this);
        });
    }),
    ot = u,
    st = function (t) {
      return "function" == typeof t ? t : void 0;
    },
    at = function (t, e) {
      return arguments.length < 2
        ? st(ot[t]) || st(u[t])
        : (ot[t] && ot[t][e]) || (u[t] && u[t][e]);
    },
    lt = Math.ceil,
    ut = Math.floor,
    ct = function (t) {
      return isNaN((t = +t)) ? 0 : (t > 0 ? ut : lt)(t);
    },
    ht = Math.min,
    dt = function (t) {
      return t > 0 ? ht(ct(t), 9007199254740991) : 0;
    },
    pt = Math.max,
    ft = Math.min,
    mt = function (t, e) {
      var n = ct(t);
      return n < 0 ? pt(n + e, 0) : ft(n, e);
    },
    vt = function (t) {
      return function (e, n, r) {
        var i,
          o = x(e),
          s = dt(o.length),
          a = mt(r, s);
        if (t && n != n) {
          for (; s > a; ) if ((i = o[a++]) != i) return !0;
        } else for (; s > a; a++) if ((t || a in o) && o[a] === n) return t || a || 0;
        return !t && -1;
      };
    },
    gt = { includes: vt(!0), indexOf: vt(!1) },
    _t = gt.indexOf,
    bt = function (t, e) {
      var n,
        r = x(t),
        i = 0,
        o = [];
      for (n in r) !T(X, n) && T(r, n) && o.push(n);
      for (; e.length > i; ) T(r, (n = e[i++])) && (~_t(o, n) || o.push(n));
      return o;
    },
    yt = [
      "constructor",
      "hasOwnProperty",
      "isPrototypeOf",
      "propertyIsEnumerable",
      "toLocaleString",
      "toString",
      "valueOf",
    ],
    xt = yt.concat("length", "prototype"),
    wt = {
      f:
        Object.getOwnPropertyNames ||
        function (t) {
          return bt(t, xt);
        },
    },
    St = { f: Object.getOwnPropertySymbols },
    Mt =
      at("Reflect", "ownKeys") ||
      function (t) {
        var e = wt.f(k(t)),
          n = St.f;
        return n ? e.concat(n(t)) : e;
      },
    Tt = function (t, e) {
      for (var n = Mt(e), r = D.f, i = L.f, o = 0; o < n.length; o++) {
        var s = n[o];
        T(t, s) || r(t, s, i(e, s));
      }
    },
    Et = /#|\.prototype\./,
    At = function (t, e) {
      var n = Pt[Ct(t)];
      return n == Lt || (n != Rt && ("function" == typeof e ? c(e) : !!e));
    },
    Ct = (At.normalize = function (t) {
      return String(t).replace(Et, ".").toLowerCase();
    }),
    Pt = (At.data = {}),
    Rt = (At.NATIVE = "N"),
    Lt = (At.POLYFILL = "P"),
    kt = At,
    Ot = L.f,
    Dt = function (t, e) {
      var n,
        r,
        i,
        o,
        s,
        a = t.target,
        l = t.global,
        c = t.stat;
      if ((n = l ? u : c ? u[a] || U(a, {}) : (u[a] || {}).prototype))
        for (r in e) {
          if (
            ((o = e[r]),
            (i = t.noTargetGet ? (s = Ot(n, r)) && s.value : n[r]),
            !kt(l ? r : a + (c ? "." : "#") + r, t.forced) && void 0 !== i)
          ) {
            if (typeof o == typeof i) continue;
            Tt(o, i);
          }
          (t.sham || (i && i.sham)) && I(o, "sham", !0), it(n, r, o, t);
        }
    },
    It =
      Array.isArray ||
      function (t) {
        return "Array" == g(t);
      },
    Ut = function (t, e, n) {
      var r = S(e);
      r in t ? D.f(t, r, m(0, n)) : (t[r] = n);
    },
    Ft =
      !!Object.getOwnPropertySymbols &&
      !c(function () {
        return !String(Symbol());
      }),
    Nt = u.Symbol,
    Bt = B("wks"),
    Vt = function (t) {
      return Bt[t] || (Bt[t] = (Ft && Nt[t]) || (Ft ? Nt : W)("Symbol." + t));
    },
    zt = at("navigator", "userAgent") || "",
    Gt = u.process,
    Ht = Gt && Gt.versions,
    jt = Ht && Ht.v8;
  jt
    ? (nt = (et = jt.split("."))[0] + et[1])
    : zt &&
      (!(et = zt.match(/Edge\/(\d+)/)) || et[1] >= 74) &&
      (et = zt.match(/Chrome\/(\d+)/)) &&
      (nt = et[1]);
  var Wt = nt && +nt,
    Kt = Vt("species"),
    qt = function (t) {
      return (
        Wt >= 51 ||
        !c(function () {
          var e = [];
          return (
            ((e.constructor = {})[Kt] = function () {
              return { foo: 1 };
            }),
            1 !== e[t](Boolean).foo
          );
        })
      );
    },
    Xt = Vt("species"),
    Yt = [].slice,
    $t = Math.max;
  Dt(
    { target: "Array", proto: !0, forced: !qt("slice") },
    {
      slice: function (t, e) {
        var n,
          r,
          i,
          o = x(this),
          s = dt(o.length),
          a = mt(t, s),
          l = mt(void 0 === e ? s : e, s);
        if (
          It(o) &&
          ("function" != typeof (n = o.constructor) || (n !== Array && !It(n.prototype))
            ? w(n) && null === (n = n[Xt]) && (n = void 0)
            : (n = void 0),
          n === Array || void 0 === n)
        )
          return Yt.call(o, a, l);
        for (r = new (void 0 === n ? Array : n)($t(l - a, 0)), i = 0; a < l; a++, i++)
          a in o && Ut(r, i, o[a]);
        return (r.length = i), r;
      },
    },
  );
  var Zt = D.f,
    Jt = Function.prototype,
    Qt = Jt.toString,
    te = /^\s*function ([^ (]*)/,
    ee = "name";
  h &&
    !(ee in Jt) &&
    Zt(Jt, ee, {
      configurable: !0,
      get: function () {
        try {
          return Qt.call(this).match(te)[1];
        } catch (t) {
          return "";
        }
      },
    });
  var ne = wt.f,
    re = {}.toString,
    ie =
      "object" == typeof window && window && Object.getOwnPropertyNames
        ? Object.getOwnPropertyNames(window)
        : [],
    oe = {
      f: function (t) {
        return ie && "[object Window]" == re.call(t)
          ? (function (t) {
              try {
                return ne(t);
              } catch (t) {
                return ie.slice();
              }
            })(t)
          : ne(x(t));
      },
    },
    se = oe.f,
    ae = c(function () {
      return !Object.getOwnPropertyNames(1);
    });
  function le(t) {
    return (
      (le =
        "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
          ? function (t) {
              return typeof t;
            }
          : function (t) {
              return t &&
                "function" == typeof Symbol &&
                t.constructor === Symbol &&
                t !== Symbol.prototype
                ? "symbol"
                : typeof t;
            }),
      le(t)
    );
  }
  function ue(t) {
    return (
      (ue =
        "function" == typeof Symbol && "symbol" === le(Symbol.iterator)
          ? function (t) {
              return le(t);
            }
          : function (t) {
              return t &&
                "function" == typeof Symbol &&
                t.constructor === Symbol &&
                t !== Symbol.prototype
                ? "symbol"
                : le(t);
            }),
      ue(t)
    );
  }
  Dt({ target: "Object", stat: !0, forced: ae }, { getOwnPropertyNames: se });
  var ce = function (t) {
      return Object(y(t));
    },
    he =
      Object.keys ||
      function (t) {
        return bt(t, yt);
      },
    de = h
      ? Object.defineProperties
      : function (t, e) {
          k(t);
          for (var n, r = he(e), i = r.length, o = 0; i > o; ) D.f(t, (n = r[o++]), e[n]);
          return t;
        },
    pe = at("document", "documentElement"),
    fe = q("IE_PROTO"),
    me = function () {},
    ve = function () {
      var t,
        e = C("iframe"),
        n = yt.length;
      for (
        e.style.display = "none",
          pe.appendChild(e),
          e.src = String("javascript:"),
          (t = e.contentWindow.document).open(),
          t.write("<script>document.F=Object<\/script>"),
          t.close(),
          ve = t.F;
        n--;

      )
        delete ve.prototype[yt[n]];
      return ve();
    },
    ge =
      Object.create ||
      function (t, e) {
        var n;
        return (
          null !== t
            ? ((me.prototype = k(t)), (n = new me()), (me.prototype = null), (n[fe] = t))
            : (n = ve()),
          void 0 === e ? n : de(n, e)
        );
      };
  X[fe] = !0;
  var _e = { f: Vt },
    be = D.f,
    ye = function (t) {
      var e = ot.Symbol || (ot.Symbol = {});
      T(e, t) || be(e, t, { value: _e.f(t) });
    },
    xe = D.f,
    we = Vt("toStringTag"),
    Se = function (t, e, n) {
      t && !T((t = n ? t : t.prototype), we) && xe(t, we, { configurable: !0, value: e });
    },
    Me = function (t) {
      if ("function" != typeof t) throw TypeError(String(t) + " is not a function");
      return t;
    },
    Te = function (t, e, n) {
      if ((Me(t), void 0 === e)) return t;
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
    },
    Ee = Vt("species"),
    Ae = function (t, e) {
      var n;
      return (
        It(t) &&
          ("function" != typeof (n = t.constructor) || (n !== Array && !It(n.prototype))
            ? w(n) && null === (n = n[Ee]) && (n = void 0)
            : (n = void 0)),
        new (void 0 === n ? Array : n)(0 === e ? 0 : e)
      );
    },
    Ce = [].push,
    Pe = function (t) {
      var e = 1 == t,
        n = 2 == t,
        r = 3 == t,
        i = 4 == t,
        o = 6 == t,
        s = 5 == t || o;
      return function (a, l, u, c) {
        for (
          var h,
            d,
            p = ce(a),
            f = b(p),
            m = Te(l, u, 3),
            v = dt(f.length),
            g = 0,
            _ = c || Ae,
            y = e ? _(a, v) : n ? _(a, 0) : void 0;
          v > g;
          g++
        )
          if ((s || g in f) && ((d = m((h = f[g]), g, p)), t))
            if (e) y[g] = d;
            else if (d)
              switch (t) {
                case 3:
                  return !0;
                case 5:
                  return h;
                case 6:
                  return g;
                case 2:
                  Ce.call(y, h);
              }
            else if (i) return !1;
        return o ? -1 : r || i ? i : y;
      };
    },
    Re = {
      forEach: Pe(0),
      map: Pe(1),
      filter: Pe(2),
      some: Pe(3),
      every: Pe(4),
      find: Pe(5),
      findIndex: Pe(6),
    },
    Le = Re.forEach,
    ke = q("hidden"),
    Oe = "Symbol",
    De = Vt("toPrimitive"),
    Ie = rt.set,
    Ue = rt.getterFor(Oe),
    Fe = Object.prototype,
    Ne = u.Symbol,
    Be = u.JSON,
    Ve = Be && Be.stringify,
    ze = L.f,
    Ge = D.f,
    He = oe.f,
    je = f.f,
    We = B("symbols"),
    Ke = B("op-symbols"),
    qe = B("string-to-symbol-registry"),
    Xe = B("symbol-to-string-registry"),
    Ye = B("wks"),
    $e = u.QObject,
    Ze = !$e || !$e.prototype || !$e.prototype.findChild,
    Je =
      h &&
      c(function () {
        return (
          7 !=
          ge(
            Ge({}, "a", {
              get: function () {
                return Ge(this, "a", { value: 7 }).a;
              },
            }),
          ).a
        );
      })
        ? function (t, e, n) {
            var r = ze(Fe, e);
            r && delete Fe[e], Ge(t, e, n), r && t !== Fe && Ge(Fe, e, r);
          }
        : Ge,
    Qe = function (t, e) {
      var n = (We[t] = ge(Ne.prototype));
      return Ie(n, { type: Oe, tag: t, description: e }), h || (n.description = e), n;
    },
    tn =
      Ft && "symbol" == typeof Ne.iterator
        ? function (t) {
            return "symbol" == typeof t;
          }
        : function (t) {
            return Object(t) instanceof Ne;
          },
    en = function (t, e, n) {
      t === Fe && en(Ke, e, n), k(t);
      var r = S(e, !0);
      return (
        k(n),
        T(We, r)
          ? (n.enumerable
              ? (T(t, ke) && t[ke][r] && (t[ke][r] = !1), (n = ge(n, { enumerable: m(0, !1) })))
              : (T(t, ke) || Ge(t, ke, m(1, {})), (t[ke][r] = !0)),
            Je(t, r, n))
          : Ge(t, r, n)
      );
    },
    nn = function (t, e) {
      k(t);
      var n = x(e),
        r = he(n).concat(an(n));
      return (
        Le(r, function (e) {
          (h && !rn.call(n, e)) || en(t, e, n[e]);
        }),
        t
      );
    },
    rn = function (t) {
      var e = S(t, !0),
        n = je.call(this, e);
      return (
        !(this === Fe && T(We, e) && !T(Ke, e)) &&
        (!(n || !T(this, e) || !T(We, e) || (T(this, ke) && this[ke][e])) || n)
      );
    },
    on = function (t, e) {
      var n = x(t),
        r = S(e, !0);
      if (n !== Fe || !T(We, r) || T(Ke, r)) {
        var i = ze(n, r);
        return !i || !T(We, r) || (T(n, ke) && n[ke][r]) || (i.enumerable = !0), i;
      }
    },
    sn = function (t) {
      var e = He(x(t)),
        n = [];
      return (
        Le(e, function (t) {
          T(We, t) || T(X, t) || n.push(t);
        }),
        n
      );
    },
    an = function (t) {
      var e = t === Fe,
        n = He(e ? Ke : x(t)),
        r = [];
      return (
        Le(n, function (t) {
          !T(We, t) || (e && !T(Fe, t)) || r.push(We[t]);
        }),
        r
      );
    };
  Ft ||
    ((Ne = function () {
      if (this instanceof Ne) throw TypeError("Symbol is not a constructor");
      var t = arguments.length && void 0 !== arguments[0] ? String(arguments[0]) : void 0,
        e = W(t),
        n = function (t) {
          this === Fe && n.call(Ke, t),
            T(this, ke) && T(this[ke], e) && (this[ke][e] = !1),
            Je(this, e, m(1, t));
        };
      return h && Ze && Je(Fe, e, { configurable: !0, set: n }), Qe(e, t);
    }),
    it(Ne.prototype, "toString", function () {
      return Ue(this).tag;
    }),
    (f.f = rn),
    (D.f = en),
    (L.f = on),
    (wt.f = oe.f = sn),
    (St.f = an),
    h &&
      (Ge(Ne.prototype, "description", {
        configurable: !0,
        get: function () {
          return Ue(this).description;
        },
      }),
      it(Fe, "propertyIsEnumerable", rn, { unsafe: !0 })),
    (_e.f = function (t) {
      return Qe(Vt(t), t);
    })),
    Dt({ global: !0, wrap: !0, forced: !Ft, sham: !Ft }, { Symbol: Ne }),
    Le(he(Ye), function (t) {
      ye(t);
    }),
    Dt(
      { target: Oe, stat: !0, forced: !Ft },
      {
        for: function (t) {
          var e = String(t);
          if (T(qe, e)) return qe[e];
          var n = Ne(e);
          return (qe[e] = n), (Xe[n] = e), n;
        },
        keyFor: function (t) {
          if (!tn(t)) throw TypeError(t + " is not a symbol");
          if (T(Xe, t)) return Xe[t];
        },
        useSetter: function () {
          Ze = !0;
        },
        useSimple: function () {
          Ze = !1;
        },
      },
    ),
    Dt(
      { target: "Object", stat: !0, forced: !Ft, sham: !h },
      {
        create: function (t, e) {
          return void 0 === e ? ge(t) : nn(ge(t), e);
        },
        defineProperty: en,
        defineProperties: nn,
        getOwnPropertyDescriptor: on,
      },
    ),
    Dt(
      { target: "Object", stat: !0, forced: !Ft },
      { getOwnPropertyNames: sn, getOwnPropertySymbols: an },
    ),
    Dt(
      {
        target: "Object",
        stat: !0,
        forced: c(function () {
          St.f(1);
        }),
      },
      {
        getOwnPropertySymbols: function (t) {
          return St.f(ce(t));
        },
      },
    ),
    Be &&
      Dt(
        {
          target: "JSON",
          stat: !0,
          forced:
            !Ft ||
            c(function () {
              var t = Ne();
              return "[null]" != Ve([t]) || "{}" != Ve({ a: t }) || "{}" != Ve(Object(t));
            }),
        },
        {
          stringify: function (t) {
            for (var e, n, r = [t], i = 1; arguments.length > i; ) r.push(arguments[i++]);
            if (((n = e = r[1]), (w(e) || void 0 !== t) && !tn(t)))
              return (
                It(e) ||
                  (e = function (t, e) {
                    if (("function" == typeof n && (e = n.call(this, t, e)), !tn(e))) return e;
                  }),
                (r[1] = e),
                Ve.apply(Be, r)
              );
          },
        },
      ),
    Ne.prototype[De] || I(Ne.prototype, De, Ne.prototype.valueOf),
    Se(Ne, Oe),
    (X[ke] = !0);
  var ln = D.f,
    un = u.Symbol;
  if (
    h &&
    "function" == typeof un &&
    (!("description" in un.prototype) || void 0 !== un().description)
  ) {
    var cn = {},
      hn = function () {
        var t = arguments.length < 1 || void 0 === arguments[0] ? void 0 : String(arguments[0]),
          e = this instanceof hn ? new un(t) : void 0 === t ? un() : un(t);
        return "" === t && (cn[e] = !0), e;
      };
    Tt(hn, un);
    var dn = (hn.prototype = un.prototype);
    dn.constructor = hn;
    var pn = dn.toString,
      fn = "Symbol(test)" == String(un("test")),
      mn = /^Symbol\((.*)\)[^)]+$/;
    ln(dn, "description", {
      configurable: !0,
      get: function () {
        var t = w(this) ? this.valueOf() : this,
          e = pn.call(t);
        if (T(cn, t)) return "";
        var n = fn ? e.slice(7, -1) : e.replace(mn, "$1");
        return "" === n ? void 0 : n;
      },
    }),
      Dt({ global: !0, forced: !0 }, { Symbol: hn });
  }
  ye("iterator");
  var vn = Vt("unscopables"),
    gn = Array.prototype;
  null == gn[vn] && I(gn, vn, ge(null));
  var _n,
    bn,
    yn,
    xn = function (t) {
      gn[vn][t] = !0;
    },
    wn = {},
    Sn = !c(function () {
      function t() {}
      return (t.prototype.constructor = null), Object.getPrototypeOf(new t()) !== t.prototype;
    }),
    Mn = q("IE_PROTO"),
    Tn = Object.prototype,
    En = Sn
      ? Object.getPrototypeOf
      : function (t) {
          return (
            (t = ce(t)),
            T(t, Mn)
              ? t[Mn]
              : "function" == typeof t.constructor && t instanceof t.constructor
                ? t.constructor.prototype
                : t instanceof Object
                  ? Tn
                  : null
          );
        },
    An = Vt("iterator"),
    Cn = !1;
  [].keys &&
    ("next" in (yn = [].keys()) ? (bn = En(En(yn))) !== Object.prototype && (_n = bn) : (Cn = !0)),
    null == _n && (_n = {}),
    T(_n, An) ||
      I(_n, An, function () {
        return this;
      });
  var Pn = { IteratorPrototype: _n, BUGGY_SAFARI_ITERATORS: Cn },
    Rn = Pn.IteratorPrototype,
    Ln = function () {
      return this;
    },
    kn =
      Object.setPrototypeOf ||
      ("__proto__" in {}
        ? (function () {
            var t,
              e = !1,
              n = {};
            try {
              (t = Object.getOwnPropertyDescriptor(Object.prototype, "__proto__").set).call(n, []),
                (e = n instanceof Array);
            } catch (t) {}
            return function (n, r) {
              return (
                k(n),
                (function (t) {
                  if (!w(t) && null !== t)
                    throw TypeError("Can't set " + String(t) + " as a prototype");
                })(r),
                e ? t.call(n, r) : (n.__proto__ = r),
                n
              );
            };
          })()
        : void 0),
    On = Pn.IteratorPrototype,
    Dn = Pn.BUGGY_SAFARI_ITERATORS,
    In = Vt("iterator"),
    Un = "keys",
    Fn = "values",
    Nn = "entries",
    Bn = function () {
      return this;
    },
    Vn = function (t, e, n, r, i, o, s) {
      !(function (t, e, n) {
        var r = e + " Iterator";
        (t.prototype = ge(Rn, { next: m(1, n) })), Se(t, r, !1), (wn[r] = Ln);
      })(n, e, r);
      var a,
        l,
        u,
        c = function (t) {
          if (t === i && v) return v;
          if (!Dn && t in p) return p[t];
          switch (t) {
            case Un:
            case Fn:
            case Nn:
              return function () {
                return new n(this, t);
              };
          }
          return function () {
            return new n(this);
          };
        },
        h = e + " Iterator",
        d = !1,
        p = t.prototype,
        f = p[In] || p["@@iterator"] || (i && p[i]),
        v = (!Dn && f) || c(i),
        g = ("Array" == e && p.entries) || f;
      if (
        (g &&
          ((a = En(g.call(new t()))),
          On !== Object.prototype &&
            a.next &&
            (En(a) !== On && (kn ? kn(a, On) : "function" != typeof a[In] && I(a, In, Bn)),
            Se(a, h, !0))),
        i == Fn &&
          f &&
          f.name !== Fn &&
          ((d = !0),
          (v = function () {
            return f.call(this);
          })),
        p[In] !== v && I(p, In, v),
        (wn[e] = v),
        i)
      )
        if (((l = { values: c(Fn), keys: o ? v : c(Un), entries: c(Nn) }), s))
          for (u in l) (Dn || d || !(u in p)) && it(p, u, l[u]);
        else Dt({ target: e, proto: !0, forced: Dn || d }, l);
      return l;
    },
    zn = "Array Iterator",
    Gn = rt.set,
    Hn = rt.getterFor(zn),
    jn = Vn(
      Array,
      "Array",
      function (t, e) {
        Gn(this, { type: zn, target: x(t), index: 0, kind: e });
      },
      function () {
        var t = Hn(this),
          e = t.target,
          n = t.kind,
          r = t.index++;
        return !e || r >= e.length
          ? ((t.target = void 0), { value: void 0, done: !0 })
          : "keys" == n
            ? { value: r, done: !1 }
            : "values" == n
              ? { value: e[r], done: !1 }
              : { value: [r, e[r]], done: !1 };
      },
      "values",
    );
  (wn.Arguments = wn.Array), xn("keys"), xn("values"), xn("entries");
  var Wn = Object.assign,
    Kn =
      !Wn ||
      c(function () {
        var t = {},
          e = {},
          n = Symbol(),
          r = "abcdefghijklmnopqrst";
        return (
          (t[n] = 7),
          r.split("").forEach(function (t) {
            e[t] = t;
          }),
          7 != Wn({}, t)[n] || he(Wn({}, e)).join("") != r
        );
      })
        ? function (t, e) {
            for (var n = ce(t), r = arguments.length, i = 1, o = St.f, s = f.f; r > i; )
              for (
                var a,
                  l = b(arguments[i++]),
                  u = o ? he(l).concat(o(l)) : he(l),
                  c = u.length,
                  d = 0;
                c > d;

              )
                (a = u[d++]), (h && !s.call(l, a)) || (n[a] = l[a]);
            return n;
          }
        : Wn;
  Dt({ target: "Object", stat: !0, forced: Object.assign !== Kn }, { assign: Kn });
  var qn = Vt("toStringTag"),
    Xn =
      "Arguments" ==
      g(
        (function () {
          return arguments;
        })(),
      ),
    Yn = function (t) {
      var e, n, r;
      return void 0 === t
        ? "Undefined"
        : null === t
          ? "Null"
          : "string" ==
              typeof (n = (function (t, e) {
                try {
                  return t[e];
                } catch (t) {}
              })((e = Object(t)), qn))
            ? n
            : Xn
              ? g(e)
              : "Object" == (r = g(e)) && "function" == typeof e.callee
                ? "Arguments"
                : r;
    },
    $n = {};
  $n[Vt("toStringTag")] = "z";
  var Zn =
      "[object z]" !== String($n)
        ? function () {
            return "[object " + Yn(this) + "]";
          }
        : $n.toString,
    Jn = Object.prototype;
  Zn !== Jn.toString && it(Jn, "toString", Zn, { unsafe: !0 });
  var Qn = !c(function () {
      return Object.isExtensible(Object.preventExtensions({}));
    }),
    tr = i(function (t) {
      var e = D.f,
        n = W("meta"),
        r = 0,
        i =
          Object.isExtensible ||
          function () {
            return !0;
          },
        o = function (t) {
          e(t, n, { value: { objectID: "O" + ++r, weakData: {} } });
        },
        s = (t.exports = {
          REQUIRED: !1,
          fastKey: function (t, e) {
            if (!w(t)) return "symbol" == typeof t ? t : ("string" == typeof t ? "S" : "P") + t;
            if (!T(t, n)) {
              if (!i(t)) return "F";
              if (!e) return "E";
              o(t);
            }
            return t[n].objectID;
          },
          getWeakData: function (t, e) {
            if (!T(t, n)) {
              if (!i(t)) return !0;
              if (!e) return !1;
              o(t);
            }
            return t[n].weakData;
          },
          onFreeze: function (t) {
            return Qn && s.REQUIRED && i(t) && !T(t, n) && o(t), t;
          },
        });
      X[n] = !0;
    }),
    er = Vt("iterator"),
    nr = Array.prototype,
    rr = Vt("iterator"),
    ir = function (t, e, n, r) {
      try {
        return r ? e(k(n)[0], n[1]) : e(n);
      } catch (e) {
        var i = t.return;
        throw (void 0 !== i && k(i.call(t)), e);
      }
    },
    or = i(function (t) {
      var e = function (t, e) {
          (this.stopped = t), (this.result = e);
        },
        n = (t.exports = function (t, n, r, i, o) {
          var s,
            a,
            l,
            u,
            c,
            h,
            d,
            p,
            f = Te(n, r, i ? 2 : 1);
          if (o) s = t;
          else {
            if (
              ((a = (function (t) {
                if (null != t) return t[rr] || t["@@iterator"] || wn[Yn(t)];
              })(t)),
              "function" != typeof a)
            )
              throw TypeError("Target is not iterable");
            if (void 0 !== (p = a) && (wn.Array === p || nr[er] === p)) {
              for (l = 0, u = dt(t.length); u > l; l++)
                if ((c = i ? f(k((d = t[l]))[0], d[1]) : f(t[l])) && c instanceof e) return c;
              return new e(!1);
            }
            s = a.call(t);
          }
          for (h = s.next; !(d = h.call(s)).done; )
            if ("object" == typeof (c = ir(s, f, d.value, i)) && c && c instanceof e) return c;
          return new e(!1);
        });
      n.stop = function (t) {
        return new e(!0, t);
      };
    }),
    sr = function (t, e, n) {
      if (!(t instanceof e)) throw TypeError("Incorrect " + (n ? n + " " : "") + "invocation");
      return t;
    },
    ar = Vt("iterator"),
    lr = !1;
  try {
    var ur = 0,
      cr = {
        next: function () {
          return { done: !!ur++ };
        },
        return: function () {
          lr = !0;
        },
      };
    (cr[ar] = function () {
      return this;
    }),
      Array.from(cr, function () {
        throw 2;
      });
  } catch (t) {}
  var hr = function (t, e, n) {
      var r, i;
      return (
        kn &&
          "function" == typeof (r = e.constructor) &&
          r !== n &&
          w((i = r.prototype)) &&
          i !== n.prototype &&
          kn(t, i),
        t
      );
    },
    dr = function (t, e, n) {
      for (var r in e) it(t, r, e[r], n);
      return t;
    },
    pr = Vt("species"),
    fr = D.f,
    mr = tr.fastKey,
    vr = rt.set,
    gr = rt.getterFor,
    _r = {
      getConstructor: function (t, e, n, r) {
        var i = t(function (t, o) {
            sr(t, i, e),
              vr(t, { type: e, index: ge(null), first: void 0, last: void 0, size: 0 }),
              h || (t.size = 0),
              null != o && or(o, t[r], t, n);
          }),
          o = gr(e),
          s = function (t, e, n) {
            var r,
              i,
              s = o(t),
              l = a(t, e);
            return (
              l
                ? (l.value = n)
                : ((s.last = l =
                    {
                      index: (i = mr(e, !0)),
                      key: e,
                      value: n,
                      previous: (r = s.last),
                      next: void 0,
                      removed: !1,
                    }),
                  s.first || (s.first = l),
                  r && (r.next = l),
                  h ? s.size++ : t.size++,
                  "F" !== i && (s.index[i] = l)),
              t
            );
          },
          a = function (t, e) {
            var n,
              r = o(t),
              i = mr(e);
            if ("F" !== i) return r.index[i];
            for (n = r.first; n; n = n.next) if (n.key == e) return n;
          };
        return (
          dr(i.prototype, {
            clear: function () {
              for (var t = o(this), e = t.index, n = t.first; n; )
                (n.removed = !0),
                  n.previous && (n.previous = n.previous.next = void 0),
                  delete e[n.index],
                  (n = n.next);
              (t.first = t.last = void 0), h ? (t.size = 0) : (this.size = 0);
            },
            delete: function (t) {
              var e = this,
                n = o(e),
                r = a(e, t);
              if (r) {
                var i = r.next,
                  s = r.previous;
                delete n.index[r.index],
                  (r.removed = !0),
                  s && (s.next = i),
                  i && (i.previous = s),
                  n.first == r && (n.first = i),
                  n.last == r && (n.last = s),
                  h ? n.size-- : e.size--;
              }
              return !!r;
            },
            forEach: function (t) {
              for (
                var e, n = o(this), r = Te(t, arguments.length > 1 ? arguments[1] : void 0, 3);
                (e = e ? e.next : n.first);

              )
                for (r(e.value, e.key, this); e && e.removed; ) e = e.previous;
            },
            has: function (t) {
              return !!a(this, t);
            },
          }),
          dr(
            i.prototype,
            n
              ? {
                  get: function (t) {
                    var e = a(this, t);
                    return e && e.value;
                  },
                  set: function (t, e) {
                    return s(this, 0 === t ? 0 : t, e);
                  },
                }
              : {
                  add: function (t) {
                    return s(this, (t = 0 === t ? 0 : t), t);
                  },
                },
          ),
          h &&
            fr(i.prototype, "size", {
              get: function () {
                return o(this).size;
              },
            }),
          i
        );
      },
      setStrong: function (t, e, n) {
        var r = e + " Iterator",
          i = gr(e),
          o = gr(r);
        Vn(
          t,
          e,
          function (t, e) {
            vr(this, { type: r, target: t, state: i(t), kind: e, last: void 0 });
          },
          function () {
            for (var t = o(this), e = t.kind, n = t.last; n && n.removed; ) n = n.previous;
            return t.target && (t.last = n = n ? n.next : t.state.first)
              ? "keys" == e
                ? { value: n.key, done: !1 }
                : "values" == e
                  ? { value: n.value, done: !1 }
                  : { value: [n.key, n.value], done: !1 }
              : ((t.target = void 0), { value: void 0, done: !0 });
          },
          n ? "entries" : "values",
          !n,
          !0,
        ),
          (function (t) {
            var e = at(t),
              n = D.f;
            h &&
              e &&
              !e[pr] &&
              n(e, pr, {
                configurable: !0,
                get: function () {
                  return this;
                },
              });
          })(e);
      },
    },
    br =
      ((function (t, e, n, r, i) {
        var o = u[t],
          s = o && o.prototype,
          a = o,
          l = r ? "set" : "add",
          h = {},
          d = function (t) {
            var e = s[t];
            it(
              s,
              t,
              "add" == t
                ? function (t) {
                    return e.call(this, 0 === t ? 0 : t), this;
                  }
                : "delete" == t
                  ? function (t) {
                      return !(i && !w(t)) && e.call(this, 0 === t ? 0 : t);
                    }
                  : "get" == t
                    ? function (t) {
                        return i && !w(t) ? void 0 : e.call(this, 0 === t ? 0 : t);
                      }
                    : "has" == t
                      ? function (t) {
                          return !(i && !w(t)) && e.call(this, 0 === t ? 0 : t);
                        }
                      : function (t, n) {
                          return e.call(this, 0 === t ? 0 : t, n), this;
                        },
            );
          };
        if (
          kt(
            t,
            "function" != typeof o ||
              !(
                i ||
                (s.forEach &&
                  !c(function () {
                    new o().entries().next();
                  }))
              ),
          )
        )
          (a = n.getConstructor(e, t, r, l)), (tr.REQUIRED = !0);
        else if (kt(t, !0)) {
          var p = new a(),
            f = p[l](i ? {} : -0, 1) != p,
            m = c(function () {
              p.has(1);
            }),
            v = (function (t, e) {
              if (!e && !lr) return !1;
              var n = !1;
              try {
                var r = {};
                (r[ar] = function () {
                  return {
                    next: function () {
                      return { done: (n = !0) };
                    },
                  };
                }),
                  t(r);
              } catch (t) {}
              return n;
            })(function (t) {
              new o(t);
            }),
            g =
              !i &&
              c(function () {
                for (var t = new o(), e = 5; e--; ) t[l](e, e);
                return !t.has(-0);
              });
          v ||
            (((a = e(function (e, n) {
              sr(e, a, t);
              var i = hr(new o(), e, a);
              return null != n && or(n, i[l], i, r), i;
            })).prototype = s),
            (s.constructor = a)),
            (m || g) && (d("delete"), d("has"), r && d("get")),
            (g || f) && d(l),
            i && s.clear && delete s.clear;
        }
        (h[t] = a), Dt({ global: !0, forced: a != o }, h), Se(a, t), i || n.setStrong(a, t, r);
      })(
        "Set",
        function (t) {
          return function () {
            return t(this, arguments.length ? arguments[0] : void 0);
          };
        },
        _r,
      ),
      function (t) {
        return function (e, n) {
          var r,
            i,
            o = String(y(e)),
            s = ct(n),
            a = o.length;
          return s < 0 || s >= a
            ? t
              ? ""
              : void 0
            : (r = o.charCodeAt(s)) < 55296 ||
                r > 56319 ||
                s + 1 === a ||
                (i = o.charCodeAt(s + 1)) < 56320 ||
                i > 57343
              ? t
                ? o.charAt(s)
                : r
              : t
                ? o.slice(s, s + 2)
                : i - 56320 + ((r - 55296) << 10) + 65536;
        };
      }),
    yr = { codeAt: br(!1), charAt: br(!0) },
    xr = yr.charAt,
    wr = "String Iterator",
    Sr = rt.set,
    Mr = rt.getterFor(wr);
  Vn(
    String,
    "String",
    function (t) {
      Sr(this, { type: wr, string: String(t), index: 0 });
    },
    function () {
      var t,
        e = Mr(this),
        n = e.string,
        r = e.index;
      return r >= n.length
        ? { value: void 0, done: !0 }
        : ((t = xr(n, r)), (e.index += t.length), { value: t, done: !1 });
    },
  );
  var Tr = {
      CSSRuleList: 0,
      CSSStyleDeclaration: 0,
      CSSValueList: 0,
      ClientRectList: 0,
      DOMRectList: 0,
      DOMStringList: 0,
      DOMTokenList: 1,
      DataTransferItemList: 0,
      FileList: 0,
      HTMLAllCollection: 0,
      HTMLCollection: 0,
      HTMLFormElement: 0,
      HTMLSelectElement: 0,
      MediaList: 0,
      MimeTypeArray: 0,
      NamedNodeMap: 0,
      NodeList: 1,
      PaintRequestList: 0,
      Plugin: 0,
      PluginArray: 0,
      SVGLengthList: 0,
      SVGNumberList: 0,
      SVGPathSegList: 0,
      SVGPointList: 0,
      SVGStringList: 0,
      SVGTransformList: 0,
      SourceBufferList: 0,
      StyleSheetList: 0,
      TextTrackCueList: 0,
      TextTrackList: 0,
      TouchList: 0,
    },
    Er = Vt("iterator"),
    Ar = Vt("toStringTag"),
    Cr = jn.values;
  for (var Pr in Tr) {
    var Rr = u[Pr],
      Lr = Rr && Rr.prototype;
    if (Lr) {
      if (Lr[Er] !== Cr)
        try {
          I(Lr, Er, Cr);
        } catch (t) {
          Lr[Er] = Cr;
        }
      if ((Lr[Ar] || I(Lr, Ar, Pr), Tr[Pr]))
        for (var kr in jn)
          if (Lr[kr] !== jn[kr])
            try {
              I(Lr, kr, jn[kr]);
            } catch (t) {
              Lr[kr] = jn[kr];
            }
    }
  }
  function Or(t) {
    return (
      (function (t) {
        if (Array.isArray(t)) {
          for (var e = 0, n = new Array(t.length); e < t.length; e++) n[e] = t[e];
          return n;
        }
      })(t) ||
      (function (t) {
        if (
          Symbol.iterator in Object(t) ||
          "[object Arguments]" === Object.prototype.toString.call(t)
        )
          return Array.from(t);
      })(t) ||
      (function () {
        throw new TypeError("Invalid attempt to spread non-iterable instance");
      })()
    );
  }
  var Dr = {},
    Ir = [];
  function Ur(t, e) {
    if (Array.isArray(t)) {
      var n = !0,
        r = !1,
        i = void 0;
      try {
        for (var o, s = t[Symbol.iterator](); !(n = (o = s.next()).done); n = !0) {
          Ur(o.value, e);
        }
      } catch (t) {
        (r = !0), (i = t);
      } finally {
        try {
          n || null == s.return || s.return();
        } finally {
          if (r) throw i;
        }
      }
    } else if ("object" !== ue(t))
      Nr(Object.getOwnPropertyNames(e)), (Dr[t] = Object.assign(Dr[t] || {}, e));
    else for (var a in t) Ur(a, t[a]);
  }
  function Fr(t) {
    return Dr[t] || {};
  }
  function Nr(t) {
    Ir.push.apply(Ir, Or(t));
  }
  var Br = gt.includes;
  Dt(
    { target: "Array", proto: !0 },
    {
      includes: function (t) {
        return Br(this, t, arguments.length > 1 ? arguments[1] : void 0);
      },
    },
  ),
    xn("includes");
  var Vr,
    zr,
    Gr = function () {
      var t = k(this),
        e = "";
      return (
        t.global && (e += "g"),
        t.ignoreCase && (e += "i"),
        t.multiline && (e += "m"),
        t.dotAll && (e += "s"),
        t.unicode && (e += "u"),
        t.sticky && (e += "y"),
        e
      );
    },
    Hr = RegExp.prototype.exec,
    jr = String.prototype.replace,
    Wr = Hr,
    Kr =
      ((Vr = /a/),
      (zr = /b*/g),
      Hr.call(Vr, "a"),
      Hr.call(zr, "a"),
      0 !== Vr.lastIndex || 0 !== zr.lastIndex),
    qr = void 0 !== /()??/.exec("")[1];
  (Kr || qr) &&
    (Wr = function (t) {
      var e,
        n,
        r,
        i,
        o = this;
      return (
        qr && (n = new RegExp("^" + o.source + "$(?!\\s)", Gr.call(o))),
        Kr && (e = o.lastIndex),
        (r = Hr.call(o, t)),
        Kr && r && (o.lastIndex = o.global ? r.index + r[0].length : e),
        qr &&
          r &&
          r.length > 1 &&
          jr.call(r[0], n, function () {
            for (i = 1; i < arguments.length - 2; i++) void 0 === arguments[i] && (r[i] = void 0);
          }),
        r
      );
    });
  var Xr = Wr;
  Dt({ target: "RegExp", proto: !0, forced: /./.exec !== Xr }, { exec: Xr });
  var Yr = Vt("match"),
    $r = function (t) {
      var e;
      return w(t) && (void 0 !== (e = t[Yr]) ? !!e : "RegExp" == g(t));
    },
    Zr = function (t) {
      if ($r(t)) throw TypeError("The method doesn't accept regular expressions");
      return t;
    },
    Jr = Vt("match");
  Dt(
    {
      target: "String",
      proto: !0,
      forced: !(function (t) {
        var e = /./;
        try {
          "/./"[t](e);
        } catch (n) {
          try {
            return (e[Jr] = !1), "/./"[t](e);
          } catch (t) {}
        }
        return !1;
      })("includes"),
    },
    {
      includes: function (t) {
        return !!~String(y(this)).indexOf(Zr(t), arguments.length > 1 ? arguments[1] : void 0);
      },
    },
  );
  var Qr = Vt("species"),
    ti = !c(function () {
      var t = /./;
      return (
        (t.exec = function () {
          var t = [];
          return (t.groups = { a: "7" }), t;
        }),
        "7" !== "".replace(t, "$<a>")
      );
    }),
    ei = !c(function () {
      var t = /(?:)/,
        e = t.exec;
      t.exec = function () {
        return e.apply(this, arguments);
      };
      var n = "ab".split(t);
      return 2 !== n.length || "a" !== n[0] || "b" !== n[1];
    }),
    ni = function (t, e, n, r) {
      var i = Vt(t),
        o = !c(function () {
          var e = {};
          return (
            (e[i] = function () {
              return 7;
            }),
            7 != ""[t](e)
          );
        }),
        s =
          o &&
          !c(function () {
            var e = !1,
              n = /a/;
            return (
              "split" === t &&
                (((n = {}).constructor = {}),
                (n.constructor[Qr] = function () {
                  return n;
                }),
                (n.flags = ""),
                (n[i] = /./[i])),
              (n.exec = function () {
                return (e = !0), null;
              }),
              n[i](""),
              !e
            );
          });
      if (!o || !s || ("replace" === t && !ti) || ("split" === t && !ei)) {
        var a = /./[i],
          l = n(i, ""[t], function (t, e, n, r, i) {
            return e.exec === Xr
              ? o && !i
                ? { done: !0, value: a.call(e, n, r) }
                : { done: !0, value: t.call(n, e, r) }
              : { done: !1 };
          }),
          u = l[0],
          h = l[1];
        it(String.prototype, t, u),
          it(
            RegExp.prototype,
            i,
            2 == e
              ? function (t, e) {
                  return h.call(t, this, e);
                }
              : function (t) {
                  return h.call(t, this);
                },
          ),
          r && I(RegExp.prototype[i], "sham", !0);
      }
    },
    ri = yr.charAt,
    ii = function (t, e, n) {
      return e + (n ? ri(t, e).length : 1);
    },
    oi = function (t, e) {
      var n = t.exec;
      if ("function" == typeof n) {
        var r = n.call(t, e);
        if ("object" != typeof r)
          throw TypeError("RegExp exec method returned something other than an Object or null");
        return r;
      }
      if ("RegExp" !== g(t)) throw TypeError("RegExp#exec called on incompatible receiver");
      return Xr.call(t, e);
    },
    si = Math.max,
    ai = Math.min,
    li = Math.floor,
    ui = /\$([$&'`]|\d\d?|<[^>]*>)/g,
    ci = /\$([$&'`]|\d\d?)/g;
  ni("replace", 2, function (t, e, n) {
    return [
      function (n, r) {
        var i = y(this),
          o = null == n ? void 0 : n[t];
        return void 0 !== o ? o.call(n, i, r) : e.call(String(i), n, r);
      },
      function (t, i) {
        var o = n(e, t, this, i);
        if (o.done) return o.value;
        var s = k(t),
          a = String(this),
          l = "function" == typeof i;
        l || (i = String(i));
        var u = s.global;
        if (u) {
          var c = s.unicode;
          s.lastIndex = 0;
        }
        for (var h = []; ; ) {
          var d = oi(s, a);
          if (null === d) break;
          if ((h.push(d), !u)) break;
          "" === String(d[0]) && (s.lastIndex = ii(a, dt(s.lastIndex), c));
        }
        for (var p, f = "", m = 0, v = 0; v < h.length; v++) {
          d = h[v];
          for (
            var g = String(d[0]), _ = si(ai(ct(d.index), a.length), 0), b = [], y = 1;
            y < d.length;
            y++
          )
            b.push(void 0 === (p = d[y]) ? p : String(p));
          var x = d.groups;
          if (l) {
            var w = [g].concat(b, _, a);
            void 0 !== x && w.push(x);
            var S = String(i.apply(void 0, w));
          } else S = r(g, a, _, b, x, i);
          _ >= m && ((f += a.slice(m, _) + S), (m = _ + g.length));
        }
        return f + a.slice(m);
      },
    ];
    function r(t, n, r, i, o, s) {
      var a = r + t.length,
        l = i.length,
        u = ci;
      return (
        void 0 !== o && ((o = ce(o)), (u = ui)),
        e.call(s, u, function (e, s) {
          var u;
          switch (s.charAt(0)) {
            case "$":
              return "$";
            case "&":
              return t;
            case "`":
              return n.slice(0, r);
            case "'":
              return n.slice(a);
            case "<":
              u = o[s.slice(1, -1)];
              break;
            default:
              var c = +s;
              if (0 === c) return e;
              if (c > l) {
                var h = li(c / 10);
                return 0 === h
                  ? e
                  : h <= l
                    ? void 0 === i[h - 1]
                      ? s.charAt(1)
                      : i[h - 1] + s.charAt(1)
                    : e;
              }
              u = i[c - 1];
          }
          return void 0 === u ? "" : u;
        })
      );
    }
  });
  var hi = "\t\n\v\f\r                　\u2028\u2029\ufeff",
    di = "[" + hi + "]",
    pi = RegExp("^" + di + di + "*"),
    fi = RegExp(di + di + "*$"),
    mi = function (t) {
      return function (e) {
        var n = String(y(e));
        return 1 & t && (n = n.replace(pi, "")), 2 & t && (n = n.replace(fi, "")), n;
      };
    },
    vi = { start: mi(1), end: mi(2), trim: mi(3) },
    gi = vi.trim;
  function _i(t, e) {
    var n,
      r = t.length,
      i = [];
    for (n = 0; n < r; n++) i.push(e(t[n]));
    return i;
  }
  function bi(t) {
    return ((t % 360) * Math.PI) / 180;
  }
  function yi(t) {
    return t.toLowerCase().replace(/-(.)/g, function (t, e) {
      return e.toUpperCase();
    });
  }
  function xi(t) {
    return t.replace(/([A-Z])/g, function (t, e) {
      return "-" + e.toLowerCase();
    });
  }
  function wi(t) {
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function Si(t, e, n, r) {
    return (
      (null != e && null != n) ||
        ((r = r || t.bbox()),
        null == e ? (e = (r.width / r.height) * n) : null == n && (n = (r.height / r.width) * e)),
      { width: e, height: n }
    );
  }
  function Mi(t, e) {
    var n,
      r,
      i = t.origin;
    if ("string" == typeof i || null == i) {
      var o = (i || "center").toLowerCase().trim(),
        s = e.bbox(),
        a = s.height,
        l = s.width,
        u = s.x,
        c = s.y,
        h = o.includes("left") ? u : o.includes("right") ? u + l : u + l / 2,
        d = o.includes("top") ? c : o.includes("bottom") ? c + a : c + a / 2;
      (n = null != t.ox ? t.ox : h), (r = null != t.oy ? t.oy : d);
    } else (n = i[0]), (r = i[1]);
    return [n, r];
  }
  Dt(
    {
      target: "String",
      proto: !0,
      forced: (function (t) {
        return c(function () {
          return !!hi[t]() || "​᠎" != "​᠎"[t]() || hi[t].name !== t;
        });
      })("trim"),
    },
    {
      trim: function () {
        return gi(this);
      },
    },
  );
  var Ti = "http://www.w3.org/2000/svg",
    Ei = "http://www.w3.org/2000/xmlns/",
    Ai = "http://www.w3.org/1999/xlink",
    Ci = "http://svgjs.com/svgjs",
    Pi = {
      window: "undefined" == typeof window ? null : window,
      document: "undefined" == typeof document ? null : document,
    };
  function Ri(t, e) {
    if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
  }
  var Li = function t() {
      Ri(this, t);
    },
    ki = {},
    Oi = "___SYMBOL___ROOT___";
  function Di(t) {
    return Pi.document.createElementNS(Ti, t);
  }
  function Ii(t) {
    if (t instanceof Li) return t;
    if ("object" === ue(t)) return Ni(t);
    if (null == t) return new ki[Oi]();
    if ("string" == typeof t && "<" !== t.charAt(0)) return Ni(Pi.document.querySelector(t));
    var e = Di("svg");
    return (e.innerHTML = t), (t = Ni(e.firstChild));
  }
  function Ui(t, e) {
    return e instanceof Pi.window.Node ? e : Di(t);
  }
  function Fi(t) {
    if (!t) return null;
    if (t.instance instanceof Li) return t.instance;
    var e = wi(t.nodeName || "Dom");
    return (
      "LinearGradient" === e || "RadialGradient" === e ? (e = "Gradient") : ki[e] || (e = "Dom"),
      new ki[e](t)
    );
  }
  var Ni = Fi;
  function Bi(t) {
    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t.name,
      n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    return (ki[e] = t), n && (ki[Oi] = t), Nr(Object.getOwnPropertyNames(t.prototype)), t;
  }
  var Vi = 1e3;
  function zi(t) {
    return "Svgjs" + wi(t) + Vi++;
  }
  function Gi(t) {
    for (var e = t.children.length - 1; e >= 0; e--) Gi(t.children[e]);
    return t.id ? Fi(t).id(zi(t.nodeName)) : Fi(t);
  }
  function Hi(t, e, n) {
    var r, i;
    for (i = (t = Array.isArray(t) ? t : [t]).length - 1; i >= 0; i--)
      for (r in e) {
        var o = e[r];
        n && (o = ji(e[r])), (t[i].prototype[r] = o);
      }
  }
  function ji(t) {
    return function () {
      for (var e = arguments.length, n = new Array(e), r = 0; r < e; r++) n[r] = arguments[r];
      var i = n[n.length - 1];
      return !i || i.constructor !== Object || i instanceof Array
        ? t.apply(this, n)
        : t.apply(this, n.slice(0, -1)).attr(i);
    };
  }
  Ur("Dom", {
    siblings: function () {
      return this.parent().children();
    },
    position: function () {
      return this.parent().index(this);
    },
    next: function () {
      return this.siblings()[this.position() + 1];
    },
    prev: function () {
      return this.siblings()[this.position() - 1];
    },
    forward: function () {
      var t = this.position() + 1,
        e = this.parent();
      return (
        e.removeElement(this).add(this, t),
        "function" == typeof e.isRoot && e.isRoot() && e.node.appendChild(e.defs().node),
        this
      );
    },
    backward: function () {
      var t = this.position();
      return (
        t > 0 &&
          this.parent()
            .removeElement(this)
            .add(this, t - 1),
        this
      );
    },
    front: function () {
      var t = this.parent();
      return (
        t.node.appendChild(this.node),
        "function" == typeof t.isRoot && t.isRoot() && t.node.appendChild(t.defs().node),
        this
      );
    },
    back: function () {
      return this.position() > 0 && this.parent().removeElement(this).add(this, 0), this;
    },
    before: function (t) {
      (t = Ii(t)).remove();
      var e = this.position();
      return this.parent().add(t, e), this;
    },
    after: function (t) {
      (t = Ii(t)).remove();
      var e = this.position();
      return this.parent().add(t, e + 1), this;
    },
    insertBefore: function (t) {
      return (t = Ii(t)).before(this), this;
    },
    insertAfter: function (t) {
      return (t = Ii(t)).after(this), this;
    },
  });
  var Wi = Re.filter;
  Dt(
    { target: "Array", proto: !0, forced: !qt("filter") },
    {
      filter: function (t) {
        return Wi(this, t, arguments.length > 1 ? arguments[1] : void 0);
      },
    },
  );
  var Ki = function (t, e) {
      var n = [][t];
      return (
        !n ||
        !c(function () {
          n.call(
            null,
            e ||
              function () {
                throw 1;
              },
            1,
          );
        })
      );
    },
    qi = gt.indexOf,
    Xi = [].indexOf,
    Yi = !!Xi && 1 / [1].indexOf(1, -0) < 0,
    $i = Ki("indexOf");
  Dt(
    { target: "Array", proto: !0, forced: Yi || $i },
    {
      indexOf: function (t) {
        return Yi
          ? Xi.apply(this, arguments) || 0
          : qi(this, t, arguments.length > 1 ? arguments[1] : void 0);
      },
    },
  );
  var Zi = [].join,
    Ji = b != Object,
    Qi = Ki("join", ",");
  Dt(
    { target: "Array", proto: !0, forced: Ji || Qi },
    {
      join: function (t) {
        return Zi.call(x(this), void 0 === t ? "," : t);
      },
    },
  );
  var to = Vt("species"),
    eo = [].push,
    no = Math.min,
    ro = 4294967295,
    io = !c(function () {
      return !RegExp(ro, "y");
    });
  ni(
    "split",
    2,
    function (t, e, n) {
      var r;
      return (
        (r =
          "c" == "abbc".split(/(b)*/)[1] ||
          4 != "test".split(/(?:)/, -1).length ||
          2 != "ab".split(/(?:ab)*/).length ||
          4 != ".".split(/(.?)(.?)/).length ||
          ".".split(/()()/).length > 1 ||
          "".split(/.?/).length
            ? function (t, n) {
                var r = String(y(this)),
                  i = void 0 === n ? ro : n >>> 0;
                if (0 === i) return [];
                if (void 0 === t) return [r];
                if (!$r(t)) return e.call(r, t, i);
                for (
                  var o,
                    s,
                    a,
                    l = [],
                    u =
                      (t.ignoreCase ? "i" : "") +
                      (t.multiline ? "m" : "") +
                      (t.unicode ? "u" : "") +
                      (t.sticky ? "y" : ""),
                    c = 0,
                    h = new RegExp(t.source, u + "g");
                  (o = Xr.call(h, r)) &&
                  !(
                    (s = h.lastIndex) > c &&
                    (l.push(r.slice(c, o.index)),
                    o.length > 1 && o.index < r.length && eo.apply(l, o.slice(1)),
                    (a = o[0].length),
                    (c = s),
                    l.length >= i)
                  );

                )
                  h.lastIndex === o.index && h.lastIndex++;
                return (
                  c === r.length ? (!a && h.test("")) || l.push("") : l.push(r.slice(c)),
                  l.length > i ? l.slice(0, i) : l
                );
              }
            : "0".split(void 0, 0).length
              ? function (t, n) {
                  return void 0 === t && 0 === n ? [] : e.call(this, t, n);
                }
              : e),
        [
          function (e, n) {
            var i = y(this),
              o = null == e ? void 0 : e[t];
            return void 0 !== o ? o.call(e, i, n) : r.call(String(i), e, n);
          },
          function (t, i) {
            var o = n(r, t, this, i, r !== e);
            if (o.done) return o.value;
            var s = k(t),
              a = String(this),
              l = (function (t, e) {
                var n,
                  r = k(t).constructor;
                return void 0 === r || null == (n = k(r)[to]) ? e : Me(n);
              })(s, RegExp),
              u = s.unicode,
              c =
                (s.ignoreCase ? "i" : "") +
                (s.multiline ? "m" : "") +
                (s.unicode ? "u" : "") +
                (io ? "y" : "g"),
              h = new l(io ? s : "^(?:" + s.source + ")", c),
              d = void 0 === i ? ro : i >>> 0;
            if (0 === d) return [];
            if (0 === a.length) return null === oi(h, a) ? [a] : [];
            for (var p = 0, f = 0, m = []; f < a.length; ) {
              h.lastIndex = io ? f : 0;
              var v,
                g = oi(h, io ? a : a.slice(f));
              if (null === g || (v = no(dt(h.lastIndex + (io ? 0 : f)), a.length)) === p)
                f = ii(a, f, u);
              else {
                if ((m.push(a.slice(p, f)), m.length === d)) return m;
                for (var _ = 1; _ <= g.length - 1; _++)
                  if ((m.push(g[_]), m.length === d)) return m;
                f = p = v;
              }
            }
            return m.push(a.slice(p)), m;
          },
        ]
      );
    },
    !io,
  );
  var oo = /^([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)([a-z%]*)$/i,
    so = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i,
    ao = /rgb\((\d+),(\d+),(\d+)\)/,
    lo = /(#[a-z0-9\-_]+)/i,
    uo = /\)\s*,?\s*/,
    co = /\s/g,
    ho = /^#[a-f0-9]{3,6}$/i,
    po = /^rgb\(/,
    fo = /^(\s+)?$/,
    mo = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
    vo = /\.(jpg|jpeg|png|gif|svg)(\?[^=]+.*)?/i,
    go = /[\s,]+/,
    _o = /([^e])-/gi,
    bo = /[MLHVCSQTAZ]/gi,
    yo = /[MLHVCSQTAZ]/i,
    xo = /((\d?\.\d+(?:e[+-]?\d+)?)((?:\.\d+(?:e[+-]?\d+)?)+))+/gi,
    wo = /\./g;
  Ur("Dom", {
    classes: function () {
      var t = this.attr("class");
      return null == t ? [] : t.trim().split(go);
    },
    hasClass: function (t) {
      return -1 !== this.classes().indexOf(t);
    },
    addClass: function (t) {
      if (!this.hasClass(t)) {
        var e = this.classes();
        e.push(t), this.attr("class", e.join(" "));
      }
      return this;
    },
    removeClass: function (t) {
      return (
        this.hasClass(t) &&
          this.attr(
            "class",
            this.classes()
              .filter(function (e) {
                return e !== t;
              })
              .join(" "),
          ),
        this
      );
    },
    toggleClass: function (t) {
      return this.hasClass(t) ? this.removeClass(t) : this.addClass(t);
    },
  });
  var So = Re.forEach,
    Mo = Ki("forEach")
      ? function (t) {
          return So(this, t, arguments.length > 1 ? arguments[1] : void 0);
        }
      : [].forEach;
  for (var To in (Dt({ target: "Array", proto: !0, forced: [].forEach != Mo }, { forEach: Mo }),
  Tr)) {
    var Eo = u[To],
      Ao = Eo && Eo.prototype;
    if (Ao && Ao.forEach !== Mo)
      try {
        I(Ao, "forEach", Mo);
      } catch (t) {
        Ao.forEach = Mo;
      }
  }
  Ur("Dom", {
    css: function (t, e) {
      var n = {};
      if (0 === arguments.length)
        return (
          this.node.style.cssText
            .split(/\s*;\s*/)
            .filter(function (t) {
              return !!t.length;
            })
            .forEach(function (t) {
              var e = t.split(/\s*:\s*/);
              n[e[0]] = e[1];
            }),
          n
        );
      if (arguments.length < 2) {
        if (Array.isArray(t)) {
          var r = !0,
            i = !1,
            o = void 0;
          try {
            for (var s, a = t[Symbol.iterator](); !(r = (s = a.next()).done); r = !0) {
              var l = s.value,
                u = yi(l);
              n[u] = this.node.style[u];
            }
          } catch (t) {
            (i = !0), (o = t);
          } finally {
            try {
              r || null == a.return || a.return();
            } finally {
              if (i) throw o;
            }
          }
          return n;
        }
        if ("string" == typeof t) return this.node.style[yi(t)];
        if ("object" === ue(t))
          for (var c in t) this.node.style[yi(c)] = null == t[c] || fo.test(t[c]) ? "" : t[c];
      }
      return (
        2 === arguments.length && (this.node.style[yi(t)] = null == e || fo.test(e) ? "" : e), this
      );
    },
    show: function () {
      return this.css("display", "");
    },
    hide: function () {
      return this.css("display", "none");
    },
    visible: function () {
      return "none" !== this.css("display");
    },
  }),
    Ur("Dom", {
      data: function (t, e, n) {
        if ("object" === ue(t)) for (e in t) this.data(e, t[e]);
        else if (arguments.length < 2)
          try {
            return JSON.parse(this.attr("data-" + t));
          } catch (e) {
            return this.attr("data-" + t);
          }
        else
          this.attr(
            "data-" + t,
            null === e
              ? null
              : !0 === n || "string" == typeof e || "number" == typeof e
                ? e
                : JSON.stringify(e),
          );
        return this;
      },
    }),
    Ur("Dom", {
      remember: function (t, e) {
        if ("object" === ue(arguments[0])) for (var n in t) this.remember(n, t[n]);
        else {
          if (1 === arguments.length) return this.memory()[t];
          this.memory()[t] = e;
        }
        return this;
      },
      forget: function () {
        if (0 === arguments.length) this._memory = {};
        else for (var t = arguments.length - 1; t >= 0; t--) delete this.memory()[arguments[t]];
        return this;
      },
      memory: function () {
        return (this._memory = this._memory || {});
      },
    });
  var Co = function (t) {
      return function (e, n, r, i) {
        Me(n);
        var o = ce(e),
          s = b(o),
          a = dt(o.length),
          l = t ? a - 1 : 0,
          u = t ? -1 : 1;
        if (r < 2)
          for (;;) {
            if (l in s) {
              (i = s[l]), (l += u);
              break;
            }
            if (((l += u), t ? l < 0 : a <= l))
              throw TypeError("Reduce of empty array with no initial value");
          }
        for (; t ? l >= 0 : a > l; l += u) l in s && (i = n(i, s[l], l, o));
        return i;
      };
    },
    Po = { left: Co(!1), right: Co(!0) }.left;
  Dt(
    { target: "Array", proto: !0, forced: Ki("reduce") },
    {
      reduce: function (t) {
        return Po(this, t, arguments.length, arguments.length > 1 ? arguments[1] : void 0);
      },
    },
  );
  var Ro = 0,
    Lo = {};
  function ko(t) {
    var e = t.getEventHolder();
    return e === Pi.window && (e = Lo), e.events || (e.events = {}), e.events;
  }
  function Oo(t) {
    return t.getEventTarget();
  }
  function Do(t, e, n, r, i) {
    var o = n.bind(r || t),
      s = Ii(t),
      a = ko(s),
      l = Oo(s);
    (e = Array.isArray(e) ? e : e.split(go)),
      n._svgjsListenerId || (n._svgjsListenerId = ++Ro),
      e.forEach(function (t) {
        var e = t.split(".")[0],
          r = t.split(".")[1] || "*";
        (a[e] = a[e] || {}),
          (a[e][r] = a[e][r] || {}),
          (a[e][r][n._svgjsListenerId] = o),
          l.addEventListener(e, o, i || !1);
      });
  }
  function Io(t, e, n, r) {
    var i = Ii(t),
      o = ko(i),
      s = Oo(i);
    ("function" != typeof n || (n = n._svgjsListenerId)) &&
      (e = Array.isArray(e) ? e : (e || "").split(go)).forEach(function (t) {
        var e,
          a,
          l = t && t.split(".")[0],
          u = t && t.split(".")[1];
        if (n)
          o[l] &&
            o[l][u || "*"] &&
            (s.removeEventListener(l, o[l][u || "*"][n], r || !1), delete o[l][u || "*"][n]);
        else if (l && u) {
          if (o[l] && o[l][u]) {
            for (a in o[l][u]) Io(s, [l, u].join("."), a);
            delete o[l][u];
          }
        } else if (u) for (t in o) for (e in o[t]) u === e && Io(s, [t, u].join("."));
        else if (l) {
          if (o[l]) {
            for (e in o[l]) Io(s, [l, e].join("."));
            delete o[l];
          }
        } else {
          for (t in o) Io(s, t);
          !(function (t) {
            var e = t.getEventHolder();
            e.events && (e.events = {});
          })(i);
        }
      });
  }
  var Uo = Vt("isConcatSpreadable"),
    Fo = 9007199254740991,
    No = "Maximum allowed index exceeded",
    Bo =
      Wt >= 51 ||
      !c(function () {
        var t = [];
        return (t[Uo] = !1), t.concat()[0] !== t;
      }),
    Vo = qt("concat"),
    zo = function (t) {
      if (!w(t)) return !1;
      var e = t[Uo];
      return void 0 !== e ? !!e : It(t);
    };
  Dt(
    { target: "Array", proto: !0, forced: !Bo || !Vo },
    {
      concat: function (t) {
        var e,
          n,
          r,
          i,
          o,
          s = ce(this),
          a = Ae(s, 0),
          l = 0;
        for (e = -1, r = arguments.length; e < r; e++)
          if (zo((o = -1 === e ? s : arguments[e]))) {
            if (l + (i = dt(o.length)) > Fo) throw TypeError(No);
            for (n = 0; n < i; n++, l++) n in o && Ut(a, l, o[n]);
          } else {
            if (l >= Fo) throw TypeError(No);
            Ut(a, l++, o);
          }
        return (a.length = l), a;
      },
    },
  );
  var Go = Re.map;
  Dt(
    { target: "Array", proto: !0, forced: !qt("map") },
    {
      map: function (t) {
        return Go(this, t, arguments.length > 1 ? arguments[1] : void 0);
      },
    },
  );
  var Ho = Date.prototype,
    jo = "Invalid Date",
    Wo = "toString",
    Ko = Ho.toString,
    qo = Ho.getTime;
  new Date(NaN) + "" != jo &&
    it(Ho, Wo, function () {
      var t = qo.call(this);
      return t == t ? Ko.call(this) : jo;
    });
  var Xo = vi.trim,
    Yo = u.parseInt,
    $o = /^[+-]?0[Xx]/,
    Zo =
      8 !== Yo(hi + "08") || 22 !== Yo(hi + "0x16")
        ? function (t, e) {
            var n = Xo(String(t));
            return Yo(n, e >>> 0 || ($o.test(n) ? 16 : 10));
          }
        : Yo;
  Dt({ global: !0, forced: parseInt != Zo }, { parseInt: Zo });
  var Jo = "toString",
    Qo = RegExp.prototype,
    ts = Qo.toString,
    es = c(function () {
      return "/a/b" != ts.call({ source: "a", flags: "b" });
    }),
    ns = ts.name != Jo;
  function rs(t, e) {
    return (
      (function (t) {
        if (Array.isArray(t)) return t;
      })(t) ||
      (function (t, e) {
        if (
          Symbol.iterator in Object(t) ||
          "[object Arguments]" === Object.prototype.toString.call(t)
        ) {
          var n = [],
            r = !0,
            i = !1,
            o = void 0;
          try {
            for (
              var s, a = t[Symbol.iterator]();
              !(r = (s = a.next()).done) && (n.push(s.value), !e || n.length !== e);
              r = !0
            );
          } catch (t) {
            (i = !0), (o = t);
          } finally {
            try {
              r || null == a.return || a.return();
            } finally {
              if (i) throw o;
            }
          }
          return n;
        }
      })(t, e) ||
      (function () {
        throw new TypeError("Invalid attempt to destructure non-iterable instance");
      })()
    );
  }
  function is(t, e) {
    for (var n = 0; n < e.length; n++) {
      var r = e[n];
      (r.enumerable = r.enumerable || !1),
        (r.configurable = !0),
        "value" in r && (r.writable = !0),
        Object.defineProperty(t, r.key, r);
    }
  }
  function os(t, e, n) {
    return e && is(t.prototype, e), n && is(t, n), t;
  }
  function ss(t) {
    return 4 === t.length
      ? [
          "#",
          t.substring(1, 2),
          t.substring(1, 2),
          t.substring(2, 3),
          t.substring(2, 3),
          t.substring(3, 4),
          t.substring(3, 4),
        ].join("")
      : t;
  }
  function as(t) {
    var e = Math.round(t),
      n = Math.max(0, Math.min(255, e)).toString(16);
    return 1 === n.length ? "0" + n : n;
  }
  function ls(t, e) {
    for (var n = e.length; n--; ) if (null == t[e[n]]) return !1;
    return !0;
  }
  function us(t, e) {
    var n = ls(t, "rgb")
      ? { _a: t.r, _b: t.g, _c: t.b, space: "rgb" }
      : ls(t, "xyz")
        ? { _a: t.x, _b: t.y, _c: t.z, _d: 0, space: "xyz" }
        : ls(t, "hsl")
          ? { _a: t.h, _b: t.s, _c: t.l, _d: 0, space: "hsl" }
          : ls(t, "lab")
            ? { _a: t.l, _b: t.a, _c: t.b, _d: 0, space: "lab" }
            : ls(t, "lch")
              ? { _a: t.l, _b: t.c, _c: t.h, _d: 0, space: "lch" }
              : ls(t, "cmyk")
                ? { _a: t.c, _b: t.m, _c: t.y, _d: t.k, space: "cmyk" }
                : { _a: 0, _b: 0, _c: 0, space: "rgb" };
    return (n.space = e || n.space), n;
  }
  function cs(t, e, n) {
    return (
      n < 0 && (n += 1),
      n > 1 && (n -= 1),
      n < 1 / 6 ? t + 6 * (e - t) * n : n < 0.5 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t
    );
  }
  (es || ns) &&
    it(
      RegExp.prototype,
      Jo,
      function () {
        var t = k(this),
          e = String(t.source),
          n = t.flags;
        return (
          "/" +
          e +
          "/" +
          String(void 0 === n && t instanceof RegExp && !("flags" in Qo) ? Gr.call(t) : n)
        );
      },
      { unsafe: !0 },
    );
  var hs = (function () {
      function t() {
        Ri(this, t), this.init.apply(this, arguments);
      }
      return (
        os(
          t,
          [
            {
              key: "init",
              value: function () {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                  e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                  n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                  r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "rgb";
                if (((t = t || 0), this.space))
                  for (var o in this.space) delete this[this.space[o]];
                if ("number" == typeof t)
                  (i = "string" == typeof r ? r : i),
                    (r = "string" == typeof r ? 0 : r),
                    Object.assign(this, { _a: t, _b: e, _c: n, _d: r, space: i });
                else if (t instanceof Array)
                  (this.space = e || ("string" == typeof t[3] ? t[3] : t[4]) || "rgb"),
                    Object.assign(this, { _a: t[0], _b: t[1], _c: t[2], _d: t[3] || 0 });
                else if (t instanceof Object) {
                  var s = us(t, e);
                  Object.assign(this, s);
                } else if ("string" == typeof t)
                  if (po.test(t)) {
                    var a = t.replace(co, ""),
                      l = ao
                        .exec(a)
                        .slice(1, 4)
                        .map(function (t) {
                          return parseInt(t);
                        }),
                      u = rs(l, 3),
                      c = u[0],
                      h = u[1],
                      d = u[2];
                    Object.assign(this, { _a: c, _b: h, _c: d, _d: 0, space: "rgb" });
                  } else {
                    if (!ho.test(t))
                      throw Error("Unsupported string format, can't construct Color");
                    var p = function (t) {
                        return parseInt(t, 16);
                      },
                      f = so.exec(ss(t)).map(p),
                      m = rs(f, 4),
                      v = m[1],
                      g = m[2],
                      _ = m[3];
                    Object.assign(this, { _a: v, _b: g, _c: _, _d: 0, space: "rgb" });
                  }
                var b = this._a,
                  y = this._b,
                  x = this._c,
                  w = this._d,
                  S =
                    "rgb" === this.space
                      ? { r: b, g: y, b: x }
                      : "xyz" === this.space
                        ? { x: b, y: y, z: x }
                        : "hsl" === this.space
                          ? { h: b, s: y, l: x }
                          : "lab" === this.space
                            ? { l: b, a: y, b: x }
                            : "lch" === this.space
                              ? { l: b, c: y, h: x }
                              : "cmyk" === this.space
                                ? { c: b, m: y, y: x, k: w }
                                : {};
                Object.assign(this, S);
              },
            },
            {
              key: "rgb",
              value: function () {
                if ("rgb" === this.space) return this;
                if ("lab" === (R = this.space) || "xyz" === R || "lch" === R) {
                  var e = this.x,
                    n = this.y,
                    r = this.z;
                  if ("lab" === this.space || "lch" === this.space) {
                    var i = this.l,
                      o = this.a,
                      s = this.b;
                    if ("lch" === this.space) {
                      var a = this.c,
                        l = this.h,
                        u = Math.PI / 180;
                      (o = a * Math.cos(u * l)), (s = a * Math.sin(u * l));
                    }
                    var c = (i + 16) / 116,
                      h = o / 500 + c,
                      d = c - s / 200,
                      p = 16 / 116,
                      f = 0.008856,
                      m = 7.787;
                    (e = 0.95047 * (Math.pow(h, 3) > f ? Math.pow(h, 3) : (h - p) / m)),
                      (n = 1 * (Math.pow(c, 3) > f ? Math.pow(c, 3) : (c - p) / m)),
                      (r = 1.08883 * (Math.pow(d, 3) > f ? Math.pow(d, 3) : (d - p) / m));
                  }
                  var v = 3.2406 * e + -1.5372 * n + -0.4986 * r,
                    g = -0.9689 * e + 1.8758 * n + 0.0415 * r,
                    _ = 0.0557 * e + -0.204 * n + 1.057 * r,
                    b = Math.pow,
                    y = 0.0031308;
                  return new t(
                    255 * (v > y ? 1.055 * b(v, 1 / 2.4) - 0.055 : 12.92 * v),
                    255 * (g > y ? 1.055 * b(g, 1 / 2.4) - 0.055 : 12.92 * g),
                    255 * (_ > y ? 1.055 * b(_, 1 / 2.4) - 0.055 : 12.92 * _),
                  );
                }
                if ("hsl" === this.space) {
                  var x = this.h,
                    w = this.s,
                    S = this.l;
                  if (((x /= 360), (S /= 100), 0 === (w /= 100))) return new t((S *= 255), S, S);
                  var M = S < 0.5 ? S * (1 + w) : S + w - S * w,
                    T = 2 * S - M;
                  return new t(
                    255 * cs(T, M, x + 1 / 3),
                    255 * cs(T, M, x),
                    255 * cs(T, M, x - 1 / 3),
                  );
                }
                if ("cmyk" === this.space) {
                  var E = this.c,
                    A = this.m,
                    C = this.y,
                    P = this.k;
                  return new t(
                    255 * (1 - Math.min(1, E * (1 - P) + P)),
                    255 * (1 - Math.min(1, A * (1 - P) + P)),
                    255 * (1 - Math.min(1, C * (1 - P) + P)),
                  );
                }
                return this;
                var R;
              },
            },
            {
              key: "lab",
              value: function () {
                var e = this.xyz(),
                  n = e.x,
                  r = e.y;
                return new t(116 * r - 16, 500 * (n - r), 200 * (r - e.z), "lab");
              },
            },
            {
              key: "xyz",
              value: function () {
                var e = this.rgb(),
                  n = rs(
                    [e._a, e._b, e._c].map(function (t) {
                      return t / 255;
                    }),
                    3,
                  ),
                  r = n[0],
                  i = n[1],
                  o = n[2],
                  s = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92,
                  a = i > 0.04045 ? Math.pow((i + 0.055) / 1.055, 2.4) : i / 12.92,
                  l = o > 0.04045 ? Math.pow((o + 0.055) / 1.055, 2.4) : o / 12.92,
                  u = (0.4124 * s + 0.3576 * a + 0.1805 * l) / 0.95047,
                  c = (0.2126 * s + 0.7152 * a + 0.0722 * l) / 1,
                  h = (0.0193 * s + 0.1192 * a + 0.9505 * l) / 1.08883;
                return new t(
                  u > 0.008856 ? Math.pow(u, 1 / 3) : 7.787 * u + 16 / 116,
                  c > 0.008856 ? Math.pow(c, 1 / 3) : 7.787 * c + 16 / 116,
                  h > 0.008856 ? Math.pow(h, 1 / 3) : 7.787 * h + 16 / 116,
                  "xyz",
                );
              },
            },
            {
              key: "lch",
              value: function () {
                var e = this.lab(),
                  n = e.l,
                  r = e.a,
                  i = e.b,
                  o = Math.sqrt(Math.pow(r, 2) + Math.pow(i, 2)),
                  s = (180 * Math.atan2(i, r)) / Math.PI;
                return s < 0 && (s = 360 - (s *= -1)), new t(n, o, s, "lch");
              },
            },
            {
              key: "hsl",
              value: function () {
                var e = this.rgb(),
                  n = rs(
                    [e._a, e._b, e._c].map(function (t) {
                      return t / 255;
                    }),
                    3,
                  ),
                  r = n[0],
                  i = n[1],
                  o = n[2],
                  s = Math.max(r, i, o),
                  a = Math.min(r, i, o),
                  l = (s + a) / 2,
                  u = s === a,
                  c = s - a;
                return new t(
                  360 *
                    (u
                      ? 0
                      : s === r
                        ? ((i - o) / c + (i < o ? 6 : 0)) / 6
                        : s === i
                          ? ((o - r) / c + 2) / 6
                          : s === o
                            ? ((r - i) / c + 4) / 6
                            : 0),
                  100 * (u ? 0 : l > 0.5 ? c / (2 - s - a) : c / (s + a)),
                  100 * l,
                  "hsl",
                );
              },
            },
            {
              key: "cmyk",
              value: function () {
                var e = this.rgb(),
                  n = rs(
                    [e._a, e._b, e._c].map(function (t) {
                      return t / 255;
                    }),
                    3,
                  ),
                  r = n[0],
                  i = n[1],
                  o = n[2],
                  s = Math.min(1 - r, 1 - i, 1 - o);
                return 1 === s
                  ? new t(0, 0, 0, 1, "cmyk")
                  : new t(
                      (1 - r - s) / (1 - s),
                      (1 - i - s) / (1 - s),
                      (1 - o - s) / (1 - s),
                      s,
                      "cmyk",
                    );
              },
            },
            {
              key: "_clamped",
              value: function () {
                var t = this.rgb(),
                  e = t._a,
                  n = t._b,
                  r = t._c,
                  i = Math.max,
                  o = Math.min,
                  s = Math.round;
                return [e, n, r].map(function (t) {
                  return i(0, o(s(t), 255));
                });
              },
            },
            {
              key: "toHex",
              value: function () {
                var t = rs(this._clamped().map(as), 3),
                  e = t[0],
                  n = t[1],
                  r = t[2];
                return "#".concat(e).concat(n).concat(r);
              },
            },
            {
              key: "toString",
              value: function () {
                return this.toHex();
              },
            },
            {
              key: "toRgb",
              value: function () {
                var t = rs(this._clamped(), 3),
                  e = t[0],
                  n = t[1],
                  r = t[2];
                return "rgb(".concat(e, ",").concat(n, ",").concat(r, ")");
              },
            },
            {
              key: "toArray",
              value: function () {
                return [this._a, this._b, this._c, this._d, this.space];
              },
            },
          ],
          [
            {
              key: "random",
              value: function () {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "vibrant",
                  n = arguments.length > 1 ? arguments[1] : void 0,
                  r = Math.random,
                  i = Math.round,
                  o = Math.sin,
                  s = Math.PI;
                if ("vibrant" === e) {
                  var a = 24 * r() + 57,
                    l = 38 * r() + 45,
                    u = 360 * r(),
                    c = new t(a, l, u, "lch");
                  return c;
                }
                if ("sine" === e) {
                  var h = i(80 * o((2 * s * (n = null == n ? r() : n)) / 0.5 + 0.01) + 150),
                    d = i(50 * o((2 * s * n) / 0.5 + 4.6) + 200),
                    p = i(100 * o((2 * s * n) / 0.5 + 2.3) + 150),
                    f = new t(h, d, p);
                  return f;
                }
                if ("pastel" === e) {
                  var m = 8 * r() + 86,
                    v = 17 * r() + 9,
                    g = 360 * r(),
                    _ = new t(m, v, g, "lch");
                  return _;
                }
                if ("dark" === e) {
                  var b = 10 + 10 * r(),
                    y = 50 * r() + 86,
                    x = 360 * r(),
                    w = new t(b, y, x, "lch");
                  return w;
                }
                if ("rgb" === e) {
                  var S = 255 * r(),
                    M = 255 * r(),
                    T = 255 * r(),
                    E = new t(S, M, T);
                  return E;
                }
                if ("lab" === e) {
                  var A = 100 * r(),
                    C = 256 * r() - 128,
                    P = 256 * r() - 128,
                    R = new t(A, C, P, "lab");
                  return R;
                }
                if ("grey" === e) {
                  var L = 255 * r(),
                    k = new t(L, L, L);
                  return k;
                }
              },
            },
            {
              key: "test",
              value: function (t) {
                return "string" == typeof t && (ho.test(t) || po.test(t));
              },
            },
            {
              key: "isRgb",
              value: function (t) {
                return (
                  t && "number" == typeof t.r && "number" == typeof t.g && "number" == typeof t.b
                );
              },
            },
            {
              key: "isColor",
              value: function (e) {
                return e && (e instanceof t || this.isRgb(e) || this.test(e));
              },
            },
          ],
        ),
        t
      );
    })(),
    ds = c(function () {
      he(1);
    });
  function ps(t) {
    if (void 0 === t)
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return t;
  }
  function fs(t, e) {
    return !e || ("object" !== ue(e) && "function" != typeof e) ? ps(t) : e;
  }
  function ms(t) {
    return (
      (ms = Object.setPrototypeOf
        ? Object.getPrototypeOf
        : function (t) {
            return t.__proto__ || Object.getPrototypeOf(t);
          }),
      ms(t)
    );
  }
  function vs(t, e, n) {
    return (
      (vs =
        "undefined" != typeof Reflect && Reflect.get
          ? Reflect.get
          : function (t, e, n) {
              var r = (function (t, e) {
                for (; !Object.prototype.hasOwnProperty.call(t, e) && null !== (t = ms(t)); );
                return t;
              })(t, e);
              if (r) {
                var i = Object.getOwnPropertyDescriptor(r, e);
                return i.get ? i.get.call(n) : i.value;
              }
            }),
      vs(t, e, n || t)
    );
  }
  function gs(t, e) {
    return (
      (gs =
        Object.setPrototypeOf ||
        function (t, e) {
          return (t.__proto__ = e), t;
        }),
      gs(t, e)
    );
  }
  function _s(t, e) {
    if ("function" != typeof e && null !== e)
      throw new TypeError("Super expression must either be null or a function");
    (t.prototype = Object.create(e && e.prototype, {
      constructor: { value: t, writable: !0, configurable: !0 },
    })),
      e && gs(t, e);
  }
  Dt(
    { target: "Object", stat: !0, forced: ds },
    {
      keys: function (t) {
        return he(ce(t));
      },
    },
  ),
    ni("match", 1, function (t, e, n) {
      return [
        function (e) {
          var n = y(this),
            r = null == e ? void 0 : e[t];
          return void 0 !== r ? r.call(e, n) : new RegExp(e)[t](String(n));
        },
        function (t) {
          var r = n(e, t, this);
          if (r.done) return r.value;
          var i = k(t),
            o = String(this);
          if (!i.global) return oi(i, o);
          var s = i.unicode;
          i.lastIndex = 0;
          for (var a, l = [], u = 0; null !== (a = oi(i, o)); ) {
            var c = String(a[0]);
            (l[u] = c), "" === c && (i.lastIndex = ii(o, dt(i.lastIndex), s)), u++;
          }
          return 0 === u ? null : l;
        },
      ];
    });
  var bs = wt.f,
    ys = L.f,
    xs = D.f,
    ws = vi.trim,
    Ss = "Number",
    Ms = u.Number,
    Ts = Ms.prototype,
    Es = g(ge(Ts)) == Ss,
    As = function (t) {
      var e,
        n,
        r,
        i,
        o,
        s,
        a,
        l,
        u = S(t, !1);
      if ("string" == typeof u && u.length > 2)
        if (43 === (e = (u = ws(u)).charCodeAt(0)) || 45 === e) {
          if (88 === (n = u.charCodeAt(2)) || 120 === n) return NaN;
        } else if (48 === e) {
          switch (u.charCodeAt(1)) {
            case 66:
            case 98:
              (r = 2), (i = 49);
              break;
            case 79:
            case 111:
              (r = 8), (i = 55);
              break;
            default:
              return +u;
          }
          for (s = (o = u.slice(2)).length, a = 0; a < s; a++)
            if ((l = o.charCodeAt(a)) < 48 || l > i) return NaN;
          return parseInt(o, r);
        }
      return +u;
    };
  if (kt(Ss, !Ms(" 0o1") || !Ms("0b1") || Ms("+0x1"))) {
    for (
      var Cs,
        Ps = function (t) {
          var e = arguments.length < 1 ? 0 : t,
            n = this;
          return n instanceof Ps &&
            (Es
              ? c(function () {
                  Ts.valueOf.call(n);
                })
              : g(n) != Ss)
            ? hr(new Ms(As(e)), n, Ps)
            : As(e);
        },
        Rs = h
          ? bs(Ms)
          : "MAX_VALUE,MIN_VALUE,NaN,NEGATIVE_INFINITY,POSITIVE_INFINITY,EPSILON,isFinite,isInteger,isNaN,isSafeInteger,MAX_SAFE_INTEGER,MIN_SAFE_INTEGER,parseFloat,parseInt,isInteger".split(
              ",",
            ),
        Ls = 0;
      Rs.length > Ls;
      Ls++
    )
      T(Ms, (Cs = Rs[Ls])) && !T(Ps, Cs) && xs(Ps, Cs, ys(Ms, Cs));
    (Ps.prototype = Ts), (Ts.constructor = Ps), it(u, Ss, Ps);
  }
  var ks = vi.trim,
    Os = u.parseFloat,
    Ds =
      1 / Os(hi + "-0") != -1 / 0
        ? function (t) {
            var e = ks(String(t)),
              n = Os(e);
            return 0 === n && "-" == e.charAt(0) ? -0 : n;
          }
        : Os;
  Dt({ global: !0, forced: parseFloat != Ds }, { parseFloat: Ds });
  var Is = (function () {
    function t() {
      Ri(this, t), this.init.apply(this, arguments);
    }
    return (
      os(t, [
        {
          key: "init",
          value: function (t, e) {
            var n = 0,
              r = 0,
              i = Array.isArray(t)
                ? { x: t[0], y: t[1] }
                : "object" === ue(t)
                  ? { x: t.x, y: t.y }
                  : { x: t, y: e };
            return (this.x = null == i.x ? n : i.x), (this.y = null == i.y ? r : i.y), this;
          },
        },
        {
          key: "clone",
          value: function () {
            return new t(this);
          },
        },
        {
          key: "transform",
          value: function (t) {
            return this.clone().transformO(t);
          },
        },
        {
          key: "transformO",
          value: function (t) {
            Fs.isMatrixLike(t) || (t = new Fs(t));
            var e = this.x,
              n = this.y;
            return (this.x = t.a * e + t.c * n + t.e), (this.y = t.b * e + t.d * n + t.f), this;
          },
        },
        {
          key: "toArray",
          value: function () {
            return [this.x, this.y];
          },
        },
      ]),
      t
    );
  })();
  function Us(t, e, n) {
    return Math.abs(e - t) < (n || 1e-6);
  }
  var Fs = (function () {
    function t() {
      Ri(this, t), this.init.apply(this, arguments);
    }
    return (
      os(
        t,
        [
          {
            key: "init",
            value: function (e) {
              var n = t.fromArray([1, 0, 0, 1, 0, 0]);
              return (
                (e =
                  e instanceof ta
                    ? e.matrixify()
                    : "string" == typeof e
                      ? t.fromArray(e.split(go).map(parseFloat))
                      : Array.isArray(e)
                        ? t.fromArray(e)
                        : "object" === ue(e) && t.isMatrixLike(e)
                          ? e
                          : "object" === ue(e)
                            ? new t().transform(e)
                            : 6 === arguments.length
                              ? t.fromArray([].slice.call(arguments))
                              : n),
                (this.a = null != e.a ? e.a : n.a),
                (this.b = null != e.b ? e.b : n.b),
                (this.c = null != e.c ? e.c : n.c),
                (this.d = null != e.d ? e.d : n.d),
                (this.e = null != e.e ? e.e : n.e),
                (this.f = null != e.f ? e.f : n.f),
                this
              );
            },
          },
          {
            key: "clone",
            value: function () {
              return new t(this);
            },
          },
          {
            key: "transform",
            value: function (e) {
              if (t.isMatrixLike(e)) return new t(e).multiplyO(this);
              var n = t.formatTransforms(e),
                r = new Is(n.ox, n.oy).transform(this),
                i = r.x,
                o = r.y,
                s = new t()
                  .translateO(n.rx, n.ry)
                  .lmultiplyO(this)
                  .translateO(-i, -o)
                  .scaleO(n.scaleX, n.scaleY)
                  .skewO(n.skewX, n.skewY)
                  .shearO(n.shear)
                  .rotateO(n.theta)
                  .translateO(i, o);
              if (isFinite(n.px) || isFinite(n.py)) {
                var a = new Is(i, o).transform(s),
                  l = n.px ? n.px - a.x : 0,
                  u = n.py ? n.py - a.y : 0;
                s.translateO(l, u);
              }
              return s.translateO(n.tx, n.ty), s;
            },
          },
          {
            key: "compose",
            value: function (e) {
              e.origin && ((e.originX = e.origin[0]), (e.originY = e.origin[1]));
              var n = e.originX || 0,
                r = e.originY || 0,
                i = e.scaleX || 1,
                o = e.scaleY || 1,
                s = e.shear || 0,
                a = e.rotate || 0,
                l = e.translateX || 0,
                u = e.translateY || 0;
              return new t()
                .translateO(-n, -r)
                .scaleO(i, o)
                .shearO(s)
                .rotateO(a)
                .translateO(l, u)
                .lmultiplyO(this)
                .translateO(n, r);
            },
          },
          {
            key: "decompose",
            value: function () {
              var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                n = this.a,
                r = this.b,
                i = this.c,
                o = this.d,
                s = this.e,
                a = this.f,
                l = n * o - r * i,
                u = l > 0 ? 1 : -1,
                c = u * Math.sqrt(n * n + r * r),
                h = Math.atan2(u * r, u * n),
                d = (180 / Math.PI) * h,
                p = Math.cos(h),
                f = Math.sin(h),
                m = (n * i + r * o) / l,
                v = (i * c) / (m * n - r) || (o * c) / (m * r + n),
                g = s - t + t * p * c + e * (m * p * c - f * v),
                _ = a - e + t * f * c + e * (m * f * c + p * v);
              return {
                scaleX: c,
                scaleY: v,
                shear: m,
                rotate: d,
                translateX: g,
                translateY: _,
                originX: t,
                originY: e,
                a: this.a,
                b: this.b,
                c: this.c,
                d: this.d,
                e: this.e,
                f: this.f,
              };
            },
          },
          {
            key: "multiply",
            value: function (t) {
              return this.clone().multiplyO(t);
            },
          },
          {
            key: "multiplyO",
            value: function (e) {
              var n = e instanceof t ? e : new t(e);
              return t.matrixMultiply(this, n, this);
            },
          },
          {
            key: "lmultiply",
            value: function (t) {
              return this.clone().lmultiplyO(t);
            },
          },
          {
            key: "lmultiplyO",
            value: function (e) {
              var n = e instanceof t ? e : new t(e);
              return t.matrixMultiply(n, this, this);
            },
          },
          {
            key: "inverseO",
            value: function () {
              var t = this.a,
                e = this.b,
                n = this.c,
                r = this.d,
                i = this.e,
                o = this.f,
                s = t * r - e * n;
              if (!s) throw new Error("Cannot invert " + this);
              var a = r / s,
                l = -e / s,
                u = -n / s,
                c = t / s,
                h = -(a * i + u * o),
                d = -(l * i + c * o);
              return (
                (this.a = a),
                (this.b = l),
                (this.c = u),
                (this.d = c),
                (this.e = h),
                (this.f = d),
                this
              );
            },
          },
          {
            key: "inverse",
            value: function () {
              return this.clone().inverseO();
            },
          },
          {
            key: "translate",
            value: function (t, e) {
              return this.clone().translateO(t, e);
            },
          },
          {
            key: "translateO",
            value: function (t, e) {
              return (this.e += t || 0), (this.f += e || 0), this;
            },
          },
          {
            key: "scale",
            value: function (t, e, n, r) {
              var i;
              return (i = this.clone()).scaleO.apply(i, arguments);
            },
          },
          {
            key: "scaleO",
            value: function (t) {
              var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t,
                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
              3 === arguments.length && ((r = n), (n = e), (e = t));
              var i = this.a,
                o = this.b,
                s = this.c,
                a = this.d,
                l = this.e,
                u = this.f;
              return (
                (this.a = i * t),
                (this.b = o * e),
                (this.c = s * t),
                (this.d = a * e),
                (this.e = l * t - n * t + n),
                (this.f = u * e - r * e + r),
                this
              );
            },
          },
          {
            key: "rotate",
            value: function (t, e, n) {
              return this.clone().rotateO(t, e, n);
            },
          },
          {
            key: "rotateO",
            value: function (t) {
              var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
              t = bi(t);
              var r = Math.cos(t),
                i = Math.sin(t),
                o = this.a,
                s = this.b,
                a = this.c,
                l = this.d,
                u = this.e,
                c = this.f;
              return (
                (this.a = o * r - s * i),
                (this.b = s * r + o * i),
                (this.c = a * r - l * i),
                (this.d = l * r + a * i),
                (this.e = u * r - c * i + n * i - e * r + e),
                (this.f = c * r + u * i - e * i - n * r + n),
                this
              );
            },
          },
          {
            key: "flip",
            value: function (t, e) {
              return this.clone().flipO(t, e);
            },
          },
          {
            key: "flipO",
            value: function (t, e) {
              return "x" === t
                ? this.scaleO(-1, 1, e, 0)
                : "y" === t
                  ? this.scaleO(1, -1, 0, e)
                  : this.scaleO(-1, -1, t, e || t);
            },
          },
          {
            key: "shear",
            value: function (t, e, n) {
              return this.clone().shearO(t, e, n);
            },
          },
          {
            key: "shearO",
            value: function (t) {
              var e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                n = this.a,
                r = this.b,
                i = this.c,
                o = this.d,
                s = this.e,
                a = this.f;
              return (this.a = n + r * t), (this.c = i + o * t), (this.e = s + a * t - e * t), this;
            },
          },
          {
            key: "skew",
            value: function (t, e, n, r) {
              var i;
              return (i = this.clone()).skewO.apply(i, arguments);
            },
          },
          {
            key: "skewO",
            value: function (t) {
              var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t,
                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
              3 === arguments.length && ((r = n), (n = e), (e = t)), (t = bi(t)), (e = bi(e));
              var i = Math.tan(t),
                o = Math.tan(e),
                s = this.a,
                a = this.b,
                l = this.c,
                u = this.d,
                c = this.e,
                h = this.f;
              return (
                (this.a = s + a * i),
                (this.b = a + s * o),
                (this.c = l + u * i),
                (this.d = u + l * o),
                (this.e = c + h * i - r * i),
                (this.f = h + c * o - n * o),
                this
              );
            },
          },
          {
            key: "skewX",
            value: function (t, e, n) {
              return this.skew(t, 0, e, n);
            },
          },
          {
            key: "skewXO",
            value: function (t, e, n) {
              return this.skewO(t, 0, e, n);
            },
          },
          {
            key: "skewY",
            value: function (t, e, n) {
              return this.skew(0, t, e, n);
            },
          },
          {
            key: "skewYO",
            value: function (t, e, n) {
              return this.skewO(0, t, e, n);
            },
          },
          {
            key: "aroundO",
            value: function (t, e, n) {
              var r = t || 0,
                i = e || 0;
              return this.translateO(-r, -i).lmultiplyO(n).translateO(r, i);
            },
          },
          {
            key: "around",
            value: function (t, e, n) {
              return this.clone().aroundO(t, e, n);
            },
          },
          {
            key: "equals",
            value: function (e) {
              var n = new t(e);
              return (
                Us(this.a, n.a) &&
                Us(this.b, n.b) &&
                Us(this.c, n.c) &&
                Us(this.d, n.d) &&
                Us(this.e, n.e) &&
                Us(this.f, n.f)
              );
            },
          },
          {
            key: "toString",
            value: function () {
              return (
                "matrix(" +
                this.a +
                "," +
                this.b +
                "," +
                this.c +
                "," +
                this.d +
                "," +
                this.e +
                "," +
                this.f +
                ")"
              );
            },
          },
          {
            key: "toArray",
            value: function () {
              return [this.a, this.b, this.c, this.d, this.e, this.f];
            },
          },
          {
            key: "valueOf",
            value: function () {
              return { a: this.a, b: this.b, c: this.c, d: this.d, e: this.e, f: this.f };
            },
          },
        ],
        [
          {
            key: "fromArray",
            value: function (t) {
              return { a: t[0], b: t[1], c: t[2], d: t[3], e: t[4], f: t[5] };
            },
          },
          {
            key: "isMatrixLike",
            value: function (t) {
              return (
                null != t.a ||
                null != t.b ||
                null != t.c ||
                null != t.d ||
                null != t.e ||
                null != t.f
              );
            },
          },
          {
            key: "formatTransforms",
            value: function (t) {
              var e = "both" === t.flip || !0 === t.flip,
                n = t.flip && (e || "x" === t.flip) ? -1 : 1,
                r = t.flip && (e || "y" === t.flip) ? -1 : 1,
                i =
                  t.skew && t.skew.length
                    ? t.skew[0]
                    : isFinite(t.skew)
                      ? t.skew
                      : isFinite(t.skewX)
                        ? t.skewX
                        : 0,
                o =
                  t.skew && t.skew.length
                    ? t.skew[1]
                    : isFinite(t.skew)
                      ? t.skew
                      : isFinite(t.skewY)
                        ? t.skewY
                        : 0,
                s =
                  t.scale && t.scale.length
                    ? t.scale[0] * n
                    : isFinite(t.scale)
                      ? t.scale * n
                      : isFinite(t.scaleX)
                        ? t.scaleX * n
                        : n,
                a =
                  t.scale && t.scale.length
                    ? t.scale[1] * r
                    : isFinite(t.scale)
                      ? t.scale * r
                      : isFinite(t.scaleY)
                        ? t.scaleY * r
                        : r,
                l = t.shear || 0,
                u = t.rotate || t.theta || 0,
                c = new Is(t.origin || t.around || t.ox || t.originX, t.oy || t.originY),
                h = c.x,
                d = c.y,
                p = new Is(t.position || t.px || t.positionX, t.py || t.positionY),
                f = p.x,
                m = p.y,
                v = new Is(t.translate || t.tx || t.translateX, t.ty || t.translateY),
                g = v.x,
                _ = v.y,
                b = new Is(t.relative || t.rx || t.relativeX, t.ry || t.relativeY);
              return {
                scaleX: s,
                scaleY: a,
                skewX: i,
                skewY: o,
                shear: l,
                theta: u,
                rx: b.x,
                ry: b.y,
                tx: g,
                ty: _,
                ox: h,
                oy: d,
                px: f,
                py: m,
              };
            },
          },
          {
            key: "matrixMultiply",
            value: function (t, e, n) {
              var r = t.a * e.a + t.c * e.b,
                i = t.b * e.a + t.d * e.b,
                o = t.a * e.c + t.c * e.d,
                s = t.b * e.c + t.d * e.d,
                a = t.e + t.a * e.e + t.c * e.f,
                l = t.f + t.b * e.e + t.d * e.f;
              return (n.a = r), (n.b = i), (n.c = o), (n.d = s), (n.e = a), (n.f = l), n;
            },
          },
        ],
      ),
      t
    );
  })();
  function Ns() {
    if (!Ns.nodes) {
      var t = Ii().size(2, 0);
      (t.node.style.cssText = [
        "opacity: 0",
        "position: absolute",
        "left: -100%",
        "top: -100%",
        "overflow: hidden",
      ].join(";")),
        t.attr("focusable", "false"),
        t.attr("aria-hidden", "true");
      var e = t.path().node;
      Ns.nodes = { svg: t, path: e };
    }
    if (!Ns.nodes.svg.node.parentNode) {
      var n = Pi.document.body || Pi.document.documentElement;
      Ns.nodes.svg.addTo(n);
    }
    return Ns.nodes;
  }
  function Bs(t) {
    return !(t.width || t.height || t.x || t.y);
  }
  Bi(Fs, "Matrix");
  var Vs = (function () {
    function t() {
      Ri(this, t), this.init.apply(this, arguments);
    }
    return (
      os(t, [
        {
          key: "init",
          value: function (t) {
            var e = [0, 0, 0, 0];
            return (
              (t =
                "string" == typeof t
                  ? t.split(go).map(parseFloat)
                  : Array.isArray(t)
                    ? t
                    : "object" === ue(t)
                      ? [
                          null != t.left ? t.left : t.x,
                          null != t.top ? t.top : t.y,
                          t.width,
                          t.height,
                        ]
                      : 4 === arguments.length
                        ? [].slice.call(arguments)
                        : e),
              (this.x = t[0] || 0),
              (this.y = t[1] || 0),
              (this.width = this.w = t[2] || 0),
              (this.height = this.h = t[3] || 0),
              (this.x2 = this.x + this.w),
              (this.y2 = this.y + this.h),
              (this.cx = this.x + this.w / 2),
              (this.cy = this.y + this.h / 2),
              this
            );
          },
        },
        {
          key: "merge",
          value: function (e) {
            var n = Math.min(this.x, e.x),
              r = Math.min(this.y, e.y);
            return new t(
              n,
              r,
              Math.max(this.x + this.width, e.x + e.width) - n,
              Math.max(this.y + this.height, e.y + e.height) - r,
            );
          },
        },
        {
          key: "transform",
          value: function (e) {
            e instanceof Fs || (e = new Fs(e));
            var n = 1 / 0,
              r = -1 / 0,
              i = 1 / 0,
              o = -1 / 0;
            return (
              [
                new Is(this.x, this.y),
                new Is(this.x2, this.y),
                new Is(this.x, this.y2),
                new Is(this.x2, this.y2),
              ].forEach(function (t) {
                (t = t.transform(e)),
                  (n = Math.min(n, t.x)),
                  (r = Math.max(r, t.x)),
                  (i = Math.min(i, t.y)),
                  (o = Math.max(o, t.y));
              }),
              new t(n, i, r - n, o - i)
            );
          },
        },
        {
          key: "addOffset",
          value: function () {
            return (this.x += Pi.window.pageXOffset), (this.y += Pi.window.pageYOffset), this;
          },
        },
        {
          key: "toString",
          value: function () {
            return this.x + " " + this.y + " " + this.width + " " + this.height;
          },
        },
        {
          key: "toArray",
          value: function () {
            return [this.x, this.y, this.width, this.height];
          },
        },
        {
          key: "isNulled",
          value: function () {
            return Bs(this);
          },
        },
      ]),
      t
    );
  })();
  function zs(t, e) {
    var n, r;
    try {
      if (
        Bs((n = t(this.node))) &&
        (r = this.node) !== Pi.document &&
        !(
          Pi.document.documentElement.contains ||
          function (t) {
            for (; t.parentNode; ) t = t.parentNode;
            return t === Pi.document;
          }
        ).call(Pi.document.documentElement, r)
      )
        throw new Error("Element not in the dom");
    } catch (t) {
      n = e(this);
    }
    return n;
  }
  Ur({
    viewbox: {
      viewbox: function (t, e, n, r) {
        return null == t ? new Vs(this.attr("viewBox")) : this.attr("viewBox", new Vs(t, e, n, r));
      },
      zoom: function (t, e) {
        var n = this.node.clientWidth,
          r = this.node.clientHeight,
          i = this.viewbox();
        if (!n && !r) {
          var o = window.getComputedStyle(this.node);
          (n = parseFloat(o.getPropertyValue("width"))),
            (r = parseFloat(o.getPropertyValue("height")));
        }
        var s = n / i.width,
          a = r / i.height,
          l = Math.min(s, a);
        if (null == t) return l;
        var u = l / t;
        u === 1 / 0 && (u = Number.MIN_VALUE), (e = e || new Is(n / 2 / s + i.x, r / 2 / a + i.y));
        var c = new Vs(i).transform(new Fs({ scale: u, origin: e }));
        return this.viewbox(c);
      },
    },
  }),
    Bi(Vs, "Box");
  var Gs = (function () {
      try {
        return Function(
          "name",
          "baseClass",
          "_constructor",
          [
            "baseClass = baseClass || Array",
            "return {",
            "  [name]: class extends baseClass {",
            "    constructor (...args) {",
            "      super(...args)",
            "      _constructor && _constructor.apply(this, args)",
            "    }",
            "  }",
            "}[name]",
          ].join("\n"),
        );
      } catch (t) {
        return function (t) {
          var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Array,
            n = arguments.length > 2 ? arguments[2] : void 0,
            r = function () {
              e.apply(this, arguments), n && n.apply(this, arguments);
            };
          return (
            (r.prototype = Object.create(e.prototype)),
            (r.prototype.constructor = r),
            (r.prototype.map = function (t) {
              var e = new r();
              return e.push.apply(e, Array.prototype.map.call(this, t)), e;
            }),
            r
          );
        };
      }
    })(),
    Hs = Gs("List", Array, function () {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      if ("number" == typeof t) return this;
      (this.length = 0), this.push.apply(this, Or(t));
    });
  Hi(Hs, {
    each: function (t) {
      for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), r = 1; r < e; r++)
        n[r - 1] = arguments[r];
      return "function" == typeof t
        ? this.map(function (e) {
            return t.call(e, e);
          })
        : this.map(function (e) {
            return e[t].apply(e, n);
          });
    },
    toArray: function () {
      return Array.prototype.concat.apply([], this);
    },
  });
  var js = ["toArray", "constructor", "each"];
  function Ws(t, e) {
    return new Hs(
      _i((e || Pi.document).querySelectorAll(t), function (t) {
        return Fi(t);
      }),
    );
  }
  Hs.extend = function (t) {
    (t = t.reduce(function (t, e) {
      return (
        js.includes(e) ||
          "_" === e[0] ||
          (t[e] = function () {
            for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++) n[r] = arguments[r];
            return this.each.apply(this, [e].concat(n));
          }),
        t
      );
    }, {})),
      Hi(Hs, t);
  };
  var Ks = (function (t) {
    function e() {
      var t,
        n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        r = n.events,
        i = void 0 === r ? {} : r;
      return Ri(this, e), ((t = fs(this, ms(e).call(this))).events = i), t;
    }
    return (
      _s(e, t),
      os(e, [
        { key: "addEventListener", value: function () {} },
        {
          key: "dispatch",
          value: function (t, e) {
            return (function (t, e, n) {
              var r = Oo(t);
              return (
                e instanceof Pi.window.Event ||
                  (e = new Pi.window.CustomEvent(e, { detail: n, cancelable: !0 })),
                r.dispatchEvent(e),
                e
              );
            })(this, t, e);
          },
        },
        {
          key: "dispatchEvent",
          value: function (t) {
            var e = this.getEventHolder().events;
            if (!e) return !0;
            var n = e[t.type];
            for (var r in n) for (var i in n[r]) n[r][i](t);
            return !t.defaultPrevented;
          },
        },
        {
          key: "fire",
          value: function (t, e) {
            return this.dispatch(t, e), this;
          },
        },
        {
          key: "getEventHolder",
          value: function () {
            return this;
          },
        },
        {
          key: "getEventTarget",
          value: function () {
            return this;
          },
        },
        {
          key: "off",
          value: function (t, e) {
            return Io(this, t, e), this;
          },
        },
        {
          key: "on",
          value: function (t, e, n, r) {
            return Do(this, t, e, n, r), this;
          },
        },
        { key: "removeEventListener", value: function () {} },
      ]),
      e
    );
  })(Li);
  function qs() {}
  Bi(Ks, "EventTarget");
  var Xs = { duration: 400, ease: ">", delay: 0 },
    Ys = {
      "fill-opacity": 1,
      "stroke-opacity": 1,
      "stroke-width": 0,
      "stroke-linejoin": "miter",
      "stroke-linecap": "butt",
      fill: "#000000",
      stroke: "#000000",
      opacity: 1,
      x: 0,
      y: 0,
      cx: 0,
      cy: 0,
      width: 0,
      height: 0,
      r: 0,
      rx: 0,
      ry: 0,
      offset: 0,
      "stop-opacity": 1,
      "stop-color": "#000000",
      "text-anchor": "start",
    },
    $s = Gs("SVGArray", Array, function (t) {
      this.init(t);
    });
  Hi($s, {
    init: function (t) {
      return (
        "number" == typeof t || ((this.length = 0), this.push.apply(this, Or(this.parse(t)))), this
      );
    },
    toArray: function () {
      return Array.prototype.concat.apply([], this);
    },
    toString: function () {
      return this.join(" ");
    },
    valueOf: function () {
      var t = [];
      return t.push.apply(t, Or(this)), t;
    },
    parse: function () {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      return t instanceof Array ? t : t.trim().split(go).map(parseFloat);
    },
    clone: function () {
      return new this.constructor(this);
    },
    toSet: function () {
      return new Set(this);
    },
  });
  var Zs = (function () {
      function t() {
        Ri(this, t), this.init.apply(this, arguments);
      }
      return (
        os(t, [
          {
            key: "init",
            value: function (e, n) {
              return (
                (n = Array.isArray(e) ? e[1] : n),
                (e = Array.isArray(e) ? e[0] : e),
                (this.value = 0),
                (this.unit = n || ""),
                "number" == typeof e
                  ? (this.value = isNaN(e) ? 0 : isFinite(e) ? e : e < 0 ? -34e37 : 34e37)
                  : "string" == typeof e
                    ? (n = e.match(oo)) &&
                      ((this.value = parseFloat(n[1])),
                      "%" === n[5] ? (this.value /= 100) : "s" === n[5] && (this.value *= 1e3),
                      (this.unit = n[5]))
                    : e instanceof t && ((this.value = e.valueOf()), (this.unit = e.unit)),
                this
              );
            },
          },
          {
            key: "toString",
            value: function () {
              return (
                ("%" === this.unit
                  ? ~~(1e8 * this.value) / 1e6
                  : "s" === this.unit
                    ? this.value / 1e3
                    : this.value) + this.unit
              );
            },
          },
          {
            key: "toJSON",
            value: function () {
              return this.toString();
            },
          },
          {
            key: "toArray",
            value: function () {
              return [this.value, this.unit];
            },
          },
          {
            key: "valueOf",
            value: function () {
              return this.value;
            },
          },
          {
            key: "plus",
            value: function (e) {
              return (e = new t(e)), new t(this + e, this.unit || e.unit);
            },
          },
          {
            key: "minus",
            value: function (e) {
              return (e = new t(e)), new t(this - e, this.unit || e.unit);
            },
          },
          {
            key: "times",
            value: function (e) {
              return (e = new t(e)), new t(this * e, this.unit || e.unit);
            },
          },
          {
            key: "divide",
            value: function (e) {
              return (e = new t(e)), new t(this / e, this.unit || e.unit);
            },
          },
          {
            key: "convert",
            value: function (e) {
              return new t(this.value, e);
            },
          },
        ]),
        t
      );
    })(),
    Js = [];
  var Qs = (function (t) {
    function e(t, n) {
      var r;
      return (
        Ri(this, e),
        ((r = fs(this, ms(e).call(this, t))).node = t),
        (r.type = t.nodeName),
        n && t !== n && r.attr(n),
        r
      );
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "add",
          value: function (t, e) {
            return (
              (t = Ii(t)),
              null == e
                ? this.node.appendChild(t.node)
                : t.node !== this.node.childNodes[e] &&
                  this.node.insertBefore(t.node, this.node.childNodes[e]),
              this
            );
          },
        },
        {
          key: "addTo",
          value: function (t) {
            return Ii(t).put(this);
          },
        },
        {
          key: "children",
          value: function () {
            return new Hs(
              _i(this.node.children, function (t) {
                return Fi(t);
              }),
            );
          },
        },
        {
          key: "clear",
          value: function () {
            for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
            return this;
          },
        },
        {
          key: "clone",
          value: function () {
            return this.writeDataToDom(), Gi(this.node.cloneNode(!0));
          },
        },
        {
          key: "each",
          value: function (t, e) {
            var n,
              r,
              i = this.children();
            for (n = 0, r = i.length; n < r; n++) t.apply(i[n], [n, i]), e && i[n].each(t, e);
            return this;
          },
        },
        {
          key: "element",
          value: function (t) {
            return this.put(new e(Di(t)));
          },
        },
        {
          key: "first",
          value: function () {
            return Fi(this.node.firstChild);
          },
        },
        {
          key: "get",
          value: function (t) {
            return Fi(this.node.childNodes[t]);
          },
        },
        {
          key: "getEventHolder",
          value: function () {
            return this.node;
          },
        },
        {
          key: "getEventTarget",
          value: function () {
            return this.node;
          },
        },
        {
          key: "has",
          value: function (t) {
            return this.index(t) >= 0;
          },
        },
        {
          key: "id",
          value: function (t) {
            return (
              void 0 !== t || this.node.id || (this.node.id = zi(this.type)), this.attr("id", t)
            );
          },
        },
        {
          key: "index",
          value: function (t) {
            return [].slice.call(this.node.childNodes).indexOf(t.node);
          },
        },
        {
          key: "last",
          value: function () {
            return Fi(this.node.lastChild);
          },
        },
        {
          key: "matches",
          value: function (t) {
            var e = this.node;
            return (
              e.matches ||
              e.matchesSelector ||
              e.msMatchesSelector ||
              e.mozMatchesSelector ||
              e.webkitMatchesSelector ||
              e.oMatchesSelector
            ).call(e, t);
          },
        },
        {
          key: "parent",
          value: function (t) {
            var e = this;
            if (!e.node.parentNode) return null;
            if (((e = Fi(e.node.parentNode)), !t)) return e;
            for (; e; ) {
              if ("string" == typeof t ? e.matches(t) : e instanceof t) return e;
              if (
                !e.node.parentNode ||
                "#document" === e.node.parentNode.nodeName ||
                "#document-fragment" === e.node.parentNode.nodeName
              )
                return null;
              e = Fi(e.node.parentNode);
            }
          },
        },
        {
          key: "put",
          value: function (t, e) {
            return this.add(t, e), t;
          },
        },
        {
          key: "putIn",
          value: function (t) {
            return Ii(t).add(this);
          },
        },
        {
          key: "remove",
          value: function () {
            return this.parent() && this.parent().removeElement(this), this;
          },
        },
        {
          key: "removeElement",
          value: function (t) {
            return this.node.removeChild(t.node), this;
          },
        },
        {
          key: "replace",
          value: function (t) {
            return (t = Ii(t)), this.node.parentNode.replaceChild(t.node, this.node), t;
          },
        },
        {
          key: "round",
          value: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2,
              e = arguments.length > 1 ? arguments[1] : void 0,
              n = Math.pow(10, t),
              r = this.attr();
            e || (e = Object.keys(r));
            var i = {};
            return (
              e.forEach(function (t) {
                i[t] = Math.round(r[t] * n) / n;
              }),
              this.attr(i),
              this
            );
          },
        },
        {
          key: "toString",
          value: function () {
            return this.id();
          },
        },
        {
          key: "svg",
          value: function (t, e) {
            var n, r, i;
            if ((!1 === t && ((e = !1), (t = null)), null == t || "function" == typeof t)) {
              (e = null == e || e), this.writeDataToDom();
              var o = this;
              if (null != t) {
                if (((o = Fi(o.node.cloneNode(!0))), e)) {
                  var s = t(o);
                  if (((o = s || o), !1 === s)) return "";
                }
                o.each(function () {
                  var e = t(this),
                    n = e || this;
                  !1 === e ? this.remove() : e && this !== n && this.replace(n);
                }, !0);
              }
              return e ? o.node.outerHTML : o.node.innerHTML;
            }
            for (
              e = null != e && e,
                n = Pi.document.createElementNS(Ti, "svg"),
                i = Pi.document.createDocumentFragment(),
                n.innerHTML = t,
                r = n.children.length;
              r--;

            )
              i.appendChild(n.firstElementChild);
            var a = this.parent();
            return e ? this.replace(i) && a : this.add(i);
          },
        },
        {
          key: "words",
          value: function (t) {
            return (this.node.textContent = t), this;
          },
        },
        {
          key: "writeDataToDom",
          value: function () {
            return (
              this.each(function () {
                this.writeDataToDom();
              }),
              this
            );
          },
        },
      ]),
      e
    );
  })(Ks);
  Hi(Qs, {
    attr: function (t, e, n) {
      var r = this;
      if (null == t) {
        (t = {}), (e = this.node.attributes);
        var i = !0,
          o = !1,
          s = void 0;
        try {
          for (var a, l = e[Symbol.iterator](); !(i = (a = l.next()).done); i = !0) {
            var u = a.value;
            t[u.nodeName] = mo.test(u.nodeValue) ? parseFloat(u.nodeValue) : u.nodeValue;
          }
        } catch (t) {
          (o = !0), (s = t);
        } finally {
          try {
            i || null == l.return || l.return();
          } finally {
            if (o) throw s;
          }
        }
        return t;
      }
      if (t instanceof Array)
        return t.reduce(function (t, e) {
          return (t[e] = r.attr(e)), t;
        }, {});
      if ("object" === ue(t) && t.constructor === Object) for (e in t) this.attr(e, t[e]);
      else if (null === e) this.node.removeAttribute(t);
      else {
        if (null == e)
          return null == (e = this.node.getAttribute(t)) ? Ys[t] : mo.test(e) ? parseFloat(e) : e;
        "number" ==
        typeof (e = Js.reduce(function (e, n) {
          return n(t, e, r);
        }, e))
          ? (e = new Zs(e))
          : hs.isColor(e)
            ? (e = new hs(e))
            : e.constructor === Array && (e = new $s(e)),
          "leading" === t
            ? this.leading && this.leading(e)
            : "string" == typeof n
              ? this.node.setAttributeNS(n, t, e.toString())
              : this.node.setAttribute(t, e.toString()),
          !this.rebuild || ("font-size" !== t && "x" !== t) || this.rebuild();
      }
      return this;
    },
    find: function (t) {
      return Ws(t, this.node);
    },
    findOne: function (t) {
      return Fi(this.node.querySelector(t));
    },
  }),
    Bi(Qs, "Dom");
  var ta = (function (t) {
    function e(t, n) {
      var r;
      return (
        Ri(this, e),
        ((r = fs(this, ms(e).call(this, t, n))).dom = {}),
        (r.node.instance = ps(r)),
        t.hasAttribute("svgjs:data") && r.setData(JSON.parse(t.getAttribute("svgjs:data")) || {}),
        r
      );
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "center",
          value: function (t, e) {
            return this.cx(t).cy(e);
          },
        },
        {
          key: "cx",
          value: function (t) {
            return null == t ? this.x() + this.width() / 2 : this.x(t - this.width() / 2);
          },
        },
        {
          key: "cy",
          value: function (t) {
            return null == t ? this.y() + this.height() / 2 : this.y(t - this.height() / 2);
          },
        },
        {
          key: "defs",
          value: function () {
            return this.root().defs();
          },
        },
        {
          key: "dmove",
          value: function (t, e) {
            return this.dx(t).dy(e);
          },
        },
        {
          key: "dx",
          value: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            return this.x(new Zs(t).plus(this.x()));
          },
        },
        {
          key: "dy",
          value: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
            return this.y(new Zs(t).plus(this.y()));
          },
        },
        {
          key: "root",
          value: function () {
            var t = this.parent(ki[Oi]);
            return t && t.root();
          },
        },
        {
          key: "getEventHolder",
          value: function () {
            return this;
          },
        },
        {
          key: "height",
          value: function (t) {
            return this.attr("height", t);
          },
        },
        {
          key: "inside",
          value: function (t, e) {
            var n = this.bbox();
            return t > n.x && e > n.y && t < n.x + n.width && e < n.y + n.height;
          },
        },
        {
          key: "move",
          value: function (t, e) {
            return this.x(t).y(e);
          },
        },
        {
          key: "parents",
          value: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pi.document;
            t = Ii(t);
            for (
              var e = new Hs(), n = this;
              (n = n.parent()) && n.node !== t.node && n.node !== Pi.document;

            )
              e.push(n);
            return e;
          },
        },
        {
          key: "reference",
          value: function (t) {
            if (!(t = this.attr(t))) return null;
            var e = t.match(lo);
            return e ? Ii(e[1]) : null;
          },
        },
        {
          key: "setData",
          value: function (t) {
            return (this.dom = t), this;
          },
        },
        {
          key: "size",
          value: function (t, e) {
            var n = Si(this, t, e);
            return this.width(new Zs(n.width)).height(new Zs(n.height));
          },
        },
        {
          key: "width",
          value: function (t) {
            return this.attr("width", t);
          },
        },
        {
          key: "writeDataToDom",
          value: function () {
            return (
              this.node.removeAttribute("svgjs:data"),
              Object.keys(this.dom).length &&
                this.node.setAttribute("svgjs:data", JSON.stringify(this.dom)),
              vs(ms(e.prototype), "writeDataToDom", this).call(this)
            );
          },
        },
        {
          key: "x",
          value: function (t) {
            return this.attr("x", t);
          },
        },
        {
          key: "y",
          value: function (t) {
            return this.attr("y", t);
          },
        },
      ]),
      e
    );
  })(Qs);
  Hi(ta, {
    bbox: function () {
      return new Vs(
        zs.call(
          this,
          function (t) {
            return t.getBBox();
          },
          function (t) {
            try {
              var e = t.clone().addTo(Ns().svg).show(),
                n = e.node.getBBox();
              return e.remove(), n;
            } catch (e) {
              throw new Error(
                'Getting bbox of element "' +
                  t.node.nodeName +
                  '" is not possible. ' +
                  e.toString(),
              );
            }
          },
        ),
      );
    },
    rbox: function (t) {
      var e = new Vs(
        zs.call(
          this,
          function (t) {
            return t.getBoundingClientRect();
          },
          function (t) {
            throw new Error('Getting rbox of element "' + t.node.nodeName + '" is not possible');
          },
        ),
      );
      return t ? e.transform(t.screenCTM().inverse()) : e.addOffset();
    },
    point: function (t, e) {
      return new Is(t, e).transform(this.screenCTM().inverse());
    },
    ctm: function () {
      return new Fs(this.node.getCTM());
    },
    screenCTM: function () {
      if ("function" == typeof this.isRoot && !this.isRoot()) {
        var t = this.rect(1, 1),
          e = t.node.getScreenCTM();
        return t.remove(), new Fs(e);
      }
      return new Fs(this.node.getScreenCTM());
    },
  }),
    Bi(ta, "Element");
  var ea = {
    stroke: [
      "color",
      "width",
      "opacity",
      "linecap",
      "linejoin",
      "miterlimit",
      "dasharray",
      "dashoffset",
    ],
    fill: ["color", "opacity", "rule"],
    prefix: function (t, e) {
      return "color" === e ? t : t + "-" + e;
    },
  };
  ["fill", "stroke"].forEach(function (t) {
    var e,
      n = {};
    (n[t] = function (n) {
      if (void 0 === n) return this.attr(t);
      if ("string" == typeof n || n instanceof hs || hs.isRgb(n) || n instanceof ta)
        this.attr(t, n);
      else
        for (e = ea[t].length - 1; e >= 0; e--)
          null != n[ea[t][e]] && this.attr(ea.prefix(t, ea[t][e]), n[ea[t][e]]);
      return this;
    }),
      Ur(["Element", "Runner"], n);
  }),
    Ur(["Element", "Runner"], {
      matrix: function (t, e, n, r, i, o) {
        return null == t ? new Fs(this) : this.attr("transform", new Fs(t, e, n, r, i, o));
      },
      rotate: function (t, e, n) {
        return this.transform({ rotate: t, ox: e, oy: n }, !0);
      },
      skew: function (t, e, n, r) {
        return 1 === arguments.length || 3 === arguments.length
          ? this.transform({ skew: t, ox: e, oy: n }, !0)
          : this.transform({ skew: [t, e], ox: n, oy: r }, !0);
      },
      shear: function (t, e, n) {
        return this.transform({ shear: t, ox: e, oy: n }, !0);
      },
      scale: function (t, e, n, r) {
        return 1 === arguments.length || 3 === arguments.length
          ? this.transform({ scale: t, ox: e, oy: n }, !0)
          : this.transform({ scale: [t, e], ox: n, oy: r }, !0);
      },
      translate: function (t, e) {
        return this.transform({ translate: [t, e] }, !0);
      },
      relative: function (t, e) {
        return this.transform({ relative: [t, e] }, !0);
      },
      flip: function (t, e) {
        var n = "string" == typeof t ? t : (isFinite(t), "both"),
          r =
            "both" === t && isFinite(e)
              ? [e, e]
              : "x" === t
                ? [e, 0]
                : "y" === t
                  ? [0, e]
                  : isFinite(t)
                    ? [t, t]
                    : [0, 0];
        return this.transform({ flip: n, origin: r }, !0);
      },
      opacity: function (t) {
        return this.attr("opacity", t);
      },
    }),
    Ur("radius", {
      radius: function (t, e) {
        var n = (this._element || this).type;
        return "radialGradient" === n || "radialGradient" === n
          ? this.attr("r", new Zs(t))
          : this.rx(t).ry(null == e ? t : e);
      },
    }),
    Ur("Path", {
      length: function () {
        return this.node.getTotalLength();
      },
      pointAt: function (t) {
        return new Is(this.node.getPointAtLength(t));
      },
    }),
    Ur(["Element", "Runner"], {
      font: function (t, e) {
        if ("object" === ue(t)) {
          for (e in t) this.font(e, t[e]);
          return this;
        }
        return "leading" === t
          ? this.leading(e)
          : "anchor" === t
            ? this.attr("text-anchor", e)
            : "size" === t ||
                "family" === t ||
                "weight" === t ||
                "stretch" === t ||
                "variant" === t ||
                "style" === t
              ? this.attr("font-" + t, e)
              : this.attr(t, e);
      },
    }),
    Ur("Text", {
      ax: function (t) {
        return this.attr("x", t);
      },
      ay: function (t) {
        return this.attr("y", t);
      },
      amove: function (t, e) {
        return this.ax(t).ay(e);
      },
    });
  var na = [
    "click",
    "dblclick",
    "mousedown",
    "mouseup",
    "mouseover",
    "mouseout",
    "mousemove",
    "mouseenter",
    "mouseleave",
    "touchstart",
    "touchmove",
    "touchleave",
    "touchend",
    "touchcancel",
  ].reduce(function (t, e) {
    return (
      (t[e] = function (t) {
        return null === t ? Io(this, e) : Do(this, e, t), this;
      }),
      t
    );
  }, {});
  Ur("Element", na);
  var ra = [].reverse,
    ia = [1, 2];
  Dt(
    { target: "Array", proto: !0, forced: String(ia) === String(ia.reverse()) },
    {
      reverse: function () {
        return It(this) && (this.length = this.length), ra.call(this);
      },
    },
  ),
    Dt({ target: "Object", stat: !0, forced: !h, sham: !h }, { defineProperties: de }),
    Dt({ target: "Object", stat: !0, forced: !h, sham: !h }, { defineProperty: D.f });
  var oa = L.f,
    sa = c(function () {
      oa(1);
    });
  function aa(t, e, n) {
    return (
      e in t
        ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 })
        : (t[e] = n),
      t
    );
  }
  function la(t, e) {
    var n = Object.keys(t);
    if (Object.getOwnPropertySymbols) {
      var r = Object.getOwnPropertySymbols(t);
      e &&
        (r = r.filter(function (e) {
          return Object.getOwnPropertyDescriptor(t, e).enumerable;
        })),
        n.push.apply(n, r);
    }
    return n;
  }
  function ua(t) {
    return this.attr("rx", t);
  }
  function ca(t) {
    return this.attr("ry", t);
  }
  function ha(t) {
    return null == t ? this.cx() - this.rx() : this.cx(t + this.rx());
  }
  function da(t) {
    return null == t ? this.cy() - this.ry() : this.cy(t + this.ry());
  }
  function pa(t) {
    return null == t ? this.attr("cx") : this.attr("cx", t);
  }
  function fa(t) {
    return null == t ? this.attr("cy") : this.attr("cy", t);
  }
  function ma(t) {
    return null == t ? 2 * this.rx() : this.rx(new Zs(t).divide(2));
  }
  function va(t) {
    return null == t ? 2 * this.ry() : this.ry(new Zs(t).divide(2));
  }
  Dt(
    { target: "Object", stat: !0, forced: !h || sa, sham: !h },
    {
      getOwnPropertyDescriptor: function (t, e) {
        return oa(x(t), e);
      },
    },
  ),
    Dt(
      { target: "Object", stat: !0, sham: !h },
      {
        getOwnPropertyDescriptors: function (t) {
          for (var e, n, r = x(t), i = L.f, o = Mt(r), s = {}, a = 0; o.length > a; )
            void 0 !== (n = i(r, (e = o[a++]))) && Ut(s, e, n);
          return s;
        },
      },
    ),
    Ur("Element", {
      untransform: function () {
        return this.attr("transform", null);
      },
      matrixify: function () {
        var t = (this.attr("transform") || "")
          .split(uo)
          .slice(0, -1)
          .map(function (t) {
            var e = t.trim().split("(");
            return [
              e[0],
              e[1].split(go).map(function (t) {
                return parseFloat(t);
              }),
            ];
          })
          .reverse()
          .reduce(function (t, e) {
            return "matrix" === e[0] ? t.lmultiply(Fs.fromArray(e[1])) : t[e[0]].apply(t, e[1]);
          }, new Fs());
        return t;
      },
      toParent: function (t) {
        if (this === t) return this;
        var e = this.screenCTM(),
          n = t.screenCTM().inverse();
        return this.addTo(t).untransform().transform(n.multiply(e)), this;
      },
      toRoot: function () {
        return this.toParent(this.root());
      },
      transform: function (t, e) {
        if (null == t || "string" == typeof t) {
          var n = new Fs(this).decompose();
          return null == t ? n : n[t];
        }
        Fs.isMatrixLike(t) ||
          (t = (function (t) {
            for (var e = 1; e < arguments.length; e++) {
              var n = null != arguments[e] ? arguments[e] : {};
              e % 2
                ? la(n, !0).forEach(function (e) {
                    aa(t, e, n[e]);
                  })
                : Object.getOwnPropertyDescriptors
                  ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
                  : la(n).forEach(function (e) {
                      Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
                    });
            }
            return t;
          })({}, t, { origin: Mi(t, this) }));
        var r = new Fs(!0 === e ? this : e || !1).transform(t);
        return this.attr("transform", r);
      },
    });
  var ga = { __proto__: null, rx: ua, ry: ca, x: ha, y: da, cx: pa, cy: fa, width: ma, height: va },
    _a = (function (t) {
      function e() {
        return Ri(this, e), fs(this, ms(e).apply(this, arguments));
      }
      return _s(e, t), e;
    })(ta);
  Bi(_a, "Shape");
  var ba = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("circle", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "radius",
          value: function (t) {
            return this.attr("r", t);
          },
        },
        {
          key: "rx",
          value: function (t) {
            return this.attr("r", t);
          },
        },
        {
          key: "ry",
          value: function (t) {
            return this.rx(t);
          },
        },
        {
          key: "size",
          value: function (t) {
            return this.radius(new Zs(t).divide(2));
          },
        },
      ]),
      e
    );
  })(_a);
  Hi(ba, { x: ha, y: da, cx: pa, cy: fa, width: ma, height: va }),
    Ur({
      Container: {
        circle: ji(function (t) {
          return this.put(new ba()).size(t).move(0, 0);
        }),
      },
    }),
    Bi(ba, "Circle");
  var ya = (function (t) {
    function e() {
      return Ri(this, e), fs(this, ms(e).apply(this, arguments));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "flatten",
          value: function (t) {
            return (
              this.each(function () {
                return this instanceof e ? this.flatten(t).ungroup(t) : this.toParent(t);
              }),
              this.node.firstElementChild || this.remove(),
              this
            );
          },
        },
        {
          key: "ungroup",
          value: function (t) {
            return (
              (t = t || this.parent()),
              this.each(function () {
                return this.toParent(t);
              }),
              this.remove(),
              this
            );
          },
        },
      ]),
      e
    );
  })(ta);
  Bi(ya, "Container");
  var xa = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("defs", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "flatten",
          value: function () {
            return this;
          },
        },
        {
          key: "ungroup",
          value: function () {
            return this;
          },
        },
      ]),
      e
    );
  })(ya);
  Bi(xa, "Defs");
  var wa = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("ellipse", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "size",
          value: function (t, e) {
            var n = Si(this, t, e);
            return this.rx(new Zs(n.width).divide(2)).ry(new Zs(n.height).divide(2));
          },
        },
      ]),
      e
    );
  })(_a);
  Hi(wa, ga),
    Ur("Container", {
      ellipse: ji(function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : t;
        return this.put(new wa()).size(t, e).move(0, 0);
      }),
    }),
    Bi(wa, "Ellipse");
  var Sa = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("stop", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "update",
          value: function (t) {
            return (
              ("number" == typeof t || t instanceof Zs) &&
                (t = { offset: arguments[0], color: arguments[1], opacity: arguments[2] }),
              null != t.opacity && this.attr("stop-opacity", t.opacity),
              null != t.color && this.attr("stop-color", t.color),
              null != t.offset && this.attr("offset", new Zs(t.offset)),
              this
            );
          },
        },
      ]),
      e
    );
  })(ta);
  function Ma(t, e) {
    return "radialGradient" === (this._element || this).type
      ? this.attr({ fx: new Zs(t), fy: new Zs(e) })
      : this.attr({ x1: new Zs(t), y1: new Zs(e) });
  }
  function Ta(t, e) {
    return "radialGradient" === (this._element || this).type
      ? this.attr({ cx: new Zs(t), cy: new Zs(e) })
      : this.attr({ x2: new Zs(t), y2: new Zs(e) });
  }
  Bi(Sa, "Stop");
  var Ea = { __proto__: null, from: Ma, to: Ta },
    Aa = (function (t) {
      function e(t, n) {
        return (
          Ri(this, e),
          fs(this, ms(e).call(this, Ui(t + "Gradient", "string" == typeof t ? null : t), n))
        );
      }
      return (
        _s(e, t),
        os(e, [
          {
            key: "stop",
            value: function (t, e, n) {
              return this.put(new Sa()).update(t, e, n);
            },
          },
          {
            key: "update",
            value: function (t) {
              return this.clear(), "function" == typeof t && t.call(this, this), this;
            },
          },
          {
            key: "url",
            value: function () {
              return "url(#" + this.id() + ")";
            },
          },
          {
            key: "toString",
            value: function () {
              return this.url();
            },
          },
          {
            key: "attr",
            value: function (t, n, r) {
              return (
                "transform" === t && (t = "gradientTransform"),
                vs(ms(e.prototype), "attr", this).call(this, t, n, r)
              );
            },
          },
          {
            key: "targets",
            value: function () {
              return Ws('svg [fill*="' + this.id() + '"]');
            },
          },
          {
            key: "bbox",
            value: function () {
              return new Vs();
            },
          },
        ]),
        e
      );
    })(ya);
  Hi(Aa, Ea),
    Ur({
      Container: {
        gradient: ji(function (t, e) {
          return this.defs().gradient(t, e);
        }),
      },
      Defs: {
        gradient: ji(function (t, e) {
          return this.put(new Aa(t)).update(e);
        }),
      },
    }),
    Bi(Aa, "Gradient");
  var Ca = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("pattern", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "url",
          value: function () {
            return "url(#" + this.id() + ")";
          },
        },
        {
          key: "update",
          value: function (t) {
            return this.clear(), "function" == typeof t && t.call(this, this), this;
          },
        },
        {
          key: "toString",
          value: function () {
            return this.url();
          },
        },
        {
          key: "attr",
          value: function (t, n, r) {
            return (
              "transform" === t && (t = "patternTransform"),
              vs(ms(e.prototype), "attr", this).call(this, t, n, r)
            );
          },
        },
        {
          key: "targets",
          value: function () {
            return Ws('svg [fill*="' + this.id() + '"]');
          },
        },
        {
          key: "bbox",
          value: function () {
            return new Vs();
          },
        },
      ]),
      e
    );
  })(ya);
  Ur({
    Container: {
      pattern: function () {
        var t;
        return (t = this.defs()).pattern.apply(t, arguments);
      },
    },
    Defs: {
      pattern: ji(function (t, e, n) {
        return this.put(new Ca())
          .update(n)
          .attr({ x: 0, y: 0, width: t, height: e, patternUnits: "userSpaceOnUse" });
      }),
    },
  }),
    Bi(Ca, "Pattern");
  var Pa,
    Ra = (function (t) {
      function e(t) {
        return Ri(this, e), fs(this, ms(e).call(this, Ui("image", t), t));
      }
      return (
        _s(e, t),
        os(e, [
          {
            key: "load",
            value: function (t, e) {
              if (!t) return this;
              var n = new Pi.window.Image();
              return (
                Do(
                  n,
                  "load",
                  function (t) {
                    var r = this.parent(Ca);
                    0 === this.width() && 0 === this.height() && this.size(n.width, n.height),
                      r instanceof Ca &&
                        0 === r.width() &&
                        0 === r.height() &&
                        r.size(this.width(), this.height()),
                      "function" == typeof e && e.call(this, t);
                  },
                  this,
                ),
                Do(n, "load error", function () {
                  Io(n);
                }),
                this.attr("href", (n.src = t), Ai)
              );
            },
          },
        ]),
        e
      );
    })(_a);
  (Pa = function (t, e, n) {
    return (
      ("fill" !== t && "stroke" !== t) || (vo.test(e) && (e = n.root().defs().image(e))),
      e instanceof Ra &&
        (e = n
          .root()
          .defs()
          .pattern(0, 0, function (t) {
            t.add(e);
          })),
      e
    );
  }),
    Js.push(Pa),
    Ur({
      Container: {
        image: ji(function (t, e) {
          return this.put(new Ra()).size(0, 0).load(t, e);
        }),
      },
    }),
    Bi(Ra, "Image");
  var La = Gs("PointArray", $s);
  Hi(La, {
    toString: function () {
      for (var t = 0, e = this.length, n = []; t < e; t++) n.push(this[t].join(","));
      return n.join(" ");
    },
    toLine: function () {
      return { x1: this[0][0], y1: this[0][1], x2: this[1][0], y2: this[1][1] };
    },
    at: function (t) {
      if (!this.destination) return this;
      for (var e = 0, n = this.length, r = []; e < n; e++)
        r.push([
          this[e][0] + (this.destination[e][0] - this[e][0]) * t,
          this[e][1] + (this.destination[e][1] - this[e][1]) * t,
        ]);
      return new La(r);
    },
    parse: function () {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [[0, 0]],
        e = [];
      if (t instanceof Array) {
        if (t[0] instanceof Array) return t;
      } else t = t.trim().split(go).map(parseFloat);
      t.length % 2 != 0 && t.pop();
      for (var n = 0, r = t.length; n < r; n += 2) e.push([t[n], t[n + 1]]);
      return e;
    },
    transform: function (t) {
      for (var e = [], n = 0; n < this.length; n++) {
        var r = this[n];
        e.push([t.a * r[0] + t.c * r[1] + t.e, t.b * r[0] + t.d * r[1] + t.f]);
      }
      return new La(e);
    },
    move: function (t, e) {
      var n = this.bbox();
      if (((t -= n.x), (e -= n.y), !isNaN(t) && !isNaN(e)))
        for (var r = this.length - 1; r >= 0; r--) this[r] = [this[r][0] + t, this[r][1] + e];
      return this;
    },
    size: function (t, e) {
      var n,
        r = this.bbox();
      for (n = this.length - 1; n >= 0; n--)
        r.width && (this[n][0] = ((this[n][0] - r.x) * t) / r.width + r.x),
          r.height && (this[n][1] = ((this[n][1] - r.y) * e) / r.height + r.y);
      return this;
    },
    bbox: function () {
      var t = -1 / 0,
        e = -1 / 0,
        n = 1 / 0,
        r = 1 / 0;
      return (
        this.forEach(function (i) {
          (t = Math.max(i[0], t)),
            (e = Math.max(i[1], e)),
            (n = Math.min(i[0], n)),
            (r = Math.min(i[1], r));
        }),
        { x: n, y: r, width: t - n, height: e - r }
      );
    },
  });
  var ka = {
      __proto__: null,
      MorphArray: La,
      x: function (t) {
        return null == t ? this.bbox().x : this.move(t, this.bbox().y);
      },
      y: function (t) {
        return null == t ? this.bbox().y : this.move(this.bbox().x, t);
      },
      width: function (t) {
        var e = this.bbox();
        return null == t ? e.width : this.size(t, e.height);
      },
      height: function (t) {
        var e = this.bbox();
        return null == t ? e.height : this.size(e.width, t);
      },
    },
    Oa = (function (t) {
      function e(t) {
        return Ri(this, e), fs(this, ms(e).call(this, Ui("line", t), t));
      }
      return (
        _s(e, t),
        os(e, [
          {
            key: "array",
            value: function () {
              return new La([
                [this.attr("x1"), this.attr("y1")],
                [this.attr("x2"), this.attr("y2")],
              ]);
            },
          },
          {
            key: "plot",
            value: function (t, e, n, r) {
              return null == t
                ? this.array()
                : ((t = void 0 !== e ? { x1: t, y1: e, x2: n, y2: r } : new La(t).toLine()),
                  this.attr(t));
            },
          },
          {
            key: "move",
            value: function (t, e) {
              return this.attr(this.array().move(t, e).toLine());
            },
          },
          {
            key: "size",
            value: function (t, e) {
              var n = Si(this, t, e);
              return this.attr(this.array().size(n.width, n.height).toLine());
            },
          },
        ]),
        e
      );
    })(_a);
  Hi(Oa, ka),
    Ur({
      Container: {
        line: ji(function () {
          for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++) e[n] = arguments[n];
          return Oa.prototype.plot.apply(this.put(new Oa()), null != e[0] ? e : [0, 0, 0, 0]);
        }),
      },
    }),
    Bi(Oa, "Line");
  var Da = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("marker", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "width",
          value: function (t) {
            return this.attr("markerWidth", t);
          },
        },
        {
          key: "height",
          value: function (t) {
            return this.attr("markerHeight", t);
          },
        },
        {
          key: "ref",
          value: function (t, e) {
            return this.attr("refX", t).attr("refY", e);
          },
        },
        {
          key: "update",
          value: function (t) {
            return this.clear(), "function" == typeof t && t.call(this, this), this;
          },
        },
        {
          key: "toString",
          value: function () {
            return "url(#" + this.id() + ")";
          },
        },
      ]),
      e
    );
  })(ya);
  Ur({
    Container: {
      marker: function () {
        var t;
        return (t = this.defs()).marker.apply(t, arguments);
      },
    },
    Defs: {
      marker: ji(function (t, e, n) {
        return this.put(new Da())
          .size(t, e)
          .ref(t / 2, e / 2)
          .viewbox(0, 0, t, e)
          .attr("orient", "auto")
          .update(n);
      }),
    },
    marker: {
      marker: function (t, e, n, r) {
        var i = ["marker"];
        return (
          "all" !== t && i.push(t),
          (i = i.join("-")),
          (t = arguments[1] instanceof Da ? arguments[1] : this.defs().marker(e, n, r)),
          this.attr(i, t)
        );
      },
    },
  }),
    Bi(Da, "Marker");
  var Ia = [].sort,
    Ua = [1, 2, 3],
    Fa = c(function () {
      Ua.sort(void 0);
    }),
    Na = c(function () {
      Ua.sort(null);
    }),
    Ba = Ki("sort");
  function Va(t, e) {
    return function (n) {
      return null == n ? this[n] : ((this[t] = n), e && e.call(this), this);
    };
  }
  Dt(
    { target: "Array", proto: !0, forced: Fa || !Na || Ba },
    {
      sort: function (t) {
        return void 0 === t ? Ia.call(ce(this)) : Ia.call(ce(this), Me(t));
      },
    },
  );
  var za = {
      "-": function (t) {
        return t;
      },
      "<>": function (t) {
        return -Math.cos(t * Math.PI) / 2 + 0.5;
      },
      ">": function (t) {
        return Math.sin((t * Math.PI) / 2);
      },
      "<": function (t) {
        return 1 - Math.cos((t * Math.PI) / 2);
      },
      bezier: function (t, e, n, r) {
        return function (i) {
          return i < 0
            ? t > 0
              ? (e / t) * i
              : n > 0
                ? (r / n) * i
                : 0
            : i > 1
              ? n < 1
                ? ((1 - r) / (1 - n)) * i + (r - n) / (1 - n)
                : t < 1
                  ? ((1 - e) / (1 - t)) * i + (e - t) / (1 - t)
                  : 1
              : 3 * i * Math.pow(1 - i, 2) * e + 3 * Math.pow(i, 2) * (1 - i) * r + Math.pow(i, 3);
        };
      },
      steps: function (t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "end";
        e = e.split("-").reverse()[0];
        var n = t;
        return (
          "none" === e ? --n : "both" === e && ++n,
          function (r) {
            var i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              o = Math.floor(r * t),
              s = (r * o) % 1 == 0;
            return (
              ("start" !== e && "both" !== e) || ++o,
              i && s && --o,
              r >= 0 && o < 0 && (o = 0),
              r <= 1 && o > n && (o = n),
              o / n
            );
          }
        );
      },
    },
    Ga = (function () {
      function t() {
        Ri(this, t);
      }
      return (
        os(t, [
          {
            key: "done",
            value: function () {
              return !1;
            },
          },
        ]),
        t
      );
    })(),
    Ha = (function (t) {
      function e(t) {
        var n;
        return Ri(this, e), ((n = fs(this, ms(e).call(this))).ease = za[t || Xs.ease] || t), n;
      }
      return (
        _s(e, t),
        os(e, [
          {
            key: "step",
            value: function (t, e, n) {
              return "number" != typeof t ? (n < 1 ? t : e) : t + (e - t) * this.ease(n);
            },
          },
        ]),
        e
      );
    })(Ga),
    ja = (function (t) {
      function e(t) {
        var n;
        return Ri(this, e), ((n = fs(this, ms(e).call(this))).stepper = t), n;
      }
      return (
        _s(e, t),
        os(e, [
          {
            key: "step",
            value: function (t, e, n, r) {
              return this.stepper(t, e, n, r);
            },
          },
          {
            key: "done",
            value: function (t) {
              return t.done;
            },
          },
        ]),
        e
      );
    })(Ga);
  function Wa() {
    var t = (this._duration || 500) / 1e3,
      e = this._overshoot || 0,
      n = Math.PI,
      r = Math.log(e / 100 + 1e-10),
      i = -r / Math.sqrt(n * n + r * r),
      o = 3.9 / (i * t);
    (this.d = 2 * i * o), (this.k = o * o);
  }
  Hi(
    (function (t) {
      function e(t, n) {
        var r;
        return (
          Ri(this, e), (r = fs(this, ms(e).call(this))).duration(t || 500).overshoot(n || 0), r
        );
      }
      return (
        _s(e, t),
        os(e, [
          {
            key: "step",
            value: function (t, e, n, r) {
              if ("string" == typeof t) return t;
              if (((r.done = n === 1 / 0), n === 1 / 0)) return e;
              if (0 === n) return t;
              n > 100 && (n = 16), (n /= 1e3);
              var i = r.velocity || 0,
                o = -this.d * i - this.k * (t - e),
                s = t + i * n + (o * n * n) / 2;
              return (
                (r.velocity = i + o * n),
                (r.done = Math.abs(e - s) + Math.abs(i) < 0.002),
                r.done ? e : s
              );
            },
          },
        ]),
        e
      );
    })(ja),
    { duration: Va("_duration", Wa), overshoot: Va("_overshoot", Wa) },
  );
  var Ka = (function (t) {
    function e(t, n, r, i) {
      var o;
      return (
        Ri(this, e),
        (t = null == t ? 0.1 : t),
        (n = null == n ? 0.01 : n),
        (r = null == r ? 0 : r),
        (i = null == i ? 1e3 : i),
        (o = fs(this, ms(e).call(this))).p(t).i(n).d(r).windup(i),
        o
      );
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "step",
          value: function (t, e, n, r) {
            if ("string" == typeof t) return t;
            if (((r.done = n === 1 / 0), n === 1 / 0)) return e;
            if (0 === n) return t;
            var i = e - t,
              o = (r.integral || 0) + i * n,
              s = (i - (r.error || 0)) / n,
              a = this.windup;
            return (
              !1 !== a && (o = Math.max(-a, Math.min(o, a))),
              (r.error = i),
              (r.integral = o),
              (r.done = Math.abs(i) < 0.001),
              r.done ? e : t + (this.P * i + this.I * o + this.D * s)
            );
          },
        },
      ]),
      e
    );
  })(ja);
  Hi(Ka, { windup: Va("windup"), p: Va("P"), i: Va("I"), d: Va("D") });
  var qa = Gs("PathArray", $s);
  function Xa(t, e, n, r) {
    return n + r.replace(wo, " .");
  }
  for (
    var Ya = {
        M: function (t, e, n) {
          return (e.x = n.x = t[0]), (e.y = n.y = t[1]), ["M", e.x, e.y];
        },
        L: function (t, e) {
          return (e.x = t[0]), (e.y = t[1]), ["L", t[0], t[1]];
        },
        H: function (t, e) {
          return (e.x = t[0]), ["H", t[0]];
        },
        V: function (t, e) {
          return (e.y = t[0]), ["V", t[0]];
        },
        C: function (t, e) {
          return (e.x = t[4]), (e.y = t[5]), ["C", t[0], t[1], t[2], t[3], t[4], t[5]];
        },
        S: function (t, e) {
          return (e.x = t[2]), (e.y = t[3]), ["S", t[0], t[1], t[2], t[3]];
        },
        Q: function (t, e) {
          return (e.x = t[2]), (e.y = t[3]), ["Q", t[0], t[1], t[2], t[3]];
        },
        T: function (t, e) {
          return (e.x = t[0]), (e.y = t[1]), ["T", t[0], t[1]];
        },
        Z: function (t, e, n) {
          return (e.x = n.x), (e.y = n.y), ["Z"];
        },
        A: function (t, e) {
          return (e.x = t[5]), (e.y = t[6]), ["A", t[0], t[1], t[2], t[3], t[4], t[5], t[6]];
        },
      },
      $a = "mlhvqtcsaz".split(""),
      Za = 0,
      Ja = $a.length;
    Za < Ja;
    ++Za
  )
    Ya[$a[Za]] = (function (t) {
      return function (e, n, r) {
        if ("H" === t) e[0] = e[0] + n.x;
        else if ("V" === t) e[0] = e[0] + n.y;
        else if ("A" === t) (e[5] = e[5] + n.x), (e[6] = e[6] + n.y);
        else for (var i = 0, o = e.length; i < o; ++i) e[i] = e[i] + (i % 2 ? n.y : n.x);
        return Ya[t](e, n, r);
      };
    })($a[Za].toUpperCase());
  Hi(qa, {
    toString: function () {
      return (function (t) {
        for (var e = 0, n = t.length, r = ""; e < n; e++)
          (r += t[e][0]),
            null != t[e][1] &&
              ((r += t[e][1]),
              null != t[e][2] &&
                ((r += " "),
                (r += t[e][2]),
                null != t[e][3] &&
                  ((r += " "),
                  (r += t[e][3]),
                  (r += " "),
                  (r += t[e][4]),
                  null != t[e][5] &&
                    ((r += " "),
                    (r += t[e][5]),
                    (r += " "),
                    (r += t[e][6]),
                    null != t[e][7] && ((r += " "), (r += t[e][7]))))));
        return r + " ";
      })(this);
    },
    move: function (t, e) {
      var n = this.bbox();
      if (((t -= n.x), (e -= n.y), !isNaN(t) && !isNaN(e)))
        for (var r, i = this.length - 1; i >= 0; i--)
          "M" === (r = this[i][0]) || "L" === r || "T" === r
            ? ((this[i][1] += t), (this[i][2] += e))
            : "H" === r
              ? (this[i][1] += t)
              : "V" === r
                ? (this[i][1] += e)
                : "C" === r || "S" === r || "Q" === r
                  ? ((this[i][1] += t),
                    (this[i][2] += e),
                    (this[i][3] += t),
                    (this[i][4] += e),
                    "C" === r && ((this[i][5] += t), (this[i][6] += e)))
                  : "A" === r && ((this[i][6] += t), (this[i][7] += e));
      return this;
    },
    size: function (t, e) {
      var n,
        r,
        i = this.bbox();
      for (
        i.width = 0 === i.width ? 1 : i.width,
          i.height = 0 === i.height ? 1 : i.height,
          n = this.length - 1;
        n >= 0;
        n--
      )
        "M" === (r = this[n][0]) || "L" === r || "T" === r
          ? ((this[n][1] = ((this[n][1] - i.x) * t) / i.width + i.x),
            (this[n][2] = ((this[n][2] - i.y) * e) / i.height + i.y))
          : "H" === r
            ? (this[n][1] = ((this[n][1] - i.x) * t) / i.width + i.x)
            : "V" === r
              ? (this[n][1] = ((this[n][1] - i.y) * e) / i.height + i.y)
              : "C" === r || "S" === r || "Q" === r
                ? ((this[n][1] = ((this[n][1] - i.x) * t) / i.width + i.x),
                  (this[n][2] = ((this[n][2] - i.y) * e) / i.height + i.y),
                  (this[n][3] = ((this[n][3] - i.x) * t) / i.width + i.x),
                  (this[n][4] = ((this[n][4] - i.y) * e) / i.height + i.y),
                  "C" === r &&
                    ((this[n][5] = ((this[n][5] - i.x) * t) / i.width + i.x),
                    (this[n][6] = ((this[n][6] - i.y) * e) / i.height + i.y)))
                : "A" === r &&
                  ((this[n][1] = (this[n][1] * t) / i.width),
                  (this[n][2] = (this[n][2] * e) / i.height),
                  (this[n][6] = ((this[n][6] - i.x) * t) / i.width + i.x),
                  (this[n][7] = ((this[n][7] - i.y) * e) / i.height + i.y));
      return this;
    },
    equalCommands: function (t) {
      var e, n, r;
      for (t = new qa(t), r = this.length === t.length, e = 0, n = this.length; r && e < n; e++)
        r = this[e][0] === t[e][0];
      return r;
    },
    morph: function (t) {
      return (
        (t = new qa(t)),
        this.equalCommands(t) ? (this.destination = t) : (this.destination = null),
        this
      );
    },
    at: function (t) {
      if (!this.destination) return this;
      var e,
        n,
        r,
        i,
        o = this,
        s = this.destination.value,
        a = [],
        l = new qa();
      for (e = 0, n = o.length; e < n; e++) {
        for (a[e] = [o[e][0]], r = 1, i = o[e].length; r < i; r++)
          a[e][r] = o[e][r] + (s[e][r] - o[e][r]) * t;
        "A" === a[e][0] && ((a[e][4] = +(0 !== a[e][4])), (a[e][5] = +(0 !== a[e][5])));
      }
      return (l.value = a), l;
    },
    parse: function () {
      var t,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [["M", 0, 0]];
      if (e instanceof qa) return e;
      var n = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
      e =
        "string" == typeof e
          ? e.replace(xo, Xa).replace(bo, " $& ").replace(_o, "$1 -").trim().split(go)
          : e.reduce(function (t, e) {
              return [].concat.call(t, e);
            }, []);
      var r = [],
        i = new Is(),
        o = new Is(),
        s = 0,
        a = e.length;
      do {
        yo.test(e[s]) ? ((t = e[s]), ++s) : "M" === t ? (t = "L") : "m" === t && (t = "l"),
          r.push(Ya[t].call(null, e.slice(s, (s += n[t.toUpperCase()])).map(parseFloat), i, o));
      } while (a > s);
      return r;
    },
    bbox: function () {
      return Ns().path.setAttribute("d", this.toString()), Ns.nodes.path.getBBox();
    },
  });
  var Qa = (function () {
      function t(e) {
        Ri(this, t),
          (this._stepper = e || new Ha("-")),
          (this._from = null),
          (this._to = null),
          (this._type = null),
          (this._context = null),
          (this._morphObj = null);
      }
      return (
        os(t, [
          {
            key: "from",
            value: function (t) {
              return null == t ? this._from : ((this._from = this._set(t)), this);
            },
          },
          {
            key: "to",
            value: function (t) {
              return null == t ? this._to : ((this._to = this._set(t)), this);
            },
          },
          {
            key: "type",
            value: function (t) {
              return null == t ? this._type : ((this._type = t), this);
            },
          },
          {
            key: "_set",
            value: function (t) {
              if (!this._type) {
                var e = ue(t);
                "number" === e
                  ? this.type(Zs)
                  : "string" === e
                    ? hs.isColor(t)
                      ? this.type(hs)
                      : go.test(t)
                        ? this.type(bo.test(t) ? qa : $s)
                        : oo.test(t)
                          ? this.type(Zs)
                          : this.type(tl)
                    : rl.indexOf(t.constructor) > -1
                      ? this.type(t.constructor)
                      : Array.isArray(t)
                        ? this.type($s)
                        : "object" === e
                          ? this.type(nl)
                          : this.type(tl);
              }
              var n = new this._type(t);
              return (
                this._type === hs &&
                  (n = this._to ? n[this._to[4]]() : this._from ? n[this._from[4]]() : n),
                (n = n.toArray()),
                (this._morphObj = this._morphObj || new this._type()),
                (this._context =
                  this._context ||
                  Array.apply(null, Array(n.length))
                    .map(Object)
                    .map(function (t) {
                      return (t.done = !0), t;
                    })),
                n
              );
            },
          },
          {
            key: "stepper",
            value: function (t) {
              return null == t ? this._stepper : ((this._stepper = t), this);
            },
          },
          {
            key: "done",
            value: function () {
              return this._context.map(this._stepper.done).reduce(function (t, e) {
                return t && e;
              }, !0);
            },
          },
          {
            key: "at",
            value: function (t) {
              var e = this;
              return this._morphObj.fromArray(
                this._from.map(function (n, r) {
                  return e._stepper.step(n, e._to[r], t, e._context[r], e._context);
                }),
              );
            },
          },
        ]),
        t
      );
    })(),
    tl = (function () {
      function t() {
        Ri(this, t), this.init.apply(this, arguments);
      }
      return (
        os(t, [
          {
            key: "init",
            value: function (t) {
              return (t = Array.isArray(t) ? t[0] : t), (this.value = t), this;
            },
          },
          {
            key: "valueOf",
            value: function () {
              return this.value;
            },
          },
          {
            key: "toArray",
            value: function () {
              return [this.value];
            },
          },
        ]),
        t
      );
    })(),
    el = (function () {
      function t() {
        Ri(this, t), this.init.apply(this, arguments);
      }
      return (
        os(t, [
          {
            key: "init",
            value: function (e) {
              return (
                Array.isArray(e) &&
                  (e = {
                    scaleX: e[0],
                    scaleY: e[1],
                    shear: e[2],
                    rotate: e[3],
                    translateX: e[4],
                    translateY: e[5],
                    originX: e[6],
                    originY: e[7],
                  }),
                Object.assign(this, t.defaults, e),
                this
              );
            },
          },
          {
            key: "toArray",
            value: function () {
              var t = this;
              return [
                t.scaleX,
                t.scaleY,
                t.shear,
                t.rotate,
                t.translateX,
                t.translateY,
                t.originX,
                t.originY,
              ];
            },
          },
        ]),
        t
      );
    })();
  el.defaults = {
    scaleX: 1,
    scaleY: 1,
    shear: 0,
    rotate: 0,
    translateX: 0,
    translateY: 0,
    originX: 0,
    originY: 0,
  };
  var nl = (function () {
      function t() {
        Ri(this, t), this.init.apply(this, arguments);
      }
      return (
        os(t, [
          {
            key: "init",
            value: function (t) {
              if (((this.values = []), !Array.isArray(t))) {
                t = t || {};
                var e = [];
                for (var n in t) e.push([n, t[n]]);
                return (
                  e.sort(function (t, e) {
                    return t[0] - e[0];
                  }),
                  (this.values = e.reduce(function (t, e) {
                    return t.concat(e);
                  }, [])),
                  this
                );
              }
              this.values = t;
            },
          },
          {
            key: "valueOf",
            value: function () {
              for (var t = {}, e = this.values, n = 0, r = e.length; n < r; n += 2)
                t[e[n]] = e[n + 1];
              return t;
            },
          },
          {
            key: "toArray",
            value: function () {
              return this.values;
            },
          },
        ]),
        t
      );
    })(),
    rl = [tl, el, nl];
  var il = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("path", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "array",
          value: function () {
            return this._array || (this._array = new qa(this.attr("d")));
          },
        },
        {
          key: "plot",
          value: function (t) {
            return null == t
              ? this.array()
              : this.clear().attr("d", "string" == typeof t ? t : (this._array = new qa(t)));
          },
        },
        {
          key: "clear",
          value: function () {
            return delete this._array, this;
          },
        },
        {
          key: "move",
          value: function (t, e) {
            return this.attr("d", this.array().move(t, e));
          },
        },
        {
          key: "x",
          value: function (t) {
            return null == t ? this.bbox().x : this.move(t, this.bbox().y);
          },
        },
        {
          key: "y",
          value: function (t) {
            return null == t ? this.bbox().y : this.move(this.bbox().x, t);
          },
        },
        {
          key: "size",
          value: function (t, e) {
            var n = Si(this, t, e);
            return this.attr("d", this.array().size(n.width, n.height));
          },
        },
        {
          key: "width",
          value: function (t) {
            return null == t ? this.bbox().width : this.size(t, this.bbox().height);
          },
        },
        {
          key: "height",
          value: function (t) {
            return null == t ? this.bbox().height : this.size(this.bbox().width, t);
          },
        },
        {
          key: "targets",
          value: function () {
            return Ws('svg textpath [href*="' + this.id() + '"]');
          },
        },
      ]),
      e
    );
  })(_a);
  (il.prototype.MorphArray = qa),
    Ur({
      Container: {
        path: ji(function (t) {
          return this.put(new il()).plot(t || new qa());
        }),
      },
    }),
    Bi(il, "Path");
  var ol = {
      __proto__: null,
      array: function () {
        return this._array || (this._array = new La(this.attr("points")));
      },
      plot: function (t) {
        return null == t
          ? this.array()
          : this.clear().attr("points", "string" == typeof t ? t : (this._array = new La(t)));
      },
      clear: function () {
        return delete this._array, this;
      },
      move: function (t, e) {
        return this.attr("points", this.array().move(t, e));
      },
      size: function (t, e) {
        var n = Si(this, t, e);
        return this.attr("points", this.array().size(n.width, n.height));
      },
    },
    sl = (function (t) {
      function e(t) {
        return Ri(this, e), fs(this, ms(e).call(this, Ui("polygon", t), t));
      }
      return _s(e, t), e;
    })(_a);
  Ur({
    Container: {
      polygon: ji(function (t) {
        return this.put(new sl()).plot(t || new La());
      }),
    },
  }),
    Hi(sl, ka),
    Hi(sl, ol),
    Bi(sl, "Polygon");
  var al = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("polyline", t), t));
    }
    return _s(e, t), e;
  })(_a);
  Ur({
    Container: {
      polyline: ji(function (t) {
        return this.put(new al()).plot(t || new La());
      }),
    },
  }),
    Hi(al, ka),
    Hi(al, ol),
    Bi(al, "Polyline");
  var ll = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("rect", t), t));
    }
    return _s(e, t), e;
  })(_a);
  Hi(ll, { rx: ua, ry: ca }),
    Ur({
      Container: {
        rect: ji(function (t, e) {
          return this.put(new ll()).size(t, e);
        }),
      },
    }),
    Bi(ll, "Rect");
  var ul = Math.max,
    cl = Math.min,
    hl = 9007199254740991,
    dl = "Maximum allowed length exceeded";
  Dt(
    { target: "Array", proto: !0, forced: !qt("splice") },
    {
      splice: function (t, e) {
        var n,
          r,
          i,
          o,
          s,
          a,
          l = ce(this),
          u = dt(l.length),
          c = mt(t, u),
          h = arguments.length;
        if (
          (0 === h
            ? (n = r = 0)
            : 1 === h
              ? ((n = 0), (r = u - c))
              : ((n = h - 2), (r = cl(ul(ct(e), 0), u - c))),
          u + n - r > hl)
        )
          throw TypeError(dl);
        for (i = Ae(l, r), o = 0; o < r; o++) (s = c + o) in l && Ut(i, o, l[s]);
        if (((i.length = r), n < r)) {
          for (o = c; o < u - r; o++) (a = o + n), (s = o + r) in l ? (l[a] = l[s]) : delete l[a];
          for (o = u; o > u - r + n; o--) delete l[o - 1];
        } else if (n > r)
          for (o = u - r; o > c; o--)
            (a = o + n - 1), (s = o + r - 1) in l ? (l[a] = l[s]) : delete l[a];
        for (o = 0; o < n; o++) l[o + c] = arguments[o + 2];
        return (l.length = u - r + n), i;
      },
    },
  );
  var pl = (function () {
      function t() {
        Ri(this, t), (this._first = null), (this._last = null);
      }
      return (
        os(t, [
          {
            key: "push",
            value: function (t) {
              var e = t.next ? t : { value: t, next: null, prev: null };
              return (
                this._last
                  ? ((e.prev = this._last), (this._last.next = e), (this._last = e))
                  : ((this._last = e), (this._first = e)),
                e
              );
            },
          },
          {
            key: "shift",
            value: function () {
              var t = this._first;
              return t
                ? ((this._first = t.next),
                  this._first && (this._first.prev = null),
                  (this._last = this._first ? this._last : null),
                  t.value)
                : null;
            },
          },
          {
            key: "first",
            value: function () {
              return this._first && this._first.value;
            },
          },
          {
            key: "last",
            value: function () {
              return this._last && this._last.value;
            },
          },
          {
            key: "remove",
            value: function (t) {
              t.prev && (t.prev.next = t.next),
                t.next && (t.next.prev = t.prev),
                t === this._last && (this._last = t.prev),
                t === this._first && (this._first = t.next),
                (t.prev = null),
                (t.next = null);
            },
          },
        ]),
        t
      );
    })(),
    fl = {
      nextDraw: null,
      frames: new pl(),
      timeouts: new pl(),
      immediates: new pl(),
      timer: function () {
        return Pi.window.performance || Pi.window.Date;
      },
      transforms: [],
      frame: function (t) {
        var e = fl.frames.push({ run: t });
        return null === fl.nextDraw && (fl.nextDraw = Pi.window.requestAnimationFrame(fl._draw)), e;
      },
      timeout: function (t, e) {
        e = e || 0;
        var n = fl.timer().now() + e,
          r = fl.timeouts.push({ run: t, time: n });
        return null === fl.nextDraw && (fl.nextDraw = Pi.window.requestAnimationFrame(fl._draw)), r;
      },
      immediate: function (t) {
        var e = fl.immediates.push(t);
        return null === fl.nextDraw && (fl.nextDraw = Pi.window.requestAnimationFrame(fl._draw)), e;
      },
      cancelFrame: function (t) {
        null != t && fl.frames.remove(t);
      },
      clearTimeout: function (t) {
        null != t && fl.timeouts.remove(t);
      },
      cancelImmediate: function (t) {
        null != t && fl.immediates.remove(t);
      },
      _draw: function (t) {
        for (
          var e = null, n = fl.timeouts.last();
          (e = fl.timeouts.shift()) && (t >= e.time ? e.run() : fl.timeouts.push(e), e !== n);

        );
        for (var r = null, i = fl.frames.last(); r !== i && (r = fl.frames.shift()); ) r.run(t);
        for (var o = null; (o = fl.immediates.shift()); ) o();
        fl.nextDraw =
          fl.timeouts.first() || fl.frames.first()
            ? Pi.window.requestAnimationFrame(fl._draw)
            : null;
      },
    },
    ml = function (t) {
      var e = t.start,
        n = t.runner.duration();
      return { start: e, duration: n, end: e + n, runner: t.runner };
    },
    vl = function () {
      var t = Pi.window;
      return (t.performance || t.Date).now();
    },
    gl = (function (t) {
      function e() {
        var t,
          n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vl;
        return (
          Ri(this, e),
          ((t = fs(this, ms(e).call(this)))._timeSource = n),
          (t._startTime = 0),
          (t._speed = 1),
          (t._persist = 0),
          (t._nextFrame = null),
          (t._paused = !0),
          (t._runners = []),
          (t._runnerIds = []),
          (t._lastRunnerId = -1),
          (t._time = 0),
          (t._lastSourceTime = 0),
          (t._lastStepTime = 0),
          (t._step = t._stepFn.bind(ps(t), !1)),
          (t._stepImmediate = t._stepFn.bind(ps(t), !0)),
          t
        );
      }
      return (
        _s(e, t),
        os(e, [
          {
            key: "schedule",
            value: function (t, e, n) {
              if (null == t) return this._runners.map(ml);
              var r = 0,
                i = this.getEndTime();
              if (((e = e || 0), null == n || "last" === n || "after" === n)) r = i;
              else if ("absolute" === n || "start" === n) (r = e), (e = 0);
              else if ("now" === n) r = this._time;
              else {
                if ("relative" !== n) throw new Error('Invalid value for the "when" parameter');
                var o = this._runners[t.id];
                o && ((r = o.start + e), (e = 0));
              }
              t.unschedule(), t.timeline(this);
              var s = t.persist(),
                a = { persist: null === s ? this._persist : s, start: r + e, runner: t };
              return (
                (this._lastRunnerId = t.id),
                this._runners.push(a),
                this._runners.sort(function (t, e) {
                  return t.start - e.start;
                }),
                (this._runnerIds = this._runners.map(function (t) {
                  return t.runner.id;
                })),
                this.updateTime()._continue(),
                this
              );
            },
          },
          {
            key: "unschedule",
            value: function (t) {
              var e = this._runnerIds.indexOf(t.id);
              return (
                e < 0 ||
                  (this._runners.splice(e, 1), this._runnerIds.splice(e, 1), t.timeline(null)),
                this
              );
            },
          },
          {
            key: "getEndTime",
            value: function () {
              var t = this._runners[this._runnerIds.indexOf(this._lastRunnerId)],
                e = t ? t.runner.duration() : 0;
              return (t ? t.start : 0) + e;
            },
          },
          {
            key: "getEndTimeOfTimeline",
            value: function () {
              for (var t = 0, e = 0; e < this._runners.length; e++) {
                var n = this._runners[e],
                  r = n ? n.runner.duration() : 0,
                  i = (n ? n.start : 0) + r;
                i > t && (t = i);
              }
              return t;
            },
          },
          {
            key: "updateTime",
            value: function () {
              return this.active() || (this._lastSourceTime = this._timeSource()), this;
            },
          },
          {
            key: "play",
            value: function () {
              return (this._paused = !1), this.updateTime()._continue();
            },
          },
          {
            key: "pause",
            value: function () {
              return (this._paused = !0), this._continue();
            },
          },
          {
            key: "stop",
            value: function () {
              return this.time(0), this.pause();
            },
          },
          {
            key: "finish",
            value: function () {
              return this.time(this.getEndTimeOfTimeline() + 1), this.pause();
            },
          },
          {
            key: "speed",
            value: function (t) {
              return null == t ? this._speed : ((this._speed = t), this);
            },
          },
          {
            key: "reverse",
            value: function (t) {
              var e = this.speed();
              if (null == t) return this.speed(-e);
              var n = Math.abs(e);
              return this.speed(t ? n : -n);
            },
          },
          {
            key: "seek",
            value: function (t) {
              return this.time(this._time + t);
            },
          },
          {
            key: "time",
            value: function (t) {
              return null == t ? this._time : ((this._time = t), this._continue(!0));
            },
          },
          {
            key: "persist",
            value: function (t) {
              return null == t ? this._persist : ((this._persist = t), this);
            },
          },
          {
            key: "source",
            value: function (t) {
              return null == t ? this._timeSource : ((this._timeSource = t), this);
            },
          },
          {
            key: "_stepFn",
            value: function () {
              var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                e = this._timeSource(),
                n = e - this._lastSourceTime;
              t && (n = 0);
              var r = this._speed * n + (this._time - this._lastStepTime);
              (this._lastSourceTime = e),
                t || ((this._time += r), (this._time = this._time < 0 ? 0 : this._time)),
                (this._lastStepTime = this._time),
                this.fire("time", this._time);
              for (var i = this._runners.length; i--; ) {
                var o = this._runners[i],
                  s = o.runner,
                  a = this._time - o.start;
                a <= 0 && s.reset();
              }
              for (var l = !1, u = 0, c = this._runners.length; u < c; u++) {
                var h = this._runners[u],
                  d = h.runner,
                  p = r,
                  f = this._time - h.start;
                if (f <= 0) l = !0;
                else if ((f < p && (p = f), d.active())) {
                  var m = d.step(p).done;
                  if (m) {
                    if (!0 !== h.persist) {
                      var v = d.duration() - d.time() + this._time;
                      v + h.persist < this._time && (d.unschedule(), --u, --c);
                    }
                  } else l = !0;
                }
              }
              return (
                (l && !(this._speed < 0 && 0 === this._time)) ||
                (this._runnerIds.length && this._speed < 0 && this._time > 0)
                  ? this._continue()
                  : (this.pause(), this.fire("finished")),
                this
              );
            },
          },
          {
            key: "_continue",
            value: function () {
              var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              return (
                fl.cancelFrame(this._nextFrame),
                (this._nextFrame = null),
                t
                  ? this._stepImmediate()
                  : (this._paused || (this._nextFrame = fl.frame(this._step)), this)
              );
            },
          },
          {
            key: "active",
            value: function () {
              return !!this._nextFrame;
            },
          },
        ]),
        e
      );
    })(Ks);
  function _l(t, e) {
    var n = Object.keys(t);
    if (Object.getOwnPropertySymbols) {
      var r = Object.getOwnPropertySymbols(t);
      e &&
        (r = r.filter(function (e) {
          return Object.getOwnPropertyDescriptor(t, e).enumerable;
        })),
        n.push.apply(n, r);
    }
    return n;
  }
  function bl(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = null != arguments[e] ? arguments[e] : {};
      e % 2
        ? _l(n, !0).forEach(function (e) {
            aa(t, e, n[e]);
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
          : _l(n).forEach(function (e) {
              Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
            });
    }
    return t;
  }
  Ur({
    Element: {
      timeline: function (t) {
        return null == t
          ? ((this._timeline = this._timeline || new gl()), this._timeline)
          : ((this._timeline = t), this);
      },
    },
  });
  var yl = (function (t) {
    function e(t) {
      var n;
      return (
        Ri(this, e),
        ((n = fs(this, ms(e).call(this))).id = e.id++),
        (t = "function" == typeof (t = null == t ? Xs.duration : t) ? new ja(t) : t),
        (n._element = null),
        (n._timeline = null),
        (n.done = !1),
        (n._queue = []),
        (n._duration = "number" == typeof t && t),
        (n._isDeclarative = t instanceof ja),
        (n._stepper = n._isDeclarative ? t : new Ha()),
        (n._history = {}),
        (n.enabled = !0),
        (n._time = 0),
        (n._lastTime = 0),
        (n._reseted = !0),
        (n.transforms = new Fs()),
        (n.transformId = 1),
        (n._haveReversed = !1),
        (n._reverse = !1),
        (n._loopsDone = 0),
        (n._swing = !1),
        (n._wait = 0),
        (n._times = 1),
        (n._frameId = null),
        (n._persist = !!n._isDeclarative || null),
        n
      );
    }
    return (
      _s(e, t),
      os(
        e,
        [
          {
            key: "element",
            value: function (t) {
              return null == t ? this._element : ((this._element = t), t._prepareRunner(), this);
            },
          },
          {
            key: "timeline",
            value: function (t) {
              return void 0 === t ? this._timeline : ((this._timeline = t), this);
            },
          },
          {
            key: "animate",
            value: function (t, n, r) {
              var i = e.sanitise(t, n, r),
                o = new e(i.duration);
              return (
                this._timeline && o.timeline(this._timeline),
                this._element && o.element(this._element),
                o.loop(i).schedule(i.delay, i.when)
              );
            },
          },
          {
            key: "schedule",
            value: function (t, e, n) {
              if ((t instanceof gl || ((n = e), (e = t), (t = this.timeline())), !t))
                throw Error("Runner cannot be scheduled without timeline");
              return t.schedule(this, e, n), this;
            },
          },
          {
            key: "unschedule",
            value: function () {
              var t = this.timeline();
              return t && t.unschedule(this), this;
            },
          },
          {
            key: "loop",
            value: function (t, e, n) {
              return (
                "object" === ue(t) && ((e = t.swing), (n = t.wait), (t = t.times)),
                (this._times = t || 1 / 0),
                (this._swing = e || !1),
                (this._wait = n || 0),
                !0 === this._times && (this._times = 1 / 0),
                this
              );
            },
          },
          {
            key: "delay",
            value: function (t) {
              return this.animate(0, t);
            },
          },
          {
            key: "queue",
            value: function (t, e, n, r) {
              return (
                this._queue.push({
                  initialiser: t || qs,
                  runner: e || qs,
                  retarget: n,
                  isTransform: r,
                  initialised: !1,
                  finished: !1,
                }),
                this.timeline() && this.timeline()._continue(),
                this
              );
            },
          },
          {
            key: "during",
            value: function (t) {
              return this.queue(null, t);
            },
          },
          {
            key: "after",
            value: function (t) {
              return this.on("finished", t);
            },
          },
          {
            key: "time",
            value: function (t) {
              if (null == t) return this._time;
              var e = t - this._time;
              return this.step(e), this;
            },
          },
          {
            key: "duration",
            value: function () {
              return this._times * (this._wait + this._duration) - this._wait;
            },
          },
          {
            key: "loops",
            value: function (t) {
              var e = this._duration + this._wait;
              if (null == t) {
                var n = Math.floor(this._time / e),
                  r = (this._time - n * e) / this._duration;
                return Math.min(n + r, this._times);
              }
              var i = t % 1,
                o = e * Math.floor(t) + this._duration * i;
              return this.time(o);
            },
          },
          {
            key: "persist",
            value: function (t) {
              return null == t ? this._persist : ((this._persist = t), this);
            },
          },
          {
            key: "position",
            value: function (t) {
              var e,
                n = this._time,
                r = this._duration,
                i = this._wait,
                o = this._times,
                s = this._swing,
                a = this._reverse;
              if (null == t) {
                var l = function (t) {
                    var e = s * Math.floor((t % (2 * (i + r))) / (i + r)),
                      n = (e && !a) || (!e && a),
                      o = (Math.pow(-1, n) * (t % (i + r))) / r + n;
                    return Math.max(Math.min(o, 1), 0);
                  },
                  u = o * (i + r) - i;
                return (
                  (e = n <= 0 ? Math.round(l(1e-5)) : n < u ? l(n) : Math.round(l(u - 1e-5))), e
                );
              }
              var c = Math.floor(this.loops()),
                h = s && c % 2 == 0;
              return (e = c + ((h && !a) || (a && h) ? t : 1 - t)), this.loops(e);
            },
          },
          {
            key: "progress",
            value: function (t) {
              return null == t
                ? Math.min(1, this._time / this.duration())
                : this.time(t * this.duration());
            },
          },
          {
            key: "step",
            value: function (t) {
              if (!this.enabled) return this;
              (t = null == t ? 16 : t), (this._time += t);
              var e = this.position(),
                n = this._lastPosition !== e && this._time >= 0;
              this._lastPosition = e;
              var r = this.duration(),
                i = this._lastTime <= 0 && this._time > 0,
                o = this._lastTime < r && this._time >= r;
              (this._lastTime = this._time), i && this.fire("start", this);
              var s = this._isDeclarative;
              if (((this.done = !s && !o && this._time >= r), (this._reseted = !1), n || s)) {
                this._initialise(n), (this.transforms = new Fs());
                var a = this._run(s ? t : e);
                this.fire("step", this);
              }
              return (this.done = this.done || (a && s)), o && this.fire("finished", this), this;
            },
          },
          {
            key: "reset",
            value: function () {
              return this._reseted || (this.time(0), (this._reseted = !0)), this;
            },
          },
          {
            key: "finish",
            value: function () {
              return this.step(1 / 0);
            },
          },
          {
            key: "reverse",
            value: function (t) {
              return (this._reverse = null == t ? !this._reverse : t), this;
            },
          },
          {
            key: "ease",
            value: function (t) {
              return (this._stepper = new Ha(t)), this;
            },
          },
          {
            key: "active",
            value: function (t) {
              return null == t ? this.enabled : ((this.enabled = t), this);
            },
          },
          {
            key: "_rememberMorpher",
            value: function (t, e) {
              if (
                ((this._history[t] = { morpher: e, caller: this._queue[this._queue.length - 1] }),
                this._isDeclarative)
              ) {
                var n = this.timeline();
                n && n.play();
              }
            },
          },
          {
            key: "_tryRetarget",
            value: function (t, e, n) {
              if (this._history[t]) {
                if (!this._history[t].caller.initialised) {
                  var r = this._queue.indexOf(this._history[t].caller);
                  return this._queue.splice(r, 1), !1;
                }
                this._history[t].caller.retarget
                  ? this._history[t].caller.retarget(e, n)
                  : this._history[t].morpher.to(e),
                  (this._history[t].caller.finished = !1);
                var i = this.timeline();
                return i && i.play(), !0;
              }
              return !1;
            },
          },
          {
            key: "_initialise",
            value: function (t) {
              if (t || this._isDeclarative)
                for (var e = 0, n = this._queue.length; e < n; ++e) {
                  var r = this._queue[e],
                    i = this._isDeclarative || (!r.initialised && t);
                  (t = !r.finished), i && t && (r.initialiser.call(this), (r.initialised = !0));
                }
            },
          },
          {
            key: "_run",
            value: function (t) {
              for (var e = !0, n = 0, r = this._queue.length; n < r; ++n) {
                var i = this._queue[n],
                  o = i.runner.call(this, t);
                (i.finished = i.finished || !0 === o), (e = e && i.finished);
              }
              return e;
            },
          },
          {
            key: "addTransform",
            value: function (t, e) {
              return this.transforms.lmultiplyO(t), this;
            },
          },
          {
            key: "clearTransform",
            value: function () {
              return (this.transforms = new Fs()), this;
            },
          },
          {
            key: "clearTransformsFromQueue",
            value: function () {
              (this.done && this._timeline && this._timeline._runnerIds.includes(this.id)) ||
                (this._queue = this._queue.filter(function (t) {
                  return !t.isTransform;
                }));
            },
          },
        ],
        [
          {
            key: "sanitise",
            value: function (t, e, n) {
              var r = 1,
                i = !1,
                o = 0;
              return (
                (e = e || Xs.delay),
                (n = n || "last"),
                "object" !== ue((t = t || Xs.duration)) ||
                  t instanceof Ga ||
                  ((e = t.delay || e),
                  (n = t.when || n),
                  (i = t.swing || i),
                  (r = t.times || r),
                  (o = t.wait || o),
                  (t = t.duration || Xs.duration)),
                { duration: t, delay: e, swing: i, times: r, wait: o, when: n }
              );
            },
          },
        ],
      ),
      e
    );
  })(Ks);
  yl.id = 0;
  var xl = (function () {
    function t() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Fs(),
        n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
        r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      Ri(this, t), (this.transforms = e), (this.id = n), (this.done = r);
    }
    return os(t, [{ key: "clearTransformsFromQueue", value: function () {} }]), t;
  })();
  Hi([yl, xl], {
    mergeWith: function (t) {
      return new xl(t.transforms.lmultiply(this.transforms), t.id);
    },
  });
  var wl = function (t, e) {
      return t.lmultiplyO(e);
    },
    Sl = function (t) {
      return t.transforms;
    };
  function Ml() {
    var t = this._transformationRunners.runners.map(Sl).reduce(wl, new Fs());
    this.transform(t),
      this._transformationRunners.merge(),
      1 === this._transformationRunners.length() && (this._frameId = null);
  }
  var Tl = (function () {
    function t() {
      Ri(this, t), (this.runners = []), (this.ids = []);
    }
    return (
      os(t, [
        {
          key: "add",
          value: function (t) {
            if (!this.runners.includes(t)) {
              var e = t.id + 1;
              return this.runners.push(t), this.ids.push(e), this;
            }
          },
        },
        {
          key: "getByID",
          value: function (t) {
            return this.runners[this.ids.indexOf(t + 1)];
          },
        },
        {
          key: "remove",
          value: function (t) {
            var e = this.ids.indexOf(t + 1);
            return this.ids.splice(e, 1), this.runners.splice(e, 1), this;
          },
        },
        {
          key: "merge",
          value: function () {
            var t = this,
              e = null;
            return (
              this.runners.forEach(function (n, r) {
                e &&
                  n.done &&
                  e.done &&
                  (!n._timeline || !n._timeline._runnerIds.includes(n.id)) &&
                  (!e._timeline || !e._timeline._runnerIds.includes(e.id)) &&
                  (t.remove(n.id), t.edit(e.id, n.mergeWith(e))),
                  (e = n);
              }),
              this
            );
          },
        },
        {
          key: "edit",
          value: function (t, e) {
            var n = this.ids.indexOf(t + 1);
            return this.ids.splice(n, 1, t + 1), this.runners.splice(n, 1, e), this;
          },
        },
        {
          key: "length",
          value: function () {
            return this.ids.length;
          },
        },
        {
          key: "clearBefore",
          value: function (t) {
            var e = this.ids.indexOf(t + 1) || 1;
            return (
              this.ids.splice(0, e, 0),
              this.runners.splice(0, e, new xl()).forEach(function (t) {
                return t.clearTransformsFromQueue();
              }),
              this
            );
          },
        },
      ]),
      t
    );
  })();
  Ur({
    Element: {
      animate: function (t, e, n) {
        var r = yl.sanitise(t, e, n),
          i = this.timeline();
        return new yl(r.duration)
          .loop(r)
          .element(this)
          .timeline(i.play())
          .schedule(r.delay, r.when);
      },
      delay: function (t, e) {
        return this.animate(0, t, e);
      },
      _clearTransformRunnersBefore: function (t) {
        this._transformationRunners.clearBefore(t.id);
      },
      _currentTransform: function (t) {
        return this._transformationRunners.runners
          .filter(function (e) {
            return e.id <= t.id;
          })
          .map(Sl)
          .reduce(wl, new Fs());
      },
      _addRunner: function (t) {
        this._transformationRunners.add(t),
          fl.cancelImmediate(this._frameId),
          (this._frameId = fl.immediate(Ml.bind(this)));
      },
      _prepareRunner: function () {
        null == this._frameId && (this._transformationRunners = new Tl().add(new xl(new Fs(this))));
      },
    },
  }),
    Hi(yl, {
      attr: function (t, e) {
        return this.styleAttr("attr", t, e);
      },
      css: function (t, e) {
        return this.styleAttr("css", t, e);
      },
      styleAttr: function (t, e, n) {
        if ("object" === ue(e)) {
          for (var r in e) this.styleAttr(t, r, e[r]);
          return this;
        }
        var i = new Qa(this._stepper).to(n);
        return (
          this.queue(
            function () {
              i = i.from(this.element()[t](e));
            },
            function (n) {
              return this.element()[t](e, i.at(n)), i.done();
            },
          ),
          this
        );
      },
      zoom: function (t, e) {
        if (this._tryRetarget("zoom", Ta, e)) return this;
        var n = new Qa(this._stepper).to(new Zs(t));
        return (
          this.queue(
            function () {
              n = n.from(this.element().zoom());
            },
            function (t) {
              return this.element().zoom(n.at(t), e), n.done();
            },
            function (t, r) {
              (e = r), n.to(t);
            },
          ),
          this._rememberMorpher("zoom", n),
          this
        );
      },
      transform: function (t, e, n) {
        if (((e = t.relative || e), this._isDeclarative && !e && this._tryRetarget("transform", t)))
          return this;
        var r = Fs.isMatrixLike(t);
        n = null != t.affine ? t.affine : null != n ? n : !r;
        var i,
          o,
          s,
          a,
          l,
          u = new Qa(this._stepper).type(n ? el : Fs);
        return (
          this.queue(
            function () {
              (o = o || this.element()),
                (i = i || Mi(t, o)),
                (l = new Fs(e ? void 0 : o)),
                o._addRunner(this),
                e || o._clearTransformRunnersBefore(this);
            },
            function (c) {
              e || this.clearTransform();
              var h = new Is(i).transform(o._currentTransform(this)),
                d = h.x,
                p = h.y,
                f = new Fs(bl({}, t, { origin: [d, p] })),
                m = this._isDeclarative && s ? s : l;
              if (n) {
                (f = f.decompose(d, p)), (m = m.decompose(d, p));
                var v = f.rotate,
                  g = m.rotate,
                  _ = [v - 360, v, v + 360],
                  b = _.map(function (t) {
                    return Math.abs(t - g);
                  }),
                  y = Math.min.apply(Math, Or(b)),
                  x = b.indexOf(y);
                f.rotate = _[x];
              }
              e && (r || (f.rotate = t.rotate || 0), this._isDeclarative && a && (m.rotate = a)),
                u.from(m),
                u.to(f);
              var w = u.at(c);
              return (
                (a = w.rotate), (s = new Fs(w)), this.addTransform(s), o._addRunner(this), u.done()
              );
            },
            function (e) {
              (e.origin || "center").toString() !== (t.origin || "center").toString() &&
                (i = Mi(t, o)),
                (t = bl({}, e, { origin: i }));
            },
            !0,
          ),
          this._isDeclarative && this._rememberMorpher("transform", u),
          this
        );
      },
      x: function (t, e) {
        return this._queueNumber("x", t);
      },
      y: function (t) {
        return this._queueNumber("y", t);
      },
      dx: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._queueNumberDelta("x", t);
      },
      dy: function () {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._queueNumberDelta("y", t);
      },
      dmove: function (t, e) {
        return this.dx(t).dy(e);
      },
      _queueNumberDelta: function (t, e) {
        if (((e = new Zs(e)), this._tryRetarget(t, e))) return this;
        var n = new Qa(this._stepper).to(e),
          r = null;
        return (
          this.queue(
            function () {
              (r = this.element()[t]()), n.from(r), n.to(r + e);
            },
            function (e) {
              return this.element()[t](n.at(e)), n.done();
            },
            function (t) {
              n.to(r + new Zs(t));
            },
          ),
          this._rememberMorpher(t, n),
          this
        );
      },
      _queueObject: function (t, e) {
        if (this._tryRetarget(t, e)) return this;
        var n = new Qa(this._stepper).to(e);
        return (
          this.queue(
            function () {
              n.from(this.element()[t]());
            },
            function (e) {
              return this.element()[t](n.at(e)), n.done();
            },
          ),
          this._rememberMorpher(t, n),
          this
        );
      },
      _queueNumber: function (t, e) {
        return this._queueObject(t, new Zs(e));
      },
      cx: function (t) {
        return this._queueNumber("cx", t);
      },
      cy: function (t) {
        return this._queueNumber("cy", t);
      },
      move: function (t, e) {
        return this.x(t).y(e);
      },
      center: function (t, e) {
        return this.cx(t).cy(e);
      },
      size: function (t, e) {
        var n;
        return (
          (t && e) || (n = this._element.bbox()),
          t || (t = (n.width / n.height) * e),
          e || (e = (n.height / n.width) * t),
          this.width(t).height(e)
        );
      },
      width: function (t) {
        return this._queueNumber("width", t);
      },
      height: function (t) {
        return this._queueNumber("height", t);
      },
      plot: function (t, e, n, r) {
        if (4 === arguments.length) return this.plot([t, e, n, r]);
        if (this._tryRetarget("plot", t)) return this;
        var i = new Qa(this._stepper).type(this._element.MorphArray).to(t);
        return (
          this.queue(
            function () {
              i.from(this._element.array());
            },
            function (t) {
              return this._element.plot(i.at(t)), i.done();
            },
          ),
          this._rememberMorpher("plot", i),
          this
        );
      },
      leading: function (t) {
        return this._queueNumber("leading", t);
      },
      viewbox: function (t, e, n, r) {
        return this._queueObject("viewbox", new Vs(t, e, n, r));
      },
      update: function (t) {
        return "object" !== ue(t)
          ? this.update({ offset: arguments[0], color: arguments[1], opacity: arguments[2] })
          : (null != t.opacity && this.attr("stop-opacity", t.opacity),
            null != t.color && this.attr("stop-color", t.color),
            null != t.offset && this.attr("offset", t.offset),
            this);
      },
    }),
    Hi(yl, { rx: ua, ry: ca, from: Ma, to: Ta }),
    Bi(yl, "Runner");
  var El = (function (t) {
    function e(t) {
      var n;
      return Ri(this, e), (n = fs(this, ms(e).call(this, Ui("svg", t), t))).namespace(), n;
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "isRoot",
          value: function () {
            return !(
              this.node.parentNode &&
              this.node.parentNode instanceof Pi.window.SVGElement &&
              "#document" !== this.node.parentNode.nodeName
            );
          },
        },
        {
          key: "root",
          value: function () {
            return this.isRoot() ? this : vs(ms(e.prototype), "root", this).call(this);
          },
        },
        {
          key: "namespace",
          value: function () {
            return this.isRoot()
              ? this.attr({ xmlns: Ti, version: "1.1" })
                  .attr("xmlns:xlink", Ai, Ei)
                  .attr("xmlns:svgjs", Ci, Ei)
              : this.root().namespace();
          },
        },
        {
          key: "defs",
          value: function () {
            return this.isRoot()
              ? Fi(this.node.querySelector("defs")) || this.put(new xa())
              : this.root().defs();
          },
        },
        {
          key: "parent",
          value: function (t) {
            return this.isRoot()
              ? "#document" === this.node.parentNode.nodeName
                ? null
                : Fi(this.node.parentNode)
              : vs(ms(e.prototype), "parent", this).call(this, t);
          },
        },
        {
          key: "clear",
          value: function () {
            for (; this.node.hasChildNodes(); ) this.node.removeChild(this.node.lastChild);
            return delete this._defs, this;
          },
        },
      ]),
      e
    );
  })(ya);
  Ur({
    Container: {
      nested: ji(function () {
        return this.put(new El());
      }),
    },
  }),
    Bi(El, "Svg", !0);
  var Al = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("symbol", t), t));
    }
    return _s(e, t), e;
  })(ya);
  Ur({
    Container: {
      symbol: ji(function () {
        return this.put(new Al());
      }),
    },
  }),
    Bi(Al, "Symbol");
  var Cl = {
      __proto__: null,
      plain: function (t) {
        return (
          !1 === this._build && this.clear(),
          this.node.appendChild(Pi.document.createTextNode(t)),
          this
        );
      },
      length: function () {
        return this.node.getComputedTextLength();
      },
    },
    Pl = (function (t) {
      function e(t) {
        var n;
        return (
          Ri(this, e),
          ((n = fs(this, ms(e).call(this, Ui("text", t), t))).dom.leading = new Zs(1.3)),
          (n._rebuild = !0),
          (n._build = !1),
          n
        );
      }
      return (
        _s(e, t),
        os(e, [
          {
            key: "x",
            value: function (t) {
              var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bbox();
              return null == t ? e.x : this.attr("x", this.attr("x") + t - e.x);
            },
          },
          {
            key: "y",
            value: function (t) {
              var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bbox();
              return null == t ? e.y : this.attr("y", this.attr("y") + t - e.y);
            },
          },
          {
            key: "move",
            value: function (t, e) {
              var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.bbox();
              return this.x(t, n).y(e, n);
            },
          },
          {
            key: "cx",
            value: function (t) {
              var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bbox();
              return null == t ? e.cx : this.attr("x", this.attr("x") + t - e.cx);
            },
          },
          {
            key: "cy",
            value: function (t) {
              var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bbox();
              return null == t ? e.cy : this.attr("y", this.attr("y") + t - e.cy);
            },
          },
          {
            key: "center",
            value: function (t, e) {
              var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.bbox();
              return this.cx(t, n).cy(e, n);
            },
          },
          {
            key: "text",
            value: function (t) {
              if (void 0 === t) {
                var e = this.node.childNodes,
                  n = 0;
                t = "";
                for (var r = 0, i = e.length; r < i; ++r)
                  "textPath" !== e[r].nodeName
                    ? (r !== n &&
                        3 !== e[r].nodeType &&
                        !0 === Fi(e[r]).dom.newLined &&
                        (t += "\n"),
                      (t += e[r].textContent))
                    : 0 === r && (n = 1);
                return t;
              }
              if ((this.clear().build(!0), "function" == typeof t)) t.call(this, this);
              else
                for (var o = 0, s = (t = t.split("\n")).length; o < s; o++)
                  this.tspan(t[o]).newLine();
              return this.build(!1).rebuild();
            },
          },
          {
            key: "leading",
            value: function (t) {
              return null == t
                ? this.dom.leading
                : ((this.dom.leading = new Zs(t)), this.rebuild());
            },
          },
          {
            key: "rebuild",
            value: function (t) {
              if (("boolean" == typeof t && (this._rebuild = t), this._rebuild)) {
                var e = this,
                  n = 0,
                  r = this.dom.leading;
                this.each(function () {
                  var t = Pi.window.getComputedStyle(this.node).getPropertyValue("font-size"),
                    i = r * new Zs(t);
                  this.dom.newLined &&
                    (this.attr("x", e.attr("x")),
                    "\n" === this.text() ? (n += i) : (this.attr("dy", i + n), (n = 0)));
                }),
                  this.fire("rebuild");
              }
              return this;
            },
          },
          {
            key: "build",
            value: function (t) {
              return (this._build = !!t), this;
            },
          },
          {
            key: "setData",
            value: function (t) {
              return (this.dom = t), (this.dom.leading = new Zs(t.leading || 1.3)), this;
            },
          },
        ]),
        e
      );
    })(_a);
  Hi(Pl, Cl),
    Ur({
      Container: {
        text: ji(function (t) {
          return this.put(new Pl()).text(t);
        }),
        plain: ji(function (t) {
          return this.put(new Pl()).plain(t);
        }),
      },
    }),
    Bi(Pl, "Text");
  var Rl = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("tspan", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "text",
          value: function (t) {
            return null == t
              ? this.node.textContent + (this.dom.newLined ? "\n" : "")
              : ("function" == typeof t ? t.call(this, this) : this.plain(t), this);
          },
        },
        {
          key: "dx",
          value: function (t) {
            return this.attr("dx", t);
          },
        },
        {
          key: "dy",
          value: function (t) {
            return this.attr("dy", t);
          },
        },
        {
          key: "x",
          value: function (t) {
            return this.attr("x", t);
          },
        },
        {
          key: "y",
          value: function (t) {
            return this.attr("x", t);
          },
        },
        {
          key: "move",
          value: function (t, e) {
            return this.x(t).y(e);
          },
        },
        {
          key: "newLine",
          value: function () {
            var t = this.parent(Pl);
            this.dom.newLined = !0;
            var e = Pi.window.getComputedStyle(this.node).getPropertyValue("font-size"),
              n = t.dom.leading * new Zs(e);
            return this.dy(n).attr("x", t.x());
          },
        },
      ]),
      e
    );
  })(Pl);
  Hi(Rl, Cl),
    Ur({
      Tspan: {
        tspan: ji(function (t) {
          var e = new Rl();
          return this._build || this.clear(), this.node.appendChild(e.node), e.text(t);
        }),
      },
    }),
    Bi(Rl, "Tspan");
  var Ll = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("clipPath", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "remove",
          value: function () {
            return (
              this.targets().forEach(function (t) {
                t.unclip();
              }),
              vs(ms(e.prototype), "remove", this).call(this)
            );
          },
        },
        {
          key: "targets",
          value: function () {
            return Ws('svg [clip-path*="' + this.id() + '"]');
          },
        },
      ]),
      e
    );
  })(ya);
  Ur({
    Container: {
      clip: ji(function () {
        return this.defs().put(new Ll());
      }),
    },
    Element: {
      clipWith: function (t) {
        var e = t instanceof Ll ? t : this.parent().clip().add(t);
        return this.attr("clip-path", 'url("#' + e.id() + '")');
      },
      unclip: function () {
        return this.attr("clip-path", null);
      },
      clipper: function () {
        return this.reference("clip-path");
      },
    },
  }),
    Bi(Ll, "ClipPath");
  var kl = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("foreignObject", t), t));
    }
    return _s(e, t), e;
  })(ta);
  Ur({
    Container: {
      foreignObject: ji(function (t, e) {
        return this.put(new kl()).size(t, e);
      }),
    },
  }),
    Bi(kl, "ForeignObject");
  var Ol = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("g", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "x",
          value: function (t) {
            var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bbox();
            return null == t ? e.x : this.move(t, e.y, e);
          },
        },
        {
          key: "y",
          value: function (t) {
            var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bbox();
            return null == t ? e.y : this.move(e.x, t, e);
          },
        },
        {
          key: "move",
          value: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.bbox(),
              r = t - n.x,
              i = e - n.y;
            return this.dmove(r, i);
          },
        },
        {
          key: "dx",
          value: function (t) {
            return this.dmove(t, 0);
          },
        },
        {
          key: "dy",
          value: function (t) {
            return this.dmove(0, t);
          },
        },
        {
          key: "dmove",
          value: function (t, e) {
            return (
              this.children().forEach(function (n, r) {
                var i = n.bbox(),
                  o = new Fs(n),
                  s = o.translate(t, e).transform(o.inverse()),
                  a = new Is(i.x, i.y).transform(s);
                n.move(a.x, a.y);
              }),
              this
            );
          },
        },
        {
          key: "width",
          value: function (t) {
            var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bbox();
            return null == t ? e.width : this.size(t, e.height, e);
          },
        },
        {
          key: "height",
          value: function (t) {
            var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bbox();
            return null == t ? e.height : this.size(e.width, t, e);
          },
        },
        {
          key: "size",
          value: function (t, e) {
            var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.bbox(),
              r = Si(this, t, e, n),
              i = r.width / n.width,
              o = r.height / n.height;
            return (
              this.children().forEach(function (t, e) {
                var r = new Is(n).transform(new Fs(t).inverse());
                t.scale(i, o, r.x, r.y);
              }),
              this
            );
          },
        },
      ]),
      e
    );
  })(ya);
  Ur({
    Container: {
      group: ji(function () {
        return this.put(new Ol());
      }),
    },
  }),
    Bi(Ol, "G");
  var Dl = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("a", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "to",
          value: function (t) {
            return this.attr("href", t, Ai);
          },
        },
        {
          key: "target",
          value: function (t) {
            return this.attr("target", t);
          },
        },
      ]),
      e
    );
  })(ya);
  Ur({
    Container: {
      link: ji(function (t) {
        return this.put(new Dl()).to(t);
      }),
    },
    Element: {
      linkTo: function (t) {
        var e = new Dl();
        return "function" == typeof t ? t.call(e, e) : e.to(t), this.parent().put(e).put(this);
      },
    },
  }),
    Bi(Dl, "A");
  var Il = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("mask", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "remove",
          value: function () {
            return (
              this.targets().forEach(function (t) {
                t.unmask();
              }),
              vs(ms(e.prototype), "remove", this).call(this)
            );
          },
        },
        {
          key: "targets",
          value: function () {
            return Ws('svg [mask*="' + this.id() + '"]');
          },
        },
      ]),
      e
    );
  })(ya);
  function Ul(t, e) {
    var n = Object.keys(t);
    if (Object.getOwnPropertySymbols) {
      var r = Object.getOwnPropertySymbols(t);
      e &&
        (r = r.filter(function (e) {
          return Object.getOwnPropertyDescriptor(t, e).enumerable;
        })),
        n.push.apply(n, r);
    }
    return n;
  }
  function Fl(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = null != arguments[e] ? arguments[e] : {};
      e % 2
        ? Ul(n, !0).forEach(function (e) {
            aa(t, e, n[e]);
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
          : Ul(n).forEach(function (e) {
              Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
            });
    }
    return t;
  }
  Ur({
    Container: {
      mask: ji(function () {
        return this.defs().put(new Il());
      }),
    },
    Element: {
      maskWith: function (t) {
        var e = t instanceof Il ? t : this.parent().mask().add(t);
        return this.attr("mask", 'url("#' + e.id() + '")');
      },
      unmask: function () {
        return this.attr("mask", null);
      },
      masker: function () {
        return this.reference("mask");
      },
    },
  }),
    Bi(Il, "Mask");
  var Nl = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("style", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "addText",
          value: function () {
            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            return (this.node.textContent += t), this;
          },
        },
        {
          key: "font",
          value: function (t, e) {
            var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            return this.rule("@font-face", Fl({ fontFamily: t, src: e }, n));
          },
        },
        {
          key: "rule",
          value: function (t, e) {
            return this.addText(
              (function (t, e) {
                if (!t) return "";
                if (!e) return t;
                var n = t + "{";
                for (var r in e) n += xi(r) + ":" + e[r] + ";";
                return n + "}";
              })(t, e),
            );
          },
        },
      ]),
      e
    );
  })(ta);
  Ur("Dom", {
    style: ji(function (t, e) {
      return this.put(new Nl()).rule(t, e);
    }),
    fontface: ji(function (t, e, n) {
      return this.put(new Nl()).font(t, e, n);
    }),
  }),
    Bi(Nl, "Style");
  var Bl = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("textPath", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "array",
          value: function () {
            var t = this.track();
            return t ? t.array() : null;
          },
        },
        {
          key: "plot",
          value: function (t) {
            var e = this.track(),
              n = null;
            return e && (n = e.plot(t)), null == t ? n : this;
          },
        },
        {
          key: "track",
          value: function () {
            return this.reference("href");
          },
        },
      ]),
      e
    );
  })(Pl);
  Ur({
    Container: {
      textPath: ji(function (t, e) {
        return t instanceof Pl || (t = this.text(t)), t.path(e);
      }),
    },
    Text: {
      path: ji(function (t) {
        var e,
          n = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          r = new Bl();
        if ((t instanceof il || (t = this.defs().path(t)), r.attr("href", "#" + t, Ai), n))
          for (; (e = this.node.firstChild); ) r.node.appendChild(e);
        return this.put(r);
      }),
      textPath: function () {
        return this.findOne("textPath");
      },
    },
    Path: {
      text: ji(function (t) {
        return t instanceof Pl || (t = new Pl().addTo(this.parent()).text(t)), t.path(this);
      }),
      targets: function () {
        return Ws('svg [href*="' + this.id() + '"]');
      },
    },
  }),
    (Bl.prototype.MorphArray = qa),
    Bi(Bl, "TextPath");
  var Vl = (function (t) {
    function e(t) {
      return Ri(this, e), fs(this, ms(e).call(this, Ui("use", t), t));
    }
    return (
      _s(e, t),
      os(e, [
        {
          key: "element",
          value: function (t, e) {
            return this.attr("href", (e || "") + "#" + t, Ai);
          },
        },
      ]),
      e
    );
  })(_a);
  Ur({
    Container: {
      use: ji(function (t, e) {
        return this.put(new Vl()).element(t, e);
      }),
    },
  }),
    Bi(Vl, "Use");
  var zl = Ii;
  Hi([El, Al, Ra, Ca, Da], Fr("viewbox")),
    Hi([Oa, al, sl, il], Fr("marker")),
    Hi(Pl, Fr("Text")),
    Hi(il, Fr("Path")),
    Hi(xa, Fr("Defs")),
    Hi([Pl, Rl], Fr("Tspan")),
    Hi([ll, wa, ba, Aa], Fr("radius")),
    Hi(Ks, Fr("EventTarget")),
    Hi(Qs, Fr("Dom")),
    Hi(ta, Fr("Element")),
    Hi(_a, Fr("Shape")),
    Hi(ya, Fr("Container")),
    Hi(yl, Fr("Runner")),
    Hs.extend(Or(new Set(Ir))),
    (function () {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      rl.push.apply(rl, Or([].concat(t)));
    })([Zs, hs, Vs, Fs, $s, La, qa]),
    Hi(rl, {
      to: function (t) {
        return new Qa().type(this.constructor).from(this.valueOf()).to(t);
      },
      fromArray: function (t) {
        return this.init(t), this;
      },
    });
};
