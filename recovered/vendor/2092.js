// webpack module 2092
const __module = function (t, e, n) {
  var r = n(9974),
    i = n(8361),
    o = n(7908),
    s = n(7466),
    a = n(5417),
    l = [].push,
    u = function (t) {
      var e = 1 == t,
        n = 2 == t,
        u = 3 == t,
        c = 4 == t,
        h = 6 == t,
        d = 7 == t,
        p = 5 == t || h;
      return function (f, m, v, g) {
        for (
          var _,
            b,
            y = o(f),
            x = i(y),
            w = r(m, v, 3),
            S = s(x.length),
            M = 0,
            T = g || a,
            E = e ? T(f, S) : n || d ? T(f, 0) : void 0;
          S > M;
          M++
        )
          if ((p || M in x) && ((b = w((_ = x[M]), M, y)), t))
            if (e) E[M] = b;
            else if (b)
              switch (t) {
                case 3:
                  return !0;
                case 5:
                  return _;
                case 6:
                  return M;
                case 2:
                  l.call(E, _);
              }
            else
              switch (t) {
                case 4:
                  return !1;
                case 7:
                  l.call(E, _);
              }
        return h ? -1 : u || c ? c : E;
      };
    };
  t.exports = {
    forEach: u(0),
    map: u(1),
    filter: u(2),
    some: u(3),
    every: u(4),
    find: u(5),
    findIndex: u(6),
    filterOut: u(7),
  };
};
