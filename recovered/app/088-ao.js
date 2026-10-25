// source: 3329.js lines 11891-12076
class ao {
    constructor(e, t, i) {
      eo || io(), (this.id = e), this.setData(t, i);
    }
    setData(e, t) {
      t = t || {};
      let i,
        s,
        o,
        n,
        r,
        a,
        l,
        c,
        h,
        u = (e = e || "0,0,1,1").match(oo),
        d = 1,
        m = [],
        p = [],
        f = t.precision || 1,
        g = f <= 1;
      if (
        ((this.data = e),
        (no.test(e) || (~e.indexOf("M") && e.indexOf("C") < 0)) && (u = $s(e)[0]),
        (i = u.length),
        4 === i)
      )
        u.unshift(0, 0), u.push(1, 1), (i = 8);
      else if ((i - 2) % 6) throw "Invalid CustomEase";
      for (
        (0 == +u[0] && 1 == +u[i - 2]) ||
          ((e, t, i) => {
            i || 0 === i || (i = Math.max(+e[e.length - 1], +e[1]));
            let s,
              o = -1 * +e[0],
              n = -i,
              r = e.length,
              a = 1 / (+e[r - 2] + o),
              l =
                -t ||
                (Math.abs(+e[r - 1] - +e[1]) < 0.01 * (+e[r - 2] - +e[0])
                  ? ((e) => {
                      let t,
                        i = e.length,
                        s = 1e20;
                      for (t = 1; t < i; t += 6) +e[t] < s && (s = +e[t]);
                      return s;
                    })(e) + n
                  : +e[r - 1] + n);
            for (l = l ? 1 / l : -a, s = 0; s < r; s += 2)
              (e[s] = (+e[s] + o) * a), (e[s + 1] = (+e[s + 1] + n) * l);
          })(u, t.height, t.originY),
          this.segment = u,
          n = 2;
        n < i;
        n += 6
      )
        (s = { x: +u[n - 2], y: +u[n - 1] }),
          (o = { x: +u[n + 4], y: +u[n + 5] }),
          m.push(s, o),
          ro(
            s.x,
            s.y,
            +u[n],
            +u[n + 1],
            +u[n + 2],
            +u[n + 3],
            o.x,
            o.y,
            1 / (2e5 * f),
            m,
            m.length - 1,
          );
      for (i = m.length, n = 0; n < i; n++)
        (l = m[n]),
          (c = m[n - 1] || l),
          l.x > c.x || (c.y !== l.y && c.x === l.x) || l === c
            ? ((c.cx = l.x - c.x),
              (c.cy = l.y - c.y),
              (c.n = l),
              (c.nx = l.x),
              g && n > 1 && Math.abs(c.cy / c.cx - m[n - 2].cy / m[n - 2].cx) > 2 && (g = 0),
              c.cx < d &&
                (c.cx
                  ? (d = c.cx)
                  : ((c.cx = 0.001),
                    n === i - 1 && ((c.x -= 0.001), (d = Math.min(d, 0.001)), (g = 0)))))
            : (m.splice(n--, 1), i--);
      if (((i = (1 / d + 1) | 0), (r = 1 / i), (a = 0), (l = m[0]), g)) {
        for (n = 0; n < i; n++)
          (h = n * r),
            l.nx < h && (l = m[++a]),
            (s = l.y + ((h - l.x) / l.cx) * l.cy),
            (p[n] = { x: h, cx: r, y: s, cy: 0, nx: 9 }),
            n && (p[n - 1].cy = s - p[n - 1].y);
        p[i - 1].cy = m[m.length - 1].y - s;
      } else {
        for (n = 0; n < i; n++) l.nx < n * r && (l = m[++a]), (p[n] = l);
        a < m.length - 1 && (p[n - 1] = m[m.length - 2]);
      }
      return (
        (this.ease = (e) => {
          let t = p[(e * i) | 0] || p[i - 1];
          return t.nx < e && (t = t.n), t.y + ((e - t.x) / t.cx) * t.cy;
        }),
        (this.ease.custom = this),
        this.id && Js.registerEase(this.id, this.ease),
        this
      );
    }
    getSVGData(e) {
      return ao.getSVGData(this, e);
    }
    static create(e, t, i) {
      return new ao(e, t, i).ease;
    }
    static register(e) {
      (Js = e), io();
    }
    static get(e) {
      return Js.parseEase(e);
    }
    static getSVGData(e, t) {
      let i,
        s,
        o,
        n,
        r,
        a,
        l,
        c,
        h,
        u,
        d = (t = t || {}).width || 100,
        m = t.height || 100,
        p = t.x || 0,
        f = (t.y || 0) + m,
        g = Js.utils.toArray(t.path)[0];
      if (
        (t.invert && ((m = -m), (f = 0)),
        "string" == typeof e && (e = Js.parseEase(e)),
        e.custom && (e = e.custom),
        e instanceof ao)
      )
        i = Qs(
          (function (e, t, i, s, o, n, r) {
            let a,
              l,
              c,
              h,
              u,
              d = e.length;
            for (; --d > -1; )
              for (a = e[d], l = a.length, c = 0; c < l; c += 2)
                (h = a[c]),
                  (u = a[c + 1]),
                  (a[c] = h * t + u * s + n),
                  (a[c + 1] = h * i + u * o + r);
            return (e._dirty = 1), e;
          })([e.segment], d, 0, 0, -m, p, f),
        );
      else {
        for (
          i = [p, f],
            l = Math.max(5, 200 * (t.precision || 1)),
            n = 1 / l,
            l += 2,
            c = 5 / l,
            h = so(p + n * d),
            u = so(f + e(n) * -m),
            s = (u - f) / (h - p),
            o = 2;
          o < l;
          o++
        )
          (r = so(p + o * n * d)),
            (a = so(f + e(o * n) * -m)),
            (Math.abs((a - u) / (r - h) - s) > c || o === l - 1) &&
              (i.push(h, u), (s = (a - u) / (r - h))),
            (h = r),
            (u = a);
        i = "M" + i.join(",");
      }
      return g && g.setAttribute("d", i), i;
    }
  }
