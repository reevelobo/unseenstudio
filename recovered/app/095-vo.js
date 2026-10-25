// source: 3329.js lines 12474-12519
class vo {
    constructor() {
      (this.dom = {
        loader: f(".js-naked-loader"),
        loaderWrap: f(".js-naked-loader-wrap"),
        loaderBox: p(".js-naked-loader-box"),
        text: f(".js-naked-loader-text"),
      }),
        (this.dom.textSplit = new zi(".js-naked-loader-text > div", { type: "chars" }).chars);
    }
    show(e = "ffffff", t = !1, i = !1) {
      l.ZP.set([this.dom.loader, this.dom.loaderBox], { backgroundColor: "#" + e });
      const s = l.ZP.timeline({ defaults: { ease: "expo.inOut" } })
        .fromTo(this.dom.loader, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 })
        .fromTo(this.dom.loaderWrap, { scale: 0 }, { scale: t ? 0.5 : 1, duration: 0.8 }, "<")
        .call(
          () => {
            this.dom.loader.classList.add("loader--animate");
          },
          null,
          0.6,
        );
      if (t) {
        if (i) {
          const { x: e, y: t, width: s, height: o } = i.getBoundingClientRect();
          l.ZP.set(this.dom.text, { x: e + s / 2, y: t + o / 2 });
        }
        s.set(this.dom.text, { visibility: "visible" }, 0).fromTo(
          this.dom.textSplit,
          { y: "100%" },
          { y: "0%", stagger: 0.03, duration: 0.7, ease: "power3.inOut" },
          0,
        );
      }
      return s;
    }
    hide(e = !1) {
      const t = l.ZP.timeline({ defaults: { ease: "power4.out" } })
        .to(this.dom.loader, { autoAlpha: 0, duration: 0.8 })
        .to(this.dom.loaderWrap, { scale: 0, duration: 0.9 }, "<")
        .call(() => {
          this.dom.loader.classList.remove("loader--animate");
        }, null);
      return e && t.set(this.dom.text, { visibility: "hidden", x: 0, y: 0 }), t;
    }
  }
