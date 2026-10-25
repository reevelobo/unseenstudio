// source: 3329.js lines 6900-6997
class Gi {
    constructor() {
      n.bindAll(this);
      const e = document.querySelector(".js-navigation");
      (this.dom = {
        nav: e,
        inner: e.querySelector(".js-nav-inner"),
        items: e.querySelectorAll(".js-nav-item"),
        iconInner: e.querySelectorAll(".js-menu-icon-circle"),
        text: e.querySelectorAll(".js-nav-item-text"),
        hoverText: e.querySelectorAll(".js-nav-item-hover-text"),
      }),
        (this.navItems = [...document.querySelectorAll(".js-nav-item")]),
        (this.navItemTl = []),
        (this.hidden = !1),
        (this.navInnerWidth = this.dom.inner.offsetWidth),
        this.build();
    }
    build() {
      this.splitText(), this.navItemsTimeline(), this.addEvents();
    }
    addEvents() {
      n.on("mouseenter", this.dom.items, this.mouseEvents),
        n.on("mouseleave", this.dom.items, this.mouseEvents);
    }
    splitText() {
      (this.splitNavItemText = new zi(this.dom.text, {
        type: "chars",
        charsClass: "js-nav-item-chars",
      })),
        (this.splitNavItemHoverText = new zi(this.dom.hoverText, {
          type: "chars",
          charsClass: "js-nav-item-hover-chars",
        })),
        l.ZP.set(".js-nav-item-hover-chars", {
          yPercent: 150,
          onComplete: () => {
            document
              .querySelectorAll(".nav-item__text--hover")
              .forEach((e) => (e.style.opacity = 1));
          },
        });
    }
    handleScroll(e) {
      o.mq.sm.matches && (e > 0 ? this.hideNavItems() : this.showNavItems());
    }
    navItemsTimeline() {
      (this.navItemsTl = l.ZP.timeline({ paused: !0, defaults: { ease: "expo.inOut" } })),
        this.navItemsTl
          .to(this.dom.items, {
            x: this.navInnerWidth,
            ease: "expo.in",
            stagger: -0.04,
            duration: 0.8,
          })
          .to(this.dom.iconInner[0], { x: 9, ease: "expo.inOut", duration: 0.6 }, "<0.2")
          .to(this.dom.iconInner[1], { x: -9, ease: "expo.inOut", duration: 0.6 }, "<")
          .set(this.dom.inner, { autoAlpha: 0 });
    }
    hideNavItems() {
      this.hidden || ((this.hidden = !0), this.navItemsTl.play());
    }
    showNavItems() {
      this.hidden && ((this.hidden = !1), this.navItemsTl.reverse());
    }
    onResize() {
      o.mq.sm.matches && (this.isClosed ? this.hideNavItems() : this.showNavItems());
    }
    mouseEvents(e) {
      const t = e.target;
      (this.tl = this.navItemTl[this.navItems.indexOf(t)]),
        "mouseenter" === e.type
          ? l.ZP.timeline({ defaults: { ease: "circ.inOut" } })
              .to(t.querySelectorAll(".js-nav-item-chars"), {
                yPercent: -120,
                stagger: { each: 0.014 },
              })
              .to(
                t.querySelectorAll(".js-nav-item-hover-chars"),
                { yPercent: 0, stagger: { each: 0.014 } },
                "<0.014",
              )
          : "mouseleave" === e.type &&
            l.ZP.timeline({ defaults: { ease: "circ.inOut" } })
              .to(t.querySelectorAll(".js-nav-item-chars"), {
                yPercent: 0,
                stagger: { each: 0.014 },
              })
              .to(
                t.querySelectorAll(".js-nav-item-hover-chars"),
                { yPercent: 150, stagger: { each: 0.014 } },
                "<0.014",
              );
    }
    destroy() {
      this.showNavItems();
    }
  }
