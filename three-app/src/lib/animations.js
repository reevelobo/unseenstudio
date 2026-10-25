import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MathUtils } from "three";
import { parseAttr } from "./attrs.js";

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
gsap.registerPlugin({
  name: "glProps",
  init(target, values) {
    for (const key in values) {
      if (typeof values[key] !== "object") this.add(target._glProps, key, target._glProps[key], values[key]);
      else for (const sub in values[key]) this.add(target._glProps[key], sub, target._glProps[key][sub], values[key][sub]);
    }
  },
});

// The site's reusable effects. Each receives the animated targets and the (already merged) vars.
const PRESETS = {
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
      t[0]._glProps.uniforms.u_progress = 0;
      return gsap.to(t[0], {
        glProps: { uniforms: { u_progress: 1 } },
        onComplete() { if (t[0]._webGLItem) t[0]._webGLItem.hidden = true; },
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
      if (mq.sm.matches) t[0]._glProps.uniforms.u_enableBend = true;
      t[0]._glProps.uniforms.u_progress = 0;
      return gsap.to(t[0], { glProps: { uniforms: { u_progress: 1.5 } }, ...vars }, 0);
    },
    defaults: { ease: "sine.out", scrollTrigger: { scrub: true, once: false, start: "top bottom", end: "bottom 70%" } },
  },
  // The picture inside its frame drifts and settles while the frame scrolls past.
  webglParallaxEffect: {
    extendTimeline: true,
    effect: (t, vars) => {
      delete vars.glProps;
      t[0]._glProps.uniforms.u_innerY = -0.2;
      t[0]._glProps.uniforms.u_innerScale = 1.2;
      return gsap.to(t[0], { glProps: { uniforms: { u_innerY: 0.1, u_innerScale: 1 } }, ...vars }, 0);
    },
    defaults: { ease: "none", scrollTrigger: { scrub: true, once: false, start: "top bottom", end: "bottom top" } },
  },
};
// Phone mockups drift from the hero to a block of text while the copy beside them wipes in and out.
PRESETS.mobileWithText = {
  effect: (targets) => {
    const section = targets[0];
    const phone = section.querySelector('[dom2webgl="c:PhoneModel"]');
    const texts = [...section.querySelectorAll('[dom2webgl="c:TextReveal"]')];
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
        if (!item || item.textures.length < 2) return;
        const video = item.screen.material.map.image;
        if (video instanceof HTMLVideoElement) video.pause();
        item.screen.material.map = item.textures[tl.scrollTrigger.direction > 0 ? 1 : 0].texture;
        const next = item.screen.material.map.image;
        if (next instanceof HTMLVideoElement) next.play().catch(() => {});
      }, null, 0.4);
    return tl;
  },
  defaults: { ease: "none" },
};
for (const [name, preset] of Object.entries(PRESETS)) gsap.registerEffect({ name, ...preset });

const MIRRORED = { x: "position.x", y: "position.y", z: "position.z", rotationX: "rotation.x", rotationY: "rotation.y", rotationZ: "rotation.z" };

/**
 * Builds the scroll-triggered animations declared in the markup (`animate-from` / `animate-to`) and connects GSAP's
 * ScrollTrigger to the smoothed scroll position instead of the native one.
 */
export class Animator {
  /** @param {import("./smoothScroll.js").SmoothScroll} scroll */
  constructor(scroll) {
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

  build(root) {
    for (const el of root.querySelectorAll("[animate-from], [animate-to]")) {
      const from = el.getAttribute("animate-from");
      const to = el.getAttribute("animate-to");
      if (!from && !to) continue;
      try {
        this.addTween(el, from, to);
      } catch (err) {
        console.warn("skipped animation", el, err.message);
      }
    }
  }

  addTween(el, fromSource, toSource) {
    const base = { ease: "none", duration: 1.5, scrollTrigger: { trigger: el, once: true } };
    let glProps = { uniforms: {} };
    let from = fromSource ? parseAttr(fromSource, mq) : false;
    let to = toSource ? { ...base, ...parseAttr(toSource, mq) } : false;
    const rect = el.getBoundingClientRect();
    const isGl = el.hasAttribute("dom2webgl");

    if (from && isGl) ({ from, glProps } = this.mirror(from, rect));
    if (to && isGl) to = this.mirrorTo(to, rect);
    if (from && from.preset && !PRESETS[from.preset]) return; // not one of ours (e.g. mobileWithText, 5d)

    let targets = el;
    if (to?.stagger || from?.stagger) targets = el.children;
    if (isGl && !el._glProps) el._glProps = glProps;
    if (isGl && el._glProps && !el._glProps.uniforms) el._glProps.uniforms = {};

    const trigger = { ...base.scrollTrigger, ...(from?.scrollTrigger ?? {}) };
    if (from) delete from.scrollTrigger;

    let tween;
    if (from?.preset) {
      const name = from.preset;
      delete from.preset;
      if (PRESETS[name].defaults.scrollTrigger) Object.assign(trigger, PRESETS[name].defaults.scrollTrigger);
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
  mirror(from, rect) {
    const glProps = { uniforms: {} };
    from.glProps = {};
    if (from.uniforms) {
      from.glProps.uniforms = { ...from.uniforms };
      glProps.uniforms = { ...from.uniforms };
      delete from.uniforms;
    }
    for (const key in from) {
      if (!(key in MIRRORED)) continue;
      const value = this.mirroredValue(key, from[key], rect);
      from.glProps[MIRRORED[key]] = value;
      glProps[MIRRORED[key]] = value;
    }
    return { from, glProps };
  }

  mirrorTo(to, rect) {
    to.glProps = {};
    if (to.uniforms) { to.glProps.uniforms = { ...to.uniforms }; delete to.uniforms; }
    for (const key in to) if (key in MIRRORED) to.glProps[MIRRORED[key]] = this.mirroredValue(key, to[key], rect);
    return to;
  }

  mirroredValue(key, value, rect) {
    if (typeof value === "string" && value.includes("%")) value = (key === "x" ? rect.width : rect.height) * parseFloat(value) * 0.01;
    return key.includes("rotation") ? MathUtils.degToRad(value) : value;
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
