import gsap from "gsap";

const NS = "http://www.w3.org/2000/svg";
let uid = 0;

function svg(tag, attrs = {}, parent) {
  const el = document.createElementNS(NS, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  parent?.append(el);
  return el;
}

const ROUND = { rx: "1.3em", ry: "3em" };

/**
 * The site's pill buttons. The markup only holds the label; this draws the outline as SVG, hides a second copy of the
 * label above it and, on hover, slides the copy in while a fill rises through the pill (type "fill") or the outline
 * redraws itself in the hover colour (type "border"). Ported from the original `Button` class without svg.js.
 */
export class Button {
  /** Sound source shared by every button (set once the audio exists). */
  static audio = null;
  /** The contact block's content switch, when there is one on the page. */
  static toggle = null;
  static selector = ".js-btn:not(.js-manager-ignore)";

  /** Wraps every button under `root` that has not been wrapped yet. */
  static init(root = document, { audio } = {}) {
    return [...root.querySelectorAll(Button.selector)].filter((el) => !el._button).map((el) => new Button(el, { audio }));
  }

  constructor(el, { audio } = {}) {
    if (el._button) return el._button;
    el._button = this;
    this.el = el;
    this.audio = audio ?? Button.audio;
    this.type = el.dataset.btn;
    this.inner = el.querySelector(".js-btn-inner");
    this.content = el.querySelector(".js-btn-content");
    if (!this.inner || !this.content) return;
    this.id = `btn${++uid}`;
    this.canvas = svg("svg", { width: el.clientWidth || "100%", height: el.clientHeight || "100%", class: "btn__svg" }, el);
    this.defs = svg("defs", {}, this.canvas);
    if (this.type === "border") this.buildBorder();
    if (this.type === "fill") this.buildBg();
    this.buildFill();
    this.cloneContent();
    this.buildContentTimeline();
    if (this.type === "border") this.buildBorderTimeline();
    // Buttons that switch content (the contact block) keep their hover state while selected.
    this.selectable = this.type === "border" && el.dataset.togglecontent !== undefined && !!Button.toggle?.sections;
    if (this.selectable) this.buildSelectable();
    this.onEnter = () => { if (!this.isActive()) { this.contentTL.play(); this.borderTL?.play(); } };
    this.onLeave = () => { if (!this.isActive()) { this.contentTL.reverse(); this.borderTL?.reverse(); } };
    el.addEventListener("mouseenter", this.onEnter);
    el.addEventListener("mouseleave", this.onLeave);
    if (this.selectable) {
      el.addEventListener("click", (e) => this.onClick(e));
      if (el.classList.contains("js-btn-selected")) {
        Button.toggle.activeButton = this;
        setTimeout(() => this.showSelected(), 1);
        Button.toggle.updateContent(false);
      }
    }
  }

  isActive() {
    return this.selectable && Button.toggle.activeButton === this;
  }

  buildSelectable() {
    const q = (selector) => this.el.querySelector(selector);
    const copy = this.content.cloneNode(true);
    this.inner.append(copy);
    copy.classList.add("btn__content--select", "js-btn-content-select");
    copy.classList.remove("js-btn-content");
    copy.querySelector(".btn__text")?.classList.add("btn__text--select");
    copy.querySelector(".btn__icon")?.classList.add("btn__icon--select");
    const cloned = q(".js-btn-content-cloned");
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 0.6 } })
      .to(cloned, {
        y: "250%",
        onComplete: () => gsap.set(cloned, { y: "-120%", opacity: 0 }),
        onReverseComplete: () => gsap.set(cloned, { y: "-120%", opacity: 1 }),
      }, "<")
      .to(q(".js-btn-content-select"), { y: 0, duration: 0.8 }, "<");
    if (q(".js-btn-icon")) {
      tl.to(q(".js-btn-content-cloned .btn__icon"), { x: "200%" }, "<").to(q(".js-btn-content-select .btn__icon"), { x: 0, duration: 0.8 }, "<");
    }
    tl.to(this.el.querySelectorAll(".js-btn-fill"), { yPercent: 0 }, "<");
    this.selectTL = tl;
  }

  showSelected() {
    this.contentTL.progress(1);
    this.borderTL.progress(1);
    this.selectTL.progress(1);
  }

  onClick(e) {
    e.preventDefault();
    const toggle = Button.toggle;
    if (toggle.busy || toggle.activeButton === this) return;
    const previous = toggle.activeButton;
    this.borderTL.play();
    this.selectTL.play();
    this.contentTL.play();
    previous?.borderTL.reverse();
    previous?.selectTL.reverse();
    previous?.contentTL.reverse();
    toggle.activeButton = this;
    toggle.updateContent(true);
  }

  rect(attrs, parent = this.canvas) {
    return svg("rect", { width: "100%", height: "100%", ...attrs }, parent);
  }

  outline(className, extra = {}) {
    return this.rect({ fill: "none", stroke: "#000", class: `${className} btn__rect`, x: 1, y: 1, "stroke-width": 2, ...ROUND, ...extra });
  }

  mask(...children) {
    const mask = svg("mask", { id: `${this.id}-m${this.defs.children.length}` }, this.defs);
    mask.append(...children);
    return mask;
  }

  buildBorder() {
    this.border = this.outline("btn__border");
    this.borderHover = this.outline("btn__border--hover");
    // Four masks sections uncover the outline: right, bottom, left, in that order on hover.
    const solid = (fill) => this.rect({ fill }, null);
    const part = (cls, attrs, fill) => svg("rect", { fill, class: cls, ...attrs });
    const sections = (fill) => [
      part("btn__clip-right js-right-reveal", { width: "0%", height: "0%", x: "50%", y: "-6px" }, fill),
      part("btn__clip-bottom js-bottom-reveal", { width: "0%", height: "25%", y: "84%" }, fill),
      part("btn__clip-left js-left-reveal", { width: "15%", height: "0%", x: "0", y: "10%" }, fill),
    ];
    this.border.setAttribute("mask", `url(#${this.mask(solid("#fff"), ...sections("#000")).id})`);
    this.borderHover.setAttribute("mask", `url(#${this.mask(solid("#000"), ...sections("#fff")).id})`);
  }

  buildBg() {
    this.bg = this.outline("btn__bg");
  }

  buildFill() {
    const fill = this.outline("btn__fill", { fill: "#000" });
    const cover = () => this.rect({ fill: "#000" }, null);
    const rise = (color) => this.rect({ fill: color, stroke: color, class: "btn__fill-mask js-btn-fill", "stroke-width": 2 }, null);
    fill.setAttribute("mask", `url(#${this.mask(cover(), rise("#fff")).id})`);
    if (this.type === "fill") {
      const base = this.rect({ fill: "#fff" }, null);
      this.bg.setAttribute("mask", `url(#${this.mask(base, rise("#000")).id})`);
    }
    gsap.set(this.el.querySelectorAll(".js-btn-fill"), { yPercent: 120 });
  }

  cloneContent() {
    const copy = this.content.cloneNode(true);
    this.inner.append(copy);
    copy.classList.add("btn__content--cloned", "js-btn-content-cloned");
    copy.classList.remove("js-btn-content");
    copy.querySelector(".btn__text")?.classList.add("btn__text--cloned");
    copy.querySelector(".btn__icon")?.classList.add("btn__icon--cloned");
  }

  buildContentTimeline() {
    const q = (selector) => this.el.querySelector(selector);
    const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 0.6 } })
      .to(q(".js-btn-content"), { y: "250%" }, "<")
      .to(q(".js-btn-content-cloned"), { y: 0, duration: 0.8 }, "<");
    if (q(".js-btn-icon")) {
      tl.to(q(".js-btn-icon"), { x: "200%" }, "<").to(q(".js-btn-content-cloned .btn__icon"), { x: 0, duration: 0.8 }, "<");
    }
    if (this.type === "fill") tl.to(this.el.querySelectorAll(".js-btn-fill"), { yPercent: 0 }, "<");
    tl.call(() => { if (!tl.reversed()) this.audio?.play({ key: "audio.hover" }); }, [], 0.1);
    this.contentTL = tl;
  }

  buildBorderTimeline() {
    const all = (selector) => this.el.querySelectorAll(selector);
    this.borderTL = gsap.timeline({ paused: true, defaults: { duration: 0.1 } })
      .set(all(".js-right-reveal"), { height: "18%" })
      .to(all(".js-right-reveal"), { width: "50%", ease: "expo.in", duration: 0.25 })
      .to(all(".js-right-reveal"), { height: "100%", ease: "none", duration: 0.12 })
      .to(all(".js-bottom-reveal"), { width: "100%", ease: "none", duration: 0.12 }, "-=0.01")
      .to(all(".js-left-reveal"), { height: "100%", ease: "none" })
      .to(all(".js-left-reveal"), { width: "51%", ease: "expo.out", duration: 0.25 });
  }
}
