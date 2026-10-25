// source: 3329.js lines 3130-3260
function je(e, t, i) {
    const o = t.attributes,
      n = [];
    function r(t, s) {
      return i.getDependency("accessor", t).then(function (t) {
        e.setAttribute(s, t);
      });
    }
    for (const t in o) {
      const i = pe[t] || t.toLowerCase();
      i in e.attributes || n.push(r(o[t], i));
    }
    if (void 0 !== t.indices && !e.index) {
      const s = i.getDependency("accessor", t.indices).then(function (t) {
        e.setIndex(t);
      });
      n.push(s);
    }
    return (
      Pe(e, t),
      (function (e, t, i) {
        const o = t.attributes,
          n = new s.ZzF();
        if (void 0 === o.POSITION) return;
        {
          const e = i.json.accessors[o.POSITION],
            t = e.min,
            r = e.max;
          if (void 0 === t || void 0 === r)
            return void console.warn(
              "THREE.GLTFLoader: Missing min/max properties for accessor POSITION.",
            );
          if ((n.set(new s.Pa4(t[0], t[1], t[2]), new s.Pa4(r[0], r[1], r[2])), e.normalized)) {
            const t = _e(he[e.componentType]);
            n.min.multiplyScalar(t), n.max.multiplyScalar(t);
          }
        }
        const r = t.targets;
        if (void 0 !== r) {
          const e = new s.Pa4(),
            t = new s.Pa4();
          for (let s = 0, o = r.length; s < o; s++) {
            const o = r[s];
            if (void 0 !== o.POSITION) {
              const s = i.json.accessors[o.POSITION],
                n = s.min,
                r = s.max;
              if (void 0 !== n && void 0 !== r) {
                if (
                  (t.setX(Math.max(Math.abs(n[0]), Math.abs(r[0]))),
                  t.setY(Math.max(Math.abs(n[1]), Math.abs(r[1]))),
                  t.setZ(Math.max(Math.abs(n[2]), Math.abs(r[2]))),
                  s.normalized)
                ) {
                  const e = _e(he[s.componentType]);
                  t.multiplyScalar(e);
                }
                e.max(t);
              } else
                console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
            }
          }
          n.expandByVector(e);
        }
        e.boundingBox = n;
        const a = new s.aLr();
        n.getCenter(a.center), (a.radius = n.min.distanceTo(n.max) / 2), (e.boundingSphere = a);
      })(e, t, i),
      Promise.all(n).then(function () {
        return void 0 !== t.targets
          ? (function (e, t, i) {
              let s = !1,
                o = !1,
                n = !1;
              for (let e = 0, i = t.length; e < i; e++) {
                const i = t[e];
                if (
                  (void 0 !== i.POSITION && (s = !0),
                  void 0 !== i.NORMAL && (o = !0),
                  void 0 !== i.COLOR_0 && (n = !0),
                  s && o && n)
                )
                  break;
              }
              if (!s && !o && !n) return Promise.resolve(e);
              const r = [],
                a = [],
                l = [];
              for (let c = 0, h = t.length; c < h; c++) {
                const h = t[c];
                if (s) {
                  const t =
                    void 0 !== h.POSITION
                      ? i.getDependency("accessor", h.POSITION)
                      : e.attributes.position;
                  r.push(t);
                }
                if (o) {
                  const t =
                    void 0 !== h.NORMAL
                      ? i.getDependency("accessor", h.NORMAL)
                      : e.attributes.normal;
                  a.push(t);
                }
                if (n) {
                  const t =
                    void 0 !== h.COLOR_0
                      ? i.getDependency("accessor", h.COLOR_0)
                      : e.attributes.color;
                  l.push(t);
                }
              }
              return Promise.all([Promise.all(r), Promise.all(a), Promise.all(l)]).then(
                function (t) {
                  const i = t[0],
                    r = t[1],
                    a = t[2];
                  return (
                    s && (e.morphAttributes.position = i),
                    o && (e.morphAttributes.normal = r),
                    n && (e.morphAttributes.color = a),
                    (e.morphTargetsRelative = !0),
                    e
                  );
                },
              );
            })(e, t.targets, i)
          : e;
      })
    );
  }
