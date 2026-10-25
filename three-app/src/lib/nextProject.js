import gsap from "gsap";
import { MathUtils } from "three";

/**
 * Scrolling past the end of a project pulls the next one in. Past the last pixel of scroll, wheel/drag input no longer
 * moves the page: it fills a "transition progress" that scrubs a paused timeline (a wipe in the next project's colour, the
 * footer text and the next model changing theme, a progress line growing). Reaching the end of the timeline navigates;
 * stopping lets it fall back.
 */
export class NextProject {
  /**
   * @param {object} o
   * @param {HTMLElement} o.container page container holding the footer
   * @param {import("./smoothScroll.js").SmoothScroll} o.scroll
   * @param {(slug: string) => void} o.navigate
   */
  constructor({ container, scroll, navigate }) {
    this.container = container;
    this.scroll = scroll;
    this.navigate = navigate;
    this.transitioning = false;
    this.params = { scrollPos: 0, dragPos: 0, transitionProgress: 0, footerContentTweenProgress: 0, smoothTransitionProgress: 0 };
    this.velocity = 0;

    const q = (s) => container.querySelector(s);
    this.dom = {
      currentModel: q(".js-current-model"), nextModel: q(".js-next-model"), nextTitle: q(".js-next-title"),
      nextTitlePosition: q(".js-next-title-position"), footerNext: q(".js-footer-next"), keepScrolling: q(".js-keep-scrolling"),
      scrollProgress: q(".js-scroll-progress"), transitionPlane: q(".js-transition-plane"), footer: q(".js-footer"),
    };
    this.available = Object.values(this.dom).every(Boolean);
  }

  build() {
    if (!this.available) return;
    const items = Object.fromEntries(Object.entries(this.dom).map(([k, el]) => [k, el._webGLItem]));
    this.items = items;
    this.dom.nextTitlePosition.innerHTML = this.dom.nextTitle.innerHTML;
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
    const { y, height } = this.dom.nextTitlePosition.getBoundingClientRect();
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
      .to(this.dom.nextTitle, { y: titleShift, glProps: { "position.y": -titleShift } }, 0)
      .to(this.dom.nextModel, { y: modelShift, glProps: { "position.y": -modelShift } }, 0);
  }

  buildTransition() {
    const { transitionPlane, keepScrolling, footerNext, nextTitle, nextModel, scrollProgress } = this.items;
    const progress = [transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress].map((i) => i.uniforms.u_progress);
    const adjust = [transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress].map((i) => i.uniforms.u_adjust);
    this.timeline = gsap.timeline({
      paused: true,
      defaults: { duration: 1, ease: "sine.out" },
      onStart: () => this.buildFooterContentTween(),
      onUpdate: () => this.footerContentTween?.progress(this.params.footerContentTweenProgress),
      onComplete: () => this.finish(),
    })
      .to([...progress, nextModel.uniforms.uTransitionProgress], { value: 0.5 }, 0)
      .to(adjust, { value: 0.9, ease: "power4.out" }, 0)
      .to(scrollProgress.group.scale, { x: 1 }, 0)
      .to(this.params, { footerContentTweenProgress: 0.2 }, 0);
  }

  finish() {
    this.transitioning = true;
    clearTimeout(this.fallbackTimeout);
    const link = this.dom.footer.dataset.nextLink;
    const slug = new URL(link, location.href).pathname.split("/").filter(Boolean).pop();
    this.navigate(slug);
  }

  /**
   * Called once the scroll gesture has completed: finishes the wipe so the next project's colour fills the screen, and
   * switches the page theme, so the page can be swapped underneath without a visible jump.
   */
  coverScreen() {
    const { transitionPlane, keepScrolling, footerNext, nextTitle, nextModel, scrollProgress } = this.items;
    const wiped = [transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress];
    document.body.style.backgroundColor = this.dom.transitionPlane.dataset.nextBgcolor;
    document.body.classList.toggle("dark", this.dom.footer.dataset.nextLightMode === "1");
    document.body.classList.toggle("light", this.dom.footer.dataset.nextLightMode !== "1");
    return new Promise((resolve) => {
      gsap.timeline({ defaults: { duration: 0.7, ease: "power3.inOut" }, onComplete: resolve })
        .to([...wiped.map((i) => i.uniforms.u_progress), nextModel.uniforms.uTransitionProgress], { value: 1 }, 0)
        .to([...wiped.map((i) => i.uniforms.u_adjust), ...wiped.map((i) => i.uniforms.u_velo)], { value: 0 }, 0)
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
    for (const item of [transitionPlane, keepScrolling, footerNext, nextTitle, scrollProgress]) item.uniforms.u_velo.value = this.velocity;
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
