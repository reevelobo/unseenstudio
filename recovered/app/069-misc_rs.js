// source: 3329.js lines 9298-9383
var rs = i(441);

function as() {
    (this.position = new s.Pa4()),
      (this.rotation = new s._fP()),
      (this.scale = new s.Pa4(1, 1, 1)),
      (this.matrix = new s.yGw()),
      (this.enablePositionNoise = !0),
      (this.enableRotationNoise = !0),
      (this.positionFrequency = 0.25),
      (this.rotationFrequency = 0.25),
      (this.positionAmplitude = 0.3),
      (this.rotationAmplitude = 0.003),
      (this.positionScale = new s.Pa4(1, 1, 1)),
      (this.rotationScale = new s.Pa4(1, 1, 0)),
      (this.positionFractalLevel = 3),
      (this.rotationFractalLevel = 3),
      (this.times = new Float32Array(6)),
      this.rehash();
  }

var ls = as;

const cs = as.prototype;

(cs.rehash = function () {
    for (let e = 0; e < 6; e++) this.times[e] = -1e4 * Math.random();
  }),
    (cs.update = function (e) {
      let t;
      if (((e = void 0 === e ? 1e3 / 60 : e), this.enablePositionNoise)) {
        for (t = 0; t < 3; t++) this.times[t] += this.positionFrequency * e;
        us.set(
          ps(this.times[0], this.positionFractalLevel),
          ps(this.times[1], this.positionFractalLevel),
          ps(this.times[2], this.positionFractalLevel),
        ),
          us.multiply(this.positionScale),
          us.multiplyScalar(this.positionAmplitude * ds),
          this.position.copy(us);
      }
      if (this.enableRotationNoise) {
        for (t = 0; t < 3; t++) this.times[t + 3] += this.rotationFrequency * e;
        us.set(
          ps(this.times[3], this.rotationFractalLevel),
          ps(this.times[4], this.rotationFractalLevel),
          ps(this.times[5], this.rotationFractalLevel),
        ),
          us.multiply(this.rotationScale),
          us.multiplyScalar(this.rotationAmplitude * ds),
          hs.set(us.x, us.y, us.z),
          this.rotation.setFromEuler(hs);
      }
      this.matrix.compose(this.position, this.rotation, this.scale);
    });

const hs = new s.USm(),
    us = new s.Pa4(),
    ds = 1 / 0.75;

const ms = new (function () {
    let e = 1,
      t = 1;
    const i = [];
    for (let e = 0; e < 256; ++e) i.push(Math.random());
    const s = function (e, t, i) {
      return e * (1 - i) + t * i;
    };
    return {
      getVal: function (o) {
        const n = o * t,
          r = Math.floor(n),
          a = n - r,
          l = a * a * (3 - 2 * a),
          c = 255 & r,
          h = (c + 1) & 255;
        return s(i[c], i[h], l) * e;
      },
      setAmplitude: function (t) {
        e = t;
      },
      setScale: function (e) {
        t = e;
      },
    };
  })();

function ps(e, t) {
    let i = 0,
      s = 0.5;
    for (let o = 0; o < t; o++) (i += s * ms.getVal(e)), (e *= 2), (s *= 0.5);
    return i;
  }
