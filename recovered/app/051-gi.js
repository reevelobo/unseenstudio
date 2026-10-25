// source: 3329.js lines 6399-6543
class gi {
    constructor() {
      fi(this, "onRaf", (e) => {
        (this.smoothScrollPos = o.ASScroll.currentPos), this.animateDomEls(e);
      }),
        fi(this, "onElIntersect", (e) => {
          !this.firstObservation && e.updateSize && ((e.updateSize = !1), this.updateDom2Webgl(e));
        }),
        fi(this, "onFirstObservation", (e) => {
          if (this.firstObservation) {
            this.firstObservation = !1;
            for (let t = 0; t < e.length; t++)
              this.webGLItems[e[t].params.webglEl].mapAnimateProps(),
                (this.webGLItems[e[t].params.webglEl].visible = !0),
                this.updateDom2Webgl(e[t]),
                (e[t].updateSize = !1);
          }
        }),
        fi(this, "onResize", () => {
          for (let e = 0; e < o.Dom2WebglObserver.els.length; e++)
            o.Dom2WebglObserver.unobserve(o.Dom2WebglObserver.els[e].el),
              this.webGLItems[o.Dom2WebglObserver.els[e].params.webglEl].syncDomSize(),
              o.Dom2WebglObserver.observe(o.Dom2WebglObserver.els[e].el);
          (this.firstObservation = !0),
            (o.Dom2WebglObserver.firstObservationFired = !0),
            this.updateAxis();
        }),
        (this.selector = "dom2webgl"),
        this.updateAxis(),
        (this.resourceTracker = new pi()),
        (this.components = hi),
        n.on(o.events.RESIZE, this.onResize),
        n.on("dom2webgl", this.onElIntersect),
        n.on("firstObservation", this.onFirstObservation),
        o.RAFCollection.add(this.onRaf, 3);
    }
    build() {
      this.els = [];
      const e = document.querySelectorAll(`[${this.selector}]`);
      (this.visibleEls = o.Dom2WebglObserver.visibleEls),
        (this.webGLItems = {}),
        (this.componentIds = {}),
        (this.firstObservation = !0);
      const t = e.length;
      for (let i = 0; i < t; i++) {
        let t;
        const s = e[i].attributes[this.selector].value,
          n = { el: e[i], updateSize: !0, params: {} };
        if (e[i] instanceof HTMLImageElement || e[i] instanceof HTMLVideoElement) {
          if (o.isTouch) {
            e[i].style.visibility = "visible";
            continue;
          }
          t = this.addImage(e[i]);
        } else {
          if (!s.includes("c:")) continue;
          {
            const e = s.substring(2);
            if (!this.components[e]) continue;
            t = this.addComponent(e, s, n);
          }
        }
        (n.params.webglEl = t),
          this.els.push(e[i]),
          e[i] instanceof HTMLVideoElement &&
            ((n.enter = () => {
              e[i].play();
            }),
            (n.leave = () => {
              e[i].pause();
            })),
          o.Dom2WebglObserver.els.push(n);
      }
    }
    addComponent(e, t, i) {
      const s = t + this.componentIdGen(e);
      return (
        (this.webGLItems[s] = new this.components[e]({
          name: s,
          domEl: i.el,
          assetType: "component",
          elObj: i,
        })),
        s
      );
    }
    componentIdGen(e) {
      return this.componentIds[e] || (this.componentIds[e] = 0), this.componentIds[e]++;
    }
    addImage(e) {
      const t = e.attributes.dom2webgl.value;
      return (this.webGLItems[t] = new mi({ name: t, domEl: e })), t;
    }
    enable() {
      for (const e in this.webGLItems)
        o.Dom2WebglObserver.observe(this.webGLItems[e].domEl),
          this.webGLItems[e].build && this.webGLItems[e].build(),
          this.resourceTracker.track(this.webGLItems[e]),
          this.webGLItems[e].calcPixelScale(),
          this.webGLItems[e].syncDomSize(),
          o.Gl.scene.add(this.webGLItems[e]);
    }
    animateDomEls(e) {
      for (const t in this.webGLItems) this.webGLItems[t].animate(this.smoothScrollPos, e);
    }
    updateDom2Webgl(e) {
      const t =
          e.el._glProps && e.el._glProps["position.x"]
            ? parseFloat(e.el._glProps["position.x"])
            : 0,
        i =
          e.el._glProps && e.el._glProps["position.y"]
            ? parseFloat(e.el._glProps["position.y"])
            : 0,
        s =
          -o.window.w / 2 +
          (e.bcr.x + e.bcr.width / 2) -
          t +
          (o.ASScroll.isHorizontal ? this.smoothScrollPos : 0),
        n =
          o.window.fullHeight / 2 -
          e.bcr.y -
          e.bcr.height / 2 +
          i -
          (o.ASScroll.isHorizontal ? 0 : this.smoothScrollPos);
      (this.webGLItems[e.params.webglEl].position.x = s),
        (this.webGLItems[e.params.webglEl].position.y = n),
        this.webGLItems[e.params.webglEl].originalPosition.copy(
          this.webGLItems[e.params.webglEl].position.clone(),
        );
    }
    updateAxis() {
      ([this.operator, this.axis] = o.ASScroll.isHorizontal ? ["+", "x"] : ["-", "y"]),
        (this.operations = {
          "+": (e, t, i) => e - t + (i || 0),
          "-": (e, t, i) => e + t - (i || 0),
        });
    }
    reset() {
      this.resourceTracker.dispose(),
        (this.els = []),
        (this.visibleEls = []),
        (this.webGLItems = {});
    }
  }
