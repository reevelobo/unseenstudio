// source: 3329.js lines 4149-4201
function ft(e) {
    return `${o.assetsUrl}${e}?v=1792679771793`;
  }

let gt, vt, xt;

const yt = () =>
      gt || ("undefined" != typeof window && (gt = window.gsap) && gt.registerPlugin && gt),
    wt = { x: "position", y: "position", z: "position" },
    Pt = Math.PI / 180,
    bt = (e, t, i) => {
      (i = !!i),
        e.visible !== i &&
          ((e.visible = i),
          e.traverse((e) => {
            e.visible = i;
          }));
    },
    St = (e) =>
      ("string" == typeof e && "=" === e.charAt(1) ? e.substr(0, 2) + parseFloat(e.substr(2)) : e) *
      Pt,
    Tt = (e) => {
      (gt = e || yt()), gt && ((xt = gt.core.PropTween), (vt = 1));
    };

"position,scale,rotation".split(",").forEach((e) => {
    wt[e + "X"] = wt[e + "Y"] = wt[e + "Z"] = e;
  });

const _t = {
    version: "3.0.0",
    name: "three",
    register: Tt,
    init(e, t) {
      let i, s, o, n, r, a;
      for (n in (vt || Tt(), t)) {
        if (((i = wt[n]), (o = t[n]), i))
          (r = n.charAt(n.length - 1).toLowerCase()),
            (s = ~r.indexOf("x") ? "x" : ~r.indexOf("z") ? "z" : "y"),
            this.add(e[i], s, e[i][s], ~n.indexOf("rotation") ? St(o) : o);
        else if ("scale" === n)
          this.add(e[n], "x", e[n].x, o),
            this.add(e[n], "y", e[n].y, o),
            this.add(e[n], "z", e[n].z, o);
        else if ("opacity" === n)
          for (a = e.material.length ? e.material : [e.material], r = a.length; --r > -1; )
            (a[r].transparent = !0), this.add(a[r], n, a[r][n], o);
        else
          "visible" === n
            ? e.visible !== o &&
              (this._pt = new xt(this._pt, e, n, o ? 0 : 1, o ? 1 : -1, 0, 0, bt))
            : this.add(e, n, e[n], o);
        this._props.push(n);
      }
    },
  };

yt() && gt.registerPlugin(_t);
