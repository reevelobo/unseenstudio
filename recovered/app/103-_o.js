// source: 3329.js lines 13178-13240
class _o {
    static get selector() {
      return ".js-grid-slider";
    }
    constructor(e) {
      To(this, "onRaf", () => {
        (this.smoothDragPos += 0.15 * (this.dragPos - this.smoothDragPos)),
          (this.smoothDragProgress += 0.15 * (this.dragProgress - this.smoothDragProgress));
        for (let e = 0; e < this.dom.items.length; e++) {
          const t = this.dom.items[e];
          l.ZP.set(t, { x: this.smoothDragPos, glProps: { "position.x": this.smoothDragPos } });
        }
        (this.dom.text.style.transform = `translate3d(0px, 0px, ${-200 * this.smoothDragProgress * 4}px)`),
          (this.dom.text.style.opacity = 1 - 5 * this.smoothDragProgress);
      }),
        To(this, "onDrag", ({ ox: e, px: t, x: i, event: o }) => {
          this.sliderEl.contains(o.target) &&
            (Math.abs(e - i) < 2 ||
              ((this.dragPos -= 1.5 * (t - i)),
              (this.dragPos = s.M8C.clamp(this.dragPos, this.maxDragPos, 0)),
              (this.dragProgress = this.dragPos / this.maxDragPos),
              (this.sliderEl.dataset.cursorProgress = this.dragProgress),
              n.emit("cursor:progress", this.dragProgress)));
        }),
        To(this, "onResize", () => {
          const { left: e } = this.dom.itemWrap.getBoundingClientRect();
          this.maxDragPos = -this.dom.itemWrap.scrollWidth - e + o.window.w - 50;
        }),
        (this.sliderEl = e),
        (this.dom = {
          text: this.sliderEl.querySelector(".js-grid-slider-text"),
          itemWrap: this.sliderEl.querySelector(".js-slider-items"),
          items: this.sliderEl.querySelectorAll(".js-slider-item"),
        }),
        (this.dragPos = 0),
        (this.smoothDragPos = 0),
        (this.dragProgress = 0),
        (this.smoothDragProgress = 0),
        o.AssetLoader.loaded.then(() => {
          this.build(), this.addEvents();
        });
    }
    build() {
      for (let e = 0; e < this.dom.items.length; e++)
        (this.dom.items[e]._originalZ = this.dom.items[e].dataset.z || 0),
          (this.dom.items[e]._glProps = {
            "position.x": 0,
            "position.z": this.dom.items[e]._originalZ,
            uniforms: { u_edgeFade: 1 },
          });
      this.onResize();
    }
    addEvents() {
      n.on(o.events.MOUSEDRAG, this.onDrag),
        n.on(o.events.RESIZE, this.onResize),
        o.RAFCollection.add(this.onRaf, 4);
    }
    destroy() {
      n.off(o.events.MOUSEDRAG, this.onDrag),
        n.off(o.events.RESIZE, this.onResize),
        o.RAFCollection.remove(this.onRaf);
    }
  }
