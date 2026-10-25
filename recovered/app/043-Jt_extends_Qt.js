// source: 3329.js lines 5408-5494
class Jt extends Qt {
    constructor(e) {
      super(e),
        (this.domEl._glProps = { "position.x": 0, "position.y": 0 }),
        (this.initialLoad = !0),
        o.TextLoader.add(
          new Promise((e) => {
            this.resolve = e;
          }),
        );
    }
    build() {
      (this.item = new nt.xv()),
        Object.assign(this.item, {
          text: this.domEl.innerText,
          anchorX: "center",
          anchorY: "middle",
        }),
        (this.item.material.depthTest = !1),
        (this.item.material.renderOrder = 10),
        (this.item.material.defines.FOG = !0),
        this.add(this.item);
    }
    calcPixelScale() {}
    syncDomSize() {
      const e = window.getComputedStyle(this.domEl),
        t = this.domEl.getBoundingClientRect(),
        i = e.fontFamily.split(",")[0].replace(/"/g, "");
      var s;
      (this.fontSize = parseFloat(e.fontSize)),
        Object.assign(this.item, {
          font: o.Gl.webglFonts[i].url,
          fontSize: this.fontSize,
          letterSpacing: parseFloat(e.letterSpacing) / this.fontSize,
          maxWidth: t.width + 4,
          lineHeight: parseFloat(e.lineHeight) / this.fontSize,
          textAlign: e.textAlign,
          color: parseInt(
            "0x" +
              ((s = e.color),
              `#${s
                .match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/)
                .slice(1)
                .map((e) => parseInt(e, 10).toString(16).padStart(2, "0"))
                .join("")}`).replace("#", ""),
            16,
          ),
          sdfGlyphSize: o.Gl.webglFonts[i].sdfGlyphSize,
          clipRect: [0.6 * -t.width, 0.5 * -t.height, 0.6 * t.width, 0.5 * t.height],
        }),
        this.item.sync(() => {
          this.copyGlyphPositions(), this.initialLoad && ((this.initialLoad = !1), this.resolve());
        });
    }
    copyGlyphPositions() {
      this.glyphPositions = [];
      let e = 0;
      for (let t = 0; t < this.item.geometry.attributes.aTroikaGlyphBounds.count; t++)
        this.glyphPositions[t] = {
          minX: this.item.geometry.attributes.aTroikaGlyphBounds.array[e++],
          minY: this.item.geometry.attributes.aTroikaGlyphBounds.array[e++],
          maxX: this.item.geometry.attributes.aTroikaGlyphBounds.array[e++],
          maxY: this.item.geometry.attributes.aTroikaGlyphBounds.array[e++],
        };
    }
    updateGlyphPositions() {
      let e = 0;
      for (let t = 0; t < this.item.geometry.attributes.aTroikaGlyphBounds.count; t++)
        (this.item.geometry.attributes.aTroikaGlyphBounds.array[e++] = this.glyphPositions[t].minX),
          (this.item.geometry.attributes.aTroikaGlyphBounds.array[e++] =
            this.glyphPositions[t].minY),
          (this.item.geometry.attributes.aTroikaGlyphBounds.array[e++] =
            this.glyphPositions[t].maxX),
          (this.item.geometry.attributes.aTroikaGlyphBounds.array[e++] =
            this.glyphPositions[t].maxY);
      this.item.geometry.attributes.aTroikaGlyphBounds.needsUpdate = !0;
    }
    addToGlyphPositions(e = {}) {
      let t = 0;
      for (let i = 0; i < this.item.geometry.attributes.aTroikaGlyphBounds.count; i++)
        (this.item.geometry.attributes.aTroikaGlyphBounds.array[t++] += e.minX || 0),
          (this.item.geometry.attributes.aTroikaGlyphBounds.array[t++] += e.minY || 0),
          (this.item.geometry.attributes.aTroikaGlyphBounds.array[t++] += e.maxX || 0),
          (this.item.geometry.attributes.aTroikaGlyphBounds.array[t++] += e.maxY || 0);
      this.item.geometry.attributes.aTroikaGlyphBounds.needsUpdate = !0;
    }
  }
