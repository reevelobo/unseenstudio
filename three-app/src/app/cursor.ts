import gsap from "gsap";
import { qs, splitChars } from "../lib/dom";

/** The header's Index / Projects / Contact links: on hover the letters roll up and the serif italic ones roll in. */
export class NavItems {
  constructor() {
    const nav = document.querySelector(".js-navigation");
    if (!nav) return;
    const items = [...nav.querySelectorAll(".js-nav-item")];
    nav.querySelectorAll(".js-nav-item-text").forEach((el) => splitChars(el, "js-nav-item-chars"));
    nav.querySelectorAll(".js-nav-item-hover-text").forEach((el) => splitChars(el, "js-nav-item-hover-chars"));
    gsap.set(nav.querySelectorAll(".js-nav-item-hover-chars"), { yPercent: 150 });
    nav.querySelectorAll<HTMLElement>(".nav-item__text--hover").forEach((el) => { el.style.opacity = "1"; });
    if (matchMedia("(hover: none)").matches) return;
    for (const item of items) {
      const chars = item.querySelectorAll(".js-nav-item-chars");
      const hoverChars = item.querySelectorAll(".js-nav-item-hover-chars");
      gsap.set([...chars, ...hoverChars], { willChange: "transform", force3D: true });
      // A new roll takes over from a running one (overwrite) so quick in-and-out passes never fight each other.
      const roll = (inY: number, outY: number) => gsap.timeline({ defaults: { ease: "circ.inOut", overwrite: "auto" } })
        .to(chars, { yPercent: inY, stagger: { each: 0.014 } })
        .to(hoverChars, { yPercent: outY, stagger: { each: 0.014 } }, "<0.014");
      item.addEventListener("mouseenter", () => roll(-120, 0));
      item.addEventListener("mouseleave", () => roll(0, 150));
    }
  }
}

/**
 * The custom cursor: a circle that trails the pointer and squeezes with its speed. `data-cursor` on an element picks
 * the behaviour: "hide" shrinks it away, "navItem" snaps it round the hovered nav link. Ported from the original.
 */
interface CursorDom { el: HTMLElement; wrap: HTMLElement; inner: HTMLElement; circle: HTMLElement }
type CursorHandler = (target: HTMLElement) => void;

export class Cursor {
  /** Absent when the page has no cursor markup or the device has no hover (touch). */
  dom?: CursorDom;
  enabled = true;
  stopMouseMove = false;
  stopSqueeze = false;
  currentState: string | null = null;
  selectors = "a, button, [data-cursor]";
  mouse = { x: -100, y: -100 };
  pos = { x: 0, y: 0 };
  speed = 0.2;
  enterNavItemTl?: gsap.core.Timeline;
  leaveNavItemTl?: gsap.core.Timeline;

  /** The cursor's elements; only reachable once the constructor found them (nothing else runs before that). */
  private get ui(): CursorDom {
    if (!this.dom) throw new Error("cursor is not mounted");
    return this.dom;
  }

  constructor() {
    const el = document.querySelector<HTMLElement>(".js-cursor");
    if (!el) return;
    if (matchMedia("(hover: none)").matches) { el.remove(); return; }
    const q = (selector: string) => qs(selector, el);
    this.dom = { el, wrap: q(".js-cursor-wrap"), inner: q(".js-cursor-inner"), circle: q(".js-cursor-circle") };
    // The video play/pause badge and the drag ring belong to other pages; they stay collapsed in the centre.
    gsap.set(el.querySelectorAll(".js-cursor-video-outer, .js-cursor-video-icon, .js-cursor-video-play, .js-cursor-video-pause"), { transformOrigin: "center", scale: 0 });
    el.style.willChange = "transform";
    this.dom.circle.style.willChange = "transform, width";

    addEventListener("pointermove", (e) => { if (!this.stopMouseMove) { this.mouse.x = e.clientX; this.mouse.y = e.clientY; } });
    addEventListener("mousedown", () => { gsap.to(this.ui.inner, { scale: 0.8, duration: 0.2 }); });
    addEventListener("mouseup", () => { gsap.to(this.ui.inner, { scale: 1, duration: 0.2 }); });
    // mouseenter/leave don't bubble: delegate from mouseover/out. Every matching ancestor gets its own enter/leave, as with
    // real mouseenter events, so the nav wrapper (which freezes the pointer) and the link inside it (which locks the circle
    // around itself) both fire.
    for (const type of ["mouseover", "mouseout"] as const) {
      document.addEventListener(type, (e) => {
        const hits: HTMLElement[] = [];
        for (let el = (e.target as Element | null)?.closest?.<HTMLElement>(this.selectors) ?? null; el; el = el.parentElement?.closest<HTMLElement>(this.selectors) ?? null) {
          if (!el.contains(e.relatedTarget as Node | null)) hits.push(el);
        }
        if (type === "mouseover") hits.reverse(); // outermost first on enter, innermost first on leave
        for (const el of hits) this.changeState(el, type === "mouseover" ? "enter" : "leave");
      });
    }
    gsap.ticker.add(() => this.raf());
  }

  /** The world page draws its own 3D hands, so the circle steps aside there. */
  disable() {
    if (!this.dom || !this.enabled) return;
    this.enabled = false;
    gsap.to(this.ui.el, { autoAlpha: 0, duration: 0.5 });
    this.hideEnter();
    this.navWrapperLeave();
    this.navItemLeave();
  }

  enable() {
    if (!this.dom || this.enabled) return;
    this.enabled = true;
    gsap.to(this.ui.el, { autoAlpha: 1, duration: 0.5 });
    if (this.currentState === "navItem" || this.currentState === "navWrapper") this.navWrapperEnter();
    this.hideLeave();
  }

  /** `data-cursor="navItem"` -> the navItemEnter / navItemLeave pair; states without one (the default "link") do nothing. */
  private handler(name: string): CursorHandler | undefined {
    const table: Record<string, CursorHandler> = {
      hideEnter: () => this.hideEnter(), hideLeave: () => this.hideLeave(),
      navWrapperEnter: () => this.navWrapperEnter(), navWrapperLeave: () => this.navWrapperLeave(),
      navItemEnter: (t) => this.navItemEnter(t), navItemLeave: () => this.navItemLeave(),
    };
    return table[name];
  }

  changeState(target: HTMLElement, phase: "enter" | "leave") {
    const [state = "link"] = target.dataset.cursor?.split(" ") ?? [];
    if (this.enabled) this.handler(`${state}${phase === "enter" ? "Enter" : "Leave"}`)?.(target);
    this.currentState = phase === "leave" ? null : state;
  }

  hideEnter() { gsap.to(this.ui.wrap, { scale: 0, opacity: 0, ease: "expo.out", duration: 0.8 }); }
  hideLeave() { gsap.to(this.ui.wrap, { scale: 1, opacity: 1, ease: "expo.out", duration: 0.8 }); }
  navWrapperEnter() { this.stopSqueeze = true; this.stopMouseMove = true; }
  navWrapperLeave() { this.stopMouseMove = false; }

  navItemEnter(item: HTMLElement) {
    this.leaveNavItemTl?.clear();
    gsap.set(this.ui.circle, { rotate: 0, scale: 1 });
    this.enterNavItemTl?.clear();
    const box = item.getBoundingClientRect();
    this.enterNavItemTl = gsap.timeline()
      .to(this.mouse, { x: box.left + item.offsetWidth / 2, y: box.top + item.offsetHeight / 2, ease: "expo.out", duration: 0.2 })
      .to(this.ui.circle, { width: `${item.offsetWidth}px`, ease: "expo.inOut", duration: 0.65 }, "<");
  }

  navItemLeave() {
    this.enterNavItemTl?.clear();
    this.leaveNavItemTl = gsap.timeline().to(this.ui.circle, {
      width: "2.2rem", ease: "expo.out", duration: 0.2,
      onComplete: () => { this.stopSqueeze = false; gsap.set(this.ui.circle, { clearProps: "all" }); },
    });
  }

  raf() {
    if (!this.enabled) return;
    const dx = this.mouse.x - this.pos.x;
    const dy = this.mouse.y - this.pos.y;
    // Exponential smoothing scaled by the frame time, so the trail feels the same at 60 and 120 Hz and never stalls short of the target.
    const k = 1 - Math.pow(1 - this.speed, gsap.ticker.deltaRatio(60));
    this.pos.x += dx * k;
    this.pos.y += dy * k;
    const { el, circle } = this.ui;
    el.style.transform = `translate3d(${this.pos.x.toFixed(2)}px, ${this.pos.y.toFixed(2)}px, 0)`;
    if (this.stopSqueeze) return;
    const squeeze = Math.min(Math.hypot(dx, dy) / 200, 0.55);
    circle.style.transform = `rotate(${(180 * Math.atan2(dy, dx)) / Math.PI}deg) scale(${1 + squeeze}, ${1 - squeeze})`;
  }
}
