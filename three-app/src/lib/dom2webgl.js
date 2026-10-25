import {
  Box3, Color, Group, LinearFilter, Mesh, MeshBasicMaterial, MeshMatcapMaterial, PlaneGeometry, ShaderMaterial, Texture,
  TextureLoader, Vector2, Vector3, LinearSRGBColorSpace, VideoTexture, MathUtils, Raycaster,
} from "three";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Text } from "troika-three-text";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";

import imageVert from "../shaders/project/image.vert?raw";
import imageFrag from "../shaders/project/image.frag?raw";
import modelVert from "../shaders/project/model.vert?raw";
import modelFrag from "../shaders/project/model.frag?raw";
import revealVert from "../shaders/project/textreveal.vert?raw";
import revealFrag from "../shaders/project/textreveal.frag?raw";
import awardFrag from "../shaders/project/award.frag?raw";
import transitionVert from "../shaders/project/transition.vert?raw";
import transitionFrag from "../shaders/project/transition.frag?raw";
import progressVert from "../shaders/project/progress.vert?raw";
import progressFrag from "../shaders/project/progress.frag?raw";
import sliderVert from "../shaders/project/slider.vert?raw";
import sliderFrag from "../shaders/project/slider.frag?raw";

// The only two WebGL faces the site uses for text (CSS font-family -> font file for troika's SDF renderer).
const FONTS = {
  "Neue Montreal": { url: "/fonts/NeueMontreal-Regular.woff", sdfGlyphSize: 128 },
  "Saol Display": { url: "/fonts/SaolDisplay-LightItalic.woff", sdfGlyphSize: 128 },
};

/**
 * DOM-to-WebGL bridge. Elements marked `dom2webgl` in the page get a WebGL twin in the pixel-space scene (1 world unit =
 * 1 css px at z = 0): the twin is sized to the element, placed where the element sits at scroll 0, and then moved with
 * the smoothed scroll position so it stays locked to the page. The theme CSS hides the original element.
 *
 * Supported: images, videos (plane with the site's image shader), `c:ProjectModel` (matcap-shaded glTF), `c:WebGLText`
 * (SDF text laid out to match the element) and `c:TextReveal` (background-coloured mask that wipes off a text block),
 * `c:PhoneModel` (phone showing the images/videos inside its element) and `c:Awards` (award badges cycling with the
 * award list). Everything else (the slider, transitions…) falls back to its plain DOM rendering for now.
 */
export class Dom2Webgl {
  /**
   * @param {object} o
   * @param {import("three").Scene} o.scene
   * @param {ReturnType<typeof import("./assets.js").createLoaders>} o.loaders
   * @param {import("./smoothScroll.js").SmoothScroll} o.scroll
   * @param {Record<string, {value: unknown}>} o.globals fog + resolution uniforms shared by every item
   * @param {import("three").Camera} o.camera
   * @param {{x:number,y:number}} o.mouse normalized pointer
   * @param {{x:number,y:number}} o.mouseSmooth smoothed normalized pointer
   * @param {boolean} o.darkTheme page uses the dark matcap
   * @param {import("three").Texture[]} o.matcaps [light, dark]
   */
  constructor({ scene, camera, loaders, scroll, globals, mouse, mouseSmooth, darkTheme, matcaps }) {
    Object.assign(this, { scene, camera, loaders, scroll, globals, mouse, mouseSmooth, darkTheme, matcaps });
    this.items = [];
    this.textItems = [];
    this.planeGeometry = new PlaneGeometry(1, 1, 4, 20);
    this.imageMaterial = new ShaderMaterial({
      vertexShader: imageVert,
      fragmentShader: imageFrag,
      uniforms: {
        u_texture: { value: null }, u_opacity: { value: 1 }, u_innerScale: { value: 1 }, u_innerY: { value: 0 },
        u_innerX: { value: 0 }, u_screenCenterTexture: { value: 0 }, u_edgeFade: { value: 1 }, u_progress: { value: 0 },
        u_enableBend: { value: false }, u_time: { value: 0 }, u_size: { value: new Vector2(1, 1) },
      },
      transparent: true,
    });
  }

  build(root) {
    this.root = root;
    for (const el of root.querySelectorAll("[dom2webgl]")) {
      const kind = el.getAttribute("dom2webgl");
      let item = null;
      if (el instanceof HTMLImageElement || el instanceof HTMLVideoElement) item = new MediaItem(this, el);
      else if (kind === "c:ProjectModel") item = new ProjectModelItem(this, el);
      else if (kind === "c:WebGLText") item = new TextItem(this, el);
      else if (kind === "c:TextReveal") item = new TextRevealItem(this, el);
      else if (kind === "c:PhoneModel") item = new PhoneModelItem(this, el);
      else if (kind === "c:Awards") item = new AwardsItem(this, el);
      else if (kind === "c:Slider") item = new SliderItem(this, el);
      else if (kind === "c:ProjectTransition") item = new ProjectTransitionItem(this, el);
      else if (kind === "c:ProjectTransitionText") item = new ProjectTransitionTextItem(this, el);
      else if (kind === "c:ProjectScrollProgress") item = new ProjectScrollProgressItem(this, el);
      if (item) this.items.push(item);
      if (item instanceof TextItem) this.textItems.push(item);
    }
    for (const item of this.items) {
      // Models, phones and awards load asynchronously; anything built on top of them (the footer transition) waits.
      item.loadPromise = Promise.resolve(item.load());
      this.scene.add(item.group);
    }
  }

  /** Resolves once every item has finished loading (a failed asset doesn't block the others). */
  loaded() {
    return Promise.allSettled(this.items.map((item) => item.loadPromise));
  }

  /** Re-measure every element (layout changed). Call after the scroll transform has been applied for the frame. */
  resize() {
    for (const item of this.items) item.measure();
  }

  update(elapsed) {
    const scrollPos = this.scroll.currentPos;
    for (const item of this.items) item.update(elapsed, scrollPos);
  }

  dispose() {
    for (const item of this.items) item.dispose();
    this.items = [];
    this.textItems = [];
    this.planeGeometry.dispose();
    this.imageMaterial.dispose();
  }
}

class DomItem {
  constructor(owner, el) {
    this.owner = owner;
    this.el = el;
    this.group = new Group();
    this.group.visible = false;
    this.inner = this.group; // the object glProps like "rotation.y" apply to
    this.hidden = false; // switched off for good (e.g. a finished text-reveal mask)
    el._webGLItem = this;
    this.originalY = 0;
    this.x = 0;
    this.widthPx = 0;
    this.heightPx = 0;
    this.ready = false;
  }

  syncDomSize() {
    this.widthPx = this.el.clientWidth;
    this.heightPx = this.el.clientHeight;
  }

  /** Position where the element sits at scroll 0, in world units. */
  measure() {
    this.syncDomSize();
    const rect = this.el.getBoundingClientRect();
    const pageTop = rect.top + this.owner.scroll.currentPos;
    // The DOM element carries the same animated offsets the twin applies itself (glProps position.x/y mirror the
    // element's x/y tweens), so take them back out to get the element's resting layout position.
    const glX = this.el._glProps?.["position.x"] ?? 0;
    const glY = this.el._glProps?.["position.y"] ?? 0;
    this.x = -innerWidth / 2 + rect.left + rect.width / 2 - glX;
    this.originalY = innerHeight / 2 - pageTop - rect.height / 2 + glY;
    this.applySize();
  }

  applySize() {}

  /** Off-screen items are skipped entirely (and videos are paused). */
  /** Uniforms that `glProps: { uniforms }` tweens write to (media, reveal mask). */
  get uniforms() {
    return null;
  }

  /** Copies the tweened WebGL state (el._glProps) onto the twin; the scroll axis is y with the site's sign convention. */
  update(elapsed, scrollPos) {
    const props = this.el._glProps;
    let y = this.originalY + scrollPos;
    if (props) {
      for (const key in props) {
        if (key === "uniforms") {
          const u = this.uniforms;
          if (u) for (const name in props.uniforms) if (u[name]) u[name].value = props.uniforms[name];
        } else if (key === "position.y") {
          y -= props[key];
        } else {
          const [a, b] = key.split(".");
          if (b) this.inner[a][b] = props[key];
        }
      }
    }
    this.group.position.set(this.x, y, 0);
    const near = Math.abs(y) < innerHeight / 2 + this.heightPx / 2 + 150;
    this.setVisible(near && this.ready && !this.hidden);
  }

  setVisible(visible) {
    this.group.visible = visible;
  }

  load() {}
  dispose() {}
}

const textureLoader = new TextureLoader();

class MediaItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    this.isVideo = el instanceof HTMLVideoElement;
    this.material = owner.imageMaterial.clone();
    // Clones share uniform objects with their source unless replaced.
    this.material.uniforms = Object.fromEntries(Object.entries(this.material.uniforms).map(([k, u]) => [k, { value: u.value?.clone?.() ?? u.value }]));
    Object.assign(this.material.uniforms, {
      u_resolution: owner.globals.u_resolution, fogNear: owner.globals.fogNear, fogFar: owner.globals.fogFar,
      fogColor: owner.globals.fogColor,
    });
    this.mesh = new Mesh(owner.planeGeometry, this.material);
    this.inner = this.mesh;
    this.group.add(this.mesh);
    el._glProps ??= { uniforms: {} };
  }

  get uniforms() {
    return this.material.uniforms;
  }

  load() {
    if (this.isVideo) {
      // Metadata up front so the element has its real height (stable page layout); playback starts when near.
      const video = this.el;
      video.crossOrigin = "anonymous";
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      // Most pages keep the source in data-src (set here so nothing downloads before the page is built); a few use src.
      const source = video.dataset.src ?? video.getAttribute("src");
      if (source) video.src = source;
      return;
    }
    const src = this.el.currentSrc || this.el.src;
    textureLoader.load(src, (texture) => {
      texture.colorSpace = LinearSRGBColorSpace;
      this.material.uniforms.u_texture.value = texture;
      this.ready = true;
    });
  }

  startVideo() {
    if (this.videoStarted) return;
    this.videoStarted = true;
    const video = this.el;
    video.preload = "auto";
    const texture = new VideoTexture(video);
    texture.minFilter = LinearFilter;
    texture.generateMipmaps = false;
    texture.colorSpace = LinearSRGBColorSpace;
    this.material.uniforms.u_texture.value = texture;
    video.addEventListener("loadeddata", () => { this.ready = true; }, { once: true });
  }

  applySize() {
    this.mesh.scale.set(this.widthPx, this.heightPx, 1);
    this.material.uniforms.u_size.value.set(this.widthPx, this.heightPx);
  }

  update(elapsed, scrollPos) {
    const y = this.originalY + scrollPos;
    const near = Math.abs(y) < innerHeight / 2 + this.heightPx / 2 + 150;
    if (this.isVideo && near) this.startVideo();
    super.update(elapsed, scrollPos);
    this.material.uniforms.u_time.value = elapsed;
    if (this.isVideo && this.videoStarted && this.ready) {
      if (near && this.el.paused) this.el.play().catch(() => {});
      else if (!near && !this.el.paused) this.el.pause();
    }
  }

  dispose() {
    this.material.uniforms.u_texture.value?.dispose();
    this.material.dispose();
  }
}

class ProjectModelItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    el._glProps = { "position.y": 0 };
  }

  get uniforms() {
    return this.material?.uniforms ?? null;
  }

  async load() {
    const gltf = await this.owner.loaders.gltf(this.el.dataset.src);
    const o = this.owner;
    this.model = gltf.scene;
    this.material = new ShaderMaterial({
      vertexShader: modelVert,
      fragmentShader: modelFrag,
      uniforms: {
        uMatcapLight: { value: o.matcaps[0] },
        uMatcapDark: { value: o.matcaps[1] },
        uBaseColor: { value: o.globals.baseColor.value },
        uNextBaseColor: { value: new Color(this.el.dataset.nextBgcolor ?? 0) },
        uTransitionProgress: { value: 0 },
        fogNear: o.globals.fogNear, fogFar: o.globals.fogFar, fogColor: o.globals.fogColor,
      },
      transparent: true,
      side: 2, // DoubleSide
      depthTest: false,
      defines: {
        LIGHTMODE: o.darkTheme,
        TRANSITION: this.el.dataset.transition !== undefined,
        TO_LIGHTMODE: this.el.dataset.lightMode === "true",
      },
    });
    this.model.children.forEach((child, i) => {
      child.index = i;
      child.originalPosition = child.position.clone();
      child.originalRotation = child.rotation.clone();
      child.material = this.material;
    });
    this.model.renderOrder = -1;
    this.inner = this.model;
    this.group.add(this.model);
    if (this.el.dataset.scale) this.group.scale.setScalar(parseFloat(this.el.dataset.scale));

    const box = new Box3().setFromObject(this.model);
    this.pixelScale = new Vector2(box.max.x - box.min.x, box.max.y - box.min.y);
    this.ready = true;
    this.measure();
  }

  applySize() {
    if (!this.model) return;
    this.model.scale.setScalar(Math.min(this.widthPx / this.pixelScale.x, this.heightPx / this.pixelScale.y));
  }

  update(elapsed, scrollPos) {
    super.update(elapsed, scrollPos);
    if (!this.model) return;
    const m = this.owner.mouseSmooth;
    for (const child of this.model.children) {
      child.rotation.x = child.originalRotation.x + (0.1 * -m.y + 0.02 * Math.sin(elapsed + child.index));
      child.rotation.y = child.originalRotation.y + (0.15 * m.x + 0.05 * Math.cos(elapsed + child.index + 21.263));
      child.position.y = child.originalPosition.y + (5 * Math.cos(elapsed + child.index)) / this.model.scale.x;
    }
    this.group.rotation.x = 0.1 * -m.y;
    this.group.rotation.y = 0.15 * m.x;
  }

  dispose() {
    this.material?.dispose();
  }
}

class TextRevealItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    el._glProps = { uniforms: {} };
    this.material = new ShaderMaterial({
      vertexShader: revealVert,
      fragmentShader: revealFrag,
      uniforms: {
        u_bgColor: { value: owner.globals.baseColor.value },
        u_progress: { value: 0 },
        u_scrollPos: { value: 0 },
        u_ratio: { value: 1 },
      },
      transparent: true,
      depthTest: false,
    });
    this.mesh = new Mesh(new PlaneGeometry(), this.material);
    this.inner = this.mesh;
    this.group.renderOrder = -2;
    this.group.add(this.mesh);
    this.ready = true;
  }

  get uniforms() {
    return this.material.uniforms;
  }

  applySize() {
    this.mesh.scale.set(this.widthPx, this.heightPx, 1);
    this.material.uniforms.u_ratio.value = this.widthPx > this.heightPx ? this.widthPx / this.heightPx : this.heightPx / this.widthPx;
  }

  update(elapsed, scrollPos) {
    super.update(elapsed, scrollPos);
    this.material.uniforms.u_scrollPos.value = scrollPos;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.material.dispose();
  }
}

/**
 * Real text rendered as signed-distance-field glyphs, laid out to match the DOM element's font, size, tracking, line
 * height, alignment and colour. Glyph bounds are exposed so intro animations can slide letters into their clip rect.
 */
export class TextItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    el._glProps = { "position.x": 0, "position.y": 0, uniforms: {} };
    this.text = new Text();
    Object.assign(this.text, { text: el.innerText, anchorX: "center", anchorY: "middle" });
    this.text.material.depthTest = false;
    this.inner = this.text;
    // The text hangs off a horizontal anchor point on its side of the element (see syncDomSize); animations that move
    // the text itself (glProps position.x) then stack on top of that.
    this.anchor = new Group();
    this.anchor.add(this.text);
    this.group.add(this.anchor);
    this.synced = new Promise((resolve) => { this.resolveSynced = resolve; });
  }

  syncDomSize() {
    super.syncDomSize();
    const style = getComputedStyle(this.el);
    const rect = this.el.getBoundingClientRect();
    const family = style.fontFamily.split(",")[0].replace(/["']/g, "").trim();
    const font = FONTS[family] ?? FONTS["Neue Montreal"];
    this.fontSize = parseFloat(style.fontSize);
    const lineHeightPx = parseFloat(style.lineHeight) || this.fontSize * 1.2;
    // An element showing one line must stay one line: glyph advances differ a few px from the browser's, which would
    // otherwise tip a tight maxWidth over into a wrap. Paragraphs keep the DOM width as their wrap limit.
    const singleLine = rect.height < lineHeightPx * 1.5;
    const align = ["left", "right"].includes(style.textAlign) ? style.textAlign : style.textAlign === "start" ? "left" : "center";
    // Anchor on the aligned side so the first letter starts where the browser starts it, whatever the glyph widths.
    this.anchor.position.x = align === "left" ? -rect.width / 2 : align === "right" ? rect.width / 2 : 0;
    const [r, g, b] = style.color.match(/\d+(?:\.\d+)?/g).map(Number);
    Object.assign(this.text, {
      font: font.url,
      fontSize: this.fontSize,
      letterSpacing: (parseFloat(style.letterSpacing) || 0) / this.fontSize,
      maxWidth: singleLine ? Infinity : rect.width + 4,
      whiteSpace: singleLine ? "nowrap" : "normal",
      lineHeight: lineHeightPx / this.fontSize,
      textAlign: align,
      anchorX: align,
      color: (r << 16) | (g << 8) | b,
      sdfGlyphSize: font.sdfGlyphSize,
      // Slightly larger than the element, positioned relative to the anchor point: it only exists so glyphs that are
      // slid out of their box during intro animations get hidden.
      clipRect: [
        align === "left" ? -0.1 * rect.width : align === "right" ? -1.1 * rect.width : -0.6 * rect.width, -0.5 * rect.height,
        align === "left" ? 1.1 * rect.width : align === "right" ? 0.1 * rect.width : 0.6 * rect.width, 0.5 * rect.height,
      ],
    });
    this.text.sync(() => {
      this.copyGlyphPositions();
      this.ready = true;
      this.resolveSynced();
    });
  }

  get bounds() {
    return this.text.geometry.attributes.aTroikaGlyphBounds;
  }

  copyGlyphPositions() {
    const a = this.bounds;
    this.glyphPositions = [];
    if (!a) return;
    for (let i = 0; i < a.count; i++) {
      const o = i * 4;
      this.glyphPositions[i] = { minX: a.array[o], minY: a.array[o + 1], maxX: a.array[o + 2], maxY: a.array[o + 3] };
    }
  }

  updateGlyphPositions() {
    const a = this.bounds;
    this.glyphPositions.forEach((g, i) => {
      const o = i * 4;
      a.array[o] = g.minX; a.array[o + 1] = g.minY; a.array[o + 2] = g.maxX; a.array[o + 3] = g.maxY;
    });
    a.needsUpdate = true;
  }

  addToGlyphPositions({ minX = 0, minY = 0, maxX = 0, maxY = 0 } = {}) {
    const a = this.bounds;
    for (let i = 0; i < a.count; i++) {
      const o = i * 4;
      a.array[o] += minX; a.array[o + 1] += minY; a.array[o + 2] += maxX; a.array[o + 3] += maxY;
    }
    a.needsUpdate = true;
  }

  // measure() already ran syncDomSize (which configures and lays out the text), so there is nothing more to size.
  applySize() {}

  dispose() {
    this.text.dispose();
  }
}

const phoneModel = { promise: null };

/** A phone mockup whose screen shows the images/videos inside its element; the body is a translucent matcap shell. */
export class PhoneModelItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    // _glProps is deliberately not preset: the animator installs the page's own from-state (tilt) when it is declared.
    this.media = [...el.querySelectorAll("img, video")];
    this.textures = [];
    this.ambient = 100 * Math.random(); // phase offset so several phones don't bob in sync
  }

  async load() {
    const o = this.owner;
    phoneModel.promise ??= o.loaders.gltf("/models/phone.glb");
    const gltf = await phoneModel.promise;

    for (const media of this.media) {
      if (media instanceof HTMLVideoElement) {
        media.crossOrigin = "anonymous";
        media.muted = true;
        media.loop = true;
        media.playsInline = true;
        if (!media.src && media.dataset.src) media.src = media.dataset.src;
        const texture = new VideoTexture(media);
        texture.flipY = false;
        texture.minFilter = LinearFilter;
        texture.generateMipmaps = false;
        texture.colorSpace = LinearSRGBColorSpace;
        this.textures.push({ texture, type: "video" });
      } else {
        const texture = await new Promise((resolve) => textureLoader.load(media.currentSrc || media.src, resolve));
        texture.flipY = false;
        texture.colorSpace = LinearSRGBColorSpace;
        this.textures.push({ texture, type: "image" });
      }
    }
    if (!this.textures.length) return;

    const root = cloneSkinned(gltf.scene);
    const body = root.getObjectByName("Body");
    this.screen = root.getObjectByName("Screen");
    body.material = new MeshMatcapMaterial({
      matcap: o.darkTheme ? o.matcaps[1] : o.matcaps[0],
      color: o.globals.baseColor.value,
      opacity: 0.3,
      transparent: true,
    });
    this.screen.material = new MeshBasicMaterial({ map: this.textures[0].texture, transparent: true });
    body.renderOrder = 100;
    this.screen.renderOrder = 100;

    this.item = new Group();
    this.item.add(root);
    this.root = root;
    this.inner = this.item;
    this.group.add(this.item);
    const box = new Box3().setFromObject(this.item);
    this.pixelScale = new Vector2(box.max.x - box.min.x, box.max.y - box.min.y);

    // Videos on the screen only play while their section is on screen.
    if (this.textures.some((t) => t.type === "video")) {
      this.videoTrigger = ScrollTrigger.create({
        trigger: this.el.closest(".container") ?? this.el,
        onToggle: (self) => {
          const video = this.screen.material.map?.image;
          if (video instanceof HTMLVideoElement) (self.isActive ? video.play() : video.pause())?.catch?.(() => {});
        },
      });
    }
    this.ready = true;
    this.measure();
  }

  applySize() {
    if (!this.item) return;
    this.item.scale.setScalar(Math.min(this.widthPx / this.pixelScale.x, this.heightPx / this.pixelScale.y));
  }

  update(elapsed, scrollPos) {
    super.update(elapsed, scrollPos);
    if (!this.item) return;
    const m = this.owner.mouse;
    const t = elapsed + this.ambient;
    this.item.rotation.x += 75e-5 * Math.sin(t);
    this.item.rotation.y += 0.01 * Math.cos(t);
    this.root.rotation.x += 0.075 * (-0.05 * m.y - this.root.rotation.x);
    this.root.rotation.y += 0.075 * (0.1 * m.x - this.root.rotation.y);
    this.item.position.y += 0.1 * Math.cos(t);
  }

  dispose() {
    this.videoTrigger?.kill();
    this.textures.forEach((t) => t.texture.dispose());
  }
}

const AWARD_MODELS = ["generic", "awwwards", "css", "euro", "fwa", "lovie", "webby"];

/** Award badges: one 3D badge at a time, cycling on a timer and following the hovered entry of the awards list. */
export class AwardsItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    this.list = [...document.querySelectorAll(".js-awards .js-award")];
    this.models = {};
    this.hovering = false;
    this.activeId = -1;
    this.activeModel = null;
    this.activeDom = null;
    this.onEnter = (e) => this.updateState(e.currentTarget, true);
    this.onLeave = () => {
      clearTimeout(this.leaveTimeout);
      this.leaveTimeout = setTimeout(() => {
        this.hovering = false;
        this.cycleInterval = setInterval(() => this.cycle(), 3000);
      }, 1000);
    };
  }

  async load() {
    const names = [...new Set(this.list.map((li) => li.dataset.awardModel).filter((n) => AWARD_MODELS.includes(n)))];
    const o = this.owner;
    const gltfs = await Promise.all(names.map((n) => o.loaders.gltf(`/models/awards/${n}.glb`)));
    this.item = new Group();
    this.inner = this.item;
    const base = new ShaderMaterial({
      vertexShader: modelVert,
      fragmentShader: awardFrag,
      uniforms: {
        uMatcap: { value: o.darkTheme ? o.matcaps[1] : o.matcaps[0] },
        uBaseColor: { value: o.globals.baseColor.value },
        uOpacity: { value: 0.3 },
        fogNear: o.globals.fogNear, fogFar: o.globals.fogFar, fogColor: o.globals.fogColor,
      },
      transparent: true,
      side: 2,
      depthTest: false,
      defines: { LIGHTMODE: o.darkTheme },
    });
    names.forEach((name, i) => {
      const scene = gltfs[i].scene;
      this.models[name] = scene;
      const box = new Box3().setFromObject(scene);
      scene.pixelScale = new Vector2(box.max.x - box.min.x, box.max.y - box.min.y);
      scene.originalScale = new Vector3();
      const material = base.clone();
      Object.assign(material.uniforms, { fogNear: o.globals.fogNear, fogFar: o.globals.fogFar, fogColor: o.globals.fogColor });
      scene.children[0].material = material;
      scene.visible = false;
      this.item.add(scene);
    });
    this.item.rotation.set(-0.1, 0, 0.3);
    this.group.add(this.item);

    this.cycleInterval = setInterval(() => this.cycle(), 2500);
    this.list.forEach((li) => { li.addEventListener("mouseenter", this.onEnter); li.addEventListener("mouseleave", this.onLeave); });
    this.ready = true;
    this.measure();
  }

  cycle() {
    if (this.hovering || !this.list.length) return;
    this.activeId = (this.activeId + 1) % this.list.length;
    this.updateState(this.list[this.activeId], false);
  }

  updateState(li, fromHover) {
    clearTimeout(this.leaveTimeout);
    if (fromHover) { clearInterval(this.cycleInterval); this.hovering = true; }
    const next = this.models[li.dataset.awardModel];
    if (next && this.activeModel !== next) {
      if (this.activeModel) this.hideModel(this.activeModel);
      this.activeModel = next;
      this.activeId = this.list.indexOf(li);
      this.showModel(next);
    }
    if (this.activeDom) this.setListState(this.activeDom, false);
    this.activeDom = li.querySelector(".js-award-inner");
    if (this.activeDom) this.setListState(this.activeDom, true);
  }

  setListState(inner, active) {
    gsap.timeline({ defaults: { duration: 1, ease: "expo.out" } })
      .to(inner, { x: active ? "1.25rem" : "0rem" }, 0)
      .to(inner.querySelector(".js-award-arrow span"), { x: active ? "0%" : "100%" }, 0);
  }

  showModel(model) {
    model.visibilityTween?.kill();
    model.visible = true;
    const u = model.children[0].material.uniforms;
    model.visibilityTween = gsap.timeline({ defaults: { duration: 1, ease: "expo.out" } })
      .fromTo(model.scale, { x: 0.5 * model.originalScale.x, y: 0.5 * model.originalScale.y, z: 0.5 * model.originalScale.z },
        { x: model.originalScale.x, y: model.originalScale.y, z: model.originalScale.z }, 0)
      .fromTo(u.uOpacity, { value: 0 }, { value: 0.3 }, 0)
      .fromTo(model.rotation, { y: MathUtils.degToRad(180), x: MathUtils.degToRad(-45) }, { y: MathUtils.degToRad(360), x: 0 }, 0);
  }

  hideModel(model) {
    model.visibilityTween?.kill();
    model.visibilityTween = gsap.timeline({ defaults: { duration: 0.5, ease: "expo.out" }, onComplete: () => { model.visible = false; } })
      .to(model.scale, { x: 0.5 * model.originalScale.x, y: 0.5 * model.originalScale.y, z: 0.5 * model.originalScale.z }, 0)
      .to(model.children[0].material.uniforms.uOpacity, { value: 0 }, 0);
  }

  applySize() {
    if (!this.item) return;
    for (const model of Object.values(this.models)) {
      model.scale.setScalar(Math.min(this.widthPx / model.pixelScale.x, this.heightPx / model.pixelScale.y));
      model.originalScale.copy(model.scale);
    }
  }

  update(elapsed, scrollPos) {
    super.update(elapsed, scrollPos);
    if (!this.item) return;
    const m = this.owner.mouseSmooth;
    this.group.rotation.x = 0.1 * -m.y + 0.02 * Math.sin(elapsed);
    this.group.rotation.y = 0.15 * m.x + 0.05 * Math.cos(elapsed + 21.263);
    this.item.position.y = 5 * Math.cos(elapsed);
  }

  dispose() {
    clearInterval(this.cycleInterval);
    clearTimeout(this.leaveTimeout);
    this.list.forEach((li) => { li.removeEventListener("mouseenter", this.onEnter); li.removeEventListener("mouseleave", this.onLeave); });
  }
}

/** Full-height plane in the next project's colour that the footer wipes upward while you scroll past the end. */
export class ProjectTransitionItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    this.material = new ShaderMaterial({
      vertexShader: transitionVert,
      fragmentShader: transitionFrag,
      uniforms: {
        u_toColor: { value: new Color(el.dataset.nextBgcolor) },
        u_progress: { value: 0 },
        u_adjust: { value: 1 },
        u_velo: { value: 0 },
      },
      depthTest: false,
    });
    this.mesh = new Mesh(new PlaneGeometry(), this.material);
    this.inner = this.mesh;
    this.group.add(this.mesh);
    this.ready = true;
  }

  get uniforms() {
    return this.material.uniforms;
  }

  applySize() {
    this.mesh.scale.set(this.widthPx, this.heightPx, 1);
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.material.dispose();
  }
}

/**
 * Footer text ("Next", the next project's title, "(Keep scrolling)") that changes from its own colour to the next
 * project's colour as the transition wipe passes over it.
 */
export class ProjectTransitionTextItem extends TextItem {
  constructor(owner, el) {
    super(owner, el);
    this.text.material = new ShaderMaterial({
      vertexShader: progressVert,
      fragmentShader: progressFrag,
      uniforms: {
        u_fromColor: { value: new Color() },
        u_toColor: { value: new Color(el.dataset.nextColor) },
        u_progress: { value: 0 },
        u_adjust: { value: 1 },
        u_velo: { value: 0 },
        u_resolution: owner.globals.u_resolution,
        fogNear: owner.globals.fogNear, fogFar: owner.globals.fogFar, fogColor: owner.globals.fogColor,
      },
      depthTest: false,
      transparent: true,
    });
  }

  get uniforms() {
    return this.text.material.uniforms;
  }

  syncDomSize() {
    super.syncDomSize();
    this.text.material.uniforms.u_fromColor.value.set(this.text.color);
  }
}

/** The thin line under "(Keep scrolling)" that grows across as the transition progresses. */
export class ProjectScrollProgressItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    this.reference = owner.root.querySelector(".js-keep-scrolling");
    this.material = new ShaderMaterial({
      vertexShader: progressVert,
      fragmentShader: progressFrag,
      uniforms: {
        u_fromColor: { value: new Color(el.dataset.color) },
        u_toColor: { value: new Color(el.dataset.nextColor) },
        u_progress: { value: 0 },
        u_adjust: { value: 1 },
        u_velo: { value: 0 },
        u_resolution: owner.globals.u_resolution,
        fogNear: owner.globals.fogNear, fogFar: owner.globals.fogFar, fogColor: owner.globals.fogColor,
      },
      depthTest: false,
      transparent: true,
    });
    this.mesh = new Mesh(new PlaneGeometry(), this.material);
    this.mesh.renderOrder = 10;
    this.inner = this.mesh;
    this.group.scale.x = 0; // grows from the centre as the transition advances
    this.group.add(this.mesh);
    this.ready = true;
  }

  get uniforms() {
    return this.material.uniforms;
  }

  syncDomSize() {
    super.syncDomSize();
    this.mesh.scale.set(this.reference.offsetWidth, 2, 1);
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.material.dispose();
  }
}

/**
 * The image carousel: slides sit in a row; the centred slide is full width and its neighbours collapse to slivers.
 * Drag, the Prev/Next buttons, or clicking a sliver move it. The DOM images only give the slides' sources and sizes.
 */
export class SliderItem extends DomItem {
  constructor(owner, el) {
    super(owner, el);
    this.wrap = el.closest(".js-slider-wrap");
    this.images = [...el.querySelectorAll(".js-slider-image")];
    this.prev = this.wrap.querySelector(".js-slider-prev");
    this.next = this.wrap.querySelector(".js-slider-next");
    this.indexText = this.wrap.querySelector(".js-slider-index");
    el.classList.remove("visible"); // the theme shows it by default; WebGL draws it from here
    gsap.set([this.prev.querySelector("span"), this.next.querySelector("span")], { x: "-101%" });

    this.slideCount = this.images.length;
    this.slides = [];
    this.raycaster = new Raycaster();
    this.raycastObjects = [];
    this.dragPos = 0;
    this.smoothDragPos = 0;
    this.maxDragPos = 0;
    this.minWidth = 0;
    this.dragSpeed = 0.5;
    this.origPositions = [];
    this.activeIndex = 0;
    this.hoveredItem = null;
    this.mouseDown = false;
    this.hasDragged = false;
    this.ready = true;
    this.buildSlides();
    this.bindEvents();
  }

  buildSlides() {
    const base = new ShaderMaterial({
      vertexShader: sliderVert,
      fragmentShader: sliderFrag,
      uniforms: {
        u_texture: { value: null },
        u_imageSize: { value: new Vector2() },
        u_meshSize: { value: new Vector2() },
        u_resolution: this.owner.globals.u_resolution,
        u_innerScale: { value: 1 },
      },
    });
    this.images.forEach((img, i) => {
      const slide = new Group();
      const mesh = new Mesh(new PlaneGeometry(), base.clone());
      mesh.material.uniforms.u_resolution = this.owner.globals.u_resolution;
      mesh.slideIndex = i;
      textureLoader.load(img.currentSrc || img.src, (texture) => {
        texture.colorSpace = LinearSRGBColorSpace;
        mesh.material.uniforms.u_texture.value = texture;
        mesh.material.uniforms.u_imageSize.value.set(texture.image.width, texture.image.height);
      });
      slide.add(mesh);
      this.group.add(slide);
      this.slides.push(slide);
      this.raycastObjects.push(mesh);
    });
  }

  bindEvents() {
    this.onPrev = () => this.goTo(this.activeIndex - 1);
    this.onNext = () => this.goTo(this.activeIndex + 1);
    this.onDown = (e) => {
      if (!this.wrap.contains(e.target)) return;
      document.body.style.userSelect = "none";
      this.mouseDown = true;
      this.dragStartX = this.lastX = e.clientX;
      if (this.hoveredItem) this.hover(this.hoveredItem, false);
    };
    this.onMove = (e) => {
      if (!this.mouseDown || !this.wrap.contains(e.target)) return;
      if (Math.abs(this.dragStartX - e.clientX) >= 2) {
        this.dragPos = MathUtils.clamp(this.dragPos - (this.lastX - e.clientX) * this.dragSpeed, this.maxDragPos, 0);
        this.hasDragged = true;
      }
      this.lastX = e.clientX;
    };
    this.onUp = () => {
      if (!this.mouseDown) return;
      document.body.style.removeProperty("user-select");
      this.mouseDown = false;
      if (this.hasDragged) {
        // settle on the nearest slide
        const nearest = this.origPositions.reduce((a, b) => (Math.abs(b + this.dragPos) < Math.abs(a + this.dragPos) ? b : a));
        this.setActive(this.origPositions.indexOf(nearest));
      } else if (this.hoveredItem) {
        this.setActive(this.hoveredItem.slideIndex);
        this.hover(this.hoveredItem, false);
        this.hoveredItem = null;
      }
      this.hasDragged = false;
    };
    this.navEnter = (e) => gsap.fromTo(e.currentTarget.querySelector("span"), { x: "-101%" }, { x: "0%", duration: 0.5, ease: "expo.out" });
    this.navLeave = (e) => gsap.to(e.currentTarget.querySelector("span"), { x: "101%", duration: 0.5, ease: "expo.out" });
    this.prev.addEventListener("click", this.onPrev);
    this.next.addEventListener("click", this.onNext);
    for (const b of [this.prev, this.next]) { b.addEventListener("mouseenter", this.navEnter); b.addEventListener("mouseleave", this.navLeave); }
    addEventListener("pointerdown", this.onDown);
    addEventListener("pointermove", this.onMove);
    addEventListener("pointerup", this.onUp);
  }

  goTo(index) {
    if (index < 0 || index > this.slideCount - 1) return;
    this.setActive(index);
  }

  setActive(index) {
    this.activeIndex = index;
    this.dragPos = -this.origPositions[index];
    this.prev.disabled = index === 0;
    this.next.disabled = index === this.slideCount - 1;
    this.indexText.textContent = index + 1;
  }

  hover(mesh, on) {
    gsap.to(mesh.material.uniforms.u_innerScale, { value: on ? 1.05 : 1, duration: 0.5, ease: "expo.out" });
  }

  syncDomSize() {
    this.widthPx = this.el.clientWidth;
    this.heightPx = this.el.clientHeight;
    this.minWidth = this.images[1]?.clientWidth || this.images[0].clientWidth;
    const gap = innerWidth < 414 ? 15 : innerWidth < 768 ? 25 : 35;
    this.leftEdge = -this.minWidth - 33.5;
    this.rightEdge = this.minWidth + 33.5;
    this.positionOffsetLimit = this.widthPx / 2 - this.minWidth / 2;
    this.maxDragPos = (-this.minWidth - gap) * (this.slideCount - 1);
    this.slides.forEach((slide, i) => {
      const mesh = slide.children[0];
      mesh.scale.set(this.widthPx, this.heightPx, 1);
      mesh.material.uniforms.u_meshSize.value.set(this.widthPx, this.heightPx);
      slide.origPos = (this.minWidth + gap) * i;
      this.origPositions[i] = slide.origPos;
    });
  }

  update(elapsed, scrollPos) {
    super.update(elapsed, scrollPos);
    if (!this.group.visible) return;
    this.smoothDragPos += 0.1 * (this.dragPos - this.smoothDragPos);
    const span = this.rightEdge - this.leftEdge;
    this.slides.forEach((slide) => {
      slide.position.x = slide.origPos + this.smoothDragPos;
      const x = slide.position.x;
      const shrink = MathUtils.clamp(2 * ((Math.abs(x) - this.leftEdge) / span - 0.5), 0, 1);
      const side = MathUtils.clamp(2 * ((x - this.leftEdge) / span - 0.5), -1, 1);
      const mesh = slide.children[0];
      mesh.scale.x = Math.max(this.widthPx * (1 - shrink), this.minWidth);
      mesh.position.x = MathUtils.clamp(0.5 * this.widthPx * side, -this.positionOffsetLimit, this.positionOffsetLimit);
      mesh.material.uniforms.u_meshSize.value.x = mesh.scale.x;
    });
    if (this.mouseDown) return;
    this.raycaster.setFromCamera(this.owner.mouse, this.owner.camera);
    const hit = this.raycaster.intersectObjects(this.raycastObjects, false)[0]?.object;
    if (hit && hit !== this.hoveredItem) {
      if (this.hoveredItem) { this.hover(this.hoveredItem, false); this.hoveredItem = null; this.wrap.style.cursor = "default"; }
      if (hit.slideIndex !== this.activeIndex) { this.hoveredItem = hit; this.wrap.style.cursor = "pointer"; this.hover(hit, true); }
    } else if (!hit && this.hoveredItem) {
      this.hover(this.hoveredItem, false);
      this.hoveredItem = null;
      this.wrap.style.cursor = "default";
    }
  }

  dispose() {
    this.prev.removeEventListener("click", this.onPrev);
    this.next.removeEventListener("click", this.onNext);
    for (const b of [this.prev, this.next]) { b.removeEventListener("mouseenter", this.navEnter); b.removeEventListener("mouseleave", this.navLeave); }
    removeEventListener("pointerdown", this.onDown);
    removeEventListener("pointermove", this.onMove);
    removeEventListener("pointerup", this.onUp);
  }
}
