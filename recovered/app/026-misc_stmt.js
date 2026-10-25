// source: 3329.js lines 3486-3705
(Xe.BasisFormat = { ETC1S: 0, UASTC_4x4: 1 }),
    (Xe.TranscoderFormat = {
      ETC1: 0,
      ETC2: 1,
      BC1: 2,
      BC3: 3,
      BC4: 4,
      BC5: 5,
      BC7_M6_OPAQUE_ONLY: 6,
      BC7_M5: 7,
      PVRTC1_4_RGB: 8,
      PVRTC1_4_RGBA: 9,
      ASTC_4x4: 10,
      ATC_RGB: 11,
      ATC_RGBA_INTERPOLATED_ALPHA: 12,
      RGBA32: 13,
      RGB565: 14,
      BGR565: 15,
      RGBA4444: 16,
    }),
    (Xe.EngineFormat = {
      RGBAFormat: s.wk1,
      RGBA_ASTC_4x4_Format: s.ptH,
      RGBA_BPTC_Format: s.bsb,
      RGBA_ETC2_EAC_Format: s.ekQ,
      RGBA_PVRTC_4BPPV1_Format: s.eaV,
      RGBA_S3TC_DXT5_Format: s.ILR,
      RGB_ETC1_Format: s.fto,
      RGB_ETC2_Format: s.l0P,
      RGB_PVRTC_4BPPV1_Format: s._AM,
      RGB_S3TC_DXT1_Format: s.wuA,
    }),
    (Xe.BasisWorker = function () {
      let e, t, i;
      const s = _EngineFormat,
        o = _TranscoderFormat,
        n = _BasisFormat;
      self.addEventListener("message", function (r) {
        const h = r.data;
        switch (h.type) {
          case "init":
            (e = h.config),
              (u = h.transcoderBinary),
              (t = new Promise((e) => {
                (i = { wasmBinary: u, onRuntimeInitialized: e }), BASIS(i);
              }).then(() => {
                i.initializeBasis(),
                  void 0 === i.KTX2File &&
                    console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.");
              }));
            break;
          case "transcode":
            t.then(() => {
              try {
                const {
                    width: t,
                    height: r,
                    hasAlpha: u,
                    mipmaps: d,
                    format: m,
                    dfdTransferFn: p,
                    dfdFlags: f,
                  } = (function (t) {
                    const r = new i.KTX2File(new Uint8Array(t));
                    function h() {
                      r.close(), r.delete();
                    }
                    if (!r.isValid())
                      throw (
                        (h(), new Error("THREE.KTX2Loader:\tInvalid or unsupported .ktx2 file"))
                      );
                    const u = r.isUASTC() ? n.UASTC_4x4 : n.ETC1S,
                      d = r.getWidth(),
                      m = r.getHeight(),
                      p = r.getLevels(),
                      f = r.getHasAlpha(),
                      g = r.getDFDTransferFunc(),
                      v = r.getDFDFlags(),
                      { transcoderFormat: x, engineFormat: y } = (function (t, i, r, h) {
                        let u, d;
                        const m = t === n.ETC1S ? a : l;
                        for (let s = 0; s < m.length; s++) {
                          const o = m[s];
                          if (
                            e[o.if] &&
                            o.basisFormat.includes(t) &&
                            !(h && o.transcoderFormat.length < 2) &&
                            (!o.needsPowerOfTwo || (c(i) && c(r)))
                          )
                            return (
                              (u = o.transcoderFormat[h ? 1 : 0]),
                              (d = o.engineFormat[h ? 1 : 0]),
                              { transcoderFormat: u, engineFormat: d }
                            );
                        }
                        return (
                          console.warn(
                            "THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32.",
                          ),
                          (u = o.RGBA32),
                          (d = s.RGBAFormat),
                          { transcoderFormat: u, engineFormat: d }
                        );
                      })(u, d, m, f);
                    if (!d || !m || !p)
                      throw (h(), new Error("THREE.KTX2Loader:\tInvalid texture"));
                    if (!r.startTranscoding())
                      throw (h(), new Error("THREE.KTX2Loader: .startTranscoding failed"));
                    const w = [];
                    for (let e = 0; e < p; e++) {
                      const t = r.getImageLevelInfo(e, 0, 0),
                        i = t.origWidth,
                        s = t.origHeight,
                        o = new Uint8Array(r.getImageTranscodedSizeInBytes(e, 0, 0, x));
                      if (!r.transcodeImage(o, e, 0, 0, x, 0, -1, -1))
                        throw (h(), new Error("THREE.KTX2Loader: .transcodeImage failed."));
                      w.push({ data: o, width: i, height: s });
                    }
                    return (
                      h(),
                      {
                        width: d,
                        height: m,
                        hasAlpha: f,
                        mipmaps: w,
                        format: y,
                        dfdTransferFn: g,
                        dfdFlags: v,
                      }
                    );
                  })(h.buffer),
                  g = [];
                for (let e = 0; e < d.length; ++e) g.push(d[e].data.buffer);
                self.postMessage(
                  {
                    type: "transcode",
                    id: h.id,
                    width: t,
                    height: r,
                    hasAlpha: u,
                    mipmaps: d,
                    format: m,
                    dfdTransferFn: p,
                    dfdFlags: f,
                  },
                  g,
                );
              } catch (e) {
                console.error(e), self.postMessage({ type: "error", id: h.id, error: e.message });
              }
            });
        }
        var u;
      });
      const r = [
          {
            if: "astcSupported",
            basisFormat: [n.UASTC_4x4],
            transcoderFormat: [o.ASTC_4x4, o.ASTC_4x4],
            engineFormat: [s.RGBA_ASTC_4x4_Format, s.RGBA_ASTC_4x4_Format],
            priorityETC1S: 1 / 0,
            priorityUASTC: 1,
            needsPowerOfTwo: !1,
          },
          {
            if: "bptcSupported",
            basisFormat: [n.ETC1S, n.UASTC_4x4],
            transcoderFormat: [o.BC7_M5, o.BC7_M5],
            engineFormat: [s.RGBA_BPTC_Format, s.RGBA_BPTC_Format],
            priorityETC1S: 3,
            priorityUASTC: 2,
            needsPowerOfTwo: !1,
          },
          {
            if: "dxtSupported",
            basisFormat: [n.ETC1S, n.UASTC_4x4],
            transcoderFormat: [o.BC1, o.BC3],
            engineFormat: [s.RGB_S3TC_DXT1_Format, s.RGBA_S3TC_DXT5_Format],
            priorityETC1S: 4,
            priorityUASTC: 5,
            needsPowerOfTwo: !1,
          },
          {
            if: "etc2Supported",
            basisFormat: [n.ETC1S, n.UASTC_4x4],
            transcoderFormat: [o.ETC1, o.ETC2],
            engineFormat: [s.RGB_ETC2_Format, s.RGBA_ETC2_EAC_Format],
            priorityETC1S: 1,
            priorityUASTC: 3,
            needsPowerOfTwo: !1,
          },
          {
            if: "etc1Supported",
            basisFormat: [n.ETC1S, n.UASTC_4x4],
            transcoderFormat: [o.ETC1],
            engineFormat: [s.RGB_ETC1_Format],
            priorityETC1S: 2,
            priorityUASTC: 4,
            needsPowerOfTwo: !1,
          },
          {
            if: "pvrtcSupported",
            basisFormat: [n.ETC1S, n.UASTC_4x4],
            transcoderFormat: [o.PVRTC1_4_RGB, o.PVRTC1_4_RGBA],
            engineFormat: [s.RGB_PVRTC_4BPPV1_Format, s.RGBA_PVRTC_4BPPV1_Format],
            priorityETC1S: 5,
            priorityUASTC: 6,
            needsPowerOfTwo: !0,
          },
        ],
        a = r.sort(function (e, t) {
          return e.priorityETC1S - t.priorityETC1S;
        }),
        l = r.sort(function (e, t) {
          return e.priorityUASTC - t.priorityUASTC;
        });
      function c(e) {
        return e <= 2 || (0 == (e & (e - 1)) && 0 !== e);
      }
    });
