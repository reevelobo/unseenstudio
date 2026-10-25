// source: 3329.js lines 1871-1890
class X {
    constructor() {
      this.name = E.KHR_TEXTURE_TRANSFORM;
    }
    extendTexture(e, t) {
      return (
        void 0 !== t.texCoord &&
          console.warn(
            'THREE.GLTFLoader: Custom UV sets in "' + this.name + '" extension not yet supported.',
          ),
        (void 0 === t.offset && void 0 === t.rotation && void 0 === t.scale) ||
          ((e = e.clone()),
          void 0 !== t.offset && e.offset.fromArray(t.offset),
          void 0 !== t.rotation && (e.rotation = t.rotation),
          void 0 !== t.scale && e.repeat.fromArray(t.scale),
          (e.needsUpdate = !0)),
        e
      );
    }
  }
