// source: 3329.js lines 2085-2225
class J {
    constructor() {
      this.name = E.KHR_MESH_QUANTIZATION;
    }
  }

class ee extends s._C8 {
    constructor(e, t, i, s) {
      super(e, t, i, s);
    }
    copySampleValue_(e) {
      const t = this.resultBuffer,
        i = this.sampleValues,
        s = this.valueSize,
        o = e * s * 3 + s;
      for (let e = 0; e !== s; e++) t[e] = i[o + e];
      return t;
    }
    interpolate_(e, t, i, s) {
      const o = this.resultBuffer,
        n = this.sampleValues,
        r = this.valueSize,
        a = 2 * r,
        l = 3 * r,
        c = s - t,
        h = (i - t) / c,
        u = h * h,
        d = u * h,
        m = e * l,
        p = m - l,
        f = -2 * d + 3 * u,
        g = d - u,
        v = 1 - f,
        x = g - u + h;
      for (let e = 0; e !== r; e++) {
        const t = n[p + e + r],
          i = n[p + e + a] * c,
          s = n[m + e + r],
          l = n[m + e] * c;
        o[e] = v * t + x * i + f * s + g * l;
      }
      return o;
    }
  }

const te = new s._fP();

class ie extends ee {
    interpolate_(e, t, i, s) {
      const o = super.interpolate_(e, t, i, s);
      return te.fromArray(o).normalize().toArray(o), o;
    }
  }

const se = 0,
    oe = 1,
    ne = 2,
    re = 3,
    ae = 4,
    le = 5,
    ce = 6,
    he = {
      5120: Int8Array,
      5121: Uint8Array,
      5122: Int16Array,
      5123: Uint16Array,
      5125: Uint32Array,
      5126: Float32Array,
    },
    ue = { 9728: s.TyD, 9729: s.wem, 9984: s.YLQ, 9985: s.qyh, 9986: s.aH4, 9987: s.D1R },
    de = { 33071: s.uWy, 33648: s.OoA, 10497: s.rpg },
    me = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 },
    pe = {
      POSITION: "position",
      NORMAL: "normal",
      TANGENT: "tangent",
      TEXCOORD_0: "uv",
      TEXCOORD_1: "uv2",
      COLOR_0: "color",
      WEIGHTS_0: "skinWeight",
      JOINTS_0: "skinIndex",
    },
    fe = {
      scale: "scale",
      translation: "position",
      rotation: "quaternion",
      weights: "morphTargetInfluences",
    },
    ge = { CUBICSPLINE: void 0, LINEAR: s.NMF, STEP: s.Syv },
    ve = "OPAQUE",
    xe = "MASK",
    ye = "BLEND";

function we(e, t, i) {
    for (const s in i.extensions)
      void 0 === e[s] &&
        ((t.userData.gltfExtensions = t.userData.gltfExtensions || {}),
        (t.userData.gltfExtensions[s] = i.extensions[s]));
  }

function Pe(e, t) {
    void 0 !== t.extras &&
      ("object" == typeof t.extras
        ? Object.assign(e.userData, t.extras)
        : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + t.extras));
  }

function be(e, t) {
    if ((e.updateMorphTargets(), void 0 !== t.weights))
      for (let i = 0, s = t.weights.length; i < s; i++) e.morphTargetInfluences[i] = t.weights[i];
    if (t.extras && Array.isArray(t.extras.targetNames)) {
      const i = t.extras.targetNames;
      if (e.morphTargetInfluences.length === i.length) {
        e.morphTargetDictionary = {};
        for (let t = 0, s = i.length; t < s; t++) e.morphTargetDictionary[i[t]] = t;
      } else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
    }
  }

function Se(e) {
    const t = e.extensions && e.extensions[E.KHR_DRACO_MESH_COMPRESSION];
    let i;
    return (
      (i = t
        ? "draco:" + t.bufferView + ":" + t.indices + ":" + Te(t.attributes)
        : e.indices + ":" + Te(e.attributes) + ":" + e.mode),
      i
    );
  }

function Te(e) {
    let t = "";
    const i = Object.keys(e).sort();
    for (let s = 0, o = i.length; s < o; s++) t += i[s] + ":" + e[i[s]] + ";";
    return t;
  }

function _e(e) {
    switch (e) {
      case Int8Array:
        return 1 / 127;
      case Uint8Array:
        return 1 / 255;
      case Int16Array:
        return 1 / 32767;
      case Uint16Array:
        return 1 / 65535;
      default:
        throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
    }
  }
