// source: 3329.js lines 1999-2084
class Q {
    constructor() {
      (this.name = E.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS),
        (this.specularGlossinessParams = [
          "color",
          "map",
          "lightMap",
          "lightMapIntensity",
          "aoMap",
          "aoMapIntensity",
          "emissive",
          "emissiveIntensity",
          "emissiveMap",
          "bumpMap",
          "bumpScale",
          "normalMap",
          "normalMapType",
          "displacementMap",
          "displacementScale",
          "displacementBias",
          "specularMap",
          "specular",
          "glossinessMap",
          "glossiness",
          "alphaMap",
          "envMap",
          "envMapIntensity",
        ]);
    }
    getMaterialType() {
      return $;
    }
    extendParams(e, t, i) {
      const o = t.extensions[this.name];
      (e.color = new s.Ilk(1, 1, 1)), (e.opacity = 1);
      const n = [];
      if (Array.isArray(o.diffuseFactor)) {
        const t = o.diffuseFactor;
        e.color.fromArray(t), (e.opacity = t[3]);
      }
      if (
        (void 0 !== o.diffuseTexture && n.push(i.assignTexture(e, "map", o.diffuseTexture, s.knz)),
        (e.emissive = new s.Ilk(0, 0, 0)),
        (e.glossiness = void 0 !== o.glossinessFactor ? o.glossinessFactor : 1),
        (e.specular = new s.Ilk(1, 1, 1)),
        Array.isArray(o.specularFactor) && e.specular.fromArray(o.specularFactor),
        void 0 !== o.specularGlossinessTexture)
      ) {
        const t = o.specularGlossinessTexture;
        n.push(i.assignTexture(e, "glossinessMap", t)),
          n.push(i.assignTexture(e, "specularMap", t, s.knz));
      }
      return Promise.all(n);
    }
    createMaterial(e) {
      const t = new $(e);
      return (
        (t.fog = !0),
        (t.color = e.color),
        (t.map = void 0 === e.map ? null : e.map),
        (t.lightMap = null),
        (t.lightMapIntensity = 1),
        (t.aoMap = void 0 === e.aoMap ? null : e.aoMap),
        (t.aoMapIntensity = 1),
        (t.emissive = e.emissive),
        (t.emissiveIntensity = void 0 === e.emissiveIntensity ? 1 : e.emissiveIntensity),
        (t.emissiveMap = void 0 === e.emissiveMap ? null : e.emissiveMap),
        (t.bumpMap = void 0 === e.bumpMap ? null : e.bumpMap),
        (t.bumpScale = 1),
        (t.normalMap = void 0 === e.normalMap ? null : e.normalMap),
        (t.normalMapType = s.IOt),
        e.normalScale && (t.normalScale = e.normalScale),
        (t.displacementMap = null),
        (t.displacementScale = 1),
        (t.displacementBias = 0),
        (t.specularMap = void 0 === e.specularMap ? null : e.specularMap),
        (t.specular = e.specular),
        (t.glossinessMap = void 0 === e.glossinessMap ? null : e.glossinessMap),
        (t.glossiness = e.glossiness),
        (t.alphaMap = null),
        (t.envMap = void 0 === e.envMap ? null : e.envMap),
        (t.envMapIntensity = 1),
        t
      );
    }
  }
