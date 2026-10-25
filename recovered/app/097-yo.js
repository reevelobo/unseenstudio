// source: 3329.js lines 12528-12642
class yo {
    static get selector() {
      return ".js-project-filters";
    }
    constructor(e) {
      xo(this, "isAnimating", !1),
        xo(this, "toggleOpen", !1),
        xo(this, "handleFilterClick", (e) => {
          if (o.ProjectMenu.animatingFilter) return;
          if (e.target.classList.contains("is-active")) return;
          this.dom.filterBtn.forEach((e) => {
            e.classList.remove("is-active");
          }),
            e.target.classList.add("is-active"),
            o.window.w < 768 && this.closeFilterDropdown();
          const t = e.target.dataset.filter;
          n.emit("ProjectFilters:change", this.items[t]);
        }),
        xo(this, "onResize", () => {
          this.reset(), (this.toggleOpen = !1);
        }),
        n.bindAll(this),
        (this.dom = {
          filterBtn: p(".js-project-filters\\:filterBtn"),
          filter: f(".js-project-filters\\:filter"),
          toggle: f(".js-project-filters\\:toggle"),
          filterBg: f(".js-project-filters\\:filterBg"),
          filterList: f(".js-project-filters\\:filterList"),
          overlay: f(".js-project-filters\\:overlay"),
          chevron: p(".js-project-filters\\:chevron"),
        }),
        (this.items = { all: [], branding: [], digital: [], motion: [], experiment: [] }),
        n.on("click", this.dom.filterBtn, this.handleFilterClick),
        n.on("click", this.dom.toggle, this.manageDropdownState),
        n.on("click", this.dom.overlay, this.manageDropdownState),
        n.on(o.events.RESIZE, this.onResize),
        this.setInitialStyles(),
        this.categorizeItems(),
        this.updateButtonNumbers(),
        this.buildDropdownTL();
    }
    setInitialStyles() {
      (this.originalHeight = this.dom.filter.offsetHeight),
        (this.expandedHeight = this.originalHeight + this.dom.filterList.offsetHeight),
        o.window.w < 768 && l.ZP.set(this.dom.filterList, { display: "none", autoAlpha: 0 }),
        l.ZP.set(this.dom.overlay, { display: "none", autoAlpha: 0 });
    }
    categorizeItems() {
      window.projects.forEach((e) => {
        const t = e.project.project_grid_category;
        (!t && 0 !== t.length) || t.includes("experiment") || this.items.all.push(e.project.title),
          t &&
            0 !== t.length &&
            (t.includes("branding") && this.items.branding.push(e.project.title),
            t.includes("digital") && this.items.digital.push(e.project.title),
            t.includes("motion") && this.items.motion.push(e.project.title),
            t.includes("experiment") && this.items.experiment.push(e.project.title));
      });
    }
    updateButtonNumbers() {
      this.dom.filterBtn.forEach((e) => {
        const t = e.dataset.filter,
          i = this.items[t].length;
        f(".js-project-filters\\:filter\\:number", e).innerHTML = i;
      });
    }
    buildDropdownTL() {
      (this.tl = l.ZP.timeline({
        defaults: { ease: "expo.inOut", duration: 0.8 },
        paused: !0,
        onStart: () => {
          this.isAnimating = !0;
        },
        onComplete: () => {
          this.isAnimating = !1;
        },
      })),
        o.window.w < 768 &&
          this.tl
            .set(this.dom.overlay, { display: "block", pointerEvents: "auto" }, 0)
            .set(this.dom.filterList, { display: "flex" }, 0)
            .to(this.dom.filterBg, { height: this.expandedHeight, width: "15.8125rem" })
            .to(this.dom.overlay, { autoAlpha: 1 }, "<")
            .to(this.dom.filterList, { autoAlpha: 1 }, 0.2)
            .fromTo(
              this.dom.filterBtn,
              { autoAlpha: 0 },
              { autoAlpha: 1, stagger: 0.05, duration: 0.4, ease: "linear" },
              0,
            )
            .set(this.dom.chevron, { rotate: 180 }, 0.4);
    }
    manageDropdownState() {
      this.isAnimating ||
        (this.toggleOpen ? this.closeFilterDropdown() : this.openFilterDropdown());
    }
    openFilterDropdown() {
      this.tl.restart(), (this.toggleOpen = !0), (o.ProjectMenu.allowControl = !1);
    }
    closeFilterDropdown() {
      this.tl.reverse(), (this.toggleOpen = !1), (o.ProjectMenu.allowControl = !0);
    }
    reset() {
      l.ZP.set([this.dom.filterList, this.dom.filterBtn, this.dom.filterBg], { clearProps: "all" }),
        this.tl.kill(),
        this.setInitialStyles(),
        o.window.w < 768 && this.buildDropdownTL();
    }
    destroy() {
      n.off("click", this.dom.filterBtn, this.handleFilterClick),
        n.off("click", this.dom.toggle, this.manageDropdownState),
        n.off("click", this.dom.overlay, this.manageDropdownState),
        n.off(o.events.RESIZE, this.onResize);
    }
  }
