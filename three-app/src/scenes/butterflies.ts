import { Color, DoubleSide, FloatType, InstancedBufferAttribute, InstancedMesh, MathUtils, PerspectiveCamera, RepeatWrapping, Scene, ShaderMaterial, Vector2, Vector3, type BufferGeometry, type IUniform, type Texture, type WebGLRenderTarget, type WebGLRenderer } from "three";
import { Sim } from "../lib/gpgpu";

import positionFrag from "../shaders/butterflies/position.frag?raw";
import velocityFrag from "../shaders/butterflies/velocity.frag?raw";
import butterflyVert from "../shaders/butterflies/butterfly.vert?raw";
import butterflyFrag from "../shaders/butterflies/butterfly.frag?raw";
import type { Loaders } from "../lib/assets";

/** Uniforms shared with the owning scene: its clock and the fog the flock fades into. */
export interface FlockGlobals {
  u_time: IUniform<number>;
  uDelta: IUniform<number>;
  fogNear: IUniform<number>;
  fogFar: IUniform<number>;
  fogColor: IUniform<Color>;
}

const FIELD = 2500; // flock bounds: x/y/z spread, in world pixels
const HALF_FIELD = 1250;
const COUNT = 120;

/**
 * Flock of butterflies steered on the GPU (separation/alignment/cohesion boids). Positions and velocities live in two
 * float textures; the butterfly mesh reads them per instance in its vertex shader and flaps its wings procedurally.
 * Moving the pointer makes new butterflies burst out of the cursor.
 */
export class ButterflyFlock extends InstancedMesh {
  renderer: WebGLRenderer;
  loaders: Loaders;
  globals: FlockGlobals;
  centralPosition = new Vector3(0, 0, -200);
  /** Pointer offset from the screen centre in px; parked off-screen when idle. */
  pointerPx = new Vector2(1e4, 1e4);
  assets!: { geometry: BufferGeometry; diffuse: Texture; normal: Texture; lighting: Texture; matcap: Texture };
  positionSim!: Sim;
  velocitySim!: Sim;
  declare material: ShaderMaterial;
  onPointerMove!: (e: PointerEvent) => void;

  constructor({ renderer, loaders, globals }: { renderer: WebGLRenderer; loaders: Loaders; globals: FlockGlobals }) {
    super(undefined, undefined, 1);
    this.renderer = renderer;
    this.loaders = loaders;
    this.globals = globals;
    this.frustumCulled = false;
  }

  async load() {
    const { gltf, texture } = this.loaders;
    const anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    const [model, diffuse, normal, lighting, matcap] = await Promise.all([
      gltf("/models/project-menu/butterfly.glb"),
      texture("/images/project-menu/butterfly-atlas-diffuse-1.png", { flipY: false, anisotropy }),
      texture("/images/project-menu/butterfly-atlas-normal-1.png", { flipY: false, anisotropy }),
      texture("/images/iri-32.png", { flipY: false }),
      texture("/images/project-model-matcap.png"),
    ]);
    this.assets = { geometry: (model.scene.children[0] as unknown as { geometry: BufferGeometry }).geometry, diffuse, normal, lighting, matcap };
  }

  build() {
    const count = COUNT;
    const positions: number[] = [];
    const velocities: number[] = [];
    for (let i = 0; i < count * 4; i += 4) {
      const x = Math.random() * FIELD - HALF_FIELD;
      const y = Math.random() * FIELD - HALF_FIELD;
      const z = 3000 * Math.random() - 2000;
      positions[i] = x + this.centralPosition.x;
      positions[i + 1] = MathUtils.mapLinear(y + this.centralPosition.y, -HALF_FIELD, FIELD, -200, 1000);
      positions[i + 2] = z + this.centralPosition.z;
      positions[i + 3] = i % 12 === 0 ? 1 : 2; // w > 1 marks butterflies allowed to respawn at the cursor
      velocities.push(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5, 1);
    }

    const shared = { uTime: this.globals.u_time, uDelta: this.globals.uDelta };
    this.positionSim = new Sim(this.renderer, {
      fragmentShader: positionFrag, data: positions, count, wrap: RepeatWrapping, type: FloatType, shared,
      uniforms: {
        u_velocity: { value: null },
        u_mouse: { value: new Vector3(1e4, 1e4, 0) },
        u_screenResolution: { value: new Vector2(innerWidth, innerHeight) },
      },
    });
    this.velocitySim = new Sim(this.renderer, {
      fragmentShader: velocityFrag, data: velocities, count, wrap: RepeatWrapping, type: FloatType, shared,
      uniforms: {
        u_position: { value: null },
        u_separationDistance: { value: 100 },
        u_alignmentDistance: { value: 5 },
        u_cohesionDistance: { value: 5 },
        u_mouse: { value: new Vector3(1e4, 1e4, 0) },
        uCentralPosition: { value: this.centralPosition },
      },
    });
    this.positionSim.uniforms.u_velocity.value = this.velocitySim.texture;
    this.velocitySim.uniforms.u_position.value = this.positionSim.texture;

    // Geometry authored in Blender units: scale up to pixels and turn the nose along +x.
    const geometry = this.assets.geometry;
    geometry.scale(16, 16, 16);
    geometry.rotateY(MathUtils.degToRad(-90));
    // The shader still uses the old attribute name for the wing atlas UVs.
    if (!geometry.attributes.uv2 && geometry.attributes.uv1) geometry.setAttribute("uv2", geometry.attributes.uv1);
    geometry.setAttribute("aFboUv", this.positionSim.fboUv);
    geometry.computeTangents();

    const scale: number[] = [];
    const atlasCell: number[] = [];
    for (let i = 0; i < count; i++) {
      scale.push(MathUtils.randFloat(0.7, 1));
      const column = MathUtils.randInt(0, 4);
      const row = MathUtils.randInt(0, 1);
      atlasCell.push(...(column === 7 && row === 1 ? [0, 0] : [column, row]));
    }
    geometry.setAttribute("aScale", new InstancedBufferAttribute(new Float32Array(scale), 1));
    geometry.setAttribute("aUvOffset", new InstancedBufferAttribute(new Float32Array(atlasCell), 2));

    this.geometry = geometry;
    this.material = new ShaderMaterial({
      vertexShader: butterflyVert,
      fragmentShader: butterflyFrag,
      uniforms: {
        ...this.globals,
        tDiffuse: { value: this.assets.diffuse },
        tNormal: { value: this.assets.normal },
        tLightingMatcap: { value: this.assets.lighting },
        tMatcap: { value: this.assets.matcap },
        tPosition: { value: null },
        tVelocity: { value: null },
        uNormalMapStrength: { value: 1 },
      },
      transparent: true,
      side: DoubleSide,
    });
    this.count = count;

    this.onPointerMove = (e) => { this.pointerPx.set(e.clientX - innerWidth / 2, e.clientY - innerHeight / 2); };
  }

  enable() {
    addEventListener("pointermove", this.onPointerMove);
  }

  disable() {
    removeEventListener("pointermove", this.onPointerMove);
    this.pointerPx.set(1e4, 1e4);
  }

  update() {
    const mouse = this.velocitySim.uniforms.u_mouse.value;
    mouse.set((0.5 * this.pointerPx.x) / (innerWidth / 2), (-0.5 * this.pointerPx.y) / (innerHeight / 2), 0.1);
    this.positionSim.uniforms.u_mouse.value.copy(mouse);
    this.positionSim.uniforms.u_screenResolution.value.set(innerWidth, innerHeight);
    this.pointerPx.set(1e4, 1e4); // a move only counts for the frame it happened in

    this.positionSim.uniforms.u_velocity.value = this.velocitySim.texture;
    this.velocitySim.uniforms.u_position.value = this.positionSim.texture;
    this.velocitySim.update();
    this.positionSim.update();
    this.positionSim.uniforms.u_velocity.value = this.velocitySim.texture;
    this.velocitySim.uniforms.u_position.value = this.positionSim.texture;
    this.material.uniforms.tPosition.value = this.positionSim.texture;
    this.material.uniforms.tVelocity.value = this.velocitySim.texture;
  }
}

/**
 * Standalone view of the flock using the project menu's camera and fog: pixel-space (1 world unit = 1 css px at z = 0),
 * camera 2000 back, fog 500..4500 fading to light grey.
 */
export class ButterflyScene {
  renderer: WebGLRenderer;
  renderTarget: WebGLRenderTarget | null = null;
  background = new Color(0xe5e5e5);
  scene = new Scene();
  camera: PerspectiveCamera;
  globals: FlockGlobals;
  flock: ButterflyFlock;

  constructor({ renderer, loaders }: { renderer: WebGLRenderer; loaders: Loaders }) {
    this.renderer = renderer;
    this.camera = new PerspectiveCamera(30, innerWidth / innerHeight, 100, 4500);
    this.camera.position.set(0, 0, 2000);
    this.globals = {
      u_time: { value: 0 },
      uDelta: { value: 0 },
      fogNear: { value: 500 },
      fogFar: { value: 4500 },
      fogColor: { value: this.background },
    };
    this.flock = new ButterflyFlock({ renderer, loaders, globals: this.globals });
    this.onResize();
  }

  async load() {
    await this.flock.load();
  }

  build() {
    this.flock.build();
    this.flock.enable();
    this.scene.add(this.flock);
    this.renderer.setClearColor(this.background, 1);
  }

  playIntro() {}

  onResize() {
    this.camera.fov = (2 * Math.atan(innerHeight / 2 / this.camera.position.z) * 180) / Math.PI;
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }

  update(elapsed: number, dt: number) {
    this.globals.u_time.value = elapsed;
    this.globals.uDelta.value = Math.min(dt, 0.016);
    this.flock.update();
    this.renderer.setRenderTarget(this.renderTarget);
    this.renderer.render(this.scene, this.camera);
  }
}
