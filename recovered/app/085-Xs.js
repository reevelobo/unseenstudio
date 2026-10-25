// source: 3329.js lines 11633-11684
function Xs(e, t, i, s, o, n, r, a, l) {
    if (e === a && t === l) return;
    (i = Zs(i)), (s = Zs(s));
    let c = (o % 360) * Ns,
      h = Ws(c),
      u = Bs(c),
      d = Math.PI,
      m = 2 * d,
      p = (e - a) / 2,
      f = (t - l) / 2,
      g = h * p + u * f,
      v = -u * p + h * f,
      x = g * g,
      y = v * v,
      w = x / (i * i) + y / (s * s);
    w > 1 && ((i = qs(w) * i), (s = qs(w) * s));
    let P = i * i,
      b = s * s,
      S = (P * b - P * y - b * x) / (P * y + b * x);
    S < 0 && (S = 0);
    let T = (n === r ? -1 : 1) * qs(S),
      _ = T * ((i * v) / s),
      M = T * ((-s * g) / i),
      C = (e + a) / 2 + (h * _ - u * M),
      j = (t + l) / 2 + (u * _ + h * M),
      A = (g - _) / i,
      L = (v - M) / s,
      E = (-g - _) / i,
      O = (-v - M) / s,
      R = A * A + L * L,
      k = (L < 0 ? -1 : 1) * Math.acos(A / qs(R)),
      I = (A * O - L * E < 0 ? -1 : 1) * Math.acos((A * E + L * O) / qs(R * (E * E + O * O)));
    isNaN(I) && (I = d), !r && I > 0 ? (I -= m) : r && I < 0 && (I += m), (k %= m), (I %= m);
    let F,
      D = Math.ceil(Zs(I) / (m / 4)),
      z = [],
      G = I / D,
      U = ((4 / 3) * Bs(G / 2)) / (1 + Ws(G / 2)),
      H = h * i,
      N = u * i,
      B = u * -s,
      W = h * s;
    for (F = 0; F < D; F++)
      (g = Ws((o = k + F * G))),
        (v = Bs(o)),
        (A = Ws((o += G))),
        (L = Bs(o)),
        z.push(g - U * v, v + U * g, A + U * L, L - U * A, A, L);
    for (F = 0; F < z.length; F += 2)
      (g = z[F]), (v = z[F + 1]), (z[F] = g * H + v * B + C), (z[F + 1] = g * N + v * W + j);
    return (z[F - 2] = a), (z[F - 1] = l), z;
  }
