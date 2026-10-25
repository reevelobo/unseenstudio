import gsap from "gsap";
import { qs, qsa } from "../lib/dom";

/**
 * The site's fixed furniture — loader, header, menu, footer buttons, and the home page's call-to-action blocks — taken
 * from the captured page's own markup and styled by the theme stylesheet, so it looks exactly like the original.
 */
/** The page furniture the router reaches into; most of it is optional so a page can leave parts out. */
export interface Chrome {
  loader: HTMLElement;
  header: HTMLElement | null;
  footer: HTMLElement | null;
  menu: HTMLElement | null;
  nakedLoader: HTMLElement | null;
  enterButton: HTMLElement | null;
  enterNoAudio: HTMLElement | null;
  viewProjects: HTMLElement | null;
  contact: HTMLElement | null;
  worldButton: HTMLElement | null;
}

export async function mountChrome(): Promise<Chrome> {
  const html = (await (await fetch("/pages/home.html")).text()).replaceAll("https://unseen.co", location.origin);
  const doc = new DOMParser().parseFromString(html, "text/html");

  const sheet = document.createElement("link");
  sheet.rel = "stylesheet";
  sheet.href = "/wp-content/themes/unseen/public/css/style.css";
  const loaded = new Promise((resolve) => { sheet.onload = resolve; sheet.onerror = resolve; });
  // The theme keeps critical CSS (loader, fonts) in inline <style> blocks, some in the head and some directly in the body.
  const inlineStyles = [...doc.head.querySelectorAll("style"), ...[...doc.body.children].filter((n) => n.tagName === "STYLE")];
  document.head.append(sheet, ...inlineStyles.map((s) => document.importNode(s, true)));
  await loaded;

  const take = (selector: string): HTMLElement | null => {
    const node = doc.querySelector<HTMLElement>(selector);
    if (!node) return null;
    const clone = document.importNode(node, true);
    clone.querySelectorAll("script, noscript").forEach((n) => n.remove());
    return clone;
  };

  const parts: Record<string, HTMLElement | null> = {
    loader: take(".js-loader"),
    nakedLoader: take(".js-naked-loader"),
    header: take("header.header"),
    menu: take(".js-menu"),
    menuWrapper: take(".js-menu-wrapper"),
    footer: take(".footer"),
    cursor: take(".js-cursor"),
  };
  // The home page keeps its "View our work" button and contact block in a hidden container.
  const callouts = doc.querySelector(".js-view-projects-btn")?.parentElement;
  parts.callouts = callouts ? document.importNode(callouts, true) : null;

  for (const node of Object.values(parts)) if (node) document.body.append(node);

  const q = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector);
  if (!parts.loader) throw new Error("the captured home page has no loader markup");
  return {
    loader: parts.loader,
    header: parts.header,
    footer: parts.footer,
    menu: parts.menu,
    nakedLoader: parts.nakedLoader,
    enterButton: q(".js-enter-btn") ?? q(".loader .btn"),
    enterNoAudio: q(".js-enter-no-audio-btn"),
    viewProjects: q(".js-view-projects-btn"),
    contact: q(".js-contact-content"),
    worldButton: q(".js-world-btn"),
  };
}

/** Shows the loader's Enter buttons once there is something to enter, resolving when the visitor presses one. */
export function waitForEnter(chrome: Chrome): Promise<{ audio: boolean }> {
  const { loader, enterButton, enterNoAudio } = chrome;
  const buttons = [enterButton, enterNoAudio].filter((b): b is HTMLElement => !!b);
  // The pink "ready" panel slides up (the theme's own transitions do the moving), the eyes pop in, then the buttons.
  const panel = loader.querySelector<HTMLElement>(".js-loader-progress");
  const inner = loader.querySelector<HTMLElement>(".js-loader-progress-inner");
  const eyes = loader.querySelector(".js-eyes");
  if (panel) panel.style.transform = "translateY(0)";
  if (inner) inner.style.transform = "translateY(0)";
  // The spinning "UNSEEN" cube of the loading phase shrinks away before the eyes appear in its place.
  gsap.to(loader.querySelectorAll(".js-loader-box"), { scale: 0, autoAlpha: 0, duration: 0.5, ease: "power2.out", delay: 0.4 });
  const tracker = eyes && enterButton ? new LoaderEyes(loader, enterButton) : null;
  gsap.set(buttons, { visibility: "visible" });
  gsap.fromTo(buttons, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 1.1, stagger: 0.1 });
  return new Promise<{ audio: boolean }>((resolve) => {
    for (const button of buttons) button.addEventListener("click", () => resolve({ audio: button === enterButton }), { once: true });
  }).then((choice) => {
    tracker?.dispose();
    return new Promise<{ audio: boolean }>((resolve) => {
      gsap.to(loader, { autoAlpha: 0, duration: 0.8, ease: "power2.out", onComplete: () => { loader.style.display = "none"; resolve(choice); } });
    });
  });
}

/** A coloured full-screen cover with the "(Loading)" label, used while a page loads between views. */
export function nakedLoader(chrome: Chrome) {
  const el = chrome.nakedLoader;
  return {
    show(color?: string) {
      if (!el) return Promise.resolve();
      el.style.backgroundColor = color ?? "";
      return new Promise<void>((r) => { gsap.to(el, { autoAlpha: 1, duration: 0.4, onComplete: () => r() }); });
    },
    hide() {
      if (!el) return Promise.resolve();
      return new Promise<void>((r) => { gsap.to(el, { autoAlpha: 0, duration: 0.6, onComplete: () => r() }); });
    },
  };
}

/**
 * The loader's pair of eyes: the eyelids open as the pointer nears the Enter button, the pupils follow the pointer, and
 * hovering the button turns them into hearts. Ported from the original loader.
 */
class LoaderEyes {
  button: HTMLElement;
  el: HTMLElement;
  left: HTMLElement;
  right: HTMLElement;
  normal: HTMLElement[];
  heart: HTMLElement[];
  lids: { leftTop: HTMLElement; leftBottom: HTMLElement; rightTop: HTMLElement; rightBottom: HTMLElement };
  pointer: { x: number; y: number };
  toButton = { x: 0, y: 0 };
  eyeY = 0;
  current = { x: 0, y: 0 };
  dist = 0;
  touch = matchMedia("(hover: none)").matches;
  lidTL: gsap.core.Timeline;
  onMove: (e: PointerEvent) => void;
  onResize: () => void;
  onEnter: () => void;
  onLeave: () => void;
  tick: () => void;
  eyesCenterY = 0;
  maxX = 0;
  maxY = 0;
  eyesMin = 0;
  eyesMax = 0;
  btnX = 0;
  btnY = 0;
  btnMin = 0;
  btnMax = 0;
  timeout: ReturnType<typeof setTimeout> | undefined;

  constructor(loader: HTMLElement, button: HTMLElement) {
    const q = (selector: string) => qs(selector, loader);
    const all = (selector: string) => qsa(selector, loader);
    this.button = button;
    this.el = q(".js-eyes");
    this.left = q(".js-eyes-left");
    this.right = q(".js-eyes-right");
    this.normal = all(".js-eyes-normal");
    this.heart = all(".js-eyes-heart");
    this.lids = {
      leftTop: q(".js-eyes-eyelid-left-top"), leftBottom: q(".js-eyes-eyelid-left-bottom"),
      rightTop: q(".js-eyes-eyelid-right-top"), rightBottom: q(".js-eyes-eyelid-right-bottom"),
    };
    this.pointer = { x: innerWidth / 2, y: innerHeight / 2 };
    this.toButton = { x: 0, y: 0 };
    this.eyeY = 0;
    this.current = { x: 0, y: 0 };
    this.dist = 0;
    this.touch = matchMedia("(hover: none)").matches;

    gsap.set(this.heart, { transformOrigin: "center center", scale: 0 });
    gsap.set(this.normal, { transformOrigin: "center center" });
    this.lidTL = gsap.timeline({ paused: true })
      .to(this.lids.leftTop, { yPercent: -59 }, 0).to(this.lids.leftBottom, { yPercent: 43 }, 0)
      .to(this.lids.rightTop, { yPercent: -59 }, 0).to(this.lids.rightBottom, { yPercent: 67 }, 0);

    this.onMove = (e) => { this.pointer.x = e.clientX; this.pointer.y = e.clientY; this.aim(); };
    this.onResize = () => { this.measure(); this.aim(); };
    this.onEnter = () => this.hearts(true);
    this.onLeave = () => this.hearts(false);
    this.tick = () => this.update();

    // The eyes pop in (scale) once the loader is ready; measure after that so the pupil range matches their size.
    gsap.fromTo(this.el, { scale: 0, display: "block" }, {
      scale: 1, duration: 1, delay: 0.9, ease: "back.out(1.7)",
      onStart: () => { this.el.style.display = "block"; this.open(); },
      onComplete: () => { this.measure(); this.aim(); },
    });
    this.el.style.display = "block";
    this.measure();
    addEventListener("pointermove", this.onMove);
    addEventListener("resize", this.onResize);
    button.addEventListener("mouseenter", this.onEnter);
    button.addEventListener("mouseleave", this.onLeave);
    gsap.ticker.add(this.tick);
  }

  open() {
    gsap.timeline({ defaults: { duration: 0.5, ease: "power3.out" } })
      .to(this.lids.leftTop, { yPercent: -59 }, 0).to(this.lids.leftBottom, { yPercent: 43 }, 0)
      .to(this.lids.rightTop, { yPercent: -59 }, 0).to(this.lids.rightBottom, { yPercent: 67 }, 0);
  }

  measure() {
    const eyes = this.el.getBoundingClientRect();
    this.eyesCenterY = eyes.top + eyes.height / 2;
    this.maxX = (eyes.width || 311) / 15;
    this.maxY = ((eyes.width || 311) / innerWidth) * 65;
    this.eyesMin = -this.eyesCenterY / innerHeight;
    this.eyesMax = (innerHeight - this.eyesCenterY) / innerHeight;
    const btn = this.button.getBoundingClientRect();
    this.btnX = btn.left + btn.width / 2;
    this.btnY = btn.top + btn.height / 2;
    this.btnMin = -this.btnY / innerHeight;
    this.btnMax = (innerHeight - this.btnY) / innerHeight;
  }

  /** Pointer offsets: the eyelids react to the distance from the button, the pupils to the pointer around the eyes. */
  aim() {
    const { x, y } = this.pointer;
    this.toButton.x = ((x - this.btnX) / innerWidth) * 2;
    this.toButton.y = (((y - this.btnY) / innerHeight) * 2) * (y < this.btnY ? -0.5 / this.btnMin : 0.5 / this.btnMax);
    this.eyeY = (((y - this.eyesCenterY) / innerHeight) * 2) * (y < this.eyesCenterY ? -0.5 / this.eyesMin : 1.2 / this.eyesMax);
  }

  update() {
    if (this.touch) return;
    const lerp = gsap.utils.interpolate;
    this.current.x = lerp(this.current.x, this.toButton.x, 0.1);
    this.current.y = lerp(this.current.y, Math.min(this.eyeY, 3), 0.1);
    const distance = Math.hypot(this.toButton.x, this.toButton.y);
    this.dist = lerp(this.dist, distance, 0.09);
    this.lidTL.progress(1 - gsap.parseEase("power2.out")(gsap.utils.clamp(0, 1, this.dist)));
    const move = `translate3d(${this.current.x * this.maxX}px, ${this.current.y * this.maxY}px, 0)`;
    this.left.style.transform = move;
    this.right.style.transform = move;
  }

  hearts(on: boolean) {
    clearTimeout(this.timeout);
    const swap = () => {
      const [show, hide] = on ? [this.heart, this.normal] : [this.normal, this.heart];
      show.forEach((n) => n.parentNode?.appendChild(n));
      gsap.timeline({ defaults: { transformOrigin: "center center", duration: 0.3 } })
        .to(hide, { scale: on ? 0.2 : 0, duration: on ? 0.3 : 0.2 })
        .to(show, { scale: 1, ease: "back.out(1.7)" }, on ? 0.1 : 0);
    };
    on ? swap() : (this.timeout = setTimeout(swap, 200));
  }

  dispose() {
    removeEventListener("pointermove", this.onMove);
    removeEventListener("resize", this.onResize);
    this.button.removeEventListener("mouseenter", this.onEnter);
    this.button.removeEventListener("mouseleave", this.onLeave);
    gsap.ticker.remove(this.tick);
    clearTimeout(this.timeout);
  }
}
