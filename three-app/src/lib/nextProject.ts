import gsap from "gsap";
import { MathUtils } from "three";
import type { DomItem, ProjectScrollProgressItem, TextItem } from "./dom2webgl";
import type { SmoothScroll } from "./smoothScroll";

/**
 * Scrolling past the end of a project pulls the next one in. Past the last pixel of scroll, wheel/drag input no longer
 * moves the page: it fills a "transition progress" that scrubs a paused timeline (a wipe in the next project's colour, the
 * footer text and the next model changing theme, a progress line growing). Reaching the end of the timeline navigates;
 * stopping lets it fall back.
 */
type DomKey = "currentModel" | "nextModel" | "nextTitle" | "nextTitlePosition" | "footerNext" | "keepScrolling" | "scrollProgress" | "transitionPlane" | "footer";

/** The WebGL twins of the footer pieces the transition drives. */
interface NextItems {
  currentModel: DomItem;
  nextModel: DomItem;
  nextTitle: TextItem;
  nextTitlePosition: DomItem;
  footerNext: TextItem;
  keepScrolling: TextItem;
  scrollProgress: ProjectScrollProgressItem;
  transitionPlane: DomItem;
  footer: DomItem;
}

/** A twin's uniforms; every item the transition touches has them. */
const uniformsOf = (item: DomItem) => {
  if (!item.uniforms) throw new Error("footer item has no uniforms");
  return item.uniforms;
};

export class NextProject {
  container: HTMLElement;
  scroll: SmoothScroll;
  navigate: (slug: string) => void;
  transitioning = false;
  params = { scrollPos: 0, dragPos: 0, transitionProgress: 0, footerContentTweenProgress: 0, smoothTransitionProgress: 0 };
  velocity = 0;
  /** Null where the page has no footer piece; `available` says whether the whole set is there. */
  dom: Record<DomKey, HTMLElement | null>;
  available: boolean;
  items!: NextItems;
  onWheel!: (e: WheelEvent) => void;
  onDown!: (e: PointerEvent) => void;
  pointer: { y: number; last: number } | null = null;
  onMove!: (e: PointerEvent) => void;
  onUp!: () => void;
  nextTitlePos = 0;
  footerContentTween?: gsap.core.Timeline;
  timeline?: gsap.core.Timeline;
  fallbackTimeout: ReturnType<typeof setTimeout> | undefined;

  constructor({ container, scroll, navigate }: { container: HTMLElement; scroll: SmoothScroll; navigate: (slug: string) => void }) {
    this.container = container;
    this.scroll = scroll;
    this.navigate = navigate;

    const q = (s: string) => container.querySelector<HTMLElement>(s);
    this.dom = {
      currentModel: q(".js-current-model"), nextModel: q(".js-next-model"), nextTitle: q(".js-next-title"),
      nextTitlePosition: q(".js-next-title-position"), footerNext: q(".js-footer-next"), keepScrolling: q(".js-keep-scrolling"),
      scrollProgress: q(".js-scroll-progress"), transitionPlane: q(".js-transition-plane"), footer: q(".js-footer"),
    };
    this.available = Object.values(this.dom).every(Boolean);
  }

  /** The footer elements, once `available` has said they all exist (everything past build() relies on that). */
  private get els(): Record<DomKey, HTMLElement> {
    if (!this.available) throw new Error("the page has no next-project footer");
    return this.dom as Record<DomKey, HTMLElement>;
  }

  build() {
    if (!this.available) return;
    const els = this.els;
    this.items = Object.fromEntries(Object.entries(els).map(([k, el]) => [k, el._webGLItem])) as unknown as NextItems;
    els.nextTitlePosition.innerHTML = els.nextTitle.innerHTML;
    this.measure();
    this.buildTransition();

    this.onWheel = (e) => {
      if (this.transitioning) return;
      if (this.scroll.currentPos < this.scroll.maxScroll - 10) {
        this.params.scrollPos = this.params.dragPos = this.params.transitionProgress = 0;
        return;
      }
      this.setTimeout();
      this.params.scrollPos += e.deltaY;
      this.params.transitionProgress = this.params.scrollPos / (2 * innerHeight);
    };
    this.onDown = (e) => { this.pointer = { y: e.clientY, last: e.clientY }; };
    this.onMove = (e) => {
      if (!this.pointer || this.transitioning) return;
      if (Math.abs(this.pointer.y - e.clientY) < 2) return;
      if (this.scroll.currentPos + innerHeight < this.scroll.maxScroll + innerHeight - 1) {
        this.params.dragPos = this.params.transitionProgress = 0;
      } else {
        this.setTimeout();
        this.params.dragPos += this.pointer.last - e.clientY;
        this.params.transitionProgress = this.params.dragPos / 400;
      }
      this.pointer.last = e.clientY;
    };
    this.onUp = () => { this.pointer = null; };
    addEventListener("wheel", this.onWheel, { passive: true });
    addEventListener("pointerdown", this.onDown);
    addEventListener("pointermove", this.onMove);
    addEventListener("pointerup", this.onUp);
  }

  measure() {
    if (!this.available) return;
    const { y, height } = this.els.nextTitlePosition.getBoundingClientRect();
    this.nextTitlePos = -(y + this.scroll.currentPos - innerHeight / 2 + height / 2);
  }

  buildFooterContentTween() {
    const { footerNext, nextTitle, currentModel } = this.items;
    const titleShift = this.nextTitlePos - (nextTitle.originalY + this.scroll.maxScroll);
    const modelShift = currentModel.originalY;
    this.footerContentTween = gsap.timeline({ paused: true, defaults: { ease: "power4.out", duration: 1 } })
      .to(footerNext.glyphPositions, {
        minY: `+=${1.1 * footerNext.fontSize}`, maxY: `+=${1.1 * footerNext.fontSize}`, duration: 0.25,
        onUpdate: () => footerNext.updateGlyphPositions(),
      }, 0)
      .to(this.els.nextTitle, { y: titleShift, glProps: { "position.y": -titleShift } }, 0)
      .to(this.els.nextModel, { y: modelShift, glProps: { "position.y": -modelShift } }, 0);
  }

  buildTransition() {
    const { transitionPlane, keepScrolling, footerNext, nextTitle, nextModel, scrollProgress } = this.items;
    const progress = [transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress].map((i) => uniformsOf(i).u_progress);
    const adjust = [transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress].map((i) => uniformsOf(i).u_adjust);
    this.timeline = gsap.timeline({
      paused: true,
      defaults: { duration: 1, ease: "sine.out" },
      onStart: () => { this.buildFooterContentTween(); },
      onUpdate: () => { this.footerContentTween?.progress(this.params.footerContentTweenProgress); },
      onComplete: () => { this.finish(); },
    })
      .to([...progress, uniformsOf(nextModel).uTransitionProgress], { value: 0.5 }, 0)
      .to(adjust, { value: 0.9, ease: "power4.out" }, 0)
      .to(scrollProgress.group.scale, { x: 1 }, 0)
      .to(this.params, { footerContentTweenProgress: 0.2 }, 0);
  }

  finish() {
    this.transitioning = true;
    clearTimeout(this.fallbackTimeout);
    const link = this.els.footer.dataset.nextLink ?? "";
    const slug = new URL(link, location.href).pathname.split("/").filter(Boolean).pop();
    if (slug) this.navigate(slug);
  }

  /**
   * Called once the scroll gesture has completed: finishes the wipe so the next project's colour fills the screen, and
   * switches the page theme, so the page can be swapped underneath without a visible jump.
   */
  coverScreen() {
    const { transitionPlane, keepScrolling, footerNext, nextTitle, nextModel, scrollProgress } = this.items;
    const wiped = [transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress];
    document.body.style.backgroundColor = this.els.transitionPlane.dataset.nextBgcolor ?? "";
    document.body.classList.toggle("dark", this.els.footer.dataset.nextLightMode === "1");
    document.body.classList.toggle("light", this.els.footer.dataset.nextLightMode !== "1");
    return new Promise<void>((resolve) => {
      gsap.timeline({ defaults: { duration: 0.7, ease: "power3.inOut" }, onComplete: () => resolve() })
        .to([...wiped.map((i) => uniformsOf(i).u_progress), uniformsOf(nextModel).uTransitionProgress], { value: 1 }, 0)
        .to([...wiped.map((i) => uniformsOf(i).u_adjust), ...wiped.map((i) => uniformsOf(i).u_velo)], { value: 0 }, 0)
        .to(this.footerContentTween ?? {}, { progress: 1 }, 0)
        .to(keepScrolling.glyphPositions, {
          minY: `+=${1.1 * keepScrolling.fontSize}`, maxY: `+=${1.1 * keepScrolling.fontSize}`, stagger: 0.03,
          onUpdate: () => keepScrolling.updateGlyphPositions(),
        }, 0)
        .to(scrollProgress.group.scale, { x: 0 }, 0);
    });
  }

  // If the user stops pushing, ease the transition back after a beat.
  setTimeout() {
    gsap.killTweensOf(this.params, "scrollPos,dragPos,transitionProgress");
    clearTimeout(this.fallbackTimeout);
    this.fallbackTimeout = setTimeout(() => {
      gsap.to(this.params, { scrollPos: 0, dragPos: 0, transitionProgress: 0, duration: 1, ease: "power2.in" });
    }, 75);
  }

  update() {
    if (!this.items || this.transitioning) return; // nothing to drive until build() has run
    const p = this.params;
    p.smoothTransitionProgress += 0.2 * (p.transitionProgress - p.smoothTransitionProgress);
    this.timeline?.progress(MathUtils.clamp(p.smoothTransitionProgress, 0, 1));
    const delta = p.transitionProgress - p.smoothTransitionProgress;
    this.velocity = MathUtils.clamp(this.velocity + 0.1 * (delta - this.velocity), -0.1, 2);
    const { transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress } = this.items;
    for (const item of [transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress]) uniformsOf(item).u_velo.value = this.velocity;
  }

  dispose() {
    if (!this.available) return;
    removeEventListener("wheel", this.onWheel);
    removeEventListener("pointerdown", this.onDown);
    removeEventListener("pointermove", this.onMove);
    removeEventListener("pointerup", this.onUp);
    clearTimeout(this.fallbackTimeout);
    this.timeline?.kill();
    this.footerContentTween?.kill();
  }
}
