// source: 3329.js lines 243-503
class y {
    static get selector() {
      return ".js-btn:not(.js-manager-ignore)";
    }
    constructor(e) {
      n.bindAll(this),
        (this.dom = {
          el: e,
          btnInner: e.querySelector(".js-btn-inner"),
          btnContent: e.querySelector(".js-btn-content"),
          btnContentCloned: e.querySelector(".js-btn-content-cloned"),
          btnIcon: e.querySelector(".js-btn-icon"),
        }),
        (this.btnWidth = e.clientWidth),
        (this.btnHeight = e.clientHeight),
        (this.svgSettings = {
          width: "100%",
          height: "100%",
          strokeWidth: 2,
          rx: "1.3em",
          ry: "3em",
        }),
        (this.buttonType = e.dataset.btn),
        (this.togglecontent = e.dataset.togglecontent),
        this.build(),
        this.addEvents();
    }
    build() {
      this.buildSvgCanvas(),
        "border" === this.buttonType && this.buildBtnBorder(),
        "fill" === this.buttonType && this.buildBtnBg(),
        this.buildBtnFill(),
        this.cloneContent("cloned"),
        this.buildAnimateContentTl(),
        "border" === this.buttonType &&
          (this.buildRevealBorder(), this.buildMaskSections(), this.buildRevealBorderTl()),
        "none" !== this.togglecontent &&
          "border" === this.buttonType &&
          (this.buildselectableBtn(),
          this.dom.el === document.querySelector(".js-btn-selected") &&
            ((o.contentToggle.activeButton = this), this.setActiveButton()));
    }
    addEvents() {
      n.on("mouseenter", this.dom.el, this.mouseEvents),
        n.on("mouseleave", this.dom.el, this.mouseEvents),
        "none" === this.togglecontent ||
          "fill" === this.buttonType ||
          (this.dom.el.href && !this.dom.el.getAttribute("href").startsWith("#")) ||
          n.on("click", this.dom.el, this.click);
    }
    buildSvgCanvas() {
      this.canvas = (0, x.Wj)().addTo(this.dom.el).size(this.btnWidth, this.btnHeight);
    }
    buildBtnBorder() {
      this.btnBorder = this.canvas
        .rect(this.svgSettings.width, this.svgSettings.height)
        .attr({ fill: "none", stroke: "#000", class: "btn__border btn__rect", x: 1, y: 1 })
        .stroke({ width: this.svgSettings.strokeWidth })
        .radius(this.svgSettings.rx, this.svgSettings.ry);
    }
    buildBtnBg() {
      this.buildBtnBg = this.canvas
        .rect(this.svgSettings.width, this.svgSettings.height)
        .attr({ fill: "none", stroke: "#000", class: "btn__bg btn__rect", x: 1, y: 1 })
        .stroke({ width: this.svgSettings.strokeWidth })
        .radius(this.svgSettings.rx, this.svgSettings.ry);
    }
    buildBtnFill() {
      const e = this.canvas
          .rect(this.svgSettings.width, this.svgSettings.height)
          .attr({ fill: "#000", stroke: "#000", class: "btn__fill btn__rect", x: 1, y: 1 })
          .stroke({ width: this.svgSettings.strokeWidth })
          .radius(this.svgSettings.rx, this.svgSettings.ry),
        t = this.canvas
          .rect(this.svgSettings.width, this.svgSettings.height)
          .attr({ fill: "#000" }),
        i = this.canvas
          .rect(this.svgSettings.width, this.svgSettings.height)
          .attr({ fill: "#fff", stroke: "#fff", class: "btn__fill-mask js-btn-fill" })
          .stroke({ width: this.svgSettings.strokeWidth }),
        s = this.canvas.mask().add(t).add(i);
      if ((e.maskWith(s), "fill" === this.buttonType)) {
        const e = t.clone().attr({ fill: "#fff" }),
          s = i.clone().attr({ fill: "#000", stroke: "#000" }),
          o = this.canvas.mask().add(e).add(s);
        this.buildBtnBg.maskWith(o);
      }
      l.ZP.set(this.dom.el.querySelectorAll(".js-btn-fill"), { yPercent: 120 }, "<");
    }
    cloneContent(e) {
      const t = this.dom.btnContent.cloneNode(!0);
      this.dom.btnInner.append(t),
        t.classList.add("btn__content--" + e, "js-btn-content-" + e),
        t.classList.remove("js-btn-" + e);
      const i = t.querySelector(".btn__icon");
      t.querySelector(".btn__text").classList.add("btn__text--" + e),
        i && i.classList.add("btn__icon--" + e);
    }
    buildAnimateContentTl() {
      (this.contentTimeline = l.ZP.timeline({
        paused: !0,
        defaults: { ease: "expo.inOut", duration: 0.6 },
      })
        .to(this.dom.el.querySelector(".js-btn-content"), { y: "250%" }, "<")
        .to(this.dom.el.querySelector(".js-btn-content-cloned"), { y: 0, duration: 0.8 }, "<")),
        this.dom.el.querySelector(".js-btn-icon") &&
          this.contentTimeline
            .to(this.dom.el.querySelector(".js-btn-icon"), { x: "200%" }, "<")
            .to(
              this.dom.el.querySelector(".js-btn-content-cloned .btn__icon"),
              { x: 0, duration: 0.8 },
              "<",
            ),
        "fill" === this.buttonType &&
          this.contentTimeline.to(
            this.dom.el.querySelectorAll(".js-btn-fill"),
            { yPercent: 0 },
            "<",
          ),
        this.contentTimeline.call(
          () => {
            this.contentTimeline.reversed() || o.Audio.play({ key: "audio.hover" });
          },
          [],
          0.1,
        );
    }
    buildRevealBorder() {
      (this.borderSections = { borderRight: "", borderBottom: "", borderLeft: "" }),
        (this.btnBorderHover = this.canvas
          .rect(this.svgSettings.width, this.svgSettings.height)
          .attr({ fill: "none", stroke: "#000", class: "btn__border--hover btn__rect", x: 1, y: 1 })
          .stroke({ width: this.svgSettings.strokeWidth })
          .radius(this.svgSettings.rx, this.svgSettings.ry));
    }
    buildMaskSections() {
      const e = this.canvas
          .rect(this.svgSettings.width, this.svgSettings.height)
          .attr({ fill: "#fff" }),
        t = this.canvas
          .rect("0%", "0%")
          .attr({ x: "50%", y: "-6px", fill: "#000", class: "btn__clip-right js-right-reveal" }),
        i = this.canvas
          .rect("0%", "25%")
          .attr({ y: "84%", fill: "#000", class: "btn__clip-bottom js-bottom-reveal" }),
        s = this.canvas
          .rect("15%", "0%")
          .attr({ x: "0", y: "10%", fill: "#000", class: "btn__clip-left js-left-reveal" }),
        o = this.canvas.mask().add(e).add(t).add(i).add(s);
      this.btnBorder.maskWith(o);
      const n = e.clone().attr({ fill: "#000" }),
        r = t.clone().attr({ fill: "#fff" }),
        a = i.clone().attr({ fill: "#fff" }),
        l = s.clone().attr({ fill: "#fff" }),
        c = this.canvas.mask().add(n).add(r).add(a).add(l);
      this.btnBorderHover.maskWith(c);
    }
    buildRevealBorderTl() {
      this.borderTimeline = l.ZP.timeline({ paused: !0, defaults: { duration: 0.1 } })
        .set(this.dom.el.querySelectorAll(".js-right-reveal"), { height: "18%" })
        .to(this.dom.el.querySelectorAll(".js-right-reveal"), {
          width: "50%",
          ease: "expo.in",
          duration: 0.25,
        })
        .to(this.dom.el.querySelectorAll(".js-right-reveal"), {
          height: "100%",
          ease: "none",
          duration: 0.12,
        })
        .to(
          this.dom.el.querySelectorAll(".js-bottom-reveal"),
          { width: "100%", ease: "none", duration: 0.12 },
          "-=0.01",
        )
        .to(this.dom.el.querySelectorAll(".js-left-reveal"), { height: "100%", ease: "none" })
        .to(this.dom.el.querySelectorAll(".js-left-reveal"), {
          width: "51%",
          ease: "expo.out",
          duration: 0.25,
        });
    }
    buildselectableBtn() {
      this.cloneContent("select"),
        (this.selectTimeline = l.ZP.timeline({
          paused: !0,
          defaults: { ease: "expo.inOut", duration: 0.6 },
        })
          .to(
            this.dom.el.querySelector(".js-btn-content-cloned"),
            {
              y: "250%",
              onComplete: () => {
                l.ZP.set(this.dom.el.querySelector(".js-btn-content-cloned"), {
                  y: "-120%",
                  opacity: 0,
                });
              },
              onReverseComplete: () => {
                l.ZP.set(this.dom.el.querySelector(".js-btn-content-cloned"), {
                  y: "-120%",
                  opacity: 1,
                });
              },
            },
            "<",
          )
          .to(this.dom.el.querySelector(".js-btn-content-select"), { y: 0, duration: 0.8 }, "<")),
        this.dom.btnIcon &&
          this.selectTimeline
            .to(this.dom.el.querySelector(".js-btn-content-cloned .btn__icon"), { x: "200%" }, "<")
            .to(
              this.dom.el.querySelector(".js-btn-content-select .btn__icon"),
              { x: 0, duration: 0.8 },
              "<",
            ),
        this.selectTimeline.to(this.dom.el.querySelectorAll(".js-btn-fill"), { yPercent: 0 }, "<");
    }
    mouseEvents(e) {
      (o.contentToggle && e.target === o.contentToggle.activeButton.dom.el) ||
        ("mouseenter" === e.type
          ? (this.contentTimeline.play(),
            "border" === this.buttonType && this.borderTimeline.play())
          : "mouseleave" === e.type &&
            (this.contentTimeline.reverse(),
            "border" === this.buttonType && this.borderTimeline.reverse()));
    }
    click(e) {
      e.preventDefault(),
        o.contentToggle.sectionTl[0].isActive() ||
          o.contentToggle.sectionTl[1].isActive() ||
          this.setActiveButton(e);
    }
    setActiveButton(e) {
      if (!e)
        return (
          setTimeout(() => {
            this.contentTimeline.progress(1),
              this.borderTimeline.progress(1),
              this.selectTimeline.progress(1);
          }, 1),
          void o.contentToggle.updateContent(e)
        );
      o.contentToggle.activeButton &&
        this.dom.el !== o.contentToggle.activeButton.dom.el &&
        (this.borderTimeline.play(),
        this.selectTimeline.play(),
        this.contentTimeline.play(),
        o.contentToggle.activeButton.borderTimeline.reverse(),
        o.contentToggle.activeButton.selectTimeline.reverse(),
        o.contentToggle.activeButton.contentTimeline.reverse()),
        o.contentToggle &&
          ((o.contentToggle.activeButton = this), o.contentToggle.updateContent(e));
    }
    destroy() {
      this.canvas.clear(),
        n.off("mouseenter", this.dom.el, this.mouseEvents),
        n.off("mouseleave", this.dom.el, this.mouseEvents),
        n.off("click", this.dom.el, this.click);
    }
  }
