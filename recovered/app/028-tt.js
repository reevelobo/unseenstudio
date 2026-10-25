// source: 3329.js lines 3743-3942
class tt {
    constructor({ name: e = "AssetLoader", progressEventName: t = "AssetsProgress" } = {}) {
      et(this, "load", ({ element: e = document.body, progress: t = !0 } = {}) => {
        e && ((this.element = e), this.addFonts(), this.addMedia());
        let i = 0;
        if (t)
          for (let e = 0; e < this.promisesToLoad.length; e++)
            this.promisesToLoad[e].then(() => {
              i++, this.progressCallback((100 * i) / this.promisesToLoad.length);
            });
        return (
          (this.loaded = new Promise((e) => {
            Promise.all(this.promisesToLoad).then(() => {
              this.reset(),
                n.emit(`${this.name}:beforeResolve`),
                e(),
                n.emit(`${this.name}:afterResolve`);
            });
          })),
          this.loaded
        );
      }),
        et(this, "progressCallback", (e) => {
          n.emit(this.progressEventName, { percent: Math.ceil(e) });
        }),
        et(this, "add", (e) => (this.promisesToLoad.push(e), e)),
        et(this, "addMedia", () => {
          const e = this.element.querySelectorAll('img:not([lazy="full"])');
          for (let t = 0; t < e.length; t++) this.addImage(e[t]);
          const t = this.element.querySelectorAll("video");
          for (let e = 0; e < t.length; e++)
            this.add(
              new Promise((i) => {
                const s = t[e].muted;
                (t[e].muted = !0),
                  (t[e].crossOrigin = ""),
                  t[e].addEventListener(
                    "loadeddata",
                    () => {
                      t[e].addEventListener(
                        "timeupdate",
                        () => {
                          !o.isTouch && t[e].getAttribute("dom2webgl") && t[e].pause(),
                            i(),
                            (t[e].currentTime = 0),
                            (t[e].muted = s);
                        },
                        { once: !0 },
                      );
                    },
                    { once: !0 },
                  ),
                  t[e].addEventListener("error", i),
                  o.isIOS && t[e].addEventListener("suspend", i),
                  "" === t[e].src && t[e].dataset.src && (t[e].src = t[e].dataset.src),
                  t[e].load(),
                  t[e].play().catch((e) => {
                    console.error(e), i();
                  });
              }),
            );
        }),
        et(this, "addFonts", () => {
          document.fonts && this.add(document.fonts.ready),
            !this.fontsLoaded &&
              window.Typekit &&
              this.add(
                new Promise((e) => {
                  window.Typekit.load({
                    active: () => {
                      (this.fontsLoaded = !0), e();
                    },
                  });
                }),
              );
        }),
        et(
          this,
          "loadJson",
          (e) => (
            this.jsons[e] ||
              (this.jsons[e] = this.add(
                new Promise((t, i) => {
                  fetch(e, { headers: { "Content-Type": "application/json" } }).then((i) => {
                    if (!i.ok) throw new Error("Network response was not ok for request: ", e);
                    t(i.json());
                  }, i);
                }),
              )),
            this.jsons[e]
          ),
        ),
        et(
          this,
          "loadGltf",
          (e) => (
            this.gltfs[e] ||
              (this.gltfs[e] = this.add(
                new Promise((t, i) => {
                  this.gltfLoader.load(
                    e,
                    (e) => {
                      t(e);
                    },
                    void 0,
                    (t) => {
                      console.error(t, e), i(t);
                    },
                  );
                }),
              )),
            this.gltfs[e]
          ),
        ),
        et(
          this,
          "loadTexture",
          (e, t) => (
            this.textures[e] ||
              (this.textures[e] = this.add(
                new Promise((i, s) => {
                  this.textureLoader.load(
                    e,
                    (e) => {
                      i(o.Gl.generateTexture(e, t));
                    },
                    void 0,
                    (t) => {
                      console.error(t, e), s(t);
                    },
                  );
                }),
              )),
            this.textures[e]
          ),
        ),
        et(this, "reset", () => {
          this.promisesToLoad = [];
        }),
        (this.promisesToLoad = []),
        (this.fontsLoaded = !1),
        (this.loaded = !1),
        (this.name = e),
        (this.progressEventName = t),
        (this.jsons = {}),
        (this.gltfs = {}),
        (this.textures = {}),
        (this.ktxTextures = {}),
        (this.textureLoader = new s.dpR()),
        (this.ktxLoader = new Xe()),
        this.ktxLoader.setTranscoderPath(`${o.assetsUrl}basis/`),
        (this.gltfLoader = new A()),
        (this.dracoLoader = new C()),
        this.dracoLoader.setDecoderPath(`${o.assetsUrl}draco/`),
        this.gltfLoader.setDRACOLoader(this.dracoLoader);
    }
    addImage(e) {
      return this.add(
        new Promise((t) => {
          e.complete && 0 !== e.naturalWidth
            ? t(e)
            : (e.addEventListener("load", () => {
                t(e);
              }),
              e.addEventListener("error", () => {
                t(e);
              }));
        }),
      );
    }
    loadKtxTexture(e, t) {
      return (
        this.ktxTextures[e] ||
          (this.ktxTextures[e] = this.add(
            new Promise((i, s) => {
              this.ktxLoader.load(
                e,
                (e) => {
                  i(o.Gl.generateTexture(e, t, !0));
                },
                void 0,
                (t) => {
                  console.error(
                    t,
                    null == t ? void 0 : t.name,
                    null == t ? void 0 : t.stack,
                    null == t ? void 0 : t.message,
                    null == t ? void 0 : t.cause,
                    e,
                  ),
                    console.dir(t),
                    s(t);
                },
              );
            }),
          )),
        this.ktxTextures[e]
      );
    }
  }
