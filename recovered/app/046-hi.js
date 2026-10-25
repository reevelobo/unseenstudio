// source: 3329.js lines 5557-6278
var hi = {
    WebGLText: Jt,
    TextReveal: class extends Qt {
      constructor(e) {
        super(e),
          (this.item = new s.Kj0(ei, ti.clone())),
          (this.item.material.uniforms.u_bgColor.value = o.Project.backgroundColorGl),
          (this.renderOrder = -2),
          this.add(this.item);
      }
      syncDomSize() {
        super.syncDomSize(),
          this.widthPx > this.heightPx
            ? (this.item.material.uniforms.u_ratio.value = this.widthPx / this.heightPx)
            : (this.item.material.uniforms.u_ratio.value = this.heightPx / this.widthPx);
      }
      animate(e, t) {
        super.animate(e, t), (this.item.material.uniforms.u_scrollPos.value = e);
      }
    },
    ProjectModel: class extends Qt {
      constructor(e) {
        var t, i, s;
        super(e),
          (s = (e) => {
            for (let t = 0; t < this.item.children.length; t++) {
              const i = this.item.children[t];
              (i.rotation.x =
                i.originalRotation.x +
                (0.1 * -o.mouse.smooth.glNormalized.y + 0.02 * Math.sin(e + i.index))),
                (i.rotation.y =
                  i.originalRotation.y +
                  (0.15 * o.mouse.smooth.glNormalized.x + 0.05 * Math.cos(e + i.index + 21.263))),
                (i.position.y =
                  i.originalPosition.y + (5 * Math.cos(e + i.index)) / this.item.scale.x);
            }
            (this.rotation.x = 0.1 * -o.mouse.smooth.glNormalized.y),
              (this.rotation.y = 0.15 * o.mouse.smooth.glNormalized.x);
          }),
          (i = "onRaf") in (t = this)
            ? Object.defineProperty(t, i, {
                value: s,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (t[i] = s),
          this.loadAssets(),
          (this.domEl._glProps = { "position.y": 0 });
      }
      loadAssets() {
        (this.assets = {}),
          o.AssetLoader.loadGltf(this.domEl.dataset.src).then((e) => {
            this.assets.gltf = ii(e);
          });
      }
      build() {
        this.item = this.assets.gltf.scene;
        const e = new s.jyz({
          vertexShader: si,
          fragmentShader:
            "#define GLSLIFY 1\nvarying vec3 vNormal;\nvarying vec3 vViewPosition;\n\nuniform sampler2D uMatcapLight;\nuniform sampler2D uMatcapDark;\nuniform float uTransitionProgress;\nuniform vec3 uBaseColor;\nuniform vec3 uNextBaseColor;\nuniform vec3 fogColor;\nuniform float fogNear;\nuniform float fogFar;\n\nvoid main() {\n\tfloat faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\n\tvec3 viewDir = normalize( vViewPosition );\n    vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n    vec3 y = cross( viewDir, x );\n    vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks\n\n\t#ifdef LIGHTMODE\n\t\tvec3 matcapA = texture2D( uMatcapDark, uv ).rgb;\n\t\tmatcapA += uBaseColor;\n\t#else\n\t\tvec3 matcapA = texture2D( uMatcapLight, uv ).rgb;\n\t#endif\n\n\t#ifdef TRANSITION\n\t\t#ifdef TO_LIGHTMODE\n\t\t\tvec3 matcapB = texture2D( uMatcapDark, uv ).rgb;\n\t\t\tmatcapB += uNextBaseColor;\n\t\t#else\n\t\t\tvec3 matcapB = texture2D( uMatcapLight, uv ).rgb;\n\t\t#endif\n\n\t\tvec3 matcapColor = mix(matcapA, matcapB, smoothstep(0.333, 0.666, uTransitionProgress));\n\t#else\n\t\tvec3 matcapColor = matcapA;\n\t#endif\n\n\tgl_FragColor = vec4(matcapColor.rgb, 0.3);\n\n\tfloat depth = gl_FragCoord.z / gl_FragCoord.w;\n\tfloat fogFactor = smoothstep( fogNear, fogFar, depth );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n}",
          uniforms: {
            uMatcapLight: { value: o.Gl.assets.textures.projectModelMatcap },
            uMatcapDark: { value: o.Gl.assets.textures.projectModelMatcapDark },
            uBaseColor: { value: o.Project.backgroundColorGl },
            uNextBaseColor: {
              value: new s.Ilk(this.domEl.dataset.nextBgcolor ? this.domEl.dataset.nextBgcolor : 0),
            },
            uTransitionProgress: { value: 0 },
            fogNear: o.Gl.globalUniforms.fogNear,
            fogFar: o.Gl.globalUniforms.fogFar,
            fogColor: o.Gl.globalUniforms.fogColor,
          },
          transparent: !0,
          side: s.ehD,
          depthTest: !1,
          defines: {
            LIGHTMODE: o.projectLightMode,
            TRANSITION: void 0 !== this.domEl.dataset.transition,
            TO_LIGHTMODE: "true" === this.domEl.dataset.lightMode,
          },
        });
        this.item.children.forEach((t, i) => {
          (t.index = i),
            (t.originalPosition = t.position.clone()),
            (t.originalRotation = t.rotation.clone()),
            (t.material = e);
        }),
          (this.item.renderOrder = -1),
          this.add(this.item),
          this.originalRotation.copy(this.item.rotation),
          this.domEl.dataset.scale && this.scale.setScalar(parseFloat(this.domEl.dataset.scale)),
          o.RAFCollection.add(this.onRaf, 4);
      }
      syncDomSize() {
        super.syncDomSize(),
          this.item.scale.setScalar(
            Math.min(this.widthPx / this.pixelScale.x, this.heightPx / this.pixelScale.y),
          );
      }
      dispose() {
        super.dispose(), o.RAFCollection.remove(this.onRaf);
      }
    },
    PhoneModel: class extends Qt {
      constructor(e) {
        super(e),
          (this.options = e),
          (this.domEl = this.options.domEl),
          (this.domMedia = p("img, video", this.domEl)),
          this.loadAssets();
      }
      loadAssets() {
        oi.model ||
          ((oi.model = !0),
          o.AssetLoader.loadGltf(ft("models/phone.glb")).then((e) => {
            oi.model = e;
          }));
      }
      build() {
        (this.textures = []),
          this.domMedia.forEach((e) => {
            const t = {};
            if (e instanceof HTMLImageElement) {
              const i = new Image();
              (i.crossOrigin = ""),
                (t.texture = new s.xEZ(i)),
                i.addEventListener(
                  "load",
                  () => {
                    (t.texture.flipY = !1),
                      (t.texture.needsUpdate = !0),
                      o.Gl.renderer.initTexture(t.texture);
                  },
                  { once: !0 },
                ),
                (i.src = e.src),
                (t.type = "image");
            } else
              (t.texture = o.Gl.generateTexture(e, { flipY: !1, minFilter: s.wem })),
                (t.type = "video");
            this.textures.push(t);
          }),
          (this.item = new s.ZAu());
        const e = oi.model.scene.clone(!0),
          t = e.getObjectByName("Body");
        (this.screen = e.getObjectByName("Screen")),
          (t.material = new s.kaV({
            matcap: o.projectLightMode
              ? o.Gl.assets.textures.projectModelMatcapDark
              : o.Gl.assets.textures.projectModelMatcap,
            color: o.Project ? o.Project.backgroundColorGl : 16777215,
            opacity: 0.3,
            transparent: !0,
          })),
          (this.screen.material = new s.vBJ({ map: this.textures[0].texture, transparent: !0 })),
          (t.renderOrder = 100),
          (this.screen.renderOrder = 100),
          this.item.add(e),
          this.add(this.item),
          this.originalRotation.copy(this.item.rotation),
          (this.ambientMovementModifier = 100 * Math.random()),
          ("video" === this.textures[0].type ||
            (this.textures[1] && "video" === this.textures[1].type)) &&
            (this.videoController = Rt.Z.create({
              trigger: this.domEl.closest(".container"),
              onToggle: (e) => {
                this.screen.material.map.image instanceof HTMLVideoElement &&
                  (e.isActive
                    ? this.screen.material.map.image.play()
                    : this.screen.material.map.image.pause());
              },
            }));
      }
      syncDomSize() {
        super.syncDomSize(),
          this.item.scale.setScalar(
            Math.min(this.widthPx / this.pixelScale.x, this.heightPx / this.pixelScale.y),
          );
      }
      animate(e, t) {
        super.animate(e, t),
          this.item &&
            ((this.item.rotation.x += 75e-5 * Math.sin(t + this.ambientMovementModifier)),
            (this.item.rotation.y += 0.01 * Math.cos(t + this.ambientMovementModifier)),
            (this.item.children[0].rotation.x +=
              0.075 * (-0.05 * o.mouse.glNormalized.y - this.item.children[0].rotation.x)),
            (this.item.children[0].rotation.y +=
              0.075 * (0.1 * o.mouse.glNormalized.x - this.item.children[0].rotation.y)),
            (this.item.position.y += 0.1 * Math.cos(t + this.ambientMovementModifier)));
      }
      dispose() {
        super.dispose(), this.videoController && this.videoController.kill();
      }
    },
    Slider: class extends Qt {
      constructor(e) {
        super(e),
          ni(this, "prevSlide", () => {
            const e = this.activeIndex - 1;
            e < 0 ||
              ((this.activeIndex = e),
              (this.dragPos = -this.origPositions[e]),
              this.updateButtonStates(),
              this.updateIndexText());
          }),
          ni(this, "nextSlide", () => {
            const e = this.activeIndex + 1;
            e > this.slideCount - 1 ||
              ((this.activeIndex = e),
              (this.dragPos = -this.origPositions[e]),
              this.updateButtonStates(),
              this.updateIndexText());
          }),
          ni(this, "onMouseDown", ({ event: e }) => {
            this.dom.wrap.contains(e.target) &&
              ((document.body.style.userSelect = "none"),
              (this.mouseDown = !0),
              this.hoveredItem && this.slideMouseLeave());
          }),
          ni(this, "onMouseUp", () => {
            if (
              (document.body.style.removeProperty("user-select"),
              (this.mouseDown = !1),
              this.hasDragged)
            ) {
              const e = this.origPositions.reduce((e, t) =>
                Math.abs(t - -this.dragPos) < Math.abs(e - -this.dragPos) ? t : e,
              );
              (this.activeIndex = this.origPositions.indexOf(e)),
                this.updateButtonStates(),
                this.updateIndexText(),
                (this.dragPos = -e);
            } else
              this.hoveredItem &&
                ((this.dragPos = -this.hoveredItem.parent.origPos),
                (this.activeIndex = this.hoveredItem.slideIndex),
                this.updateButtonStates(),
                this.updateIndexText(),
                this.slideMouseLeave());
            this.hasDragged = !1;
          }),
          ni(this, "onDrag", ({ ox: e, px: t, x: i, event: o }) => {
            this.dom.wrap.contains(o.target) &&
              (Math.abs(e - i) < 2 ||
                ((this.dragPos -= (t - i) * this.dragSpeed),
                (this.dragPos = s.M8C.clamp(this.dragPos, this.maxDragPos, 0)),
                (this.hasDragged = !0),
                (this.dragProgress = this.dragPos / this.maxDragPos),
                (this.dom.wrap.dataset.cursorProgress = this.dragProgress),
                n.emit("cursor:progress", this.dragProgress)));
          }),
          ni(this, "onEnter", () => {
            this.active = !0;
          }),
          ni(this, "onLeave", () => {
            this.active = !1;
          }),
          ni(this, "onNavMouseEnter", (e) => {
            v.ZP.fromTo(
              e.target.querySelector("span"),
              { x: "-101%" },
              { x: "0%", duration: 0.5, ease: "expo.out" },
            );
          }),
          ni(this, "onNavMouseLeave", (e) => {
            v.ZP.to(e.target.querySelector("span"), { x: "101%", duration: 0.5, ease: "expo.out" });
          }),
          (this.dom = {
            wrap: this.domEl.closest(".js-slider-wrap"),
            images: this.domEl.querySelectorAll(".js-slider-image"),
          }),
          (this.dom.prev = this.dom.wrap.querySelector(".js-slider-prev")),
          (this.dom.next = this.dom.wrap.querySelector(".js-slider-next")),
          (this.dom.index = this.dom.wrap.querySelector(".js-slider-index")),
          v.ZP.set([this.dom.prev.querySelector("span"), this.dom.next.querySelector("span")], {
            x: "-101%",
          }),
          (this.built = !1),
          (this.active = !1),
          (this.slideCount = this.dom.images.length),
          (this.dragPos = 0),
          (this.maxDragPos = 0),
          (this.smoothDragPos = 0),
          (this.minWidth = 0),
          (this.dragSpeed = o.isTouch ? 0.75 : 0.5),
          (this.origPositions = []),
          (this.activeIndex = 0),
          (this.raycastObjects = []),
          (this.hoveredItem = !1),
          (this.mouseDown = !1),
          (e.elObj.enter = this.onEnter),
          (e.elObj.leave = this.onLeave),
          (this.raycaster = new s.iMs());
      }
      build() {
        const e = new s.jyz({
          vertexShader:
            "#define GLSLIFY 1\nvarying vec2 vUv;\nvarying vec2 ssCoords;\n\nvoid main () {\n    vUv = uv;\n\tvec3 pos = position;\n\n    mat4 MVPM = projectionMatrix * modelViewMatrix;\n    vec4 originalPosition = MVPM * vec4(position, 1.);\n    ssCoords = vec2(originalPosition.xy / originalPosition.w);\n\n    gl_Position = MVPM * vec4(pos, 1.);\n}",
          fragmentShader:
            "#define GLSLIFY 1\nvec2 backgroundCoverUv( vec2 screenSize, vec2 imageSize, vec2 uv ) {\n    float screenRatio = screenSize.x / screenSize.y;\n    float imageRatio = imageSize.x / imageSize.y;\n    vec2 newSize = screenRatio < imageRatio \n        ? vec2(imageSize.x * (screenSize.y / imageSize.y), screenSize.y)\n        : vec2(screenSize.x, imageSize.y * (screenSize.x / imageSize.x));\n    vec2 newOffset = (screenRatio < imageRatio \n        ? vec2((newSize.x - screenSize.x) / 2.0, 0.0) \n        : vec2(0.0, (newSize.y - screenSize.y) / 2.0)) / newSize;\n    return uv * screenSize / newSize + newOffset;\n}\n\nvec4 blur9(sampler2D image, vec2 uv, vec2 resolution, vec2 direction) {\n  vec4 color = vec4(0.0);\n  vec2 off1 = vec2(1.3846153846) * direction;\n  vec2 off2 = vec2(3.2307692308) * direction;\n  color += texture2D(image, uv) * 0.2270270270;\n  color += texture2D(image, uv + (off1 / resolution)) * 0.3162162162;\n  color += texture2D(image, uv - (off1 / resolution)) * 0.3162162162;\n  color += texture2D(image, uv + (off2 / resolution)) * 0.0702702703;\n  color += texture2D(image, uv - (off2 / resolution)) * 0.0702702703;\n  return color;\n}\n\nvec2 scaleUv(vec2 uv, vec2 scaleOrigin, float scale) {\n    return vec2(uv - scaleOrigin) / scale + scaleOrigin;\n}\n\nvarying vec2 vUv;\nvarying vec2 ssCoords;\n\nuniform sampler2D u_texture;\nuniform vec2 u_imageSize;\nuniform vec2 u_meshSize;\nuniform vec2 u_resolution;\nuniform float u_innerScale;\n\nvec2 scaleOrigin = vec2(0.5, 0.5);\n\nvoid main() {\n\tvec2 uv = backgroundCoverUv(u_meshSize, u_imageSize, vUv);\n\tuv = vec2(vec2(uv - scaleOrigin) / u_innerScale + scaleOrigin);\n\n\tvec4 color = texture2D(u_texture, uv);\n    \n    float colorShiftR = blur9(u_texture, uv + vec2(0., 0.005), u_resolution, vec2(3., -3.)).r;\n    float colorShiftG = blur9(u_texture, uv + vec2(0., -0.005), u_resolution, vec2(-3., 3.)).g;\n\n    float thresholdLeft = smoothstep(-0.7, -1., ssCoords.x);\n    float thresholdRight = smoothstep(0.7, 1., ssCoords.x);\n    float thresholdTop = smoothstep(0.7, 1., ssCoords.y);\n    float thresholdBottom = smoothstep(-0.7, -1., ssCoords.y);\n    float threshold = thresholdLeft + thresholdRight + thresholdBottom + thresholdTop;\n    color.r = mix(color.r, colorShiftR, threshold);\n    color.g = mix(color.g, colorShiftG, threshold);\n\n\tgl_FragColor = color;\n}",
          uniforms: {
            u_texture: { value: null },
            u_imageSize: { value: new s.FM8() },
            u_meshSize: { value: new s.FM8() },
            u_resolution: o.Gl.globalUniforms.u_resolution,
            u_innerScale: { value: 1 },
          },
        });
        for (let t = 0; t < this.dom.images.length; t++) {
          const i = new s.ZAu(),
            n = new s.Kj0(new s._12(), e.clone()),
            r = new Image();
          r.crossOrigin = "";
          const a = new s.xEZ(r);
          r.addEventListener(
            "load",
            () => {
              (a.needsUpdate = !0), o.Gl.renderer.initTexture(a);
            },
            { once: !0 },
          ),
            (r.src = this.dom.images[t].src),
            (n.material.uniforms.u_texture.value = a),
            n.material.uniforms.u_imageSize.value.set(
              this.dom.images[t].naturalWidth,
              this.dom.images[t].naturalHeight,
            ),
            (a.needsUpdate = !0),
            (n.slideIndex = t),
            i.add(n),
            this.add(i),
            this.raycastObjects.push(n);
        }
        (this.built = !0), this.addEvents();
      }
      animate() {
        if (((this.position.y = this.originalPosition.y + o.ASScroll.currentPos), !this.active))
          return;
        if (!this.built) return;
        this.smoothDragPos += 0.1 * (this.dragPos - this.smoothDragPos);
        for (let e = 0; e < this.slideCount; e++) {
          const t = this.children[e];
          t.position.x = t.origPos + this.smoothDragPos;
          const i = s.M8C.clamp(
              2 *
                ((Math.abs(t.position.x) - this.leftEdge) / (this.rightEdge - this.leftEdge) - 0.5),
              0,
              1,
            ),
            o = s.M8C.clamp(
              2 * ((t.position.x - this.leftEdge) / (this.rightEdge - this.leftEdge) - 0.5),
              -1,
              1,
            );
          (t.children[0].scale.x = Math.max(this.widthPx * (1 - i), this.minWidth)),
            (t.children[0].position.x = s.M8C.clamp(
              0.5 * this.widthPx * o,
              -this.positionOffsetLimit,
              this.positionOffsetLimit,
            )),
            (t.children[0].material.uniforms.u_meshSize.value.x = t.children[0].scale.x);
        }
        if (this.mouseDown) return;
        this.raycaster.setFromCamera(o.mouse.glNormalized, o.Gl.camera);
        const e = this.raycaster.intersectObjects(this.raycastObjects, !1);
        e.length
          ? this.hoveredItem !== e[0].object &&
            (this.hoveredItem &&
              (this.slideMouseLeave(),
              (this.hoveredItem = !1),
              (this.dom.wrap.style.cursor = "default")),
            e[0].object.slideIndex !== this.activeIndex &&
              ((this.hoveredItem = e[0].object),
              (this.dom.wrap.style.cursor = "pointer"),
              this.slideMouseEnter()))
          : this.hoveredItem &&
            (this.slideMouseLeave(),
            (this.hoveredItem = !1),
            (this.dom.wrap.style.cursor = "default"));
      }
      slideMouseEnter() {
        const e = this.hoveredItem;
        v.ZP.to(e.material.uniforms.u_innerScale, { value: 1.05, duration: 0.5, ease: "expo.out" }),
          o.isTouch || o.Cursor.hideEnter();
      }
      slideMouseLeave() {
        const e = this.hoveredItem;
        v.ZP.to(e.material.uniforms.u_innerScale, { value: 1, duration: 0.5, ease: "expo.out" }),
          o.isTouch || o.Cursor.hideLeave();
      }
      addEvents() {
        n.on(o.events.MOUSEDOWN, this.onMouseDown),
          n.on(o.events.MOUSEUP, this.onMouseUp),
          n.on(o.events.MOUSEDRAG, this.onDrag),
          n.on("click", this.dom.prev, this.prevSlide),
          n.on("click", this.dom.next, this.nextSlide),
          o.isTouch ||
            (n.on("mouseenter", [this.dom.prev, this.dom.next], this.onNavMouseEnter),
            n.on("mouseleave", [this.dom.prev, this.dom.next], this.onNavMouseLeave));
      }
      updateButtonStates() {
        (this.dom.prev.disabled = 0 === this.activeIndex),
          (this.dom.next.disabled = this.activeIndex === this.slideCount - 1),
          (this.dragProgress = this.dragPos / this.maxDragPos),
          (this.dom.wrap.dataset.cursorProgress = this.dragProgress),
          n.emit("cursor:progress", this.dragProgress);
      }
      updateIndexText() {
        this.dom.index.innerHTML = this.activeIndex + 1;
      }
      syncDomSize() {
        let e;
        (this.widthPx = this.domEl.clientWidth),
          (this.heightPx = this.domEl.clientHeight),
          (this.minWidth = this.dom.images[1].clientWidth),
          (e = o.mq.xs.matches ? 15 : o.mq.sm.matches ? 25 : 35),
          (this.leftEdge = -this.minWidth - 33.5),
          (this.rightEdge = this.minWidth + 33.5),
          (this.positionOffsetLimit = this.widthPx / 2 - this.minWidth / 2),
          (this.maxDragPos = (-this.minWidth - e) * (this.slideCount - 1));
        for (let t = 0; t < this.slideCount; t++)
          this.children[t].children[0].scale.set(this.widthPx, this.heightPx, 1),
            this.children[t].children[0].material.uniforms.u_meshSize.value.set(
              this.widthPx,
              this.heightPx,
            ),
            this.children[t].children[0].material.uniforms.u_resolution.value.set(
              o.window.w,
              o.window.fullHeight,
            ),
            (this.children[t].origPos = (this.minWidth + e) * t),
            (this.origPositions[t] = this.children[t].origPos);
      }
      calcPixelScale() {}
      dispose() {
        super.dispose(),
          n.off(o.events.MOUSEDOWN, this.onMouseDown),
          n.off(o.events.MOUSEUP, this.onMouseUp),
          n.off(o.events.MOUSEDRAG, this.onDrag),
          n.off("click", this.dom.prev, this.prevSlide),
          n.off("click", this.dom.next, this.nextSlide),
          o.isTouch ||
            (n.off("mouseenter", [this.dom.prev, this.dom.next], this.onNavMouseEnter),
            n.off("mouseleave", [this.dom.prev, this.dom.next], this.onNavMouseLeave));
      }
    },
    ProjectTransition: class extends Qt {
      build() {
        (this.item = new s.Kj0(
          new s._12(),
          new s.jyz({
            vertexShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
            fragmentShader:
              "#define GLSLIFY 1\n#define M_PI 3.141592653589\n\nvarying vec2 vUv;\n\nuniform vec3 u_toColor;\nuniform float u_progress;\nuniform float u_adjust;\nuniform float u_velo;\n\nvoid main() {\n\tvec2 uv = vUv;\n\tfloat pct = 1. - ((distance(uv, vec2(.5))) * u_adjust);\n    pct = smoothstep(0., 1., pct);\n    uv.y -= ((sin(uv.x * M_PI) * u_velo) * .5);\n    float tf = step(uv.y, clamp(u_progress * pct, 0., 1.));\n    vec4 finalColor = mix(vec4(0.), vec4(u_toColor, 1.), tf);\n\tgl_FragColor = finalColor;\n}",
            uniforms: {
              u_toColor: { value: new s.Ilk(this.domEl.dataset.nextBgcolor) },
              u_progress: { value: 0 },
              u_adjust: { value: 1 },
              u_velo: { value: 0 },
            },
            depthTest: !1,
          }),
        )),
          (this.item.renderOrder = 0),
          this.add(this.item);
      }
    },
    ProjectTransitionText: class extends Jt {
      build() {
        super.build(),
          (this.item.material = new s.jyz({
            vertexShader: ri,
            fragmentShader: ai,
            uniforms: {
              u_fromColor: { value: new s.Ilk() },
              u_toColor: { value: new s.Ilk(this.domEl.dataset.nextColor) },
              u_progress: { value: 0 },
              u_adjust: { value: 1 },
              u_velo: { value: 0 },
              u_resolution: o.Gl.globalUniforms.u_resolution,
              fogNear: o.Gl.globalUniforms.fogNear,
              fogFar: o.Gl.globalUniforms.fogFar,
              fogColor: o.Gl.globalUniforms.fogColor,
            },
            depthTest: !1,
            transparent: !0,
          }));
      }
      syncDomSize() {
        super.syncDomSize(),
          this.item.material.uniforms.u_fromColor.value.set(this.item.color),
          this.item.material.uniforms.u_resolution.value.set(
            o.window.w * o.Gl.renderer.getPixelRatio(),
            o.window.fullHeight * o.Gl.renderer.getPixelRatio(),
          );
      }
    },
    ProjectScrollProgress: class extends Qt {
      constructor(e) {
        super(e), (this.widthReferenceEl = f(".js-keep-scrolling"));
      }
      build() {
        (this.item = new s.Kj0(
          new s._12(),
          new s.jyz({
            vertexShader: ri,
            fragmentShader: ai,
            uniforms: {
              u_fromColor: { value: new s.Ilk(this.domEl.dataset.color) },
              u_toColor: { value: new s.Ilk(this.domEl.dataset.nextColor) },
              u_progress: { value: 0 },
              u_adjust: { value: 1 },
              u_velo: { value: 0 },
              u_resolution: o.Gl.globalUniforms.u_resolution,
              fogNear: o.Gl.globalUniforms.fogNear,
              fogFar: o.Gl.globalUniforms.fogFar,
              fogColor: o.Gl.globalUniforms.fogColor,
            },
            depthTest: !1,
            transparent: !0,
          }),
        )),
          (this.item.renderOrder = 10),
          (this.scale.x = 0),
          this.add(this.item);
      }
      syncDomSize() {
        this.item.scale.set(this.widthReferenceEl.offsetWidth, 2, 1),
          this.item.material.uniforms.u_resolution.value.set(
            o.window.w * o.Gl.renderer.getPixelRatio(),
            o.window.fullHeight * o.Gl.renderer.getPixelRatio(),
          );
      }
      calcPixelScale() {}
    },
    Awards: class extends Qt {
      constructor(e) {
        super(e),
          li(this, "onRaf", (e) => {
            (this.rotation.x = 0.1 * -o.mouse.smooth.glNormalized.y + 0.02 * Math.sin(e)),
              (this.rotation.y =
                0.15 * o.mouse.smooth.glNormalized.x + 0.05 * Math.cos(e + 21.263)),
              (this.item.position.y = 5 * Math.cos(e));
          }),
          li(this, "updateState", (e) => {
            let t;
            clearTimeout(this.mouseLeaveTimeout),
              e instanceof HTMLElement
                ? (t = e)
                : (clearInterval(this.cycleInterval), (this.hovering = !0), (t = e.target)),
              this.activeModel !== this.models[t.dataset.awardModel] &&
                (this.activeModel && this.hideModel(this.activeModel),
                (this.activeModel = this.models[t.dataset.awardModel]),
                (this.activeId = this.dom.list.indexOf(t)),
                this.showModel(this.activeModel)),
              this.activeDomEl && this.unsetListHoverState(),
              (this.activeDomEl = t.querySelector(".js-award-inner")),
              this.setListHoverState();
          }),
          li(this, "onMouseLeave", () => {
            this.mouseLeaveTimeout = setTimeout(() => {
              (this.hovering = !1),
                (this.cycleInterval = setInterval(() => {
                  this.cycle();
                }, 3e3));
            }, 1e3);
          }),
          (this.dom = { list: p(".js-awards .js-award") }),
          (this.hovering = !1),
          (this.activeId = -1),
          (this.activeModel = !1),
          (this.activeDomEl = !1),
          this.loadAssets();
      }
      loadAssets() {
        this.assets = { models: {} };
        const e = [];
        this.dom.list.forEach((t) => {
          "generic" === t.dataset.awardModel && e.indexOf("generic") < 0
            ? e.push("generic")
            : ci.indexOf(t.dataset.awardModel) < 0 || e.push(t.dataset.awardModel);
        }),
          e.forEach((e) => {
            o.AssetLoader.loadGltf(ft(`models/awards/${e}.glb`)).then((t) => {
              this.assets.models[e] = ii(t);
            });
          });
      }
      build() {
        (this.item = new s.ZAu()), (this.models = {});
        for (const e in this.assets.models)
          this.item.add(this.assets.models[e].scene),
            (this.models[e] = this.assets.models[e].scene);
        const e = new s.jyz({
          vertexShader: si,
          fragmentShader:
            "#define GLSLIFY 1\nvarying vec3 vNormal;\nvarying vec3 vViewPosition;\n\nuniform sampler2D uMatcap;\nuniform vec3 uBaseColor;\nuniform float uOpacity;\nuniform vec3 fogColor;\nuniform float fogNear;\nuniform float fogFar;\n\nvoid main() {\n\tfloat faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\n\tvec3 viewDir = normalize( vViewPosition );\n    vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n    vec3 y = cross( viewDir, x );\n    vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks\n\t\n\tvec3 matcapColor = texture2D( uMatcap, uv ).rgb;\n\n\t#ifdef LIGHTMODE\n\t\tmatcapColor += uBaseColor;\n\t#endif\n\n\tgl_FragColor = vec4(matcapColor, uOpacity);\n\n\tfloat depth = gl_FragCoord.z / gl_FragCoord.w;\n\tfloat fogFactor = smoothstep( fogNear, fogFar, depth );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n}",
          uniforms: {
            uMatcap: {
              value: o.projectLightMode
                ? o.Gl.assets.textures.projectModelMatcapDark
                : o.Gl.assets.textures.projectModelMatcap,
            },
            uBaseColor: { value: o.Project.backgroundColorGl },
            uOpacity: { value: 0.3 },
            fogNear: o.Gl.globalUniforms.fogNear,
            fogFar: o.Gl.globalUniforms.fogFar,
            fogColor: o.Gl.globalUniforms.fogColor,
          },
          transparent: !0,
          side: s.ehD,
          depthTest: !1,
          defines: { LIGHTMODE: o.projectLightMode },
        });
        this.item.children.forEach((t) => {
          (t.bbox = new s.ZzF()),
            (t.pixelScale = new s.FM8()),
            (t.originalScale = new s.Pa4()),
            (t.children[0].material = e.clone()),
            (t.children[0].material.uniforms.fogNear = o.Gl.globalUniforms.fogNear),
            (t.children[0].material.uniforms.fogFar = o.Gl.globalUniforms.fogFar),
            (t.children[0].material.uniforms.fogColor = o.Gl.globalUniforms.fogColor),
            (t.children[0].material.uniforms.uMatcap.value.needsUpdate = !0),
            (t.visible = !1);
        }),
          this.item.rotation.set(-0.1, 0, 0.3),
          this.add(this.item),
          (this.cycleInterval = setInterval(() => {
            this.cycle();
          }, 2500)),
          o.RAFCollection.add(this.onRaf, 4),
          n.on("mouseenter", this.dom.list, this.updateState),
          n.on("mouseleave", this.dom.list, this.onMouseLeave);
      }
      cycle() {
        this.hovering ||
          (this.activeId++,
          this.activeId > this.dom.list.length - 1 && (this.activeId = 0),
          this.updateState(this.dom.list[this.activeId]));
      }
      showModel(e) {
        e &&
          (e.visibilityTween && e.visibilityTween.kill(),
          (e.visible = !0),
          (e.visibilityTween = l.ZP.timeline({ defaults: { duration: 1, ease: "expo.out" } })
            .fromTo(
              e.scale,
              {
                x: 0.5 * e.originalScale.x,
                y: 0.5 * e.originalScale.y,
                z: 0.5 * e.originalScale.z,
              },
              { x: e.originalScale.x, y: e.originalScale.y, z: e.originalScale.z },
              0,
            )
            .fromTo(e.children[0].material.uniforms.uOpacity, { value: 0 }, { value: 0.3 }, 0)
            .fromTo(
              e.rotation,
              { y: s.M8C.degToRad(180), x: s.M8C.degToRad(-45) },
              { y: s.M8C.degToRad(360), x: s.M8C.degToRad(0) },
              0,
            )));
      }
      hideModel(e) {
        e.visibilityTween && e.visibilityTween.kill(),
          (e.visibilityTween = l.ZP.timeline({
            defaults: { duration: 0.5, ease: "expo.out" },
            onComplete: () => {
              e.visible = !1;
            },
          })
            .to(
              e.scale,
              {
                x: 0.5 * e.originalScale.x,
                y: 0.5 * e.originalScale.y,
                z: 0.5 * e.originalScale.z,
              },
              0,
            )
            .to(e.children[0].material.uniforms.uOpacity, { value: 0 }, 0));
      }
      setListHoverState() {
        l.ZP.timeline({ defaults: { duration: 1, ease: "expo.out" } })
          .to(this.activeDomEl, { x: "1.25rem" }, 0)
          .to(this.activeDomEl.querySelector(".js-award-arrow span"), { x: "0%" }, 0);
      }
      unsetListHoverState() {
        l.ZP.timeline({ defaults: { duration: 1, ease: "expo.out" } })
          .to(this.activeDomEl, { x: "0rem" }, 0)
          .to(this.activeDomEl.querySelector(".js-award-arrow span"), { x: "100%" }, 0);
      }
      calcPixelScale() {
        this.item.children.forEach((e) => {
          e.bbox.setFromObject(e),
            e.pixelScale.set(-e.bbox.min.x + e.bbox.max.x, -e.bbox.min.y + e.bbox.max.y);
        });
      }
      syncDomSize() {
        (this.widthPx = this.domEl.clientWidth),
          (this.heightPx = this.domEl.clientHeight),
          this.item.children.forEach((e) => {
            e.scale.setScalar(
              Math.min(this.widthPx / e.pixelScale.x, this.heightPx / e.pixelScale.y),
            ),
              e.originalScale.copy(e.scale);
          });
      }
      dispose() {
        super.dispose(),
          (this.models = {}),
          (this.assets = {}),
          clearInterval(this.cycleInterval),
          o.RAFCollection.remove(this.onRaf),
          n.off("mouseenter", this.dom.list, this.updateState),
          n.off("mouseleave", this.dom.list, this.onMouseLeave);
      }
    },
  };
