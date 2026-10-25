// webpack module 8304
const __module = function (t, e, n) {
  "use strict";
  n.d(e, {
    T: function () {
      return a;
    },
    w: function () {
      return i;
    },
  });
  var r = n(9477);
  class i {
    constructor() {
      (this.enabled = !0), (this.needsSwap = !0), (this.clear = !1), (this.renderToScreen = !1);
    }
    setSize() {}
    render() {
      console.error("THREE.Pass: .render() must be implemented in derived pass.");
    }
  }
  const o = new r.iKG(-1, 1, 1, -1, 0, 1),
    s = new r.u9r();
  s.setAttribute("position", new r.a$l([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)),
    s.setAttribute("uv", new r.a$l([0, 2, 0, 0, 2, 0], 2));
  class a {
    constructor(t) {
      this._mesh = new r.Kj0(s, t);
    }
    dispose() {
      this._mesh.geometry.dispose();
    }
    render(t) {
      t.render(this._mesh, o);
    }
    get material() {
      return this._mesh.material;
    }
    set material(t) {
      this._mesh.material = t;
    }
  }
};
