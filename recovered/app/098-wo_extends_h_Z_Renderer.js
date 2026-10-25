// source: 3329.js lines 12643-12816
class wo extends h.Z.Renderer {
    constructor(...e) {
      var t, i, s;
      super(...e),
        (s = () => {
          o.HomeContact.build(),
            o.ProjectMenu.preBuild(),
            o.World.buildIntro(),
            (this.rebrandBtn = new y(f(".js-rebrand-btn"))),
            (this.muteBtn = new Ni(f(".js-global-mute-btn"))),
            o.TextLoader.loaded.then(() => {
              o.PageLoader.hiddenPromise.then(() => {
                this.onEnterCompleted(),
                  n.emit("CheckFPS"),
                  l.ZP.from(o.Gl.screenFxPass.uniforms.u_maxDistort, {
                    value: 5,
                    duration: 1.5,
                    ease: "power2.out",
                  });
              });
            }),
            n.off("AssetLoader:beforeResolve", this.onFirstAssetsLoad);
        }),
        (i = "onFirstAssetsLoad") in (t = this)
          ? Object.defineProperty(t, i, {
              value: s,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (t[i] = s);
    }
    onFirstLoad() {
      if (
        ((o.ASScroll = new (d())({
          disableRaf: !0,
          disableResize: !0,
          touchScrollType: "transform",
          lockIOSBrowserUI: !1,
          disableNativeScrollbar: !1,
          limitLerpRate: !1,
        })),
        (o.RAFCollection = new m()),
        (o.FPSChecker = new go()),
        (o.AssetLoader = new tt()),
        (o.TextLoader = new tt({ name: "TextLoader", progressEventName: "TextLoaderProgress" })),
        (o.Dom2WebglObserver = new Ot({ rootMargin: "0% 0% 0% 0%" }, "dom2webgl", !0)),
        (o.PageLoader = new P()),
        (o.NakedLoader = new vo()),
        (o.ScrollAnimations = new Yt()),
        (o.TaskScheduler = new co()),
        (o.Gl = new Lt()),
        o.Gl.addPasses(),
        (o.Audio = new po()),
        (o.Dom2Webgl = new gi()),
        l.ZP.registerPlugin(ao),
        ao.create("projectMenuToProject", "M0,0 C0.532,0 0.5,0.5 1,1 "),
        (o.HomeContact = new ws()),
        (o.ProjectMenu = new ks()),
        (o.ProjectFilters = new yo()),
        (o.World = new ns()),
        (o.Navigation = new Gi()),
        (o.Menu = new Ui()),
        (o.WorldButton = new Hi()),
        (o.Cursor = new Wi()),
        o.RAFCollection.add(o.ASScroll.update, 0),
        o.ASScroll.on("update", Rt.Z.update),
        Rt.Z.addEventListener("refresh", o.ASScroll.resize),
        o.urlParams.has("mobilerecording"))
      ) {
        const e = parseFloat(o.urlParams.get("mobilerecording") || 150);
        (f(".header").style.top = `${e}px`),
          (f(".js-global-mute-btn").style.bottom = `${e}px`),
          (f(".js-footer-cta").style.bottom = `${e}px`),
          (f(".js-world-btn").style.bottom = `${e}px`),
          (f(".js-footer-cr").style.bottom = `${e}px`);
      }
      this.onEnter(), n.on("AssetLoader:beforeResolve", this.onFirstAssetsLoad);
    }
    onEnter({ loadScripts: e = !0 } = {}) {
      (this.page = this.wrap.lastElementChild),
        e && this.loadScripts(),
        (o.ASScroll.currentPos = 0),
        window.scrollTo(0, 0),
        o.Dom2Webgl.build(),
        (this.buttons = new g(y, this.page)),
        (this.video = new g(Zi, this.page)),
        (this.muteToggles = new g(Ni, this.page)),
        o.AssetLoader.load({ element: this.page }).then(() => {
          this.updateScrollTrigger(),
            o.ScrollAnimations.build(),
            o.Dom2Webgl.enable(),
            o.debug &&
              setTimeout(() => {
                o.Gui = new Gs();
              }, 2e3);
        }),
        o.TextLoader.load({ element: !1 });
    }
    onEnterCompleted() {
      o.ScrollAnimations.enable(),
        o.Navigation.showNavItems(),
        o.Cursor.enable(),
        o.Menu.updateActiveItem();
    }
    onLeave() {
      o.Cursor.disable(),
        o.ASScroll.disable(),
        o.html.classList.add("asscroll-disabled"),
        o.ScrollAnimations.destroy(),
        o.Dom2WebglObserver.reset(),
        (o.Highway.firstLoad = !1);
    }
    onLeaveCompleted() {
      o.Dom2Webgl.reset(),
        this.buttons.callAll("destroy"),
        this.video.callAll("destroy"),
        this.muteToggles.callAll("destroy");
    }
    updateScrollTrigger() {
      Rt.Z.defaults({ scroller: o.ASScroll.containerElement }),
        Rt.Z.scrollerProxy(o.ASScroll.containerElement, {
          scrollTop: this.getScrollTriggerPos,
          scrollLeft: this.getScrollTriggerPos,
          getBoundingClientRect() {
            return { top: 0, left: 0, width: o.window.w, height: o.window.h };
          },
        });
    }
    getScrollTriggerPos(e) {
      return arguments.length ? o.ASScroll.scrollTo(e) : o.ASScroll.currentPos;
    }
    loadScripts() {
      this.reloadScripts = [];
      const e = this.page.querySelectorAll("script"),
        t = e.length;
      for (let i = 0; i < t; i++) {
        const t = e[i].innerText,
          s = e[i].src;
        !o.Highway.firstLoad && t.length > 0
          ? window.eval(t)
          : s.length > 0 &&
            this.appendScript(s, s.split("/").pop()).catch((e) => {
              console.error(e);
            });
      }
    }
    appendScript(e, t) {
      return new Promise((i, s) => {
        if (document.querySelector(`[data-filename="${t}"]`)) return;
        const n = document.createElement("script");
        this.reloadScripts.includes(t) || (n.dataset.filename = t),
          o.Highway.firstLoad ||
            (n.addEventListener("load", i),
            n.addEventListener("error", () => s(new Error("Error loading script: " + t))),
            n.addEventListener("abort", () => s(new Error("Script loading aborted: " + t))),
            (n.async = !0),
            (n.src = e)),
          document.body.appendChild(n);
      });
    }
    setup() {
      (o.Highway.firstLoad = !0), this.onFirstLoad();
    }
    show(e) {
      return new Promise(async (t) => {
        this.update(),
          this.onEnter && (await this.onEnter()),
          this.Transition && (await this.Transition.show(e)),
          this.onEnterCompleted && this.onEnterCompleted(),
          t();
      });
    }
  }
