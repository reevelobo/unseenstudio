// source: 3329.js lines 8027-9297
class ns {
    constructor() {
      os(this, "introRaf", (e) => {
        (this.params.velocity *= 0.94),
          (this.sphere.rotation.y +=
            this.params.velocity + 0.002 * Math.sign(this.params.velocity)),
          (this.camera.position.z = this.initialCameraZ),
          this.camera.lookAt(this.camera.position),
          this.camera.translateZ(this.options.cameraTranslateZ),
          this.renderIntroText(e),
          (this.transitionPass.uniforms.u_time.value = e);
      }),
        os(this, "onRaf", (e) => {
          this.allowControl &&
            (this.dragging
              ? ((this.dragVelocity.x = this.dragPos.x - this.previousDragPos.x),
                (this.dragVelocity.y = this.dragPos.y - this.previousDragPos.y))
              : this.itemOpen ||
                ((this.dragPos.x += this.dragVelocity.x),
                (this.dragPos.y += this.dragVelocity.y),
                this.dragVelocity.multiplyScalar(this.dragFriction))),
            (this.smoothDragVelocity.x +=
              0.05 * (Math.abs(this.dragVelocity.x) - this.smoothDragVelocity.x)),
            (this.smoothDragVelocity.y +=
              0.05 * (Math.abs(this.dragVelocity.y) - this.smoothDragVelocity.y)),
            (this.afterImagePass.uniforms.damp.value = s.M8C.clamp(
              (this.smoothDragVelocity.x + this.smoothDragVelocity.y) * this.params.trailVelocity,
              0,
              this.params.trailDrag,
            )),
            this.mouseVelocity.multiplyScalar(0.9),
            this.smoothMouse.lerp(o.mouse.glNormalized, 0.075),
            this.smoothMouse2.lerp(o.mouse.glNormalized, 0.02),
            this.updateCamera(),
            (this.sphere.position.x = this.camera.position.x),
            (this.sphere.position.y = this.camera.position.y),
            this.updatePositions(),
            this.updateCursorPosition(),
            this.checkVisibility(),
            this.updateProximity(),
            this.updateRaycaster(),
            (this.scanlines.uniforms.time.value = e),
            o.Gl.cssRenderer.render(o.Gl.cssScene, this.camera);
        }),
        os(this, "onClick", (e) => {
          if (e.contains(o.ASScroll.containerElement) && !this.dragging && this.allowSwitch)
            if (this.itemOpen) {
              if (this.hoveringPrev) return void this.switchItem();
              if (this.hoveringNext) return void this.switchItem(!0);
              this.hideItem();
            } else
              this.intersects.length > 0 &&
                ((this.itemOpen = !0),
                this.dragVelocity.setScalar(0),
                (this.openItem = this.intersects[0].object),
                this.showItem());
        }),
        os(this, "onWheel", (e) => {
          this.allowControl &&
            (this.itemOpen ||
              ((this.dragging = !0),
              this.previousDragPos.copy(this.dragPos),
              (this.dragPos.x += 1.2 * e.deltaX),
              (this.dragPos.y -= 1.2 * e.deltaY),
              (this.params.velocity -= 1e-5 * e.deltaX)));
        }),
        os(this, "onPointerDrag", ({ ox: e, px: t, x: i, oy: s, py: o, y: n }) => {
          this.allowControl &&
            (this.itemOpen ||
              Math.abs(e - i) < 2 ||
              Math.abs(s - n) < 2 ||
              ((this.dragging = !0),
              this.previousDragPos.copy(this.dragPos),
              (this.dragPos.x += (t - i) * this.dragMultiplier),
              (this.dragPos.y -= (o - n) * this.dragMultiplier),
              (this.params.velocity += 1e-4 * (i - t))));
        }),
        os(this, "onPointerMove", ({ mousePos: e, event: t }) => {
          this.allowControl &&
            ((this.mouseVelocity.x += 0.2 * (this.mousePos.x - e.x)),
            (this.mouseVelocity.y += 0.2 * (this.mousePos.y - e.y)),
            this.mousePos.copy(e));
        }),
        os(this, "onPointerDown", ({ mousePos: e, event: t }) => {
          this.allowControl &&
            ((this.pointerDown = !0),
            (this.doClick = t.target),
            clearTimeout(this.clickTimeout),
            (this.clickTimeout = setTimeout(() => {
              this.doClick = !1;
            }, 200)),
            this.itemOpen ||
              (this.cursor &&
                ((this.cursor.grab.visible = !1),
                (this.cursor.grabbing.visible = !0),
                (this.cursor.pointer.visible = !1)),
              this.openTimeline &&
                this.openTimeline.isActive() &&
                (l.ZP.killTweensOf(this.edgeWarp.u_strength, null),
                l.ZP.killTweensOf(this.edgeWarp.u_scale),
                l.ZP.killTweensOf(this.camera.scale, "x,y")),
              this.draggingTl && this.draggingTl.kill(),
              (this.draggingTl = l.ZP.timeline({
                defaults: { ease: "power2.out", duration: 0.75, delay: 0.1 },
              })
                .to(this.edgeWarp.uniforms.u_strength, { value: this.edgeWarpParams.strength }, 0)
                .to(this.edgeWarp.uniforms.u_scale, { value: 1.2 }, 0)
                .to(
                  this.camera.scale,
                  { x: this.camera.originalScale.x + 0.35, y: this.camera.originalScale.y + 0.35 },
                  0,
                )),
              this.cursor &&
                this.draggingTl.to(this.cursor.position, { z: -100, duration: 1 }, 0)));
        }),
        os(this, "onPointerUp", ({ event: e }) => {
          clearTimeout(this.clickTimeout),
            this.doClick && this.onClick(this.doClick),
            (this.dragging = !1),
            (this.pointerDown = !1),
            this.cursor && ((this.cursor.grab.visible = !0), (this.cursor.grabbing.visible = !1)),
            this.itemOpen ||
              (this.draggingTl && this.draggingTl.kill(),
              (this.draggingTl = l.ZP.timeline({ defaults: { ease: "expo.out", duration: 1 } })
                .to(this.edgeWarp.uniforms.u_strength, { value: 0 }, 0)
                .to(this.edgeWarp.uniforms.u_scale, { value: 1 }, 0)
                .to(
                  this.camera.scale,
                  { x: this.camera.originalScale.x, y: this.camera.originalScale.y },
                  0,
                )),
              this.cursor && this.draggingTl.to(this.cursor.position, { z: 0, duration: 1 }, 0));
        }),
        os(this, "onKeyUp", (e) => {
          this.itemOpen &&
            !this.dragging &&
            this.allowSwitch &&
            ("ArrowLeft" !== e.key
              ? "ArrowRight" !== e.key
                ? "Escape" === e.key && this.hideItem()
                : this.switchItem(!0)
              : this.switchItem());
        }),
        os(this, "onLinkEnter", () => {
          this.cursor &&
            this.allowControl &&
            l.ZP.to(this.cursor.scale, {
              x: 0,
              y: 0,
              z: 0,
              ease: "expo.out",
              duration: 0.2,
              overwrite: !0,
            });
        }),
        os(this, "onLinkLeave", () => {
          this.cursor &&
            this.allowControl &&
            l.ZP.to(this.cursor.scale, {
              x: this.cursor.originalScale,
              y: this.cursor.originalScale,
              z: this.cursor.originalScale,
              ease: "elastic.out(1, 0.3)",
              duration: 2,
              overwrite: !0,
            });
        }),
        os(this, "onResize", () => {
          this.scaleScene(),
            (this.camera.fov =
              (2 * Math.atan(o.window.fullHeight / 2 / this.initialCameraZ) * 180) / Math.PI),
            (this.camera.aspect = o.window.w / o.window.fullHeight),
            this.camera.updateProjectionMatrix(),
            this.setOpenItemScale();
        }),
        os(this, "updateHtmlScale", () => {
          this.details.scale.setScalar(1.5 / (0.001 * o.Gl.cssRenderer.cache.camera.fov));
        }),
        (this.dom = {}),
        (this.camera = o.Gl.camera.clone()),
        (this.scene = new s.xsS()),
        (this.firstLoad = !1),
        (this.allowControl = !1),
        (this.allowSwitch = !0),
        (this.pointerDown = !1),
        (this.itemOpen = !1),
        (this.hoveredItem = !1),
        (this.hoveredHand = !1),
        (this.updateIntroText = !0),
        (this.introFinished = !1),
        (this.showGridPlayed = !1),
        (this.gridReady = !1),
        (this.hasVisited = !1),
        (this.switchTimeline = null),
        (this.params = { velocity: 0.005, trailDrag: 0.7, trailVelocity: 0.03 }),
        (this.backgroundColorGl = new s.Ilk(328965)),
        (this.scene.background = this.backgroundColorGl),
        (this.scene.fog = new s.ybr(
          this.backgroundColorGl,
          this.camera.position.z,
          this.camera.far,
        )),
        this.scaleScene(),
        (this.clickableItems = []),
        (this.postLoadVideos = []),
        (this.sectionWidth = 700),
        (this.sectionHeight = 700),
        (this.mousePos = new s.FM8(o.window.w / 2, o.window.h / 2)),
        (this.mouseVelocity = new s.FM8()),
        (this.initialCameraZ = this.camera.position.z),
        (this.dragVelocity = new s.FM8()),
        (this.smoothDragVelocity = new s.FM8()),
        (this.dragFriction = o.isTouch ? 0.94 : 0.96),
        (this.dragMultiplier = o.isTouch ? 3 : 1.25),
        (this.smoothMouse = new s.FM8()),
        (this.smoothMouse2 = new s.FM8()),
        (this._q = new s._fP()),
        (this._e = new s.USm()),
        (this.options = {
          mouseMoveAngleX: 0.135,
          mouseMoveAngleY: 0.035,
          cameraZOffset: 100,
          cameraTranslateZ: 0,
          cameraMovementMultiplier: 0,
          navHandsSpaceFromCenter: o.mq.md.matches ? 520 : 320,
          openItemScale: 1.3,
        }),
        this.setOpenItemScale(),
        (this.raycaster = new s.iMs()),
        (this.frustum = new s.iWj()),
        (this.cameraViewProjectionMatrix = new s.yGw()),
        (this.resourceTracker = new pi());
    }
    build() {
      Object.assign(this.dom, {
        details: f(".js-details"),
        detailsTitleWrap: f(".js-details-title-wrap"),
        detailsTitle: f(".js-details-title"),
        detailsMeta: f(".js-details-meta"),
        detailsAuthorWrap: f(".js-details-author-wrap"),
        detailsAuthor: f(".js-details-author"),
        detailsBtn: f(".js-details-btn"),
        detailsCaption: f(".js-details-caption"),
      }),
        this.camera.rotation.set(0, 0, 0),
        (this.detailsScene = new s.xsS()),
        (this.mediaMaterial = new Yi()),
        this.mediaMaterial.setFog(this.scene.fog),
        (this.media = window.worldData);
      for (let e = 0; e < this.media.length; e++)
        this.media[e].color = new s.Ilk(this.media[e].color);
      this.addItems(),
        this.addDetails(),
        this.buildNavHands(),
        this.buildCursor(),
        (this.initialCameraZ = this.camera.position.z),
        (this.dragPos = this.camera.position.clone()),
        (this.previousDragPos = this.dragPos.clone()),
        this.addPost(),
        this.addEvents(),
        (this.gridReady = !0),
        this.firstLoad || this.showGrid(),
        o.urlParams.has("skipintro") && ((this.introFinished = !0), this.showGrid());
    }
    buildIntro() {
      (this.dom.introWrap = f(".js-world-intro")),
        (this.dom.introSvg = f("svg", this.dom.introWrap)),
        (this.dom.introText = f("p", this.dom.introWrap)),
        document.body.appendChild(this.dom.introWrap),
        this.addSphere();
      const e = [];
      this.introTextGroup = new s.ZAu();
      const t = new nt.xv();
      Object.assign(t, {
        text: "UNSEEN",
        font: o.Gl.webglFonts["Neue Montreal"].url,
        fontSize: 2 === this.camera.scale.x ? 85 : 170,
        letterSpacing: -0.03,
        anchorX: "center",
        anchorY: "middle",
        color: 16777215,
        sdfGlyphSize: o.Gl.webglFonts["Neue Montreal"].sdfGlyphSize,
        textAlign: "center",
        material: new s.jyz({
          vertexShader:
            "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
          fragmentShader:
            "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform float u_time;\nuniform float u_strength;\nuniform float u_opacity;\n\nvoid main () {\n\tvec4 color = vec4(1.);\n\n\tfloat time = fract(u_time * u_strength) * 15.;\n\tfloat division = 1. / 12.;\n\n    float a1 = (step(division, abs(vUv.x - division)) + sin(time + 1.12)) * u_opacity;\n    float a2 = (step(division, abs(vUv.x - division * 3.)) + sin(time + 0.25)) * u_opacity;\n\tfloat a3 = (step(division, abs(vUv.x - division * 5.)) + sin(time + 1.23)) * u_opacity;\n    float a4 = (step(division, abs(vUv.x - division * 7.)) + sin(time + 0.86)) * u_opacity;\n\tfloat a5 = (step(division, abs(vUv.x - division * 9.)) + sin(time + 1.832)) * u_opacity;\n    float a6 = (step(division, abs(vUv.x - division * 11.)) + sin(time + 1.)) * u_opacity;\n\n\tcolor.a = a1 * a2 * a3 * a4 * a5 * a6;\n\tgl_FragColor = color;\n}",
          uniforms: { u_time: { value: 0 }, u_strength: { value: 1 }, u_opacity: { value: 0 } },
          depthTest: !1,
        }),
      }),
        e.push(
          new Promise((e) => {
            t.sync(e);
          }),
        ),
        this.introTextGroup.add(t);
      const i = new nt.xv();
      Object.assign(i, {
        text: "WORLD",
        font: o.Gl.webglFonts["Saol Display"].url,
        fontSize: 2 === this.camera.scale.x ? 91 : 178,
        letterSpacing: -0.03,
        anchorX: "center",
        anchorY: "middle",
        color: 16777215,
        sdfGlyphSize: o.Gl.webglFonts["Saol Display"].sdfGlyphSize,
      }),
        (i.material.opacity = 0),
        (i.material.depthTest = !1),
        (i.position.y = 2 === this.camera.scale.x ? 6 : 11),
        e.push(
          new Promise((e) => {
            i.sync(e);
          }),
        ),
        this.introTextGroup.add(i),
        this.scene.add(this.introTextGroup),
        Promise.all(e).then(() => {
          const e = (2 * t.geometry.boundingBox.max.x - 2 * i.geometry.boundingBox.max.x) / 2;
          (this.unseenWordPos = -t.geometry.boundingBox.max.x + e),
            (this.worldWordPos = i.geometry.boundingBox.max.x + e - 20),
            2 === this.camera.scale.x && (this.worldWordPos += 7),
            this.firstLoad &&
              o.PageLoader.hiddenPromise.then(() => {
                this.playIntro(0);
              });
        }),
        this.addIntroPost();
    }
    in() {
      return new Promise((e) => {
        (this.renderPass.enabled = !0),
          (this.savePass.enabled = !0),
          (this.transitionPass.enabled = !0),
          l.ZP.timeline()
            .fromTo(
              this.transitionPass.uniforms.u_progress,
              { value: 0 },
              {
                value: 1,
                duration: 2.5,
                ease: "power2.inOut",
                onComplete: () => {
                  (this.savePass.enabled = !1), (this.transitionPass.enabled = !1), e();
                },
              },
            )
            .fromTo(
              this.options,
              { cameraTranslateZ: 1e3 },
              { cameraTranslateZ: 0, duration: 2.5, ease: "power2.inOut" },
              "<",
            )
            .call(
              () => {
                document.body.classList.add("dark");
              },
              null,
              1.6,
            ),
          this.playIntro();
      });
    }
    out() {
      return new Promise((e) => {
        (this.allowControl = !1),
          (this.savePass.enabled = !0),
          (this.transitionPass.enabled = !0),
          l.ZP.fromTo(
            this.transitionPass.uniforms.u_progress,
            { value: 1 },
            {
              value: 0,
              duration: 2.5,
              ease: "power2.inOut",
              onComplete: () => {
                e(),
                  setTimeout(() => {
                    (this.savePass.enabled = !1), (this.transitionPass.enabled = !1);
                  }, 100);
              },
            },
          ),
          l.ZP.fromTo(
            this.options,
            { cameraTranslateZ: 0 },
            { cameraTranslateZ: 1e3, duration: 2.5, ease: "power2.inOut" },
          );
      });
    }
    playIntro(e = 0.5) {
      (this.updateIntroText = !0),
        this.addIntroEvents(),
        (this.introPass.enabled = !0),
        (this.introTimeline = l.ZP.timeline({
          delay: e,
          defaults: { ease: "expo.inOut", duration: this.hasVisited ? 1 : 1.5 },
          onComplete: () => {
            (this.introFinished = !0), this.gridReady && this.showGrid(), (this.hasVisited = !0);
          },
        })
          .to(
            this.sphere.scale,
            { x: 500, y: 500, z: 500, duration: this.hasVisited ? 2 : 3, ease: "expo.out" },
            0,
          )
          .to(
            this.introTextGroup.children[0].material.uniforms.u_opacity,
            { value: 1, duration: 0.25, ease: "expo.out" },
            this.hasVisited ? "<1" : "<",
          )
          .to(
            this.introTextGroup.children[0].material.uniforms.u_strength,
            { value: 0, duration: 0.2, ease: "power2.out" },
            ">0.5",
          )
          .to(this.introTextGroup.children[0].position, { x: this.unseenWordPos }, ">0.3")
          .to(this.introTextGroup.children[1].position, { x: this.worldWordPos }, "<")
          .to(this.introTextGroup.children[1].material, { opacity: 1 }, "<")),
        this.hasVisited ||
          this.introTimeline
            .set(this.dom.introWrap, { visibility: "visible" }, "<")
            .fromTo(this.dom.introSvg, { rotateY: 90 }, { rotateY: 0 }, "<")
            .fromTo(
              this.dom.introText,
              { rotateZ: 5, y: "100%" },
              { rotateZ: 0, y: "0%", ease: "expo.out" },
              "<",
            );
    }
    showGrid() {
      this.introFinished &&
        (this.showGridPlayed ||
          ((this.showGridPlayed = !0),
          (this.showGridTimeline = l.ZP.timeline({
            delay: this.hasVisited ? 0 : 1.5,
            defaults: { ease: "expo.inOut", duration: 1.5 },
            onComplete: () => {
              (this.updateIntroText = !1),
                (this.introTextGroup.visible = !1),
                (this.introPass.enabled = !1);
            },
          })
            .to(
              this.introPass.uniforms.u_strength,
              { value: 0, duration: 1, ease: "power2.inOut" },
              0,
            )
            .to(this.sphere.scale, { x: 700, y: 700, z: 700 }, 0)
            .to(this.introTextGroup.children[0].material.uniforms.u_opacity, { value: 0 }, "<")
            .to(this.introTextGroup.children[1].material, { opacity: 0 }, "<")
            .to(this.dom.introSvg, { rotateY: 90 }, "<")
            .to(this.dom.introText, { rotateZ: 5, y: "100%" }, "<")
            .to(this.dom.introWrap, { autoAlpha: 0, duration: 0.5 }, "<0.5")
            .to(this.items.position, { z: 0, duration: 1.5, ease: "power4.out" }, 0.4)
            .to(this.options, { cameraMovementMultiplier: 0.5 }, "<")
            .to(
              o.Gl.cssRenderer.domElement,
              { autoAlpha: 1, duration: 0.5, ease: "power2.out" },
              "<",
            )
            .call(
              () => {
                (this.allowControl = !0),
                  this.cursor &&
                    l.ZP.to(this.cursor.scale, {
                      x: this.cursor.originalScale,
                      y: this.cursor.originalScale,
                      z: this.cursor.originalScale,
                      ease: "elastic.out(1, 0.3)",
                      duration: 2,
                    });
              },
              null,
              1,
            ))));
    }
    addItems() {
      (this.items = new s.ZAu()),
        (this.items.position.z = -this.camera.far),
        (this.gridMap = { columns: [], rows: [] }),
        (this.itemCount = Math.pow(Math.round(Math.sqrt(2 * this.media.length)), 2)),
        (this.itemCount = this.itemCount < 25 ? 25 : this.itemCount);
      const e = Math.sqrt(this.itemCount);
      let t = 0,
        i = 0,
        o = 0,
        n = 0;
      const r = 100 + Math.round(this.itemCount / 2);
      (this.loopCount = new s.FM8(r, r)),
        (this.camera.position.x = this.sectionWidth * this.loopCount.x),
        (this.camera.position.y = this.sectionHeight * this.loopCount.y);
      for (let r = 0; r < this.itemCount; r++) {
        this.gridMap.columns[o] || (this.gridMap.columns[o] = []),
          this.gridMap.rows[n] || (this.gridMap.rows[n] = []);
        const a = new s.ZAu();
        a.offsetPosition = new s.Pa4();
        const l = new Vi(this.mediaMaterial, ss(ss({}, this.media[t]), {}, { index: r }));
        l.updateTexture(this.assets.itemTextures[t]),
          l.position.set(
            s.M8C.randInt(-125, 125),
            s.M8C.randInt(-125, 125),
            s.M8C.randInt(-50, 50),
          ),
          (l.originalPosition = l.position.clone()),
          a.add(l),
          this.gridMap.columns[o].push(a),
          this.gridMap.rows[n].push(a),
          this.items.add(a),
          this.clickableItems.push(l),
          t++,
          i++,
          o++,
          o === e && (o = 0),
          i % e == 0 && n++,
          t === this.media.length && (t = 0);
      }
      this.updatePositions(!0), this.scene.add(this.items), this.resourceTracker.track(this.items);
    }
    buildNavHands() {
      (this.navHands = new s.ZAu()),
        (this.navHands.position.z = 290),
        (this.handMaterial = new s.jyz({
          vertexShader: Ki,
          fragmentShader: Xi,
          uniforms: {
            uMatcapMap: { value: this.assets.textures.pointer },
            uMatcap: { value: o.Gl.assets.textures.matcapBlack },
            uAlpha: { value: 0 },
          },
          depthTest: !1,
          transparent: !0,
        })),
        (this.prevHand = new ts(
          this.assets.models.pointer.geometry.clone(),
          this.handMaterial,
          "prev",
          this.options.navHandsSpaceFromCenter,
        )),
        this.navHands.add(this.prevHand),
        (this.nextHand = new ts(
          this.assets.models.pointer.geometry.clone(),
          this.handMaterial,
          "next",
          this.options.navHandsSpaceFromCenter,
        )),
        this.navHands.add(this.nextHand),
        this.detailsScene.add(this.navHands),
        this.resourceTracker.track(this.navHands);
    }
    buildCursor() {
      o.isTouch ||
        ((this.cursor = new s.ZAu()),
        (this.cursor.grab = new s.Kj0(
          this.assets.models.grab.geometry,
          new s.jyz({
            vertexShader: Ki,
            fragmentShader: Xi,
            uniforms: {
              uMatcapMap: { value: this.assets.textures.grab },
              uMatcap: { value: o.Gl.assets.textures.matcapBlack },
              uAlpha: { value: 1 },
            },
            depthTest: !1,
            transparent: !0,
          }),
        )),
        this.cursor.add(this.cursor.grab),
        (this.cursor.grabbing = new s.Kj0(
          this.assets.models.grabbing.geometry,
          new s.jyz({
            vertexShader: Ki,
            fragmentShader: Xi,
            uniforms: {
              uMatcapMap: { value: this.assets.textures.grabbing },
              uMatcap: { value: o.Gl.assets.textures.matcapBlack },
              uAlpha: { value: 1 },
            },
            depthTest: !1,
            transparent: !0,
          }),
        )),
        (this.cursor.grabbing.visible = !1),
        this.cursor.add(this.cursor.grabbing),
        (this.cursor.pointer = new s.Kj0(
          this.assets.models.pointer.geometry.clone(),
          new s.jyz({
            vertexShader: Ki,
            fragmentShader: Xi,
            uniforms: {
              uMatcapMap: { value: this.assets.textures.pointer },
              uMatcap: { value: o.Gl.assets.textures.matcapBlack },
              uAlpha: { value: 1 },
            },
            depthTest: !1,
            transparent: !0,
          }),
        )),
        (this.cursor.pointer.visible = !1),
        this.cursor.add(this.cursor.pointer),
        (this.cursor.renderOrder = 100),
        (this.cursor.position.z = 0),
        (this.cursor.originalScale = 20),
        this.cursor.scale.setScalar(0),
        this.resourceTracker.track(this.cursor),
        this.scene.add(this.cursor));
    }
    addDetails() {
      (this.details = new ut(f(".js-details"))),
        this.resourceTracker.track(this.details),
        o.Gl.cssScene.add(this.details);
    }
    addSphere() {
      const e = new s.TOt(new s.Aip(1, 50, 28)),
        t = new s.nls({ color: 3881787 });
      (this.sphere = new s.ejS(e, t)),
        this.sphere.scale.setScalar(50),
        (this.sphere.position.z = -450),
        this.scene.add(this.sphere);
    }
    addIntroPost() {
      (this.renderPass = new qi.C(this.scene, this.camera)),
        (this.renderPass.name = "World"),
        (this.renderPass.enabled = this.firstLoad),
        (this.savePass = new $i.o(
          new s.dd2(
            o.window.w * o.Gl.renderer.getPixelRatio(),
            o.window.fullHeight * o.Gl.renderer.getPixelRatio(),
            { minFilter: s.wem, magFilter: s.wem, depthBuffer: !1 },
          ),
        )),
        (this.savePass.name = "World Final"),
        (this.savePass.enabled = !1),
        (this.transitionPass = new ot.T(
          new s.jyz({
            vertexShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
            fragmentShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform sampler2D u_fromScene;\nuniform sampler2D u_toScene;\nuniform float u_progress;\nuniform float u_time;\nuniform sampler2D u_noise;\n\nfloat circle(in vec2 _st, in float _scale, in float _radius, in float _fade){\n    vec2 dist = (_st-vec2(0.5)) / _scale;\n\treturn 1.-smoothstep(_radius-(_radius*_fade),\n                         _radius+(_radius*_fade),\n                         dot(dist,dist)*4.0);\n}\n\nvec4 mod289(vec4 x){return x - floor(x * (1.0 / 289.0)) * 289.0;}\nvec4 perm(vec4 x){return mod289(((x * 34.0) + 1.0) * x);}\n\nfloat noise(vec3 p){\n    vec3 a = floor(p);\n    vec3 d = p - a;\n    d = d * d * (3.0 - 2.0 * d);\n\n    vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);\n    vec4 k1 = perm(b.xyxy);\n    vec4 k2 = perm(k1.xyxy + b.zzww);\n\n    vec4 c = k2 + a.zzzz;\n    vec4 k3 = perm(c);\n    vec4 k4 = perm(c + 1.0);\n\n    vec4 o1 = fract(k3 * (1.0 / 41.0));\n    vec4 o2 = fract(k4 * (1.0 / 41.0));\n\n    vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);\n    vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);\n\n    return o4.y * d.y + o4.x * (1.0 - d.y);\n}\n\n//2D (returns 0 - 1)\nfloat random2d(vec2 n) { \n    return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);\n}\n\nfloat randomRange (in vec2 seed, in float min, in float max) {\n\t\treturn min + random2d(seed) * (max - min);\n}\n\n// return 1 if v inside 1d range\nfloat insideRange(float v, float bottom, float top) {\n   return step(bottom, v) - step(top, v);\n}\n\n//inputs\nfloat SPEED = 0.3; //0 - 1 speed\n\nvoid main() {\n\tvec2 uv = vUv;\n\n\tfloat time = floor(u_time * SPEED * 60.0);\n    \n    //copy orig\n    vec3 outCol = texture2D(u_toScene, uv).rgb;\n\n\tfloat AMT = u_progress * 0.7;\n    \n    //randomly offset slices horizontally\n    float maxOffset = AMT/2.0;\n\tvec2 uvOff;\n    for (int i = 0; i < 2; i += 1) {\n        float sliceY = random2d(vec2(time , 2345.0 + float(i)));\n        float sliceH = random2d(vec2(time , 9035.0 + float(i))) * 0.25;\n        float hOffset = randomRange(vec2(time , 9625.0 + float(i)), -maxOffset, maxOffset);\n        uvOff = uv;\n        uvOff.x += hOffset;\n        if (insideRange(uv.y, sliceY, fract(sliceY+sliceH)) == 1.0 ){\n        \toutCol = texture2D(u_toScene, uvOff).rgb;\n        }\n    }\n    \n    //do slight offset on one entire channel\n    float maxColOffset = AMT/50.0;\n    float rnd = random2d(vec2(time , 9545.0));\n    vec2 colOffset = vec2(randomRange(vec2(time , 9545.0),-maxColOffset,maxColOffset), \n                       randomRange(vec2(time , 7205.0),-maxColOffset,maxColOffset));\n    if (rnd < 0.33){\n        outCol.r = texture2D(u_toScene, uv + colOffset).r;\n        \n    }else if (rnd < 0.66){\n        outCol.g = texture2D(u_toScene, uv + colOffset).g;\n        \n    } else{\n        outCol.b = texture2D(u_toScene, uv + colOffset).b;  \n    }\n\n\tfloat n1 = noise(vec3(vUv * (16.2412), 0.5));\n    float n2 = noise(vec3(vUv * 7.633, u_time * 0.35 + n1));\n\n\tvec2 circleUv = vec2(vec2(vUv - vec2(0.5)) / 1.5 + vec2(0.5));\n\tvec2 circleUv2 = vec2(vec2(vUv - vec2(0.5)) / 1.8 + vec2(0.5));\n\tfloat noiseReveal = circle(circleUv, u_progress + 0.001, u_progress + n2, 0.1);\n    float noiseEdge = circle(circleUv2, u_progress + 0.001, u_progress + n2, 0.5);\n\n\tvec4 worldCol = texture2D(u_fromScene, vUv);\n\n\t// vec4 origCol = texture2D( u_toScene, vUv );\n\tvec4 origCol = vec4(outCol, 1.);\n    vec3 baseColor = origCol.rgb * clamp(noiseEdge * 2., 1., 1.5);\n    vec3 revealColor = worldCol.rgb;\n\n    gl_FragColor = mix(vec4(baseColor, origCol.a), vec4(revealColor, 1.), noiseReveal);\n}",
            uniforms: {
              u_fromScene: { value: this.savePass.renderTarget.texture },
              u_toScene: { value: null },
              u_noise: { value: o.Gl.assets.textures.gradientNoise },
              u_progress: { value: 0 },
              u_time: { value: 0 },
            },
            transparent: !0,
          }),
        )),
        (this.transitionPass.name = "World Transition"),
        (this.transitionPass.enabled = !1),
        (this.introPass = new ot.T(
          new s.jyz({
            vertexShader: it,
            fragmentShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform sampler2D tDiffuse;\nuniform sampler2D u_noise;\nuniform float u_time;\nuniform float u_strength;\n\n#define pi 3.1415926\n\nvec2 glitch(vec2 uv, float s)\n{\n    float v = pow(0.5 - 0.5 * cos(2.0 * pi * uv.y * 10.), 50.0) * sin(2.0 * pi * uv.y * 0.5);\n    uv.x += v * s * 0.1;\n    return uv;\n}\n\nvoid main() {\n\tfloat t = u_time / 10.;\n\n\tvec2 uv = vUv;\n    \n    float r = texture2D(u_noise, vec2(t, 0.0)).x;\n    float jitter = texture2D(u_noise, vec2(t * 5., 0.0)).x;\n    uv = glitch(uv + vec2(0.0, fract(t * 2.0)), 5.0 * sign(r) * pow(abs(r), 5.0) * u_strength) - vec2(0.0, fract(t * 2.0));\n\tuv.x += jitter * 0.001 * u_strength;\n    \n    vec3 col;\n\n\tvec2 rgbOffset = vec2(jitter * 0.003, 0.001) * u_strength;\n\n    col.r = texture2D(tDiffuse, uv + rgbOffset).r;\n    col.g = texture2D(tDiffuse, uv).g;\n    col.b = texture2D(tDiffuse, uv - rgbOffset).b;\t\n\t\n\tfloat c = 1.;\n\n\tfloat scanlineSpeed = u_time * 10.;\n\t\n\tc += 2. * sin(scanlineSpeed + uv.y * 1000.);\n\tc += 1. * sin(scanlineSpeed + uv.y * 999.);\n\n\tfloat x = uv.x * uv.y * 1.0 *  1000.0;\n    x = mod( x, 13.0 ) * mod( x, 123.0 );\n    float dx = mod( x, 0.01 );\n    vec3 cResult = col.rgb + col.rgb * clamp( 0.1 + dx * 100.0, 0.0, 1.0 );\n    vec2 sc = vec2( sin( uv.y * 1500. + scanlineSpeed ), cos( uv.y * 1500. + scanlineSpeed ) );\n    cResult += col.rgb * vec3( sc.x, sc.y, sc.x ) * 2.;\n    cResult = col.rgb + clamp( 0.3, 0.0, 1.0 ) * ( cResult - col.rgb ) * u_strength;\n\t\n\tgl_FragColor = vec4(cResult, 1.);\n}",
            uniforms: {
              tDiffuse: { value: null },
              u_strength: { value: 1 },
              u_noise: { value: o.Gl.assets.textures.gradientNoise },
              u_time: o.Gl.globalUniforms.u_time,
            },
            transparent: !0,
          }),
        )),
        (this.introPass.name = "World Intro"),
        (this.introPass.enabled = !1),
        o.Gl.composerPasses.add(this.renderPass, 50),
        o.Gl.composerPasses.add(this.introPass, 55),
        o.Gl.composerPasses.add(this.savePass, 56),
        o.Gl.composerPasses.add(this.transitionPass, 57);
    }
    addPost() {
      (this.renderDetails = new qi.C(this.detailsScene, this.camera)),
        (this.renderDetails.clear = !1),
        (this.renderDetails.clearDepth = !0),
        (this.renderDetails.enabled = !1),
        (this.renderDetails.name = "World Details"),
        (this.edgeWarpParams = { strength: 0.6 }),
        (this.edgeWarp = new ot.T({
          uniforms: { tDiffuse: { value: null }, u_strength: { value: 0 }, u_scale: { value: 1 } },
          fragmentShader:
            "precision highp float;\n#define GLSLIFY 1\n\nuniform sampler2D tDiffuse;\nuniform float u_strength;\nuniform float u_scale;\nvarying vec2 vUv;\n\nvec2 barrelPincushion(vec2 uv, float strength) {\n    vec2 st = uv - 0.5;\n    float theta = atan(st.x, st.y);\n    float radius = sqrt(dot(st, st));\n    radius *= 1.0 + strength * (radius * radius);\n\n    return 0.5 + radius * vec2(sin(theta), cos(theta));\n}\n\nvoid main() {\n\n    vec2 scaleOrigin = vec2(0.5, 0.5);\n\n    gl_FragColor = texture2D(tDiffuse, barrelPincushion(vec2(vec2(vUv - scaleOrigin) / u_scale + scaleOrigin), u_strength));\n\n}",
          vertexShader:
            "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n\n}",
        })),
        (this.edgeWarp.name = "World Edge Warp"),
        (this.scanlines = new ot.T({
          uniforms: {
            tDiffuse: { value: null },
            time: { value: 0 },
            u_strength: { value: 0 },
            u_color: { value: new s.Ilk(16776960) },
          },
          fragmentShader:
            "precision highp float;\n#define GLSLIFY 1\n\nuniform sampler2D tDiffuse;\nuniform float time;\nuniform float u_strength;\nuniform vec3 u_color;\nvarying vec2 vUv;\n\nvoid main() {\n\n\tvec2 pos = vUv;\n\t\n\tvec4 origcol = texture2D(tDiffuse, pos);\n    vec3 col;\n\n    col.r = texture2D(tDiffuse, vec2(pos.x+0.001,pos.y)).x;\n    col.g = texture2D(tDiffuse, vec2(pos.x+0.000,pos.y)).y;\n    col.b = texture2D(tDiffuse, vec2(pos.x-0.001,pos.y)).z;\t\n\t\n\tfloat c = 1.;\n\t\n\tc += 2. * sin(time * 4. + pos.y * 1000.);\n\tc += 1. * sin(time * 4. + pos.y * 999.);\n\t\n\t//vignetting\n\tc *= sin(pos.x*3.15);\n\tc *= sin(pos.y*3.);\n\tc *= 1.;\n\t\n\tgl_FragColor = mix(origcol, vec4(col.x * c * u_color.r, col.y * c * u_color.g, col.z * c * u_color.b, origcol.a), u_strength);\n}",
          vertexShader:
            "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n\n}",
        })),
        (this.scanlines.name = "World Scanlines"),
        (this.scanlines.enabled = !1),
        (this.afterImagePass = new es()),
        o.Gl.composerPasses.add(this.afterImagePass, 51),
        o.Gl.composerPasses.add(this.edgeWarp, 52),
        o.Gl.composerPasses.add(this.scanlines, 53),
        o.Gl.composerPasses.add(this.renderDetails, 54);
    }
    checkVisibility() {
      this.camera.updateMatrixWorld(),
        this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert(),
        this.cameraViewProjectionMatrix.multiplyMatrices(
          this.camera.projectionMatrix,
          this.camera.matrixWorldInverse,
        ),
        this.frustum.setFromProjectionMatrix(this.cameraViewProjectionMatrix),
        (this.visibleItems = []);
      for (let e = 0; e < this.items.children.length; e++) {
        const t = this.items.children[e];
        this.frustum.intersectsObject(t.children[0]) && this.visibleItems.push(t);
      }
    }
    updatePositions(e = !1) {
      const t = Math.round(this.camera.position.x / this.sectionWidth),
        i = Math.round(this.camera.position.y / this.sectionHeight);
      let s = 0;
      if (t !== this.loopCount.x || e) {
        (this.loopCount.x = t), (s = this.sectionWidth * this.loopCount.x);
        for (let e = 0; e < this.gridMap.columns.length; e++)
          for (let t = 0; t < this.gridMap.columns[e].length; t++)
            this.gridMap.columns[Math.abs(e + this.loopCount.x) % this.gridMap.columns.length][
              t
            ].position.x = this.sectionWidth * (e - 2) + s;
      }
      if (i !== this.loopCount.y || e) {
        (this.loopCount.y = i), (s = this.sectionHeight * this.loopCount.y);
        for (let e = 0; e < this.gridMap.rows.length; e++)
          for (let t = 0; t < this.gridMap.rows[e].length; t++)
            this.gridMap.rows[Math.abs(e + this.loopCount.y) % this.gridMap.rows.length][
              t
            ].position.y = this.sectionHeight * (e - 2) + s;
      }
    }
    updateProximity() {
      if (!this.itemOpen)
        for (let e = 0; e < this.visibleItems.length; e++) {
          const t = this.visibleItems[e];
          (t.offsetPosition.x = t.position.x + t.children[0].position.x - this.camera.position.x),
            (t.offsetPosition.y = t.position.y + t.children[0].position.y - this.camera.position.y);
          const i = o.mouse.gl.distanceTo(t.offsetPosition);
          t.children[0].position.z = s.M8C.lerp(
            t.children[0].position.z,
            t.children[0].originalPosition.z - 0.15 * i,
            0.05,
          );
        }
    }
    updateCamera() {
      (this.camera.position.x = s.M8C.lerp(this.camera.position.x, this.dragPos.x, 0.15)),
        (this.camera.position.y = s.M8C.lerp(this.camera.position.y, this.dragPos.y, 0.15)),
        (this.camera.position.z = this.initialCameraZ),
        this.camera.lookAt(this.camera.position),
        this.camera.translateZ(this.options.cameraTranslateZ),
        o.isTouch ||
          (this.camera.translateZ(
            -this.options.cameraZOffset * this.options.cameraMovementMultiplier,
          ),
          this._e.set(
            this.smoothMouse.y *
              this.options.mouseMoveAngleY *
              this.options.cameraMovementMultiplier,
            -this.smoothMouse.x *
              this.options.mouseMoveAngleX *
              this.options.cameraMovementMultiplier,
            0,
          ),
          this._q.setFromEuler(this._e),
          this.camera.quaternion.multiply(this._q),
          this._e.set(
            0,
            0,
            -0.05 *
              (this.smoothMouse.x - this.smoothMouse2.x) *
              this.options.cameraMovementMultiplier,
          ),
          this._q.setFromEuler(this._e),
          this.camera.quaternion.multiply(this._q),
          this.camera.translateZ(
            this.options.cameraZOffset * this.options.cameraMovementMultiplier,
          ),
          this.camera.updateMatrixWorld());
    }
    updateRaycaster() {
      if (this.allowControl) {
        if ((this.raycaster.setFromCamera(o.mouse.glNormalized, this.camera), this.itemOpen))
          return (
            (this.hoveringPrev = this.raycaster.ray.intersectsBox(this.prevHand.bbox)),
            (this.hoveringNext = this.raycaster.ray.intersectsBox(this.nextHand.bbox)),
            this.hoveringNext &&
              this.hoveredHand !== this.nextHand &&
              ((this.hoveredHand = this.nextHand), this.hoveredHand.onHover()),
            this.hoveringPrev &&
              this.hoveredHand !== this.prevHand &&
              ((this.hoveredHand = this.prevHand), this.hoveredHand.onHover()),
            this.hoveringPrev ||
              this.hoveringNext ||
              !1 === this.hoveredHand ||
              (this.hoveredHand.reset(), (this.hoveredHand = !1)),
            void (
              this.hoveredHand &&
              !o.isTouch &&
              this.hoveredHand.updateHoverRotation(this.raycaster.ray.direction)
            )
          );
        if (o.isTouch || !this.pointerDown)
          if (
            ((this.intersects = this.raycaster.intersectObjects(this.clickableItems, !1)),
            this.intersects.length > 0 && this.hoveredItem !== this.intersects[0].object)
          ) {
            if (
              "video" === this.hoveredItem.assetType &&
              !this.hoveredItem.material.uniforms.u_texture.value.image.paused
            ) {
              const e = this.hoveredItem;
              l.ZP.to(this.hoveredItem.material.uniforms.u_texture.value.image, {
                volume: 0,
                duration: 0.2,
                onComplete: () => {
                  e.material.uniforms.u_texture.value.image.pause();
                },
              });
            }
            (this.hoveredItem = this.intersects[0].object),
              "video" === this.hoveredItem.assetType &&
                this.hoveredItem.material.uniforms.u_texture.value.image.paused &&
                ((this.hoveredItem.material.uniforms.u_texture.value.image.muted = !1),
                (this.hoveredItem.material.uniforms.u_texture.value.image.volume = 0),
                this.hoveredItem.material.uniforms.u_texture.value.image.play(),
                l.ZP.to(this.hoveredItem.material.uniforms.u_texture.value.image, {
                  volume: 1,
                  duration: 0.2,
                })),
              this.cursor &&
                ((this.cursor.grab.visible = !1),
                (this.cursor.grabbing.visible = !1),
                (this.cursor.pointer.visible = !0));
          } else if (0 === this.intersects.length && !1 !== this.hoveredItem) {
            if (
              "video" === this.hoveredItem.assetType &&
              !this.hoveredItem.material.uniforms.u_texture.value.image.paused
            ) {
              const e = this.hoveredItem;
              l.ZP.to(this.hoveredItem.material.uniforms.u_texture.value.image, {
                volume: 0,
                duration: 0.2,
                onComplete: () => {
                  e.material.uniforms.u_texture.value.image.pause();
                },
              });
            }
            this.cursor &&
              ((this.cursor.grab.visible = !0),
              (this.cursor.grabbing.visible = !1),
              (this.cursor.pointer.visible = !1)),
              (this.hoveredItem = !1);
          }
      }
    }
    updateDetails() {
      this.openItem.options.show_caption
        ? ((this.dom.detailsTitle.style.display = "none"),
          (this.dom.detailsAuthorWrap.style.display = "none"),
          (this.dom.detailsCaption.style.display = "block"),
          (this.dom.detailsCaption.innerHTML = this.openItem.options.caption))
        : ((this.dom.detailsTitle.innerHTML = this.openItem.options.title),
          (this.dom.detailsTitle.style.display = "block"),
          this.openItem.options.author.length
            ? ((this.dom.detailsAuthor.innerHTML = this.openItem.options.author),
              (this.dom.detailsAuthorWrap.style.display = "block"))
            : (this.dom.detailsAuthorWrap.style.display = "none"),
          (this.dom.detailsCaption.style.display = "none")),
        "" !== this.openItem.options.link
          ? ((this.dom.detailsBtn.href = this.openItem.options.link),
            (this.dom.detailsBtn.style.visibility = "visible"))
          : (this.dom.detailsBtn.style.visibility = "hidden");
    }
    switchItem(e) {
      if (!this.itemOpen) return;
      (this.allowSwitch = !1),
        clearTimeout(this.allowSwitchTimeout),
        (this.allowSwitchTimeout = setTimeout(() => {
          this.allowSwitch = !0;
        }, 1e3)),
        l.ZP.killTweensOf([this.prevHand.position, this.nextHand.position]);
      const t = this.openItem,
        i = e ? 1 : -1;
      let o = t.options.index + i;
      o === this.itemCount ? (o = 0) : -1 === o && (o = this.itemCount - 1),
        (this.openItem = this.clickableItems[o]),
        (this.dragPos.x = this.openItem.parent.position.x + this.openItem.position.x),
        (this.dragPos.y = this.openItem.parent.position.y + this.openItem.position.y),
        this.prevHand.updateBox3(this.dragPos),
        this.nextHand.updateBox3(this.dragPos),
        this.updateDetails();
      const n = this.openItem.options.color;
      this.detailsScene.add(this.openItem.parent), this.items.add(t.parent);
      const r = this.openItem.geometry.boundingBox.max,
        a = e ? this.nextHand : this.prevHand;
      a.spinCount++,
        "video" !== t.assetType ||
          t.material.uniforms.u_texture.value.image.paused ||
          l.ZP.to(t.material.uniforms.u_texture.value.image, {
            volume: 0,
            duration: 0.4,
            onComplete: () => {
              t.material.uniforms.u_texture.value.image.pause();
            },
          }),
        "video" === this.openItem.assetType &&
          this.openItem.material.uniforms.u_texture.value.image.paused &&
          ((this.openItem.material.uniforms.u_texture.value.image.muted = !1),
          (this.openItem.material.uniforms.u_texture.value.image.volume = 0),
          this.openItem.material.uniforms.u_texture.value.image.play(),
          l.ZP.to(this.openItem.material.uniforms.u_texture.value.image, {
            volume: 1,
            duration: 0.4,
          })),
        (this.switchTimeline = l.ZP.timeline({ defaults: { ease: "expo.out", duration: 0.75 } })
          .to(t.position, { duration: 1, z: t.originalPosition.z }, 0)
          .to(t.scale, { duration: 1, x: t.originalScale.x, y: t.originalScale.y }, 0)
          .to(this.openItem.position, { duration: 1, z: 300 }, 0)
          .to(
            this.openItem.scale,
            { duration: 1, x: this.options.openItemScale, y: this.options.openItemScale },
            0,
          )
          .to(this.scanlines.uniforms.u_color.value, { duration: 1, r: n.r, g: n.g, b: n.b }, 0)
          .to(this.navHands.position, { x: this.dragPos.x, y: this.dragPos.y }, 0)
          .to(this.details.position, { x: this.dragPos.x, y: this.dragPos.y }, 0)
          .to(this.dom.detailsTitleWrap, { y: -r.y * this.options.openItemScale - 140 }, 0)
          .to(this.dom.detailsMeta, { y: r.y * this.options.openItemScale + 140 }, 0)
          .to(
            a.mesh.rotation,
            { x: s.M8C.degToRad(e ? 0 : 180) + s.M8C.degToRad(360) * a.spinCount },
            0,
          ));
    }
    showItem() {
      this.openTimeline && this.openTimeline.kill(),
        (this.dragPos.x = this.openItem.parent.position.x + this.openItem.position.x),
        (this.dragPos.y = this.openItem.parent.position.y + this.openItem.position.y),
        this.prevHand.updateBox3(this.dragPos),
        this.nextHand.updateBox3(this.dragPos),
        this.updateDetails();
      const e = this.openItem.geometry.boundingBox.max;
      l.ZP.set(this.details.position, { x: this.dragPos.x, y: this.dragPos.y, z: 0 }),
        l.ZP.set(this.dom.detailsTitleWrap, { y: -e.y * this.options.openItemScale - 140 }),
        l.ZP.set(this.dom.detailsMeta, { y: e.y * this.options.openItemScale + 140 }),
        this.navHands.position.set(this.dragPos.x, this.dragPos.y, -10),
        this.cursor && (this.cursor.visible = !1),
        this.scanlines.uniforms.u_color.value.copy(this.openItem.options.color),
        (this.renderDetails.enabled = !0),
        (this.scanlines.enabled = !0),
        this.detailsScene.add(this.openItem.parent),
        (this.openTimeline = l.ZP.timeline({ defaults: { ease: "expo.out", duration: 1.5 } })
          .to(this.openItem.position, { duration: 2, z: 300 }, 0)
          .to(
            this.openItem.scale,
            { duration: 2, x: this.options.openItemScale, y: this.options.openItemScale },
            0,
          )
          .to(this.scanlines.uniforms.u_strength, { value: 1 }, 0)
          .to(this.edgeWarp.uniforms.u_strength, { value: this.edgeWarpParams.strength }, 0)
          .to(this.edgeWarp.uniforms.u_scale, { value: 1.2 }, 0)
          .to(
            this.camera.scale,
            {
              duration: 2,
              x: this.camera.originalScale.x + 0.35,
              y: this.camera.originalScale.y + 0.35,
            },
            0,
          )
          .to(this.options, { duration: 2, cameraMovementMultiplier: 1 }, 0)
          .to(this.navHands.position, { z: 290, duration: 2 }, 0.2)
          .to(this.prevHand.position, { x: this.prevHand.originalPosition.x, duration: 1.8 }, 0.2)
          .to(this.nextHand.position, { x: this.nextHand.originalPosition.x, duration: 1.8 }, 0.2)
          .to(
            this.handMaterial.uniforms.uAlpha,
            {
              value: 1,
              duration: 1.8,
              onComplete: () => {
                (this.prevHand.renderOrder = 10), (this.nextHand.renderOrder = 10);
              },
            },
            0.2,
          )
          .to(this.details.position, { z: 200, duration: 1.5, ease: "expo.out" }, 0.5)
          .to(this.details.element, { autoAlpha: 1, duration: 1 }, 0.5)),
        this.cursor && this.openTimeline.to(this.cursor.scale, { x: 0, y: 0, z: 0 }, 0);
    }
    hideItem() {
      var e;
      if (!this.openItem) return;
      if (null !== (e = this.switchTimeline) && void 0 !== e && e.isActive()) return;
      const t = this.openItem;
      (this.openItem = !1),
        this.openTimeline && this.openTimeline.kill(),
        (this.prevHand.spinCount = 0),
        (this.nextHand.spinCount = 0),
        (this.prevHand.rotation.x = 0),
        (this.nextHand.rotation.x = 0),
        this.cursor && (this.cursor.visible = !0),
        (this.openTimeline = l.ZP.timeline({
          defaults: { ease: "expo.inOut", duration: 1.5 },
          onComplete: () => {
            this.itemOpen || ((this.renderDetails.enabled = !1), (this.scanlines.enabled = !1));
          },
        })
          .to(t.position, { duration: 1.1, z: t.originalPosition.z }, 0)
          .to(t.scale, { duration: 1.1, x: t.originalScale.x, y: t.originalScale.y }, 0)
          .to(this.camera.rotation, { x: 0, y: 0, z: 0 }, 0)
          .to(this.options, { cameraMovementMultiplier: 0.5 }, 0)
          .to(this.scanlines.uniforms.u_strength, { value: 0 }, 0)
          .to(this.edgeWarp.uniforms.u_strength, { value: 0 }, 0)
          .to(this.edgeWarp.uniforms.u_scale, { value: 1 }, 0)
          .to(
            this.camera.scale,
            { x: this.camera.originalScale.x, y: this.camera.originalScale.y },
            0,
          )
          .call(
            () => {
              (this.prevHand.renderOrder = 0), (this.nextHand.renderOrder = 0);
            },
            null,
            0,
          )
          .to(this.navHands.position, { z: -10, duration: 1.1 }, 0)
          .to(
            this.prevHand.position,
            { x: o.mq.sm.matches ? 0 : this.prevHand.originalPosition.x + 40 },
            0,
          )
          .to(
            this.nextHand.position,
            { x: o.mq.sm.matches ? 0 : this.nextHand.originalPosition.x - 40 },
            0,
          )
          .to(this.handMaterial.uniforms.uAlpha, { value: 0, duration: 1.35 }, 0)
          .to(this.details.position, { duration: 0.8, z: 0 }, 0)
          .to(this.details.element, { duration: 0.65, autoAlpha: 0 }, 0)
          .call(
            () => {
              this.itemOpen = !1;
            },
            null,
            0.2,
          )
          .call(
            () => {
              (this.openItem && this.openItem === t) || this.items.add(t.parent);
            },
            null,
            1.1,
          )),
        this.cursor &&
          this.openTimeline.to(
            this.cursor.scale,
            {
              x: this.cursor.originalScale,
              y: this.cursor.originalScale,
              z: this.cursor.originalScale,
              duration: 0.5,
            },
            1,
          );
    }
    addIntroEvents() {
      o.RAFCollection.add(this.introRaf, 70), n.on(o.events.RESIZE, this.onResize);
    }
    removeIntroEvents() {
      o.RAFCollection.remove(this.introRaf), n.off(o.events.RESIZE, this.onResize);
    }
    addEvents() {
      o.RAFCollection.add(this.onRaf, 80),
        n.on(o.events.MOUSEMOVE, this.onPointerMove),
        n.on(o.events.MOUSEDRAG, this.onPointerDrag),
        n.on(o.events.MOUSEDOWN, this.onPointerDown),
        n.on(o.events.MOUSEUP, this.onPointerUp),
        n.on("wheel", window, this.onWheel),
        n.on("keyup", window, this.onKeyUp),
        n.delegate("mouseenter", "a, button", this.onLinkEnter),
        n.delegate("mouseleave", "a, button", this.onLinkLeave);
    }
    renderIntroText(e) {
      this.updateIntroText &&
        ((this.introTextGroup.position.x = this.camera.position.x),
        (this.introTextGroup.position.y = this.camera.position.y),
        (this.introTextGroup.children[0].material.uniforms.u_time.value = e));
    }
    updateCursorPosition() {
      this.cursor &&
        ((this.cursor.position.x = s.M8C.lerp(
          this.cursor.position.x,
          o.mouse.gl.x * this.camera.scale.x * 1.1 + this.dragPos.x,
          0.15,
        )),
        (this.cursor.position.y = s.M8C.lerp(
          this.cursor.position.y,
          o.mouse.gl.y * this.camera.scale.x * 1.1 + this.dragPos.y,
          0.15,
        )),
        (this.cursor.rotation.x = 0.03 * -this.mouseVelocity.y),
        (this.cursor.rotation.y = 0.02 * this.mouseVelocity.x),
        (this.cursor.rotation.z = 0.01 * this.mouseVelocity.x));
    }
    scaleScene() {
      let e = 1920 / o.window.w;
      (e = s.M8C.clamp(e, 0.3, 2)),
        this.camera.scale.set(e, e, 1),
        (this.camera.originalScale = this.camera.scale.clone()),
        this.itemOpen &&
          ((this.camera.scale.x = this.camera.originalScale.x + 0.35),
          (this.camera.scale.y = this.camera.originalScale.y + 0.35));
    }
    setOpenItemScale() {
      ((o.window.w > o.window.h && o.window.h / o.window.w < 0.5) ||
        (o.window.w < o.window.h && o.window.w / o.window.h > 0.5)) &&
        (this.options.openItemScale = 1);
    }
    sampleVideos() {
      this.assets.itemTextures.forEach((e) => {
        e.image.play &&
          e.image.play().then(() => {
            e.image.pause();
          });
      });
    }
    load() {
      this.assets = { itemTextures: [], models: {}, textures: {} };
      const e = (e, t, i) => {
        if (this.assets.itemTextures[t]) return;
        const n = new s.fO1(e);
        o.Gl.renderer.initTexture(n),
          (this.assets.itemTextures[t] = n),
          e.pause(),
          (e.currentTime = 0),
          i();
      };
      for (let t = 0; t < window.worldData.length; t++)
        "image" === window.worldData[t].type
          ? "ktx2" === window.worldData[t].file.split(".").pop()
            ? o.AssetLoader.loadKtxTexture(window.worldData[t].file).then((e) => {
                this.assets.itemTextures[t] = e;
              })
            : o.AssetLoader.loadTexture(window.worldData[t].file).then((e) => {
                this.assets.itemTextures[t] = e;
              })
          : o.AssetLoader.add(
              new Promise((i) => {
                const s = document.createElement("video");
                (s.crossOrigin = ""),
                  (s.muted = !0),
                  (s.loop = !0),
                  (s.playsInline = !0),
                  s.addEventListener(
                    "loadeddata",
                    () => {
                      s.addEventListener(
                        "timeupdate",
                        () => {
                          e(s, t, i);
                        },
                        { once: !0 },
                      );
                    },
                    { once: !0 },
                  ),
                  s.addEventListener("error", () => {
                    e(s, t, i);
                  }),
                  o.isIOS &&
                    s.addEventListener(
                      "suspend",
                      () => {
                        e(s, t, i);
                      },
                      { once: !0 },
                    ),
                  (s.src = window.worldData[t].file),
                  s.load(),
                  s.play().catch((o) => {
                    console.error(o), e(s, t, i);
                  });
              }),
            );
      o.AssetLoader.loadGltf(ft("models/world/pointer.glb")).then((e) => {
        this.assets.models.pointer = e.scene.children[0];
      }),
        o.AssetLoader.loadGltf(ft("models/world/grab.glb")).then((e) => {
          this.assets.models.grab = e.scene.children[0];
        }),
        o.AssetLoader.loadGltf(ft("models/world/grabbing.glb")).then((e) => {
          this.assets.models.grabbing = e.scene.children[0];
        }),
        o.AssetLoader.loadTexture(ft("images/world/pointer.png")).then((e) => {
          this.assets.textures.pointer = e;
        }),
        o.AssetLoader.loadTexture(ft("images/world/grab.png")).then((e) => {
          this.assets.textures.grab = e;
        }),
        o.AssetLoader.loadTexture(ft("images/world/grabbing.png")).then((e) => {
          this.assets.textures.grabbing = e;
        });
    }
    destroy() {
      o.RAFCollection.remove(this.onRaf),
        n.off(o.events.MOUSEMOVE, this.onPointerMove),
        n.off(o.events.MOUSEDRAG, this.onPointerDrag),
        n.off(o.events.MOUSEDOWN, this.onPointerDown),
        n.off(o.events.MOUSEUP, this.onPointerUp),
        n.off("wheel", window, this.onWheel),
        n.off("keyup", window, this.onKeyUp),
        n.off("mouseenter", "a, button", this.onLinkEnter),
        n.off("mouseleave", "a, button", this.onLinkLeave),
        (this.renderDetails.enabled = !1),
        o.Gl.composerPasses.remove(this.renderDetails),
        (this.edgeWarp.enabled = !1),
        this.edgeWarp.fsQuad.dispose(),
        o.Gl.composerPasses.remove(this.edgeWarp),
        (this.scanlines.enabled = !1),
        this.scanlines.fsQuad.dispose(),
        o.Gl.composerPasses.remove(this.scanlines),
        (this.afterImagePass.enabled = !1),
        this.afterImagePass.dispose(),
        o.Gl.composerPasses.remove(this.afterImagePass),
        (this.renderPass.enabled = !1),
        (this.transitionPass.enabled = !1),
        (this.savePass.enabled = !1),
        (this.introPass.enabled = !1),
        (this.introPass.uniforms.u_strength.value = 1),
        this.resourceTracker.dispose(),
        this.camera.rotation.set(0, 0, 0),
        this.camera.scale.copy(this.camera.originalScale),
        (this.dom.introWrap.style.visibility = "hidden"),
        (this.clickableItems = []),
        (this.openItem = !1),
        (this.firstLoad = !1),
        (this.allowControl = !1),
        (this.allowSwitch = !0),
        (this.pointerDown = !1),
        (this.itemOpen = !1),
        (this.hoveredItem = !1),
        (this.hoveredHand = !1),
        (this.updateIntroText = !0),
        (this.introFinished = !1),
        (this.showGridPlayed = !1),
        (this.gridReady = !1),
        (this.camera.position.z = this.initialCameraZ),
        (this.options.cameraTranslateZ = 0),
        this.showGridTimeline.pause().progress(0, !0),
        this.showGridTimeline.clear(),
        this.introTimeline.pause().progress(0, !0),
        this.introTimeline.clear(),
        (this.introTextGroup.visible = !0),
        this.removeIntroEvents();
    }
  }
