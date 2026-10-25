import { LinearFilter, Raycaster, RepeatWrapping, Vector2, type Camera, type IUniform, type Object3D, type Texture, type WebGLRenderer } from "three";
import { Sim } from "./gpgpu";
import velocityFrag from "../shaders/fluid/velocity.frag?raw";
import divergenceFrag from "../shaders/fluid/divergence.frag?raw";
import pressureFrag from "../shaders/fluid/pressure.frag?raw";
import subtractFrag from "../shaders/fluid/subtract.frag?raw";

export interface FluidSettings { resolution: number; force: number; iterations: number; mouseRadius: number; pressure: number; viscosity: number; forceClamp: number | false }

export interface FluidOptions {
  pointer: Vector2;
  camera: Camera;
  object: Object3D | null;
  fluid?: Partial<FluidSettings>;
  shared?: { uTime?: IUniform<number>; uDelta?: IUniform<number> };
}

const DEFAULTS: FluidSettings = { resolution: 256, force: 50, iterations: 2, mouseRadius: 0.008, pressure: 0.999, viscosity: 0.999, forceClamp: false };

/**
 * Stable-fluids style velocity field that the pointer stirs. The pointer is raycast onto `object` so the field lives
 * in that object's UV space; `velocitySim.texture` is what water and text distortion shaders sample.
 */
export class FluidSim {
  /** Normalised device coordinates of the pointer. */
  pointer: Vector2;
  camera: Camera;
  /** `null` drives the field from the pointer in screen space (0..1) instead of raycasting. */
  object: Object3D | null;
  fluid: FluidSettings;
  raycaster: Raycaster;
  prevMouse: Vector2;
  pointerMoved: boolean;
  screenUv: Vector2;
  onPointerMove: (e: PointerEvent) => void;
  velocitySim: Sim;
  divergenceSim: Sim;
  pressureSim: Sim;
  subtractSim: Sim;

  constructor(renderer: WebGLRenderer, { pointer, camera, object, fluid = {}, shared = {} }: FluidOptions) {
    this.pointer = pointer;
    this.camera = camera;
    this.object = object;
    this.fluid = { ...DEFAULTS, ...fluid };
    this.raycaster = new Raycaster();
    this.prevMouse = new Vector2();
    this.pointerMoved = false;
    this.screenUv = new Vector2();
    this.onPointerMove = (e) => {
      this.pointerMoved = true;
      this.screenUv.set(e.clientX / innerWidth, 1 - e.clientY / innerHeight);
    };

    const { resolution: size } = this.fluid;
    const common = { width: size, height: size, filter: LinearFilter, shared };
    this.velocitySim = new Sim(renderer, {
      ...common, wrap: RepeatWrapping, fragmentShader: velocityFrag,
      uniforms: {
        uMouse: { value: new Vector2(-1, -1) },
        uPrevMouse: { value: new Vector2(-1, -1) },
        uMouseVelocity: { value: new Vector2() },
        uForce: { value: new Vector2() },
        uMouseRadius: { value: this.fluid.mouseRadius },
        uPressure: { value: this.fluid.pressure },
      },
    });
    this.divergenceSim = new Sim(renderer, {
      ...common, wrap: RepeatWrapping, fragmentShader: divergenceFrag, pingPong: false,
      uniforms: { uVelocity: { value: this.velocitySim.texture }, uViscosity: { value: this.fluid.viscosity } },
    });
    this.pressureSim = new Sim(renderer, {
      ...common, wrap: RepeatWrapping, fragmentShader: pressureFrag,
      uniforms: { uDivergence: { value: this.divergenceSim.texture }, uAlpha: { value: -1 }, uBeta: { value: 0.25 } },
    });
    this.subtractSim = new Sim(renderer, {
      ...common, wrap: RepeatWrapping, fragmentShader: subtractFrag,
      uniforms: { uPressure: { value: this.pressureSim.texture }, uVelocity: { value: this.velocitySim.texture } },
    });
  }

  get texture(): Texture {
    return this.velocitySim.texture;
  }

  enable() {
    addEventListener("pointermove", this.onPointerMove);
  }

  disable() {
    removeEventListener("pointermove", this.onPointerMove);
  }

  /** Turns the pointer into a stirring force in UV space for this frame. */
  updatePointer() {
    const u = this.velocitySim.uniforms;
    u.uPrevMouse.value.copy(this.prevMouse);

    if (this.pointerMoved) {
      let uv: Vector2 | undefined = this.screenUv;
      if (this.object) {
        this.raycaster.setFromCamera(this.pointer, this.camera);
        uv = this.raycaster.intersectObject(this.object)[0]?.uv;
      }
      if (uv) {
        const { x, y } = uv;
        if (this.prevMouse.x === -1 && this.prevMouse.y === -1) this.prevMouse.set(x, y);
        u.uMouse.value.set(x, y);
        u.uForce.value.set((x - this.prevMouse.x) * this.fluid.force, (y - this.prevMouse.y) * this.fluid.force);
        if (this.fluid.forceClamp) u.uForce.value.clampScalar(-this.fluid.forceClamp, this.fluid.forceClamp);
        this.prevMouse.set(x, y);
      } else {
        this.stop();
      }
      this.pointerMoved = false;
    } else {
      this.stop();
    }

    u.uMouseVelocity.value.set((u.uMouse.value.x - u.uPrevMouse.value.x) / 16, (u.uMouse.value.y - u.uPrevMouse.value.y) / 16);
  }

  stop() {
    const u = this.velocitySim.uniforms;
    u.uMouse.value.set(-1, -1);
    u.uForce.value.set(0, 0);
    this.prevMouse.set(-1, -1);
  }

  update() {
    this.updatePointer();
    this.velocitySim.update();

    this.divergenceSim.uniforms.uVelocity.value = this.velocitySim.texture;
    this.divergenceSim.update();

    this.pressureSim.uniforms.uDivergence.value = this.divergenceSim.texture;
    for (let i = 0; i < this.fluid.iterations; i++) this.pressureSim.update();

    this.subtractSim.uniforms.uPressure.value = this.pressureSim.texture;
    this.subtractSim.uniforms.uVelocity.value = this.velocitySim.texture;
    this.subtractSim.update();

    // Projected (divergence-free) velocity becomes the next frame's advection source.
    this.velocitySim.uniforms.uTexture.value = this.subtractSim.texture;
    this.velocitySim.update(false);
  }

  dispose() {
    this.disable();
    [this.velocitySim, this.divergenceSim, this.pressureSim, this.subtractSim].forEach((s) => s.dispose());
  }
}
