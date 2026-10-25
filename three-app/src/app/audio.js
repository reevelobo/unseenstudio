import gsap from "gsap";
import { Howl, Howler } from "howler";

// Start and length (ms) of every sound in the single audio sprite; the third value marks a loop.
const SPRITE = {
  backing: [0, 30747.16553287982, true],
  click: [31200, 500],
  contact_swoosh: [32400, 4500],
  hover: [37600, 500],
  menu_close: [38800, 1000],
  menu_swoosh: [40000, 1071.020408163264],
  navlinks_hover: [42200, 1567.3469387755076],
  new_water_projects: [44400, 2500],
  ratchet: [47600, 61.609977324259546],
  world_static: [48800, 5294.8526077097495],
  "world-intro": [55000, 12800],
  "world-loop": [68200, 12800, true],
};

const nameOf = (key) => key.split(".")[1];

/**
 * Sound for the site: one Howler sprite, played by key ("audio.hover"), with fades, playback-speed glides and a low-pass
 * filter on the music. Muted until the visitor chooses to enter with sound.
 */
export class SiteAudio {
  constructor() {
    this.muted = true; // applied to Howler once it exists: even Howler.mute() creates the AudioContext, before any gesture
    this.active = {};
    // Safari 15 on macOS Catalina has broken Web Audio sprites, so the original falls back to HTML5 audio there.
    const ua = navigator.userAgent;
    this.html5 = /Mac OS X 10_15/.test(ua) && ua.includes("Safari") && !ua.includes("Chrome") && /Version\/15/.test(ua);
    // Web Audio may only start after a user gesture, so the sprite is created on the first one (the Enter click) rather
    // than at page load, where the browser would log an "AudioContext was not allowed to start" warning.
    this.howl = null;
    this.ready = new Promise((resolve) => {
      const create = () => {
        removeEventListener("pointerdown", create, true);
        removeEventListener("keydown", create, true);
        removeEventListener("touchend", create, true);
        removeEventListener("click", create, true);
        this.howl = new Howl({
          src: ["/audio/audio.webm", "/audio/audio.mp3"],
          sprite: SPRITE,
          html5: this.html5,
          onload: resolve,
          onloaderror: (id, error) => { console.error("audio failed to load", error); resolve(); },
        });
        Howler.mute(this.muted || document.hidden);
      };
      for (const type of ["pointerdown", "keydown", "touchend", "click"]) addEventListener(type, create, true);
    });
    this.bindDom();
    document.addEventListener("visibilitychange", () => {
      if (!this.howl) return;
      if (document.hidden) Howler.mute(true);
      else if (!this.muted) Howler.mute(false);
    });
  }

  // Elements opt in with data-audio-enter / -leave / -click, as in the original markup.
  bindDom() {
    const closest = (e, attr) => e.target.closest?.(`[${attr}]`);
    const touch = () => document.body.classList.contains("is-touch");
    document.addEventListener("pointerover", (e) => {
      const el = closest(e, "data-audio-enter");
      if (el && !touch() && !el.contains(e.relatedTarget)) this.play({ key: el.dataset.audioEnter, isInteraction: true });
    });
    document.addEventListener("pointerout", (e) => {
      const el = closest(e, "data-audio-leave");
      if (el && !touch() && !el.contains(e.relatedTarget)) this.play({ key: el.dataset.audioLeave, isInteraction: true });
    });
    document.addEventListener("click", (e) => {
      const el = closest(e, "data-audio-click");
      if (el) this.play({ key: el.dataset.audioClick, isInteraction: true });
    });
  }

  play({ key, fade, volume, speed, isInteraction = false, callback }) {
    const name = nameOf(key);
    if (!SPRITE[name]) return console.error(`Sound not found - ${key}`);
    if (!this.howl) return; // nobody has interacted yet: there is nothing to hear
    const loops = !!SPRITE[name][2];
    if (!(loops && this.active[key])) this.active[key] = this.howl.play(name);
    const id = this.active[key];
    if (id !== undefined) {
      if (fade) this.howl.fade(fade.from, fade.to, fade.duration * 1000, id);
      if (volume) this.howl.volume(volume, id);
      if (speed && !this.html5) this.howl.rate(speed, id);
    }
    if (isInteraction && !loops) delete this.active[key];
    if (!isInteraction) {
      this.howl.once("stop", () => { delete this.active[key]; }, id);
      if (!loops) this.howl.once("end", () => { delete this.active[key]; callback?.(); }, id);
    }
  }

  isPlaying(key) {
    return !!this.active[key];
  }

  /** Glides a playing sound's speed to `target` over `ms`. */
  lerpSpeed(key, target, ms) {
    const id = this.active[key];
    if (id === undefined || this.html5) return;
    const state = { rate: this.howl.rate(id) };
    gsap.to(state, { rate: target, duration: ms / 1000, ease: "none", onUpdate: () => this.howl.rate(state.rate, id) });
  }

  /** Sweeps a biquad filter on a playing sound, e.g. the music low-passed to a muffle while browsing the projects. */
  filterTo({ key, type, duration, from = {}, to = {} }) {
    if (this.html5) return this.fadeToStop({ key, duration: 1 });
    const id = this.active[key];
    const sound = id !== undefined && this.howl._soundById(id);
    const source = sound?._node?.bufferSource;
    if (!source) return;
    const a = { frequency: 350, q: 1, gain: 0, detune: 0, ...from };
    const b = { frequency: 350, q: 1, gain: 0, detune: 0, ...to };
    const ctx = Howler.ctx;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = a.frequency;
    filter.Q.value = a.q;
    filter.gain.value = a.gain;
    filter.detune.value = a.detune;
    source.disconnect();
    sound.filter?.disconnect();
    source.connect(filter);
    filter.connect(sound._node);
    sound.filter = filter;
    const end = ctx.currentTime + duration / 1000;
    filter.frequency.exponentialRampToValueAtTime(b.frequency, end);
    if (a.detune !== b.detune) filter.detune.exponentialRampToValueAtTime(b.detune, end);
    if (a.q !== b.q) filter.Q.exponentialRampToValueAtTime(b.q, end);
  }

  fadeTo({ key, to, duration, callback }) {
    const id = this.active[key];
    if (id === undefined) return callback?.();
    this.howl.once("fade", () => callback?.(), id);
    this.howl.fade(this.howl.volume(id), to, duration * 1000, id);
  }

  fadeToStop({ key, to = 0, duration }) {
    this.fadeTo({ key, to, duration, callback: () => this.stop(key) });
  }

  stop(key) {
    const id = this.active[key];
    if (id === undefined) return;
    this.howl.stop(id);
    delete this.active[key];
  }

  muteAll(mute) {
    this.muted = mute;
    if (this.howl) Howler.mute(mute);
    dispatchEvent(new CustomEvent("audiomute", { detail: mute }));
  }
}

/** The round sound button: animated equaliser bars, a fill that floods when muted. Ported from the original. */
export class MuteButton {
  constructor(el, audio) {
    this.audio = audio;
    this.el = el;
    this.bg = el.querySelector(".js-mute-bg");
    this.icon = el.querySelectorAll(".js-mute-icon");
    this.lines = el.querySelectorAll(".js-sound-line");
    this.fill = el.querySelectorAll(".js-mute-fill");
    this.scales = [0.4, 0.3, 1, 0.8, 0.6];
    this.build();
    el.addEventListener("pointerenter", () => this.onEnter());
    el.addEventListener("pointerleave", () => this.onLeave());
    el.addEventListener("click", () => this.toggle());
    addEventListener("audiomute", (e) => this.onMuteChange(e.detail));
    this.onMuteChange(audio.muted, true);
  }

  build() {
    gsap.set(this.lines, { transformOrigin: "50% 100%" });
    this.animateTL = gsap.timeline({ repeat: -1, repeatRefresh: true, yoyo: true, paused: true });
    this.lines.forEach((line) => this.animateTL.to(line, { scaleY: "random(0.1, 0.95, 0.05)", duration: 0.45, ease: "none" }, "<"));
    this.resetTL = gsap.timeline({ paused: true });
    this.lines.forEach((line, i) => this.resetTL.to(line, { scaleY: this.scales[i], duration: 0.5, ease: "none" }, "<"));
    this.muteTL = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 0.3 }, onStart: () => this.animateTL.pause() })
      .to(this.icon, { scaleY: 0.15 })
      .to(this.fill, { scale: 1.05, duration: 0.7 }, "<")
      .to(this.lines, { scaleY: 1, stroke: "#fff" }, "<0.05");
    this.unmuteTL = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut", duration: 0.5 }, onComplete: () => this.animateTL.invalidate().restart() })
      .to(this.fill, { scale: 0 })
      .to(this.lines, { stroke: "#000" }, "<")
      .to(this.icon, { scaleY: 1, onStart: () => this.resetTL.invalidate().restart() }, "<");
    this.resetTL.play();
  }

  onEnter() {
    if (this.audio.muted) return;
    this.animateTL.play();
    gsap.timeline().to(this.bg, { scale: 1.15, duration: 0.25, ease: "none" }).to(this.bg, { scale: 1, duration: 0.25, ease: "none" }, "<0.15");
  }

  onLeave() {
    if (this.audio.muted) return;
    this.animateTL.pause();
    this.resetTL.invalidate().restart();
  }

  toggle() {
    this.toggleTL?.kill();
    this.toggleTL = gsap.timeline({ defaults: { ease: "none", duration: 0.1 } });
    if (this.audio.muted) {
      this.toggleTL.to([this.fill, this.bg], { scale: 0.9 }).to([this.fill, this.bg], { scale: 1.05, onComplete: () => this.audio.muteAll(false) });
    } else {
      this.audio.muteAll(true);
      this.toggleTL.to(this.bg, { scale: 0.9 }).to(this.bg, { scale: 1 });
    }
  }

  onMuteChange(muted, initial = false) {
    if (muted) { this.unmuteTL.pause(); initial ? this.muteTL.progress(1) : this.muteTL.restart(); }
    else { this.muteTL.pause(); this.unmuteTL.restart(); }
  }
}
