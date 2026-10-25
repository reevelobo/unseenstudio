import { Euler, Matrix4, Quaternion, Vector3 } from "three";

// Smooth value-noise drift used to keep the camera slightly alive (ported from the site's "brownian motion" helper).
const table = Array.from({ length: 256 }, () => Math.random());
const smooth = (t: number) => t * t * (3 - 2 * t);

function noise(x: number) {
  const i = Math.floor(x);
  const f = x - i;
  const a = table[i & 255];
  const b = table[(i + 1) & 255];
  return a + (b - a) * smooth(f);
}

function fractal(x: number, levels: number) {
  let sum = 0;
  let amp = 0.5;
  for (let i = 0; i < levels; i++) {
    sum += amp * noise(x);
    x *= 2;
    amp *= 0.5;
  }
  return sum;
}

const AMP_BOOST = 1 / 0.75;

export class BrownianMotion {
  position: Vector3;
  rotation: Quaternion;
  scale: Vector3;
  matrix: Matrix4;
  positionFrequency: number;
  rotationFrequency: number;
  positionAmplitude: number;
  rotationAmplitude: number;
  positionScale: Vector3;
  rotationScale: Vector3;
  fractalLevels: number;
  times: Float32Array<ArrayBuffer>;
  _v: Vector3;
  _e: Euler;

  constructor() {
    this.position = new Vector3();
    this.rotation = new Quaternion();
    this.scale = new Vector3(1, 1, 1);
    this.matrix = new Matrix4();
    this.positionFrequency = 0.25;
    this.rotationFrequency = 0.25;
    this.positionAmplitude = 0.3;
    this.rotationAmplitude = 0.003;
    this.positionScale = new Vector3(1, 1, 1);
    this.rotationScale = new Vector3(1, 1, 0);
    this.fractalLevels = 3;
    this.times = Float32Array.from({ length: 6 }, () => -1e4 * Math.random());
    this._v = new Vector3();
    this._e = new Euler();
  }

  update(dt = 1000 / 60) {
    for (let i = 0; i < 3; i++) this.times[i] += this.positionFrequency * dt;
    this._v
      .set(...(Array.from({ length: 3 }, (_, i) => fractal(this.times[i], this.fractalLevels)) as [number, number, number]))
      .multiply(this.positionScale)
      .multiplyScalar(this.positionAmplitude * AMP_BOOST);
    this.position.copy(this._v);

    for (let i = 0; i < 3; i++) this.times[i + 3] += this.rotationFrequency * dt;
    this._v
      .set(...(Array.from({ length: 3 }, (_, i) => fractal(this.times[i + 3], this.fractalLevels)) as [number, number, number]))
      .multiply(this.rotationScale)
      .multiplyScalar(this.rotationAmplitude * AMP_BOOST);
    this._e.set(this._v.x, this._v.y, this._v.z);
    this.rotation.setFromEuler(this._e);

    this.matrix.compose(this.position, this.rotation, this.scale);
  }
}
