import gsap from "gsap";
import { Box3, Color, EdgesGeometry, Euler, Fog, Frustum, Group, LineBasicMaterial, LineSegments, LinearFilter, LinearSRGBColorSpace, MathUtils, Matrix4, Mesh, PerspectiveCamera, PlaneGeometry, Quaternion, Raycaster, Scene, ShaderMaterial, SphereGeometry, Vector2, Vector3, VideoTexture, type BufferGeometry, type Intersection, type Texture, type WebGLRenderTarget } from "three";
import { Text } from "troika-three-text";
import { qs } from "../lib/dom";
import { AfterimagePass, OverlayPass, PostChain, ShaderPass } from "../lib/postChain";
import worldData from "../data/worldData.json";
import type { AppScene, SceneDeps } from "../types/scene";

import quadVert from "../shaders/fluid/quad.vert?raw";
import mediaFrag from "../shaders/world/media.frag?raw";
import handVert from "../shaders/world/hand.vert?raw";
import handFrag from "../shaders/world/hand.frag?raw";
import introTextVert from "../shaders/world/introtext.vert?raw";
import introTextFrag from "../shaders/world/introtext.frag?raw";
import introFrag from "../shaders/world/intro.frag?raw";
import edgeWarpFrag from "../shaders/world/edgewarp.frag?raw";
import edgeWarpVert from "../shaders/world/edgewarp.vert?raw";
import scanlinesFrag from "../shaders/world/scanlines.frag?raw";
import scanlinesVert from "../shaders/world/scanlines.vert?raw";

const FONTS: Record<"montreal" | "saol", { url: string; sdfGlyphSize: number }> = {
  montreal: { url: "/fonts/NeueMontreal-Regular.woff", sdfGlyphSize: 128 },
  saol: { url: "/fonts/SaolDisplay-LightItalic.woff", sdfGlyphSize: 128 },
};
const BG = 0x050505;
const isTouch = matchMedia("(pointer: coarse)").matches;
const md = () => innerWidth >= 1024;
const sm = () => innerWidth >= 768;

/** Fit a w×h picture inside a box without changing its proportions. */
function fit(w: number, h: number, boxW: number, boxH: number) {
  const k = Math.min(boxW / w, boxH / h);
  return { width: w * k, height: h * k };
}

/** A picture or video of the world, as listed in the data (colour parsed, file path made local). */
interface WorldMedia {
  file: string;
  color: Color;
  type: string;
  title: string;
  author: string;
  link: string;
  show_caption: boolean;
  caption: string;
  image_size: number[];
}

/** The cell a world item hangs in. */
const cellOf = (item: WorldItem) => item.parent as Cell;

/** One picture or video hanging in the grid. */
class WorldItem extends Mesh {
  options: WorldMedia & { index: number };
  assetType: string;
  offsetPosition = new Vector3();
  originalScale!: Vector3;
  originalPosition!: Vector3;
  declare geometry: PlaneGeometry;
  declare material: ShaderMaterial;

  constructor(material: ShaderMaterial, options: WorldMedia & { index: number }) {
    super(new PlaneGeometry(1, 1), material.clone());
    this.options = options;
    this.assetType = options.type;
    this.name = options.title;
    this.renderOrder = 1;
  }

  updateTexture(texture: Texture) {
    const image = texture.image as HTMLVideoElement;
    const size = this.assetType === "image"
      ? { w: this.options.image_size[0], h: this.options.image_size[1] }
      : { w: image.videoWidth, h: image.videoHeight };
    const box = fit(size.w, size.h, 550, 550);
    const u = this.material.uniforms;
    u.u_texture.value = texture;
    u.u_textureSize.value = [size.w, size.h];
    u.u_meshSize.value = [box.width, box.height];
    this.geometry = new PlaneGeometry(box.width, box.height);
    const s = MathUtils.randFloat(0.6, 0.9);
    this.scale.set(s, s, 1);
    this.originalScale = this.scale.clone();
    this.geometry.computeBoundingBox();
  }
}

/** The previous/next pointing hands shown around an open item. */
class NavHand extends Group {
  mesh: Mesh<BufferGeometry, ShaderMaterial>;
  navType: "prev" | "next";
  _dragPos = new Vector3();
  originalPosition: Vector3;
  originalRotation: Euler;
  originalScale: Vector3;
  spinCount = 0;
  bbox: Box3;
  originalBbox: Box3;

  constructor(geometry: BufferGeometry, material: ShaderMaterial, type: "prev" | "next", spaceFromCenter: number) {
    super();
    this.mesh = new Mesh(geometry, material);
    this.add(this.mesh);
    this.navType = type;
    if (type === "prev") {
      this.mesh.rotation.set(MathUtils.degToRad(180), 0, MathUtils.degToRad(90));
      this.position.x = -spaceFromCenter;
    } else {
      this.mesh.rotation.set(0, 0, MathUtils.degToRad(-90));
      this.position.x = spaceFromCenter;
    }
    if (!sm()) {
      this.position.y = -525;
      this.position.x = type === "prev" ? -100 : 100;
    }
    this.originalPosition = this.position.clone();
    this.originalRotation = this.mesh.rotation.clone();
    this.mesh.scale.setScalar(20);
    this.originalScale = this.mesh.scale.clone();
    this.bbox = new Box3().setFromObject(this);
    this.bbox.expandByScalar(75);
    this.originalBbox = this.bbox.clone();
    this.position.x = 0;
  }

  updateBox3(dragPos: Vector3) {
    this._dragPos.copy(dragPos).setZ(290);
    this.bbox.copy(this.originalBbox).translate(this._dragPos);
  }

  updateHoverRotation(direction: Vector3) {
    gsap.killTweensOf(this.rotation);
    this.rotation.x = MathUtils.lerp(this.rotation.x, 3 * direction.y, 0.1);
    this.rotation.y = MathUtils.lerp(this.rotation.y, -2 * direction.x, 0.1);
  }

  onHover() {
    if (isTouch) return;
    gsap.to(this.mesh.scale, {
      x: this.originalScale.x + 10, y: this.originalScale.y + 10, z: this.originalScale.z + 10, duration: 1, ease: "expo.out",
    });
  }

  reset() {
    gsap.to(this.rotation, { x: 0, y: 0, z: 0, duration: 1, ease: "expo.out" });
    gsap.to(this.mesh.scale, { x: this.originalScale.x, y: this.originalScale.y, z: this.originalScale.z, duration: 1, ease: "expo.out" });
  }
}

/**
 * "Unseen World": an endless wrapping grid of the studio's pictures and videos that you drag through. It has a
 * wireframe globe and glitchy title intro, 3D hand cursors, a motion trail while dragging, an edge-warp lens, and an
 * open-item view with scanlines and previous/next hands.
 */
/** A cell of the wrapping grid: one item and the offset used to compare it with the pointer. */
type Cell = Group & { offsetPosition: Vector3 };
/** The camera, which the site zooms by scaling (see the constructor); `originalScale` is the resting zoom. */
type ZoomCamera = PerspectiveCamera & { originalScale: Vector3 };
/** The grabbing/pointing hand that follows the pointer, with the three poses it swaps between. */
type HandCursor = Group & { grab: Mesh; grabbing: Mesh; pointer: Mesh; originalScale: number };

interface DetailsDom {
  details: HTMLElement;
  title: HTMLElement;
  titleWrap: HTMLElement;
  meta: HTMLElement;
  authorWrap: HTMLElement;
  author: HTMLElement;
  button: HTMLAnchorElement;
  caption: HTMLElement;
  introWrap: HTMLElement;
  introSvg: SVGElement;
  introText: HTMLElement;
}

export class WorldScene implements AppScene {
  renderer: SceneDeps["renderer"];
  mouse: Vector2;
  loaders: SceneDeps["loaders"];
  renderTarget: WebGLRenderTarget | null = null;
  /** The pointer in px from the screen centre, y up. */
  mouseGl = new Vector2();
  scene = new Scene();
  detailsScene = new Scene();
  background: Color;
  fog: Fog;
  camera: ZoomCamera;
  initialCameraZ: number;
  allowControl = false;
  allowSwitch = true;
  pointerDown = false;
  dragging = false;
  itemOpen = false;
  openItem: WorldItem | null = null;
  hoveredItem: WorldItem | null = null;
  hoveredHand: NavHand | null = null;
  hoveringPrev = false;
  hoveringNext = false;
  introFinished = false;
  showGridPlayed = false;
  params = { velocity: 0.005, trailDrag: 0.7, trailVelocity: 0.03 };
  sectionWidth = 700;
  sectionHeight = 700;
  clickableItems: WorldItem[] = [];
  visibleItems: Cell[] = [];
  intersects: Intersection<WorldItem>[] = [];
  mousePos = new Vector2(innerWidth / 2, innerHeight / 2);
  mouseVelocity = new Vector2();
  dragVelocity = new Vector2();
  smoothDragVelocity = new Vector2();
  dragFriction = isTouch ? 0.94 : 0.96;
  dragMultiplier = isTouch ? 3 : 1.25;
  smoothMouse = new Vector2();
  smoothMouse2 = new Vector2();
  _q = new Quaternion();
  _e = new Euler();
  options: { mouseMoveAngleX: number; mouseMoveAngleY: number; cameraZOffset: number; cameraTranslateZ: number; cameraMovementMultiplier: number; navHandsSpaceFromCenter: number; openItemScale: number };
  edgeWarpParams = { strength: 0.6 };
  raycaster = new Raycaster();
  frustum = new Frustum();
  viewProjection = new Matrix4();
  time = 0;
  media!: WorldMedia[];
  itemTextures!: Texture[];
  assets!: { models: { pointer: Mesh; grab: Mesh; grabbing: Mesh }; textures: { pointer: Texture; grab: Texture; grabbing: Texture; matcapBlack: Texture; noise: Texture } };
  dom!: DetailsDom;
  dragPos!: Vector3;
  previousDragPos!: Vector3;
  gridReady = false;
  updateIntroText = false;
  mediaMaterial!: ShaderMaterial;
  makeHandMaterial!: (map: Texture, alpha: number) => ShaderMaterial;
  items!: Group;
  gridMap!: { columns: Cell[][]; rows: Cell[][] };
  itemCount!: number;
  loopCount!: Vector2;
  navHands!: Group;
  handMaterial!: ShaderMaterial;
  prevHand!: NavHand;
  nextHand!: NavHand;
  cursor?: HandCursor;
  sphere!: LineSegments<EdgesGeometry<SphereGeometry>, LineBasicMaterial>;
  introTextGroup!: Group;
  unseenText!: Text & { material: ShaderMaterial };
  worldText!: Text;
  textsReady!: Promise<void>;
  unseenWordPos!: number;
  worldWordPos!: number;
  introTimeline?: gsap.core.Timeline;
  showGridTimeline?: gsap.core.Timeline;
  chain!: PostChain;
  afterImage!: AfterimagePass;
  edgeWarp!: ShaderPass;
  scanlines!: ShaderPass;
  renderDetails!: OverlayPass;
  introPass!: ShaderPass;
  onPointerMove!: (e: PointerEvent) => void;
  onPointerDown!: (e: PointerEvent) => void;
  origin!: Vector2;
  last!: Vector2;
  clickTarget = false;
  clickTimeout: ReturnType<typeof setTimeout> | undefined;
  draggingTl?: gsap.core.Timeline;
  onPointerUp!: () => void;
  onWheel!: (e: WheelEvent) => void;
  wheelTimeout: ReturnType<typeof setTimeout> | undefined;
  onKeyUp!: (e: KeyboardEvent) => void;
  /** Installed together with the other listeners (see addEvents), so absent until the scene is first enabled. */
  onResize?: () => void;
  openTimeline?: gsap.core.Timeline;
  allowSwitchTimeout: ReturnType<typeof setTimeout> | undefined;
  switchTimeline?: gsap.core.Timeline;

  constructor({ renderer, mouse, loaders }: SceneDeps) {
    this.renderer = renderer;
    this.mouse = mouse;
    this.loaders = loaders;

    this.background = new Color(BG);
    this.scene.background = this.background;
    this.camera = new PerspectiveCamera(30, innerWidth / innerHeight, 1, 2200) as ZoomCamera;
    this.camera.position.z = 1500;
    this.initialCameraZ = 1500;
    // The site zooms by scaling the camera (to fit narrow screens, and while dragging or opening an item). Current three
    // leaves camera scale out of the view matrix, so after each matrix update the view matrix is rebuilt from the full
    // world matrix. This also covers the renderer's own per-frame update.
    const updateMatrixWorld = this.camera.updateMatrixWorld.bind(this.camera);
    this.camera.updateMatrixWorld = (force?: boolean) => {
      updateMatrixWorld(force);
      this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert();
    };
    this.fog = new Fog(this.background, this.camera.position.z, this.camera.far);
    this.scene.fog = this.fog;
    this.updateFov();
    this.scaleScene();

    this.options = {
      mouseMoveAngleX: 0.135, mouseMoveAngleY: 0.035, cameraZOffset: 100, cameraTranslateZ: 0, cameraMovementMultiplier: 0,
      navHandsSpaceFromCenter: md() ? 520 : 320, openItemScale: 1.3,
    };
    this.setOpenItemScale();
  }

  updateFov() {
    this.camera.fov = (2 * Math.atan(innerHeight / 2 / this.initialCameraZ) * 180) / Math.PI;
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
  }

  scaleScene() {
    const e = MathUtils.clamp(1920 / innerWidth, 0.3, 2);
    this.camera.scale.set(e, e, 1);
    this.camera.originalScale = this.camera.scale.clone();
    if (this.itemOpen) this.camera.scale.x = this.camera.scale.y = this.camera.originalScale.x + 0.35;
  }

  setOpenItemScale() {
    if ((innerWidth > innerHeight && innerHeight / innerWidth < 0.5) || (innerWidth < innerHeight && innerWidth / innerHeight > 0.5))
      this.options.openItemScale = 1;
  }

  // ---- loading ------------------------------------------------------------------------------------------------
  async load() {
    const { gltf, texture, ktx } = this.loaders;
    this.media = worldData.map((item) => ({ ...item, file: item.file.replace("https://unseen.co", ""), color: new Color(item.color) }));

    const videoTexture = (src: string) => new Promise<Texture>((resolve) => {
      const video = document.createElement("video");
      Object.assign(video, { crossOrigin: "anonymous", muted: true, loop: true, playsInline: true, preload: "auto" });
      const done = () => {
        const tex = new VideoTexture(video);
        tex.minFilter = LinearFilter;
        tex.generateMipmaps = false;
        tex.colorSpace = LinearSRGBColorSpace;
        video.pause();
        video.currentTime = 0;
        resolve(tex);
      };
      video.addEventListener("loadeddata", () => { video.addEventListener("timeupdate", done, { once: true }); }, { once: true });
      video.addEventListener("error", done, { once: true });
      video.src = src;
      video.play().catch(done);
    });

    this.itemTextures = await Promise.all(this.media.map((m) => {
      if (m.type !== "image") return videoTexture(m.file);
      return m.file.endsWith(".ktx2") ? ktx(m.file) : texture(m.file);
    }));

    const [pointer, grab, grabbing, pointerMap, grabMap, grabbingMap, matcapBlack, noise] = await Promise.all([
      gltf("/models/world/pointer.glb"), gltf("/models/world/grab.glb"), gltf("/models/world/grabbing.glb"),
      texture("/images/world/pointer.png"), texture("/images/world/grab.png"), texture("/images/world/grabbing.png"),
      texture("/images/matcap-black.png"), texture("/images/gradient-noise.jpg", { repeat: true }),
    ]);
    this.assets = {
      models: { pointer: pointer.scene.children[0] as Mesh, grab: grab.scene.children[0] as Mesh, grabbing: grabbing.scene.children[0] as Mesh },
      textures: { pointer: pointerMap, grab: grabMap, grabbing: grabbingMap, matcapBlack, noise },
    };
    await this.loadDom();
  }

  // The details overlay and the "drag to explore" hint are real markup from the captured page, styled by the theme.
  async loadDom() {
    const html = (await (await fetch("/pages/world.html")).text()).replaceAll("https://unseen.co", "");
    const doc = new DOMParser().parseFromString(html, "text/html");
    const sheet = document.createElement("link");
    sheet.rel = "stylesheet";
    sheet.href = "/wp-content/themes/unseen/public/css/style.css";
    document.head.append(sheet, ...[...doc.head.querySelectorAll("style")].map((s) => document.importNode(s, true)));
    for (const selector of [".js-details", ".js-world-intro"]) {
      const node = document.importNode(qs(selector, doc), true);
      node.querySelectorAll("script").forEach((s) => s.remove());
      document.body.append(node);
    }
    this.dom = {
      details: qs(".js-details"),
      title: qs(".js-details-title"),
      titleWrap: qs(".js-details-title-wrap"),
      meta: qs(".js-details-meta"),
      authorWrap: qs(".js-details-author-wrap"),
      author: qs(".js-details-author"),
      button: qs<HTMLAnchorElement>(".js-details-btn"),
      caption: qs(".js-details-caption"),
      introWrap: qs(".js-world-intro"),
      introSvg: qs<SVGElement>(".js-world-intro svg"),
      introText: qs(".js-world-intro p"),
    };
    // The details block is a screen-space overlay here; the theme's CSS sizes and styles its contents.
    Object.assign(this.dom.details.style, { position: "fixed", inset: "0", zIndex: "60", display: "flex" });
  }

  build() {
    this.camera.rotation.set(0, 0, 0);
    this.buildMaterials();
    this.addItems();
    this.buildNavHands();
    this.buildCursor();
    this.initialCameraZ = this.camera.position.z;
    this.dragPos = this.camera.position.clone();
    this.previousDragPos = this.dragPos.clone();
    this.buildPost();
    this.buildIntro();
    this.gridReady = true;
  }

  /** Starts listening for input (the grid still waits for the intro before it accepts any). */
  enable() {
    this.addEvents();
  }

  /** Stops listening and clears any open item so the scene can be left and re-entered. */
  disable() {
    removeEventListener("pointermove", this.onPointerMove);
    removeEventListener("pointerdown", this.onPointerDown);
    removeEventListener("pointerup", this.onPointerUp);
    removeEventListener("wheel", this.onWheel);
    removeEventListener("keyup", this.onKeyUp);
    this.allowControl = false;
    this.pointerDown = false;
    this.dragging = false;
    [this.openTimeline, this.switchTimeline, this.draggingTl, this.introTimeline, this.showGridTimeline].forEach((t) => t?.kill());
    if (this.openItem) {
      this.items.add(cellOf(this.openItem));
      this.openItem.position.z = this.openItem.originalPosition.z;
      this.openItem.scale.copy(this.openItem.originalScale);
    }
    this.openItem = null;
    this.itemOpen = false;
    this.renderDetails.enabled = false;
    this.scanlines.enabled = false;
    gsap.set(this.dom.details, { autoAlpha: 0 });
    this.dom.introWrap.style.visibility = "hidden";
    this.edgeWarp.uniforms.u_strength.value = 0;
    this.edgeWarp.uniforms.u_scale.value = 1;
    this.camera.scale.copy(this.camera.originalScale);
    this.options.cameraMovementMultiplier = 0;
    this.options.cameraTranslateZ = 0;
    this.handMaterial.uniforms.uAlpha.value = 0;
    if (this.cursor) { this.cursor.visible = true; this.cursor.scale.setScalar(0); }
    this.playVideoAll(false);
  }

  playVideoAll(play: boolean) {
    for (const item of this.clickableItems) if (item.assetType === "video") this.playVideo(item, play, 0.01);
  }

  /** Puts the intro back to its starting state; call before `playIntro()` on every visit after the first. */
  resetIntro() {
    this.introFinished = false;
    this.showGridPlayed = false;
    this.updateIntroText = true;
    this.introTextGroup.visible = true;
    this.items.position.z = -this.camera.far;
    this.sphere.scale.setScalar(50);
    this.unseenText.material.uniforms.u_opacity.value = 0;
    this.unseenText.material.uniforms.u_strength.value = 1;
    this.unseenText.position.x = 0;
    this.worldText.position.x = 0;
    this.worldText.material.opacity = 0;
    this.introPass.uniforms.u_strength.value = 1;
    this.introPass.enabled = false;
  }

  buildMaterials() {
    this.mediaMaterial = new ShaderMaterial({
      vertexShader: quadVert,
      fragmentShader: mediaFrag,
      uniforms: {
        fogColor: { value: this.fog.color }, fogNear: { value: this.fog.near }, fogFar: { value: this.fog.far },
        u_texture: { value: null }, u_textureSize: { value: [1, 1] }, u_meshSize: { value: [1, 1] },
        u_velocity: { value: 0 }, opacity: { value: 1 },
      },
      fog: true,
      transparent: true,
      depthTest: false,
    });
    const hand = (map: Texture, alpha: number) => new ShaderMaterial({
      vertexShader: handVert,
      fragmentShader: handFrag,
      uniforms: { uMatcapMap: { value: map }, uMatcap: { value: this.assets.textures.matcapBlack }, uAlpha: { value: alpha } },
      depthTest: false,
      transparent: true,
    });
    this.makeHandMaterial = hand;
  }

  // ---- the grid -----------------------------------------------------------------------------------------------
  addItems() {
    this.items = new Group();
    this.items.position.z = -this.camera.far;
    this.gridMap = { columns: [], rows: [] };
    this.itemCount = Math.max(25, Math.round(Math.sqrt(2 * this.media.length)) ** 2);
    const side = Math.sqrt(this.itemCount);
    let t = 0;
    let i = 0;
    let col = 0;
    let row = 0;
    const loops = 100 + Math.round(this.itemCount / 2);
    this.loopCount = new Vector2(loops, loops);
    this.camera.position.x = this.sectionWidth * this.loopCount.x;
    this.camera.position.y = this.sectionHeight * this.loopCount.y;

    for (let r = 0; r < this.itemCount; r++) {
      this.gridMap.columns[col] ??= [];
      this.gridMap.rows[row] ??= [];
      const cell = new Group() as Cell;
      cell.offsetPosition = new Vector3();
      const item = new WorldItem(this.mediaMaterial, { ...this.media[t], index: r });
      Object.assign(item.material.uniforms, { fogColor: this.mediaMaterial.uniforms.fogColor, fogNear: this.mediaMaterial.uniforms.fogNear, fogFar: this.mediaMaterial.uniforms.fogFar });
      item.updateTexture(this.itemTextures[t]);
      item.position.set(MathUtils.randInt(-125, 125), MathUtils.randInt(-125, 125), MathUtils.randInt(-50, 50));
      item.originalPosition = item.position.clone();
      cell.add(item);
      this.gridMap.columns[col].push(cell);
      this.gridMap.rows[row].push(cell);
      this.items.add(cell);
      this.clickableItems.push(item);
      t++;
      i++;
      col++;
      if (col === side) col = 0;
      if (i % side === 0) row++;
      if (t === this.media.length) t = 0;
    }
    this.updatePositions(true);
    this.scene.add(this.items);
  }

  // The 11×11 cells are recycled: as the camera crosses a section boundary, the far column/row jumps to the near side.
  updatePositions(force = false) {
    const cx = Math.round(this.camera.position.x / this.sectionWidth);
    const cy = Math.round(this.camera.position.y / this.sectionHeight);
    if (cx !== this.loopCount.x || force) {
      this.loopCount.x = cx;
      const offset = this.sectionWidth * cx;
      this.gridMap.columns.forEach((_, c) => {
        const column = this.gridMap.columns[Math.abs(c + this.loopCount.x) % this.gridMap.columns.length];
        column.forEach((cell) => { cell.position.x = this.sectionWidth * (c - 2) + offset; });
      });
    }
    if (cy !== this.loopCount.y || force) {
      this.loopCount.y = cy;
      const offset = this.sectionHeight * cy;
      this.gridMap.rows.forEach((_, r) => {
        const rowCells = this.gridMap.rows[Math.abs(r + this.loopCount.y) % this.gridMap.rows.length];
        rowCells.forEach((cell) => { cell.position.y = this.sectionHeight * (r - 2) + offset; });
      });
    }
  }

  /** Refreshes the camera's world and view matrices (scale included, see the constructor). */
  updateViewMatrix() {
    this.camera.updateMatrixWorld();
  }

  checkVisibility() {
    this.updateViewMatrix();
    this.viewProjection.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.viewProjection);
    this.visibleItems = (this.items.children as Cell[]).filter((cell) => cell.children[0] && this.frustum.intersectsObject(cell.children[0]));
  }

  // Items near the pointer push forward; ones far from it sink back.
  updateProximity() {
    if (this.itemOpen) return;
    for (const cell of this.visibleItems) {
      const item = cell.children[0] as WorldItem;
      cell.offsetPosition.x = cell.position.x + item.position.x - this.camera.position.x;
      cell.offsetPosition.y = cell.position.y + item.position.y - this.camera.position.y;
      const distance = Math.hypot(this.mouseGl.x - cell.offsetPosition.x, this.mouseGl.y - cell.offsetPosition.y);
      item.position.z = MathUtils.lerp(item.position.z, item.originalPosition.z - 0.15 * distance, 0.05);
    }
  }

  // ---- hands & cursor -----------------------------------------------------------------------------------------
  buildNavHands() {
    this.navHands = new Group();
    this.navHands.position.z = 290;
    this.handMaterial = this.makeHandMaterial(this.assets.textures.pointer, 0);
    this.prevHand = new NavHand(this.assets.models.pointer.geometry.clone(), this.handMaterial, "prev", this.options.navHandsSpaceFromCenter);
    this.nextHand = new NavHand(this.assets.models.pointer.geometry.clone(), this.handMaterial, "next", this.options.navHandsSpaceFromCenter);
    this.navHands.add(this.prevHand, this.nextHand);
    this.detailsScene.add(this.navHands);
  }

  buildCursor() {
    if (isTouch) return;
    const { models, textures } = this.assets;
    this.cursor = new Group() as HandCursor;
    this.cursor.grab = new Mesh(models.grab.geometry, this.makeHandMaterial(textures.grab, 1));
    this.cursor.grabbing = new Mesh(models.grabbing.geometry, this.makeHandMaterial(textures.grabbing, 1));
    this.cursor.pointer = new Mesh(models.pointer.geometry.clone(), this.makeHandMaterial(textures.pointer, 1));
    this.cursor.grabbing.visible = false;
    this.cursor.pointer.visible = false;
    this.cursor.add(this.cursor.grab, this.cursor.grabbing, this.cursor.pointer);
    this.cursor.renderOrder = 100;
    this.cursor.originalScale = 20;
    this.cursor.scale.setScalar(0);
    this.scene.add(this.cursor);
  }

  setCursor(mode: "grab" | "grabbing" | "pointer") {
    if (!this.cursor) return;
    this.cursor.grab.visible = mode === "grab";
    this.cursor.grabbing.visible = mode === "grabbing";
    this.cursor.pointer.visible = mode === "pointer";
  }

  updateCursorPosition() {
    if (!this.cursor) return;
    const k = this.camera.scale.x * 1.1;
    this.cursor.position.x = MathUtils.lerp(this.cursor.position.x, this.mouseGl.x * k + this.dragPos.x, 0.15);
    this.cursor.position.y = MathUtils.lerp(this.cursor.position.y, this.mouseGl.y * k + this.dragPos.y, 0.15);
    this.cursor.rotation.x = 0.03 * -this.mouseVelocity.y;
    this.cursor.rotation.y = 0.02 * this.mouseVelocity.x;
    this.cursor.rotation.z = 0.01 * this.mouseVelocity.x;
  }

  // ---- intro --------------------------------------------------------------------------------------------------
  buildIntro() {
    const sphere = new LineSegments(new EdgesGeometry(new SphereGeometry(1, 50, 28)), new LineBasicMaterial({ color: 0x3b3b3b }));
    sphere.scale.setScalar(50);
    sphere.position.z = -450;
    this.sphere = sphere;
    this.scene.add(sphere);

    this.introTextGroup = new Group();
    const small = this.camera.scale.x === 2;
    const unseen = new Text() as Text & { material: ShaderMaterial };
    Object.assign(unseen, {
      text: "UNSEEN", font: FONTS.montreal.url, fontSize: small ? 85 : 170, letterSpacing: -0.03, anchorX: "center",
      anchorY: "middle", color: 0xffffff, sdfGlyphSize: FONTS.montreal.sdfGlyphSize, textAlign: "center",
      material: new ShaderMaterial({
        vertexShader: introTextVert, fragmentShader: introTextFrag,
        uniforms: { u_time: { value: 0 }, u_strength: { value: 1 }, u_opacity: { value: 0 } },
        depthTest: false,
      }),
    });
    const world = new Text();
    Object.assign(world, {
      text: "WORLD", font: FONTS.saol.url, fontSize: small ? 91 : 178, letterSpacing: -0.03, anchorX: "center", anchorY: "middle",
      color: 0xffffff, sdfGlyphSize: FONTS.saol.sdfGlyphSize,
    });
    world.material.opacity = 0;
    world.material.transparent = true;
    world.material.depthTest = false;
    world.position.y = small ? 6 : 11;
    this.introTextGroup.add(unseen, world);
    this.scene.add(this.introTextGroup);
    this.unseenText = unseen;
    this.worldText = world;

    this.textsReady = Promise.all([new Promise<void>((r) => unseen.sync(r)), new Promise<void>((r) => world.sync(r))]).then(() => {
      const gap = (2 * unseen.geometry.boundingBox.max.x - 2 * world.geometry.boundingBox.max.x) / 2;
      this.unseenWordPos = -unseen.geometry.boundingBox.max.x + gap;
      this.worldWordPos = world.geometry.boundingBox.max.x + gap - 20 + (small ? 7 : 0);
    });
  }

  async playIntro(delay = 0.5) {
    await this.textsReady;
    this.updateIntroText = true;
    this.introPass.enabled = true;
    const d = this.dom;
    this.introTimeline = gsap.timeline({
      delay,
      defaults: { ease: "expo.inOut", duration: 1.5 },
      onComplete: () => { this.introFinished = true; this.showGrid(); },
    })
      .to(this.sphere.scale, { x: 500, y: 500, z: 500, duration: 3, ease: "expo.out" }, 0)
      .to(this.unseenText.material.uniforms.u_opacity, { value: 1, duration: 0.25, ease: "expo.out" }, "<")
      .to(this.unseenText.material.uniforms.u_strength, { value: 0, duration: 0.2, ease: "power2.out" }, ">0.5")
      .to(this.unseenText.position, { x: this.unseenWordPos }, ">0.3")
      .to(this.worldText.position, { x: this.worldWordPos }, "<")
      .to(this.worldText.material, { opacity: 1 }, "<")
      .set(d.introWrap, { visibility: "visible" }, "<")
      .fromTo(d.introSvg, { rotateY: 90 }, { rotateY: 0 }, "<")
      .fromTo(d.introText, { rotateZ: 5, y: "100%" }, { rotateZ: 0, y: "0%", ease: "expo.out" }, "<");
  }

  showGrid() {
    if (!this.introFinished || this.showGridPlayed) return;
    this.showGridPlayed = true;
    const d = this.dom;
    this.showGridTimeline = gsap.timeline({
      delay: 1.5,
      defaults: { ease: "expo.inOut", duration: 1.5 },
      onComplete: () => { this.updateIntroText = false; this.introTextGroup.visible = false; this.introPass.enabled = false; },
    })
      .to(this.introPass.uniforms.u_strength, { value: 0, duration: 1, ease: "power2.inOut" }, 0)
      .to(this.sphere.scale, { x: 700, y: 700, z: 700 }, 0)
      .to(this.unseenText.material.uniforms.u_opacity, { value: 0 }, "<")
      .to(this.worldText.material, { opacity: 0 }, "<")
      .to(d.introSvg, { rotateY: 90 }, "<")
      .to(d.introText, { rotateZ: 5, y: "100%" }, "<")
      .to(d.introWrap, { autoAlpha: 0, duration: 0.5 }, "<0.5")
      .to(this.items.position, { z: 0, duration: 1.5, ease: "power4.out" }, 0.4)
      .to(this.options, { cameraMovementMultiplier: 0.5 }, "<")
      .call(() => {
        this.allowControl = true;
        if (this.cursor) gsap.to(this.cursor.scale, { x: this.cursor.originalScale, y: this.cursor.originalScale, z: this.cursor.originalScale, ease: "elastic.out(1, 0.3)", duration: 2 });
      }, undefined, 1);
  }

  // ---- post-processing ----------------------------------------------------------------------------------------
  buildPost() {
    this.chain = new PostChain(this.renderer);
    this.afterImage = this.chain.add(new AfterimagePass());
    this.edgeWarp = this.chain.add(new ShaderPass({
      name: "World Edge Warp", vertexShader: edgeWarpVert, fragmentShader: edgeWarpFrag,
      uniforms: { u_strength: { value: 0 }, u_scale: { value: 1 } },
    }));
    this.scanlines = this.chain.add(new ShaderPass({
      name: "World Scanlines", vertexShader: scanlinesVert, fragmentShader: scanlinesFrag,
      uniforms: { time: { value: 0 }, u_strength: { value: 0 }, u_color: { value: new Color(0xffff00) } },
    }));
    this.scanlines.enabled = false;
    this.renderDetails = this.chain.add(new OverlayPass(this.detailsScene, this.camera));
    this.introPass = this.chain.add(new ShaderPass({
      name: "World Intro", vertexShader: quadVert, fragmentShader: introFrag, transparent: true,
      uniforms: { u_strength: { value: 1 }, u_noise: { value: this.assets.textures.noise }, u_time: { value: 0 } },
    }));
    this.introPass.enabled = false;
  }

  // ---- interaction --------------------------------------------------------------------------------------------
  addEvents() {
    this.onPointerMove = (e) => {
      if (!this.allowControl) return;
      this.mouseVelocity.x += 0.2 * (this.mousePos.x - e.clientX);
      this.mouseVelocity.y += 0.2 * (this.mousePos.y - e.clientY);
      this.mousePos.set(e.clientX, e.clientY);
      if (this.pointerDown) this.onPointerDrag(e);
    };
    this.onPointerDown = (e) => {
      if (!this.allowControl || (e.target as Element).closest("a, button")) return;
      this.pointerDown = true;
      this.origin = new Vector2(e.clientX, e.clientY);
      this.last = new Vector2(e.clientX, e.clientY);
      this.clickTarget = true;
      clearTimeout(this.clickTimeout);
      this.clickTimeout = setTimeout(() => { this.clickTarget = false; }, 200);
      if (this.itemOpen) return;
      this.setCursor("grabbing");
      this.draggingTl?.kill();
      this.draggingTl = gsap.timeline({ defaults: { ease: "power2.out", duration: 0.75, delay: 0.1 } })
        .to(this.edgeWarp.uniforms.u_strength, { value: this.edgeWarpParams.strength }, 0)
        .to(this.edgeWarp.uniforms.u_scale, { value: 1.2 }, 0)
        .to(this.camera.scale, { x: this.camera.originalScale.x + 0.35, y: this.camera.originalScale.y + 0.35 }, 0);
      if (this.cursor) this.draggingTl.to(this.cursor.position, { z: -100, duration: 1 }, 0);
    };
    this.onPointerUp = () => {
      if (!this.pointerDown) return;
      clearTimeout(this.clickTimeout);
      if (this.clickTarget) this.onClick();
      this.dragging = false;
      this.pointerDown = false;
      this.setCursor("grab");
      if (this.itemOpen) return;
      this.draggingTl?.kill();
      this.draggingTl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1 } })
        .to(this.edgeWarp.uniforms.u_strength, { value: 0 }, 0)
        .to(this.edgeWarp.uniforms.u_scale, { value: 1 }, 0)
        .to(this.camera.scale, { x: this.camera.originalScale.x, y: this.camera.originalScale.y }, 0);
      if (this.cursor) this.draggingTl.to(this.cursor.position, { z: 0, duration: 1 }, 0);
    };
    this.onWheel = (e) => {
      if (!this.allowControl || this.itemOpen) return;
      this.dragging = true;
      this.previousDragPos.copy(this.dragPos);
      this.dragPos.x += 1.2 * e.deltaX;
      this.dragPos.y -= 1.2 * e.deltaY;
      this.params.velocity -= 1e-5 * e.deltaX;
      clearTimeout(this.wheelTimeout);
      this.wheelTimeout = setTimeout(() => { this.dragging = false; }, 120); // the original leaves this on until the next click
    };
    this.onKeyUp = (e) => {
      if (!this.itemOpen || this.dragging || !this.allowSwitch) return;
      if (e.key === "ArrowLeft") this.switchItem(false);
      else if (e.key === "ArrowRight") this.switchItem(true);
      else if (e.key === "Escape") this.hideItem();
    };
    this.onResize = () => {
      this.scaleScene();
      this.updateFov();
      this.setOpenItemScale();
      this.chain.resize();
    };
    addEventListener("pointermove", this.onPointerMove);
    addEventListener("pointerdown", this.onPointerDown);
    addEventListener("pointerup", this.onPointerUp);
    addEventListener("wheel", this.onWheel, { passive: true });
    addEventListener("keyup", this.onKeyUp);
  }

  onPointerDrag(e: PointerEvent) {
    if (!this.allowControl || this.itemOpen) return;
    // The site only starts a drag once the pointer has moved a couple of px on both axes.
    if (Math.abs(this.origin.x - e.clientX) < 2 || Math.abs(this.origin.y - e.clientY) < 2) return;
    this.dragging = true;
    this.previousDragPos.copy(this.dragPos);
    this.dragPos.x += (this.last.x - e.clientX) * this.dragMultiplier;
    this.dragPos.y -= (this.last.y - e.clientY) * this.dragMultiplier;
    this.params.velocity += 1e-4 * (e.clientX - this.last.x);
    this.last.set(e.clientX, e.clientY);
  }

  onClick() {
    if (this.dragging || !this.allowSwitch) return;
    if (this.itemOpen) {
      if (this.hoveringPrev) return this.switchItem(false);
      if (this.hoveringNext) return this.switchItem(true);
      return this.hideItem();
    }
    if (this.intersects.length > 0) {
      this.itemOpen = true;
      this.dragVelocity.setScalar(0);
      this.openItem = this.intersects[0].object;
      this.showItem();
    }
  }

  playVideo(item: WorldItem, play: boolean, seconds = 0.2) {
    const video = item.material.uniforms.u_texture.value?.image;
    if (!(video instanceof HTMLVideoElement)) return;
    if (play && video.paused) {
      video.muted = false;
      video.volume = 0;
      video.play().catch(() => { video.muted = true; });
      gsap.to(video, { volume: 1, duration: seconds });
    } else if (!play && !video.paused) {
      gsap.to(video, { volume: 0, duration: seconds, onComplete: () => video.pause() });
    }
  }

  updateRaycaster() {
    if (!this.allowControl) return;
    this.raycaster.setFromCamera(this.mouse, this.camera);
    if (this.itemOpen) {
      this.hoveringPrev = this.raycaster.ray.intersectsBox(this.prevHand.bbox);
      this.hoveringNext = this.raycaster.ray.intersectsBox(this.nextHand.bbox);
      const hovered = this.hoveringNext ? this.nextHand : this.hoveringPrev ? this.prevHand : null;
      if (hovered && this.hoveredHand !== hovered) { this.hoveredHand = hovered; hovered.onHover(); }
      if (!hovered && this.hoveredHand) { this.hoveredHand.reset(); this.hoveredHand = null; }
      if (this.hoveredHand && !isTouch) this.hoveredHand.updateHoverRotation(this.raycaster.ray.direction);
      return;
    }
    if (isTouch || !this.pointerDown) {
      this.intersects = this.raycaster.intersectObjects(this.clickableItems, false);
      const hit = this.intersects[0]?.object;
      if (hit && this.hoveredItem !== hit) {
        if (this.hoveredItem) this.playVideo(this.hoveredItem, false);
        this.hoveredItem = hit;
        this.playVideo(hit, true);
        this.setCursor("pointer");
      } else if (!hit && this.hoveredItem) {
        this.playVideo(this.hoveredItem, false);
        this.hoveredItem = null;
        this.setCursor("grab");
      }
    }
  }

  // ---- the open item ------------------------------------------------------------------------------------------
  updateDetails() {
    if (!this.openItem) return;
    const { options } = this.openItem;
    const d = this.dom;
    if (options.show_caption) {
      d.title.style.display = "none";
      d.authorWrap.style.display = "none";
      d.caption.style.display = "block";
      d.caption.textContent = options.caption;
    } else {
      d.title.textContent = options.title;
      d.title.style.display = "block";
      d.authorWrap.style.display = options.author.length ? "block" : "none";
      d.author.textContent = options.author;
      d.caption.style.display = "none";
    }
    d.button.href = options.link || "#";
    d.button.style.visibility = options.link ? "visible" : "hidden";
  }

  /** Keeps the title above and the author/button below the open item, wherever it lands on screen. */
  layoutDetails() {
    if (!this.openItem || !this.itemOpen) return;
    const item = this.openItem;
    const box = (item.geometry.boundingBox as Box3).max;
    // The item sits directly in its cell, so its world position is simply cell + item (matrixWorld is only refreshed
    // when the details scene renders, which is later in the frame than this runs).
    const cell = cellOf(item);
    const world = new Vector3(cell.position.x + item.position.x, cell.position.y + item.position.y, item.position.z);
    const corner = (sx: number, sy: number) => new Vector3(world.x + sx * box.x * item.scale.x, world.y + sy * box.y * item.scale.y, world.z).project(this.camera);
    const top = corner(0, 1);
    const bottom = corner(0, -1);
    const toPx = (v: Vector3) => ({ x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight });
    const t = toPx(top);
    const b = toPx(bottom);
    this.dom.titleWrap.style.transform = `translateY(${t.y - innerHeight / 2 - this.dom.titleWrap.offsetHeight / 2 - 24}px)`;
    this.dom.meta.style.transform = `translateY(${b.y - innerHeight / 2 + this.dom.meta.offsetHeight / 2 + 40}px)`;
  }

  showItem() {
    this.openTimeline?.kill();
    const item = this.openItem;
    if (!item) return;
    this.dragPos.x = cellOf(item).position.x + item.position.x;
    this.dragPos.y = cellOf(item).position.y + item.position.y;
    this.prevHand.updateBox3(this.dragPos);
    this.nextHand.updateBox3(this.dragPos);
    this.updateDetails();
    this.navHands.position.set(this.dragPos.x, this.dragPos.y, -10);
    if (this.cursor) this.cursor.visible = false;
    this.scanlines.uniforms.u_color.value.copy(item.options.color);
    this.renderDetails.enabled = true;
    this.scanlines.enabled = true;
    this.detailsScene.add(cellOf(item));
    this.openTimeline = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.5 } })
      .to(item.position, { duration: 2, z: 300 }, 0)
      .to(item.scale, { duration: 2, x: this.options.openItemScale, y: this.options.openItemScale }, 0)
      .to(this.scanlines.uniforms.u_strength, { value: 1 }, 0)
      .to(this.edgeWarp.uniforms.u_strength, { value: this.edgeWarpParams.strength }, 0)
      .to(this.edgeWarp.uniforms.u_scale, { value: 1.2 }, 0)
      .to(this.camera.scale, { duration: 2, x: this.camera.originalScale.x + 0.35, y: this.camera.originalScale.y + 0.35 }, 0)
      .to(this.options, { duration: 2, cameraMovementMultiplier: 1 }, 0)
      .to(this.navHands.position, { z: 290, duration: 2 }, 0.2)
      .to(this.prevHand.position, { x: this.prevHand.originalPosition.x, duration: 1.8 }, 0.2)
      .to(this.nextHand.position, { x: this.nextHand.originalPosition.x, duration: 1.8 }, 0.2)
      .to(this.handMaterial.uniforms.uAlpha, { value: 1, duration: 1.8, onComplete: () => { this.prevHand.renderOrder = 10; this.nextHand.renderOrder = 10; } }, 0.2)
      .to(this.dom.details, { autoAlpha: 1, duration: 1 }, 0.5);
    if (this.cursor) this.openTimeline.to(this.cursor.scale, { x: 0, y: 0, z: 0 }, 0);
  }

  hideItem() {
    if (!this.openItem || this.switchTimeline?.isActive()) return;
    const item = this.openItem;
    this.openItem = null;
    this.openTimeline?.kill();
    this.prevHand.spinCount = this.nextHand.spinCount = 0;
    this.prevHand.rotation.x = this.nextHand.rotation.x = 0;
    if (this.cursor) this.cursor.visible = true;
    this.openTimeline = gsap.timeline({
      defaults: { ease: "expo.inOut", duration: 1.5 },
      onComplete: () => { if (!this.itemOpen) { this.renderDetails.enabled = false; this.scanlines.enabled = false; } },
    })
      .to(item.position, { duration: 1.1, z: item.originalPosition.z }, 0)
      .to(item.scale, { duration: 1.1, x: item.originalScale.x, y: item.originalScale.y }, 0)
      .to(this.camera.rotation, { x: 0, y: 0, z: 0 }, 0)
      .to(this.options, { cameraMovementMultiplier: 0.5 }, 0)
      .to(this.scanlines.uniforms.u_strength, { value: 0 }, 0)
      .to(this.edgeWarp.uniforms.u_strength, { value: 0 }, 0)
      .to(this.edgeWarp.uniforms.u_scale, { value: 1 }, 0)
      .to(this.camera.scale, { x: this.camera.originalScale.x, y: this.camera.originalScale.y }, 0)
      .call(() => { this.prevHand.renderOrder = 0; this.nextHand.renderOrder = 0; }, undefined, 0)
      .to(this.navHands.position, { z: -10, duration: 1.1 }, 0)
      .to(this.prevHand.position, { x: sm() ? 0 : this.prevHand.originalPosition.x + 40 }, 0)
      .to(this.nextHand.position, { x: sm() ? 0 : this.nextHand.originalPosition.x - 40 }, 0)
      .to(this.handMaterial.uniforms.uAlpha, { value: 0, duration: 1.35 }, 0)
      .to(this.dom.details, { duration: 0.65, autoAlpha: 0 }, 0)
      .call(() => { this.itemOpen = false; }, undefined, 0.2)
      .call(() => { if (!this.openItem || this.openItem === item) this.items.add(cellOf(item)); }, undefined, 1.1);
    if (this.cursor) this.openTimeline.to(this.cursor.scale, { x: this.cursor.originalScale, y: this.cursor.originalScale, z: this.cursor.originalScale, duration: 0.5 }, 1);
  }

  switchItem(forward: boolean) {
    if (!this.itemOpen) return;
    this.allowSwitch = false;
    clearTimeout(this.allowSwitchTimeout);
    this.allowSwitchTimeout = setTimeout(() => { this.allowSwitch = true; }, 1000);
    gsap.killTweensOf([this.prevHand.position, this.nextHand.position]);
    const previous = this.openItem;
    if (!previous) return;
    let index = previous.options.index + (forward ? 1 : -1);
    if (index === this.itemCount) index = 0;
    else if (index === -1) index = this.itemCount - 1;
    this.openItem = this.clickableItems[index];
    const item = this.openItem;
    this.dragPos.x = cellOf(item).position.x + item.position.x;
    this.dragPos.y = cellOf(item).position.y + item.position.y;
    this.prevHand.updateBox3(this.dragPos);
    this.nextHand.updateBox3(this.dragPos);
    this.updateDetails();
    const color = item.options.color;
    this.detailsScene.add(cellOf(item));
    this.items.add(cellOf(previous));
    const hand = forward ? this.nextHand : this.prevHand;
    hand.spinCount++;
    this.playVideo(previous, false, 0.4);
    this.playVideo(item, true, 0.4);
    this.switchTimeline = gsap.timeline({ defaults: { ease: "expo.out", duration: 0.75 } })
      .to(previous.position, { duration: 1, z: previous.originalPosition.z }, 0)
      .to(previous.scale, { duration: 1, x: previous.originalScale.x, y: previous.originalScale.y }, 0)
      .to(item.position, { duration: 1, z: 300 }, 0)
      .to(item.scale, { duration: 1, x: this.options.openItemScale, y: this.options.openItemScale }, 0)
      .to(this.scanlines.uniforms.u_color.value, { duration: 1, r: color.r, g: color.g, b: color.b }, 0)
      .to(this.navHands.position, { x: this.dragPos.x, y: this.dragPos.y }, 0)
      .to(hand.mesh.rotation, { x: MathUtils.degToRad(forward ? 0 : 180) + MathUtils.degToRad(360) * hand.spinCount }, 0);
  }

  // ---- frame --------------------------------------------------------------------------------------------------
  updateCamera() {
    const cam = this.camera;
    cam.position.x = MathUtils.lerp(cam.position.x, this.dragPos.x, 0.15);
    cam.position.y = MathUtils.lerp(cam.position.y, this.dragPos.y, 0.15);
    cam.position.z = this.initialCameraZ;
    cam.lookAt(cam.position);
    cam.translateZ(this.options.cameraTranslateZ);
    if (isTouch) return;
    const k = this.options.cameraMovementMultiplier;
    cam.translateZ(-this.options.cameraZOffset * k);
    this._e.set(this.smoothMouse.y * this.options.mouseMoveAngleY * k, -this.smoothMouse.x * this.options.mouseMoveAngleX * k, 0);
    cam.quaternion.multiply(this._q.setFromEuler(this._e));
    this._e.set(0, 0, -0.05 * (this.smoothMouse.x - this.smoothMouse2.x) * k);
    cam.quaternion.multiply(this._q.setFromEuler(this._e));
    cam.translateZ(this.options.cameraZOffset * k);
    cam.updateMatrixWorld();
  }

  update(elapsed: number) {
    this.time = elapsed;
    this.mouseGl.set(this.mouse.x * innerWidth / 2, this.mouse.y * innerHeight / 2);

    if (this.updateIntroText) {
      this.params.velocity *= 0.94;
      this.sphere.rotation.y += this.params.velocity + 0.002 * Math.sign(this.params.velocity);
      this.introTextGroup.position.set(this.camera.position.x, this.camera.position.y, 0);
      this.unseenText.material.uniforms.u_time.value = elapsed;
      this.introPass.uniforms.u_time.value = elapsed;
    }

    if (this.allowControl) {
      if (this.dragging) {
        this.dragVelocity.set(this.dragPos.x - this.previousDragPos.x, this.dragPos.y - this.previousDragPos.y);
      } else if (!this.itemOpen) {
        this.dragPos.x += this.dragVelocity.x;
        this.dragPos.y += this.dragVelocity.y;
        this.dragVelocity.multiplyScalar(this.dragFriction);
      }
    }
    this.smoothDragVelocity.x += 0.05 * (Math.abs(this.dragVelocity.x) - this.smoothDragVelocity.x);
    this.smoothDragVelocity.y += 0.05 * (Math.abs(this.dragVelocity.y) - this.smoothDragVelocity.y);
    this.afterImage.uniforms.damp.value = MathUtils.clamp(
      (this.smoothDragVelocity.x + this.smoothDragVelocity.y) * this.params.trailVelocity, 0, this.params.trailDrag,
    );
    this.mouseVelocity.multiplyScalar(0.9);
    this.smoothMouse.lerp(this.mouse, 0.075);
    this.smoothMouse2.lerp(this.mouse, 0.02);

    this.updateCamera();
    this.updateViewMatrix();
    this.sphere.position.x = this.camera.position.x;
    this.sphere.position.y = this.camera.position.y;
    this.updatePositions();
    this.updateCursorPosition();
    this.checkVisibility();
    this.updateProximity();
    this.updateRaycaster();
    this.scanlines.uniforms.time.value = elapsed;
    this.layoutDetails();

    this.updateViewMatrix(); // tweens may have changed camera.scale since the last call
    this.renderer.setRenderTarget(this.chain.input);
    this.renderer.render(this.scene, this.camera);
    this.chain.render(this.renderTarget);
  }
}
