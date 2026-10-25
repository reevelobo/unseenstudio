// source: 3329.js lines 1489-1653
class R {
    constructor() {
      this.name = E.KHR_MATERIALS_UNLIT;
    }
    getMaterialType() {
      return s.vBJ;
    }
    extendParams(e, t, i) {
      const o = [];
      (e.color = new s.Ilk(1, 1, 1)), (e.opacity = 1);
      const n = t.pbrMetallicRoughness;
      if (n) {
        if (Array.isArray(n.baseColorFactor)) {
          const t = n.baseColorFactor;
          e.color.fromArray(t), (e.opacity = t[3]);
        }
        void 0 !== n.baseColorTexture &&
          o.push(i.assignTexture(e, "map", n.baseColorTexture, s.knz));
      }
      return Promise.all(o);
    }
  }

class k {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_MATERIALS_EMISSIVE_STRENGTH);
    }
    extendMaterialParams(e, t) {
      const i = this.parser.json.materials[e];
      if (!i.extensions || !i.extensions[this.name]) return Promise.resolve();
      const s = i.extensions[this.name].emissiveStrength;
      return void 0 !== s && (t.emissiveIntensity = s), Promise.resolve();
    }
  }

class I {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_MATERIALS_CLEARCOAT);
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
      if (
        (void 0 !== r.clearcoatFactor && (t.clearcoat = r.clearcoatFactor),
        void 0 !== r.clearcoatTexture &&
          n.push(i.assignTexture(t, "clearcoatMap", r.clearcoatTexture)),
        void 0 !== r.clearcoatRoughnessFactor &&
          (t.clearcoatRoughness = r.clearcoatRoughnessFactor),
        void 0 !== r.clearcoatRoughnessTexture &&
          n.push(i.assignTexture(t, "clearcoatRoughnessMap", r.clearcoatRoughnessTexture)),
        void 0 !== r.clearcoatNormalTexture &&
          (n.push(i.assignTexture(t, "clearcoatNormalMap", r.clearcoatNormalTexture)),
          void 0 !== r.clearcoatNormalTexture.scale))
      ) {
        const e = r.clearcoatNormalTexture.scale;
        t.clearcoatNormalScale = new s.FM8(e, e);
      }
      return Promise.all(n);
    }
  }

class F {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_MATERIALS_IRIDESCENCE);
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? s.EJi : null;
    }
    extendMaterialParams(e, t) {
      const i = this.parser,
        s = i.json.materials[e];
      if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
      const o = [],
        n = s.extensions[this.name];
      return (
        void 0 !== n.iridescenceFactor && (t.iridescence = n.iridescenceFactor),
        void 0 !== n.iridescenceTexture &&
          o.push(i.assignTexture(t, "iridescenceMap", n.iridescenceTexture)),
        void 0 !== n.iridescenceIor && (t.iridescenceIOR = n.iridescenceIor),
        void 0 === t.iridescenceThicknessRange && (t.iridescenceThicknessRange = [100, 400]),
        void 0 !== n.iridescenceThicknessMinimum &&
          (t.iridescenceThicknessRange[0] = n.iridescenceThicknessMinimum),
        void 0 !== n.iridescenceThicknessMaximum &&
          (t.iridescenceThicknessRange[1] = n.iridescenceThicknessMaximum),
        void 0 !== n.iridescenceThicknessTexture &&
          o.push(i.assignTexture(t, "iridescenceThicknessMap", n.iridescenceThicknessTexture)),
        Promise.all(o)
      );
    }
  }

class D {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_MATERIALS_SHEEN);
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? s.EJi : null;
    }
    extendMaterialParams(e, t) {
      const i = this.parser,
        o = i.json.materials[e];
      if (!o.extensions || !o.extensions[this.name]) return Promise.resolve();
      const n = [];
      (t.sheenColor = new s.Ilk(0, 0, 0)), (t.sheenRoughness = 0), (t.sheen = 1);
      const r = o.extensions[this.name];
      return (
        void 0 !== r.sheenColorFactor && t.sheenColor.fromArray(r.sheenColorFactor),
        void 0 !== r.sheenRoughnessFactor && (t.sheenRoughness = r.sheenRoughnessFactor),
        void 0 !== r.sheenColorTexture &&
          n.push(i.assignTexture(t, "sheenColorMap", r.sheenColorTexture, s.knz)),
        void 0 !== r.sheenRoughnessTexture &&
          n.push(i.assignTexture(t, "sheenRoughnessMap", r.sheenRoughnessTexture)),
        Promise.all(n)
      );
    }
  }

class z {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_MATERIALS_TRANSMISSION);
    }
    getMaterialType(e) {
      const t = this.parser.json.materials[e];
      return t.extensions && t.extensions[this.name] ? s.EJi : null;
    }
    extendMaterialParams(e, t) {
      const i = this.parser,
        s = i.json.materials[e];
      if (!s.extensions || !s.extensions[this.name]) return Promise.resolve();
      const o = [],
        n = s.extensions[this.name];
      return (
        void 0 !== n.transmissionFactor && (t.transmission = n.transmissionFactor),
        void 0 !== n.transmissionTexture &&
          o.push(i.assignTexture(t, "transmissionMap", n.transmissionTexture)),
        Promise.all(o)
      );
    }
  }

class G {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_MATERIALS_VOLUME);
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
      (t.thickness = void 0 !== r.thicknessFactor ? r.thicknessFactor : 0),
        void 0 !== r.thicknessTexture &&
          n.push(i.assignTexture(t, "thicknessMap", r.thicknessTexture)),
        (t.attenuationDistance = r.attenuationDistance || 0);
      const a = r.attenuationColor || [1, 1, 1];
      return (t.attenuationColor = new s.Ilk(a[0], a[1], a[2])), Promise.all(n);
    }
  }
