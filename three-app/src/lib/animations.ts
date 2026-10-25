import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MathUtils } from "three";
import { parseAttr } from "./attrs";
import { PhoneModelItem } from "./dom2webgl";
import { qs, qsa } from "./dom";
import type { SmoothScroll } from "./smoothScroll";

gsap.registerPlugin(ScrollTrigger);

// Page markup refers to `store.mq.<breakpoint>.matches` (min-width breakpoints).
export const mq = {
  sm: matchMedia("(min-width: 768px)"),
  md: matchMedia("(min-width: 1024px)"),
  lg: matchMedia("(min-width: 1366px)"),
  xlg: matchMedia("(min-width: 1921px)"),
};

// Tweens elements' WebGL state: `glProps: { uniforms: { u_progress: 1 }, "position.y": 0 }` writes into el._glProps, which
// the WebGL twin reads every frame.
/** A level of the glProps state: numbers by key, or (for `uniforms`) one more level of them. */
type GlLevel = { [key: string]: number | GlLevel };
gsap.registerPlugin({
  name: "glProps",
  init(this: gsap.PluginScope, target: HTMLElement, values: Record<string, unknown>) {
    const state = target._glProps as GlLevel;
    for (const key in values) {
      const value = values[key];
      if (typeof value !== "object" || value === null) this.add(state, key, state[key] as number, value as number);
      else {
        const nested = state[key] as GlLevel;
        for (const sub in value) this.add(nested, sub, nested[sub] as number, (value as Record<string, number>)[sub]);
      }
    }
  },
});

// The site's reusable effects. Each receives the animated targets and the (already merged) vars.
type Vars = gsap.TweenVars;
interface Preset {
  extendTimeline?: boolean;
  effect: (targets: HTMLElement[], vars: Vars) => gsap.core.Animation;
  defaults: Vars;
}

/** The element's WebGL uniform overrides; the Animator installs them before any preset runs. */
const uniformsOf = (el: HTMLElement): Record<string, number | boolean> => {
  const props = (el._glProps ??= {});
  return (props.uniforms ??= {});
};

const PRESETS: Record<string, Preset> = {
  fade: {
    extendTimeline: true,
    effect: (t, vars) => gsap.from(t, vars),
    defaults: { autoAlpha: 0, duration: 1.5, ease: "expo.out", clearProps: "all" },
  },
  fadeUp: {
    extendTimeline: true,
    effect: (t, vars) => gsap.from(t, vars),
    defaults: { autoAlpha: 0, y: 30, duration: 1.5, ease: "expo.out", clearProps: "all", force3D: true },
  },
  // Wipes the background-coloured mask off a block of text.
  webglTextReveal: {
    extendTimeline: true,
    effect: (t, vars) => {
      delete vars.glProps;
      uniformsOf(t[0]).u_progress = 0;
      return gsap.to(t[0], {
        glProps: { uniforms: { u_progress: 1 } },
        onComplete() { const item = t[0]._webGLItem; if (item) item.hidden = true; },
        ...vars,
      });
    },
    defaults: { duration: 3.5, ease: "power2.out" },
  },
  // Images/videos "peel" in as they scroll into view.
  webglPeelEffect: {
    extendTimeline: true,
    effect: (t, vars) => {
      delete vars.glProps;
      if (mq.sm.matches) uniformsOf(t[0]).u_enableBend = true;
      uniformsOf(t[0]).u_progress = 0;
      return gsap.to(t[0], { glProps: { uniforms: { u_progress: 1.5 } }, ...vars });
    },
    defaults: { ease: "sine.out", scrollTrigger: { scrub: true, once: false, start: "top bottom", end: "bottom 70%" } },
  },
  // The picture inside its frame drifts and settles while the frame scrolls past.
  webglParallaxEffect: {
    extendTimeline: true,
    effect: (t, vars) => {
      delete vars.glProps;
      uniformsOf(t[0]).u_innerY = -0.2;
      uniformsOf(t[0]).u_innerScale = 1.2;
      return gsap.to(t[0], { glProps: { uniforms: { u_innerY: 0.1, u_innerScale: 1 } }, ...vars });
    },
    defaults: { ease: "none", scrollTrigger: { scrub: true, once: false, start: "top bottom", end: "bottom top" } },
  },
};
// Phone mockups drift from the hero to a block of text while the copy beside them wipes in and out.
PRESETS.mobileWithText = {
  effect: (targets) => {
    const section = targets[0];
    const phone = qs('[dom2webgl="c:PhoneModel"]', section);
    const texts = qsa('[dom2webgl="c:TextReveal"]', section);
    const phoneRect = phone.getBoundingClientRect();
    const lastText = texts[texts.length - 1].getBoundingClientRect();

    for (const text of texts.slice(0, 2)) {
      text._glProps = { uniforms: { u_progress: 0 } };
      gsap.timeline({ scrollTrigger: { trigger: text, scrub: 0.5, start: "top bottom", end: "bottom top" }, defaults: { ease: "none" } })
        .to(text, { glProps: { uniforms: { u_progress: 1 } } })
        .to(text, { glProps: { uniforms: { u_progress: 0 } } });
    }
    phone._glProps = {
      "position.x": 0, "position.y": 0, "rotation.y": MathUtils.degToRad(30), "rotation.z": MathUtils.degToRad(10),
    };
    const tl = gsap.timeline({
      scrollTrigger: {
        scrub: 0.5, trigger: phone, endTrigger: texts[texts.length - 1], start: "center center-=15%", end: "center center",
      },
    })
      .to(phone, {
        duration: 1,
        glProps: {
          "position.x": lastText.right - phoneRect.left,
          "position.y": lastText.top - phoneRect.top - phoneRect.height / 2 + lastText.height / 2,
          "rotation.y": MathUtils.degToRad(-390),
          "rotation.z": MathUtils.degToRad(-10),
        },
      }, 0)
      .call(() => {
        const item = phone._webGLItem;
        if (!(item instanceof PhoneModelItem) || item.textures.length < 2 || !item.screen) return;
        const video = item.screen.material.map?.image;
        if (video instanceof HTMLVideoElement) video.pause();
        item.screen.material.map = item.textures[(tl.scrollTrigger?.direction ?? 0) > 0 ? 1 : 0].texture;
        const next = item.screen.material.map?.image;
        if (next instanceof HTMLVideoElement) next.play().catch(() => {});
      }, undefined, 0.4);
    return tl;
  },
  defaults: { ease: "none" },
};
for (const [name, preset] of Object.entries(PRESETS)) gsap.registerEffect({ name, ...preset });

const MIRRORED: Record<string, Exclude<keyof GlProps, "uniforms">> = { x: "position.x", y: "position.y", z: "position.z", rotationX: "rotation.x", rotationY: "rotation.y", rotationZ: "rotation.z" };

/**
 * Builds the scroll-triggered animations declared in the markup (`animate-from` / `animate-to`) and connects GSAP's
 * ScrollTrigger to the smoothed scroll position instead of the native one.
 */
export class Animator {
  scroll: SmoothScroll;
  tweens: { el: HTMLElement; tween: gsap.core.Animation }[];

  constructor(scroll: SmoothScroll) {
    this.scroll = scroll;
    this.tweens = [];
    const container = scroll.container;
    ScrollTrigger.scrollerProxy(container, {
      // Read-only on purpose. While measuring, ScrollTrigger steps the scroller through several positions and writes them
      // back; moving the real page along would leave it wherever that sequence ended. The page uses no pinning or scroll
      // tweens that need ScrollTrigger to move it, only the current position to be read.
      scrollTop() {
        return scroll.currentPos;
      },
      getBoundingClientRect: () => ({ top: 0, left: 0, width: innerWidth, height: innerHeight }),
      pinType: "transform",
    });
    ScrollTrigger.defaults({ scroller: container });
  }

  build(root: ParentNode) {
    for (const el of root.querySelectorAll<HTMLElement>("[animate-from], [animate-to]")) {
      const from = el.getAttribute("animate-from");
      const to = el.getAttribute("animate-to");
      if (!from && !to) continue;
      try {
        this.addTween(el, from, to);
      } catch (err) {
        console.warn("skipped animation", el, err instanceof Error ? err.message : err);
      }
    }
  }

  addTween(el: HTMLElement, fromSource: string | null, toSource: string | null) {
    const base: Vars = { ease: "none", duration: 1.5, scrollTrigger: { trigger: el, once: true } };
    let glProps: GlProps = { uniforms: {} };
    let from: Vars | null = fromSource ? (parseAttr(fromSource, mq) as Vars) : null;
    let to: Vars | null = toSource ? { ...base, ...(parseAttr(toSource, mq) as Vars) } : null;
    const rect = el.getBoundingClientRect();
    const isGl = el.hasAttribute("dom2webgl");

    if (from && isGl) ({ from, glProps } = this.mirror(from, rect));
    if (to && isGl) to = this.mirrorTo(to, rect);
    if (from && from.preset && !PRESETS[from.preset as string]) return; // not one of ours (e.g. mobileWithText, 5d)

    let targets: HTMLElement | HTMLCollection = el;
    if (to?.stagger || from?.stagger) targets = el.children;
    if (isGl && !el._glProps) el._glProps = glProps;
    if (isGl && el._glProps && !el._glProps.uniforms) el._glProps.uniforms = {};

    const trigger: ScrollTrigger.Vars = { ...(base.scrollTrigger as ScrollTrigger.Vars), ...((from?.scrollTrigger as ScrollTrigger.Vars | undefined) ?? {}) };
    if (from) delete from.scrollTrigger;

    let tween: gsap.core.Animation;
    if (from?.preset) {
      const name = from.preset as string;
      delete from.preset;
      const presetTrigger = PRESETS[name].defaults.scrollTrigger;
      if (presetTrigger) Object.assign(trigger, presetTrigger);
      from.scrollTrigger = trigger;
      tween = gsap.effects[name](isGl ? [el] : targets, from);
    } else if (from && to) {
      tween = gsap.fromTo(targets, from, Object.assign({ ...base, scrollTrigger: trigger }, to));
    } else if (from) {
      tween = gsap.from(targets, { ...base, ...from, scrollTrigger: trigger });
    } else {
      tween = gsap.to(targets, { ...base, ...to, scrollTrigger: trigger });
    }
    this.tweens.push({ el, tween });
  }

  // x/y/z/rotation* on a WebGL element animate both the DOM transform and its twin (glProps).
  mirror(from: Vars, rect: DOMRect): { from: Vars; glProps: GlProps } {
    const glProps: GlProps = { uniforms: {} };
    const fromGl: GlProps = {};
    from.glProps = fromGl;
    if (from.uniforms) {
      fromGl.uniforms = { ...from.uniforms };
      glProps.uniforms = { ...from.uniforms };
      delete from.uniforms;
    }
    for (const key in from) {
      if (!(key in MIRRORED)) continue;
      const value = this.mirroredValue(key, from[key], rect);
      fromGl[MIRRORED[key]] = value;
      glProps[MIRRORED[key]] = value;
    }
    return { from, glProps };
  }

  mirrorTo(to: Vars, rect: DOMRect): Vars {
    const toGl: GlProps = {};
    to.glProps = toGl;
    if (to.uniforms) { toGl.uniforms = { ...to.uniforms }; delete to.uniforms; }
    for (const key in to) if (key in MIRRORED) toGl[MIRRORED[key]] = this.mirroredValue(key, to[key], rect);
    return to;
  }

  mirroredValue(key: string, value: number | string, rect: DOMRect): number {
    if (typeof value === "string" && value.includes("%")) value = (key === "x" ? rect.width : rect.height) * parseFloat(value) * 0.01;
    return key.includes("rotation") ? MathUtils.degToRad(value as number) : (value as number);
  }

  /** Call once layout is final and again whenever it changes. */
  refresh() {
    ScrollTrigger.refresh();
  }

  /** Call every frame after the scroll position moved. */
  update() {
    ScrollTrigger.update();
  }

  dispose() {
    for (const { tween } of this.tweens) {
      tween.scrollTrigger?.kill(false);
      tween.kill();
    }
    this.tweens = [];
    ScrollTrigger.getAll().forEach((t) => t.kill());
    // ScrollTrigger remembers the scroll position and restores it on the next refresh, which would carry this page's
    // position over to whichever page opens next.
    ScrollTrigger.clearScrollMemory();
  }
}
