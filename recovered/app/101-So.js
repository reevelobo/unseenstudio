// source: 3329.js lines 12873-13169
class So {
    constructor() {
      bo(this, "onRaf", (e) => {
        this.transitioning ||
          ((this.params.smoothTransitionProgress +=
            0.2 * (this.params.transitionProgress - this.params.smoothTransitionProgress)),
          this.transitionTimeline &&
            this.transitionTimeline.progress(this.params.smoothTransitionProgress),
          (this.transitionDelta =
            this.params.transitionProgress - this.params.smoothTransitionProgress),
          (this.velocity += 0.1 * (this.transitionDelta - this.velocity)),
          (this.velocity = s.M8C.clamp(this.velocity, -0.1, 2)),
          (this.transitionPlane.item.material.uniforms.u_velo.value = this.velocity),
          (this.keepScrolling.item.material.uniforms.u_velo.value = this.velocity),
          (this.footerNext.item.material.uniforms.u_velo.value = this.velocity),
          (this.nextTitle.item.material.uniforms.u_velo.value = this.velocity),
          (this.scrollProgress.item.material.uniforms.u_velo.value = this.velocity));
      }),
        bo(this, "onScroll", (e) => {
          if (this.transitioning) return;
          if (o.ASScroll.currentPos < o.ASScroll.maxScroll - 10)
            return void (this.params.scrollPos =
              this.params.dragPos =
              this.params.transitionProgress =
                0);
          this.setTransitionTimeout(), (this.params.scrollPos += e.deltaY);
          const t = 2 * o.window.h;
          this.params.transitionProgress = (this.params.scrollPos - 0) / (t - 0);
        }),
        bo(this, "onDrag", ({ oy: e, py: t, y: i }) => {
          if (this.transitioning) return;
          if (Math.abs(e - i) < 2) return;
          if (o.ASScroll.currentPos + o.window.h < o.ASScroll.maxScroll + o.window.h - 1)
            return void (this.params.dragPos = this.params.transitionProgress = 0);
          this.setTransitionTimeout(), (this.params.dragPos += t - i);
          this.params.transitionProgress = (this.params.dragPos - 0) / 400;
        }),
        bo(this, "onResize", () => {
          const { y: e, height: t } = this.dom.nextTitlePosition.getBoundingClientRect();
          this.nextTitlePos = -(e + o.ASScroll.currentPos - o.window.fullHeight / 2 + t / 2);
        }),
        (this.resourceTracker = new pi()),
        (this.backgroundColor = f("[data-bgcolor]").dataset.bgcolor),
        (this.backgroundColorGl = new s.Ilk(this.backgroundColor)),
        (this.nextBackgroundColor = f("[data-next-bgcolor]").dataset.nextBgcolor),
        (this.nextBackgroundColorGl = new s.Ilk(this.nextBackgroundColor)),
        (this.transitioning = !1),
        (this.params = {
          scrollPos: 0,
          dragPos: 0,
          transitionProgress: 0,
          footerContentTweenProgress: 0,
          smoothTransitionProgress: 0,
        }),
        (this.transitionDelta = 0),
        (this.smoothTransitionDelta = 0),
        (this.velocity = 0),
        (this.dom = {
          currentModel: f(".js-current-model"),
          nextModel: f(".js-next-model"),
          projectsText: f(".js-projects-text"),
          description1: f(".js-description1"),
          description2: f(".js-description2"),
          currentTitle: f(".js-current-title"),
          nextTitle: f(".js-next-title"),
          nextTitlePosition: f(".js-next-title-position"),
          footerNext: f(".js-footer-next"),
          keepScrolling: f(".js-keep-scrolling"),
          scrollProgress: f(".js-scroll-progress"),
          transitionPlane: f(".js-transition-plane"),
        }),
        this.setup();
    }
    setup() {
      (this.scene = o.Gl.scene),
        (this.camera = o.Gl.camera),
        (this.camera.position.y = 0),
        (document.body.style.backgroundColor = this.backgroundColor),
        this.scene.fog.color.set(this.backgroundColorGl),
        o.projectToProjectTransition && (this.prevRenderPass = o.Project.renderPass),
        (this.renderPass = new qi.C(this.scene, this.camera)),
        (this.renderPass.name = "Project"),
        (this.renderPass.clearColor = o.World.backgroundColorGl),
        o.Highway.From.isTransitioningToProject ||
          (this.resume(),
          v.ZP.killTweensOf(o.Gl.screenFxPass.uniforms.u_noiseOnly),
          (o.Gl.screenFxPass.uniforms.u_noiseOnly.value = 1));
    }
    resume() {
      o.Gl.composerPasses.add(this.renderPass, 20),
        o.isTouch ||
          (o.projectToProjectTransition || o.Gl.composerPasses.add(o.Gl.fluidPass, 21),
          o.Gl.fluidSim.enable()),
        (o.Gl.fxaaPass.enabled = !1),
        o.projectToProjectTransition &&
          ((this.prevRenderPass.enabled = !1), o.Gl.composerPasses.remove(this.prevRenderPass));
    }
    build() {
      (this.currentModel = this.dom.currentModel._webGLItem),
        (this.nextModel = this.dom.nextModel._webGLItem),
        (this.transitionPlane = this.dom.transitionPlane._webGLItem),
        (this.keepScrolling = this.dom.keepScrolling._webGLItem),
        (this.footerNext = this.dom.footerNext._webGLItem),
        (this.scrollProgress = this.dom.scrollProgress._webGLItem),
        (this.projectsText = this.dom.projectsText._webGLItem),
        (this.description1 = this.dom.description1._webGLItem),
        (this.description2 = this.dom.description2._webGLItem),
        (this.currentTitle = this.dom.currentTitle._webGLItem),
        (this.nextTitle = this.dom.nextTitle._webGLItem),
        (this.dom.nextTitlePosition.innerHTML = this.dom.nextTitle.innerHTML),
        this.onResize(),
        (o.Gl.globalUniforms.fogNear.value = this.scene.fog.near),
        (o.Gl.globalUniforms.fogFar.value = this.scene.fog.far),
        o.Gl.globalUniforms.fogColor.value.copy(this.scene.fog.color),
        (o.Gl.fluidPass.uniforms.uOpacity.value = 0),
        this.buildIntro(),
        this.addEvents(),
        o.Gl.renderer.compile(this.scene, this.camera),
        o.Highway.From.isTransitioningToProject || this.introTimeline.play();
    }
    buildIntro() {
      if (
        (this.projectsText.addToGlyphPositions({
          minY: -this.projectsText.fontSize,
          maxY: -this.projectsText.fontSize,
        }),
        this.projectsText.copyGlyphPositions(),
        this.description1.addToGlyphPositions({
          minY: -this.description1.fontSize,
          maxY: -this.description1.fontSize,
        }),
        this.description1.copyGlyphPositions(),
        this.description2.addToGlyphPositions({
          minY: -this.description2.fontSize,
          maxY: -this.description2.fontSize,
        }),
        this.description2.copyGlyphPositions(),
        (this.introTimeline = v.ZP.timeline({
          paused: !0,
          delay: 0.1,
          defaults: { ease: "expo.inOut" },
          onStart: () => {
            this.buildTransition();
          },
        })
          .to("main", { autoAlpha: 1, duration: 0.5 }, 0)
          .to(o.Gl.fluidPass.uniforms.uOpacity, { value: 0.03, duration: 1 }, 0)
          .to(
            this.projectsText.glyphPositions,
            {
              minY: `+=${this.projectsText.fontSize}`,
              maxY: `+=${this.projectsText.fontSize}`,
              duration: 0.9,
              stagger: 0.03,
              onUpdate: () => {
                this.projectsText.updateGlyphPositions();
              },
            },
            "<0.25",
          )
          .to(
            this.description1.glyphPositions,
            {
              minY: `+=${this.description1.fontSize}`,
              maxY: `+=${this.description1.fontSize}`,
              duration: 0.9,
              stagger: 0.03,
              onUpdate: () => {
                this.description1.updateGlyphPositions();
              },
            },
            "<",
          )
          .to(
            this.description2.glyphPositions,
            {
              minY: `+=${this.description2.fontSize}`,
              maxY: `+=${this.description2.fontSize}`,
              duration: 0.9,
              stagger: 0.03,
              onUpdate: () => {
                this.description2.updateGlyphPositions();
              },
            },
            "<",
          )),
        o.mq.sm.matches)
      ) {
        const e =
          this.dom.currentTitle.getBoundingClientRect().left -
          this.dom.currentTitle.parentElement.getBoundingClientRect().left;
        this.introTimeline.to(
          this.dom.currentTitle,
          { x: -e, glProps: { "position.x": -e }, duration: 1.3 },
          0,
        );
      }
    }
    buildFooterContentTween() {
      let e;
      e =
        (o.isTouch, this.nextTitlePos - (this.nextTitle.originalPosition.y + o.ASScroll.maxScroll));
      const t = this.currentModel.originalPosition.y;
      this.footerContentTween = v.ZP.timeline({
        paused: !0,
        defaults: { ease: "power4.out", duration: 1 },
      })
        .to(
          this.footerNext.glyphPositions,
          {
            minY: "+=" + 1.1 * this.footerNext.fontSize,
            maxY: "+=" + 1.1 * this.footerNext.fontSize,
            duration: 0.25,
            onUpdate: () => {
              this.footerNext.updateGlyphPositions();
            },
          },
          0,
        )
        .to(this.dom.nextTitle, { y: e, glProps: { "position.y": -e } }, 0)
        .to(this.dom.nextModel, { y: t, glProps: { "position.y": -t } }, 0);
    }
    buildTransition() {
      this.transitionTimeline = v.ZP.timeline({
        paused: !0,
        defaults: { duration: 1, ease: "sine.out" },
        onStart: () => {
          this.buildFooterContentTween();
        },
        onUpdate: () => {
          this.footerContentTween.progress(this.params.footerContentTweenProgress);
        },
        onComplete: () => {
          (this.transitioning = !0),
            clearTimeout(this.transitionTimeout),
            (o.projectToProjectTransition = !0),
            o.isTouch,
            (o.ASScroll.currentPos = o.ASScroll.maxScroll),
            o.Highway.redirect(f("[data-next-link]").dataset.nextLink, "projectToProject");
        },
      })
        .to(
          [
            this.transitionPlane.item.material.uniforms.u_progress,
            this.keepScrolling.item.material.uniforms.u_progress,
            this.footerNext.item.material.uniforms.u_progress,
            this.nextTitle.item.material.uniforms.u_progress,
            this.nextModel.item.children[0].material.uniforms.uTransitionProgress,
            this.scrollProgress.item.material.uniforms.u_progress,
          ],
          { value: 0.5 },
          0,
        )
        .to(
          [
            this.transitionPlane.item.material.uniforms.u_adjust,
            this.keepScrolling.item.material.uniforms.u_adjust,
            this.footerNext.item.material.uniforms.u_adjust,
            this.nextTitle.item.material.uniforms.u_adjust,
            this.scrollProgress.item.material.uniforms.u_adjust,
          ],
          { value: 0.9, ease: "power4.out" },
          0,
        )
        .to(this.scrollProgress.scale, { x: 1 }, 0)
        .to(this.params, { footerContentTweenProgress: 0.2 }, 0);
    }
    setTransitionTimeout() {
      v.ZP.killTweensOf(this.params, "scrollPos,dragPos,transitionProgress"),
        clearTimeout(this.transitionTimeout),
        (this.transitionTimeout = setTimeout(() => {
          v.ZP.to(this.params, {
            scrollPos: 0,
            dragPos: 0,
            transitionProgress: 0,
            duration: 1,
            ease: "power2.in",
          });
        }, 75));
    }
    addEvents() {
      n.on("wheel", window, this.onScroll),
        n.on(o.events.MOUSEDRAG, this.onDrag),
        o.RAFCollection.add(this.onRaf, 3);
    }
    destroy() {
      n.off("wheel", window, this.onScroll),
        n.off(o.events.MOUSEDRAG, this.onDrag),
        o.RAFCollection.remove(this.onRaf),
        this.resourceTracker.dispose(),
        o.projectToProjectTransition ||
          ((this.renderPass.enabled = !1),
          o.Gl.composerPasses.remove(this.renderPass),
          o.isTouch || (o.Gl.composerPasses.remove(o.Gl.fluidPass), o.Gl.fluidSim.disable())),
        (o.Gl.fxaaPass.enabled = !0);
    }
  }
