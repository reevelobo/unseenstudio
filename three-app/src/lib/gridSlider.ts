import gsap from "gsap";
import { MathUtils } from "three";
import { qs, qsa } from "./dom";

/**
 * The horizontally draggable image strip on project pages. Each image sits at its own depth (`data-z`); dragging slides
 * the strip (DOM transform and WebGL twin together) and pushes the section's text back and fades it out.
 */
export class GridSlider {
  el: HTMLElement;
  text: HTMLElement | null;
  itemWrap: HTMLElement;
  items: HTMLElement[];
  dragPos: number;
  smoothDragPos: number;
  dragProgress: number;
  smoothDragProgress: number;
  maxDragPos: number;
  pointer: { origin: number; last: number } | null;
  onDown: (e: PointerEvent) => void;
  onMove: (e: PointerEvent) => void;
  onUp: () => void;

  constructor(el: HTMLElement) {
    this.el = el;
    this.text = el.querySelector<HTMLElement>(".js-grid-slider-text");
    this.itemWrap = qs(".js-slider-items", el);
    this.items = qsa(".js-slider-item", el);
    this.dragPos = 0;
    this.smoothDragPos = 0;
    this.dragProgress = 0;
    this.smoothDragProgress = 0;
    this.maxDragPos = 0;
    this.pointer = null;

    for (const item of this.items) {
      item._originalZ = Number(item.dataset.z || 0);
      item._glProps = { "position.x": 0, "position.z": item._originalZ, uniforms: { u_edgeFade: 1 } };
    }

    this.onDown = (e) => { if (el.contains(e.target as Node)) this.pointer = { origin: e.clientX, last: e.clientX }; };
    this.onMove = (e) => {
      if (!this.pointer || !el.contains(e.target as Node)) return;
      if (Math.abs(this.pointer.origin - e.clientX) >= 2) {
        this.dragPos = MathUtils.clamp(this.dragPos - 1.5 * (this.pointer.last - e.clientX), this.maxDragPos, 0);
        this.dragProgress = this.maxDragPos ? this.dragPos / this.maxDragPos : 0;
      }
      this.pointer.last = e.clientX;
    };
    this.onUp = () => { this.pointer = null; };
    addEventListener("pointerdown", this.onDown);
    addEventListener("pointermove", this.onMove);
    addEventListener("pointerup", this.onUp);
    this.resize();
  }

  resize() {
    const { left } = this.itemWrap.getBoundingClientRect();
    this.maxDragPos = Math.min(0, -this.itemWrap.scrollWidth - left + innerWidth - 50);
  }

  update() {
    this.smoothDragPos += 0.15 * (this.dragPos - this.smoothDragPos);
    this.smoothDragProgress += 0.15 * (this.dragProgress - this.smoothDragProgress);
    for (const item of this.items) gsap.set(item, { x: this.smoothDragPos, glProps: { "position.x": this.smoothDragPos } });
    if (this.text) {
      this.text.style.transform = `translate3d(0px, 0px, ${-200 * this.smoothDragProgress * 4}px)`;
      this.text.style.opacity = String(1 - 5 * this.smoothDragProgress);
    }
  }

  dispose() {
    removeEventListener("pointerdown", this.onDown);
    removeEventListener("pointermove", this.onMove);
    removeEventListener("pointerup", this.onUp);
  }
}
