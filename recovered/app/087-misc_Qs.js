// source: 3329.js lines 11818-11890
function Qs(e) {
    Vs(e[0]) && (e = [e]);
    let t,
      i,
      s,
      o,
      n = "",
      r = e.length;
    for (i = 0; i < r; i++) {
      for (o = e[i], n += "M" + Ks(o[0]) + "," + Ks(o[1]) + " C", t = o.length, s = 2; s < t; s++)
        n +=
          Ks(o[s++]) +
          "," +
          Ks(o[s++]) +
          " " +
          Ks(o[s++]) +
          "," +
          Ks(o[s++]) +
          " " +
          Ks(o[s++]) +
          "," +
          Ks(o[s]) +
          " ";
      o.closed && (n += "z");
    }
    return n;
  }

let Js,
    eo,
    to = () =>
      Js || ("undefined" != typeof window && (Js = window.gsap) && Js.registerPlugin && Js),
    io = () => {
      (Js = to()),
        Js
          ? (Js.registerEase("_CE", ao.create), (eo = 1))
          : console.warn("Please gsap.registerPlugin(CustomEase)");
    },
    so = (e) => ~~(1e3 * e + (e < 0 ? -0.5 : 0.5)) / 1e3,
    oo = /[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi,
    no = /[cLlsSaAhHvVtTqQ]/g,
    ro = function (e, t, i, s, o, n, r, a, l, c, h) {
      let u,
        d = (e + i) / 2,
        m = (t + s) / 2,
        p = (i + o) / 2,
        f = (s + n) / 2,
        g = (o + r) / 2,
        v = (n + a) / 2,
        x = (d + p) / 2,
        y = (m + f) / 2,
        w = (p + g) / 2,
        P = (f + v) / 2,
        b = (x + w) / 2,
        S = (y + P) / 2,
        T = r - e,
        _ = a - t,
        M = Math.abs((i - r) * _ - (s - a) * T),
        C = Math.abs((o - r) * _ - (n - a) * T);
      return (
        c ||
          ((c = [
            { x: e, y: t },
            { x: r, y: a },
          ]),
          (h = 1)),
        c.splice(h || c.length - 1, 0, { x: b, y: S }),
        (M + C) * (M + C) > l * (T * T + _ * _) &&
          ((u = c.length),
          ro(e, t, d, m, x, y, b, S, l, c, h),
          ro(b, S, w, P, g, v, r, a, l, c, h + 1 + (c.length - u))),
        c
      );
    };
