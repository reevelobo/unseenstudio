// source: 3329.js lines 11685-11817
function $s(e) {
    let t,
      i,
      s,
      o,
      n,
      r,
      a,
      l,
      c,
      h,
      u,
      d,
      m,
      p,
      f,
      g =
        (e + "")
          .replace(Hs, (e) => {
            let t = +e;
            return t < 1e-4 && t > -1e-4 ? 0 : t;
          })
          .match(Us) || [],
      v = [],
      x = 0,
      y = 0,
      w = 2 / 3,
      P = g.length,
      b = 0,
      S = "ERROR: malformed path: " + e,
      T = function (e, t, i, s) {
        (h = (i - e) / 3), (u = (s - t) / 3), a.push(e + h, t + u, i - h, s - u, i, s);
      };
    if (!e || !isNaN(g[0]) || isNaN(g[1])) return console.log(S), v;
    for (t = 0; t < P; t++)
      if (
        ((m = n),
        isNaN(g[t]) ? ((n = g[t].toUpperCase()), (r = n !== g[t])) : t--,
        (s = +g[t + 1]),
        (o = +g[t + 2]),
        r && ((s += x), (o += y)),
        t || ((l = s), (c = o)),
        "M" === n)
      )
        a && (a.length < 8 ? (v.length -= 1) : (b += a.length)),
          (x = l = s),
          (y = c = o),
          (a = [s, o]),
          v.push(a),
          (t += 2),
          (n = "L");
      else if ("C" === n)
        a || (a = [0, 0]),
          r || (x = y = 0),
          a.push(
            s,
            o,
            x + 1 * g[t + 3],
            y + 1 * g[t + 4],
            (x += 1 * g[t + 5]),
            (y += 1 * g[t + 6]),
          ),
          (t += 6);
      else if ("S" === n)
        (h = x),
          (u = y),
          ("C" !== m && "S" !== m) || ((h += x - a[a.length - 4]), (u += y - a[a.length - 3])),
          r || (x = y = 0),
          a.push(h, u, s, o, (x += 1 * g[t + 3]), (y += 1 * g[t + 4])),
          (t += 4);
      else if ("Q" === n)
        (h = x + (s - x) * w),
          (u = y + (o - y) * w),
          r || (x = y = 0),
          (x += 1 * g[t + 3]),
          (y += 1 * g[t + 4]),
          a.push(h, u, x + (s - x) * w, y + (o - y) * w, x, y),
          (t += 4);
      else if ("T" === n)
        (h = x - a[a.length - 4]),
          (u = y - a[a.length - 3]),
          a.push(
            x + h,
            y + u,
            s + (x + 1.5 * h - s) * w,
            o + (y + 1.5 * u - o) * w,
            (x = s),
            (y = o),
          ),
          (t += 2);
      else if ("H" === n) T(x, y, (x = s), y), (t += 1);
      else if ("V" === n) T(x, y, x, (y = s + (r ? y - x : 0))), (t += 1);
      else if ("L" === n || "Z" === n)
        "Z" === n && ((s = l), (o = c), (a.closed = !0)),
          ("L" === n || Zs(x - s) > 0.5 || Zs(y - o) > 0.5) &&
            (T(x, y, s, o), "L" === n && (t += 2)),
          (x = s),
          (y = o);
      else if ("A" === n) {
        if (
          ((p = g[t + 4]),
          (f = g[t + 5]),
          (h = g[t + 6]),
          (u = g[t + 7]),
          (i = 7),
          p.length > 1 &&
            (p.length < 3 ? ((u = h), (h = f), i--) : ((u = f), (h = p.substr(2)), (i -= 2)),
            (f = p.charAt(1)),
            (p = p.charAt(0))),
          (d = Xs(
            x,
            y,
            +g[t + 1],
            +g[t + 2],
            +g[t + 3],
            +p,
            +f,
            (r ? x : 0) + 1 * h,
            (r ? y : 0) + 1 * u,
          )),
          (t += i),
          d)
        )
          for (i = 0; i < d.length; i++) a.push(d[i]);
        (x = a[a.length - 2]), (y = a[a.length - 1]);
      } else console.log(S);
    return (
      (t = a.length),
      t < 6 ? (v.pop(), (t = 0)) : a[0] === a[t - 2] && a[1] === a[t - 1] && (a.closed = !0),
      (v.totalPoints = b + t),
      v
    );
  }
