import gsap from "gsap";
import { AdditiveBlending, Box3, CanvasTexture, Color, DoubleSide, Euler, Fog, Group, InstancedMesh, MathUtils, Mesh, MeshMatcapMaterial, Object3D, PerspectiveCamera, PlaneGeometry, Quaternion, Raycaster, Scene, ShaderMaterial, Vector2, Vector3, type BufferGeometry, type Texture, type WebGLRenderTarget } from "three";
import { BrownianMotion } from "../lib/brownian";
import { qs, qsa } from "../lib/dom";
import { FluidSim } from "../lib/fluid";
import { ButterflyFlock, type FlockGlobals } from "./butterflies";
import allProjects from "../data/projects.json";
import type { AppScene, SceneDeps } from "../types/scene";

// The index lists only the grid projects (the data also holds the home page's uncategorised entries).
const projects = allProjects.filter((p) => p.categories.length);

import projectVert from "../shaders/menu/project.vert?raw";
import projectFrag from "../shaders/menu/project.frag?raw";
import godraysVert from "../shaders/menu/godrays.vert?raw";
import godraysFrag from "../shaders/menu/godrays.frag?raw";

// Breakpoints used throughout the site's JS (min-width).
const mq = () => ({ sm: innerWidth >= 768, md: innerWidth >= 1024, lg: innerWidth >= 1366, xlg: innerWidth >= 1921 });

const MESH_SIZE_MULTIPLIER = { default: 0.21, sm: 0.3, md: 0.28, lg: 0.35 };
const LABEL = { width: 820, height: 74 };
const FILTERS = ["all", "branding", "digital", "motion", "experiment"] as const;
type FilterName = (typeof FILTERS)[number];

type CardMesh = Mesh<PlaneGeometry, ShaderMaterial>;
/** One project: a group of its image plane and its label plane, tagged with the project's data. */
type Card = Group & {
  name: string;
  description: string;
  url: string | null;
  bgColor: string | null;
  lightMode: boolean | null;
  categories: string[];
  isExternal: boolean;
  bbox: Box3;
};

/** A card's two planes: the project image and its label. */
const meshesOf = (card: Card) => card.children as unknown as [CardMesh, CardMesh];

/**
 * The project index: a corridor of arches over a sand floor with god rays and a flock of butterflies, and the projects
 * as bent, rippling cards you scroll or drag through. Pointer movement stirs a screen-space fluid that distorts cards.
 */
export class ProjectMenu implements AppScene {
  renderer: SceneDeps["renderer"];
  mouse: Vector2;
  loaders: SceneDeps["loaders"];
  renderTarget: WebGLRenderTarget | null = null;
  initialColor: Color;
  scene: Scene;
  camera: PerspectiveCamera;
  initialCameraPosition: Vector3;
  options: { mouseMoveAngleX: number; mouseMoveAngleY: number; cameraZOffset: number; cameraMovementMultiplier: number };
  brownian: BrownianMotion;
  smoothMouse = new Vector2();
  smoothMouse2 = new Vector2();
  _q = new Quaternion();
  _e = new Euler();
  dummy = new Object3D();
  raycaster = new Raycaster();
  meshSize = new Vector2(820, 430);
  scrollPos = 0;
  smoothScrollPos = 0;
  projectsHeight = 0;
  velocity = 0;
  allowControl = false;
  dragging = false;
  pointerDown = false;
  hoveredItem: Card | null = null;
  clickableItems: Card[] = [];
  globals: FlockGlobals;
  flock: ButterflyFlock;
  arrow!: HTMLImageElement;
  assets!: { arch: Mesh; floor: Mesh; matcap: Texture; noise: Texture };
  cardTextures: (Texture | null)[] = [];
  fluidSim!: FluidSim;
  dom!: HTMLDivElement;
  filterUi!: { filter: HTMLElement; list: HTMLElement; bg: HTMLElement; overlay: HTMLElement; chevron: HTMLElement; buttons: HTMLElement[] };
  dropdownOpen = false;
  dropdownTL?: gsap.core.Timeline;
  filter: FilterName = "all";
  archMaterial!: MeshMatcapMaterial;
  arches!: InstancedMesh<BufferGeometry, MeshMatcapMaterial>;
  archLength!: number;
  archesGroup!: Group;
  floorMaterial!: MeshMatcapMaterial;
  floor!: InstancedMesh<BufferGeometry, MeshMatcapMaterial>;
  floorLength!: number;
  floorGroup!: Group;
  godrays!: InstancedMesh<PlaneGeometry, ShaderMaterial>;
  projectsGroup!: Group;
  labelCanvases: HTMLCanvasElement[] = [];
  sceneScale!: number;
  animatingFilter = false;
  onWheel!: (e: WheelEvent) => void;
  onPointerDown!: (e: PointerEvent) => void;
  dragStartY = 0;
  lastY = 0;
  onPointerMoveDrag!: (e: PointerEvent) => void;
  onPointerUp!: () => void;

  constructor({ renderer, mouse, loaders }: SceneDeps) {
    this.renderer = renderer;
    this.mouse = mouse;
    this.loaders = loaders;

    this.initialColor = new Color("#e5e5e5");
    this.scene = new Scene();
    this.scene.background = this.initialColor.clone();
    this.camera = new PerspectiveCamera(30, innerWidth / innerHeight, 100, 4500);
    this.camera.position.set(0, 0, 2000);
    const fog = new Fog(this.initialColor.getHex(), 500, this.camera.far);
    this.scene.fog = fog;
    this.initialCameraPosition = this.camera.position.clone();
    this.updateFov();

    this.options = {
      mouseMoveAngleX: 0.05,
      mouseMoveAngleY: 0.035,
      cameraZOffset: 1000,
      cameraMovementMultiplier: 1,
    };
    this.brownian = new BrownianMotion();
    this.brownian.positionAmplitude = 0.026;
    this.brownian.rotationAmplitude = 0.0132;
    this.brownian.positionFrequency = 0.21;
    this.brownian.rotationFrequency = 0.59;
    this.brownian.positionScale.multiplyScalar(0.1);


    // Shared uniforms: butterflies and cards read the same time and fog values.
    this.globals = {
      u_time: { value: 0 },
      uDelta: { value: 0 },
      fogNear: { value: 500 },
      fogFar: { value: this.camera.far },
      fogColor: { value: fog.color },
    };
    this.flock = new ButterflyFlock({ renderer, loaders, globals: this.globals });
  }

  /** The project cards, in data order. */
  private get cards() {
    return this.projectsGroup.children as Card[];
  }

  updateFov() {
    this.camera.fov = (2 * Math.atan(innerHeight / 2 / this.camera.position.z) * 180) / Math.PI;
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }

  async load() {
    const { gltf, texture, ktx } = this.loaders;
    const anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    this.arrow = new Image();
    const arrowLoaded = new Promise<void>((resolve) => {
      this.arrow.onload = () => resolve();
      this.arrow.src = "/svg-sprite/arrow.svg";
    });

    const [arch, floor, matcap, noise] = await Promise.all([
      gltf("/models/project-menu/arch-dc.glb"),
      gltf("/models/project-menu/floor-dc.glb"),
      texture("/images/project-model-matcap.png"),
      texture("/images/gradient-noise.jpg", { repeat: true }),
      arrowLoaded,
      this.flock.load(),
    ]);
    this.assets = { arch: arch.scene.children[0] as Mesh, floor: floor.scene.children[0] as Mesh, matcap, noise };

    // Card images (a couple of old ones are KTX2); failures shouldn't take the whole menu down.
    this.cardTextures = await Promise.all(projects.map(async (p) => {
      if (!p.image) return null;
      try {
        return p.image.url.endsWith(".ktx2") ? await ktx(p.image.url) : await texture(p.image.url, { anisotropy });
      } catch (err) {
        console.warn(`card image failed for ${p.title}`, err);
        return null;
      }
    }));
  }

  build() {
    this.buildDom();
    this.buildArches();
    this.buildFloor();
    this.buildGodRays();
    this.buildProjects();
    this.flock.build();
    this.scene.add(this.flock);

    // Screen-space fluid shared by every card (no raycast object: it follows the pointer directly).
    this.fluidSim = new FluidSim(this.renderer, {
      pointer: this.mouse, camera: this.camera, object: null,
      shared: { uTime: this.globals.u_time, uDelta: this.globals.uDelta },
      fluid: { resolution: 128, force: 20, iterations: 1, mouseRadius: 0.2, pressure: 0.999, viscosity: 0.999, forceClamp: false },
    });
    for (const card of this.cards)
      for (const mesh of meshesOf(card)) mesh.material.uniforms.u_fluidTex.value = this.fluidSim.texture;

    this.onResize();
    this.dom.style.display = "none"; // shown by enable()
  }

  playIntro() {}

  /** Switches the menu on: filters shown, pointer/wheel input and the fluid + butterflies live. */
  enable() {
    this.dom.style.display = "";
    this.fluidSim.enable();
    this.flock.enable();
    this.addEvents();
    this.allowControl = true;
    this.onResize();
  }

  disable() {
    this.allowControl = false;
    this.removeEvents();
    this.fluidSim.disable();
    this.flock.disable();
    this.dom.style.display = "none";
    gsap.set(this.dom, { clearProps: "transform,opacity,visibility" });
    document.body.style.cursor = "auto";
    if (this.hoveredItem) { this.setHover(this.hoveredItem, 1); this.hoveredItem = null; }
    this.pointerDown = false;
  }

  // ---- DOM: the heading and filter row the card list is laid out beneath -------------------------------------
  // The captured page's own filter block (centred title, pill row with counts, drop-down on small screens), styled by the
  // theme; its bottom edge is where the first row of cards is anchored.
  buildDom() {
    const sprite = "/wp-content/themes/unseen/public/images/svgsprite.svg";
    const labels: Record<FilterName, string> = { all: "All", branding: "Branding", digital: "Digital", motion: "Motion", experiment: "Experiment" };
    this.dom = document.createElement("div");
    this.dom.className = "project-filters js-project-filters";
    this.dom.innerHTML = `
      <div class="project-filters__overlay"></div>
      <div class="project-filters__inner">
        <h1 class="project-filters__title t-sans t-offblack t-center t-ls--2">Selected Projects</h1>
        <div class="project-filters__filter">
          <div class="project-filters__filter__bg pointer-events-none"></div>
          <button class="project-filters__filter__toggle d-none@md">Filter
            <svg class="project-filters__filter__chevron"><use xlink:href="${sprite}#chevron-down"></use></svg>
          </button>
          <div class="project-filters__filter__list">
            ${FILTERS.map((f, i) => `<button data-filter="${f}" class="project-filters__filter__button${i === 0 ? " is-active" : ""}">${labels[f]}
              <div>${this.filterNames(f).length}</div></button>`).join("")}
          </div>
        </div>
      </div>`;
    document.body.appendChild(this.dom);
    const q = (selector: string) => qs(selector, this.dom);
    this.filterUi = {
      filter: q(".project-filters__filter"), list: q(".project-filters__filter__list"), bg: q(".project-filters__filter__bg"),
      overlay: q(".project-filters__overlay"), chevron: q(".project-filters__filter__chevron"),
      buttons: qsa("[data-filter]", this.dom),
    };
    this.dom.addEventListener("click", (e) => {
      const button = (e.target as Element).closest<HTMLElement>("button[data-filter]");
      if (button) this.setFilter(button.dataset.filter as FilterName);
    });
    q(".project-filters__filter__toggle").addEventListener("click", () => this.toggleDropdown());
    this.filterUi.overlay.addEventListener("click", () => this.toggleDropdown());
    addEventListener("resize", () => this.resetDropdown());
    this.resetDropdown();
  }

  filterNames(filter: FilterName) {
    return projects
      .filter((p) => (filter === "all" ? !p.categories.includes("experiment") : p.categories.includes(filter)))
      .map((p) => p.title);
  }

  /** Below 768px the pills collapse into a "Filter" drop-down that expands over a dimmed page. */
  resetDropdown() {
    const ui = this.filterUi;
    this.dropdownTL?.kill();
    gsap.set([ui.list, ui.bg, ui.buttons, ui.chevron, ui.overlay], { clearProps: "all" });
    this.dropdownOpen = false;
    if (innerWidth >= 768) return;
    gsap.set(ui.list, { display: "none", autoAlpha: 0 });
    gsap.set(ui.overlay, { display: "none", autoAlpha: 0 });
    const collapsed = ui.filter.offsetHeight;
    this.dropdownTL = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 0.8 } })
      .set(ui.overlay, { display: "block", pointerEvents: "auto" }, 0)
      .set(ui.list, { display: "flex" }, 0)
      .to(ui.bg, { height: collapsed + ui.list.scrollHeight, width: "15.8125rem" })
      .to(ui.overlay, { autoAlpha: 1 }, "<")
      .to(ui.list, { autoAlpha: 1 }, 0.2)
      .fromTo(ui.buttons, { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.05, duration: 0.4, ease: "linear" }, 0)
      .set(ui.chevron, { rotate: 180 }, 0.4);
  }

  toggleDropdown(open = !this.dropdownOpen) {
    if (!this.dropdownTL || this.dropdownTL.isActive()) return;
    this.dropdownOpen = open;
    open ? this.dropdownTL.restart() : this.dropdownTL.reverse();
    this.allowControl = !open;
  }

  setFilter(filter: FilterName) {
    if (this.animatingFilter || filter === this.filter) return;
    this.filter = filter;
    this.filterUi.buttons.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === filter));
    if (innerWidth < 768) this.toggleDropdown(false);
    this.onProjectFiltersChange(this.filterNames(filter));
  }

  // ---- scene dressing -----------------------------------------------------------------------------------------
  buildArches() {
    this.archMaterial = new MeshMatcapMaterial({ matcap: this.assets.matcap, color: this.initialColor });
    this.arches = new InstancedMesh(this.assets.arch.geometry, this.archMaterial, 5);
    this.dummy.scale.setScalar(300);
    this.dummy.rotation.set(0, MathUtils.degToRad(90), 0);
    this.archLength = 2 * this.dummy.scale.x;
    for (let i = 0; i < 5; i++) {
      this.dummy.position.set(0, 300, -this.archLength * i);
      this.dummy.updateMatrix();
      this.arches.setMatrixAt(i, this.dummy.matrix);
    }
    this.arches.position.z = 200;
    this.arches.frustumCulled = false;
    this.archesGroup = new Group();
    this.archesGroup.add(this.arches);
    this.scene.add(this.archesGroup);
  }

  buildFloor() {
    this.floorMaterial = new MeshMatcapMaterial({
      matcap: this.assets.matcap, color: this.initialColor, transparent: true, depthWrite: false,
    });
    const geometry = this.assets.floor.geometry;
    this.floor = new InstancedMesh(geometry, this.floorMaterial, 3);
    geometry.rotateY(MathUtils.degToRad(-90));
    this.dummy.scale.setScalar(300);
    this.dummy.rotation.set(0, 0, 0);
    geometry.computeBoundingBox();
    const box = geometry.boundingBox as Box3;
    this.floorLength = (-box.min.z + box.max.z) * this.dummy.scale.x * 2 - 70;
    for (let i = 0; i < 3; i++) {
      this.dummy.position.set(0, -300, 0.5 * -this.floorLength * i);
      this.dummy.rotation.set(0, MathUtils.degToRad(180) * (i % 2), 0);
      this.dummy.updateMatrix();
      this.floor.setMatrixAt(i, this.dummy.matrix);
    }
    this.floor.position.z = 0.3 * this.floorLength;
    this.floor.frustumCulled = false;
    this.floorGroup = new Group();
    this.floorGroup.add(this.floor);
    this.scene.add(this.floorGroup);
  }

  buildGodRays() {
    const length = 1500;
    this.godrays = new InstancedMesh(
      new PlaneGeometry(),
      new ShaderMaterial({
        vertexShader: godraysVert,
        fragmentShader: godraysFrag,
        uniforms: {
          uTime: this.globals.u_time,
          uNoiseTexture: { value: this.assets.noise },
          fogNear: this.globals.fogNear,
          fogFar: this.globals.fogFar,
          uDirection: { value: new Vector2(-100, -150) },
          uStrength: { value: 0.25 },
          uLength: { value: 0.4 },
          uFadeSmoothness: { value: 0.7 },
          uScale: { value: 0.26 },
          uSpeed: { value: 0.45 },
          uLightColor: { value: new Color(0xffe8c0) },
        },
        transparent: true,
        depthTest: false,
        blending: AdditiveBlending,
      }),
      3,
    );
    this.godrays.renderOrder = 100;
    this.godrays.frustumCulled = false;
    for (let i = 0; i < 3; i++) {
      this.dummy.position.set(0, 0, -length * i);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.set(1e4, 3e3, 1);
      this.dummy.updateMatrix();
      this.godrays.setMatrixAt(i, this.dummy.matrix);
    }
    this.scene.add(this.godrays);
  }

  // ---- project cards -----------------------------------------------------------------------------------------
  cardMaterial(texture: Texture | null, imageSize: ArrayLike<number>, heightOffset: number) {
    return new ShaderMaterial({
      vertexShader: projectVert,
      fragmentShader: projectFrag,
      uniforms: {
        uTexture: { value: texture },
        fogColor: this.globals.fogColor,
        fogNear: this.globals.fogNear,
        fogFar: this.globals.fogFar,
        u_time: this.globals.u_time,
        u_random: { value: Math.random() + 1 },
        u_fluidTex: { value: null },
        u_imageSize: { value: new Vector2(imageSize[0], imageSize[1]) },
        u_meshSize: { value: new Vector2() },
        u_innerScale: { value: 1 },
        u_heightOffset: { value: heightOffset },
        u_bendPoint: { value: new Vector2(130, 530) },
        u_opacity: { value: 1 },
      },
      defines: { FLUID: true },
      depthWrite: false,
      transparent: true,
      side: DoubleSide,
    });
  }

  buildProjects() {
    this.projectsGroup = new Group();
    this.labelCanvases = [];
    projects.forEach((project, i) => {
      const card = new Group() as Card;
      Object.assign(card, {
        name: project.title,
        description: project.description,
        url: project.link,
        bgColor: project.bgColor,
        lightMode: project.lightMode,
        categories: project.categories,
        isExternal: project.external,
      });

      const size = project.image?.size ?? [1, 1];
      const image: CardMesh = new Mesh(new PlaneGeometry(1, 1, 12, 12), this.cardMaterial(this.cardTextures[i], size, 1));
      image.renderOrder = i;
      image.frustumCulled = false;
      card.add(image);

      // Title, description and underline are drawn into a canvas and shown on a second plane under the image.
      const canvas = document.createElement("canvas");
      canvas.width = LABEL.width;
      canvas.height = LABEL.height;
      this.labelCanvases.push(canvas);
      const label: CardMesh = new Mesh(new PlaneGeometry(1, 1, 12, 12), this.cardMaterial(new CanvasTexture(canvas), [0, 0], 0));
      label.renderOrder = i + 1;
      label.frustumCulled = false;
      card.add(label);

      card.bbox = new Box3().setFromObject(card);
      this.clickableItems.push(card);
      if (project.categories.includes("experiment")) card.visible = false;
      this.projectsGroup.add(card);
    });
    this.scene.add(this.projectsGroup);
  }

  drawLabel(card: Card, canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = LABEL.width; // resizing also clears the canvas
    canvas.height = LABEL.height;
    ctx.fillStyle = "#000000";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = '600 26px "Neue Montreal", sans-serif';
    ctx.fillText(card.name, 0, 0);
    ctx.font = '400 26px "Neue Montreal", sans-serif';
    ctx.fillText(card.description, 0, 32);
    ctx.fillRect(0, canvas.height - 1.5, canvas.width, 1.5);
    ctx.drawImage(this.arrow, canvas.width - 16, canvas.height - 36, 16, 16);
  }

  // Convert between DOM pixels and world units on the plane the camera frames.
  domViewport() {
    const h = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z;
    return { x: h * this.camera.aspect, y: h };
  }

  domScale(size: { x: number; y: number }) {
    const v = this.domViewport();
    return { x: (size.x / innerWidth) * v.x, y: (size.y / innerHeight) * v.y };
  }

  domPosition(size: { x: number; y: number }, offset: { x: number; y: number }) {
    const v = this.domViewport();
    return { x: size.x / 2 - v.x / 2 + (offset.x / innerWidth) * v.x, y: -size.y / 2 + v.y / 2 - (offset.y / innerHeight) * v.y };
  }

  positionProjects() {
    const bp = mq();
    const rect = this.dom.getBoundingClientRect();
    const scaled = this.domScale({ x: rect.x, y: rect.y });
    const origin = this.domPosition(scaled, { x: 0, y: rect.bottom });

    const size = this.meshSize.clone();
    const bend = new Vector2();
    let labelScale = MESH_SIZE_MULTIPLIER.default;
    if (bp.lg) { size.multiplyScalar(MESH_SIZE_MULTIPLIER.lg); bend.set(100, 700).multiplyScalar(innerHeight / 1100); labelScale = MESH_SIZE_MULTIPLIER.lg; }
    else if (bp.md) { size.multiplyScalar(MESH_SIZE_MULTIPLIER.md); bend.set(100, 700).multiplyScalar(innerHeight / 1100); labelScale = MESH_SIZE_MULTIPLIER.md; }
    else if (bp.sm) { size.multiplyScalar(MESH_SIZE_MULTIPLIER.sm); bend.set(100, 500); labelScale = MESH_SIZE_MULTIPLIER.sm; }
    else { size.multiplyScalar(MESH_SIZE_MULTIPLIER.default); bend.set(100, 600); }

    let boost = 1;
    if (bp.xlg) boost = this.sceneScale + 0.2;
    else if (bp.lg) boost = this.sceneScale + 0.3;
    size.multiplyScalar(boost);
    labelScale *= boost;

    const rowHeight = size.y + 24;
    const columns = bp.md ? 2 : 1;
    const gap = (bp.md ? 20 : 10) * boost;
    let visibleIndex = 0;
    let firstTop = 0;
    this.projectsHeight = 0;

    this.cards.forEach((card, i) => {
      if (!card.visible) return;
      const [image, label] = meshesOf(card);
      const canvas = this.labelCanvases[i];
      this.drawLabel(card, canvas);
      label.material.uniforms.uTexture.value.needsUpdate = true;
      label.material.uniforms.u_imageSize.value.set(canvas.width, canvas.height);
      label.material.uniforms.u_meshSize.value.set(canvas.width, canvas.height);
      label.material.uniforms.u_heightOffset.value = 430 / canvas.height;
      label.scale.set(canvas.width * labelScale, canvas.height * labelScale, 1);
      label.material.uniforms.u_bendPoint.value.copy(bend);
      image.material.uniforms.u_bendPoint.value.copy(bend);
      image.scale.set(size.x, size.y, 1);
      image.material.uniforms.u_meshSize.value.copy(size);
      label.position.x = 0.5 * -size.x + 0.5 * label.scale.x;
      label.position.y = 0.5 * -size.y - 0.5 * label.scale.y - 6;

      const col = visibleIndex % columns;
      const row = Math.floor(visibleIndex / columns);
      let x = col * size.x + col * gap;
      const y = row * rowHeight - origin.y / 2 + (bp.md ? 80 : 30) + row * gap;
      if (columns > 1) x -= 0.5 * (size.x + gap);
      if (col === 0) this.projectsHeight += rowHeight;
      card.position.set(x, -y, 1000);
      if (visibleIndex === 0) firstTop = -y + size.y / 2;
      visibleIndex++;
    });

    // Narrow, tall viewports put the first row inside the bend zone, so the opening frame arrives warped. Below the
    // desktop layout the bend starts just above the first row instead, so it is flat until the list is scrolled.
    if (!bp.md && firstTop + 20 > bend.x) {
      // Unbent, the first row sits higher than the layout assumed: keep it clear of the filter row.
      const worldPerPx = (2 * Math.tan((this.camera.fov * Math.PI) / 360) * 1000) / innerHeight;
      const wantedTop = (innerHeight / 2 - (rect.bottom + 0.06 * innerHeight)) * worldPerPx;
      const drop = Math.max(0, firstTop - wantedTop);
      for (const card of this.cards) if (card.visible) card.position.y -= drop;
      this.projectsHeight += drop;
      firstTop -= drop;
      bend.x = firstTop + 20;
      bend.y = Math.max(bend.y + (bend.x - 100), bend.x * 1.6);
      for (const card of this.cards)
        for (const mesh of meshesOf(card)) mesh.material.uniforms.u_bendPoint.value.copy(bend);
    }

    this.projectsHeight -= bp.md ? rowHeight - 250 * boost + 0.1 * innerHeight : rowHeight - 250 + 0.1 * innerHeight;
    this.scrollPos = this.smoothScrollPos = 0;
  }

  scaleScene() {
    this.sceneScale = innerWidth / 2150;
    const y = this.sceneScale * (mq().sm ? 1 : 1.75);
    this.arches.scale.set(this.sceneScale, y, 1);
    this.floor.scale.set(this.sceneScale, y, 1);
  }

  // ---- filtering ---------------------------------------------------------------------------------------------
  onProjectFiltersChange(names: string[]) {
    this.animatingFilter = true;
    this.allowControl = false;
    const tl = gsap.timeline({ defaults: { duration: 0.5, ease: "power2.out" } });
    let i = 0;
    for (const card of this.cards) {
      if (!card.visible) continue;
      tl.to(card.position, { z: 900 }, 0.035 * i);
      tl.to(meshesOf(card).map((m) => m.material.uniforms.u_opacity), { value: 0, duration: 0.3 }, "<");
      i++;
    }
    tl.call(() => {
      this.cards.forEach((card) => { card.visible = names.includes(card.name); });
      this.positionProjects();
    }, undefined, ">");
    tl.addLabel("positionsUpdated", ">");
    i = 0;
    for (const card of this.cards) {
      if (!names.includes(card.name)) continue;
      tl.fromTo(card.position, { z: 1100 }, { z: 1000, immediateRender: false }, `positionsUpdated+=${0.035 * i}`);
      tl.to(meshesOf(card).map((m) => m.material.uniforms.u_opacity), { value: 1 }, "<");
      i++;
    }
    tl.then(() => { this.animatingFilter = false; this.allowControl = true; });
  }

  // ---- input -------------------------------------------------------------------------------------------------
  addEvents() {
    this.onWheel = (e) => {
      if (!this.allowControl) return;
      this.scrollPos = MathUtils.clamp(this.scrollPos + e.deltaY, 0, this.projectsHeight);
    };
    this.onPointerDown = (e) => {
      if ((e.target as Element).closest(".js-project-filters")) return;
      this.pointerDown = true;
      this.dragging = false;
      this.dragStartY = this.lastY = e.clientY;
    };
    this.onPointerMoveDrag = (e) => {
      if (!this.pointerDown || !this.allowControl) return;
      if (Math.abs(e.clientY - this.dragStartY) > 3) this.dragging = true;
      this.scrollPos = MathUtils.clamp(this.scrollPos - 1.5 * (e.clientY - this.lastY), 0, this.projectsHeight);
      this.lastY = e.clientY;
    };
    this.onPointerUp = () => {
      if (!this.pointerDown) return;
      this.pointerDown = false;
      if (this.dragging) { this.dragging = false; return; }
      this.openHovered();
    };
    addEventListener("wheel", this.onWheel, { passive: true });
    addEventListener("pointerdown", this.onPointerDown);
    addEventListener("pointermove", this.onPointerMoveDrag);
    addEventListener("pointerup", this.onPointerUp);
  }

  removeEvents() {
    removeEventListener("wheel", this.onWheel);
    removeEventListener("pointerdown", this.onPointerDown);
    removeEventListener("pointermove", this.onPointerMoveDrag);
    removeEventListener("pointerup", this.onPointerUp);
  }

  openHovered() {
    const item = this.hoveredItem;
    if (!this.allowControl || !item) return;
    if (item.isExternal) window.open(item.url ?? undefined, "_blank", "noopener");
    else dispatchEvent(new CustomEvent("project:open", { detail: { title: item.name, url: item.url, bgColor: item.bgColor, lightMode: item.lightMode } }));
  }

  updateRaycaster() {
    if (!this.allowControl) return;
    this.raycaster.setFromCamera(this.mouse, this.camera);
    if (this.pointerDown) return;
    const hit = this.clickableItems.find((c) => c.visible && this.raycaster.ray.intersectsBox(c.bbox));
    if (hit && this.hoveredItem !== hit) {
      this.setHover(this.hoveredItem, 1);
      this.hoveredItem = hit;
      this.setHover(hit, 1.1);
      document.body.style.cursor = "pointer";
    } else if (!hit && this.hoveredItem) {
      this.setHover(this.hoveredItem, 1);
      document.body.style.cursor = "auto";
      this.hoveredItem = null;
    }
  }

  setHover(card: Card | null, scale: number) {
    if (card) gsap.to(meshesOf(card)[0].material.uniforms.u_innerScale, { value: scale, duration: 0.3, ease: "power2.out" });
  }

  // ---- frame -------------------------------------------------------------------------------------------------
  updateCamera(dt: number) {
    const cam = this.camera;
    cam.position.copy(this.initialCameraPosition);
    cam.lookAt(0, 0, 0);

    this.brownian.update(0.5 * dt);
    cam.updateMatrix();
    cam.matrix.multiply(this.brownian.matrix);
    cam.matrix.decompose(cam.position, cam.quaternion, cam.scale);

    const k = this.options.cameraMovementMultiplier;
    cam.translateZ(-this.options.cameraZOffset);
    this._e.set(this.smoothMouse.y * this.options.mouseMoveAngleY * k, -this.smoothMouse.x * this.options.mouseMoveAngleX * k, 0);
    cam.quaternion.multiply(this._q.setFromEuler(this._e));
    this._e.set(0, 0, -0.05 * (this.smoothMouse.x - this.smoothMouse2.x) * k);
    cam.quaternion.multiply(this._q.setFromEuler(this._e));
    cam.translateZ(this.options.cameraZOffset);
    cam.updateMatrixWorld();
  }

  onResize() {
    this.updateFov();
    this.scaleScene();
    this.positionProjects();
  }

  update(elapsed: number, dt: number) {
    this.globals.u_time.value = elapsed;
    this.globals.uDelta.value = Math.min(dt, 0.016);
    this.smoothMouse.lerp(this.mouse, 0.075);
    this.smoothMouse2.lerp(this.mouse, 0.02);
    this.updateCamera(dt);

    this.flock.update();
    this.fluidSim.update();

    // Scroll velocity eases in and out; only the card group actually moves with the scroll.
    const scrollDelta = 5e-4 * (this.scrollPos - this.smoothScrollPos);
    this.velocity += 0.075 * (MathUtils.lerp(scrollDelta, 0, 0.01) - this.velocity);
    if (this.allowControl) this.smoothScrollPos += 0.05 * (this.scrollPos - this.smoothScrollPos);
    this.projectsGroup.position.y = this.smoothScrollPos;
    if (this.allowControl) for (const card of this.cards) if (card.visible) card.bbox.setFromObject(card);
    this.updateRaycaster();

    this.renderer.setRenderTarget(this.renderTarget);
    this.renderer.render(this.scene, this.camera);
  }
}
