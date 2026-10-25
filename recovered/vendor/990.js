// webpack module 990
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    ZP: function () {
      return bt;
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
    h = n(5317),
    d = {},
    p = 180 / Math.PI,
    f = Math.PI / 180,
    m = Math.atan2,
    v = /([A-Z])/g,
    g = /(?:left|right|width|margin|padding|x)/i,
    _ = /[\s,\(]\S/,
    b = { autoAlpha: "opacity,visibility", scale: "scaleX,scaleY", alpha: "opacity" },
    y = function (t, e) {
      return e.set(e.t, e.p, Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u, e);
    },
    x = function (t, e) {
      return e.set(e.t, e.p, 1 === t ? e.e : Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u, e);
    },
    w = function (t, e) {
      return e.set(e.t, e.p, t ? Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u : e.b, e);
    },
    S = function (t, e) {
      var n = e.s + e.c * t;
      e.set(e.t, e.p, ~~(n + (n < 0 ? -0.5 : 0.5)) + e.u, e);
    },
    M = function (t, e) {
      return e.set(e.t, e.p, t ? e.e : e.b, e);
    },
    T = function (t, e) {
      return e.set(e.t, e.p, 1 !== t ? e.b : e.e, e);
    },
    E = function (t, e, n) {
      return (t.style[e] = n);
    },
    A = function (t, e, n) {
      return t.style.setProperty(e, n);
    },
    C = function (t, e, n) {
      return (t._gsap[e] = n);
    },
    P = function (t, e, n) {
      return (t._gsap.scaleX = t._gsap.scaleY = n);
    },
    R = function (t, e, n, r, i) {
      var o = t._gsap;
      (o.scaleX = o.scaleY = n), o.renderTransform(i, o);
    },
    L = function (t, e, n, r, i) {
      var o = t._gsap;
      (o[e] = n), o.renderTransform(i, o);
    },
    k = "transform",
    O = k + "Origin",
    D = function (t, e) {
      var n = i.createElementNS
        ? i.createElementNS((e || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), t)
        : i.createElement(t);
      return n.style ? n : i.createElement(t);
    },
    I = function t(e, n, r) {
      var i = getComputedStyle(e);
      return (
        i[n] ||
        i.getPropertyValue(n.replace(v, "-$1").toLowerCase()) ||
        i.getPropertyValue(n) ||
        (!r && t(e, F(n) || n, 1)) ||
        ""
      );
    },
    U = "O,Moz,ms,Ms,Webkit".split(","),
    F = function (t, e, n) {
      var r = (e || a).style,
        i = 5;
      if (t in r && !n) return t;
      for (t = t.charAt(0).toUpperCase() + t.substr(1); i-- && !(U[i] + t in r); );
      return i < 0 ? null : (3 === i ? "ms" : i >= 0 ? U[i] : "") + t;
    },
    N = function () {
      "undefined" != typeof window &&
        window.document &&
        ((r = window),
        (i = r.document),
        (o = i.documentElement),
        (a = D("div") || { style: {} }),
        (l = D("div")),
        (k = F(k)),
        (O = k + "Origin"),
        (a.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0"),
        (c = !!F("perspective")),
        (s = 1));
    },
    B = function t(e) {
      var n,
        r = D(
          "svg",
          (this.ownerSVGElement && this.ownerSVGElement.getAttribute("xmlns")) ||
            "http://www.w3.org/2000/svg",
        ),
        i = this.parentNode,
        s = this.nextSibling,
        a = this.style.cssText;
      if ((o.appendChild(r), r.appendChild(this), (this.style.display = "block"), e))
        try {
          (n = this.getBBox()), (this._gsapBBox = this.getBBox), (this.getBBox = t);
        } catch (t) {}
      else this._gsapBBox && (n = this._gsapBBox());
      return (
        i && (s ? i.insertBefore(this, s) : i.appendChild(this)),
        o.removeChild(r),
        (this.style.cssText = a),
        n
      );
    },
    V = function (t, e) {
      for (var n = e.length; n--; ) if (t.hasAttribute(e[n])) return t.getAttribute(e[n]);
    },
    z = function (t) {
      var e;
      try {
        e = t.getBBox();
      } catch (n) {
        e = B.call(t, !0);
      }
      return (
        (e && (e.width || e.height)) || t.getBBox === B || (e = B.call(t, !0)),
        !e || e.width || e.x || e.y
          ? e
          : {
              x: +V(t, ["x", "cx", "x1"]) || 0,
              y: +V(t, ["y", "cy", "y1"]) || 0,
              width: 0,
              height: 0,
            }
      );
    },
    G = function (t) {
      return !(!t.getCTM || (t.parentNode && !t.ownerSVGElement) || !z(t));
    },
    H = function (t, e) {
      if (e) {
        var n = t.style;
        e in d && e !== O && (e = k),
          n.removeProperty
            ? (("ms" !== e.substr(0, 2) && "webkit" !== e.substr(0, 6)) || (e = "-" + e),
              n.removeProperty(e.replace(v, "-$1").toLowerCase()))
            : n.removeAttribute(e);
      }
    },
    j = function (t, e, n, r, i, o) {
      var s = new h.Fo(t._pt, e, n, 0, 1, o ? T : M);
      return (t._pt = s), (s.b = r), (s.e = i), t._props.push(n), s;
    },
    W = { deg: 1, rad: 1, turn: 1 },
    K = function t(e, n, r, o) {
      var s,
        l,
        u,
        c,
        p = parseFloat(r) || 0,
        f = (r + "").trim().substr((p + "").length) || "px",
        m = a.style,
        v = g.test(n),
        _ = "svg" === e.tagName.toLowerCase(),
        b = (_ ? "client" : "offset") + (v ? "Width" : "Height"),
        y = 100,
        x = "px" === o,
        w = "%" === o;
      return o === f || !p || W[o] || W[f]
        ? p
        : ("px" !== f && !x && (p = t(e, n, r, "px")),
          (c = e.getCTM && G(e)),
          (!w && "%" !== f) || (!d[n] && !~n.indexOf("adius"))
            ? ((m[v ? "width" : "height"] = y + (x ? f : o)),
              (l = ~n.indexOf("adius") || ("em" === o && e.appendChild && !_) ? e : e.parentNode),
              c && (l = (e.ownerSVGElement || {}).parentNode),
              (l && l !== i && l.appendChild) || (l = i.body),
              (u = l._gsap) && w && u.width && v && u.time === h.xr.time
                ? (0, h.Pr)((p / u.width) * y)
                : ((w || "%" === f) && (m.position = I(e, "position")),
                  l === e && (m.position = "static"),
                  l.appendChild(a),
                  (s = a[b]),
                  l.removeChild(a),
                  (m.position = "absolute"),
                  v && w && (((u = (0, h.DY)(l)).time = h.xr.time), (u.width = l[b])),
                  (0, h.Pr)(x ? (s * p) / y : s && p ? (y / s) * p : 0)))
            : ((s = c ? e.getBBox()[v ? "width" : "height"] : e[b]),
              (0, h.Pr)(w ? (p / s) * y : (p / 100) * s)));
    },
    q = function (t, e, n, r) {
      var i;
      return (
        s || N(),
        e in b && "transform" !== e && ~(e = b[e]).indexOf(",") && (e = e.split(",")[0]),
        d[e] && "transform" !== e
          ? ((i = it(t, r)),
            (i = "transformOrigin" !== e ? i[e] : ot(I(t, O)) + " " + i.zOrigin + "px"))
          : (!(i = t.style[e]) || "auto" === i || r || ~(i + "").indexOf("calc(")) &&
            (i =
              (Z[e] && Z[e](t, e, n)) || I(t, e) || (0, h.Ok)(t, e) || ("opacity" === e ? 1 : 0)),
        n && !~(i + "").trim().indexOf(" ") ? K(t, e, i, n) + n : i
      );
    },
    X = function (t, e, n, r) {
      if (!n || "none" === n) {
        var i = F(e, t, 1),
          o = i && I(t, i, 1);
        o && o !== n ? ((e = i), (n = o)) : "borderColor" === e && (n = I(t, "borderTopColor"));
      }
      var s,
        a,
        l,
        u,
        c,
        d,
        p,
        f,
        m,
        v,
        g,
        _,
        b = new h.Fo(this._pt, t.style, e, 0, 1, h.Ks),
        y = 0,
        x = 0;
      if (
        ((b.b = n),
        (b.e = r),
        (n += ""),
        "auto" === (r += "") && ((t.style[e] = r), (r = I(t, e) || r), (t.style[e] = n)),
        (s = [n, r]),
        (0, h.kr)(s),
        (r = s[1]),
        (l = (n = s[0]).match(h.d4) || []),
        (r.match(h.d4) || []).length)
      ) {
        for (; (a = h.d4.exec(r)); )
          (p = a[0]),
            (m = r.substring(y, a.index)),
            c
              ? (c = (c + 1) % 5)
              : ("rgba(" !== m.substr(-5) && "hsla(" !== m.substr(-5)) || (c = 1),
            p !== (d = l[x++] || "") &&
              ((u = parseFloat(d) || 0),
              (g = d.substr((u + "").length)),
              (_ = "=" === p.charAt(1) ? +(p.charAt(0) + "1") : 0) && (p = p.substr(2)),
              (f = parseFloat(p)),
              (v = p.substr((f + "").length)),
              (y = h.d4.lastIndex - v.length),
              v || ((v = v || h.Fc.units[e] || g), y === r.length && ((r += v), (b.e += v))),
              g !== v && (u = K(t, e, d, v) || 0),
              (b._pt = {
                _next: b._pt,
                p: m || 1 === x ? m : ",",
                s: u,
                c: _ ? _ * f : f - u,
                m: (c && c < 4) || "zIndex" === e ? Math.round : 0,
              }));
        b.c = y < r.length ? r.substring(y, r.length) : "";
      } else b.r = "display" === e && "none" === r ? T : M;
      return h.bQ.test(r) && (b.e = 0), (this._pt = b), b;
    },
    Y = { top: "0%", bottom: "100%", left: "0%", right: "100%", center: "50%" },
    $ = function (t, e) {
      if (e.tween && e.tween._time === e.tween._dur) {
        var n,
          r,
          i,
          o = e.t,
          s = o.style,
          a = e.u,
          l = o._gsap;
        if ("all" === a || !0 === a) (s.cssText = ""), (r = 1);
        else
          for (i = (a = a.split(",")).length; --i > -1; )
            (n = a[i]), d[n] && ((r = 1), (n = "transformOrigin" === n ? O : k)), H(o, n);
        r && (H(o, k), l && (l.svg && o.removeAttribute("transform"), it(o, 1), (l.uncache = 1)));
      }
    },
    Z = {
      clearProps: function (t, e, n, r, i) {
        if ("isFromStart" !== i.data) {
          var o = (t._pt = new h.Fo(t._pt, e, n, 0, 0, $));
          return (o.u = r), (o.pr = -10), (o.tween = i), t._props.push(n), 1;
        }
      },
    },
    J = [1, 0, 0, 1, 0, 0],
    Q = {},
    tt = function (t) {
      return "matrix(1, 0, 0, 1, 0, 0)" === t || "none" === t || !t;
    },
    et = function (t) {
      var e = I(t, k);
      return tt(e) ? J : e.substr(7).match(h.SI).map(h.Pr);
    },
    nt = function (t, e) {
      var n,
        r,
        i,
        s,
        a = t._gsap || (0, h.DY)(t),
        l = t.style,
        u = et(t);
      return a.svg && t.getAttribute("transform")
        ? "1,0,0,1,0,0" ===
          (u = [(i = t.transform.baseVal.consolidate().matrix).a, i.b, i.c, i.d, i.e, i.f]).join(
            ",",
          )
          ? J
          : u
        : (u !== J ||
            t.offsetParent ||
            t === o ||
            a.svg ||
            ((i = l.display),
            (l.display = "block"),
            ((n = t.parentNode) && t.offsetParent) ||
              ((s = 1), (r = t.nextSibling), o.appendChild(t)),
            (u = et(t)),
            i ? (l.display = i) : H(t, "display"),
            s && (r ? n.insertBefore(t, r) : n ? n.appendChild(t) : o.removeChild(t))),
          e && u.length > 6 ? [u[0], u[1], u[4], u[5], u[12], u[13]] : u);
    },
    rt = function (t, e, n, r, i, o) {
      var s,
        a,
        l,
        u = t._gsap,
        c = i || nt(t, !0),
        h = u.xOrigin || 0,
        d = u.yOrigin || 0,
        p = u.xOffset || 0,
        f = u.yOffset || 0,
        m = c[0],
        v = c[1],
        g = c[2],
        _ = c[3],
        b = c[4],
        y = c[5],
        x = e.split(" "),
        w = parseFloat(x[0]) || 0,
        S = parseFloat(x[1]) || 0;
      n
        ? c !== J &&
          (a = m * _ - v * g) &&
          ((l = w * (-v / a) + S * (m / a) - (m * y - v * b) / a),
          (w = w * (_ / a) + S * (-g / a) + (g * y - _ * b) / a),
          (S = l))
        : ((w = (s = z(t)).x + (~x[0].indexOf("%") ? (w / 100) * s.width : w)),
          (S = s.y + (~(x[1] || x[0]).indexOf("%") ? (S / 100) * s.height : S))),
        r || (!1 !== r && u.smooth)
          ? ((b = w - h),
            (y = S - d),
            (u.xOffset = p + (b * m + y * g) - b),
            (u.yOffset = f + (b * v + y * _) - y))
          : (u.xOffset = u.yOffset = 0),
        (u.xOrigin = w),
        (u.yOrigin = S),
        (u.smooth = !!r),
        (u.origin = e),
        (u.originIsAbsolute = !!n),
        (t.style[O] = "0px 0px"),
        o &&
          (j(o, u, "xOrigin", h, w),
          j(o, u, "yOrigin", d, S),
          j(o, u, "xOffset", p, u.xOffset),
          j(o, u, "yOffset", f, u.yOffset)),
        t.setAttribute("data-svg-origin", w + " " + S);
    },
    it = function (t, e) {
      var n = t._gsap || new h.l1(t);
      if ("x" in n && !e && !n.uncache) return n;
      var r,
        i,
        o,
        s,
        a,
        l,
        u,
        d,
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
        R,
        L,
        D,
        U,
        F,
        N,
        B,
        V,
        z,
        H,
        j = t.style,
        W = n.scaleX < 0,
        K = "px",
        q = "deg",
        X = I(t, O) || "0";
      return (
        (r = i = o = l = u = d = v = g = _ = 0),
        (s = a = 1),
        (n.svg = !(!t.getCTM || !G(t))),
        (x = nt(t, n.svg)),
        n.svg &&
          ((L = !n.uncache && t.getAttribute("data-svg-origin")),
          rt(t, L || X, !!L || n.originIsAbsolute, !1 !== n.smooth, x)),
        (b = n.xOrigin || 0),
        (y = n.yOrigin || 0),
        x !== J &&
          ((T = x[0]),
          (E = x[1]),
          (A = x[2]),
          (C = x[3]),
          (r = P = x[4]),
          (i = R = x[5]),
          6 === x.length
            ? ((s = Math.sqrt(T * T + E * E)),
              (a = Math.sqrt(C * C + A * A)),
              (l = T || E ? m(E, T) * p : 0),
              (v = A || C ? m(A, C) * p + l : 0) && (a *= Math.cos(v * f)),
              n.svg && ((r -= b - (b * T + y * A)), (i -= y - (b * E + y * C))))
            : ((H = x[6]),
              (V = x[7]),
              (F = x[8]),
              (N = x[9]),
              (B = x[10]),
              (z = x[11]),
              (r = x[12]),
              (i = x[13]),
              (o = x[14]),
              (u = (w = m(H, B)) * p),
              w &&
                ((L = P * (S = Math.cos(-w)) + F * (M = Math.sin(-w))),
                (D = R * S + N * M),
                (U = H * S + B * M),
                (F = P * -M + F * S),
                (N = R * -M + N * S),
                (B = H * -M + B * S),
                (z = V * -M + z * S),
                (P = L),
                (R = D),
                (H = U)),
              (d = (w = m(-A, B)) * p),
              w &&
                ((S = Math.cos(-w)),
                (z = C * (M = Math.sin(-w)) + z * S),
                (T = L = T * S - F * M),
                (E = D = E * S - N * M),
                (A = U = A * S - B * M)),
              (l = (w = m(E, T)) * p),
              w &&
                ((L = T * (S = Math.cos(w)) + E * (M = Math.sin(w))),
                (D = P * S + R * M),
                (E = E * S - T * M),
                (R = R * S - P * M),
                (T = L),
                (P = D)),
              u && Math.abs(u) + Math.abs(l) > 359.9 && ((u = l = 0), (d = 180 - d)),
              (s = (0, h.Pr)(Math.sqrt(T * T + E * E + A * A))),
              (a = (0, h.Pr)(Math.sqrt(R * R + H * H))),
              (w = m(P, R)),
              (v = Math.abs(w) > 2e-4 ? w * p : 0),
              (_ = z ? 1 / (z < 0 ? -z : z) : 0)),
          n.svg &&
            ((L = t.getAttribute("transform")),
            (n.forceCSS = t.setAttribute("transform", "") || !tt(I(t, k))),
            L && t.setAttribute("transform", L))),
        Math.abs(v) > 90 &&
          Math.abs(v) < 270 &&
          (W
            ? ((s *= -1), (v += l <= 0 ? 180 : -180), (l += l <= 0 ? 180 : -180))
            : ((a *= -1), (v += v <= 0 ? 180 : -180))),
        (n.x =
          r -
          ((n.xPercent =
            r && (n.xPercent || (Math.round(t.offsetWidth / 2) === Math.round(-r) ? -50 : 0)))
            ? (t.offsetWidth * n.xPercent) / 100
            : 0) +
          K),
        (n.y =
          i -
          ((n.yPercent =
            i && (n.yPercent || (Math.round(t.offsetHeight / 2) === Math.round(-i) ? -50 : 0)))
            ? (t.offsetHeight * n.yPercent) / 100
            : 0) +
          K),
        (n.z = o + K),
        (n.scaleX = (0, h.Pr)(s)),
        (n.scaleY = (0, h.Pr)(a)),
        (n.rotation = (0, h.Pr)(l) + q),
        (n.rotationX = (0, h.Pr)(u) + q),
        (n.rotationY = (0, h.Pr)(d) + q),
        (n.skewX = v + q),
        (n.skewY = g + q),
        (n.transformPerspective = _ + K),
        (n.zOrigin = parseFloat(X.split(" ")[2]) || 0) && (j[O] = ot(X)),
        (n.xOffset = n.yOffset = 0),
        (n.force3D = h.Fc.force3D),
        (n.renderTransform = n.svg ? dt : c ? ht : at),
        (n.uncache = 0),
        n
      );
    },
    ot = function (t) {
      return (t = t.split(" "))[0] + " " + t[1];
    },
    st = function (t, e, n) {
      var r = (0, h.Wy)(e);
      return (0, h.Pr)(parseFloat(e) + parseFloat(K(t, "x", n + "px", r))) + r;
    },
    at = function (t, e) {
      (e.z = "0px"), (e.rotationY = e.rotationX = "0deg"), (e.force3D = 0), ht(t, e);
    },
    lt = "0deg",
    ut = "0px",
    ct = ") ",
    ht = function (t, e) {
      var n = e || this,
        r = n.xPercent,
        i = n.yPercent,
        o = n.x,
        s = n.y,
        a = n.z,
        l = n.rotation,
        u = n.rotationY,
        c = n.rotationX,
        h = n.skewX,
        d = n.skewY,
        p = n.scaleX,
        m = n.scaleY,
        v = n.transformPerspective,
        g = n.force3D,
        _ = n.target,
        b = n.zOrigin,
        y = "",
        x = ("auto" === g && t && 1 !== t) || !0 === g;
      if (b && (c !== lt || u !== lt)) {
        var w,
          S = parseFloat(u) * f,
          M = Math.sin(S),
          T = Math.cos(S);
        (S = parseFloat(c) * f),
          (w = Math.cos(S)),
          (o = st(_, o, M * w * -b)),
          (s = st(_, s, -Math.sin(S) * -b)),
          (a = st(_, a, T * w * -b + b));
      }
      v !== ut && (y += "perspective(" + v + ct),
        (r || i) && (y += "translate(" + r + "%, " + i + "%) "),
        (x || o !== ut || s !== ut || a !== ut) &&
          (y +=
            a !== ut || x
              ? "translate3d(" + o + ", " + s + ", " + a + ") "
              : "translate(" + o + ", " + s + ct),
        l !== lt && (y += "rotate(" + l + ct),
        u !== lt && (y += "rotateY(" + u + ct),
        c !== lt && (y += "rotateX(" + c + ct),
        (h === lt && d === lt) || (y += "skew(" + h + ", " + d + ct),
        (1 === p && 1 === m) || (y += "scale(" + p + ", " + m + ct),
        (_.style[k] = y || "translate(0, 0)");
    },
    dt = function (t, e) {
      var n,
        r,
        i,
        o,
        s,
        a = e || this,
        l = a.xPercent,
        u = a.yPercent,
        c = a.x,
        d = a.y,
        p = a.rotation,
        m = a.skewX,
        v = a.skewY,
        g = a.scaleX,
        _ = a.scaleY,
        b = a.target,
        y = a.xOrigin,
        x = a.yOrigin,
        w = a.xOffset,
        S = a.yOffset,
        M = a.forceCSS,
        T = parseFloat(c),
        E = parseFloat(d);
      (p = parseFloat(p)),
        (m = parseFloat(m)),
        (v = parseFloat(v)) && ((m += v = parseFloat(v)), (p += v)),
        p || m
          ? ((p *= f),
            (m *= f),
            (n = Math.cos(p) * g),
            (r = Math.sin(p) * g),
            (i = Math.sin(p - m) * -_),
            (o = Math.cos(p - m) * _),
            m &&
              ((v *= f),
              (s = Math.tan(m - v)),
              (i *= s = Math.sqrt(1 + s * s)),
              (o *= s),
              v && ((s = Math.tan(v)), (n *= s = Math.sqrt(1 + s * s)), (r *= s))),
            (n = (0, h.Pr)(n)),
            (r = (0, h.Pr)(r)),
            (i = (0, h.Pr)(i)),
            (o = (0, h.Pr)(o)))
          : ((n = g), (o = _), (r = i = 0)),
        ((T && !~(c + "").indexOf("px")) || (E && !~(d + "").indexOf("px"))) &&
          ((T = K(b, "x", c, "px")), (E = K(b, "y", d, "px"))),
        (y || x || w || S) &&
          ((T = (0, h.Pr)(T + y - (y * n + x * i) + w)),
          (E = (0, h.Pr)(E + x - (y * r + x * o) + S))),
        (l || u) &&
          ((s = b.getBBox()),
          (T = (0, h.Pr)(T + (l / 100) * s.width)),
          (E = (0, h.Pr)(E + (u / 100) * s.height))),
        (s = "matrix(" + n + "," + r + "," + i + "," + o + "," + T + "," + E + ")"),
        b.setAttribute("transform", s),
        M && (b.style[k] = s);
    },
    pt = function (t, e, n, r, i, o) {
      var s,
        a,
        l = 360,
        u = (0, h.r9)(i),
        c = parseFloat(i) * (u && ~i.indexOf("rad") ? p : 1),
        d = o ? c * o : c - r,
        f = r + d + "deg";
      return (
        u &&
          ("short" === (s = i.split("_")[1]) && (d %= l) !== d % 180 && (d += d < 0 ? l : -360),
          "cw" === s && d < 0
            ? (d = ((d + 36e9) % l) - ~~(d / l) * l)
            : "ccw" === s && d > 0 && (d = ((d - 36e9) % l) - ~~(d / l) * l)),
        (t._pt = a = new h.Fo(t._pt, e, n, r, d, x)),
        (a.e = f),
        (a.u = "deg"),
        t._props.push(n),
        a
      );
    },
    ft = function (t, e, n) {
      var r,
        o,
        s,
        a,
        u,
        c,
        p,
        f = l.style,
        m = n._gsap;
      for (o in ((f.cssText = getComputedStyle(n).cssText + ";position:absolute;display:block;"),
      (f[k] = e),
      i.body.appendChild(l),
      (r = it(l, 1)),
      d))
        (s = m[o]) !== (a = r[o]) &&
          "perspective,force3D,transformOrigin,svgOrigin".indexOf(o) < 0 &&
          ((u = (0, h.Wy)(s) !== (p = (0, h.Wy)(a)) ? K(n, o, s, p) : parseFloat(s)),
          (c = parseFloat(a)),
          (t._pt = new h.Fo(t._pt, m, o, u, c - u, y)),
          (t._pt.u = p || 0),
          t._props.push(o));
      i.body.removeChild(l);
    };
  (0, h.fS)("padding,margin,Width,Radius", function (t, e) {
    var n = "Top",
      r = "Right",
      i = "Bottom",
      o = "Left",
      s = (e < 3 ? [n, r, i, o] : [n + o, n + r, i + r, i + o]).map(function (n) {
        return e < 2 ? t + n : "border" + n + t;
      });
    Z[e > 1 ? "border" + t : t] = function (t, e, n, r, i) {
      var o, a;
      if (arguments.length < 4)
        return (
          (o = s.map(function (e) {
            return q(t, e, n);
          })),
          5 === (a = o.join(" ")).split(o[0]).length ? o[0] : a
        );
      (o = (r + "").split(" ")),
        (a = {}),
        s.forEach(function (t, e) {
          return (a[t] = o[e] = o[e] || o[((e - 1) / 2) | 0]);
        }),
        t.init(e, a, i);
    };
  });
  var mt,
    vt,
    gt,
    _t = {
      name: "css",
      register: N,
      targetTest: function (t) {
        return t.style && t.nodeType;
      },
      init: function (t, e, n, r, i) {
        var o,
          a,
          l,
          u,
          c,
          p,
          f,
          m,
          v,
          g,
          x,
          M,
          T,
          E,
          A,
          C,
          P,
          R,
          L,
          O = this._props,
          D = t.style,
          I = n.vars.startAt;
        for (f in (s || N(), e))
          if ("autoRound" !== f && ((a = e[f]), !h.$i[f] || !(0, h.if)(f, e, n, r, t, i)))
            if (
              ((c = typeof a),
              (p = Z[f]),
              "function" === c && (c = typeof (a = a.call(n, r, t, i))),
              "string" === c && ~a.indexOf("random(") && (a = (0, h.UI)(a)),
              p)
            )
              p(this, t, f, a, n) && (A = 1);
            else if ("--" === f.substr(0, 2))
              (o = (getComputedStyle(t).getPropertyValue(f) + "").trim()),
                (a += ""),
                (m = (0, h.Wy)(o)),
                (v = (0, h.Wy)(a)) ? m !== v && (o = K(t, f, o, v) + v) : m && (a += m),
                this.add(D, "setProperty", o, a, r, i, 0, 0, f);
            else if ("undefined" !== c) {
              if (
                (I && f in I
                  ? ((o = "function" == typeof I[f] ? I[f].call(n, r, t, i) : I[f]),
                    f in h.Fc.units && !(0, h.Wy)(o) && (o += h.Fc.units[f]),
                    "=" === (o + "").charAt(1) && (o = q(t, f)))
                  : (o = q(t, f)),
                (u = parseFloat(o)),
                (g = "string" === c && "=" === a.charAt(1) ? +(a.charAt(0) + "1") : 0) &&
                  (a = a.substr(2)),
                (l = parseFloat(a)),
                f in b &&
                  ("autoAlpha" === f &&
                    (1 === u && "hidden" === q(t, "visibility") && l && (u = 0),
                    j(
                      this,
                      D,
                      "visibility",
                      u ? "inherit" : "hidden",
                      l ? "inherit" : "hidden",
                      !l,
                    )),
                  "scale" !== f &&
                    "transform" !== f &&
                    ~(f = b[f]).indexOf(",") &&
                    (f = f.split(",")[0])),
                (x = f in d))
              )
                if (
                  (M ||
                    (((T = t._gsap).renderTransform && !e.parseTransform) ||
                      it(t, e.parseTransform),
                    (E = !1 !== e.smoothOrigin && T.smooth),
                    ((M = this._pt =
                      new h.Fo(this._pt, D, k, 0, 1, T.renderTransform, T, 0, -1)).dep = 1)),
                  "scale" === f)
                )
                  (this._pt = new h.Fo(this._pt, T, "scaleY", T.scaleY, g ? g * l : l - T.scaleY)),
                    O.push("scaleY", f),
                    (f += "X");
                else {
                  if ("transformOrigin" === f) {
                    (P = void 0),
                      (R = void 0),
                      (L = void 0),
                      (P = (C = a).split(" ")),
                      (R = P[0]),
                      (L = P[1] || "50%"),
                      ("top" !== R && "bottom" !== R && "left" !== L && "right" !== L) ||
                        ((C = R), (R = L), (L = C)),
                      (P[0] = Y[R] || R),
                      (P[1] = Y[L] || L),
                      (a = P.join(" ")),
                      T.svg
                        ? rt(t, a, 0, E, 0, this)
                        : ((v = parseFloat(a.split(" ")[2]) || 0) !== T.zOrigin &&
                            j(this, T, "zOrigin", T.zOrigin, v),
                          j(this, D, f, ot(o), ot(a)));
                    continue;
                  }
                  if ("svgOrigin" === f) {
                    rt(t, a, 1, E, 0, this);
                    continue;
                  }
                  if (f in Q) {
                    pt(this, T, f, u, a, g);
                    continue;
                  }
                  if ("smoothOrigin" === f) {
                    j(this, T, "smooth", T.smooth, a);
                    continue;
                  }
                  if ("force3D" === f) {
                    T[f] = a;
                    continue;
                  }
                  if ("transform" === f) {
                    ft(this, a, t);
                    continue;
                  }
                }
              else f in D || (f = F(f) || f);
              if (x || ((l || 0 === l) && (u || 0 === u) && !_.test(a) && f in D))
                l || (l = 0),
                  (m = (o + "").substr((u + "").length)) !==
                    (v = (0, h.Wy)(a) || (f in h.Fc.units ? h.Fc.units[f] : m)) &&
                    (u = K(t, f, o, v)),
                  (this._pt = new h.Fo(
                    this._pt,
                    x ? T : D,
                    f,
                    u,
                    g ? g * l : l - u,
                    x || ("px" !== v && "zIndex" !== f) || !1 === e.autoRound ? y : S,
                  )),
                  (this._pt.u = v || 0),
                  m !== v && ((this._pt.b = o), (this._pt.r = w));
              else if (f in D) X.call(this, t, f, o, a);
              else {
                if (!(f in t)) {
                  (0, h.lC)(f, a);
                  continue;
                }
                this.add(t, f, t[f], a, r, i);
              }
              O.push(f);
            }
        A && (0, h.JV)(this);
      },
      get: q,
      aliases: b,
      getSetter: function (t, e, n) {
        var r = b[e];
        return (
          r && r.indexOf(",") < 0 && (e = r),
          e in d && e !== O && (t._gsap.x || q(t, "x"))
            ? n && u === n
              ? "scale" === e
                ? P
                : C
              : (u = n || {}) && ("scale" === e ? R : L)
            : t.style && !(0, h.m2)(t.style[e])
              ? E
              : ~e.indexOf("-")
                ? A
                : (0, h.S5)(t, e)
        );
      },
      core: { _removeProperty: H, _getMatrix: nt },
    };
  (h.p8.utils.checkPrefix = F),
    (mt = "x,y,z,scale,scaleX,scaleY,xPercent,yPercent"),
    (vt = "rotation,rotationX,rotationY,skewX,skewY"),
    (gt = (0, h.fS)(
      mt +
        "," +
        vt +
        ",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
      function (t) {
        d[t] = 1;
      },
    )),
    (0, h.fS)(vt, function (t) {
      (h.Fc.units[t] = "deg"), (Q[t] = 1);
    }),
    (b[gt[13]] = mt + "," + vt),
    (0, h.fS)(
      "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",
      function (t) {
        var e = t.split(":");
        b[e[1]] = gt[e[0]];
      },
    ),
    (0, h.fS)(
      "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
      function (t) {
        h.Fc.units[t] = "px";
      },
    ),
    h.p8.registerPlugin(_t);
  var bt = h.p8.registerPlugin(_t) || h.p8;
  bt.core.Tween;
};
