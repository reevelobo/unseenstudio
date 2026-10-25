// source: 3329.js lines 1419-1488
class O {
    constructor(e) {
      (this.parser = e), (this.name = E.KHR_LIGHTS_PUNCTUAL), (this.cache = { refs: {}, uses: {} });
    }
    _markDefs() {
      const e = this.parser,
        t = this.parser.json.nodes || [];
      for (let i = 0, s = t.length; i < s; i++) {
        const s = t[i];
        s.extensions &&
          s.extensions[this.name] &&
          void 0 !== s.extensions[this.name].light &&
          e._addNodeRef(this.cache, s.extensions[this.name].light);
      }
    }
    _loadLight(e) {
      const t = this.parser,
        i = "light:" + e;
      let o = t.cache.get(i);
      if (o) return o;
      const n = t.json,
        r = (((n.extensions && n.extensions[this.name]) || {}).lights || [])[e];
      let a;
      const l = new s.Ilk(16777215);
      void 0 !== r.color && l.fromArray(r.color);
      const c = void 0 !== r.range ? r.range : 0;
      switch (r.type) {
        case "directional":
          (a = new s.Ox3(l)), a.target.position.set(0, 0, -1), a.add(a.target);
          break;
        case "point":
          (a = new s.cek(l)), (a.distance = c);
          break;
        case "spot":
          (a = new s.PMe(l)),
            (a.distance = c),
            (r.spot = r.spot || {}),
            (r.spot.innerConeAngle = void 0 !== r.spot.innerConeAngle ? r.spot.innerConeAngle : 0),
            (r.spot.outerConeAngle =
              void 0 !== r.spot.outerConeAngle ? r.spot.outerConeAngle : Math.PI / 4),
            (a.angle = r.spot.outerConeAngle),
            (a.penumbra = 1 - r.spot.innerConeAngle / r.spot.outerConeAngle),
            a.target.position.set(0, 0, -1),
            a.add(a.target);
          break;
        default:
          throw new Error("THREE.GLTFLoader: Unexpected light type: " + r.type);
      }
      return (
        a.position.set(0, 0, 0),
        (a.decay = 2),
        void 0 !== r.intensity && (a.intensity = r.intensity),
        (a.name = t.createUniqueName(r.name || "light_" + e)),
        (o = Promise.resolve(a)),
        t.cache.add(i, o),
        o
      );
    }
    createNodeAttachment(e) {
      const t = this,
        i = this.parser,
        s = i.json.nodes[e],
        o = ((s.extensions && s.extensions[this.name]) || {}).light;
      return void 0 === o
        ? null
        : this._loadLight(o).then(function (e) {
            return i._getNodeRef(t.cache, o, e);
          });
    }
  }
