// source: 3329.js lines 14200-14216
function Fo(e) {
    if (e) {
      if (Array.isArray(e)) return e.forEach((e) => Fo(e)), e;
      if (e instanceof s.Tme) Fo(e.geometry), Fo(e.material), Fo(e.children);
      else if (e instanceof s.F5T) {
        for (const t of Object.values(e)) t instanceof s.xEZ && Fo(t);
        if (e.uniforms)
          for (const t of Object.values(e.uniforms))
            if (t) {
              const e = t.value;
              (e instanceof s.xEZ || Array.isArray(e)) && Fo(e);
            }
      }
      (e instanceof s.Tme || e instanceof ut) && e.parent && e.parent.remove(e),
        e.dispose && e.dispose();
    }
  }
