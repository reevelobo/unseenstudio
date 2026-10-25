import gsap from "gsap";

/** One inline-block span per character, as the original's SplitText with `chars`. */
function splitChars(el, charsClass) {
  for (const node of [...el.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
    const fragment = document.createDocumentFragment();
    for (const char of node.textContent.trim()) {
      const span = document.createElement("span");
      span.className = charsClass;
      span.style.display = "inline-block";
      span.textContent = char === " " ? " " : char;
      fragment.append(span);
    }
    node.replaceWith(fragment);
  }
}

/** The header's Index / Projects / Contact links: on hover the letters roll up and the serif italic ones roll in. */
export class NavItems {
  constructor() {
    const nav = document.querySelector(".js-navigation");
    if (!nav) return;
    const items = [...nav.querySelectorAll(".js-nav-item")];
    nav.querySelectorAll(".js-nav-item-text").forEach((el) => splitChars(el, "js-nav-item-chars"));
    nav.querySelectorAll(".js-nav-item-hover-text").forEach((el) => splitChars(el, "js-nav-item-hover-chars"));
    gsap.set(nav.querySelectorAll(".js-nav-item-hover-chars"), { yPercent: 150 });
    nav.querySelectorAll(".nav-item__text--hover").forEach((el) => { el.style.opacity = 1; });
    if (matchMedia("(hover: none)").matches) return;
    for (const item of items) {
      const chars = item.querySelectorAll(".js-nav-item-chars");
      const hoverChars = item.querySelectorAll(".js-nav-item-hover-chars");
      gsap.set([...chars, ...hoverChars], { willChange: "transform", force3D: true });
      // A new roll takes over from a running one (overwrite) so quick in-and-out passes never fight each other.
      const roll = (inY, outY) => gsap.timeline({ defaults: { ease: "circ.inOut", overwrite: "auto" } })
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
export class Cursor {
  constructor() {
    const el = document.querySelector(".js-cursor");
    if (!el) return;
    if (matchMedia("(hover: none)").matches) return el.remove();
    const q = (selector) => el.querySelector(selector);
    this.dom = { el, wrap: q(".js-cursor-wrap"), inner: q(".js-cursor-inner"), circle: q(".js-cursor-circle") };
    // The video play/pause badge and the drag ring belong to other pages; they stay collapsed in the centre.
    gsap.set(el.querySelectorAll(".js-cursor-video-outer, .js-cursor-video-icon, .js-cursor-video-play, .js-cursor-video-pause"), { transformOrigin: "center", scale: 0 });
    this.enabled = true;
    this.stopMouseMove = false;
    this.stopSqueeze = false;
    this.currentState = null;
    this.selectors = "a, button, [data-cursor]";
    this.mouse = { x: -100, y: -100 };
    this.pos = { x: 0, y: 0 };
    this.speed = 0.2;
    el.style.willChange = "transform";
    this.dom.circle.style.willChange = "transform, width";

    addEventListener("pointermove", (e) => { if (!this.stopMouseMove) { this.mouse.x = e.clientX; this.mouse.y = e.clientY; } });
    addEventListener("mousedown", () => gsap.to(this.dom.inner, { scale: 0.8, duration: 0.2 }));
    addEventListener("mouseup", () => gsap.to(this.dom.inner, { scale: 1, duration: 0.2 }));
    // mouseenter/leave don't bubble: delegate from mouseover/out. Every matching ancestor gets its own enter/leave, as with
    // real mouseenter events, so the nav wrapper (which freezes the pointer) and the link inside it (which locks the circle
    // around itself) both fire.
    for (const type of ["mouseover", "mouseout"]) {
      document.addEventListener(type, (e) => {
        const hits = [];
        for (let el = e.target.closest?.(this.selectors); el; el = el.parentElement?.closest(this.selectors)) {
          if (!el.contains(e.relatedTarget)) hits.push(el);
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
    gsap.to(this.dom.el, { autoAlpha: 0, duration: 0.5 });
    this.hideEnter();
    this.navWrapperLeave();
    this.navItemLeave();
  }

  enable() {
    if (!this.dom || this.enabled) return;
    this.enabled = true;
    gsap.to(this.dom.el, { autoAlpha: 1, duration: 0.5 });
    if (this.currentState === "navItem" || this.currentState === "navWrapper") this.navWrapperEnter();
    this.hideLeave();
  }

  changeState(target, phase) {
    const [state = "link", arg] = target.dataset.cursor?.split(" ") ?? [];
    if (this.enabled) this[`${state}${phase === "enter" ? "Enter" : "Leave"}`]?.(target, arg);
    this.currentState = phase === "leave" ? null : state;
  }

  hideEnter() { gsap.to(this.dom.wrap, { scale: 0, opacity: 0, ease: "expo.out", duration: 0.8 }); }
  hideLeave() { gsap.to(this.dom.wrap, { scale: 1, opacity: 1, ease: "expo.out", duration: 0.8 }); }
  navWrapperEnter() { this.stopSqueeze = true; this.stopMouseMove = true; }
  navWrapperLeave() { this.stopMouseMove = false; }

  navItemEnter(item) {
    this.leaveNavItemTl?.clear();
    gsap.set(this.dom.circle, { rotate: 0, scale: 1 });
    this.enterNavItemTl?.clear();
    const box = item.getBoundingClientRect();
    this.enterNavItemTl = gsap.timeline()
      .to(this.mouse, { x: box.left + item.offsetWidth / 2, y: box.top + item.offsetHeight / 2, ease: "expo.out", duration: 0.2 })
      .to(this.dom.circle, { width: `${item.offsetWidth}px`, ease: "expo.inOut", duration: 0.65 }, "<");
  }

  navItemLeave() {
    this.enterNavItemTl?.clear();
    this.leaveNavItemTl = gsap.timeline().to(this.dom.circle, {
      width: "2.2rem", ease: "expo.out", duration: 0.2,
      onComplete: () => { this.stopSqueeze = false; gsap.set(this.dom.circle, { clearProps: "all" }); },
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
    this.dom.el.style.transform = `translate3d(${this.pos.x.toFixed(2)}px, ${this.pos.y.toFixed(2)}px, 0)`;
    if (this.stopSqueeze) return;
    const squeeze = Math.min(Math.hypot(dx, dy) / 200, 0.55);
    this.dom.circle.style.transform = `rotate(${(180 * Math.atan2(dy, dx)) / Math.PI}deg) scale(${1 + squeeze}, ${1 - squeeze})`;
  }
}
