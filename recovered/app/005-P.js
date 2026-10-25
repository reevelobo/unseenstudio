// source: 3329.js lines 512-774
class P {
    constructor() {
      w(this, "onAssetsProgress", ({ percent: e }) => {
        this.percent !== e &&
          ((this.percent = e),
          l.ZP.set(this.dom.progress, { y: 100 - this.percent + "%" }),
          l.ZP.set(this.dom.progressInner, { y: -(100 - this.percent) + "%" }));
      }),
        w(this, "onAssetsLoaded", () => {
          this.onAssetsProgress({ percent: 100 }),
            o.isTouch || this.buildEyes(),
            l.ZP.to(this.dom.loaderBox, {
              onComplete: this.showEyes,
              duration: 0.5,
              scale: 0,
              autoAlpha: 0,
              ease: "power2.out",
              delay: 0.5,
            }),
            l.ZP.to(this.enterButton.dom.el, {
              duration: 0.5,
              autoAlpha: 1,
              ease: "power2.inOut",
              delay: 0.5,
            }),
            l.ZP.to(this.enterNoAudioButton, {
              duration: 0.5,
              autoAlpha: 1,
              ease: "power2.inOut",
              delay: 0.5,
            }),
            o.urlParams.has("skiploader") && this.hide();
        }),
        w(this, "buildEyes", () => {
          this.createEyelidTl(),
            this.getBtnCenter(),
            n.on("mouseenter", this.enterButton.dom.el, this.eyesMouseEnter),
            n.on("mouseleave", this.enterButton.dom.el, this.eyesMouseLeave),
            n.on(o.events.RESIZE, this.onResize),
            n.on(o.events.MOUSEMOVE, this.onPointerMove),
            o.RAFCollection.add(this.onRAF, 3);
        }),
        w(this, "showEyes", () => {
          this.openEyes(),
            l.ZP.to(this.eyes.el, {
              display: "block",
              scale: 1,
              duration: 1,
              ease: v.tQ.easeOut.config(0.5, 0.4),
              onComplete: () => {
                this.getEyesCenter(),
                  o.isTouch &&
                    window.setTimeout(() => {
                      this.animateEyes();
                    }, 200);
              },
            });
        }),
        w(this, "createEyelidTl", () => {
          this.eyelidTl = l.ZP.timeline({ paused: !0 })
            .to(this.eyes.leftTop, { yPercent: -59 }, 0)
            .to(this.eyes.leftBottom, { yPercent: 43 }, 0)
            .to(this.eyes.rightTop, { yPercent: -59 }, 0)
            .to(this.eyes.rightBottom, { yPercent: 67 }, 0);
        }),
        w(this, "getEyesCenter", () => {
          const e = this.eyes.el.getBoundingClientRect();
          this.eyesCenterY = e.top + e.height / 2;
          (this.maxMovementX = e.width / 15),
            (this.maxMovementY = (e.width / o.window.w) * 65),
            (this.eyesMin = -this.eyesCenterY / o.window.h),
            (this.eyesMax = (o.window.h - this.eyesCenterY) / o.window.h);
        }),
        w(this, "getBtnCenter", () => {
          (this.btnRect = this.enterButton.dom.el.getBoundingClientRect()),
            (this.btnCenterX = this.btnRect.left + this.btnRect.width / 2),
            (this.btnCenterY = this.btnRect.top + this.btnRect.height / 2),
            (this.btnMin = -this.btnCenterY / o.window.h),
            (this.btnMax = (o.window.h - this.btnCenterY) / o.window.h);
        }),
        w(this, "bringToTop", (e) => {
          for (let t = 0; t < e.length; t++) e[t].parentNode.appendChild(e[t]);
        }),
        w(this, "eyesMouseEnter", () => {
          window.clearTimeout(this.timeout),
            this.bringToTop(this.eyes.heart),
            l.ZP.timeline({ defaults: { transformOrigin: "center center", duration: 0.3 } })
              .to(this.eyes.normal, { scale: 0.2 })
              .to(this.eyes.heart, { scale: 1, ease: v.tQ.easeOut.config(0.5, 0.3) }, 0.1);
        }),
        w(this, "eyesMouseLeave", () => {
          this.timeout = window.setTimeout(() => {
            this.bringToTop(this.eyes.normal),
              l.ZP.timeline({ defaults: { transformOrigin: "center center", duration: 0.3 } })
                .to(this.eyes.heart, { scale: 0, duration: 0.2 })
                .to(this.eyes.normal, { scale: 1 }, 0);
          }, 200);
        }),
        w(this, "onResize", () => {
          this.getEyesCenter(), this.getBtnCenter();
        }),
        w(this, "onPointerMove", () => {
          (this.mouse.x = ((o.mouse.x - this.btnCenterX) / o.window.w) * 2),
            (this.mouse.y = ((o.mouse.y - this.btnCenterY) / o.window.h) * 2),
            o.mouse.y < this.btnCenterY
              ? (this.mouse.y *= -0.5 / this.btnMin)
              : (this.mouse.y *= 0.5 / this.btnMax),
            (this.eyes.y = ((o.mouse.y - this.eyesCenterY) / o.window.h) * 2),
            o.mouse.y < this.eyesCenterY
              ? (this.eyes.y *= -0.5 / this.eyesMin)
              : (this.eyes.y *= 1.2 / this.eyesMax);
        }),
        w(this, "onRAF", () => {
          const e = Math.min(this.eyes.y || 0, 3);
          (this.current.x = l.ZP.utils.interpolate(this.current.x, this.mouse.x, 0.1)),
            (this.current.y = l.ZP.utils.interpolate(this.current.y, e, 0.1));
          const t = Math.sqrt(Math.pow(this.mouse.x, 2) + Math.pow(this.mouse.y, 2));
          (this.currentDist = l.ZP.utils.interpolate(this.currentDist, t, 0.09)),
            this.eyelidTl.progress(1 - v.Yv.easeOut(l.ZP.utils.clamp(0, 1, this.currentDist))),
            (this.eyes.left.style.transform = `translate3d(${this.current.x * this.maxMovementX}px, ${this.current.y * this.maxMovementY}px, 0)`),
            (this.eyes.right.style.transform = `translate3d(${this.current.x * this.maxMovementX}px, ${this.current.y * this.maxMovementY}px, 0)`);
        }),
        w(this, "onEnterButtonClick", () => {
          o.Audio.muteAll(!1), this.hide();
        }),
        w(this, "onEnterNoAudioButtonClick", () => {
          o.Audio.muteAll(!0), this.hide();
        }),
        (this.dom = {
          loader: f(".js-loader"),
          loaderBox: p(".js-loader-box"),
          progress: f(".js-loader-progress"),
          progressInner: f(".js-loader-progress-inner"),
        }),
        (this.eyes = {
          el: f(".js-eyes"),
          left: f(".js-eyes-left"),
          right: f(".js-eyes-right"),
          leftTop: f(".js-eyes-eyelid-left-top"),
          leftBottom: f(".js-eyes-eyelid-left-bottom"),
          rightTop: f(".js-eyes-eyelid-right-top"),
          rightBottom: f(".js-eyes-eyelid-right-bottom"),
          normal: p(".js-eyes-normal"),
          heart: p(".js-eyes-heart"),
        }),
        (this.enterButton = new y(document.querySelector(".js-enter-btn"))),
        (this.enterNoAudioButton = document.querySelector(".js-enter-no-audio-btn")),
        (this.hidden = !1),
        (this.percent = 0),
        (this.throttledProgressFunc = this.throttle(this.onAssetsProgress, 150)),
        n.on("AssetsProgress", this.throttledProgressFunc),
        n.on("AssetLoader:afterResolve", this.onAssetsLoaded),
        n.on("click", this.enterButton.dom.el, this.onEnterButtonClick),
        n.on("click", this.enterNoAudioButton, this.onEnterNoAudioButtonClick),
        (this.hiddenPromise = new Promise((e) => {
          this.hiddenResolve = e;
        })),
        (this.current = { x: 0, y: 0 }),
        (this.mouse = { x: 0, y: 0 }),
        (this.currentDist = 0),
        l.ZP.set(this.eyes.heart, { transformOrigin: "center center", scale: 0 });
    }
    show() {
      return new Promise((e) => {
        l.ZP.timeline({ defaults: { ease: "expo.inOut" }, onComplete: e })
          .set(this.dom.progressInner, { autoAlpha: 1, scale: 1 }, 0)
          .to(this.dom.loader, { duration: 1, autoAlpha: 1 }, 0);
      });
    }
    hide(e = 0) {
      return (
        this.removeEvents(),
        (this.hidden = !0),
        l.ZP.timeline({ delay: e, defaults: { ease: "expo.inOut" } })
          .to(
            this.eyes.el,
            {
              opacity: 0,
              duration: 0.5,
              onComplete: () => {
                this.eyes.el.style.display = "none";
              },
            },
            0,
          )
          .to(this.dom.loader, { duration: 1, autoAlpha: 0 }, 0)
          .to(this.dom.progressInner, { duration: 0.8, autoAlpha: 0 }, 0)
          .to(this.dom.progressInner, { duration: 1.1, scale: 1.8 }, 0)
          .set(this.enterButton.dom.el, { autoAlpha: 0 })
          .set(this.enterNoAudioButton, { autoAlpha: 0 })
          .set(this.dom.loaderBox, { autoAlpha: 1, scale: 1 })
          .call(
            () => {
              this.hiddenResolve();
            },
            null,
            0.3,
          ),
        this.hiddenPromise
      );
    }
    openEyes() {
      l.ZP.timeline({ defaults: { duration: 0.5, ease: "power3.out" } })
        .to(this.eyes.leftTop, { yPercent: -59 }, 0)
        .to(this.eyes.leftBottom, { yPercent: 43 }, 0)
        .to(this.eyes.rightTop, { yPercent: -59 }, 0)
        .to(this.eyes.rightBottom, { yPercent: 67 }, 0);
    }
    animateEyes() {
      l.ZP.timeline({
        defaults: { duration: 0.5, ease: "power3.out" },
        onComplete: () => {
          window.setTimeout(() => {
            this.animateEyes();
          }, 3e3);
        },
      })
        .to(this.eyes.left, { y: this.maxMovementY }, 0)
        .to(this.eyes.right, { y: this.maxMovementY }, 0)
        .addLabel("center", "+=0.5")
        .to(this.eyes.left, { y: 0 }, "center")
        .to(this.eyes.right, { y: 0 }, "center")
        .addLabel("down", "+=1")
        .to(this.eyes.left, { y: this.maxMovementY }, "down")
        .to(this.eyes.right, { y: this.maxMovementY }, "down")
        .addLabel("center2", "+=0.6")
        .to(this.eyes.left, { y: 0 }, "center2")
        .to(this.eyes.right, { y: 0 }, "center2")
        .addLabel("sus", "+=0.6")
        .to(this.eyes.leftTop, { yPercent: 0 }, "sus")
        .to(this.eyes.leftBottom, { yPercent: 0 }, "sus")
        .to(this.eyes.rightTop, { yPercent: 0 }, "sus")
        .to(this.eyes.rightBottom, { yPercent: 0 }, "sus")
        .addLabel("open", "+=0.8")
        .to(this.eyes.leftTop, { yPercent: -59 }, "open")
        .to(this.eyes.leftBottom, { yPercent: 43 }, "open")
        .to(this.eyes.rightTop, { yPercent: -59 }, "open")
        .to(this.eyes.rightBottom, { yPercent: 67 }, "open");
    }
    throttle(e, t) {
      let i = !1;
      return function () {
        i ||
          (e.apply(this, arguments),
          (i = !0),
          setTimeout(function () {
            i = !1;
          }, t));
      };
    }
    removeEvents() {
      n.off("AssetsProgress", this.throttledProgressFunc),
        n.off("AssetLoader:afterResolve", this.onAssetsLoaded),
        n.off("click", this.enterButton.dom.el, this.onEnterButtonClick),
        n.off("click", this.enterNoAudioButton, this.onEnterNoAudioButtonClick),
        o.isTouch ||
          (n.off("mouseenter", this.enterButton.dom.el, this.eyesMouseEnter),
          n.off("mouseleave", this.enterButton.dom.el, this.eyesMouseLeave),
          n.off(o.events.RESIZE, this.onResize),
          n.off(o.events.MOUSEMOVE, this.onPointerMove),
          o.RAFCollection.remove(this.onRAF));
    }
  }
