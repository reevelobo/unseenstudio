// source: 3329.js lines 2226-3077
class Me {
    constructor(e = {}, t = {}) {
      (this.json = e),
        (this.extensions = {}),
        (this.plugins = {}),
        (this.options = t),
        (this.cache = new L()),
        (this.associations = new Map()),
        (this.primitiveCache = {}),
        (this.meshCache = { refs: {}, uses: {} }),
        (this.cameraCache = { refs: {}, uses: {} }),
        (this.lightCache = { refs: {}, uses: {} }),
        (this.sourceCache = {}),
        (this.textureCache = {}),
        (this.nodeNamesUsed = {});
      const i = !0 === /^((?!chrome|android).)*safari/i.test(navigator.userAgent),
        o = navigator.userAgent.indexOf("Firefox") > -1,
        n = o ? navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1] : -1;
      "undefined" == typeof createImageBitmap || i || (o && n < 98)
        ? (this.textureLoader = new s.dpR(this.options.manager))
        : (this.textureLoader = new s.QRU(this.options.manager)),
        this.textureLoader.setCrossOrigin(this.options.crossOrigin),
        this.textureLoader.setRequestHeader(this.options.requestHeader),
        (this.fileLoader = new _(this.options.manager)),
        this.fileLoader.setResponseType("arraybuffer"),
        "use-credentials" === this.options.crossOrigin && this.fileLoader.setWithCredentials(!0);
    }
    setExtensions(e) {
      this.extensions = e;
    }
    setPlugins(e) {
      this.plugins = e;
    }
    parse(e, t) {
      const i = this,
        s = this.json,
        o = this.extensions;
      this.cache.removeAll(),
        this._invokeAll(function (e) {
          return e._markDefs && e._markDefs();
        }),
        Promise.all(
          this._invokeAll(function (e) {
            return e.beforeRoot && e.beforeRoot();
          }),
        )
          .then(function () {
            return Promise.all([
              i.getDependencies("scene"),
              i.getDependencies("animation"),
              i.getDependencies("camera"),
            ]);
          })
          .then(function (t) {
            const n = {
              scene: t[0][s.scene || 0],
              scenes: t[0],
              animations: t[1],
              cameras: t[2],
              asset: s.asset,
              parser: i,
              userData: {},
            };
            we(o, n, s),
              Pe(n, s),
              Promise.all(
                i._invokeAll(function (e) {
                  return e.afterRoot && e.afterRoot(n);
                }),
              ).then(function () {
                e(n);
              });
          })
          .catch(t);
    }
    _markDefs() {
      const e = this.json.nodes || [],
        t = this.json.skins || [],
        i = this.json.meshes || [];
      for (let i = 0, s = t.length; i < s; i++) {
        const s = t[i].joints;
        for (let t = 0, i = s.length; t < i; t++) e[s[t]].isBone = !0;
      }
      for (let t = 0, s = e.length; t < s; t++) {
        const s = e[t];
        void 0 !== s.mesh &&
          (this._addNodeRef(this.meshCache, s.mesh),
          void 0 !== s.skin && (i[s.mesh].isSkinnedMesh = !0)),
          void 0 !== s.camera && this._addNodeRef(this.cameraCache, s.camera);
      }
    }
    _addNodeRef(e, t) {
      void 0 !== t && (void 0 === e.refs[t] && (e.refs[t] = e.uses[t] = 0), e.refs[t]++);
    }
    _getNodeRef(e, t, i) {
      if (e.refs[t] <= 1) return i;
      const s = i.clone(),
        o = (e, t) => {
          const i = this.associations.get(e);
          null != i && this.associations.set(t, i);
          for (const [i, s] of e.children.entries()) o(s, t.children[i]);
        };
      return o(i, s), (s.name += "_instance_" + e.uses[t]++), s;
    }
    _invokeOne(e) {
      const t = Object.values(this.plugins);
      t.push(this);
      for (let i = 0; i < t.length; i++) {
        const s = e(t[i]);
        if (s) return s;
      }
      return null;
    }
    _invokeAll(e) {
      const t = Object.values(this.plugins);
      t.unshift(this);
      const i = [];
      for (let s = 0; s < t.length; s++) {
        const o = e(t[s]);
        o && i.push(o);
      }
      return i;
    }
    getDependency(e, t) {
      const i = e + ":" + t;
      let s = this.cache.get(i);
      if (!s) {
        switch (e) {
          case "scene":
            s = this.loadScene(t);
            break;
          case "node":
            s = this.loadNode(t);
            break;
          case "mesh":
            s = this._invokeOne(function (e) {
              return e.loadMesh && e.loadMesh(t);
            });
            break;
          case "accessor":
            s = this.loadAccessor(t);
            break;
          case "bufferView":
            s = this._invokeOne(function (e) {
              return e.loadBufferView && e.loadBufferView(t);
            });
            break;
          case "buffer":
            s = this.loadBuffer(t);
            break;
          case "material":
            s = this._invokeOne(function (e) {
              return e.loadMaterial && e.loadMaterial(t);
            });
            break;
          case "texture":
            s = this._invokeOne(function (e) {
              return e.loadTexture && e.loadTexture(t);
            });
            break;
          case "skin":
            s = this.loadSkin(t);
            break;
          case "animation":
            s = this._invokeOne(function (e) {
              return e.loadAnimation && e.loadAnimation(t);
            });
            break;
          case "camera":
            s = this.loadCamera(t);
            break;
          default:
            throw new Error("Unknown type: " + e);
        }
        this.cache.add(i, s);
      }
      return s;
    }
    getDependencies(e) {
      let t = this.cache.get(e);
      if (!t) {
        const i = this,
          s = this.json[e + ("mesh" === e ? "es" : "s")] || [];
        (t = Promise.all(
          s.map(function (t, s) {
            return i.getDependency(e, s);
          }),
        )),
          this.cache.add(e, t);
      }
      return t;
    }
    loadBuffer(e) {
      const t = this.json.buffers[e],
        i = this.fileLoader;
      if (t.type && "arraybuffer" !== t.type)
        throw new Error("THREE.GLTFLoader: " + t.type + " buffer type is not supported.");
      if (void 0 === t.uri && 0 === e)
        return Promise.resolve(this.extensions[E.KHR_BINARY_GLTF].body);
      const o = this.options;
      return new Promise(function (e, n) {
        i.load(s.Zp0.resolveURL(t.uri, o.path), e, void 0, function () {
          n(new Error('THREE.GLTFLoader: Failed to load buffer "' + t.uri + '".'));
        });
      });
    }
    loadBufferView(e) {
      const t = this.json.bufferViews[e];
      return this.getDependency("buffer", t.buffer).then(function (e) {
        const i = t.byteLength || 0,
          s = t.byteOffset || 0;
        return e.slice(s, s + i);
      });
    }
    loadAccessor(e) {
      const t = this,
        i = this.json,
        o = this.json.accessors[e];
      if (void 0 === o.bufferView && void 0 === o.sparse) return Promise.resolve(null);
      const n = [];
      return (
        void 0 !== o.bufferView
          ? n.push(this.getDependency("bufferView", o.bufferView))
          : n.push(null),
        void 0 !== o.sparse &&
          (n.push(this.getDependency("bufferView", o.sparse.indices.bufferView)),
          n.push(this.getDependency("bufferView", o.sparse.values.bufferView))),
        Promise.all(n).then(function (e) {
          const n = e[0],
            r = me[o.type],
            a = he[o.componentType],
            l = a.BYTES_PER_ELEMENT,
            c = l * r,
            h = o.byteOffset || 0,
            u = void 0 !== o.bufferView ? i.bufferViews[o.bufferView].byteStride : void 0,
            d = !0 === o.normalized;
          let m, p;
          if (u && u !== c) {
            const e = Math.floor(h / u),
              i =
                "InterleavedBuffer:" +
                o.bufferView +
                ":" +
                o.componentType +
                ":" +
                e +
                ":" +
                o.count;
            let c = t.cache.get(i);
            c ||
              ((m = new a(n, e * u, (o.count * u) / l)),
              (c = new s.vpT(m, u / l)),
              t.cache.add(i, c)),
              (p = new s.kB5(c, r, (h % u) / l, d));
          } else
            (m = null === n ? new a(o.count * r) : new a(n, h, o.count * r)),
              (p = new s.TlE(m, r, d));
          if (void 0 !== o.sparse) {
            const t = me.SCALAR,
              i = he[o.sparse.indices.componentType],
              l = o.sparse.indices.byteOffset || 0,
              c = o.sparse.values.byteOffset || 0,
              h = new i(e[1], l, o.sparse.count * t),
              u = new a(e[2], c, o.sparse.count * r);
            null !== n && (p = new s.TlE(p.array.slice(), p.itemSize, p.normalized));
            for (let e = 0, t = h.length; e < t; e++) {
              const t = h[e];
              if (
                (p.setX(t, u[e * r]),
                r >= 2 && p.setY(t, u[e * r + 1]),
                r >= 3 && p.setZ(t, u[e * r + 2]),
                r >= 4 && p.setW(t, u[e * r + 3]),
                r >= 5)
              )
                throw new Error(
                  "THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.",
                );
            }
          }
          return p;
        })
      );
    }
    loadTexture(e) {
      const t = this.json,
        i = this.options,
        s = t.textures[e].source,
        o = t.images[s];
      let n = this.textureLoader;
      if (o.uri) {
        const e = i.manager.getHandler(o.uri);
        null !== e && (n = e);
      }
      return this.loadTextureImage(e, s, n);
    }
    loadTextureImage(e, t, i) {
      const o = this,
        n = this.json,
        r = n.textures[e],
        a = n.images[t],
        l = (a.uri || a.bufferView) + ":" + r.sampler;
      if (this.textureCache[l]) return this.textureCache[l];
      const c = this.loadImageSource(t, i)
        .then(function (t) {
          (t.flipY = !1), r.name && (t.name = r.name);
          const i = (n.samplers || {})[r.sampler] || {};
          return (
            (t.magFilter = ue[i.magFilter] || s.wem),
            (t.minFilter = ue[i.minFilter] || s.D1R),
            (t.wrapS = de[i.wrapS] || s.rpg),
            (t.wrapT = de[i.wrapT] || s.rpg),
            o.associations.set(t, { textures: e }),
            t
          );
        })
        .catch(function () {
          return null;
        });
      return (this.textureCache[l] = c), c;
    }
    loadImageSource(e, t) {
      const i = this,
        o = this.json,
        n = this.options;
      if (void 0 !== this.sourceCache[e]) return this.sourceCache[e].then((e) => e.clone());
      const r = o.images[e],
        a = self.URL || self.webkitURL;
      let l = r.uri || "",
        c = !1;
      if (void 0 !== r.bufferView)
        l = i.getDependency("bufferView", r.bufferView).then(function (e) {
          c = !0;
          const t = new Blob([e], { type: r.mimeType });
          return (l = a.createObjectURL(t)), l;
        });
      else if (void 0 === r.uri)
        throw new Error("THREE.GLTFLoader: Image " + e + " is missing URI and bufferView");
      const h = Promise.resolve(l)
        .then(function (e) {
          return new Promise(function (i, o) {
            let r = i;
            !0 === t.isImageBitmapLoader &&
              (r = function (e) {
                const t = new s.xEZ(e);
                (t.needsUpdate = !0), i(t);
              }),
              t.load(s.Zp0.resolveURL(e, n.path), r, void 0, o);
          });
        })
        .then(function (e) {
          var t;
          return (
            !0 === c && a.revokeObjectURL(l),
            (e.userData.mimeType =
              r.mimeType ||
              ((t = r.uri).search(/\.jpe?g($|\?)/i) > 0 || 0 === t.search(/^data\:image\/jpeg/)
                ? "image/jpeg"
                : t.search(/\.webp($|\?)/i) > 0 || 0 === t.search(/^data\:image\/webp/)
                  ? "image/webp"
                  : "image/png")),
            e
          );
        })
        .catch(function (e) {
          throw (console.error("THREE.GLTFLoader: Couldn't load texture", l), e);
        });
      return (this.sourceCache[e] = h), h;
    }
    assignTexture(e, t, i, s) {
      const o = this;
      return this.getDependency("texture", i.index).then(function (n) {
        if (
          (void 0 === i.texCoord ||
            0 == i.texCoord ||
            ("aoMap" === t && 1 == i.texCoord) ||
            console.warn(
              "THREE.GLTFLoader: Custom UV set " +
                i.texCoord +
                " for texture " +
                t +
                " not yet supported.",
            ),
          o.extensions[E.KHR_TEXTURE_TRANSFORM])
        ) {
          const e = void 0 !== i.extensions ? i.extensions[E.KHR_TEXTURE_TRANSFORM] : void 0;
          if (e) {
            const t = o.associations.get(n);
            (n = o.extensions[E.KHR_TEXTURE_TRANSFORM].extendTexture(n, e)),
              o.associations.set(n, t);
          }
        }
        return void 0 !== s && (n.encoding = s), (e[t] = n), n;
      });
    }
    assignFinalMaterial(e) {
      const t = e.geometry;
      let i = e.material;
      const o = void 0 === t.attributes.tangent,
        n = void 0 !== t.attributes.color,
        r = void 0 === t.attributes.normal;
      if (e.isPoints) {
        const e = "PointsMaterial:" + i.uuid;
        let t = this.cache.get(e);
        t ||
          ((t = new s.UY4()),
          s.F5T.prototype.copy.call(t, i),
          t.color.copy(i.color),
          (t.map = i.map),
          (t.sizeAttenuation = !1),
          this.cache.add(e, t)),
          (i = t);
      } else if (e.isLine) {
        const e = "LineBasicMaterial:" + i.uuid;
        let t = this.cache.get(e);
        t ||
          ((t = new s.nls()),
          s.F5T.prototype.copy.call(t, i),
          t.color.copy(i.color),
          this.cache.add(e, t)),
          (i = t);
      }
      if (o || n || r) {
        let e = "ClonedMaterial:" + i.uuid + ":";
        i.isGLTFSpecularGlossinessMaterial && (e += "specular-glossiness:"),
          o && (e += "derivative-tangents:"),
          n && (e += "vertex-colors:"),
          r && (e += "flat-shading:");
        let t = this.cache.get(e);
        t ||
          ((t = i.clone()),
          n && (t.vertexColors = !0),
          r && (t.flatShading = !0),
          o &&
            (t.normalScale && (t.normalScale.y *= -1),
            t.clearcoatNormalScale && (t.clearcoatNormalScale.y *= -1)),
          this.cache.add(e, t),
          this.associations.set(t, this.associations.get(i))),
          (i = t);
      }
      i.aoMap &&
        void 0 === t.attributes.uv2 &&
        void 0 !== t.attributes.uv &&
        t.setAttribute("uv2", t.attributes.uv),
        (e.material = i);
    }
    getMaterialType() {
      return s.Wid;
    }
    loadMaterial(e) {
      const t = this,
        i = this.json,
        o = this.extensions,
        n = i.materials[e];
      let r;
      const a = {},
        l = n.extensions || {},
        c = [];
      if (l[E.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS]) {
        const e = o[E.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS];
        (r = e.getMaterialType()), c.push(e.extendParams(a, n, t));
      } else if (l[E.KHR_MATERIALS_UNLIT]) {
        const e = o[E.KHR_MATERIALS_UNLIT];
        (r = e.getMaterialType()), c.push(e.extendParams(a, n, t));
      } else {
        const i = n.pbrMetallicRoughness || {};
        if (((a.color = new s.Ilk(1, 1, 1)), (a.opacity = 1), Array.isArray(i.baseColorFactor))) {
          const e = i.baseColorFactor;
          a.color.fromArray(e), (a.opacity = e[3]);
        }
        void 0 !== i.baseColorTexture &&
          c.push(t.assignTexture(a, "map", i.baseColorTexture, s.knz)),
          (a.metalness = void 0 !== i.metallicFactor ? i.metallicFactor : 1),
          (a.roughness = void 0 !== i.roughnessFactor ? i.roughnessFactor : 1),
          void 0 !== i.metallicRoughnessTexture &&
            (c.push(t.assignTexture(a, "metalnessMap", i.metallicRoughnessTexture)),
            c.push(t.assignTexture(a, "roughnessMap", i.metallicRoughnessTexture))),
          (r = this._invokeOne(function (t) {
            return t.getMaterialType && t.getMaterialType(e);
          })),
          c.push(
            Promise.all(
              this._invokeAll(function (t) {
                return t.extendMaterialParams && t.extendMaterialParams(e, a);
              }),
            ),
          );
      }
      !0 === n.doubleSided && (a.side = s.ehD);
      const h = n.alphaMode || ve;
      if (
        (h === ye
          ? ((a.transparent = !0), (a.depthWrite = !1))
          : ((a.transparent = !1),
            h === xe && (a.alphaTest = void 0 !== n.alphaCutoff ? n.alphaCutoff : 0.5)),
        void 0 !== n.normalTexture &&
          r !== s.vBJ &&
          (c.push(t.assignTexture(a, "normalMap", n.normalTexture)),
          (a.normalScale = new s.FM8(1, 1)),
          void 0 !== n.normalTexture.scale))
      ) {
        const e = n.normalTexture.scale;
        a.normalScale.set(e, e);
      }
      return (
        void 0 !== n.occlusionTexture &&
          r !== s.vBJ &&
          (c.push(t.assignTexture(a, "aoMap", n.occlusionTexture)),
          void 0 !== n.occlusionTexture.strength &&
            (a.aoMapIntensity = n.occlusionTexture.strength)),
        void 0 !== n.emissiveFactor &&
          r !== s.vBJ &&
          (a.emissive = new s.Ilk().fromArray(n.emissiveFactor)),
        void 0 !== n.emissiveTexture &&
          r !== s.vBJ &&
          c.push(t.assignTexture(a, "emissiveMap", n.emissiveTexture, s.knz)),
        Promise.all(c).then(function () {
          let i;
          return (
            (i = r === $ ? o[E.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].createMaterial(a) : new r(a)),
            n.name && (i.name = n.name),
            Pe(i, n),
            t.associations.set(i, { materials: e }),
            n.extensions && we(o, i, n),
            i
          );
        })
      );
    }
    createUniqueName(e) {
      const t = s.iUV.sanitizeNodeName(e || "");
      let i = t;
      for (let e = 1; this.nodeNamesUsed[i]; ++e) i = t + "_" + e;
      return (this.nodeNamesUsed[i] = !0), i;
    }
    loadGeometries(e) {
      const t = this,
        i = this.extensions,
        o = this.primitiveCache;
      function n(e) {
        return i[E.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e, t).then(function (i) {
          return je(i, e, t);
        });
      }
      const r = [];
      for (let i = 0, a = e.length; i < a; i++) {
        const a = e[i],
          l = Se(a),
          c = o[l];
        if (c) r.push(c.promise);
        else {
          let e;
          (e =
            a.extensions && a.extensions[E.KHR_DRACO_MESH_COMPRESSION]
              ? n(a)
              : je(new s.u9r(), a, t)),
            (o[l] = { primitive: a, promise: e }),
            r.push(e);
        }
      }
      return Promise.all(r);
    }
    loadMesh(e) {
      const t = this,
        i = this.json,
        o = this.extensions,
        n = i.meshes[e],
        r = n.primitives,
        a = [];
      for (let e = 0, t = r.length; e < t; e++) {
        const t =
          void 0 === r[e].material
            ? (void 0 === (l = this.cache).DefaultMaterial &&
                (l.DefaultMaterial = new s.Wid({
                  color: 16777215,
                  emissive: 0,
                  metalness: 1,
                  roughness: 1,
                  transparent: !1,
                  depthTest: !0,
                  side: s.Wl3,
                })),
              l.DefaultMaterial)
            : this.getDependency("material", r[e].material);
        a.push(t);
      }
      var l;
      return (
        a.push(t.loadGeometries(r)),
        Promise.all(a).then(function (i) {
          const a = i.slice(0, i.length - 1),
            l = i[i.length - 1],
            c = [];
          for (let i = 0, h = l.length; i < h; i++) {
            const h = l[i],
              u = r[i];
            let d;
            const m = a[i];
            if (u.mode === ae || u.mode === le || u.mode === ce || void 0 === u.mode)
              (d = !0 === n.isSkinnedMesh ? new s.TUv(h, m) : new s.Kj0(h, m)),
                !0 !== d.isSkinnedMesh ||
                  d.geometry.attributes.skinWeight.normalized ||
                  d.normalizeSkinWeights(),
                u.mode === le
                  ? (d.geometry = Ae(d.geometry, s.UlW))
                  : u.mode === ce && (d.geometry = Ae(d.geometry, s.z$h));
            else if (u.mode === oe) d = new s.ejS(h, m);
            else if (u.mode === re) d = new s.x12(h, m);
            else if (u.mode === ne) d = new s.blk(h, m);
            else {
              if (u.mode !== se)
                throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + u.mode);
              d = new s.woe(h, m);
            }
            Object.keys(d.geometry.morphAttributes).length > 0 && be(d, n),
              (d.name = t.createUniqueName(n.name || "mesh_" + e)),
              Pe(d, n),
              u.extensions && we(o, d, u),
              t.assignFinalMaterial(d),
              c.push(d);
          }
          for (let i = 0, s = c.length; i < s; i++)
            t.associations.set(c[i], { meshes: e, primitives: i });
          if (1 === c.length) return c[0];
          const h = new s.ZAu();
          t.associations.set(h, { meshes: e });
          for (let e = 0, t = c.length; e < t; e++) h.add(c[e]);
          return h;
        })
      );
    }
    loadCamera(e) {
      let t;
      const i = this.json.cameras[e],
        o = i[i.type];
      if (o)
        return (
          "perspective" === i.type
            ? (t = new s.cPb(
                s.M8C.radToDeg(o.yfov),
                o.aspectRatio || 1,
                o.znear || 1,
                o.zfar || 2e6,
              ))
            : "orthographic" === i.type &&
              (t = new s.iKG(-o.xmag, o.xmag, o.ymag, -o.ymag, o.znear, o.zfar)),
          i.name && (t.name = this.createUniqueName(i.name)),
          Pe(t, i),
          Promise.resolve(t)
        );
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
    }
    loadSkin(e) {
      const t = this.json.skins[e],
        i = { joints: t.joints };
      return void 0 === t.inverseBindMatrices
        ? Promise.resolve(i)
        : this.getDependency("accessor", t.inverseBindMatrices).then(function (e) {
            return (i.inverseBindMatrices = e), i;
          });
    }
    loadAnimation(e) {
      const t = this.json.animations[e],
        i = [],
        o = [],
        n = [],
        r = [],
        a = [];
      for (let e = 0, s = t.channels.length; e < s; e++) {
        const s = t.channels[e],
          l = t.samplers[s.sampler],
          c = s.target,
          h = void 0 !== c.node ? c.node : c.id,
          u = void 0 !== t.parameters ? t.parameters[l.input] : l.input,
          d = void 0 !== t.parameters ? t.parameters[l.output] : l.output;
        i.push(this.getDependency("node", h)),
          o.push(this.getDependency("accessor", u)),
          n.push(this.getDependency("accessor", d)),
          r.push(l),
          a.push(c);
      }
      return Promise.all([
        Promise.all(i),
        Promise.all(o),
        Promise.all(n),
        Promise.all(r),
        Promise.all(a),
      ]).then(function (i) {
        const o = i[0],
          n = i[1],
          r = i[2],
          a = i[3],
          l = i[4],
          c = [];
        for (let e = 0, t = o.length; e < t; e++) {
          const t = o[e],
            i = n[e],
            h = r[e],
            u = a[e],
            d = l[e];
          if (void 0 === t) continue;
          let m;
          switch ((t.updateMatrix(), fe[d.path])) {
            case fe.weights:
              m = s.dUE;
              break;
            case fe.rotation:
              m = s.iLg;
              break;
            default:
              m = s.yC1;
          }
          const p = t.name ? t.name : t.uuid,
            f = void 0 !== u.interpolation ? ge[u.interpolation] : s.NMF,
            g = [];
          fe[d.path] === fe.weights
            ? t.traverse(function (e) {
                e.morphTargetInfluences && g.push(e.name ? e.name : e.uuid);
              })
            : g.push(p);
          let v = h.array;
          if (h.normalized) {
            const e = _e(v.constructor),
              t = new Float32Array(v.length);
            for (let i = 0, s = v.length; i < s; i++) t[i] = v[i] * e;
            v = t;
          }
          for (let e = 0, t = g.length; e < t; e++) {
            const t = new m(g[e] + "." + fe[d.path], i.array, v, f);
            "CUBICSPLINE" === u.interpolation &&
              ((t.createInterpolant = function (e) {
                return new (this instanceof s.iLg ? ie : ee)(
                  this.times,
                  this.values,
                  this.getValueSize() / 3,
                  e,
                );
              }),
              (t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0)),
              c.push(t);
          }
        }
        const h = t.name ? t.name : "animation_" + e;
        return new s.m7l(h, void 0, c);
      });
    }
    createNodeMesh(e) {
      const t = this.json,
        i = this,
        s = t.nodes[e];
      return void 0 === s.mesh
        ? null
        : i.getDependency("mesh", s.mesh).then(function (e) {
            const t = i._getNodeRef(i.meshCache, s.mesh, e);
            return (
              void 0 !== s.weights &&
                t.traverse(function (e) {
                  if (e.isMesh)
                    for (let t = 0, i = s.weights.length; t < i; t++)
                      e.morphTargetInfluences[t] = s.weights[t];
                }),
              t
            );
          });
    }
    loadNode(e) {
      const t = this.json,
        i = this.extensions,
        o = this,
        n = t.nodes[e],
        r = n.name ? o.createUniqueName(n.name) : "";
      return (function () {
        const t = [],
          i = o._invokeOne(function (t) {
            return t.createNodeMesh && t.createNodeMesh(e);
          });
        return (
          i && t.push(i),
          void 0 !== n.camera &&
            t.push(
              o.getDependency("camera", n.camera).then(function (e) {
                return o._getNodeRef(o.cameraCache, n.camera, e);
              }),
            ),
          o
            ._invokeAll(function (t) {
              return t.createNodeAttachment && t.createNodeAttachment(e);
            })
            .forEach(function (e) {
              t.push(e);
            }),
          Promise.all(t)
        );
      })().then(function (t) {
        let a;
        if (
          ((a =
            !0 === n.isBone
              ? new s.N$j()
              : t.length > 1
                ? new s.ZAu()
                : 1 === t.length
                  ? t[0]
                  : new s.Tme()),
          a !== t[0])
        )
          for (let e = 0, i = t.length; e < i; e++) a.add(t[e]);
        if (
          (n.name && ((a.userData.name = n.name), (a.name = r)),
          Pe(a, n),
          n.extensions && we(i, a, n),
          void 0 !== n.matrix)
        ) {
          const e = new s.yGw();
          e.fromArray(n.matrix), a.applyMatrix4(e);
        } else
          void 0 !== n.translation && a.position.fromArray(n.translation),
            void 0 !== n.rotation && a.quaternion.fromArray(n.rotation),
            void 0 !== n.scale && a.scale.fromArray(n.scale);
        return (
          o.associations.has(a) || o.associations.set(a, {}), (o.associations.get(a).nodes = e), a
        );
      });
    }
    loadScene(e) {
      const t = this.json,
        i = this.extensions,
        o = this.json.scenes[e],
        n = this,
        r = new s.ZAu();
      o.name && (r.name = n.createUniqueName(o.name)), Pe(r, o), o.extensions && we(i, r, o);
      const a = o.nodes || [],
        l = [];
      for (let e = 0, i = a.length; e < i; e++) l.push(Ce(a[e], r, t, n));
      return Promise.all(l).then(function () {
        return (
          (n.associations = ((e) => {
            const t = new Map();
            for (const [e, i] of n.associations)
              (e instanceof s.F5T || e instanceof s.xEZ) && t.set(e, i);
            return (
              e.traverse((e) => {
                const i = n.associations.get(e);
                null != i && t.set(e, i);
              }),
              t
            );
          })(r)),
          r
        );
      });
    }
  }
