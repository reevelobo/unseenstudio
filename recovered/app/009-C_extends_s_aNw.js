// source: 3329.js lines 915-1108
class C extends s.aNw {
    constructor(e) {
      super(e),
        (this.decoderPath = ""),
        (this.decoderConfig = {}),
        (this.decoderBinary = null),
        (this.decoderPending = null),
        (this.workerLimit = 4),
        (this.workerPool = []),
        (this.workerNextTaskID = 1),
        (this.workerSourceURL = ""),
        (this.defaultAttributeIDs = {
          position: "POSITION",
          normal: "NORMAL",
          color: "COLOR",
          uv: "TEX_COORD",
        }),
        (this.defaultAttributeTypes = {
          position: "Float32Array",
          normal: "Float32Array",
          color: "Float32Array",
          uv: "Float32Array",
        });
    }
    setDecoderPath(e) {
      return (this.decoderPath = e), this;
    }
    setDecoderConfig(e) {
      return (this.decoderConfig = e), this;
    }
    setWorkerLimit(e) {
      return (this.workerLimit = e), this;
    }
    load(e, t, i, s) {
      const o = new _(this.manager);
      o.setPath(this.path),
        o.setResponseType("arraybuffer"),
        o.setRequestHeader(this.requestHeader),
        o.setWithCredentials(this.withCredentials),
        o.load(
          e,
          (e) => {
            const i = {
              attributeIDs: this.defaultAttributeIDs,
              attributeTypes: this.defaultAttributeTypes,
              useUniqueIDs: !1,
            };
            this.decodeGeometry(e, i).then(t).catch(s);
          },
          i,
          s,
        );
    }
    decodeDracoFile(e, t, i, s) {
      const o = {
        attributeIDs: i || this.defaultAttributeIDs,
        attributeTypes: s || this.defaultAttributeTypes,
        useUniqueIDs: !!i,
      };
      this.decodeGeometry(e, o).then(t);
    }
    decodeGeometry(e, t) {
      for (const e in t.attributeTypes) {
        const i = t.attributeTypes[e];
        void 0 !== i.BYTES_PER_ELEMENT && (t.attributeTypes[e] = i.name);
      }
      const i = JSON.stringify(t);
      if (M.has(e)) {
        const t = M.get(e);
        if (t.key === i) return t.promise;
        if (0 === e.byteLength)
          throw new Error(
            "THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.",
          );
      }
      let s;
      const o = this.workerNextTaskID++,
        n = e.byteLength,
        r = this._getWorker(o, n)
          .then(
            (i) => (
              (s = i),
              new Promise((i, n) => {
                (s._callbacks[o] = { resolve: i, reject: n }),
                  s.postMessage({ type: "decode", id: o, taskConfig: t, buffer: e }, [e]);
              })
            ),
          )
          .then((e) => this._createGeometry(e.geometry));
      return (
        r
          .catch(() => !0)
          .then(() => {
            s && o && this._releaseTask(s, o);
          }),
        M.set(e, { key: i, promise: r }),
        r
      );
    }
    _createGeometry(e) {
      const t = new s.u9r();
      e.index && t.setIndex(new s.TlE(e.index.array, 1));
      for (let i = 0; i < e.attributes.length; i++) {
        const o = e.attributes[i],
          n = o.name,
          r = o.array,
          a = o.itemSize;
        t.setAttribute(n, new s.TlE(r, a));
      }
      return t;
    }
    _loadLibrary(e, t) {
      const i = new _(this.manager);
      return (
        i.setPath(this.decoderPath),
        i.setResponseType(t),
        i.setWithCredentials(this.withCredentials),
        new Promise((t, s) => {
          i.load(e, t, void 0, s);
        })
      );
    }
    preload() {
      return this._initDecoder(), this;
    }
    _initDecoder() {
      if (this.decoderPending) return this.decoderPending;
      const e = "object" != typeof WebAssembly || "js" === this.decoderConfig.type,
        t = [];
      return (
        e
          ? t.push(this._loadLibrary("draco_decoder.js", "text"))
          : (t.push(this._loadLibrary("draco_wasm_wrapper.js", "text")),
            t.push(this._loadLibrary("draco_decoder.wasm", "arraybuffer"))),
        (this.decoderPending = Promise.all(t).then((t) => {
          const i = t[0];
          e || (this.decoderConfig.wasmBinary = t[1]);
          const s = j.toString(),
            o = [
              "/* draco decoder */",
              i,
              "",
              "/* worker */",
              s.substring(s.indexOf("{") + 1, s.lastIndexOf("}")),
            ].join("\n");
          this.workerSourceURL = URL.createObjectURL(new Blob([o]));
        })),
        this.decoderPending
      );
    }
    _getWorker(e, t) {
      return this._initDecoder().then(() => {
        if (this.workerPool.length < this.workerLimit) {
          const e = new Worker(this.workerSourceURL);
          (e._callbacks = {}),
            (e._taskCosts = {}),
            (e._taskLoad = 0),
            e.postMessage({ type: "init", decoderConfig: this.decoderConfig }),
            (e.onmessage = function (t) {
              const i = t.data;
              switch (i.type) {
                case "decode":
                  e._callbacks[i.id].resolve(i);
                  break;
                case "error":
                  e._callbacks[i.id].reject(i);
                  break;
                default:
                  console.error('THREE.DRACOLoader: Unexpected message, "' + i.type + '"');
              }
            }),
            this.workerPool.push(e);
        } else
          this.workerPool.sort(function (e, t) {
            return e._taskLoad > t._taskLoad ? -1 : 1;
          });
        const i = this.workerPool[this.workerPool.length - 1];
        return (i._taskCosts[e] = t), (i._taskLoad += t), i;
      });
    }
    _releaseTask(e, t) {
      (e._taskLoad -= e._taskCosts[t]), delete e._callbacks[t], delete e._taskCosts[t];
    }
    debug() {
      console.log(
        "Task load: ",
        this.workerPool.map((e) => e._taskLoad),
      );
    }
    dispose() {
      for (let e = 0; e < this.workerPool.length; ++e) this.workerPool[e].terminate();
      return (this.workerPool.length = 0), this;
    }
  }
