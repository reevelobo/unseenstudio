// webpack module 441
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    a: function () {
      return s;
    },
  });
  var r = n(9477);
  const i = new r.CJI(),
    o = new r.Pa4();
  class s {
    constructor(t) {
      let e = t.geometry;
      if (!e.isBufferGeometry || 3 !== e.attributes.position.itemSize)
        throw new Error("THREE.MeshSurfaceSampler: Requires BufferGeometry triangle mesh.");
      e.index &&
        (console.warn(
          "THREE.MeshSurfaceSampler: Converting geometry to non-indexed BufferGeometry.",
        ),
        (e = e.toNonIndexed())),
        (this.geometry = e),
        (this.randomFunction = Math.random),
        (this.positionAttribute = this.geometry.getAttribute("position")),
        (this.colorAttribute = this.geometry.getAttribute("color")),
        (this.weightAttribute = null),
        (this.distribution = null);
    }
    setWeightAttribute(t) {
      return (this.weightAttribute = t ? this.geometry.getAttribute(t) : null), this;
    }
    build() {
      const t = this.positionAttribute,
        e = this.weightAttribute,
        n = new Float32Array(t.count / 3);
      for (let r = 0; r < t.count; r += 3) {
        let o = 1;
        e && (o = e.getX(r) + e.getX(r + 1) + e.getX(r + 2)),
          i.a.fromBufferAttribute(t, r),
          i.b.fromBufferAttribute(t, r + 1),
          i.c.fromBufferAttribute(t, r + 2),
          (o *= i.getArea()),
          (n[r / 3] = o);
      }
      this.distribution = new Float32Array(t.count / 3);
      let r = 0;
      for (let t = 0; t < n.length; t++) (r += n[t]), (this.distribution[t] = r);
      return this;
    }
    setRandomGenerator(t) {
      return (this.randomFunction = t), this;
    }
    sample(t, e, n) {
      const r = this.distribution[this.distribution.length - 1],
        i = this.binarySearch(this.randomFunction() * r);
      return this.sampleFace(i, t, e, n);
    }
    binarySearch(t) {
      const e = this.distribution;
      let n = 0,
        r = e.length - 1,
        i = -1;
      for (; n <= r; ) {
        const o = Math.ceil((n + r) / 2);
        if (0 === o || (e[o - 1] <= t && e[o] > t)) {
          i = o;
          break;
        }
        t < e[o] ? (r = o - 1) : (n = o + 1);
      }
      return i;
    }
    sampleFace(t, e, n, r) {
      let s = this.randomFunction(),
        a = this.randomFunction();
      return (
        s + a > 1 && ((s = 1 - s), (a = 1 - a)),
        i.a.fromBufferAttribute(this.positionAttribute, 3 * t),
        i.b.fromBufferAttribute(this.positionAttribute, 3 * t + 1),
        i.c.fromBufferAttribute(this.positionAttribute, 3 * t + 2),
        e
          .set(0, 0, 0)
          .addScaledVector(i.a, s)
          .addScaledVector(i.b, a)
          .addScaledVector(i.c, 1 - (s + a)),
        void 0 !== n && i.getNormal(n),
        void 0 !== r &&
          void 0 !== this.colorAttribute &&
          (i.a.fromBufferAttribute(this.colorAttribute, 3 * t),
          i.b.fromBufferAttribute(this.colorAttribute, 3 * t + 1),
          i.c.fromBufferAttribute(this.colorAttribute, 3 * t + 2),
          o
            .set(0, 0, 0)
            .addScaledVector(i.a, s)
            .addScaledVector(i.b, a)
            .addScaledVector(i.c, 1 - (s + a)),
          (r.r = o.x),
          (r.g = o.y),
          (r.b = o.z)),
        this
      );
    }
  }
};
