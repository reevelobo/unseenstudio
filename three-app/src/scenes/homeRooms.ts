import gsap from "gsap";
import { BackSide, Box3, BufferAttribute, CatmullRomCurve3, Color, DataTexture, DoubleSide, EquirectangularReflectionMapping, Euler, Group, InstancedBufferAttribute, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, MathUtils, Matrix4, Mesh, MeshBasicMaterial, MeshMatcapMaterial, Object3D, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Quaternion, RGBAFormat, RawShaderMaterial, RepeatWrapping, Scene, ShaderMaterial, SphereGeometry, Vector2, Vector3, WebGLRenderTarget, type BufferGeometry, type IUniform, type Texture } from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { Text } from "troika-three-text";
import { BrownianMotion } from "../lib/brownian";
import { FluidSim } from "../lib/fluid";

import landVert from "../shaders/home/land.vert?raw";
import landFrag from "../shaders/home/land.frag?raw";
import grassVert from "../shaders/home/grass.vert?raw";
import grassFrag from "../shaders/home/grass.frag?raw";
import waterVert from "../shaders/home/water.vert?raw";
import waterFrag from "../shaders/home/water.frag?raw";
import { CSS3DObject, CSS3DRenderer } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import textVert from "../shaders/home/text.vert?raw";
import textFrag from "../shaders/home/text.frag?raw";
import particlesVert from "../shaders/home/particles.vert?raw";
import particlesFrag from "../shaders/home/particles.frag?raw";
import type { Chrome } from "../app/chrome";
import type { AppScene, SceneDeps } from "../types/scene";

const FONTS: Record<"montreal" | "saol", { url: string; sdfGlyphSize: number }> = {
  montreal: { url: "/fonts/NeueMontreal-Regular.woff", sdfGlyphSize: 128 },
  saol: { url: "/fonts/SaolDisplay-LightItalic.woff", sdfGlyphSize: 128 },
};

const TEXT_COLOR = 0x353535;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));

/** The page furniture that hangs in the room as CSS 3D (taken from the mounted chrome). */
type RoomOverlays = Partial<Pick<Chrome, "viewProjects" | "contact">>;

export class HomeRooms implements AppScene {
  overlays: RoomOverlays;
  renderer: SceneDeps["renderer"];
  mouse: Vector2;
  loaders: SceneDeps["loaders"];
  /** Home view (camera at the end of the path) vs contact view (start of the path). */
  isHome: boolean;
  scene = new Scene();
  camera: PerspectiveCamera;
  time: IUniform<number> = { value: 0 };
  delta: IUniform<number> = { value: 0 };
  /** Where the scene renders: null for the canvas, or a post-processing target. */
  renderTarget: WebGLRenderTarget | null = null;
  cameraPathProgress: number;
  cameraYOffset = 0;
  options = {
    mouseMoveAngleX: 0.135,
    mouseMoveAngleY: 0.035,
    cameraZOffset: 0.1,
    cameraTranslateZ: 0,
    cameraMotionPosAmplitude: 0.026,
    cameraMotionRotAmplitude: 0.0132,
    cameraMotionPosFrequency: 0.21,
    cameraMotionRotFrequency: 0.59,
  };
  smoothMouse = new Vector2();
  smoothMouse2 = new Vector2();
  blackTexture: DataTexture;
  dummy = new Object3D();
  textFramesLeft = 0;
  _q = new Quaternion();
  _e = new Euler();
  assets: { models: Record<string, Mesh>; textures: Record<string, Texture>; objectsData?: Object3D } = { models: {}, textures: {} };
  brownian!: BrownianMotion;
  objectsData: Record<string, Object3D> = {};
  container!: Group;
  ballContainer!: Group;
  ball!: Mesh<SphereGeometry, MeshMatcapMaterial>;
  world!: Mesh<SphereGeometry, MeshBasicMaterial>;
  grassUniforms!: { baseColor: IUniform<Color>; noise: IUniform<Texture>; fogNear: IUniform<number>; fogFar: IUniform<number>; fogColor: IUniform<Color> };
  land!: Mesh<BufferGeometry, ShaderMaterial>;
  grass!: InstancedMesh<PlaneGeometry, RawShaderMaterial>;
  water!: Reflector;
  reflectionIgnored: Object3D[] = [];
  textScene!: Scene;
  textCamera!: OrthographicCamera;
  textRT!: WebGLRenderTarget;
  homeText!: Group;
  homeTextMesh!: Mesh<PlaneGeometry, ShaderMaterial>;
  particles!: InstancedMesh<PlaneGeometry, ShaderMaterial>;
  cameraCurve!: CatmullRomCurve3;
  targetCurve!: CatmullRomCurve3;
  fluidSim!: FluidSim;
  textFluidSim!: FluidSim;
  css?: CSS3DRenderer;
  cssScene!: Scene;
  viewProjects3D?: CSS3DObject;
  contact3D?: CSS3DObject;
  onProjectsEnter!: () => void;
  onProjectsLeave!: () => void;
  cssActive = false;
  intro: { start: number; seconds: number; from: number; to: number } | null = null;
  textReveal: { start: number; seconds: number } | null = null;

  constructor({ renderer, mouse, loaders, isHome = true, overlays = {} }: SceneDeps & { isHome?: boolean; overlays?: RoomOverlays }) {
    this.overlays = overlays;
    this.renderer = renderer;
    this.mouse = mouse;
    this.loaders = loaders;
    this.isHome = isHome;

    this.camera = new PerspectiveCamera(30, innerWidth / innerHeight, 0.001, 2);
    this.camera.setFocalLength(innerWidth >= 768 ? 36 : 42);

    this.cameraPathProgress = isHome ? 1 : 0;
    this.blackTexture = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, RGBAFormat);
    this.blackTexture.needsUpdate = true;
  }

  async load() {
    const { gltf, ktx, texture } = this.loaders;
    const models = {
      homeRoom: "room-1.glb", contactRoom: "room-2.glb", chair: "chair.glb", pillows: "pillows.glb",
      rocks: "rocks.glb", table: "table-3.glb", land: "land-group.glb",
    };
    const textures = {
      homeRoom: "room-1", contactRoom: "room-2", chair: "chair", pillows: "pillows", rock: "rocks",
      table: "table", pearlMatcap: "pearl-matcap", particle: "particles", skymap: "skymap-tile", aoMap: "ao",
    };
    await Promise.all([
      ...Object.entries(models).map(async ([k, f]) => {
        this.assets.models[k] = (await gltf(`/models/home/${f}`)).scene.children[0] as Mesh;
      }),
      ...Object.entries(textures).map(async ([k, f]) => {
        this.assets.textures[k] = await ktx(`/images/home/${f}.ktx2`);
      }),
      texture("/images/home/blade.jpg").then((t) => (this.assets.textures.blade = t)),
      texture("/images/gradient-noise.jpg", { repeat: true }).then((t) => (this.assets.textures.gradientNoise = t)),
      gltf("/models/home/objectsData.glb").then((g) => (this.assets.objectsData = g.scene)),
    ]);
  }

  build() {
    this.brownian = new BrownianMotion();
    this.brownian.positionAmplitude = this.options.cameraMotionPosAmplitude;
    this.brownian.rotationAmplitude = this.options.cameraMotionRotAmplitude;
    this.brownian.positionFrequency = this.options.cameraMotionPosFrequency;
    this.brownian.rotationFrequency = this.options.cameraMotionRotFrequency;
    this.brownian.positionScale.multiplyScalar(0.1);

    // Blender-exported empties carry the placement of every prop plus the camera/target spline points.
    const objectsRoot = this.assets.objectsData;
    if (!objectsRoot) throw new Error("objectsData.glb was not loaded");
    for (const child of objectsRoot.children) this.objectsData[child.name] = child;

    this.container = new Group();
    this.scene.add(this.container);

    this.buildObjects();
    this.buildLand();
    this.buildWater();
    this.buildText();
    this.buildParticles();
    this.buildCameraPaths();
    this.buildFluid();
    this.buildOverlays();
  }

  /** The water mirror's shader uniforms (Reflector types its material loosely). */
  private get waterUniforms() {
    return (this.water.material as ShaderMaterial).uniforms;
  }

  place<T extends Object3D>(object: T, name: string): T {
    const src = this.objectsData[name];
    object.position.copy(src.position);
    object.rotation.copy(src.rotation);
    object.scale.copy(src.scale);
    return object;
  }

  bakedMesh(modelKey: string, textureKey: string, objectName: string, materialOptions: ConstructorParameters<typeof MeshBasicMaterial>[0] = {}) {
    const mesh = this.assets.models[modelKey];
    mesh.material = new MeshBasicMaterial({ map: this.assets.textures[textureKey], ...materialOptions });
    this.place(mesh, objectName);
    this.container.add(mesh);
    return mesh;
  }

  buildObjects() {
    const { textures } = this.assets;
    const sky = textures.skymap;
    sky.mapping = EquirectangularReflectionMapping;
    sky.wrapS = sky.wrapT = RepeatWrapping;
    sky.repeat.set(6, 6);
    sky.offset.set(0, 1.254);

    this.bakedMesh("homeRoom", "homeRoom", "room-1");
    this.bakedMesh("contactRoom", "contactRoom", "room-2");
    this.bakedMesh("chair", "chair", "chair");
    this.bakedMesh("pillows", "pillows", "pillow");
    this.bakedMesh("rocks", "rock", "rock");
    this.bakedMesh("table", "table", "table-3", { envMap: sky, reflectivity: 1 });

    // The pearl sphere on the steps.
    this.ballContainer = this.place(new Group(), "sphere");
    this.ballContainer.scale.setScalar(0.01);
    const sphereGeo = new SphereGeometry(1, 20, 20);
    sphereGeo.computeBoundingBox();
    this.ball = new Mesh(sphereGeo, new MeshMatcapMaterial({ matcap: textures.pearlMatcap }));
    this.ball.position.y = (sphereGeo.boundingBox as Box3).max.z;
    this.ballContainer.add(this.ball);
    this.container.add(this.ballContainer);

    // Sky dome: the tiled skymap on the inside of a low-poly sphere that slowly rotates.
    this.world = new Mesh(
      new SphereGeometry(1, 6, 6),
      new MeshBasicMaterial({ color: 0xffffff, map: sky, side: BackSide, fog: false }),
    );
    this.container.add(this.world);
  }

  buildLand() {
    const fog = { near: { value: 0.29 }, far: { value: 1.09 }, color: { value: new Color(0xe0bdcf) } };
    this.grassUniforms = {
      baseColor: { value: new Color(0xdbc0cc) },
      noise: { value: this.assets.textures.gradientNoise },
      fogNear: fog.near, fogFar: fog.far, fogColor: fog.color,
    };

    this.land = this.assets.models.land as Mesh<BufferGeometry, ShaderMaterial>;
    this.land.material = new ShaderMaterial({
      vertexShader: landVert,
      fragmentShader: landFrag,
      uniforms: {
        u_baseColor: this.grassUniforms.baseColor,
        u_gradientNoiseTexture: this.grassUniforms.noise,
        u_time: this.time,
        fogNear: fog.near, fogFar: fog.far, fogColor: fog.color,
      },
    });
    this.place(this.land, "land");
    this.container.add(this.land);

    // Blades are scattered over the land's surface, one thin curved plane each.
    const count = innerWidth >= 1024 ? 25000 : innerWidth >= 768 ? 15000 : 5000;
    const sampler = new MeshSurfaceSampler(new Mesh(this.land.geometry.clone().toNonIndexed())).build();
    const blade = new PlaneGeometry(0.01, 1, 2, 5);
    blade.applyMatrix4(new Matrix4().makeTranslation(0, -0.5, 0));
    blade.applyMatrix4(new Matrix4().makeRotationX(-Math.PI));
    const pos = blade.attributes.position.array as Float32Array;
    for (let i = 0; i < pos.length; i += 3) if (pos[i] === 0) pos[i + 2] = 0.005;

    this.grass = new InstancedMesh(
      blade,
      new RawShaderMaterial({
        vertexShader: grassVert,
        fragmentShader: grassFrag,
        uniforms: {
          u_baseColor: this.grassUniforms.baseColor,
          u_time: this.time,
          u_blade: { value: this.assets.textures.blade },
          u_noise: this.grassUniforms.noise,
          u_color1: { value: new Color(0xffd8e7) },
          u_color2: { value: new Color(0xd48ec0) },
          fogNear: fog.near, fogFar: fog.far, fogColor: fog.color,
        },
        side: DoubleSide,
      }),
      count,
    );
    const p = new Vector3();
    const n = new Vector3();
    for (let i = 0; i < count; i++) {
      sampler.sample(p, n);
      this.dummy.position.copy(p);
      this.dummy.scale.set(0.07, 0.005, 0.07);
      this.dummy.rotation.set(0, MathUtils.randFloat(-0.5, 0.5), 0);
      this.dummy.updateMatrix();
      this.grass.setMatrixAt(i, this.dummy.matrix);
      // x = instance id (the shader derives its noise lookup from it)
      this.grass.setColorAt(i, new Color(i, (i % 256) / 256, Math.floor(i / 256) / 256));
    }
    this.place(this.grass, "land");
    this.container.add(this.grass);
  }

  buildWater() {
    const dpr = this.renderer.getPixelRatio();
    this.water = new Reflector(new PlaneGeometry(), {
      textureWidth: Math.round(innerWidth * dpr * 0.5),
      textureHeight: Math.round(innerHeight * dpr * 0.5),
      clipBias: 0.003,
      multisample: 0,
      shader: {
        name: "HomeWater",
        uniforms: {
          color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
          uNoiseTexture: { value: null }, uAOTexture: { value: null }, uFluidTexture: { value: null },
          uTime: { value: 0 }, uResolution: { value: new Vector2() }, uColor: { value: new Color(0xe2d7f6) },
          uBaseLod: { value: 1 }, uDistortionAmount: { value: 0.013 }, uReflectionIntensity: { value: 0.24 },
        },
        vertexShader: waterVert,
        fragmentShader: waterFrag,
      },
    });
    // Blurred reflections come from sampling the mip chain of the mirror render target.
    // three builds a mip chain the moment it first allocates a target, before anything has been drawn into it, which
    // Firefox logs as "generateMipmap: ... incurring lazy initialization". So the target is allocated and cleared first,
    // and only then switched to mipmapped sampling.
    const rt = this.water.getRenderTarget();
    const previous = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(rt);
    this.renderer.clear();
    this.renderer.setRenderTarget(previous);
    rt.texture.generateMipmaps = true;
    rt.texture.minFilter = LinearMipmapLinearFilter;
    rt.texture.magFilter = LinearFilter;

    const u = this.waterUniforms;
    u.uNoiseTexture.value = this.assets.textures.gradientNoise;
    u.uAOTexture.value = this.assets.textures.aoMap;
    u.uFluidTexture.value = this.blackTexture; // replaced by the fluid simulation scene later
    u.uTime = this.time;
    u.uResolution.value.set(innerWidth * dpr, innerHeight * dpr);

    this.water.rotation.x = MathUtils.degToRad(-90);
    this.water.position.set(-0.1193, 0.007851, 0.048929);
    this.water.scale.setScalar(0.5);
    this.container.add(this.water);

    // The mirror pass should not see things that don't belong in a reflection (floating text, particles).
    const renderMirror = this.water.onBeforeRender;
    this.water.onBeforeRender = (...args) => {
      this.reflectionIgnored.forEach((o) => (o.visible = false));
      renderMirror.apply(this.water, args);
      this.reflectionIgnored.forEach((o) => (o.visible = true));
    };
  }

  buildText() {
    const dpr = this.renderer.getPixelRatio();
    this.textScene = new Scene();
    this.textCamera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 2);
    this.textCamera.position.z = 1;
    this.textRT = new WebGLRenderTarget(innerWidth * dpr * 0.5, innerHeight * dpr * 0.5);

    const makeText = (props: Partial<Text>) => {
      const t = new Text();
      Object.assign(t, { anchorX: "center", anchorY: "middle", color: TEXT_COLOR, ...props });
      return t;
    };
    this.homeText = new Group();
    const intro = makeText({
      text: "A BRAND, DIGITAL & MOTION STUDIO", font: FONTS.montreal.url, fontSize: 0.0014,
      letterSpacing: -0.01, sdfGlyphSize: FONTS.montreal.sdfGlyphSize, textAlign: "center",
    });
    intro.position.y = intro.fontSize / 2 + 0.0082;
    const line1 = makeText({
      text: "Creating the", font: FONTS.saol.url, fontSize: 0.009, letterSpacing: -0.04,
      sdfGlyphSize: FONTS.saol.sdfGlyphSize,
    });
    line1.position.y = line1.fontSize / 2 - 4e-4;
    const line2 = makeText({
      text: "unexpected", font: FONTS.montreal.url, fontSize: 0.009, letterSpacing: -0.02,
      sdfGlyphSize: FONTS.montreal.sdfGlyphSize, textAlign: "center",
    });
    line2.position.y = -line2.fontSize / 2 + 4e-4;
    this.homeText.add(intro, line1, line2);
    this.textScene.add(this.homeText);

    this.homeTextMesh = new Mesh(
      new PlaneGeometry(),
      new ShaderMaterial({
        vertexShader: textVert,
        fragmentShader: textFrag,
        uniforms: {
          uTexture: { value: this.textRT.texture },
          uOpacity: { value: 0 },
          uFluidTexture: { value: this.blackTexture },
          uTextColor1: { value: new Color(0xffffff) },
          uTextColor2: { value: new Color(0xeeddff) },
          uTextColor3: { value: new Color(0xb5d4ff) },
          uTextColor4: { value: new Color(0xf4f4ff) },
          uProgress: { value: 0 },
        },
        transparent: true,
      }),
    );
    this.homeTextMesh.position.copy(this.objectsData.ho.position);
    this.homeTextMesh.rotation.y = -this.objectsData.ho.rotation.z;
    this.container.add(this.homeTextMesh);
    this.reflectionIgnored.push(this.homeTextMesh);

    // Once the glyphs are laid out, size the quad (and the ortho camera) to the text block.
    const texts = [intro, line1, line2];
    let pending = texts.length;
    texts.forEach((t) => t.sync(() => {
      if (--pending > 0) return;
      new Box3().setFromObject(this.homeText).getSize(this.homeTextMesh.scale);
      this.homeTextMesh.scale.x *= 1.08;
      this.homeTextMesh.scale.y *= 1.08;
      this.homeTextMesh.scale.z = 1;
      const hw = this.homeTextMesh.scale.x / 2;
      const hh = this.homeTextMesh.scale.y / 2;
      Object.assign(this.textCamera, { left: -hw, right: hw, top: hh, bottom: -hh });
      this.textCamera.updateProjectionMatrix();
      this.textFramesLeft = 60; // glyph textures upload lazily; re-render the text target for a moment
    }));
  }

  buildParticles() {
    const count = 300;
    this.particles = new InstancedMesh(
      new PlaneGeometry(0.001, 0.001),
      new ShaderMaterial({
        vertexShader: particlesVert,
        fragmentShader: particlesFrag,
        uniforms: {
          u_baseColor: { value: new Color(0xf4f0ef) },
          u_time: this.time,
          u_particleTex: { value: this.assets.textures.particle },
          u_lightPos: { value: new Vector3(0.79, 0.24, 0.63) },
        },
        transparent: true,
        depthWrite: false,
      }),
      count,
    );
    const progress = new Float32Array(count);
    const sprite = new Float32Array(count);
    this.dummy.rotation.set(0, 0, 0);
    this.dummy.scale.setScalar(1);
    for (let i = 0; i < count; i++) {
      this.dummy.position.set(MathUtils.randFloat(-0.2, 0.05), 0.09, MathUtils.randFloat(-0.1, 0.3));
      this.dummy.updateMatrix();
      this.particles.setMatrixAt(i, this.dummy.matrix);
      progress[i] = Math.random();
      sprite[i] = i % 8;
    }
    this.particles.geometry.setAttribute("a_progress", new InstancedBufferAttribute(progress, 1));
    this.particles.geometry.setAttribute("a_uv", new InstancedBufferAttribute(sprite, 1));
    this.container.add(this.particles);
    this.reflectionIgnored.push(this.particles);
  }

  buildCameraPaths() {
    const points = (group: Object3D) => group.children.map((c) => c.position);
    this.cameraCurve = new CatmullRomCurve3(points(this.objectsData.cam));
    this.targetCurve = new CatmullRomCurve3(points(this.objectsData.tgt));
  }

  /** Pointer-driven fluid fields in the water's and the headline's UV space; both distort what they sample. */
  buildFluid() {
    const shared = { uTime: this.time, uDelta: this.delta };
    this.fluidSim = new FluidSim(this.renderer, { pointer: this.mouse, camera: this.camera, object: this.water, shared });
    this.textFluidSim = new FluidSim(this.renderer, {
      pointer: this.mouse, camera: this.camera, object: this.homeTextMesh, shared,
      fluid: { resolution: 128, force: 20, iterations: 1, mouseRadius: 0.2, pressure: 0.999, viscosity: 0.999, forceClamp: false },
    });
    this.waterUniforms.uFluidTexture.value = this.fluidSim.texture;
    this.homeTextMesh.material.uniforms.uFluidTexture.value = this.textFluidSim.texture;
  }

  /**
   * The "View our work" button and the contact block are real HTML hanging in the room: a CSS 3D layer is rendered with
   * the same camera, so they sit on the headline's plane (and the contact wall) and move with every camera glide.
   * Positions are in thousandths so the CSS pixel scale matches the scene's metre scale.
   */
  buildOverlays() {
    const { viewProjects, contact } = this.overlays;
    if (!viewProjects && !contact) return;
    this.css = new CSS3DRenderer();
    this.css.setSize(innerWidth, innerHeight);
    Object.assign(this.css.domElement.style, { position: "fixed", inset: "0", zIndex: "45", pointerEvents: "none" });
    document.body.append(this.css.domElement);
    this.cssScene = new Scene();
    const hang = (element: HTMLElement, source: { position: Vector3; rotation: { y: number } }, dy = 0) => {
      const object = new CSS3DObject(element);
      object.position.copy(source.position).multiplyScalar(1e3);
      object.position.y += dy;
      object.rotation.y = source.rotation.y;
      this.cssScene.add(object);
      return object;
    };
    if (viewProjects) this.viewProjects3D = hang(viewProjects, this.homeTextMesh, -13);
    if (contact) {
      const wall = this.objectsData.conta;
      this.contact3D = hang(contact, { position: wall.position, rotation: { y: -wall.rotation.z } });
    }
    this.onProjectsEnter = () => { gsap.to(this.options, { cameraTranslateZ: -0.005, overwrite: true, duration: 2, ease: "power2.out" }); };
    this.onProjectsLeave = () => { gsap.to(this.options, { cameraTranslateZ: 0, overwrite: true, duration: 1, ease: "power2.out" }); };
  }

  /** Renders the HTML layer; its scale cancels the camera's perspective so 1 CSS px is where the button was authored. */
  updateOverlays() {
    if (!this.css || !this.cssActive) return;
    const cam = this.camera;
    const fov = cam.projectionMatrix.elements[5] * (innerHeight / 2);
    if (this.viewProjects3D) {
      const distance = 1e3 * -(this.objectsData.ho.position.z - this.objectsData.cam.children[3].position.z);
      this.viewProjects3D.scale.setScalar(distance / fov);
    }
    this.contact3D?.scale.setScalar(100 / fov);
    cam.position.multiplyScalar(1e3);
    this.css.render(this.cssScene, cam);
    cam.position.multiplyScalar(1e-3);
    cam.updateMatrixWorld();
  }

  enable() {
    this.fluidSim.enable();
    this.textFluidSim.enable();
    if (!this.css) return;
    this.cssActive = true;
    this.css.domElement.style.display = "";
    const el = this.overlays.viewProjects;
    el?.addEventListener("mouseenter", this.onProjectsEnter);
    el?.addEventListener("mouseleave", this.onProjectsLeave);
  }

  disable() {
    this.fluidSim.disable();
    this.textFluidSim.disable();
    if (!this.css) return;
    this.cssActive = false;
    this.css.domElement.style.display = "none";
    const el = this.overlays.viewProjects;
    el?.removeEventListener("mouseenter", this.onProjectsEnter);
    el?.removeEventListener("mouseleave", this.onProjectsLeave);
    this.onProjectsLeave();
  }

  /**
   * Moves between the home view (end of the camera path, headline showing) and the contact view (start of the path, in
   * the other room), the way the site glides when you switch between those two pages.
   */
  glideTo(isHome: boolean, { duration = 3, immediate = false }: { duration?: number; immediate?: boolean } = {}): Promise<unknown> {
    this.isHome = isHome;
    const text = this.homeTextMesh.material.uniforms;
    gsap.killTweensOf(this);
    gsap.killTweensOf(text.uOpacity);
    const target = isHome ? 1 : 0;
    if (immediate) {
      this.cameraPathProgress = target;
      text.uOpacity.value = isHome ? 1 : 0;
      text.uProgress.value = 1;
      return Promise.resolve();
    }
    gsap.to(text.uOpacity, { value: isHome ? 1 : 0, duration: isHome ? 1 : 1, delay: isHome ? 1.6 : 0, ease: isHome ? "power2.out" : "expo.out" });
    return gsap.to(this, { cameraPathProgress: target, duration, ease: "power4.inOut" }).then();
  }

  /** Home intro: the camera glides along the authored path to its resting view. */
  playIntro(seconds = 6, textDelay = 2) {
    const start = performance.now();
    this.intro = { start, seconds, from: 0, to: this.isHome ? 1 : 0 };
    // The headline belongs to the home view only; the contact view keeps it hidden.
    this.textReveal = this.isHome ? { start: start + textDelay * 1000, seconds: 2.5 } : null;
  }

  onResize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.camera.setFocalLength(innerWidth >= 768 ? 36 : 42);
    this.css?.setSize(innerWidth, innerHeight);
  }

  updateCamera(dt: number) {
    const camPos = this.cameraCurve.getPointAt(this.cameraPathProgress);
    const target = this.targetCurve.getPointAt(this.cameraPathProgress);
    const cam = this.camera;
    cam.position.copy(camPos);
    cam.lookAt(target);
    cam.translateZ(this.options.cameraTranslateZ);

    this.brownian.update(0.5 * dt);
    cam.updateMatrix();
    cam.matrix.multiply(this.brownian.matrix);
    cam.matrix.decompose(cam.position, cam.quaternion, cam.scale);

    // Mouse parallax: yaw/pitch around a point in front of the camera, plus a touch of roll.
    cam.translateZ(-this.options.cameraZOffset);
    this._e.set(this.smoothMouse.y * this.options.mouseMoveAngleY, -this.smoothMouse.x * this.options.mouseMoveAngleX, 0);
    cam.quaternion.multiply(this._q.setFromEuler(this._e));
    this._e.set(0, 0, -0.05 * (this.smoothMouse.x - this.smoothMouse2.x));
    cam.quaternion.multiply(this._q.setFromEuler(this._e));
    cam.translateZ(this.options.cameraZOffset);

    cam.position.y += this.cameraYOffset;
    cam.updateMatrixWorld();
  }

  update(elapsed: number, dt: number) {
    this.time.value = elapsed;
    this.delta.value = Math.min(dt, 0.016);
    this.smoothMouse.lerp(this.mouse, 0.075);
    this.smoothMouse2.lerp(this.mouse, 0.02);
    this.world.rotation.y -= 1e-4;

    if (this.intro) {
      const t = Math.min((performance.now() - this.intro.start) / 1000 / this.intro.seconds, 1);
      this.cameraPathProgress = MathUtils.lerp(this.intro.from, this.intro.to, easeOutExpo(t));
      if (t >= 1) this.intro = null;
    }
    if (this.textReveal) {
      const text = this.homeTextMesh.material.uniforms;
      const reveal = MathUtils.clamp((performance.now() - this.textReveal.start) / 1000 / this.textReveal.seconds, 0, 1);
      text.uOpacity.value = easeOutExpo(reveal);
      text.uProgress.value = reveal;
      if (reveal >= 1) this.textReveal = null;
    }

    this.updateOverlays(); // uses last frame's pose, like the original, then the camera moves on
    this.updateCamera(dt);

    if (this.textFramesLeft > 0) {
      this.textFramesLeft--;
      this.renderer.setRenderTarget(this.textRT);
      this.renderer.clear();
      this.renderer.render(this.textScene, this.textCamera);
      this.renderer.setRenderTarget(null);
    }
    // Fluid fields advance before the frame that samples them.
    this.fluidSim.update();
    this.textFluidSim.update();
    this.waterUniforms.uFluidTexture.value = this.fluidSim.texture;
    this.homeTextMesh.material.uniforms.uFluidTexture.value = this.textFluidSim.texture;

    this.renderer.setRenderTarget(this.renderTarget);
    this.renderer.render(this.scene, this.camera);
  }
}
