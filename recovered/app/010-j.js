// source: 3329.js lines 1109-1205
function j() {
    let e, t;
    function i(e, t, i, s, o, n) {
      const r = n.num_components(),
        a = i.num_points() * r,
        l = a * o.BYTES_PER_ELEMENT,
        c = (function (e, t) {
          switch (t) {
            case Float32Array:
              return e.DT_FLOAT32;
            case Int8Array:
              return e.DT_INT8;
            case Int16Array:
              return e.DT_INT16;
            case Int32Array:
              return e.DT_INT32;
            case Uint8Array:
              return e.DT_UINT8;
            case Uint16Array:
              return e.DT_UINT16;
            case Uint32Array:
              return e.DT_UINT32;
          }
        })(e, o),
        h = e._malloc(l);
      t.GetAttributeDataArrayForAllPoints(i, n, c, l, h);
      const u = new o(e.HEAPF32.buffer, h, a).slice();
      return e._free(h), { name: s, array: u, itemSize: r };
    }
    onmessage = function (s) {
      const o = s.data;
      switch (o.type) {
        case "init":
          (e = o.decoderConfig),
            (t = new Promise(function (t) {
              (e.onModuleLoaded = function (e) {
                t({ draco: e });
              }),
                DracoDecoderModule(e);
            }));
          break;
        case "decode":
          const s = o.buffer,
            n = o.taskConfig;
          t.then((e) => {
            const t = e.draco,
              r = new t.Decoder(),
              a = new t.DecoderBuffer();
            a.Init(new Int8Array(s), s.byteLength);
            try {
              const e = (function (e, t, s, o) {
                  const n = o.attributeIDs,
                    r = o.attributeTypes;
                  let a, l;
                  const c = t.GetEncodedGeometryType(s);
                  if (c === e.TRIANGULAR_MESH) (a = new e.Mesh()), (l = t.DecodeBufferToMesh(s, a));
                  else {
                    if (c !== e.POINT_CLOUD)
                      throw new Error("THREE.DRACOLoader: Unexpected geometry type.");
                    (a = new e.PointCloud()), (l = t.DecodeBufferToPointCloud(s, a));
                  }
                  if (!l.ok() || 0 === a.ptr)
                    throw new Error("THREE.DRACOLoader: Decoding failed: " + l.error_msg());
                  const h = { index: null, attributes: [] };
                  for (const s in n) {
                    const l = self[r[s]];
                    let c, u;
                    if (o.useUniqueIDs) (u = n[s]), (c = t.GetAttributeByUniqueId(a, u));
                    else {
                      if (((u = t.GetAttributeId(a, e[n[s]])), -1 === u)) continue;
                      c = t.GetAttribute(a, u);
                    }
                    h.attributes.push(i(e, t, a, s, l, c));
                  }
                  c === e.TRIANGULAR_MESH &&
                    (h.index = (function (e, t, i) {
                      const s = 3 * i.num_faces(),
                        o = 4 * s,
                        n = e._malloc(o);
                      t.GetTrianglesUInt32Array(i, o, n);
                      const r = new Uint32Array(e.HEAPF32.buffer, n, s).slice();
                      return e._free(n), { array: r, itemSize: 1 };
                    })(e, t, a));
                  return e.destroy(a), h;
                })(t, r, a, n),
                s = e.attributes.map((e) => e.array.buffer);
              e.index && s.push(e.index.array.buffer),
                self.postMessage({ type: "decode", id: o.id, geometry: e }, s);
            } catch (e) {
              console.error(e), self.postMessage({ type: "error", id: o.id, error: e.message });
            } finally {
              t.destroy(a), t.destroy(r);
            }
          });
      }
    };
  }
