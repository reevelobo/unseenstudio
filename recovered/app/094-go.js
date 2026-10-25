// source: 3329.js lines 12398-12473
class go {
    constructor() {
      fo(this, "check", () => {
        if (!this.run) return;
        this.frames++;
        const e = performance.now();
        if (e >= this.prevTime + this.checkInterval) {
          const t = (1e3 * this.frames) / (e - this.prevTime);
          if (t > 1 && (this.avgFps.push(t), this.checkCount++, 5 === this.checkCount)) {
            this.run = !1;
            const e = Math.min(...this.avgFps),
              t = Math.max(...this.avgFps);
            for (let t = 0; t < this.avgFps.length; t++)
              if (this.avgFps[t] === e) {
                this.avgFps.splice(t, 1);
                break;
              }
            for (let e = 0; e < this.avgFps.length; e++)
              if (this.avgFps[e] === t) {
                this.avgFps.splice(e, 1);
                break;
              }
            const i = Math.ceil(this.avgFps.reduce((e, t) => e + t, 0) / this.avgFps.length);
            (this.avgFps = []),
              (o.gpuTier = this.tiers.filter((e) => i >= e).length),
              this.totalChecks++,
              requestAnimationFrame(() => {
                setTimeout(() => {
                  n.emit("FPSChecked", o.gpuTier);
                }, 0);
              }),
              o.gpuTier < this.totalCheckLimit &&
                this.totalChecks < this.totalCheckLimit &&
                this.enable();
          }
          (this.prevTime = e), (this.frames = 0);
        }
      }),
        fo(this, "onDocVisibilityChange", () => {
          this.run &&
            "visible" === document.visibilityState &&
            ((this.prevTime = performance.now()), (this.frames = 0));
        }),
        fo(this, "onResize", () => {
          this.run &&
            ((this.prevTime = performance.now()),
            (this.frames = 0),
            (this.checkCount = 0),
            (this.avgFps = []));
        }),
        (this.run = !1),
        (this.hasRun = !1),
        (this.checkInterval = 600),
        (this.frames = 0),
        (this.prevTime = 0),
        (this.checkCount = 0),
        (this.totalChecks = 0),
        (this.tiers = [15, 30, 45, 55]),
        (this.totalCheckLimit = 10),
        (o.gpuTier = this.tiers.length),
        (this.avgFps = []),
        o.urlParams.has("forcehq") ||
          (o.RAFCollection.add(this.check, 100),
          document.addEventListener("visibilitychange", this.onDocVisibilityChange),
          n.on(o.events.RESIZE, this.onResize),
          n.on("CheckFPS", () => {
            (this.avgFps = []), (this.totalChecks = 0), (this.hasRun = !0), this.enable();
          }));
    }
    enable() {
      (this.checkCount = 0), (this.run = !0);
    }
    disable() {
      this.run = !1;
    }
  }
