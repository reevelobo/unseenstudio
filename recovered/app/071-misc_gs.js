// source: 3329.js lines 9436-9457
class gs {
    get camera() {
      return this._camera;
    }
    get material() {
      return this._mesh.material;
    }
    set material(e) {
      this._mesh.material = e;
    }
    constructor(e) {
      const t = new s.iKG(-1, 1, 1, -1, 0, 1),
        i = new s._12(2, 2);
      (this._mesh = new s.Kj0(i, e)), (this._camera = t);
    }
    dispose() {
      this._mesh.geometry.dispose();
    }
    render(e) {
      e.render(this._mesh, this._camera);
    }
  }
