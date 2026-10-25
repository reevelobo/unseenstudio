// webpack module 7082
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    Z: function () {
      return ae;
    },
  });
  var r,
    i,
    o,
    s,
    a,
    l,
    u,
    c,
    h,
    d,
    p,
    f,
    m,
    v,
    g,
    _,
    b,
    y,
    x,
    w,
    S,
    M,
    T,
    E,
    A,
    C,
    P,
    R = 1,
    L = [],
    k = [],
    O = Date.now,
    D = O(),
    I = 0,
    U = 1,
    F = function (t) {
      return t;
    },
    N = function () {
      return "undefined" != typeof window;
    },
    B = function () {
      return r || (N() && (r = window.gsap) && r.registerPlugin && r);
    },
    V = function (t) {
      return !!~u.indexOf(t);
    },
    z = function (t, e) {
      return ~L.indexOf(t) && L[L.indexOf(t) + 1][e];
    },
    G = function (t, e) {
      var n = e.s,
        r = e.sc,
        i = k.indexOf(t),
        o = r === gt.sc ? 1 : 2;
      return (
        !~i && (i = k.push(t) - 1),
        k[i + o] ||
          (k[i + o] =
            z(t, n) ||
            (V(t)
              ? r
              : function (e) {
                  return arguments.length ? (t[n] = e) : t[n];
                }))
      );
    },
    H = function (t) {
      return (
        z(t, "getBoundingClientRect") ||
        (V(t)
          ? function () {
              return (ne.width = o.innerWidth), (ne.height = o.innerHeight), ne;
            }
          : function () {
              return yt(t);
            })
      );
    },
    j = function (t, e) {
      var n = e.s,
        r = e.d2,
        i = e.d,
        s = e.a;
      return (n = "scroll" + r) && (s = z(t, n))
        ? s() - H(t)()[i]
        : V(t)
          ? Math.max(a[n], l[n]) - (o["inner" + r] || a["client" + r] || l["client" + r])
          : t[n] - t["offset" + r];
    },
    W = function (t, e) {
      for (var n = 0; n < S.length; n += 3)
        (!e || ~e.indexOf(S[n + 1])) && t(S[n], S[n + 1], S[n + 2]);
    },
    K = function (t) {
      return "string" == typeof t;
    },
    q = function (t) {
      return "function" == typeof t;
    },
    X = function (t) {
      return "number" == typeof t;
    },
    Y = function (t) {
      return "object" == typeof t;
    },
    $ = function (t) {
      return q(t) && t();
    },
    Z = function (t, e) {
      return function () {
        var n = $(t),
          r = $(e);
        return function () {
          $(n), $(r);
        };
      };
    },
    J = Math.abs,
    Q = "scrollLeft",
    tt = "scrollTop",
    et = "left",
    nt = "top",
    rt = "right",
    it = "bottom",
    ot = "width",
    st = "height",
    at = "Right",
    lt = "Left",
    ut = "Top",
    ct = "Bottom",
    ht = "padding",
    dt = "margin",
    pt = "Width",
    ft = "Height",
    mt = "px",
    vt = {
      s: Q,
      p: et,
      p2: lt,
      os: rt,
      os2: at,
      d: ot,
      d2: pt,
      a: "x",
      sc: function (t) {
        return arguments.length
          ? o.scrollTo(t, gt.sc())
          : o.pageXOffset || s.scrollLeft || a.scrollLeft || l.scrollLeft || 0;
      },
    },
    gt = {
      s: tt,
      p: nt,
      p2: ut,
      os: it,
      os2: ct,
      d: st,
      d2: ft,
      a: "y",
      op: vt,
      sc: function (t) {
        return arguments.length
          ? o.scrollTo(vt.sc(), t)
          : o.pageYOffset || s.scrollTop || a.scrollTop || l.scrollTop || 0;
      },
    },
    _t = function (t) {
      return o.getComputedStyle(t);
    },
    bt = function (t, e) {
      for (var n in e) n in t || (t[n] = e[n]);
      return t;
    },
    yt = function (t, e) {
      var n =
          e &&
          "matrix(1, 0, 0, 1, 0, 0)" !== _t(t)[b] &&
          r
            .to(t, {
              x: 0,
              y: 0,
              xPercent: 0,
              yPercent: 0,
              rotation: 0,
              rotationX: 0,
              rotationY: 0,
              scale: 1,
              skewX: 0,
              skewY: 0,
            })
            .progress(1),
        i = t.getBoundingClientRect();
      return n && n.progress(0).kill(), i;
    },
    xt = function (t, e) {
      var n = e.d2;
      return t["offset" + n] || t["client" + n] || 0;
    },
    wt = function (t) {
      var e,
        n = [],
        r = t.labels,
        i = t.duration();
      for (e in r) n.push(r[e] / i);
      return n;
    },
    St = function (t, e, n, r) {
      return n.split(",").forEach(function (n) {
        return t(e, n, r);
      });
    },
    Mt = function (t, e, n) {
      return t.addEventListener(e, n, { passive: !0 });
    },
    Tt = function (t, e, n) {
      return t.removeEventListener(e, n);
    },
    Et = {
      startColor: "green",
      endColor: "red",
      indent: 0,
      fontSize: "16px",
      fontWeight: "normal",
    },
    At = { toggleActions: "play", anticipatePin: 0 },
    Ct = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
    Pt = function (t, e) {
      if (K(t)) {
        var n = t.indexOf("="),
          r = ~n ? +(t.charAt(n - 1) + 1) * parseFloat(t.substr(n + 1)) : 0;
        ~n && (t.indexOf("%") > n && (r *= e / 100), (t = t.substr(0, n - 1))),
          (t =
            r +
            (t in Ct
              ? Ct[t] * e
              : ~t.indexOf("%")
                ? (parseFloat(t) * e) / 100
                : parseFloat(t) || 0));
      }
      return t;
    },
    Rt = function (t, e, n, r, i, o, a) {
      var u = i.startColor,
        c = i.endColor,
        h = i.fontSize,
        d = i.indent,
        p = i.fontWeight,
        f = s.createElement("div"),
        m = V(n) || "fixed" === z(n, "pinType"),
        v = -1 !== t.indexOf("scroller"),
        g = m ? l : n,
        _ = -1 !== t.indexOf("start"),
        b = _ ? u : c,
        y =
          "border-color:" +
          b +
          ";font-size:" +
          h +
          ";color:" +
          b +
          ";font-weight:" +
          p +
          ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
      return (
        (y += "position:" + (v && m ? "fixed;" : "absolute;")),
        (v || !m) && (y += (r === gt ? rt : it) + ":" + (o + parseFloat(d)) + "px;"),
        a && (y += "box-sizing:border-box;text-align:left;width:" + a.offsetWidth + "px;"),
        (f._isStart = _),
        f.setAttribute("class", "gsap-marker-" + t),
        (f.style.cssText = y),
        (f.innerText = e || 0 === e ? t + "-" + e : t),
        g.children[0] ? g.insertBefore(f, g.children[0]) : g.appendChild(f),
        (f._offset = f["offset" + r.op.d2]),
        Lt(f, 0, r, _),
        f
      );
    },
    Lt = function (t, e, n, i) {
      var o = { display: "block" },
        s = n[i ? "os2" : "p2"],
        a = n[i ? "p2" : "os2"];
      (t._isFlipped = i),
        (o[n.a + "Percent"] = i ? -100 : 0),
        (o[n.a] = i ? "1px" : 0),
        (o["border" + s + pt] = 1),
        (o["border" + a + pt] = 0),
        (o[n.p] = e + "px"),
        r.set(t, o);
    },
    kt = [],
    Ot = {},
    Dt = function () {
      return d || (d = h(Yt));
    },
    It = function () {
      d || ((d = h(Yt)), I || Gt("scrollStart"), (I = O()));
    },
    Ut = function () {
      return !g && !E && !s.fullscreenElement && c.restart(!0);
    },
    Ft = {},
    Nt = [],
    Bt = [],
    Vt = function (t) {
      var e,
        n = r.ticker.frame,
        s = [],
        a = 0;
      if (P !== n || R) {
        for (Wt(); a < Bt.length; a += 4)
          (e = o.matchMedia(Bt[a]).matches) !== Bt[a + 3] &&
            ((Bt[a + 3] = e), e ? s.push(a) : Wt(1, Bt[a]) || (q(Bt[a + 2]) && Bt[a + 2]()));
        for (jt(), a = 0; a < s.length; a++) (e = s[a]), (C = Bt[e]), (Bt[e + 2] = Bt[e + 1](t));
        (C = 0), i && Kt(0, 1), (P = n), Gt("matchMedia");
      }
    },
    zt = function t() {
      return Tt(ae, "scrollEnd", t) || Kt(!0);
    },
    Gt = function (t) {
      return (
        (Ft[t] &&
          Ft[t].map(function (t) {
            return t();
          })) ||
        Nt
      );
    },
    Ht = [],
    jt = function (t) {
      for (var e = 0; e < Ht.length; e += 4)
        (t && Ht[e + 3] !== t) || ((Ht[e].style.cssText = Ht[e + 1]), (Ht[e + 2].uncache = 1));
    },
    Wt = function (t, e) {
      var n;
      for (y = 0; y < kt.length; y++)
        (n = kt[y]),
          (e && n.media !== e) ||
            (t ? n.kill(1) : (n.scroll.rec || (n.scroll.rec = n.scroll()), n.revert()));
      jt(e), e || Gt("revert");
    },
    Kt = function (t, e) {
      if (!I || t) {
        var n = Gt("refreshInit");
        for (M && ae.sort(), e || Wt(), y = 0; y < kt.length; y++) kt[y].refresh();
        for (
          n.forEach(function (t) {
            return t && t.render && t.render(-1);
          }),
            y = kt.length;
          y--;

        )
          kt[y].scroll.rec = 0;
        c.pause(), Gt("refresh");
      } else Mt(ae, "scrollEnd", zt);
    },
    qt = 0,
    Xt = 1,
    Yt = function () {
      var t = kt.length,
        e = O(),
        n = e - D >= 50,
        r = t && kt[0].scroll();
      if (
        ((Xt = qt > r ? -1 : 1),
        (qt = r),
        n && (I && !_ && e - I > 200 && ((I = 0), Gt("scrollEnd")), (m = D), (D = e)),
        Xt < 0)
      ) {
        for (y = t; y--; ) kt[y] && kt[y].update(0, n);
        Xt = 1;
      } else for (y = 0; y < t; y++) kt[y] && kt[y].update(0, n);
      d = 0;
    },
    $t = [
      et,
      nt,
      it,
      rt,
      "marginBottom",
      "marginRight",
      "marginTop",
      "marginLeft",
      "display",
      "flexShrink",
      "float",
      "zIndex",
    ],
    Zt = $t.concat([
      ot,
      st,
      "boxSizing",
      "maxWidth",
      "maxHeight",
      "position",
      dt,
      ht,
      "paddingTop",
      "paddingRight",
      "paddingBottom",
      "paddingLeft",
    ]),
    Jt = function (t, e, n, r) {
      if (t.parentNode !== e) {
        for (var i, o = $t.length, s = e.style, a = t.style; o--; ) s[(i = $t[o])] = n[i];
        (s.position = "absolute" === n.position ? "absolute" : "relative"),
          "inline" === n.display && (s.display = "inline-block"),
          (a.bottom = a.right = "auto"),
          (s.overflow = "visible"),
          (s.boxSizing = "border-box"),
          (s.width = xt(t, vt) + mt),
          (s.height = xt(t, gt) + mt),
          (s.padding = a.margin = a.top = a.left = "0"),
          te(r),
          (a.width = a.maxWidth = n.width),
          (a.height = a.maxHeight = n.height),
          (a.padding = n.padding),
          t.parentNode.insertBefore(e, t),
          e.appendChild(t);
      }
    },
    Qt = /([A-Z])/g,
    te = function (t) {
      if (t) {
        var e,
          n,
          i = t.t.style,
          o = t.length,
          s = 0;
        for ((t.t._gsap || r.core.getCache(t.t)).uncache = 1; s < o; s += 2)
          (n = t[s + 1]),
            (e = t[s]),
            n ? (i[e] = n) : i[e] && i.removeProperty(e.replace(Qt, "-$1").toLowerCase());
      }
    },
    ee = function (t) {
      for (var e = Zt.length, n = t.style, r = [], i = 0; i < e; i++) r.push(Zt[i], n[Zt[i]]);
      return (r.t = t), r;
    },
    ne = { left: 0, top: 0 },
    re = function (t, e, n, r, i, o, s, u, c, h, d, f) {
      if (
        (q(t) && (t = t(u)),
        K(t) &&
          "max" === t.substr(0, 3) &&
          (t = f + ("=" === t.charAt(4) ? Pt("0" + t.substr(3), n) : 0)),
        X(t))
      )
        s && Lt(s, n, r, !0);
      else {
        q(e) && (e = e(u));
        var m,
          v,
          g,
          _ = p(e)[0] || l,
          b = yt(_) || {},
          y = t.split(" ");
        (b && (b.left || b.top)) ||
          "none" !== _t(_).display ||
          ((g = _.style.display),
          (_.style.display = "block"),
          (b = yt(_)),
          g ? (_.style.display = g) : _.style.removeProperty("display")),
          (m = Pt(y[0], b[r.d])),
          (v = Pt(y[1] || "0", n)),
          (t = b[r.p] - c[r.p] - h + m + i - v),
          s && Lt(s, v, r, n - v < 20 || (s._isStart && v > 20)),
          (n -= n - v);
      }
      if (o) {
        var x = t + n,
          w = o._isStart;
        (f = "scroll" + r.d2),
          Lt(
            o,
            x,
            r,
            (w && x > 20) || (!w && (d ? Math.max(l[f], a[f]) : o.parentNode[f]) <= x + 1),
          ),
          d && ((c = yt(s)), d && (o.style[r.op.p] = c[r.op.p] - r.op.m - o._offset + mt));
      }
      return Math.round(t);
    },
    ie = /(?:webkit|moz|length|cssText|inset)/i,
    oe = function (t, e, n, i) {
      if (t.parentNode !== e) {
        var o,
          s,
          a = t.style;
        if (e === l) {
          for (o in ((t._stOrig = a.cssText), (s = _t(t))))
            +o || ie.test(o) || !s[o] || "string" != typeof a[o] || "0" === o || (a[o] = s[o]);
          (a.top = n), (a.left = i);
        } else a.cssText = t._stOrig;
        (r.core.getCache(t).uncache = 1), e.appendChild(t);
      }
    },
    se = function (t, e) {
      var n,
        i,
        o = G(t, e),
        s = "_scroll" + e.p2,
        a = function e(a, l, u, c, h) {
          var d = e.tween,
            p = l.onComplete,
            f = {};
          return (
            d && d.kill(),
            (n = Math.round(u)),
            (l[s] = a),
            (l.modifiers = f),
            (f[s] = function (t) {
              return (
                (t = Math.round(o())) !== n && t !== i && Math.abs(t - n) > 2
                  ? (d.kill(), (e.tween = 0))
                  : (t = u + c * d.ratio + h * d.ratio * d.ratio),
                (i = n),
                (n = Math.round(t))
              );
            }),
            (l.onComplete = function () {
              (e.tween = 0), p && p.call(d);
            }),
            (d = e.tween = r.to(t, l))
          );
        };
      return (
        (t[s] = o),
        t.addEventListener("mousewheel", function () {
          return a.tween && a.tween.kill() && (a.tween = 0);
        }),
        a
      );
    };
  vt.op = gt;
  var ae = (function () {
    function t(e, n) {
      i || t.register(r) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
        this.init(e, n);
    }
    return (
      (t.prototype.init = function (e, n) {
        if (((this.progress = this.start = 0), this.vars && this.kill(1), U)) {
          var i,
            u,
            c,
            h,
            d,
            v,
            b,
            x,
            w,
            S,
            E,
            P,
            k,
            D,
            N,
            B,
            W,
            $,
            Z,
            Q,
            tt,
            et,
            nt,
            rt,
            it,
            ot,
            st,
            at,
            lt,
            ut,
            ct,
            ft,
            St,
            Ct,
            Lt,
            Dt,
            Ft,
            Nt,
            Bt,
            Vt = (e = bt(K(e) || X(e) || e.nodeType ? { trigger: e } : e, At)).horizontal ? vt : gt,
            Gt = e,
            Ht = Gt.onUpdate,
            jt = Gt.toggleClass,
            Wt = Gt.id,
            Kt = Gt.onToggle,
            qt = Gt.onRefresh,
            Yt = Gt.scrub,
            $t = Gt.trigger,
            Zt = Gt.pin,
            Qt = Gt.pinSpacing,
            ie = Gt.invalidateOnRefresh,
            ae = Gt.anticipatePin,
            le = Gt.onScrubComplete,
            ue = Gt.onSnapComplete,
            ce = Gt.once,
            he = Gt.snap,
            de = Gt.pinReparent,
            pe = !Yt && 0 !== Yt,
            fe = p(e.scroller || o)[0],
            me = r.core.getCache(fe),
            ve = V(fe),
            ge = "pinType" in e ? "fixed" === e.pinType : ve || "fixed" === z(fe, "pinType"),
            _e = [e.onEnter, e.onLeave, e.onEnterBack, e.onLeaveBack],
            be = pe && e.toggleActions.split(" "),
            ye = "markers" in e ? e.markers : At.markers,
            xe = ve ? 0 : parseFloat(_t(fe)["border" + Vt.p2 + pt]) || 0,
            we = this,
            Se =
              e.onRefreshInit &&
              function () {
                return e.onRefreshInit(we);
              },
            Me = (function (t, e, n) {
              var r = n.d,
                i = n.d2,
                s = n.a;
              return (s = z(t, "getBoundingClientRect"))
                ? function () {
                    return s()[r];
                  }
                : function () {
                    return (e ? o["inner" + i] : t["client" + i]) || 0;
                  };
            })(fe, ve, Vt),
            Te = (function (t, e) {
              return !e || ~L.indexOf(t)
                ? H(t)
                : function () {
                    return ne;
                  };
            })(fe, ve);
          (we.media = C),
            (ae *= 45),
            kt.push(we),
            (we.scroller = fe),
            (we.scroll = G(fe, Vt)),
            (d = we.scroll()),
            (we.vars = e),
            (n = n || e.animation),
            "refreshPriority" in e && (M = 1),
            (me.tweenScroll = me.tweenScroll || { top: se(fe, gt), left: se(fe, vt) }),
            (we.tweenTo = i = me.tweenScroll[Vt.p]),
            n &&
              ((n.vars.lazy = !1),
              n._initted ||
                (!1 !== n.vars.immediateRender && !1 !== e.immediateRender && n.render(0, !0, !0)),
              (we.animation = n.pause()),
              (n.scrollTrigger = we),
              (ft = X(Yt) && Yt) &&
                (ct = r.to(n, {
                  ease: "power3",
                  duration: ft,
                  onComplete: function () {
                    return le && le(we);
                  },
                })),
              (lt = 0),
              Wt || (Wt = n.vars.id)),
            he &&
              (Y(he) || (he = { snapTo: he }),
              "scrollBehavior" in l.style && r.set(ve ? [l, a] : fe, { scrollBehavior: "auto" }),
              (c = q(he.snapTo)
                ? he.snapTo
                : "labels" === he.snapTo
                  ? (function (t) {
                      return function (e) {
                        return r.utils.snap(wt(t), e);
                      };
                    })(n)
                  : "labelsDirectional" === he.snapTo
                    ? ((Nt = n),
                      function (t, e) {
                        var n,
                          r = wt(Nt);
                        if (
                          (r.sort(function (t, e) {
                            return t - e;
                          }),
                          e.direction > 0)
                        ) {
                          for (n = 0; n < r.length; n++) if (r[n] >= t) return r[n];
                          return r.pop();
                        }
                        for (n = r.length; n--; ) if (r[n] <= t) return r[n];
                        return r[0];
                      })
                    : r.utils.snap(he.snapTo)),
              (St = he.duration || { min: 0.1, max: 2 }),
              (St = Y(St) ? f(St.min, St.max) : f(St, St)),
              (Ct = r
                .delayedCall(he.delay || ft / 2 || 0.1, function () {
                  if (Math.abs(we.getVelocity()) < 10 && !_) {
                    var t = n && !pe ? n.totalProgress() : we.progress,
                      e = ((t - ut) / (O() - m)) * 1e3 || 0,
                      r = (J(e / 2) * e) / 0.185,
                      o = t + r,
                      s = f(0, 1, c(o, we)),
                      a = we.scroll(),
                      l = Math.round(b + s * D),
                      u = i.tween;
                    if (a <= x && a >= b && l !== a) {
                      if (u && !u._initted && u.data <= Math.abs(l - a)) return;
                      i(
                        l,
                        {
                          duration: St(J((0.185 * Math.max(J(o - t), J(s - t))) / e / 0.05 || 0)),
                          ease: he.ease || "power3",
                          data: Math.abs(l - a),
                          onComplete: function () {
                            (lt = ut = n && !pe ? n.totalProgress() : we.progress), ue && ue(we);
                          },
                        },
                        a,
                        r * D,
                        l - a - r * D,
                      );
                    }
                  } else we.isActive && Ct.restart(!0);
                })
                .pause())),
            Wt && (Ot[Wt] = we),
            ($t = we.trigger = p($t || Zt)[0]),
            (Zt = !0 === Zt ? $t : p(Zt)[0]),
            K(jt) && (jt = { targets: $t, className: jt }),
            Zt &&
              (!1 === Qt ||
                Qt === dt ||
                (Qt = !(!Qt && "flex" === _t(Zt.parentNode).display) && ht),
              (we.pin = Zt),
              !1 !== e.force3D && r.set(Zt, { force3D: !0 }),
              (u = r.core.getCache(Zt)).spacer
                ? (N = u.pinState)
                : ((u.spacer = $ = s.createElement("div")),
                  $.setAttribute("class", "pin-spacer" + (Wt ? " pin-spacer-" + Wt : "")),
                  (u.pinState = N = ee(Zt))),
              (we.spacer = $ = u.spacer),
              (at = _t(Zt)),
              (rt = at[Qt + Vt.os2]),
              (Q = r.getProperty(Zt)),
              (tt = r.quickSetter(Zt, Vt.a, mt)),
              Jt(Zt, $, at),
              (W = ee(Zt))),
            ye &&
              ((k = Y(ye) ? bt(ye, Et) : Et),
              (E = Rt("scroller-start", Wt, fe, Vt, k, 0)),
              (P = Rt("scroller-end", Wt, fe, Vt, k, 0, E)),
              (Z = E["offset" + Vt.op.d2]),
              (w = Rt("start", Wt, fe, Vt, k, Z)),
              (S = Rt("end", Wt, fe, Vt, k, Z)),
              ge ||
                (((Bt = ve ? l : fe).style.position =
                  "absolute" === _t(Bt).position ? "absolute" : "relative"),
                r.set([E, P], { force3D: !0 }),
                (ot = r.quickSetter(E, Vt.a, mt)),
                (st = r.quickSetter(P, Vt.a, mt)))),
            (we.revert = function (t) {
              var e = !1 !== t || !we.enabled,
                r = g;
              e !== h &&
                (e &&
                  ((Dt = Math.max(we.scroll(), we.scroll.rec || 0)),
                  (Lt = we.progress),
                  (Ft = n && n.progress())),
                w &&
                  [w, S, E, P].forEach(function (t) {
                    return (t.style.display = e ? "none" : "block");
                  }),
                e && (g = 1),
                we.update(e),
                (g = r),
                Zt &&
                  (e
                    ? (function (t, e, n) {
                        if ((te(n), t.parentNode === e)) {
                          var r = e.parentNode;
                          r && (r.insertBefore(t, e), r.removeChild(e));
                        }
                      })(Zt, $, N)
                    : (!de || !we.isActive) && Jt(Zt, $, _t(Zt), it)),
                (h = e));
            }),
            (we.refresh = function (i) {
              if (!g && we.enabled)
                if (Zt && i && I) Mt(t, "scrollEnd", zt);
                else {
                  (g = 1),
                    ct && ct.pause(),
                    ie && n && n.progress(0).invalidate(),
                    h || we.revert();
                  for (
                    var o,
                      s,
                      a,
                      u,
                      c,
                      p,
                      f,
                      m,
                      _,
                      y = Me(),
                      M = Te(),
                      A = j(fe, Vt),
                      C = 0,
                      R = 0,
                      L = e.end,
                      k = e.endTrigger || $t,
                      O = e.start || (0 !== e.start && $t ? (Zt ? "0 0" : "0 100%") : 0),
                      U = ($t && Math.max(0, kt.indexOf(we))) || 0,
                      F = U;
                    F--;

                  )
                    (f = kt[F].pin) && (f === $t || f === Zt) && kt[F].revert();
                  for (
                    b = re(O, $t, y, Vt, we.scroll(), w, E, we, M, xe, ge, A) || (Zt ? -0.001 : 0),
                      q(L) && (L = L(we)),
                      K(L) &&
                        !L.indexOf("+=") &&
                        (~L.indexOf(" ")
                          ? (L = (K(O) ? O.split(" ")[0] : "") + L)
                          : ((C = Pt(L.substr(2), y)), (L = K(O) ? O : b + C), (k = $t))),
                      x =
                        Math.max(
                          b,
                          re(
                            L || (k ? "100% 0" : A),
                            k,
                            y,
                            Vt,
                            we.scroll() + C,
                            S,
                            P,
                            we,
                            M,
                            xe,
                            ge,
                            A,
                          ),
                        ) || -0.001,
                      D = x - b || ((b -= 0.01) && 0.001),
                      C = 0,
                      F = U;
                    F--;

                  )
                    (f = (p = kt[F]).pin) &&
                      p.start - p._pinPush < b &&
                      ((o = p.end - p.start), f === $t && (C += o), f === Zt && (R += o));
                  if (
                    ((b += C),
                    (x += C),
                    (we._pinPush = R),
                    w && C && (((o = {})[Vt.a] = "+=" + C), r.set([w, S], o)),
                    Zt)
                  )
                    (o = _t(Zt)),
                      (u = Vt === gt),
                      (a = we.scroll()),
                      (et = parseFloat(Q(Vt.a)) + R),
                      !A && x > 1 && ((ve ? l : fe).style["overflow-" + Vt.a] = "scroll"),
                      Jt(Zt, $, o),
                      (W = ee(Zt)),
                      (s = yt(Zt, !0)),
                      (m = ge && G(fe, u ? vt : gt)()),
                      Qt &&
                        (((it = [Qt + Vt.os2, D + R + mt]).t = $),
                        (F = Qt === ht ? xt(Zt, Vt) + D + R : 0) && it.push(Vt.d, F + mt),
                        te(it),
                        ge && we.scroll(Dt)),
                      ge &&
                        (((c = {
                          top: s.top + (u ? a - b : m) + mt,
                          left: s.left + (u ? m : a - b) + mt,
                          boxSizing: "border-box",
                          position: "fixed",
                        }).width = c.maxWidth =
                          Math.ceil(s.width) + mt),
                        (c.height = c.maxHeight = Math.ceil(s.height) + mt),
                        (c.margin =
                          c.marginTop =
                          c.marginRight =
                          c.marginBottom =
                          c.marginLeft =
                            "0"),
                        (c.padding = o.padding),
                        (c.paddingTop = o.paddingTop),
                        (c.paddingRight = o.paddingRight),
                        (c.paddingBottom = o.paddingBottom),
                        (c.paddingLeft = o.paddingLeft),
                        (B = (function (t, e, n) {
                          for (var r, i = [], o = t.length, s = n ? 8 : 0; s < o; s += 2)
                            (r = t[s]), i.push(r, r in e ? e[r] : t[s + 1]);
                          return (i.t = t.t), i;
                        })(N, c, de))),
                      n
                        ? ((_ = n._initted),
                          T(1),
                          n.progress(1, !0),
                          (nt = Q(Vt.a) - et + D + R),
                          D !== nt && B.splice(B.length - 2, 2),
                          n.progress(0, !0),
                          _ || n.invalidate(),
                          T(0))
                        : (nt = D);
                  else if ($t && we.scroll())
                    for (s = $t.parentNode; s && s !== l; )
                      s._pinOffset && ((b -= s._pinOffset), (x -= s._pinOffset)),
                        (s = s.parentNode);
                  for (F = 0; F < U; F++)
                    (p = kt[F].pin) && (p === $t || p === Zt) && kt[F].revert(!1);
                  (we.start = b),
                    (we.end = x),
                    (d = v = we.scroll()) < Dt && we.scroll(Dt),
                    we.revert(!1),
                    (g = 0),
                    n && pe && n._initted && n.progress(Ft, !0).render(n.time(), !0, !0),
                    Lt !== we.progress &&
                      (ct && n.totalProgress(Lt, !0), (we.progress = Lt), we.update()),
                    Zt && Qt && ($._pinOffset = Math.round(we.progress * nt)),
                    qt && qt(we);
                }
            }),
            (we.getVelocity = function () {
              return ((we.scroll() - v) / (O() - m)) * 1e3 || 0;
            }),
            (we.update = function (t, e) {
              var r,
                o,
                s,
                a,
                u,
                c = we.scroll(),
                h = t ? 0 : (c - b) / D,
                f = h < 0 ? 0 : h > 1 ? 1 : h || 0,
                _ = we.progress;
              if (
                (e &&
                  ((v = d), (d = c), he && ((ut = lt), (lt = n && !pe ? n.totalProgress() : f))),
                ae && !f && Zt && !g && !R && I && b < c + ((c - v) / (O() - m)) * ae && (f = 1e-4),
                f !== _ && we.enabled)
              ) {
                if (
                  ((a = (u = (r = we.isActive = !!f && f < 1) !== (!!_ && _ < 1)) || !!f != !!_),
                  (we.direction = f > _ ? 1 : -1),
                  (we.progress = f),
                  pe ||
                    (!ct || g || R
                      ? n && n.totalProgress(f, !!g)
                      : ((ct.vars.totalProgress = f), ct.invalidate().restart())),
                  Zt)
                )
                  if ((t && Qt && ($.style[Qt + Vt.os2] = rt), ge)) {
                    if (a) {
                      if (((s = !t && f > _ && x + 1 > c && c + 1 >= j(fe, Vt)), de))
                        if (t || (!r && !s)) oe(Zt, $);
                        else {
                          var y = yt(Zt, !0),
                            w = c - b;
                          oe(
                            Zt,
                            l,
                            y.top + (Vt === gt ? w : 0) + mt,
                            y.left + (Vt === gt ? 0 : w) + mt,
                          );
                        }
                      te(r || s ? B : W),
                        (nt !== D && f < 1 && r) || tt(et + (1 !== f || s ? 0 : nt));
                    }
                  } else tt(et + nt * f);
                he && !i.tween && !g && !R && Ct.restart(!0),
                  jt &&
                    (u || (ce && f && (f < 1 || !A))) &&
                    p(jt.targets).forEach(function (t) {
                      return t.classList[r || ce ? "add" : "remove"](jt.className);
                    }),
                  Ht && !pe && !t && Ht(we),
                  a && !g
                    ? ((o = f && !_ ? 0 : 1 === f ? 1 : 1 === _ ? 2 : 3),
                      pe &&
                        ((s = (!u && "none" !== be[o + 1] && be[o + 1]) || be[o]),
                        n &&
                          ("complete" === s || "reset" === s || s in n) &&
                          ("complete" === s
                            ? n.pause().totalProgress(1)
                            : "reset" === s
                              ? n.restart(!0).pause()
                              : n[s]()),
                        Ht && Ht(we)),
                      (!u && A) ||
                        (Kt && u && Kt(we),
                        _e[o] && _e[o](we),
                        ce && (1 === f ? we.kill(!1, 1) : (_e[o] = 0)),
                        u || (_e[(o = 1 === f ? 1 : 3)] && _e[o](we))))
                    : pe && Ht && !g && Ht(we);
              }
              st && (ot(c + (E._isFlipped ? 1 : 0)), st(c));
            }),
            (we.enable = function () {
              we.enabled ||
                ((we.enabled = !0),
                Mt(fe, "resize", Ut),
                Mt(fe, "scroll", It),
                Se && Mt(t, "refreshInit", Se),
                n && n.add
                  ? r.delayedCall(0.01, function () {
                      return b || x || we.refresh();
                    }) &&
                    (D = 0.01) &&
                    (b = x = 0)
                  : we.refresh());
            }),
            (we.disable = function (e, n) {
              if (
                we.enabled &&
                (!1 !== e && we.revert(),
                (we.enabled = we.isActive = !1),
                n || (ct && ct.pause()),
                (Dt = 0),
                u && (u.uncache = 1),
                Se && Tt(t, "refreshInit", Se),
                Ct && (Ct.pause(), i.tween && i.tween.kill() && (i.tween = 0)),
                !ve)
              ) {
                for (var r = kt.length; r--; ) if (kt[r].scroller === fe && kt[r] !== we) return;
                Tt(fe, "resize", Ut), Tt(fe, "scroll", It);
              }
            }),
            (we.kill = function (t, e) {
              we.disable(t, e), Wt && delete Ot[Wt];
              var r = kt.indexOf(we);
              kt.splice(r, 1),
                r === y && Xt > 0 && y--,
                n && ((n.scrollTrigger = null), t && n.render(-1), e || n.kill()),
                w &&
                  [w, S, E, P].forEach(function (t) {
                    return t.parentNode.removeChild(t);
                  }),
                Zt &&
                  (u && (u.uncache = 1),
                  (r = 0),
                  kt.forEach(function (t) {
                    return t.pin === Zt && r++;
                  }),
                  r || (u.spacer = 0));
            }),
            we.enable();
        } else this.update = this.refresh = this.kill = F;
      }),
      (t.register = function (e) {
        if (
          !i &&
          ((r = e || B()),
          N() &&
            window.document &&
            ((o = window), (s = document), (a = s.documentElement), (l = s.body)),
          r &&
            ((p = r.utils.toArray),
            (f = r.utils.clamp),
            (T = r.core.suppressOverwrites || F),
            r.core.globals("ScrollTrigger", t),
            l))
        ) {
          (h =
            o.requestAnimationFrame ||
            function (t) {
              return setTimeout(t, 16);
            }),
            Mt(o, "mousewheel", It),
            (u = [o, s, a, l]),
            Mt(s, "scroll", It);
          var n,
            d = l.style,
            m = d.borderTop;
          (d.borderTop = "1px solid #000"),
            (n = yt(l)),
            (gt.m = Math.round(n.top + gt.sc()) || 0),
            (vt.m = Math.round(n.left + vt.sc()) || 0),
            m ? (d.borderTop = m) : d.removeProperty("border-top"),
            (v = setInterval(Dt, 200)),
            r.delayedCall(0.5, function () {
              return (R = 0);
            }),
            Mt(s, "touchcancel", F),
            Mt(l, "touchstart", F),
            St(Mt, s, "pointerdown,touchstart,mousedown", function () {
              return (_ = 1);
            }),
            St(Mt, s, "pointerup,touchend,mouseup", function () {
              return (_ = 0);
            }),
            (b = r.utils.checkPrefix("transform")),
            Zt.push(b),
            (i = O()),
            (c = r.delayedCall(0.2, Kt).pause()),
            (S = [
              s,
              "visibilitychange",
              function () {
                var t = o.innerWidth,
                  e = o.innerHeight;
                s.hidden ? ((x = t), (w = e)) : (x === t && w === e) || Ut();
              },
              s,
              "DOMContentLoaded",
              Kt,
              o,
              "load",
              function () {
                return I || Kt();
              },
              o,
              "resize",
              Ut,
            ]),
            W(Mt);
        }
        return i;
      }),
      (t.defaults = function (t) {
        for (var e in t) At[e] = t[e];
      }),
      (t.kill = function () {
        (U = 0),
          kt.slice(0).forEach(function (t) {
            return t.kill(1);
          });
      }),
      (t.config = function (t) {
        "limitCallbacks" in t && (A = !!t.limitCallbacks);
        var e = t.syncInterval;
        (e && clearInterval(v)) || ((v = e) && setInterval(Dt, e)),
          "autoRefreshEvents" in t &&
            (W(Tt) || W(Mt, t.autoRefreshEvents || "none"),
            (E = -1 === (t.autoRefreshEvents + "").indexOf("resize")));
      }),
      (t.scrollerProxy = function (t, e) {
        var n = p(t)[0],
          r = k.indexOf(n),
          i = V(n);
        ~r && k.splice(r, i ? 6 : 2), i ? L.unshift(o, e, l, e, a, e) : L.unshift(n, e);
      }),
      (t.matchMedia = function (t) {
        var e, n, r, i, s;
        for (n in t)
          (r = Bt.indexOf(n)),
            (i = t[n]),
            (C = n),
            "all" === n
              ? i()
              : (e = o.matchMedia(n)) &&
                (e.matches && (s = i()),
                ~r
                  ? ((Bt[r + 1] = Z(Bt[r + 1], i)), (Bt[r + 2] = Z(Bt[r + 2], s)))
                  : ((r = Bt.length),
                    Bt.push(n, i, s),
                    e.addListener ? e.addListener(Vt) : e.addEventListener("change", Vt)),
                (Bt[r + 3] = e.matches)),
            (C = 0);
        return Bt;
      }),
      (t.clearMatchMedia = function (t) {
        t || (Bt.length = 0), (t = Bt.indexOf(t)) >= 0 && Bt.splice(t, 4);
      }),
      t
    );
  })();
  (ae.version = "3.6.0"),
    (ae.saveStyles = function (t) {
      return t
        ? p(t).forEach(function (t) {
            if (t && t.style) {
              var e = Ht.indexOf(t);
              e >= 0 && Ht.splice(e, 4), Ht.push(t, t.style.cssText, r.core.getCache(t), C);
            }
          })
        : Ht;
    }),
    (ae.revert = function (t, e) {
      return Wt(!t, e);
    }),
    (ae.create = function (t, e) {
      return new ae(t, e);
    }),
    (ae.refresh = function (t) {
      return t ? Ut() : Kt(!0);
    }),
    (ae.update = Yt),
    (ae.maxScroll = function (t, e) {
      return j(t, e ? vt : gt);
    }),
    (ae.getScrollFunc = function (t, e) {
      return G(p(t)[0], e ? vt : gt);
    }),
    (ae.getById = function (t) {
      return Ot[t];
    }),
    (ae.getAll = function () {
      return kt.slice(0);
    }),
    (ae.isScrolling = function () {
      return !!I;
    }),
    (ae.addEventListener = function (t, e) {
      var n = Ft[t] || (Ft[t] = []);
      ~n.indexOf(e) || n.push(e);
    }),
    (ae.removeEventListener = function (t, e) {
      var n = Ft[t],
        r = n && n.indexOf(e);
      r >= 0 && n.splice(r, 1);
    }),
    (ae.batch = function (t, e) {
      var n,
        i = [],
        o = {},
        s = e.interval || 0.016,
        a = e.batchMax || 1e9,
        l = function (t, e) {
          var n = [],
            i = [],
            o = r
              .delayedCall(s, function () {
                e(n, i), (n = []), (i = []);
              })
              .pause();
          return function (t) {
            n.length || o.restart(!0), n.push(t.trigger), i.push(t), a <= n.length && o.progress(1);
          };
        };
      for (n in e)
        o[n] = "on" === n.substr(0, 2) && q(e[n]) && "onRefreshInit" !== n ? l(0, e[n]) : e[n];
      return (
        q(a) &&
          ((a = a()),
          Mt(ae, "refresh", function () {
            return (a = e.batchMax());
          })),
        p(t).forEach(function (t) {
          var e = {};
          for (n in o) e[n] = o[n];
          (e.trigger = t), i.push(ae.create(e));
        }),
        i
      );
    }),
    (ae.sort = function (t) {
      return kt.sort(
        t ||
          function (t, e) {
            return (
              -1e6 * (t.vars.refreshPriority || 0) +
              t.start -
              (e.start + -1e6 * (e.vars.refreshPriority || 0))
            );
          },
      );
    }),
    B() && r.registerPlugin(ae);
};
