import gsap from "gsap";
import { mq } from "../lib/animations";
import { qs, qsa, splitChars } from "../lib/dom";
import type { SiteAudio } from "./audio";

/**
 * The slide-in navigation: a toggle button in the header opens a full-height panel whose four links assemble letter by
 * letter. Hovering a link swaps its roman text for an italic twin. Ported from the original `Ui` class.
 */
interface MenuDom {
  nav: HTMLElement;
  inner: HTMLElement;
  button: HTMLElement;
  buttonBg: HTMLElement;
  buttonInnerBg: HTMLElement;
  buttonInnerIcon: HTMLElement;
  icon: HTMLElement;
  iconInner: NodeListOf<SVGElement>;
  footerCr: HTMLElement | null;
  footerBtn: HTMLElement | null;
  menu: HTMLElement;
  menuInner: HTMLElement;
  menuItem: HTMLAnchorElement[];
  menuText: HTMLElement[];
  menuHoverText: HTMLElement[];
  menuLinks: NodeListOf<HTMLElement>;
  socials: NodeListOf<HTMLElement>;
  worldIcon: HTMLElement | null;
  underline: NodeListOf<HTMLElement>;
  menuWrapper: HTMLElement | null;
}

export class Menu {
  audio: SiteAudio;
  setInputLocked: (locked: boolean) => void;
  /** Always present on this site's markup; the constructor bails out (leaving it unset) only on a page without the menu. */
  dom!: MenuDom;
  isTouch = matchMedia("(hover: none)").matches;
  open = false;
  animating = false;
  activeItem: HTMLAnchorElement | null = null;
  itemTimelines: gsap.core.Timeline[] = [];
  hovered: gsap.core.Timeline | null = null;
  toggleHover!: gsap.core.Timeline;
  openTL!: gsap.core.Timeline;
  btnTL!: gsap.core.Timeline;

  constructor({ audio, setInputLocked }: { audio: SiteAudio; setInputLocked: (locked: boolean) => void }) {
    this.audio = audio;
    this.setInputLocked = setInputLocked;
    const q = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector);
    const nav = q(".js-navigation");
    const menu = q(".js-menu");
    if (!nav || !menu) return;
    this.dom = {
      nav,
      inner: qs(".js-nav-inner", nav),
      button: qs(".js-menu-toggle", nav),
      buttonBg: qs(".js-menu-toggle-bg", nav),
      buttonInnerBg: qs(".js-menu-toggle-inner-bg", nav),
      buttonInnerIcon: qs(".js-menu-toggle-inner-icon", nav),
      icon: qs(".js-menu-icon", nav),
      iconInner: nav.querySelectorAll<SVGElement>(".js-menu-icon-circle"),
      footerCr: q(".js-footer-cr"),
      footerBtn: q(".js-footer-cta"),
      menu,
      menuInner: qs(".js-menu-inner", menu),
      menuItem: qsa<HTMLAnchorElement>(".js-menu-item", menu),
      menuText: qsa(".js-menu-text", menu),
      menuHoverText: qsa(".js-menu-hover-text", menu),
      menuLinks: menu.querySelectorAll<HTMLElement>(".js-menu-link"),
      socials: menu.querySelectorAll<HTMLElement>(".js-social-links"),
      worldIcon: q(".js-menu-world-icon", menu),
      underline: menu.querySelectorAll<HTMLElement>(".js-active-underline"),
      menuWrapper: q(".js-menu-wrapper"),
    };
    this.build();
  }

  build() {
    const { dom } = this;
    this.updateActiveItem();
    dom.menuText.forEach((el) => splitChars(el, "js-menu-chars"));
    dom.menuHoverText.forEach((el) => splitChars(el, "js-menu-hover-chars"));
    dom.menuItem.forEach((item) => {
      gsap.set(item.querySelectorAll(".js-menu-chars"), { scaleX: 0, opacity: 0, x: (n: number) => `${n * (0.9 * n)}px` });
    });
    gsap.set(dom.menuItem, { x: (i: number) => `${10 * (i + 1)}%` });
    gsap.set(".js-menu-hover-chars", { scaleX: 0, opacity: 0 });
    gsap.set(".js-menu-hover-text", { opacity: 1, x: "-10%" });
    this.buildItemTimelines();
    this.buildOpenTimeline();
    if (!this.isTouch) this.buildToggleHover();

    for (const el of [dom.button, dom.menuWrapper]) el?.addEventListener("click", () => this.toggle());
    dom.menuItem.forEach((item) => {
      item.addEventListener("click", () => this.onItemClick(item));
      if (this.isTouch) return;
      item.addEventListener("mouseenter", () => this.hoverItem(item, true));
      item.addEventListener("mouseleave", () => this.hoverItem(item, false));
    });
    if (!this.isTouch) {
      dom.button.addEventListener("mouseenter", () => this.onToggleEnter());
      dom.button.addEventListener("mouseleave", () => { if (!this.open) this.toggleHover.reverse(); });
    }
    // While the panel is open the page behind it neither scrolls nor takes wheel input.
    addEventListener("wheel", (e) => { if (this.open) { e.stopImmediatePropagation(); e.preventDefault(); } }, { capture: true, passive: false });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && this.open && !this.animating) this.close(); });
  }

  buildItemTimelines() {
    for (const item of this.dom.menuItem) {
      const chars = item.querySelectorAll(".js-menu-chars");
      const hoverChars = item.querySelectorAll(".js-menu-hover-chars");
      const hoverText = item.querySelector(".js-menu-hover-text");
      const number = item.querySelector(".js-menu-number");
      const world = item.querySelector(".js-menu-world-icon");
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 0.8 } })
        .to(chars, { scaleX: 0, opacity: 0, x: "50%", duration: 0.6, stagger: 0.03 })
        .to(hoverChars, { scaleX: 1, opacity: 1, duration: 0.6, stagger: 0.03 }, "<0.1")
        .to(hoverText, { x: "5%" }, "<")
        .to(number, { x: "100%" }, "<");
      if (world) tl.to(world, { x: "40%", y: "-40%", scaleX: -1 }, "<");
      this.itemTimelines.push(tl);
    }
  }

  hoverItem(item: HTMLAnchorElement, entering: boolean) {
    if (item === this.activeItem) return;
    const tl = this.itemTimelines[this.dom.menuItem.indexOf(item)];
    if (entering) {
      if (this.animating) return;
      if (!tl.isActive()) this.audio.play({ key: "audio.navlinks_hover", isInteraction: true });
      this.hovered = tl;
      tl.play();
    } else {
      tl.reverse();
      this.hovered = null;
    }
  }

  onItemClick(item: HTMLAnchorElement) {
    if (item === this.activeItem) return this.close(); // already here: just close the panel
    const text = item.querySelector<HTMLElement>(".js-menu-text");
    if (!this.animating && !this.isTouch && text) text.style.opacity = "0";
    this.close();
  }

  buildToggleHover() {
    this.toggleHover = gsap.timeline({ paused: true }).to(this.dom.icon, { rotate: "180deg", ease: "expo.inOut", duration: 0.5 });
  }

  onToggleEnter() {
    if (this.open) return;
    this.toggleHover.play();
    gsap.timeline()
      .to(this.dom.buttonBg, { scale: 1.15, duration: 0.25, ease: "none" })
      .to(this.dom.buttonBg, { scale: 1, duration: 0.25, ease: "none" }, "<0.15");
  }

  toggle() {
    const { dom } = this;
    if (this.open) {
      gsap.timeline({ defaults: { ease: "none", duration: 0.1 } })
        .to(dom.buttonInnerBg, { scale: 0.9 })
        .to(dom.buttonInnerBg, { scale: 1, onComplete: () => { this.close(); } });
    } else {
      this.show();
      gsap.timeline({ defaults: { ease: "none", duration: 0.1 } }).to(dom.buttonBg, { scale: 0.9 }).to(dom.buttonBg, { scale: 1 });
    }
  }

  show() {
    this.open = true;
    this.animating = true;
    document.body.classList.add("has-open-mobile-menu");
    if (this.dom.menuWrapper) this.dom.menuWrapper.style.display = "block";
    this.openTL.play();
    this.btnTL.play();
    setTimeout(() => { this.audio.play({ key: "audio.menu_swoosh" }); }, 100);
    this.setInputLocked(true);
  }

  close() {
    if (!this.open) return;
    this.open = false;
    this.animating = true;
    document.body.classList.remove("has-open-mobile-menu");
    if (this.dom.menuWrapper) this.dom.menuWrapper.style.display = "none";
    this.openTL.reverse();
    this.btnTL.reverse();
    this.toggleHover?.reverse();
    setTimeout(() => { this.audio.play({ key: "audio.menu_close" }); }, 400);
    this.setInputLocked(false);
  }

  buildOpenTimeline() {
    const { dom } = this;
    this.openTL = gsap.timeline({
      repeatRefresh: true, paused: true, defaults: { ease: "expo.inOut", duration: 1 },
      onComplete: () => { this.animating = false; this.hovered?.play(); },
      onReverseComplete: () => {
        this.updateActiveItem();
        this.animating = false;
        dom.menuText.forEach((el) => { el.style.opacity = "1"; });
        dom.menu.style.removeProperty("transform");
        dom.menuInner.style.removeProperty("transform");
      },
    })
      .to(dom.menu, { x: "0%" }, 0)
      .to(dom.menuInner, { x: "0%" }, 0)
      .to(dom.menuItem, { x: 0 }, "<")
      .to(dom.underline, { width: "100%", x: 0 }, "<");
    for (const item of dom.menuItem) this.openTL.to(item.querySelectorAll(".js-menu-chars"), { x: 0, opacity: 1, scaleX: 1, stagger: 0.02 }, "<");
    this.openTL
      .to(dom.worldIcon, { opacity: 1, scaleX: 1 }, "<0.1")
      .to(dom.menuLinks, { opacity: 1, stagger: 0.075 }, "<0.1")
      .to([dom.inner, dom.footerCr], { autoAlpha: 0, duration: 0.4 }, "<")
      .to(dom.socials, { opacity: 1, duration: 0.7 }, "<");
    if (!mq.lg.matches) this.openTL.to(dom.footerBtn, { opacity: 0, duration: 0.4 }, "<");
    this.btnTL = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } })
      .to(dom.buttonInnerBg, { scale: 1, duration: 1 }, "<")
      .to(dom.buttonInnerIcon, { rotate: 0, scale: 1, duration: 1 }, "<")
      .to(dom.iconInner[0], { x: 4.5, duration: 0.5 }, "<0.1")
      .to(dom.iconInner[1], { x: -4.5, duration: 0.5 }, "<");
  }

  /** Marks the link of the page being shown (matching on path, since links carry the site's origin). */
  updateActiveItem(path: string = location.pathname) {
    this.activeItem = null;
    for (const item of this.dom.menuItem) {
      const active = new URL(item.href, location.href).pathname === path;
      item.classList.toggle("active", active);
      if (active) this.activeItem = item;
    }
  }
}
