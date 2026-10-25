import gsap from "gsap";
import { Color, PerspectiveCamera, Scene, Vector2, type Texture, type WebGLRenderTarget, type WebGLRenderer } from "three";
import { Animator, mq } from "../lib/animations";
import type { Loaders } from "../lib/assets";
import { qs, qsa } from "../lib/dom";
import { Dom2Webgl, TextItem, type WebGlGlobals } from "../lib/dom2webgl";
import { GridSlider } from "../lib/gridSlider";
import { Button } from "../lib/buttons";
import { NextProject } from "../lib/nextProject";
import { SmoothScroll } from "../lib/smoothScroll";
import projects from "../data/projects.json";
import type { AppScene, SceneDeps } from "../types/scene";

/**
 * A project detail page: the site's real captured markup in a smooth-scrolling container, with its images, videos, text
 * and hero models replaced by WebGL twins (see lib/dom2webgl.ts) and the page's scroll animations (lib/animations.ts)
 * running from the markup, plus the grid slider, carousel, phone mockups, award badges and the next-project transition.
 */
export class ProjectView implements AppScene {
  renderer: WebGLRenderer;
  mouse: Vector2;
  loaders: Loaders;
  slug: string;
  navigate: (slug: string) => void;
  renderTarget: WebGLRenderTarget | null = null;
  scene = new Scene();
  camera: PerspectiveCamera;
  mouseSmooth = new Vector2();
  globals: WebGlGlobals;
  title?: string;
  container!: HTMLElement;
  main!: HTMLElement;
  bgColor!: string;
  darkTheme!: boolean;
  matcaps!: [Texture, Texture];
  scroll!: SmoothScroll;
  dom2webgl!: Dom2Webgl;
  sliders: GridSlider[] = [];
  animator!: Animator;
  next!: NextProject;

  constructor({ renderer, mouse, loaders, slug, navigate }: SceneDeps & { slug: string; navigate?: (slug: string) => void }) {
    this.renderer = renderer;
    this.mouse = mouse;
    this.loaders = loaders;
    this.slug = slug;
    this.navigate = navigate ?? ((next: string) => { location.search = `?scene=project&slug=${next}`; });

    this.camera = new PerspectiveCamera(30, innerWidth / innerHeight, 1, 2200);
    this.camera.position.set(0, 0, 1500);
    this.globals = {
      u_resolution: { value: new Vector2() },
      fogNear: { value: 1500 },
      fogFar: { value: 2200 },
      fogColor: { value: new Color() },
      baseColor: { value: new Color() },
    };
    this.updateCamera();
  }

  updateCamera() {
    this.camera.fov = (2 * Math.atan(innerHeight / 2 / this.camera.position.z) * 180) / Math.PI;
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    const dpr = this.renderer.getPixelRatio();
    this.globals.u_resolution.value.set(innerWidth * dpr, innerHeight * dpr);
    document.documentElement.style.setProperty("--vh", `${innerHeight / 100}px`);
  }

  async load() {
    const response = await fetch(`/pages/projects/${this.slug}.html`);
    if (!response.ok) throw new Error(`no captured page for "${this.slug}" (${response.status})`);
    // Same-origin everything: the capture refers to https://unseen.co/…, which the dev server mirrors.
    const html = (await response.text()).replaceAll("https://unseen.co", "");
    const doc = new DOMParser().parseFromString(html, "text/html");
    this.title = doc.title;

    const sheet = document.createElement("link");
    sheet.rel = "stylesheet";
    sheet.href = "/wp-content/themes/unseen/public/css/style.css";
    document.head.append(sheet, ...[...doc.head.querySelectorAll("style")].map((s) => document.importNode(s, true)));

    const container = qs("[asscroll-container]", doc);
    container.querySelectorAll("script").forEach((s) => s.remove()); // the original bundles don't run here
    this.container = document.importNode(container, true);
    document.body.append(this.container);

    this.main = qs("main", this.container);
    this.bgColor = this.container.querySelector<HTMLElement>("[data-bgcolor]")?.dataset.bgcolor ?? "#e5e5e5";
    const entry = projects.find((p) => p.link?.endsWith(`/projects/${this.slug}/`));
    this.darkTheme = entry?.lightMode === true; // "lightMode" in the data means the dark-background theme
    this.globals.fogColor.value.set(this.bgColor);
    this.globals.baseColor.value.set(this.bgColor);

    await (sheet as { decode?: () => Promise<void> }).decode?.().catch(() => {}); // not a real <link> method in every browser
    await document.fonts.ready;
    const [light, dark] = await Promise.all([
      this.loaders.texture("/images/project-model-matcap.png"),
      this.loaders.texture("/images/project-model-matcap-dark.png"),
    ]);
    this.matcaps = [light, dark];
  }

  build() {
    scrollTo(0, 0); // every project page opens at its top
    this.scroll = new SmoothScroll(this.container);
    this.dom2webgl = new Dom2Webgl({
      scene: this.scene, camera: this.camera, loaders: this.loaders, scroll: this.scroll, globals: this.globals,
      mouse: this.mouse, mouseSmooth: this.mouseSmooth, darkTheme: this.darkTheme, matcaps: this.matcaps,
    });
    Button.init(this.container);
    // The twins read their text colour from computed styles (some of it after the build, as fonts and images arrive), and
    // those follow the page's theme class. During the transition the document isn't themed yet (the header would flip
    // early), so the container carries the class until applyTheme() puts it on the body.
    this.container.classList.add(this.darkTheme ? "dark" : "light");
    this.dom2webgl.build(this.container);
    // Sliders set up their items' WebGL state first so the animator's presets build on top of it.
    this.sliders = qsa(".js-grid-slider", this.container).map((el) => new GridSlider(el));
    this.animator = new Animator(this.scroll);
    this.animator.build(this.container);

    // Layout keeps changing while images and video metadata arrive: re-measure the twins at once, and let ScrollTrigger
    // recompute its start/end positions once things settle.
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    this.next = new NextProject({ container: this.container, scroll: this.scroll, navigate: this.navigate });
    this.scroll.onResize = () => {
      this.dom2webgl.resize();
      this.next.measure();
      this.sliders.forEach((slider) => slider.resize());
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => this.animator.refresh(), 250);
    };
    this.scroll.resize();
  }

  /** Resolves once the WebGL twins are ready to show: text laid out (in the font worker) and images/videos decoded. */
  settle() {
    return Promise.all([Promise.all(this.dom2webgl.textItems.map((t) => t.synced)), this.dom2webgl.loaded()]);
  }

  /** Opening sequence: letters of the heading lines slide up into place, then the page fades in. */
  async playIntro() {
    await this.settle();
    const find = (selector: string) => this.container.querySelector<HTMLElement>(selector)?._webGLItem;
    const lines = [".js-projects-text", ".js-description1", ".js-description2"].map(find).filter((item): item is TextItem => item instanceof TextItem);
    for (const line of lines) {
      line.addToGlyphPositions({ minY: -line.fontSize, maxY: -line.fontSize });
      line.copyGlyphPositions();
    }
    this.next.build(); // the footer's WebGL pieces exist and their text is laid out by now
    const tl = gsap.timeline({ delay: 0.1, defaults: { ease: "expo.inOut" } });
    tl.to(this.main, { autoAlpha: 1, duration: 0.5 }, 0);
    lines.forEach((line, i) => {
      tl.to(line.glyphPositions, {
        minY: `+=${line.fontSize}`, maxY: `+=${line.fontSize}`, duration: 0.9, stagger: 0.03,
        onUpdate: () => line.updateGlyphPositions(),
      }, i === 0 ? "<0.25" : "<");
    });
    // On wider screens the project title starts offset to the left and glides into place.
    const title = this.container.querySelector<HTMLElement>(".js-current-title");
    if (mq.sm.matches && title?.parentElement) {
      const offset = title.getBoundingClientRect().left - title.parentElement.getBoundingClientRect().left;
      tl.to(title, { x: -offset, glProps: { "position.x": -offset }, duration: 1.3 }, 0);
    }
  }

  onResize() {
    this.updateCamera();
    this.scroll.resize();
  }

  update(elapsed: number, dt: number) {
    this.mouseSmooth.lerp(this.mouse, 0.05);
    this.scroll.update(dt);
    this.sliders.forEach((slider) => slider.update());
    this.animator.update();
    this.next.update();
    this.dom2webgl.update(elapsed);
    this.renderer.setRenderTarget(this.renderTarget);
    this.renderer.render(this.scene, this.camera);
  }

  /** Puts the page's colour and light/dark theme on the document (the header and footer buttons follow the theme). */
  applyTheme() {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(this.darkTheme ? "dark" : "light");
    this.container?.classList.remove("dark", "light");
    document.body.style.backgroundColor = this.bgColor;
  }

  /**
   * While another scene is being blended with this one the canvas can't be transparent, so the page colour becomes the
   * scene background; the rest of the time the page itself shows through.
   */
  setOpaque(on: boolean) {
    this.scene.background = on ? new Color(this.bgColor) : null;
  }

  /** Tears the page down: WebGL twins, scroll triggers, listeners and the injected markup. */
  dispose() {
    this.next?.dispose();
    this.sliders?.forEach((slider) => slider.dispose());
    this.animator?.dispose();
    this.dom2webgl?.dispose();
    this.scroll?.dispose();
    this.container?.remove();
    gsap.killTweensOf(this.main);
  }
}
