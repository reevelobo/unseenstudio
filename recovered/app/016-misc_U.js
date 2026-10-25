// source: 3329.js lines 1654-1870
class U {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_MATERIALS_IOR);
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? s.EJi : null;
    }
    extendMaterialParams(e, t) {
      const i = this.parser.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const s = i.extensions[this.name];
      return (t.ior = void 0 !== s.ior ? s.ior : 1.5), Promise.resolve();
    }
  }

class H {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_MATERIALS_SPECULAR);
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? s.EJi : null;
    }
    extendMaterialParams(e, t) {
      const i = this.parser,
        o = i.json.materials[e];
      if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
      const n = [],
        r = o.extensions[this.name];
      (t.specularIntensity = void 0 !== r.specularFactor ? r.specularFactor : 1),
        void 0 !== r.specularTexture &&
          n.push(i.assignTexture(t, "specularIntensityMap", r.specularTexture));
      const a = r.specularColorFactor || [1, 1, 1];
      return (
        (t.specularColor = new s.Ilk(a[0], a[1], a[2])),
        void 0 !== r.specularColorTexture &&
          n.push(i.assignTexture(t, "specularColorMap", r.specularColorTexture, s.knz)),
        Promise.all(n)
      );
    }
  }

class N {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_TEXTURE_BASISU);
    }
    loadTexture(e) {
      const t = this.parser,
        i = t.json,
        s = i.textures[e];
      if (!s.extensions || !s.extensions[this.name]) return null;
      const o = s.extensions[this.name],
        n = t.options.ktx2Loader;
      if (!n) {
        if (i.extensionsRequired && i.extensionsRequired.indexOf(this.name) >= 0)
          throw new Error(
            "THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures",
          );
        return null;
      }
      return t.loadTextureImage(e, o.source, n);
    }
  }

class B {
    constructor(e) {
      (this.parser = e), (this.name = E.EXT_TEXTURE_WEBP), (this.isSupported = null);
    }
    loadTexture(e) {
      const t = this.name,
        i = this.parser,
        s = i.json,
        o = s.textures[e];
      if (!o.extensions || !o.extensions[t]) return null;
      const n = o.extensions[t],
        r = s.images[n.source];
      let a = i.textureLoader;
      if (r.uri) {
        const e = i.options.manager.getHandler(r.uri);
        null !== e && (a = e);
      }
      return this.detectSupport().then(function (o) {
        if (o) return i.loadTextureImage(e, n.source, a);
        if (s.extensionsRequired && s.extensionsRequired.indexOf(t) >= 0)
          throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");
        return i.loadTexture(e);
      });
    }
    detectSupport() {
      return (
        this.isSupported ||
          (this.isSupported = new Promise(function (e) {
            const t = new Image();
            (t.src =
              "data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA"),
              (t.onload = t.onerror =
                function () {
                  e(1 === t.height);
                });
          })),
        this.isSupported
      );
    }
  }

class W {
    constructor(e) {
      (this.name = E.EXT_MESHOPT_COMPRESSION), (this.parser = e);
    }
    loadBufferView(e) {
      const t = this.parser.json,
        i = t.bufferViews[e];
      if (i.extensions && i.extensions[this.name]) {
        const e = i.extensions[this.name],
          s = this.parser.getDependency("buffer", e.buffer),
          o = this.parser.options.meshoptDecoder;
        if (!o || !o.supported) {
          if (t.extensionsRequired && t.extensionsRequired.indexOf(this.name) >= 0)
            throw new Error(
              "THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files",
            );
          return null;
        }
        return Promise.all([s, o.ready]).then(function (t) {
          const i = e.byteOffset || 0,
            s = e.byteLength || 0,
            n = e.count,
            r = e.byteStride,
            a = new ArrayBuffer(n * r),
            l = new Uint8Array(t[0], i, s);
          return o.decodeGltfBuffer(new Uint8Array(a), n, r, l, e.mode, e.filter), a;
        });
      }
      return null;
    }
  }

const Z = "glTF",
    q = 1313821514,
    V = 5130562;

class Y {
    constructor(e) {
      (this.name = E.KHR_BINARY_GLTF), (this.content = null), (this.body = null);
      const t = new DataView(e, 0, 12);
      if (
        ((this.header = {
          magic: s.Zp0.decodeText(new Uint8Array(e.slice(0, 4))),
          version: t.getUint32(4, !0),
          length: t.getUint32(8, !0),
        }),
        this.header.magic !== Z)
      )
        throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
      if (this.header.version < 2)
        throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
      const i = this.header.length - 12,
        o = new DataView(e, 12);
      let n = 0;
      for (; n < i; ) {
        const t = o.getUint32(n, !0);
        n += 4;
        const i = o.getUint32(n, !0);
        if (((n += 4), i === q)) {
          const i = new Uint8Array(e, 12 + n, t);
          this.content = s.Zp0.decodeText(i);
        } else if (i === V) {
          const i = 12 + n;
          this.body = e.slice(i, i + t);
        }
        n += t;
      }
      if (null === this.content) throw new Error("THREE.GLTFLoader: JSON content not found.");
    }
  }

class K {
    constructor(e, t) {
      if (!t) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
      (this.name = E.KHR_DRACO_MESH_COMPRESSION),
        (this.json = e),
        (this.dracoLoader = t),
        this.dracoLoader.preload();
    }
    decodePrimitive(e, t) {
      const i = this.json,
        s = this.dracoLoader,
        o = e.extensions[this.name].bufferView,
        n = e.extensions[this.name].attributes,
        r = {},
        a = {},
        l = {};
      for (const e in n) {
        const t = pe[e] || e.toLowerCase();
        r[t] = n[e];
      }
      for (const t in e.attributes) {
        const s = pe[t] || t.toLowerCase();
        if (void 0 !== n[t]) {
          const o = i.accessors[e.attributes[t]],
            n = he[o.componentType];
          (l[s] = n), (a[s] = !0 === o.normalized);
        }
      }
      return t.getDependency("bufferView", o).then(function (e) {
        return new Promise(function (t) {
          s.decodeDracoFile(
            e,
            function (e) {
              for (const t in e.attributes) {
                const i = e.attributes[t],
                  s = a[t];
                void 0 !== s && (i.normalized = s);
              }
              t(e);
            },
            r,
            l,
          );
        });
      });
    }
  }
