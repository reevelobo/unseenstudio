import gsap from "gsap";
import { Color, LinearSRGBColorSpace, ColorManagement, Vector2, WebGLRenderer } from "three";
import { createLoaders } from "../lib/assets.js";
import { ScreenFx } from "../lib/postfx.js";
import { HomeRooms } from "../scenes/homeRooms.js";
import { ProjectMenu } from "../scenes/projectMenu.js";
import { ProjectView } from "../scenes/projectView.js";
import { WorldScene } from "../scenes/world.js";
import { ContentToggle } from "../lib/contentToggle.js";
import { Button } from "../lib/buttons.js";
import { SiteAudio, MuteButton } from "./audio.js";
import { Menu } from "./menu.js";
import { Cursor, NavItems } from "./cursor.js";
import { mountChrome, nakedLoader, waitForEnter } from "./chrome.js";
import { parseRoute, sameRoute, sceneKey } from "./routes.js";
import { Mixer } from "./transitions.js";
import projects from "../data/projects.json";

const TITLES = {
  home: "Unseen Studio® – Brand, Digital & Motion",
  contact: "Contact – Unseen Studio®",
  projects: "Projects – Unseen Studio®",
  world: "World – Unseen Studio®",
};

/**
 * The whole site as one single-page app: every view lives in one WebGL context, the browser's history drives which one
 * is showing, and moving between views plays the matching transition.
 */
export class App {
  async start() {
    // The original predates three's colour management: colours and textures pass through untouched.
    ColorManagement.enabled = false;

    this.renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    this.renderer.outputColorSpace = LinearSRGBColorSpace;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.setClearColor(0x000000, 0);
    const canvas = this.renderer.domElement;
    Object.assign(canvas.style, { position: "fixed", inset: "0", zIndex: "40", pointerEvents: "none" });
    document.body.prepend(canvas);
    document.getElementById("status")?.remove();

    history.scrollRestoration = "manual"; // pages manage their own scroll; the browser must not restore one between views
    this.mouse = new Vector2();
    addEventListener("pointermove", (e) => this.mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1));
    this.loaders = createLoaders(this.renderer);
    this.post = new ScreenFx(this.renderer);
    const noise = await this.loaders.texture("/images/gradient-noise.jpg", { repeat: true });
    this.mixer = new Mixer(this.renderer, noise);
    this.sizeTargets();

    this.chrome = await mountChrome();
    this.cover = nakedLoader(this.chrome);
    this.audio = new SiteAudio();
    document.querySelectorAll(".js-mute").forEach((el) => new MuteButton(el, this.audio));
    Button.audio = this.audio;
    Button.init();
    if (this.chrome.viewProjects) new Button(this.chrome.viewProjects.querySelector(".js-btn"));
    if (this.chrome.contact) {
      Button.toggle = new ContentToggle(this.chrome.contact);
      this.chrome.contact.querySelectorAll(".js-btn").forEach((el) => new Button(el));
    }
    new NavItems();
    this.cursor = new Cursor();
    this.menu = new Menu({ audio: this.audio, setInputLocked: (locked) => this.lockInput(locked) });
    this.scenes = {}; // persistent scenes by key; project pages are created per visit
    this.current = null;
    this.transition = null;
    this.busy = false;

    this.bindNavigation();
    addEventListener("resize", () => this.onResize());

    // Get the first view ready behind the loader, then let the visitor in.
    let route = parseRoute(location.pathname);
    let entry;
    try {
      entry = await this.prepare(route);
    } catch (error) {
      console.error(`could not open ${route.path}, showing the home page instead`, error);
      route = parseRoute("/");
      history.replaceState({}, "", route.path);
      entry = await this.prepare(route);
    }
    const choice = await waitForEnter(this.chrome);
    if (choice?.audio) this.audio.muteAll(false); // "no sound" keeps everything muted, but the mute button can still turn it on
    this.startMusic(entry.key);
    // Fetch the world's models and textures while the visitor looks around, so opening it doesn't start with a stall.
    if (entry.key !== "world") setTimeout(() => this.preload("world", parseRoute("/world/")).catch(() => {}), 3000);
    await this.enterFirst(entry);
    this.t0 = performance.now();
    this.last = this.t0;
    this.renderer.setAnimationLoop((now) => this.frame(now));
    window.app = this;
    window.gsap = gsap; // handy for slowing animations down from the console while inspecting a transition
  }

  // ---- scenes -------------------------------------------------------------------------------------------------
  async prepare(route) {
    const key = sceneKey(route);
    let scene = this.scenes[key];
    if (key === "project") {
      ({ scene } = await this.loadProject(route));
      scene.build();
    } else {
      scene ??= this.scenes[key] = await this.preload(key, route);
      if (!scene.isBuilt) { scene.build(); scene.isBuilt = true; }
    }
    return { key, scene, route };
  }

  /** Creates a persistent scene and fetches its assets (the slow, network-bound part); building it is left to prepare(). */
  preload(key, route) {
    this.loading ??= {};
    return this.loading[key] ??= (async () => {
      const deps = { renderer: this.renderer, mouse: this.mouse, loaders: this.loaders };
      const scene = key === "home" ? new HomeRooms({ ...deps, isHome: route.name === "home", overlays: this.chrome })
        : key === "projects" ? new ProjectMenu(deps)
        : new WorldScene(deps);
      await scene.load();
      return scene;
    })();
  }

  /** Creates a project page and fetches what it needs; building it (the heavy, synchronous part) is left to the caller. */
  async loadProject(route) {
    const scene = new ProjectView({
      renderer: this.renderer, mouse: this.mouse, loaders: this.loaders, slug: route.slug,
      navigate: (slug) => this.goToNextProject(slug),
    });
    await scene.load();
    return { key: "project", scene, route };
  }

  sizeTargets() {
    const size = this.renderer.getDrawingBufferSize(new Vector2());
    this.mixer.resize(size.x, size.y);
    this.post.resize();
  }

  onResize() {
    this.renderer.setSize(innerWidth, innerHeight);
    this.sizeTargets();
    for (const scene of [...Object.values(this.scenes), this.current?.scene]) scene?.onResize?.();
  }

  /** Turns a view on: listeners live, DOM furniture for it visible. */
  activate({ key, scene, route }) {
    scene.enable?.();
    if (key === "world") this.cursor?.disable();
    this.setCallouts(route);
    document.title = route.name === "project" ? scene.title ?? document.title : TITLES[route.name] ?? document.title;
  }

  deactivate({ key, scene }) {
    if (key === "world") this.cursor?.enable();
    if (key === "project") scene.dispose();
    else scene.disable?.();
  }

  // The home page's call-to-action blocks hang in the room itself (HomeRooms places them in 3D); only their fade is handled here.
  setCallouts(route) {
    const { viewProjects, contact } = this.chrome;
    gsap.to(viewProjects, { autoAlpha: route.name === "home" ? 1 : 0, duration: 0.6, delay: route.name === "home" ? 1.6 : 0 });
    gsap.to(contact, { autoAlpha: route.name === "contact" ? 1 : 0, duration: 0.6, delay: route.name === "contact" ? 1.6 : 0 });
  }

  // ---- first visit --------------------------------------------------------------------------------------------
  async enterFirst(entry) {
    this.current = entry;
    entry.scene.renderTarget = this.post.target;
    this.activate(entry);
    this.applyFx(entry.key, { immediate: true });
    gsap.from(this.post.uniforms.u_maxDistort, { value: 5, duration: 1.5, ease: "power2.out" });
    if (entry.key === "world") document.body.classList.add("dark");
    if (entry.key === "project") entry.scene.applyTheme();
    this.playIntro(entry, { first: true });
  }

  playIntro({ key, scene, route }, { first = false } = {}) {
    if (key === "home") { if (first) scene.playIntro(); }
    else if (key === "world") { scene.resetIntro(); scene.playIntro(); }
    else if (key === "project") scene.playIntro();
  }

  // Project pages use the noise-only screen pass (no lens distortion) so the page shows through the canvas.
  applyFx(key, { immediate = false } = {}) {
    const value = key === "project" ? 1 : 0;
    const u = this.post.uniforms.u_noiseOnly;
    if (immediate) u.value = value;
    else gsap.to(u, { value, duration: 1, ease: "power2.out" });
  }

  // ---- loop ---------------------------------------------------------------------------------------------------
  frame(now) {
    const dt = Math.min((now - this.last) / 1000, 0.1);
    this.last = now;
    const elapsed = (now - this.t0) / 1000;
    if (this.transition) this.transition.update(elapsed, dt);
    else if (this.current) this.current.scene.update(elapsed, dt);
    this.post.render(elapsed);
  }

  // ---- navigation ---------------------------------------------------------------------------------------------
  bindNavigation() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/^\/(contact|projects|world)?(\/|$)/.test(url.pathname)) return;
      if (/^\/(wp-content|api|original)\//.test(url.pathname)) return;
      e.preventDefault();
      this.navigate(url.pathname);
    });
    addEventListener("popstate", () => this.navigate(location.pathname, { push: false }));
    addEventListener("project:open", (e) => this.navigate(new URL(e.detail.url, location.href).pathname, { hint: e.detail }));
  }

  async navigate(pathname, { push = true, hint = null } = {}) {
    const route = parseRoute(pathname);
    if (this.busy || sameRoute(route, this.current.route)) return;
    this.busy = true;
    try {
      if (this.current.key === "project" && route.name === "project") {
        const view = this.current.scene;
        await new Promise((resolve) => gsap.to([view.container], { autoAlpha: 0, duration: 0.5, ease: "power2.out", onComplete: resolve }));
        await this.swapProject(route, { push });
        return;
      }
      if (route.name === "project") {
        // The wipe starts at once and the page loads behind it, instead of nothing happening until the page is ready.
        await this.intoProject(this.current, route, hint);
      } else {
        await this.run(this.current, await this.prepare(route), hint);
      }
      if (push) history.pushState({}, "", route.path);
      this.menu.updateActiveItem(route.path);
    } catch (error) {
      // A page that can't be loaded (unknown project, network failure) leaves the visitor where they were.
      console.error(`could not open ${route.path}`, error);
    } finally {
      this.busy = false;
    }
  }

  /** The footer of a project asks for the next one once its wipe has filled the screen. */
  async goToNextProject(slug) {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.current.scene.next.coverScreen();
      await this.swapProject(parseRoute(`/projects/${slug}/`), { push: true });
    } catch (error) {
      console.error(`could not open /projects/${slug}/`, error);
    } finally {
      this.busy = false;
    }
  }

  /**
   * Replaces one project page with another. The old page has to be gone before the new one is built: both own the
   * document's scroll height and the global scroll triggers, and tearing the old one down afterwards would undo the new.
   * Whatever covers the screen meanwhile (the footer wipe, or a fade) hides the gap.
   */
  async swapProject(route, { push = true } = {}) {
    const from = this.current;
    this.current = null;
    this.deactivate(from);
    scrollTo(0, 0);
    const to = await this.prepare(route);
    to.scene.renderTarget = this.post.target;
    this.current = to;
    to.scene.applyTheme();
    this.activate(to);
    to.scene.playIntro();
    if (push) history.pushState({}, "", route.path);
    this.menu.updateActiveItem(route.path);
  }

  /** Both scenes render into their own targets and the mixer blends them into the screen target. */
  blend(from, to, { kind, duration, ease = "power2.inOut", progress: [a, b], before, tweens }) {
    const [targetFrom, targetTo] = this.mixer.targets;
    const material = this.mixer.use(kind);
    const u = material.uniforms;
    from.scene.renderTarget = targetFrom;
    to.scene.renderTarget = targetTo;
    before?.(u, { targetFrom, targetTo });
    u.u_progress.value = a;
    this.transition = {
      update: (elapsed, dt) => {
        from.scene.update(elapsed, dt);
        to.scene.update(elapsed, dt);
        this.mixer.render(this.post.target, elapsed);
      },
    };
    // The project list's title and filters arrive with the page instead of sitting on top of what is being left.
    const filters = to.key === "projects" && from.key !== "projects" ? to.scene.dom : null;
    if (filters) gsap.set(filters, { autoAlpha: 0 });
    return new Promise((resolve) => {
      const tl = gsap.timeline({ defaults: { duration, ease }, onComplete: resolve });
      tl.to(u.u_progress, { value: b }, 0);
      tweens?.(tl);
      if (filters && kind === "glitch") tl.fromTo(filters, { autoAlpha: 0 }, { autoAlpha: 1, duration: duration * 0.4, ease: "power2.out" }, duration * 0.6);
      else if (filters) tl.fromTo(filters, from.key === "project" ? { x: "-100vw", autoAlpha: 0 } : { y: "200vh", autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1 }, 0);
    });
  }

  finish(from, to) {
    if (to.key === "projects") gsap.set(to.scene.dom, { clearProps: "transform,opacity,visibility" });
    this.deactivate(from);
    to.scene.renderTarget = this.post.target;
    this.transition = null;
    this.current = to;
  }

  /** The open menu takes over input: the project list's drag and wheel control pauses until it closes. */
  lockInput(locked) {
    const scene = this.current?.scene;
    if (this.current?.key === "projects" && scene) scene.allowControl = !locked;
  }

  // ---- sound ------------------------------------------------------------------------------------------------
  /** The music starts on entry; on the project views it is muffled by a low-pass filter. */
  startMusic(key) {
    const { audio } = this;
    audio.play({ key: "audio.backing", fade: { from: 0, to: 1, duration: 1 } });
    if (key === "projects" || key === "project") audio.filterTo({ key: "audio.backing", type: "lowpass", duration: 1, from: { frequency: 160 }, to: { frequency: 160 } });
  }

  /** Each route change has its own sound: the world stills the music, the project list muffles it, home/contact swoosh. */
  playRouteSound(from, to) {
    const { audio } = this;
    if (to.key === "world") {
      audio.fadeToStop({ key: "audio.backing", duration: 2 });
      if (from.key !== "project") audio.play({ key: "audio.world_static", fade: { from: 0, to: 1, duration: 0.5 } });
      gsap.delayedCall(1, () => audio.play({ key: "audio.world-loop", fade: { from: 0, to: 1, duration: 3 } }));
      return;
    }
    if (from.key === "world") {
      audio.stop("audio.world-loop");
      audio.play({ key: "audio.backing", speed: 0.7, fade: { from: 0, to: 1, duration: 4 } });
      audio.lerpSpeed("audio.backing", 1, 4000);
    } else if (!audio.isPlaying("audio.backing")) {
      audio.play({ key: "audio.backing", fade: { from: 0, to: 1, duration: 1 } });
    }
    if (to.key === "projects" || to.key === "project") {
      audio.filterTo({ key: "audio.backing", type: "lowpass", duration: 1800, from: { frequency: 14000 }, to: { frequency: 160 } });
    } else if (from.key === "projects" || from.key === "project") {
      audio.play({ key: "audio.new_water_projects" });
      audio.filterTo({ key: "audio.backing", type: "lowpass", duration: 1800, from: { frequency: 160 }, to: { frequency: 20000 } });
    }
    if (from.key === "home" && to.key === "home") audio.play({ key: "audio.contact_swoosh" });
  }

  async run(from, to, hint) {
    this.activate(to);
    this.playRouteSound(from, to);
    // Home and contact are one persistent room: put it in the right end state before it is blended in.
    if (to.key === "home" && from.key !== "home") to.scene.glideTo(to.route.name === "home", { immediate: true });
    const pair = `${from.key}>${to.key}`;
    this.applyFx(to.key);

    if (from.key === "home" && to.key === "home") {
      // Home and contact are the two ends of one camera path in the same room.
      this.setCallouts(to.route);
      await from.scene.glideTo(to.route.name === "home", { duration: 3 });
      this.current = { ...from, route: to.route };
      document.title = TITLES[to.route.name];
      return;
    }

    if (to.key === "world" || from.key === "world") return this.glitch(from, to);
    if (from.key === "project") return this.outOfProject(from, to);
    return this.wipe(from, to);
  }

  // ---- the individual transitions ---------------------------------------------------------------------------
  async glitch(from, to) {
    const entering = to.key === "world";
    const world = entering ? to : from;
    const other = entering ? from : to;
    world.scene.resetIntro?.();
    const inner = world.scene.options;
    other.scene.options && (other.scene.options.cameraTranslateZ ??= 0);
    if (entering) {
      world.scene.playIntro();
      gsap.delayedCall(1.6, () => document.body.classList.add("dark"));
    } else {
      gsap.delayedCall(0.8, () => document.body.classList.remove("dark"));
    }
    inner.cameraTranslateZ = entering ? 1000 : 0;
    gsap.to(inner, { cameraTranslateZ: entering ? 0 : 1000, duration: 2.5, ease: "power2.inOut" });
    if (!entering && other.key === "home") gsap.fromTo(other.scene.options, { cameraTranslateZ: -0.09 }, { cameraTranslateZ: 0, duration: 2.5, ease: "power2.inOut" });
    if (entering && from.key === "home") gsap.to(from.scene.options, { cameraTranslateZ: -0.09, duration: 2.5, ease: "power2.inOut" });
    await this.blend(world.key === from.key ? from : to, world.key === from.key ? to : from, {
      kind: "glitch", duration: 2.5, progress: entering ? [0, 1] : [1, 0],
      before: (u, { targetFrom, targetTo }) => {
        u.u_fromScene.value = (entering ? targetTo : targetFrom).texture; // the world is always the revealed layer
        u.u_toScene.value = (entering ? targetFrom : targetTo).texture;
      },
    });
    this.finish(from, to);
    if (!entering) from.scene.options.cameraTranslateZ = 0;
  }

  async wipe(from, to) {
    this.playIntro(to);
    const filters = from.key === "projects" ? from.scene.dom : null;
    await this.blend(from, to, {
      kind: "wipe", duration: 3, ease: "expo.inOut", progress: [1, 0],
      before: (u, { targetFrom, targetTo }) => {
        u.u_fromScene.value = targetTo.texture; // arriving page
        u.u_toScene.value = targetFrom.texture; // page being left
      },
      tweens: (tl) => { if (filters) tl.to(filters, { y: "240vh", autoAlpha: 0 }, 0); },
    });
    if (filters) gsap.set(filters, { clearProps: "transform,opacity,visibility" });
    this.finish(from, to);
  }

  async intoProject(from, route, hint) {
    const loading = this.loadProject(route);
    loading.catch(() => {}); // surfaced where it is awaited below
    this.playRouteSound(from, { key: "project" });
    this.setCallouts(route);
    this.applyFx("project");
    const bg = hint?.bgColor || (await loading).scene.bgColor;
    document.body.style.backgroundColor = bg;
    const wipe = this.mixer.use("colorWipe").uniforms;
    wipe.u_bgColor.value.set(bg);
    wipe.u_opacity.value = 1;
    const filters = from.key === "projects" ? from.scene.dom : null;
    // Only the page being left needs rendering: the wipe covers it with the project's colour.
    from.scene.renderTarget = this.mixer.targets[0];
    wipe.tDiffuse.value = this.mixer.targets[0].texture;
    wipe.u_progress.value = 0;
    this.transition = {
      update: (elapsed, dt) => { from.scene.update(elapsed, dt); this.mixer.render(this.post.target, elapsed); },
    };
    let themed = null;
    // The header and footer buttons switch theme as the wipe passes.
    gsap.delayedCall(0.8, () => loading.then(({ scene }) => scene.applyTheme(), () => {}));
    let wipeTl;
    const wiped = new Promise((resolve) => {
      wipeTl = gsap.timeline({ defaults: { duration: 2, ease: "power4.inOut" }, onComplete: resolve })
        .to(wipe.u_progress, { value: 1, duration: 1.7 }, 0)
        .to(filters ?? {}, filters ? { x: "-100%", autoAlpha: 0 } : {}, 0);
    });
    // The page is built and its text laid out while the wipe is still running, so it is ready the moment the wipe ends.
    const built = loading.then(async (loaded) => {
      loaded.scene.build();
      themed = loaded;
      await loaded.scene.settle();
      return loaded;
    });
    try {
      const [to] = await Promise.all([built, wiped]);
      if (filters) gsap.set(filters, { clearProps: "transform,opacity,visibility" });
      this.activate(to);
      this.deactivate(from);
      this.transition = null;
      to.scene.renderTarget = this.post.target;
      this.current = to;
      // The page's text is laid out (the slow part) while the screen is still one colour; only then does it slide in.
      await to.scene.playIntro();
      gsap.from(to.scene.container, { x: innerWidth * 0.25, autoAlpha: 0, duration: 1, ease: "power2.out", clearProps: "transform" });
    } catch (error) {
      // The page couldn't be loaded: uncover the page we were on.
      if (this.current === from) {
        wipeTl.kill(); // otherwise it keeps pushing the filters off screen after they were restored below
        themed?.scene.dispose();
        this.transition = null;
        from.scene.renderTarget = this.post.target;
        document.body.style.backgroundColor = "";
        this.applyFx(from.key);
        this.setCallouts(from.route);
        if (filters) gsap.set(filters, { clearProps: "transform,opacity,visibility" });
      }
      throw error;
    }
  }

  async outOfProject(from, to) {
    const view = from.scene;
    view.setOpaque(true);
    gsap.delayedCall(0.5, () => document.body.classList.remove("dark", "light"));
    this.playIntro(to);
    await this.blend(from, to, {
      kind: "wipe", duration: 1.5, ease: "power4.inOut", progress: [1, 0],
      before: (u, { targetFrom, targetTo }) => {
        u.u_fromScene.value = targetTo.texture;
        u.u_toScene.value = targetFrom.texture;
      },
      tweens: (tl) => tl.to(view.container, { y: innerHeight, autoAlpha: 0 }, 0),
    });
    this.finish(from, to);
  }
}
