// source: 3329.js lines 3078-3129
function Ce(e, t, i, o) {
    const n = i.nodes[e];
    return o
      .getDependency("node", e)
      .then(function (e) {
        if (void 0 === n.skin) return e;
        let t;
        return o
          .getDependency("skin", n.skin)
          .then(function (e) {
            t = e;
            const i = [];
            for (let e = 0, s = t.joints.length; e < s; e++)
              i.push(o.getDependency("node", t.joints[e]));
            return Promise.all(i);
          })
          .then(function (i) {
            return (
              e.traverse(function (e) {
                if (!e.isMesh) return;
                const o = [],
                  n = [];
                for (let e = 0, r = i.length; e < r; e++) {
                  const r = i[e];
                  if (r) {
                    o.push(r);
                    const i = new s.yGw();
                    void 0 !== t.inverseBindMatrices &&
                      i.fromArray(t.inverseBindMatrices.array, 16 * e),
                      n.push(i);
                  } else
                    console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', t.joints[e]);
                }
                e.bind(new s.OdW(o, n), e.matrixWorld);
              }),
              e
            );
          });
      })
      .then(function (e) {
        t.add(e);
        const s = [];
        if (n.children) {
          const t = n.children;
          for (let n = 0, r = t.length; n < r; n++) {
            const r = t[n];
            s.push(Ce(r, e, i, o));
          }
        }
        return Promise.all(s);
      });
  }
