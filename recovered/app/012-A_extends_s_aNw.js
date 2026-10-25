// source: 3329.js lines 1207-1381
class A extends s.aNw {
    constructor(e) {
      super(e),
        (this.dracoLoader = null),
        (this.ktx2Loader = null),
        (this.meshoptDecoder = null),
        (this.pluginCallbacks = []),
        this.register(function (e) {
          return new I(e);
        }),
        this.register(function (e) {
          return new N(e);
        }),
        this.register(function (e) {
          return new B(e);
        }),
        this.register(function (e) {
          return new D(e);
        }),
        this.register(function (e) {
          return new z(e);
        }),
        this.register(function (e) {
          return new G(e);
        }),
        this.register(function (e) {
          return new U(e);
        }),
        this.register(function (e) {
          return new k(e);
        }),
        this.register(function (e) {
          return new H(e);
        }),
        this.register(function (e) {
          return new F(e);
        }),
        this.register(function (e) {
          return new O(e);
        }),
        this.register(function (e) {
          return new W(e);
        });
    }
    load(e, t, i, o) {
      const n = this;
      let r;
      (r =
        "" !== this.resourcePath
          ? this.resourcePath
          : "" !== this.path
            ? this.path
            : s.Zp0.extractUrlBase(e)),
        this.manager.itemStart(e);
      const a = function (t) {
          o ? o(t) : console.error(t), n.manager.itemError(e), n.manager.itemEnd(e);
        },
        l = new _(this.manager);
      l.setPath(this.path),
        l.setResponseType("arraybuffer"),
        l.setRequestHeader(this.requestHeader),
        l.setWithCredentials(this.withCredentials),
        l.load(
          e,
          function (i) {
            try {
              n.parse(
                i,
                r,
                function (i) {
                  t(i), n.manager.itemEnd(e);
                },
                a,
              );
            } catch (e) {
              a(e);
            }
          },
          i,
          a,
        );
    }
    setDRACOLoader(e) {
      return (this.dracoLoader = e), this;
    }
    setDDSLoader() {
      throw new Error(
        'THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".',
      );
    }
    setKTX2Loader(e) {
      return (this.ktx2Loader = e), this;
    }
    setMeshoptDecoder(e) {
      return (this.meshoptDecoder = e), this;
    }
    register(e) {
      return -1 === this.pluginCallbacks.indexOf(e) && this.pluginCallbacks.push(e), this;
    }
    unregister(e) {
      return (
        -1 !== this.pluginCallbacks.indexOf(e) &&
          this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e), 1),
        this
      );
    }
    parse(e, t, i, o) {
      let n;
      const r = {},
        a = {};
      if ("string" == typeof e) n = e;
      else {
        if (s.Zp0.decodeText(new Uint8Array(e, 0, 4)) === Z) {
          try {
            r[E.KHR_BINARY_GLTF] = new Y(e);
          } catch (e) {
            return void (o && o(e));
          }
          n = r[E.KHR_BINARY_GLTF].content;
        } else n = s.Zp0.decodeText(new Uint8Array(e));
      }
      const l = JSON.parse(n);
      if (void 0 === l.asset || l.asset.version[0] < 2)
        return void (
          o &&
          o(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."))
        );
      const c = new Me(l, {
        path: t || this.resourcePath || "",
        crossOrigin: this.crossOrigin,
        requestHeader: this.requestHeader,
        manager: this.manager,
        ktx2Loader: this.ktx2Loader,
        meshoptDecoder: this.meshoptDecoder,
      });
      c.fileLoader.setRequestHeader(this.requestHeader);
      for (let e = 0; e < this.pluginCallbacks.length; e++) {
        const t = this.pluginCallbacks[e](c);
        (a[t.name] = t), (r[t.name] = !0);
      }
      if (l.extensionsUsed)
        for (let e = 0; e < l.extensionsUsed.length; ++e) {
          const t = l.extensionsUsed[e],
            i = l.extensionsRequired || [];
          switch (t) {
            case E.KHR_MATERIALS_UNLIT:
              r[t] = new R();
              break;
            case E.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS:
              r[t] = new Q();
              break;
            case E.KHR_DRACO_MESH_COMPRESSION:
              r[t] = new K(l, this.dracoLoader);
              break;
            case E.KHR_TEXTURE_TRANSFORM:
              r[t] = new X();
              break;
            case E.KHR_MESH_QUANTIZATION:
              r[t] = new J();
              break;
            default:
              i.indexOf(t) >= 0 &&
                void 0 === a[t] &&
                console.warn('THREE.GLTFLoader: Unknown extension "' + t + '".');
          }
        }
      c.setExtensions(r), c.setPlugins(a), c.parse(i, o);
    }
    parseAsync(e, t) {
      const i = this;
      return new Promise(function (s, o) {
        i.parse(e, t, s, o);
      });
    }
  }
