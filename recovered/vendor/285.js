// webpack module 285
const __module = function (t, e, n) {
  "use strict";
  n(8783);
  var r,
    i = n(2109),
    o = n(9781),
    s = n(590),
    a = n(7854),
    l = n(6048),
    u = n(1320),
    c = n(5787),
    h = n(6656),
    d = n(1574),
    p = n(8457),
    f = n(8710).codeAt,
    m = n(3197),
    v = n(8003),
    g = n(1637),
    _ = n(9909),
    b = a.URL,
    y = g.URLSearchParams,
    x = g.getState,
    w = _.set,
    S = _.getterFor("URL"),
    M = Math.floor,
    T = Math.pow,
    E = "Invalid scheme",
    A = "Invalid host",
    C = "Invalid port",
    P = /[A-Za-z]/,
    R = /[\d+-.A-Za-z]/,
    L = /\d/,
    k = /^(0x|0X)/,
    O = /^[0-7]+$/,
    D = /^\d+$/,
    I = /^[\dA-Fa-f]+$/,
    U = /[\0\t\n\r #%/:?@[\\]]/,
    F = /[\0\t\n\r #/:?@[\\]]/,
    N = /^[\u0000-\u001F ]+|[\u0000-\u001F ]+$/g,
    B = /[\t\n\r]/g,
    V = function (t, e) {
      var n, r, i;
      if ("[" == e.charAt(0)) {
        if ("]" != e.charAt(e.length - 1)) return A;
        if (!(n = G(e.slice(1, -1)))) return A;
        t.host = n;
      } else if ($(t)) {
        if (((e = m(e)), U.test(e))) return A;
        if (null === (n = z(e))) return A;
        t.host = n;
      } else {
        if (F.test(e)) return A;
        for (n = "", r = p(e), i = 0; i < r.length; i++) n += X(r[i], j);
        t.host = n;
      }
    },
    z = function (t) {
      var e,
        n,
        r,
        i,
        o,
        s,
        a,
        l = t.split(".");
      if ((l.length && "" == l[l.length - 1] && l.pop(), (e = l.length) > 4)) return t;
      for (n = [], r = 0; r < e; r++) {
        if ("" == (i = l[r])) return t;
        if (
          ((o = 10),
          i.length > 1 &&
            "0" == i.charAt(0) &&
            ((o = k.test(i) ? 16 : 8), (i = i.slice(8 == o ? 1 : 2))),
          "" === i)
        )
          s = 0;
        else {
          if (!(10 == o ? D : 8 == o ? O : I).test(i)) return t;
          s = parseInt(i, o);
        }
        n.push(s);
      }
      for (r = 0; r < e; r++)
        if (((s = n[r]), r == e - 1)) {
          if (s >= T(256, 5 - e)) return null;
        } else if (s > 255) return null;
      for (a = n.pop(), r = 0; r < n.length; r++) a += n[r] * T(256, 3 - r);
      return a;
    },
    G = function (t) {
      var e,
        n,
        r,
        i,
        o,
        s,
        a,
        l = [0, 0, 0, 0, 0, 0, 0, 0],
        u = 0,
        c = null,
        h = 0,
        d = function () {
          return t.charAt(h);
        };
      if (":" == d()) {
        if (":" != t.charAt(1)) return;
        (h += 2), (c = ++u);
      }
      for (; d(); ) {
        if (8 == u) return;
        if (":" != d()) {
          for (e = n = 0; n < 4 && I.test(d()); ) (e = 16 * e + parseInt(d(), 16)), h++, n++;
          if ("." == d()) {
            if (0 == n) return;
            if (((h -= n), u > 6)) return;
            for (r = 0; d(); ) {
              if (((i = null), r > 0)) {
                if (!("." == d() && r < 4)) return;
                h++;
              }
              if (!L.test(d())) return;
              for (; L.test(d()); ) {
                if (((o = parseInt(d(), 10)), null === i)) i = o;
                else {
                  if (0 == i) return;
                  i = 10 * i + o;
                }
                if (i > 255) return;
                h++;
              }
              (l[u] = 256 * l[u] + i), (2 != ++r && 4 != r) || u++;
            }
            if (4 != r) return;
            break;
          }
          if (":" == d()) {
            if ((h++, !d())) return;
          } else if (d()) return;
          l[u++] = e;
        } else {
          if (null !== c) return;
          h++, (c = ++u);
        }
      }
      if (null !== c)
        for (s = u - c, u = 7; 0 != u && s > 0; )
          (a = l[u]), (l[u--] = l[c + s - 1]), (l[c + --s] = a);
      else if (8 != u) return;
      return l;
    },
    H = function (t) {
      var e, n, r, i;
      if ("number" == typeof t) {
        for (e = [], n = 0; n < 4; n++) e.unshift(t % 256), (t = M(t / 256));
        return e.join(".");
      }
      if ("object" == typeof t) {
        for (
          e = "",
            r = (function (t) {
              for (var e = null, n = 1, r = null, i = 0, o = 0; o < 8; o++)
                0 !== t[o]
                  ? (i > n && ((e = r), (n = i)), (r = null), (i = 0))
                  : (null === r && (r = o), ++i);
              return i > n && ((e = r), (n = i)), e;
            })(t),
            n = 0;
          n < 8;
          n++
        )
          (i && 0 === t[n]) ||
            (i && (i = !1),
            r === n
              ? ((e += n ? ":" : "::"), (i = !0))
              : ((e += t[n].toString(16)), n < 7 && (e += ":")));
        return "[" + e + "]";
      }
      return t;
    },
    j = {},
    W = d({}, j, { " ": 1, '"': 1, "<": 1, ">": 1, "`": 1 }),
    K = d({}, W, { "#": 1, "?": 1, "{": 1, "}": 1 }),
    q = d({}, K, {
      "/": 1,
      ":": 1,
      ";": 1,
      "=": 1,
      "@": 1,
      "[": 1,
      "\\": 1,
      "]": 1,
      "^": 1,
      "|": 1,
    }),
    X = function (t, e) {
      var n = f(t, 0);
      return n > 32 && n < 127 && !h(e, t) ? t : encodeURIComponent(t);
    },
    Y = { ftp: 21, file: null, http: 80, https: 443, ws: 80, wss: 443 },
    $ = function (t) {
      return h(Y, t.scheme);
    },
    Z = function (t) {
      return "" != t.username || "" != t.password;
    },
    J = function (t) {
      return !t.host || t.cannotBeABaseURL || "file" == t.scheme;
    },
    Q = function (t, e) {
      var n;
      return 2 == t.length && P.test(t.charAt(0)) && (":" == (n = t.charAt(1)) || (!e && "|" == n));
    },
    tt = function (t) {
      var e;
      return (
        t.length > 1 &&
        Q(t.slice(0, 2)) &&
        (2 == t.length || "/" === (e = t.charAt(2)) || "\\" === e || "?" === e || "#" === e)
      );
    },
    et = function (t) {
      var e = t.path,
        n = e.length;
      !n || ("file" == t.scheme && 1 == n && Q(e[0], !0)) || e.pop();
    },
    nt = function (t) {
      return "." === t || "%2e" === t.toLowerCase();
    },
    rt = {},
    it = {},
    ot = {},
    st = {},
    at = {},
    lt = {},
    ut = {},
    ct = {},
    ht = {},
    dt = {},
    pt = {},
    ft = {},
    mt = {},
    vt = {},
    gt = {},
    _t = {},
    bt = {},
    yt = {},
    xt = {},
    wt = {},
    St = {},
    Mt = function (t, e, n, i) {
      var o,
        s,
        a,
        l,
        u,
        c = n || rt,
        d = 0,
        f = "",
        m = !1,
        v = !1,
        g = !1;
      for (
        n ||
          ((t.scheme = ""),
          (t.username = ""),
          (t.password = ""),
          (t.host = null),
          (t.port = null),
          (t.path = []),
          (t.query = null),
          (t.fragment = null),
          (t.cannotBeABaseURL = !1),
          (e = e.replace(N, ""))),
          e = e.replace(B, ""),
          o = p(e);
        d <= o.length;

      ) {
        switch (((s = o[d]), c)) {
          case rt:
            if (!s || !P.test(s)) {
              if (n) return E;
              c = ot;
              continue;
            }
            (f += s.toLowerCase()), (c = it);
            break;
          case it:
            if (s && (R.test(s) || "+" == s || "-" == s || "." == s)) f += s.toLowerCase();
            else {
              if (":" != s) {
                if (n) return E;
                (f = ""), (c = ot), (d = 0);
                continue;
              }
              if (
                n &&
                ($(t) != h(Y, f) ||
                  ("file" == f && (Z(t) || null !== t.port)) ||
                  ("file" == t.scheme && !t.host))
              )
                return;
              if (((t.scheme = f), n))
                return void ($(t) && Y[t.scheme] == t.port && (t.port = null));
              (f = ""),
                "file" == t.scheme
                  ? (c = vt)
                  : $(t) && i && i.scheme == t.scheme
                    ? (c = st)
                    : $(t)
                      ? (c = ct)
                      : "/" == o[d + 1]
                        ? ((c = at), d++)
                        : ((t.cannotBeABaseURL = !0), t.path.push(""), (c = xt));
            }
            break;
          case ot:
            if (!i || (i.cannotBeABaseURL && "#" != s)) return E;
            if (i.cannotBeABaseURL && "#" == s) {
              (t.scheme = i.scheme),
                (t.path = i.path.slice()),
                (t.query = i.query),
                (t.fragment = ""),
                (t.cannotBeABaseURL = !0),
                (c = St);
              break;
            }
            c = "file" == i.scheme ? vt : lt;
            continue;
          case st:
            if ("/" != s || "/" != o[d + 1]) {
              c = lt;
              continue;
            }
            (c = ht), d++;
            break;
          case at:
            if ("/" == s) {
              c = dt;
              break;
            }
            c = yt;
            continue;
          case lt:
            if (((t.scheme = i.scheme), s == r))
              (t.username = i.username),
                (t.password = i.password),
                (t.host = i.host),
                (t.port = i.port),
                (t.path = i.path.slice()),
                (t.query = i.query);
            else if ("/" == s || ("\\" == s && $(t))) c = ut;
            else if ("?" == s)
              (t.username = i.username),
                (t.password = i.password),
                (t.host = i.host),
                (t.port = i.port),
                (t.path = i.path.slice()),
                (t.query = ""),
                (c = wt);
            else {
              if ("#" != s) {
                (t.username = i.username),
                  (t.password = i.password),
                  (t.host = i.host),
                  (t.port = i.port),
                  (t.path = i.path.slice()),
                  t.path.pop(),
                  (c = yt);
                continue;
              }
              (t.username = i.username),
                (t.password = i.password),
                (t.host = i.host),
                (t.port = i.port),
                (t.path = i.path.slice()),
                (t.query = i.query),
                (t.fragment = ""),
                (c = St);
            }
            break;
          case ut:
            if (!$(t) || ("/" != s && "\\" != s)) {
              if ("/" != s) {
                (t.username = i.username),
                  (t.password = i.password),
                  (t.host = i.host),
                  (t.port = i.port),
                  (c = yt);
                continue;
              }
              c = dt;
            } else c = ht;
            break;
          case ct:
            if (((c = ht), "/" != s || "/" != f.charAt(d + 1))) continue;
            d++;
            break;
          case ht:
            if ("/" != s && "\\" != s) {
              c = dt;
              continue;
            }
            break;
          case dt:
            if ("@" == s) {
              m && (f = "%40" + f), (m = !0), (a = p(f));
              for (var _ = 0; _ < a.length; _++) {
                var b = a[_];
                if (":" != b || g) {
                  var y = X(b, q);
                  g ? (t.password += y) : (t.username += y);
                } else g = !0;
              }
              f = "";
            } else if (s == r || "/" == s || "?" == s || "#" == s || ("\\" == s && $(t))) {
              if (m && "" == f) return "Invalid authority";
              (d -= p(f).length + 1), (f = ""), (c = pt);
            } else f += s;
            break;
          case pt:
          case ft:
            if (n && "file" == t.scheme) {
              c = _t;
              continue;
            }
            if (":" != s || v) {
              if (s == r || "/" == s || "?" == s || "#" == s || ("\\" == s && $(t))) {
                if ($(t) && "" == f) return A;
                if (n && "" == f && (Z(t) || null !== t.port)) return;
                if ((l = V(t, f))) return l;
                if (((f = ""), (c = bt), n)) return;
                continue;
              }
              "[" == s ? (v = !0) : "]" == s && (v = !1), (f += s);
            } else {
              if ("" == f) return A;
              if ((l = V(t, f))) return l;
              if (((f = ""), (c = mt), n == ft)) return;
            }
            break;
          case mt:
            if (!L.test(s)) {
              if (s == r || "/" == s || "?" == s || "#" == s || ("\\" == s && $(t)) || n) {
                if ("" != f) {
                  var x = parseInt(f, 10);
                  if (x > 65535) return C;
                  (t.port = $(t) && x === Y[t.scheme] ? null : x), (f = "");
                }
                if (n) return;
                c = bt;
                continue;
              }
              return C;
            }
            f += s;
            break;
          case vt:
            if (((t.scheme = "file"), "/" == s || "\\" == s)) c = gt;
            else {
              if (!i || "file" != i.scheme) {
                c = yt;
                continue;
              }
              if (s == r) (t.host = i.host), (t.path = i.path.slice()), (t.query = i.query);
              else if ("?" == s)
                (t.host = i.host), (t.path = i.path.slice()), (t.query = ""), (c = wt);
              else {
                if ("#" != s) {
                  tt(o.slice(d).join("")) || ((t.host = i.host), (t.path = i.path.slice()), et(t)),
                    (c = yt);
                  continue;
                }
                (t.host = i.host),
                  (t.path = i.path.slice()),
                  (t.query = i.query),
                  (t.fragment = ""),
                  (c = St);
              }
            }
            break;
          case gt:
            if ("/" == s || "\\" == s) {
              c = _t;
              break;
            }
            i &&
              "file" == i.scheme &&
              !tt(o.slice(d).join("")) &&
              (Q(i.path[0], !0) ? t.path.push(i.path[0]) : (t.host = i.host)),
              (c = yt);
            continue;
          case _t:
            if (s == r || "/" == s || "\\" == s || "?" == s || "#" == s) {
              if (!n && Q(f)) c = yt;
              else if ("" == f) {
                if (((t.host = ""), n)) return;
                c = bt;
              } else {
                if ((l = V(t, f))) return l;
                if (("localhost" == t.host && (t.host = ""), n)) return;
                (f = ""), (c = bt);
              }
              continue;
            }
            f += s;
            break;
          case bt:
            if ($(t)) {
              if (((c = yt), "/" != s && "\\" != s)) continue;
            } else if (n || "?" != s)
              if (n || "#" != s) {
                if (s != r && ((c = yt), "/" != s)) continue;
              } else (t.fragment = ""), (c = St);
            else (t.query = ""), (c = wt);
            break;
          case yt:
            if (s == r || "/" == s || ("\\" == s && $(t)) || (!n && ("?" == s || "#" == s))) {
              if (
                (".." === (u = (u = f).toLowerCase()) ||
                "%2e." === u ||
                ".%2e" === u ||
                "%2e%2e" === u
                  ? (et(t), "/" == s || ("\\" == s && $(t)) || t.path.push(""))
                  : nt(f)
                    ? "/" == s || ("\\" == s && $(t)) || t.path.push("")
                    : ("file" == t.scheme &&
                        !t.path.length &&
                        Q(f) &&
                        (t.host && (t.host = ""), (f = f.charAt(0) + ":")),
                      t.path.push(f)),
                (f = ""),
                "file" == t.scheme && (s == r || "?" == s || "#" == s))
              )
                for (; t.path.length > 1 && "" === t.path[0]; ) t.path.shift();
              "?" == s ? ((t.query = ""), (c = wt)) : "#" == s && ((t.fragment = ""), (c = St));
            } else f += X(s, K);
            break;
          case xt:
            "?" == s
              ? ((t.query = ""), (c = wt))
              : "#" == s
                ? ((t.fragment = ""), (c = St))
                : s != r && (t.path[0] += X(s, j));
            break;
          case wt:
            n || "#" != s
              ? s != r &&
                ("'" == s && $(t) ? (t.query += "%27") : (t.query += "#" == s ? "%23" : X(s, j)))
              : ((t.fragment = ""), (c = St));
            break;
          case St:
            s != r && (t.fragment += X(s, W));
        }
        d++;
      }
    },
    Tt = function (t) {
      var e,
        n,
        r = c(this, Tt, "URL"),
        i = arguments.length > 1 ? arguments[1] : void 0,
        s = String(t),
        a = w(r, { type: "URL" });
      if (void 0 !== i)
        if (i instanceof Tt) e = S(i);
        else if ((n = Mt((e = {}), String(i)))) throw TypeError(n);
      if ((n = Mt(a, s, null, e))) throw TypeError(n);
      var l = (a.searchParams = new y()),
        u = x(l);
      u.updateSearchParams(a.query),
        (u.updateURL = function () {
          a.query = String(l) || null;
        }),
        o ||
          ((r.href = At.call(r)),
          (r.origin = Ct.call(r)),
          (r.protocol = Pt.call(r)),
          (r.username = Rt.call(r)),
          (r.password = Lt.call(r)),
          (r.host = kt.call(r)),
          (r.hostname = Ot.call(r)),
          (r.port = Dt.call(r)),
          (r.pathname = It.call(r)),
          (r.search = Ut.call(r)),
          (r.searchParams = Ft.call(r)),
          (r.hash = Nt.call(r)));
    },
    Et = Tt.prototype,
    At = function () {
      var t = S(this),
        e = t.scheme,
        n = t.username,
        r = t.password,
        i = t.host,
        o = t.port,
        s = t.path,
        a = t.query,
        l = t.fragment,
        u = e + ":";
      return (
        null !== i
          ? ((u += "//"),
            Z(t) && (u += n + (r ? ":" + r : "") + "@"),
            (u += H(i)),
            null !== o && (u += ":" + o))
          : "file" == e && (u += "//"),
        (u += t.cannotBeABaseURL ? s[0] : s.length ? "/" + s.join("/") : ""),
        null !== a && (u += "?" + a),
        null !== l && (u += "#" + l),
        u
      );
    },
    Ct = function () {
      var t = S(this),
        e = t.scheme,
        n = t.port;
      if ("blob" == e)
        try {
          return new Tt(e.path[0]).origin;
        } catch (t) {
          return "null";
        }
      return "file" != e && $(t) ? e + "://" + H(t.host) + (null !== n ? ":" + n : "") : "null";
    },
    Pt = function () {
      return S(this).scheme + ":";
    },
    Rt = function () {
      return S(this).username;
    },
    Lt = function () {
      return S(this).password;
    },
    kt = function () {
      var t = S(this),
        e = t.host,
        n = t.port;
      return null === e ? "" : null === n ? H(e) : H(e) + ":" + n;
    },
    Ot = function () {
      var t = S(this).host;
      return null === t ? "" : H(t);
    },
    Dt = function () {
      var t = S(this).port;
      return null === t ? "" : String(t);
    },
    It = function () {
      var t = S(this),
        e = t.path;
      return t.cannotBeABaseURL ? e[0] : e.length ? "/" + e.join("/") : "";
    },
    Ut = function () {
      var t = S(this).query;
      return t ? "?" + t : "";
    },
    Ft = function () {
      return S(this).searchParams;
    },
    Nt = function () {
      var t = S(this).fragment;
      return t ? "#" + t : "";
    },
    Bt = function (t, e) {
      return { get: t, set: e, configurable: !0, enumerable: !0 };
    };
  if (
    (o &&
      l(Et, {
        href: Bt(At, function (t) {
          var e = S(this),
            n = String(t),
            r = Mt(e, n);
          if (r) throw TypeError(r);
          x(e.searchParams).updateSearchParams(e.query);
        }),
        origin: Bt(Ct),
        protocol: Bt(Pt, function (t) {
          var e = S(this);
          Mt(e, String(t) + ":", rt);
        }),
        username: Bt(Rt, function (t) {
          var e = S(this),
            n = p(String(t));
          if (!J(e)) {
            e.username = "";
            for (var r = 0; r < n.length; r++) e.username += X(n[r], q);
          }
        }),
        password: Bt(Lt, function (t) {
          var e = S(this),
            n = p(String(t));
          if (!J(e)) {
            e.password = "";
            for (var r = 0; r < n.length; r++) e.password += X(n[r], q);
          }
        }),
        host: Bt(kt, function (t) {
          var e = S(this);
          e.cannotBeABaseURL || Mt(e, String(t), pt);
        }),
        hostname: Bt(Ot, function (t) {
          var e = S(this);
          e.cannotBeABaseURL || Mt(e, String(t), ft);
        }),
        port: Bt(Dt, function (t) {
          var e = S(this);
          J(e) || ("" == (t = String(t)) ? (e.port = null) : Mt(e, t, mt));
        }),
        pathname: Bt(It, function (t) {
          var e = S(this);
          e.cannotBeABaseURL || ((e.path = []), Mt(e, t + "", bt));
        }),
        search: Bt(Ut, function (t) {
          var e = S(this);
          "" == (t = String(t))
            ? (e.query = null)
            : ("?" == t.charAt(0) && (t = t.slice(1)), (e.query = ""), Mt(e, t, wt)),
            x(e.searchParams).updateSearchParams(e.query);
        }),
        searchParams: Bt(Ft),
        hash: Bt(Nt, function (t) {
          var e = S(this);
          "" != (t = String(t))
            ? ("#" == t.charAt(0) && (t = t.slice(1)), (e.fragment = ""), Mt(e, t, St))
            : (e.fragment = null);
        }),
      }),
    u(
      Et,
      "toJSON",
      function () {
        return At.call(this);
      },
      { enumerable: !0 },
    ),
    u(
      Et,
      "toString",
      function () {
        return At.call(this);
      },
      { enumerable: !0 },
    ),
    b)
  ) {
    var Vt = b.createObjectURL,
      zt = b.revokeObjectURL;
    Vt &&
      u(Tt, "createObjectURL", function (t) {
        return Vt.apply(b, arguments);
      }),
      zt &&
        u(Tt, "revokeObjectURL", function (t) {
          return zt.apply(b, arguments);
        });
  }
  v(Tt, "URL"), i({ global: !0, forced: !s, sham: !o }, { URL: Tt });
};
