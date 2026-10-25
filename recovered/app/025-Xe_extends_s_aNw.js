// source: 3329.js lines 3314-3485
class Xe extends s.aNw {
    constructor(e) {
      super(e),
        (this.transcoderPath = ""),
        (this.transcoderBinary = null),
        (this.transcoderPending = null),
        (this.workerPool = new Le.h()),
        (this.workerSourceURL = ""),
        (this.workerConfig = null),
        "undefined" != typeof MSC_TRANSCODER &&
          console.warn(
            'THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.',
          );
    }
    setTranscoderPath(e) {
      return (this.transcoderPath = e), this;
    }
    setWorkerLimit(e) {
      return this.workerPool.setWorkerLimit(e), this;
    }
    detectSupport(e) {
      return (
        (this.workerConfig = {
          astcSupported: e.extensions.has("WEBGL_compressed_texture_astc"),
          etc1Supported: e.extensions.has("WEBGL_compressed_texture_etc1"),
          etc2Supported: e.extensions.has("WEBGL_compressed_texture_etc"),
          dxtSupported: e.extensions.has("WEBGL_compressed_texture_s3tc"),
          bptcSupported: e.extensions.has("EXT_texture_compression_bptc"),
          pvrtcSupported:
            e.extensions.has("WEBGL_compressed_texture_pvrtc") ||
            e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc"),
        }),
        e.capabilities.isWebGL2 && (this.workerConfig.etc1Supported = !1),
        this
      );
    }
    init() {
      if (!this.transcoderPending) {
        const e = new _(this.manager);
        e.setPath(this.transcoderPath), e.setWithCredentials(this.withCredentials);
        const t = e.loadAsync("basis_transcoder.js"),
          i = new _(this.manager);
        i.setPath(this.transcoderPath),
          i.setResponseType("arraybuffer"),
          i.setWithCredentials(this.withCredentials);
        const s = i.loadAsync("basis_transcoder.wasm");
        (this.transcoderPending = Promise.all([t, s]).then(([e, t]) => {
          const i = Xe.BasisWorker.toString(),
            s = [
              "/* constants */",
              "let _EngineFormat = " + JSON.stringify(Xe.EngineFormat),
              "let _TranscoderFormat = " + JSON.stringify(Xe.TranscoderFormat),
              "let _BasisFormat = " + JSON.stringify(Xe.BasisFormat),
              "/* basis_transcoder.js */",
              e,
              "/* worker */",
              i.substring(i.indexOf("{") + 1, i.lastIndexOf("}")),
            ].join("\n");
          (this.workerSourceURL = URL.createObjectURL(new Blob([s]))),
            (this.transcoderBinary = t),
            this.workerPool.setWorkerCreator(() => {
              const e = new Worker(this.workerSourceURL),
                t = this.transcoderBinary.slice(0);
              return (
                e.postMessage({ type: "init", config: this.workerConfig, transcoderBinary: t }, [
                  t,
                ]),
                e
              );
            });
        })),
          Ke > 0 &&
            console.warn(
              "THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.",
            ),
          Ke++;
      }
      return this.transcoderPending;
    }
    load(e, t, i, s) {
      if (null === this.workerConfig)
        throw new Error(
          "THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.",
        );
      const o = new _(this.manager);
      o.setResponseType("arraybuffer"),
        o.setWithCredentials(this.withCredentials),
        o.load(
          e,
          (e) => {
            if (Ye.has(e)) {
              return Ye.get(e).promise.then(t).catch(s);
            }
            this._createTexture(e)
              .then((e) => (t ? t(e) : null))
              .catch(s);
          },
          i,
          s,
        );
    }
    _createTextureFrom(e) {
      const {
        mipmaps: t,
        width: i,
        height: o,
        format: n,
        type: r,
        error: a,
        dfdTransferFn: l,
        dfdFlags: c,
      } = e;
      if ("error" === r) return Promise.reject(a);
      const h = new s.EB7(t, i, o, n, s.ywz);
      return (
        (h.minFilter = 1 === t.length ? s.wem : s.D1R),
        (h.magFilter = s.wem),
        (h.generateMipmaps = !1),
        (h.needsUpdate = !0),
        (h.encoding = l === ke ? s.knz : s.rnI),
        (h.premultiplyAlpha = !!(c & Re)),
        h
      );
    }
    _createTexture(e, t = {}) {
      const i = Oe(new Uint8Array(e));
      if (i.vkFormat !== Ie)
        return (function (e) {
          const { vkFormat: t, pixelWidth: i, pixelHeight: o, pixelDepth: n } = e;
          if (void 0 === $e[t]) throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");
          let r;
          const a = e.levels[0].levelData;
          r =
            Qe[t] === s.VzW
              ? new Float32Array(
                  a.buffer,
                  a.byteOffset,
                  a.byteLength / Float32Array.BYTES_PER_ELEMENT,
                )
              : Qe[t] === s.cLu
                ? new Uint16Array(
                    a.buffer,
                    a.byteOffset,
                    a.byteLength / Uint16Array.BYTES_PER_ELEMENT,
                  )
                : a;
          const l = 0 === n ? new s.IEO(r, i, o) : new s.JUT(r, i, o, n);
          return (
            (l.type = Qe[t]),
            (l.format = $e[t]),
            (l.encoding = Je[t] || s.rnI),
            (l.needsUpdate = !0),
            Promise.resolve(l)
          );
        })(i);
      const o = t,
        n = this.init()
          .then(() =>
            this.workerPool.postMessage({ type: "transcode", buffer: e, taskConfig: o }, [e]),
          )
          .then((e) => this._createTextureFrom(e.data));
      return Ye.set(e, { promise: n }), n;
    }
    dispose() {
      return (
        this.workerPool.dispose(),
        this.workerSourceURL && URL.revokeObjectURL(this.workerSourceURL),
        Ke--,
        this
      );
    }
  }
