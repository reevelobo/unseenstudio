// source: 3329.js lines 6336-6390
class pi {
    constructor() {
      var e, t, i;
      (i = (e) => {
        if (!e || this.resources.has(e)) return e;
        if (Array.isArray(e)) return e.forEach((e) => this.track(e)), e;
        if (
          ((e.dispose || e instanceof s.Tme || e instanceof ut) && this.resources.add(e),
          e instanceof s.Tme)
        )
          this.track(e.geometry), this.track(e.material), this.track(e.children);
        else if (e instanceof s.F5T) {
          for (const t of Object.values(e)) t instanceof s.xEZ && this.track(t);
          if (e.uniforms)
            for (const t of Object.values(e.uniforms))
              if (t) {
                const e = t.value;
                (e instanceof s.xEZ || Array.isArray(e)) && this.track(e);
              }
        }
        return e;
      }),
        (t = "track") in (e = this)
          ? Object.defineProperty(e, t, {
              value: i,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (e[t] = i),
        (this.resources = new Set());
    }
    untrack(e) {
      if (!e) return e;
      if (Array.isArray(e)) return e.forEach((e) => this.untrack(e)), e;
      if (e instanceof s.Tme)
        this.untrack(e.geometry), this.untrack(e.material), this.untrack(e.children);
      else if (e instanceof s.F5T) {
        for (const t of Object.values(e)) t instanceof s.xEZ && this.untrack(t);
        if (e.uniforms)
          for (const t of Object.values(e.uniforms))
            if (t) {
              const e = t.value;
              (e instanceof s.xEZ || Array.isArray(e)) && this.untrack(e);
            }
      }
      this.resources.has(e) && this.resources.delete(e);
    }
    dispose() {
      for (const e of this.resources)
        (e instanceof s.Tme || e instanceof ut) && e.parent && e.parent.remove(e),
          e.dispose && e.dispose();
      this.resources.clear();
    }
  }
