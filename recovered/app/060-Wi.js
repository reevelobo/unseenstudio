// source: 3329.js lines 7443-7713
class Wi {
    constructor() {
      Bi(this, "updateProgress", (e) => {
        l.ZP.set(this.dom.progressRing, { strokeDashoffset: Math.round(2.44 * (100 - 100 * e)) }),
          e <= 0
            ? l.ZP.set(this.dom.progressRing, { opacity: 0 })
            : l.ZP.set(this.dom.progressRing, { opacity: 1 });
      }),
        Bi(this, "changeState", (e) => {
          const t = e.type,
            i = (e.currentTarget.dataset.cursor && e.currentTarget.dataset.cursor.split(" ")) || [
              "link",
            ];
          if (this.enabled)
            switch (t) {
              case "mouseenter":
                this[i[0] + "Enter"] && this[i[0] + "Enter"](e, i[1]);
                break;
              case "mouseleave":
                this[i[0] + "Leave"] && this[i[0] + "Leave"](e, i[1]);
                break;
              case "mousedown":
                this[i[0] + "Down"] && this[i[0] + "Down"](e, i[1]);
                break;
              case "mouseup":
                this[i[0] + "Up"] && this[i[0] + "Up"](e, i[1]);
            }
          this.currentState = "mouseleave" === t ? null : i[0];
        }),
        Bi(this, "hideEnter", () => {
          l.ZP.to(this.dom.wrap, { scale: 0, opacity: 0, ease: "expo.out", duration: 0.8 });
        }),
        Bi(this, "hideLeave", () => {
          l.ZP.to(this.dom.wrap, { scale: 1, opacity: 1, ease: "expo.out", duration: 0.8 });
        }),
        Bi(this, "navWrapperEnter", (e) => {
          (this.stopSqueeze = !0), (this.stopMouseMove = !0);
        }),
        Bi(this, "navWrapperLeave", () => {
          this.stopMouseMove = !1;
        }),
        Bi(this, "navItemEnter", (e) => {
          this.leaveNavItemTl && this.leaveNavItemTl.clear(),
            l.ZP.set(this.dom.circle, { rotate: 0, scale: 1 }),
            this.clickHoldPromptActive &&
              (l.ZP.to(this.dom.clickHoldPrompt, {
                scale: 0,
                opacity: 0,
                ease: "expo.out",
                duration: 0.8,
              }),
              l.ZP.to(this.dom.inner, { autoAlpha: 1, ease: "expo.out", duration: 0.8 })),
            this.enterNavItemTimeline(e);
        }),
        Bi(this, "navItemLeave", (e) => {
          this.enterNavItemTl && this.enterNavItemTl.clear(),
            (this.leaveNavItemTl = l.ZP.timeline().to(this.dom.circle, {
              width: "2.2rem",
              ease: "expo.out",
              duration: 0.2,
              onComplete: () => {
                (this.stopSqueeze = !1), l.ZP.set(this.dom.circle, { clearProps: "all" });
              },
            })),
            this.clickHoldPromptActive &&
              (l.ZP.to(this.dom.clickHoldPrompt, {
                scale: 1,
                opacity: 1,
                ease: "expo.out",
                duration: 0.8,
              }),
              l.ZP.to(this.dom.inner, { autoAlpha: 0, ease: "expo.out", duration: 0.8 }));
        }),
        Bi(this, "enterNavItemTimeline", (e) => {
          this.enterNavItemTl && this.enterNavItemTl.clear(),
            (this.linkPosition = e.target.getBoundingClientRect()),
            (this.width = e.target.offsetWidth),
            (this.height = e.target.offsetHeight),
            (this.enterNavItemTl = l.ZP.timeline()
              .to(this.mouse, {
                x: this.linkPosition.left + this.width / 2,
                y: this.linkPosition.top + this.height / 2,
                ease: "expo.out",
                duration: 0.2,
              })
              .to(
                this.dom.circle,
                { width: this.width + "px", ease: "expo.inOut", duration: 0.65 },
                "<",
              ));
        }),
        Bi(this, "mouseDown", () => {
          if (
            ((this.isMouseDown = !0),
            l.ZP.timeline().to(this.dom.inner, { scale: 0.8, duration: 0.2 }),
            "projects" !== o.Highway.properties.slug)
          )
            return;
          const e = this.clickHoldTl,
            t = this.isMouseDown;
          this.timeout = setTimeout(function () {
            t && e.play();
          }, 250);
        }),
        Bi(this, "mouseUp", () => {
          clearTimeout(this.timeout),
            (this.isMouseDown = !1),
            this.clickHoldTl.isActive()
              ? (this.reverseOnEnd = !0)
              : this.hasPlayed
                ? this.clickHoldTl.reverse()
                : l.ZP.timeline().to(this.dom.inner, { scale: 1, duration: 0.2 });
        }),
        Bi(this, "clickHoldTimeline", () => {
          (this.clickHoldTl = l.ZP.timeline({
            paused: !0,
            onComplete: () => {
              (this.hasPlayed = !0), this.reverseOnEnd && this.clickHoldTl.reverse();
            },
            onReverseComplete: () => {
              (this.hasPlayed = !1),
                (this.reverseOnEnd = !1),
                l.ZP.timeline().to(this.dom.inner, { scale: 1, duration: 0.2 });
            },
          })),
            this.clickHoldTl
              .to(this.dom.inner, { scale: 0, duration: 0.2 })
              .to(this.dom.hold.inner, { scale: 0.65, duration: 0.2, ease: "expo.out" }, "<0.05")
              .to(this.dom.hold.outer, { scale: 1, duration: 0.2, ease: "expo.out" }, "<0.05");
        }),
        Bi(this, "videoEnter", () => {
          this.videoCursorTl.play(),
            l.ZP.to(this.dom.progressWrap, { scale: 1, duration: 0.3, ease: "power1.inOut" });
        }),
        Bi(this, "videoLeave", () => {
          this.videoCursorTl.reverse(),
            l.ZP.to(this.dom.progressWrap, { scale: 0, duration: 0.3, ease: "power1.inOut" }),
            this.updateProgress(0);
        }),
        Bi(this, "dragEnter", (e) => {
          e.target.dataset.cursorProgress && this.updateProgress(e.target.dataset.cursorProgress),
            l.ZP.to(this.dom.drag, { scale: 1, duration: 0.3, ease: "power1.inOut" }),
            l.ZP.to(this.dom.progressWrap, { scale: 1, duration: 0.3, ease: "power1.inOut" });
        }),
        Bi(this, "dragLeave", () => {
          l.ZP.to(this.dom.drag, { scale: 0, duration: 0.3, ease: "power1.inOut" }),
            l.ZP.to(this.dom.progressWrap, { scale: 0, duration: 0.3, ease: "power1.inOut" }),
            this.updateProgress(0);
        }),
        Bi(this, "videoCursorTimeline", () => {
          l.ZP.set(
            [this.dom.video.outer, this.dom.video.icon, this.dom.video.play, this.dom.video.pause],
            { transformOrigin: "center", scale: 0 },
          ),
            (this.videoCursorTl = l.ZP.timeline({ paused: !0 }).to(
              [this.dom.video.outer, this.dom.video.icon],
              { scale: 1, duration: 0.3, ease: "power1.inOut", transformOrigin: "center" },
            ));
        }),
        Bi(this, "showClickHoldPrompt", () => {
          o.isTouch ||
            ((this.clickHoldPromptActive = !0),
            l.ZP.timeline()
              .to(this.dom.clickHoldPrompt, { autoAlpha: 1, duration: 0.5, ease: "expo.out" })
              .to(this.dom.inner, { autoAlpha: 0, duration: 0.2, ease: "expo.out" }, "<0.25"));
        }),
        Bi(this, "hideClickHoldPrompt", () => {
          o.isTouch ||
            ((this.clickHoldPromptActive = !1),
            l.ZP.timeline()
              .to(this.dom.clickHoldPrompt, { autoAlpha: 0, duration: 0.3, ease: "sine.out" })
              .to(this.dom.inner, { autoAlpha: 1, duration: 0.2, ease: "expo.out" }, "<"));
        });
      const e = document.querySelector(".js-cursor");
      o.isTouch
        ? e.remove()
        : (n.bindAll(this, ["onMouseMove", "onRaf"]),
          (this.dom = {
            el: e,
            wrap: e.querySelector(".js-cursor-wrap"),
            inner: e.querySelector(".js-cursor-inner"),
            circle: e.querySelector(".js-cursor-circle"),
            hold: {
              inner: e.querySelector(".js-cursor-hold-inner"),
              outer: e.querySelector(".js-cursor-hold-outer"),
            },
            video: {
              outer: e.querySelector(".js-cursor-video-outer"),
              play: e.querySelector(".js-cursor-video-play"),
              pause: e.querySelector(".js-cursor-video-pause"),
              icon: e.querySelector(".js-cursor-video-icon"),
            },
            drag: e.querySelector(".js-cursor-drag"),
            progressWrap: e.querySelector(".js-cursor-progress"),
            progressRing: e.querySelector(".js-cursor-progress-ring"),
            clickHoldPrompt: e.querySelector(".js-cursor-click-hold-prompt"),
            link: document.querySelector(".js-nav-item"),
          }),
          (this.enabled = !0),
          (this.isMouseDown = !1),
          (this.hasPlayed = !1),
          (this.reverseOnEnd = !1),
          (this.timeout = null),
          (this.stopMouseMove = !1),
          (this.stopSqueeze = !1),
          (this.clickHoldPromptActive = !1),
          (this.currentState = null),
          (this.selectors = "a, button, [data-cursor]"),
          (this.mouse = { x: -100, y: -100 }),
          (this.pos = { x: 0, y: 0 }),
          (this.speed = 0.2),
          this.clickHoldTimeline(),
          this.videoCursorTimeline(),
          this.addEvents());
    }
    disable() {
      o.isTouch ||
        ((this.enabled = !1),
        l.ZP.to(this.dom.el, { autoAlpha: 0, duration: 0.5 }),
        this.hideEnter(),
        this.dragLeave(),
        this.navWrapperLeave(),
        this.navItemLeave());
    }
    enable() {
      o.isTouch ||
        ((this.enabled = !0),
        l.ZP.to(this.dom.el, { autoAlpha: 1, duration: 0.5 }),
        ("navItem" !== this.currentState && "navWrapper" !== this.currentState) ||
          this.navWrapperEnter(),
        this.hideLeave());
    }
    addEvents() {
      n.on(o.events.MOUSEMOVE, this.onMouseMove),
        n.on(o.events.MOUSEDOWN, this.mouseDown),
        n.on(o.events.MOUSEUP, this.mouseUp),
        n.on(o.events.RAF, this.onRaf),
        n.delegate("mouseenter", this.selectors, this.changeState),
        n.delegate("mouseleave", this.selectors, this.changeState),
        n.delegate("mousedown", this.selectors, this.changeState),
        n.delegate("mouseup", this.selectors, this.changeState),
        n.on("cursor:progress", this.updateProgress);
    }
    getAngle(e, t) {
      return (180 * Math.atan2(t, e)) / Math.PI;
    }
    getSqueeze(e, t) {
      const i = Math.sqrt(Math.pow(e, 2) + Math.pow(t, 2));
      return Math.min(i / 200, 0.55);
    }
    onRaf() {
      if (!this.enabled) return;
      const e = Math.round(this.mouse.x - this.pos.x),
        t = Math.round(this.mouse.y - this.pos.y);
      (this.pos.x += e * this.speed), (this.pos.y += t * this.speed);
      const i = this.getAngle(e, t),
        s = this.getSqueeze(e, t),
        o = "translate3d(" + this.pos.x + "px ," + this.pos.y + "px, 0)";
      if (((this.dom.el.style.transform = o), this.stopSqueeze)) return;
      const n = "scale(" + (1 + s) + ", " + (1 - s) + ")",
        r = "rotate(" + i + "deg)";
      this.dom.circle.style.transform = r + n;
    }
    onMouseMove({ mousePos: e, event: t }) {
      this.stopMouseMove || ((this.mouse.x = t.clientX), (this.mouse.y = t.clientY));
    }
    reset() {
      this.currentState && this[this.currentState + "Leave"] && this[this.currentState + "Leave"](),
        (this.currentState = null);
    }
  }
