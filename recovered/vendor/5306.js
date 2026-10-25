// webpack module 5306
const __module = function (t, e, n) {
  "use strict";
  var r = n(7007),
    i = n(9670),
    o = n(7466),
    s = n(9958),
    a = n(4488),
    l = n(1530),
    u = n(647),
    c = n(7651),
    h = Math.max,
    d = Math.min;
  r("replace", 2, function (t, e, n, r) {
    var p = r.REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE,
      f = r.REPLACE_KEEPS_$0,
      m = p ? "$" : "$0";
    return [
      function (n, r) {
        var i = a(this),
          o = null == n ? void 0 : n[t];
        return void 0 !== o ? o.call(n, i, r) : e.call(String(i), n, r);
      },
      function (t, r) {
        if ((!p && f) || ("string" == typeof r && -1 === r.indexOf(m))) {
          var a = n(e, t, this, r);
          if (a.done) return a.value;
        }
        var v = i(t),
          g = String(this),
          _ = "function" == typeof r;
        _ || (r = String(r));
        var b = v.global;
        if (b) {
          var y = v.unicode;
          v.lastIndex = 0;
        }
        for (var x = []; ; ) {
          var w = c(v, g);
          if (null === w) break;
          if ((x.push(w), !b)) break;
          "" === String(w[0]) && (v.lastIndex = l(g, o(v.lastIndex), y));
        }
        for (var S, M = "", T = 0, E = 0; E < x.length; E++) {
          w = x[E];
          for (
            var A = String(w[0]), C = h(d(s(w.index), g.length), 0), P = [], R = 1;
            R < w.length;
            R++
          )
            P.push(void 0 === (S = w[R]) ? S : String(S));
          var L = w.groups;
          if (_) {
            var k = [A].concat(P, C, g);
            void 0 !== L && k.push(L);
            var O = String(r.apply(void 0, k));
          } else O = u(A, g, C, P, L, r);
          C >= T && ((M += g.slice(T, C) + O), (T = C + A.length));
        }
        return M + g.slice(T);
      },
    ];
  });
};
