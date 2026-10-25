// source: 3329.js lines 6998-7216
class Ui {
    constructor() {
      n.bindAll(this);
      const e = document.querySelector(".js-navigation"),
        t = document.querySelector(".js-menu");
      (this.dom = {
        nav: e,
        inner: e.querySelector(".js-nav-inner"),
        button: e.querySelector(".js-menu-toggle"),
        buttonBg: e.querySelector(".js-menu-toggle-bg"),
        buttonInnerBg: e.querySelector(".js-menu-toggle-inner-bg"),
        buttonInnerIcon: e.querySelector(".js-menu-toggle-inner-icon"),
        icon: e.querySelector(".js-menu-icon"),
        iconInner: e.querySelectorAll(".js-menu-icon-circle"),
        footerCr: document.querySelector(".js-footer-cr"),
        footerBtn: document.querySelector(".js-footer-cta"),
        menu: t,
        menuInner: t.querySelector(".js-menu-inner"),
        menuItem: t.querySelectorAll(".js-menu-item"),
        menuText: t.querySelectorAll(".js-menu-text"),
        menuHoverText: t.querySelectorAll(".js-menu-hover-text"),
        menuLinks: t.querySelectorAll(".js-menu-link"),
        socials: t.querySelectorAll(".js-social-links"),
        worldIcon: t.querySelector(".js-menu-world-icon"),
        underline: t.querySelectorAll(".js-active-underline"),
        menuWrapper: document.querySelector(".js-menu-wrapper"),
      }),
        (this.menuItems = [...document.querySelectorAll(".js-menu-item")]),
        (this.menuItemTl = []),
        (this.menuOpen = !1),
        (this.menuIsAnimating = !1),
        (this.menuWidth = "41rem"),
        (this.activeItem = !1),
        this.build();
    }
    build() {
      this.updateActiveItem(),
        this.splitText(),
        this.setElemsPosition(),
        this.buildMenuItemTimelines(),
        this.openMenuTL(),
        this.addEvents(),
        o.isTouch || this.menuToggleHoverTL();
    }
    addEvents() {
      n.on(o.events.RESIZE, this.onResize),
        n.on("click", [this.dom.button, this.dom.menuWrapper], this.handleToggle),
        n.on("click", this.dom.menuItem, this.clickItem),
        o.isTouch ||
          (n.on("mouseenter", this.dom.button, this.onMouseEnterMenuToggle),
          n.on("mouseleave", this.dom.button, this.onMouseLeaveMenuToggle),
          n.on("mouseenter", this.dom.menuItem, this.mouseEvents),
          n.on("mouseleave", this.dom.menuItem, this.mouseEvents));
    }
    splitText() {
      (this.splitMenuChars = new zi(this.dom.menuText, {
        type: "chars",
        charsClass: "js-menu-chars",
      })),
        (this.splitMenuHoverChars = new zi(this.dom.menuHoverText, {
          type: "chars",
          charsClass: "js-menu-hover-chars",
        }));
    }
    setElemsPosition() {
      for (let e = 0; e < this.dom.menuItem.length; e++) {
        const t = this.dom.menuItem[e].querySelectorAll(".js-menu-chars");
        l.ZP.set(t, { scaleX: 0, opacity: 0, x: (e) => e * (0.9 * e) + "px" }, "<");
      }
      l.ZP.set(this.dom.menuItem, { x: (e) => 10 * (e + 1) + "%" }),
        l.ZP.set(".js-menu-hover-chars", { scaleX: "0", opacity: 0 }),
        l.ZP.set(".js-menu-hover-text", { opacity: 1, x: "-10%" });
    }
    buildMenuItemTimelines() {
      for (let e = 0; e < this.menuItems.length; e++) {
        const t = this.menuItems[e],
          i = t.querySelectorAll(".js-menu-chars"),
          s = t.querySelectorAll(".js-menu-hover-chars"),
          o = t.querySelector(".js-menu-hover-text"),
          n = t.querySelector(".js-menu-number"),
          r = t.querySelector(".js-menu-world-icon"),
          a = l.ZP.timeline({ paused: !0, defaults: { ease: "expo.inOut", duration: 0.8 } });
        a
          .to(i, { scaleX: 0, opacity: 0, x: "50%", duration: 0.6, stagger: 0.03 })
          .to(s, { scaleX: 1, opacity: 1, duration: 0.6, stagger: 0.03 }, "<0.1")
          .to(o, { x: "5%" }, "<")
          .to(n, { x: "100%" }, "<"),
          r && a.to(r, { x: "40%", y: "-40%", scaleX: -1 }, "<"),
          this.menuItemTl.push(a);
      }
    }
    mouseEvents(e) {
      if (e.target === this.activeItem) return;
      const t = e.target;
      if (((this.tl = this.menuItemTl[this.menuItems.indexOf(t)]), "mouseenter" === e.type)) {
        if (this.menuIsAnimating) return;
        this.tl.isActive() || o.Audio.play({ key: "audio.navlinks_hover", isInteraction: !0 }),
          this.tl.play();
      } else "mouseleave" === e.type && (this.tl.reverse(), (this.tl = null));
    }
    clickItem(e) {
      (this.clickedItem = e.target.closest(".js-menu-item")),
        this.clickedItem !== this.activeItem &&
          (this.menuIsAnimating ||
            o.isTouch ||
            (this.clickedItem.querySelector(".js-menu-text").style.opacity = 0),
          this.closeMenu());
    }
    onMouseEnterMenuToggle() {
      this.menuOpen ||
        (this.hoverTL.play(),
        l.ZP.timeline()
          .to(this.dom.buttonBg, { scale: 1.15, duration: 0.25, ease: "none" })
          .to(this.dom.buttonBg, { scale: 1, duration: 0.25, ease: "none" }, "<0.15"));
    }
    onMouseLeaveMenuToggle() {
      this.menuOpen || this.hoverTL.reverse();
    }
    menuToggleHoverTL() {
      this.hoverTL = l.ZP.timeline({ paused: !0 }).to(this.dom.icon, {
        rotate: "180deg",
        ease: "expo.inOut",
        duration: 0.5,
      });
    }
    isOpen() {
      return o.body.classList.contains("has-open-mobile-menu");
    }
    handleToggle() {
      this.isOpen()
        ? l.ZP.timeline({ defaults: { ease: "none", duration: 0.1 } })
            .to(this.dom.buttonInnerBg, { scale: 0.9 })
            .to(this.dom.buttonInnerBg, {
              scale: 1,
              onComplete: () => {
                this.closeMenu();
              },
            })
        : (this.openMenu(),
          l.ZP.timeline({ defaults: { ease: "none", duration: 0.1 } })
            .to(this.dom.buttonBg, { scale: 0.9 })
            .to(this.dom.buttonBg, { scale: 1 }));
    }
    openMenu() {
      o.body.classList.add("has-open-mobile-menu"),
        (this.menuIsAnimating = !0),
        (this.menuOpen = !0),
        (this.dom.menuWrapper.style.display = "block"),
        this.openTL.play(),
        this.btnTL.play(),
        setTimeout(() => o.Audio.play({ key: "audio.menu_swoosh" }), 100),
        o.ASScroll.disable(),
        (o.ProjectMenu.allowControl = !1);
    }
    closeMenu() {
      o.body.classList.remove("has-open-mobile-menu"),
        (this.menuIsAnimating = !0),
        (this.menuOpen = !1),
        (this.dom.menuWrapper.style.display = "none"),
        this.openTL.reverse(),
        this.btnTL.reverse(),
        setTimeout(() => o.Audio.play({ key: "audio.menu_close" }), 400),
        (o.ProjectMenu.allowControl = !0),
        o.ASScroll.enable();
    }
    openMenuTL() {
      (this.openTL = l.ZP.timeline({
        repeatRefresh: !0,
        paused: !0,
        defaults: { ease: "expo.inOut", duration: 1 },
        onComplete: () => {
          (this.menuIsAnimating = !1), this.tl && this.tl.play();
        },
        onReverseComplete: () => {
          this.updateActiveItem(),
            (this.menuIsAnimating = !1),
            this.dom.menuText.forEach((e) => {
              e.style.opacity = 1;
            }),
            this.dom.menu.style.removeProperty("transform"),
            this.dom.menuInner.style.removeProperty("transform");
        },
      })
        .to(this.dom.menu, { x: "0%" }, 0)
        .to(this.dom.menuInner, { x: "0%" }, 0)),
        this.openTL
          .to(this.dom.menuItem, { x: 0 }, "<")
          .to(this.dom.underline, { width: "100%", x: 0 }, "<");
      for (let e = 0; e < this.dom.menuItem.length; e++) {
        const t = this.dom.menuItem[e].querySelectorAll(".js-menu-chars");
        this.openTL.to(t, { x: 0, opacity: 1, scaleX: 1, stagger: 0.02 }, "<");
      }
      this.openTL
        .to(this.dom.worldIcon, { opacity: 1, scaleX: 1 }, "<0.1")
        .to(this.dom.menuLinks, { opacity: 1, stagger: 0.075 }, "<0.1")
        .to([this.dom.inner, this.dom.footerCr], { autoAlpha: 0, duration: 0.4 }, "<")
        .to(this.dom.socials, { opacity: 1, duration: 0.7 }, "<"),
        o.mq.lg.matches || this.openTL.to(this.dom.footerBtn, { opacity: 0, duration: 0.4 }, "<"),
        (this.btnTL = l.ZP.timeline({ paused: !0, defaults: { ease: "expo.inOut" } })
          .to(this.dom.buttonInnerBg, { scale: 1, duration: 1 }, "<")
          .to(this.dom.buttonInnerIcon, { rotate: 0, scale: 1, duration: 1 }, "<")
          .to(this.dom.iconInner[0], { x: 4.5, duration: 0.5 }, "<0.1")
          .to(this.dom.iconInner[1], { x: -4.5, duration: 0.5 }, "<"));
    }
    updateActiveItem() {
      this.activeItem = !1;
      for (let e = 0; e < this.dom.menuItem.length; e++)
        this.dom.menuItem[e].classList.remove("active"),
          this.dom.menuItem[e].href === location.href &&
            (this.dom.menuItem[e].classList.add("active"),
            (this.activeItem = this.dom.menuItem[e]));
    }
    onResize() {
      o.mq.lg.matches ? (this.menuWidth = "40vw") : (this.menuWidth = "100%");
    }
    destroy() {
      this.showNavItems();
    }
  }
