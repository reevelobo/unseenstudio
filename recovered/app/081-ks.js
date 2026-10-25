// source: 3329.js lines 10616-11393
class ks {
    constructor() {
      Rs(
        this,
        "DOMScale",
        (e, t = { x: o.window.w, y: o.window.h }, i = { x: o.window.w, y: o.window.h }) => {
          const s = this.DOMViewport(e);
          return { x: (t.x / i.x) * s.x, y: (t.y / i.y) * s.y };
        },
      ),
        Rs(
          this,
          "DOMPosition",
          (e, t = { x: 1, y: 1 }, i = { x: 0, y: 0 }, s = { x: o.window.w, y: o.window.h }) => {
            const n = this.DOMViewport(e);
            return {
              x: t.x / 2 - n.x / 2 + (i.x / s.x) * n.x,
              y: -t.y / 2 + n.y / 2 - (i.y / s.y) * n.y,
            };
          },
        ),
        Rs(this, "DOMViewport", (e) => {
          const t = e.fov * (Math.PI / 180),
            i = 2 * Math.tan(t / 2) * e.position.z;
          return { x: i * e.aspect, y: i };
        }),
        Rs(this, "onProjectFiltersChange", (e) => {
          (this.animatingFilter = !0), (this.allowControl = !1);
          const t = v.ZP.timeline({ defaults: { duration: 0.5, ease: "power2.out" } });
          let i = 0;
          this.projects.children.forEach((e) => {
            e.visible &&
              (t.to(e.position, { z: 900 }, 0.035 * i),
              t.to(
                [
                  e.children[0].material.uniforms.u_opacity,
                  e.children[1].material.uniforms.u_opacity,
                ],
                { value: 0, duration: 0.3 },
                "<",
              ),
              i++);
          }),
            t.call(
              () => {
                this.projects.children.forEach((t) => {
                  e.includes(t.name) ? (t.visible = !0) : (t.visible = !1);
                }),
                  this.positionProjects();
              },
              null,
              ">",
            ),
            t.addLabel("positionsUpdated", ">"),
            (i = 0),
            this.projects.children.forEach((s) => {
              e.includes(s.name) &&
                (t.fromTo(
                  s.position,
                  { z: 1100 },
                  { z: 1e3, immediateRender: !1 },
                  "positionsUpdated+=" + 0.035 * i,
                ),
                t.to(
                  [
                    s.children[0].material.uniforms.u_opacity,
                    s.children[1].material.uniforms.u_opacity,
                  ],
                  { value: 1 },
                  "<",
                ),
                i++);
            }),
            t.then(() => {
              (this.animatingFilter = !1), (this.allowControl = !0);
            });
        }),
        Rs(this, "onScroll", (e) => {
          if (!this.allowControl) return;
          const t = 1 * e.deltaY;
          (this.scrollPos += t),
            (this.scrollPos = s.M8C.clamp(this.scrollPos, 0, this.projectsHeight));
        }),
        Rs(this, "onDrag", ({ py: e, y: t }) => {
          if (!this.allowControl) return;
          Math.abs(e - t) > 3 && (this.dragging = !0);
          const i = 1.5 * -(e - t);
          (this.scrollPos -= i),
            (this.scrollPos = s.M8C.clamp(this.scrollPos, 0, this.projectsHeight));
        }),
        Rs(this, "onClick", (e) => {
          this.allowControl &&
            e.event.target.hasAttribute("asscroll-container") &&
            (this.dragging
              ? (this.dragging = !1)
              : this.hoveredItem &&
                ((this.toProjectTransitionData.bgColor = this.hoveredItem.bgColor),
                (this.toProjectTransitionData.lightMode = this.hoveredItem.lightMode),
                this.hoveredItem.isExternal
                  ? window.open(this.hoveredItem.url, "_blank")
                  : o.Highway.redirect(this.hoveredItem.url, "toProject")));
        }),
        Rs(this, "onPreSceneRaf", () => {
          this.smoothMouse.lerp(o.mouse.glNormalized, 0.075),
            this.smoothMouse2.lerp(o.mouse.glNormalized, 0.02),
            this.updateCamera();
        }),
        Rs(this, "onRaf", () => {
          this.butterflies.update(),
            this.calculateVelocity(),
            this.updateScrollPos(),
            this.updateProjectHoverPositions(),
            this.updateRaycaster(),
            (this.projects.position.y = this.tweenParams.smoothScrollPos),
            this.tweenParams.smoothScrollPos > this.projectsHeight - 50 && !this.ctaVisible
              ? ((this.ctaVisible = !0),
                v.ZP.to(".js-project-grid-cta", {
                  autoAlpha: 1,
                  duration: 0.3,
                  ease: "power2.out",
                }))
              : this.tweenParams.smoothScrollPos < this.projectsHeight - 50 &&
                this.ctaVisible &&
                ((this.ctaVisible = !1),
                v.ZP.to(".js-project-grid-cta", {
                  autoAlpha: 0,
                  duration: 0.3,
                  ease: "power2.out",
                }));
        }),
        Rs(this, "onResize", () => {
          this.scaleScene(),
            this.positionProjects(),
            (this.camera.fov =
              (2 * Math.atan(o.window.fullHeight / 2 / this.camera.position.z) * 180) / Math.PI),
            (this.camera.aspect = o.window.w / o.window.fullHeight),
            this.camera.updateProjectionMatrix();
        }),
        (this.scene = new s.xsS()),
        (this.camera = o.Gl.camera.clone()),
        (this.firstLoad = !1),
        (this.hasAnimatedIn = !1),
        (this.dummyObject = new s.Tme()),
        (this.initialCameraPos = 2e3),
        (this.camera.position.z = this.initialCameraPos),
        (this.camera.fov =
          (2 * Math.atan(o.window.fullHeight / 2 / this.camera.position.z) * 180) / Math.PI),
        (this.camera.near = 100),
        (this.camera.far = 4500),
        this.camera.updateProjectionMatrix(),
        (this.initialCameraPosition = this.camera.position.clone()),
        (this.initialColor = new s.Ilk("#e5e5e5").getHex()),
        (this.scene.fog = new s.ybr(this.initialColor, 500, this.camera.far)),
        o.Gl.globalUniforms.fogColor.value.copy(this.scene.fog.color),
        (o.Gl.globalUniforms.fogNear.value = this.scene.fog.near),
        (o.Gl.globalUniforms.fogFar.value = this.scene.fog.far),
        (this.scene.background = new s.Ilk(this.initialColor)),
        (this.colorBlackHex = 0),
        (this.colorWhiteHex = 16777215),
        (this.colorBlack = new s.Ilk(this.colorBlackHex)),
        (this.colorWhite = new s.Ilk(this.colorWhiteHex)),
        (this.nearClip = this.camera.position.z),
        (this.farClip = this.camera.far - this.camera.position.z),
        (this.options = {
          mouseMoveAngleX: 0.05,
          mouseMoveAngleY: 0.035,
          cameraZOffset: 1e3,
          cameraMotionPosAmplitude: 0.026,
          cameraMotionRotAmplitude: 0.0132,
          cameraMotionPosFrequency: 0.21,
          cameraMotionRotFrequency: 0.59,
          cameraMovementMultiplier: 1,
        }),
        (this.brownianMotion = new ls()),
        (this.brownianMotion.positionAmplitude = this.options.cameraMotionPosAmplitude),
        (this.brownianMotion.rotationAmplitude = this.options.cameraMotionRotAmplitude),
        (this.brownianMotion.positionFrequency = this.options.cameraMotionPosFrequency),
        (this.brownianMotion.rotationFrequency = this.options.cameraMotionRotFrequency),
        this.brownianMotion.positionScale.multiplyScalar(0.1),
        (this._q = new s._fP()),
        (this._e = new s.USm()),
        (this.resourceTracker = new pi()),
        (this.smoothMouse = new s.FM8()),
        (this.smoothMouse2 = new s.FM8()),
        (this.raycaster = new s.iMs()),
        (this.clickableItems = []),
        (this.originalScreenFxBendAmount = o.Gl.screenFxPass.uniforms.u_bendAmount.value),
        (this.originalScreenFxMaxDistort = o.Gl.screenFxPass.uniforms.u_maxDistort.value),
        (this.originalScreenFxVignetteStrength =
          o.Gl.screenFxPass.uniforms.u_vignetteStrength.value),
        (this.initialScrollPos = 0),
        (this.scrollPos = this.initialScrollPos),
        (this.meshSizeMultiplers = { default: 0.21, sm: 0.3, md: 0.28, lg: 0.35 }),
        (this.meshSize = new s.FM8(820, 430)),
        (this.toProjectTransitionData = { bgColor: null, lightMode: null }),
        (this.tweenParams = {
          smoothScrollPos: this.initialScrollPos,
          cameraXOffset: 0,
          cameraYOffset: 0,
          cameraZOffset: 0,
          cameraYRotationOffset: 0,
          velocity: 0,
        }),
        (this.globalUniforms = {
          u_velocity: { value: 0 },
          uSunDirection: { value: new s.Pa4() },
          uSunColor: { value: new s.Ilk(16777215) },
        }),
        (this.scrollDelta = 0),
        (this.smoothScrollDelta = 0),
        (this.allowControl = !1),
        (this.dragging = !1),
        (this.animatingFilter = !1),
        (this.ctaVisible = !1),
        (this.butterflies = new Ls()),
        (this.assets = { projects: [], models: {}, textures: {} }),
        this.loadArches(),
        this.load();
    }
    preBuild() {
      this.buildArches(),
        this.buildFloor(),
        this.preBuildPasses(),
        this.buildGodRays(),
        this.buildProjects(),
        this.buildProjectTextCanvas(),
        this.butterflies.build(this.globalUniforms),
        this.scene.add(this.butterflies),
        this.onResize(),
        n.on(o.events.RESIZE, this.onResize);
    }
    build(e = !1) {
      o.body.classList.remove("dark"),
        (o.ASScroll.containerElement.style.zIndex = 50),
        this.firstLoad && this.enable(),
        v.ZP.to(o.Gl.screenFxPass.uniforms.u_vignetteStrength, {
          value: this.originalScreenFxVignetteStrength,
        }),
        e ? this.addEvents() : (this.addInteractionEvents(), this.in(), (this.hasAnimatedIn = !0));
    }
    enable() {
      this.addPreSceneEvents(),
        (this.options.cameraMovementMultiplier = 1),
        (this.renderPass.enabled = !0),
        o.isTouch || o.Gl.fluidSim.enable();
    }
    in() {
      (this.inTimeline = v.ZP.timeline({ defaults: { duration: 2, ease: "expo.out" } })),
        (this.allowControl = !0);
    }
    scaleScene() {
      (this.sceneScale = o.window.w / 2150),
        this.arches.scale.set(this.sceneScale, this.sceneScale * (o.mq.sm.matches ? 1 : 1.75), 1),
        this.floor.scale.set(this.sceneScale, this.sceneScale * (o.mq.sm.matches ? 1 : 1.75), 1);
    }
    buildProjectTextCanvas() {
      (this.textCanvas = document.createElement("canvas")),
        (this.textCanvas.width = 820),
        (this.textCanvas.height = 74),
        (this.ctx = this.textCanvas.getContext("2d")),
        (this.ctx.fillStyle = "#000000"),
        this.projects.children.forEach((e) => {
          e.children[1].material.uniforms.uTexture.value = new s.ROQ(this.textCanvas);
        });
    }
    buildProjects() {
      (this.projects = new s.ZAu()), (this.projectsHeight = 0);
      for (let e = 0; e < window.projects.length; e++) {
        const t = new s.ZAu();
        (t.name = window.projects[e].project.title),
          (t.description = window.projects[e].project.description),
          (t.url = window.projects[e].project.link),
          (t.bgColor = window.projects[e].project.bg_color),
          (t.lightMode = window.projects[e].project.light_mode),
          (t.categories = window.projects[e].project.project_grid_category),
          (t.isExternal = "0" === window.projects[e].project["0internal_or_external"]);
        const i = "image",
          n = {
            x:
              "image" === i
                ? window.projects[e].images[0].image_size[0]
                : this.assets.projects[e].textures[window.projects[e].videos[0].name].image
                    ._videoWidth,
            y:
              "image" === i
                ? window.projects[e].images[0].image_size[1]
                : this.assets.projects[e].textures[window.projects[e].videos[0].name].image
                    ._videoHeight,
          },
          r = new s.Kj0(
            new s._12(1, 1, 12, 12),
            new s.jyz({
              vertexShader: Ts,
              fragmentShader: Ss,
              uniforms: Os(
                {
                  uTexture: {
                    value: this.assets.projects[e].textures[window.projects[e].images[0].name],
                  },
                  fogColor: { value: this.scene.fog.color },
                  fogNear: { value: this.scene.fog.near },
                  fogFar: { value: this.scene.fog.far },
                  u_random: { value: Math.random() + 1 },
                  u_fluidTex: { value: o.Gl.fluidSim.velocitySim.texture },
                  u_imageSize: { value: new s.FM8(n.x, n.y) },
                  u_meshSize: { value: new s.FM8() },
                  u_innerScale: { value: 1 },
                  u_heightOffset: { value: 1 },
                  u_bendPoint: { value: new s.FM8(130, 530) },
                  u_opacity: { value: 1 },
                },
                o.Gl.globalUniforms,
              ),
              defines: { FLUID: !o.isTouch },
              depthWrite: !1,
              transparent: !0,
              side: s.ehD,
            }),
          );
        (r.renderOrder = e), (r.frustumCulled = !1), (r.mediaType = i), t.add(r);
        const a = new s.Kj0(
          new s._12(1, 1, 12, 12),
          new s.jyz({
            vertexShader: Ts,
            fragmentShader: Ss,
            uniforms: Os(
              {
                uTexture: { value: null },
                fogColor: { value: this.scene.fog.color },
                fogNear: { value: this.scene.fog.near },
                fogFar: { value: this.scene.fog.far },
                u_random: { value: Math.random() + 1 },
                u_fluidTex: { value: o.Gl.fluidSim.velocitySim.texture },
                u_imageSize: { value: new s.FM8() },
                u_meshSize: { value: new s.FM8() },
                u_innerScale: { value: 1 },
                u_heightOffset: { value: 0 },
                u_bendPoint: { value: new s.FM8(130, 530) },
                u_opacity: { value: 1 },
              },
              o.Gl.globalUniforms,
            ),
            defines: { FLUID: !o.isTouch },
            depthWrite: !1,
            transparent: !0,
            side: s.ehD,
          }),
        );
        (a.renderOrder = e + 1), (a.frustumCulled = !1), t.add(a);
        const l = new s.ZzF();
        l.setFromObject(t),
          (t.bbox = l),
          this.clickableItems.push(t),
          t.categories && t.categories.includes("experiment") && (t.visible = !1),
          this.projects.add(t);
      }
      this.scene.add(this.projects);
    }
    positionProjects() {
      this.projectsHeight = 0;
      const e = new s.Pa4(),
        t = f(".js-project-filters").getBoundingClientRect(),
        i = this.DOMScale(this.camera, { x: t.x, y: t.y }, { x: o.window.w, y: o.window.h }),
        n = this.DOMPosition(
          this.camera,
          { x: i.x, y: i.y },
          { x: 0, y: t.bottom },
          { x: o.window.w, y: o.window.h },
        );
      (this.textCanvas.width = 820), (this.textCanvas.height = 74);
      const r = this.meshSize.clone(),
        a = new s.FM8();
      o.mq.lg.matches
        ? (r.multiplyScalar(this.meshSizeMultiplers.lg),
          a.set(100, 700),
          a.multiplyScalar(o.window.h / 1100))
        : o.mq.md.matches
          ? (r.multiplyScalar(this.meshSizeMultiplers.md),
            a.set(100, 700),
            a.multiplyScalar(o.window.h / 1100))
          : o.mq.sm.matches
            ? (r.multiplyScalar(this.meshSizeMultiplers.sm), a.set(100, 500))
            : (r.multiplyScalar(this.meshSizeMultiplers.default), a.set(100, 600));
      let l = this.meshSizeMultiplers.default;
      o.mq.lg.matches
        ? (l = this.meshSizeMultiplers.lg)
        : o.mq.md.matches
          ? (l = this.meshSizeMultiplers.md)
          : o.mq.sm.matches && (l = this.meshSizeMultiplers.sm);
      let c = 1;
      o.mq.xlg.matches
        ? (c = this.sceneScale + 0.2)
        : o.mq.lg.matches && (c = this.sceneScale + 0.3),
        r.multiplyScalar(c),
        (l *= c);
      const h = r.y + 24;
      let u = 0;
      this.projects.children.forEach((t) => {
        if (!t.visible) return;
        const i = t.children[0],
          s = t.children[1];
        this.ctx.clearRect(0, 0, this.textCanvas.width, this.textCanvas.height),
          (this.ctx.fillStyle = "#000000"),
          (this.ctx.font = '600 26px "Neue Montreal", sans-serif'),
          (this.ctx.textAlign = "left"),
          (this.ctx.textBaseline = "top"),
          this.ctx.fillText(t.name, 0, 0),
          (this.ctx.font = '400 26px "Neue Montreal", sans-serif'),
          this.ctx.fillText(t.description, 0, 32),
          (this.ctx.fillStyle = "#000000"),
          this.ctx.fillRect(0, this.textCanvas.height - 1.5, this.textCanvas.width, 1.5),
          this.ctx.drawImage(
            this.canvasArrow,
            this.textCanvas.width - 16,
            this.textCanvas.height - 36,
            16,
            16,
          ),
          (s.material.uniforms.uTexture.value.needsUpdate = !0),
          o.Gl.renderer.initTexture(s.material.uniforms.uTexture.value),
          s.material.uniforms.u_imageSize.value.set(this.textCanvas.width, this.textCanvas.height),
          s.material.uniforms.u_meshSize.value.set(this.textCanvas.width, this.textCanvas.height),
          (s.material.uniforms.u_heightOffset.value = 430 / this.textCanvas.height),
          s.scale.set(this.textCanvas.width * l, this.textCanvas.height * l, 1),
          s.material.uniforms.u_bendPoint.value.copy(a),
          i.material.uniforms.u_bendPoint.value.copy(a),
          i.scale.set(r.x, r.y, 1),
          i.material.uniforms.u_meshSize.value.copy(r),
          (s.position.x = 0.5 * -r.x + 0.5 * s.scale.x),
          (s.position.y = 0.5 * -r.y - 0.5 * s.scale.y - 6);
        const d = o.mq.md.matches ? 2 : 1;
        let m = o.mq.md.matches ? 20 : 10;
        m *= c;
        let p,
          f = (u % d) * r.x;
        (p = o.mq.md.matches
          ? Math.floor(u / d) * h - n.y / 2 + 80
          : Math.floor(u / d) * h - n.y / 2 + 30),
          (f += (u % d) * m),
          (p += Math.floor(u / d) * m),
          d > 1 && (f -= 0.5 * (r.x + m)),
          u % d == 0 && (this.projectsHeight += h),
          t.position.set(f, -p, 1e3),
          t.bbox.getSize(e),
          u++;
      }),
        o.mq.md.matches
          ? (this.projectsHeight -= h - 250 * c + 0.1 * o.window.h)
          : (this.projectsHeight -= h - 250 + 0.1 * o.window.h),
        (this.scrollPos = this.tweenParams.smoothScrollPos = 0);
    }
    buildArches() {
      this.archMaterial = new s.kaV({
        matcap: o.Gl.assets.textures.projectModelMatcap,
        color: this.initialColor,
      });
      (this.arches = new s.SPe(this.assets.models.arch.geometry, this.archMaterial, 5)),
        this.dummyObject.scale.setScalar(300),
        this.dummyObject.rotation.set(0, s.M8C.degToRad(90), 0),
        (this.archLength = 2 * this.dummyObject.scale.x),
        (this.archScrollOffset = this.archLength);
      for (let e = 0; e < 5; e++)
        this.dummyObject.position.set(0, 300, -this.archLength * e),
          this.dummyObject.updateMatrix(),
          this.arches.setMatrixAt(e, this.dummyObject.matrix);
      (this.archesGroup = new s.ZAu()),
        this.archesGroup.add(this.arches),
        (this.archesGroup.position.z = this.initialScrollPos),
        (this.arches.position.z = 200),
        this.scene.add(this.archesGroup);
    }
    buildFloor() {
      this.floorMaterial = new s.kaV({
        matcap: o.Gl.assets.textures.projectModelMatcap,
        color: this.initialColor,
        transparent: !0,
        depthWrite: !1,
      });
      (this.floor = new s.SPe(this.assets.models.floor.geometry, this.floorMaterial, 3)),
        this.assets.models.floor.geometry.rotateY(s.M8C.degToRad(-90)),
        this.dummyObject.scale.setScalar(300),
        this.dummyObject.rotation.set(0, 0, 0),
        this.assets.models.floor.geometry.computeBoundingBox(),
        (this.floorLength =
          (-this.assets.models.floor.geometry.boundingBox.min.z +
            this.assets.models.floor.geometry.boundingBox.max.z) *
            this.dummyObject.scale.x *
            2 -
          70),
        (this.floorScrollOffset = this.floorLength);
      for (let e = 0; e < 3; e++)
        this.dummyObject.position.set(0, -300, 0.5 * -this.floorLength * e),
          this.dummyObject.rotation.set(0, s.M8C.degToRad(180) * (e % 2), 0),
          this.dummyObject.updateMatrix(),
          this.floor.setMatrixAt(e, this.dummyObject.matrix);
      (this.floorGroup = new s.ZAu()),
        this.floorGroup.add(this.floor),
        (this.floorGroup.position.z = this.initialScrollPos),
        (this.floor.position.z = 0.3 * this.floorLength),
        this.scene.add(this.floorGroup);
    }
    buildGodRays() {
      (this.godrayLength = 1500), (this.godrayScrollOffset = 1500);
      (this.godrays = new s.SPe(
        new s._12(),
        new s.jyz({
          vertexShader:
            "#define GLSLIFY 1\nattribute float aOffset;\n\nvarying vec2 vUv;\nvarying vec4 vWorldPosition;\n\nvoid main () {\n    vUv = uv;\n\n\tvec4 worldPosition = vec4( position, 1.0 );\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tvWorldPosition = modelMatrix * worldPosition;\n\n\tvec4 mvPosition = vec4( position, 1.0 );\n\t#ifdef USE_INSTANCING\n\t\tmvPosition = instanceMatrix * mvPosition;\n\t#endif\n\tmvPosition = modelViewMatrix * mvPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n}",
          fragmentShader:
            "#define GLSLIFY 1\nvarying vec2 vUv;\nvarying vec4 vWorldPosition;\n\nuniform sampler2D uNoiseTexture;\nuniform float uTime;\nuniform vec2 uDirection;\nuniform float uStrength;\nuniform float uLength;\nuniform float uFadeSmoothness;\nuniform float uScale;\nuniform float uSpeed;\nuniform vec3 uLightColor;\nuniform float fogNear;\nuniform float fogFar;\n\nconst vec2 lengthDirection = vec2(0., -1.);\nconst vec2 center = vec2(0.5);\n\nvoid main() {\n\tvec2 worldPos = vWorldPosition.xy * 0.1;\n\tvec2 godRayOrigin = worldPos + vec2(-uDirection.x, uDirection.y);\n    float uvDirection = atan(godRayOrigin.y, godRayOrigin.x);\n\tuvDirection *= uScale;\n\n\tfloat noise1 = texture2D(uNoiseTexture, vec2(uvDirection - uTime * 0.01)).r;\n\tfloat noise2 = texture2D(uNoiseTexture, vec2(uvDirection + uTime * 0.05 * uSpeed, uvDirection) * 1.5).g;\n\tfloat alpha = min(noise1, noise2);\n\n\tvec2 v2 = normalize(lengthDirection);\n    float d = v2.x * center.x + v2.y * center.y;\n\tfloat length = uLength;\n\talpha *= (1.0 - smoothstep(-uFadeSmoothness, 0.0, v2.x * vUv.x + v2.y * vUv.y - (d - 0.5 + length * (1. + uFadeSmoothness))));\n\n\talpha *= uStrength;\n\n\tgl_FragColor = vec4(uLightColor, alpha);\n\n\tgl_FragColor.a *= smoothstep(0., 500., cameraPosition.z - 1000. - vWorldPosition.z);\n\n\tfloat fogDepth = gl_FragCoord.z / gl_FragCoord.w;\n\tfloat fogFactor = smoothstep(fogNear, fogFar, fogDepth);\n\tgl_FragColor.a = mix(gl_FragColor.a, 0., fogFactor);\n}",
          uniforms: {
            uTime: o.Gl.globalUniforms.u_time,
            uNoiseTexture: { value: o.Gl.assets.textures.gradientNoise },
            fogNear: { value: this.scene.fog.near },
            fogFar: { value: this.scene.fog.far },
            uDirection: { value: new s.FM8(-100, -150) },
            uStrength: { value: 0.25 },
            uLength: { value: 0.4 },
            uFadeSmoothness: { value: 0.7 },
            uScale: { value: 0.26 },
            uSpeed: { value: 0.45 },
            uLightColor: { value: new s.Ilk(16770496) },
          },
          transparent: !0,
          depthTest: !1,
          blending: s.WMw,
        }),
        3,
      )),
        (this.godrays.renderOrder = 100),
        this.dummyObject.position.set(0, 0, 0),
        this.dummyObject.rotation.set(0, 0, 0),
        this.dummyObject.scale.set(1, 1, 1);
      const e = [];
      for (let t = 0; t < 3; t++)
        this.dummyObject.position.set(0, 0, -this.godrayLength * t),
          this.dummyObject.scale.set(1e4, 3e3, 1),
          this.dummyObject.updateMatrix(),
          this.godrays.setMatrixAt(t, this.dummyObject.matrix),
          e.push(Math.random());
      (this.godraysGroup = new s.ZAu()),
        this.godraysGroup.add(this.godrays),
        (this.godraysGroup.position.z = this.initialScrollPos),
        this.scene.add(this.godraysGroup);
    }
    preBuildPasses() {
      (this.renderPass = new qi.C(this.scene, this.camera)),
        (this.renderPass.name = "Project Menu"),
        (this.renderPass.enabled = !1),
        (this.renderPass.clear = !1),
        (this.savePass = new bs(
          new s.dd2(
            o.window.w * o.Gl.renderer.getPixelRatio(),
            o.window.fullHeight * o.Gl.renderer.getPixelRatio(),
            { minFilter: s.wem, magFilter: s.wem, depthBuffer: !1 },
          ),
        )),
        (this.savePass.name = "Project Menu Scene Texture"),
        (this.savePass.enabled = !1),
        (this.transitionPass = new ot.T(
          new s.jyz({
            vertexShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
            fragmentShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform sampler2D tDiffuse;\nuniform vec3 u_bgColor;\nuniform float u_progress;\nuniform float u_opacity;\n\nconst vec2 center = vec2(0.5, 0.5);\nconst float smoothness = 0.6;\n\nvoid main() {\n\tvec2 v = normalize(vec2(1., 0.));\n\tv /= abs(v.x)+abs(v.y);\n\tfloat d = v.x * center.x + v.y * center.y;\n\tfloat m =\n\t\t(1.0-step(1. - u_progress, 0.0)) *\n\t\t(1.0 - smoothstep(-smoothness, 0.0, v.x * vUv.x + v.y * vUv.y - (d-0.5+(1. - u_progress)*(1.+smoothness))));\n\tm = clamp(m, 0.0, 1.0);\n\n\tvec4 sceneColor = texture2D(tDiffuse, vUv);\n\tif (sceneColor.a < 1.) {\n\t\tsceneColor = vec4(u_bgColor, 0.);\n\t}\n\n\tgl_FragColor = mix(vec4(u_bgColor, u_opacity), sceneColor, m);\n}",
            uniforms: {
              tDiffuse: { value: null },
              u_bgColor: { value: new s.Ilk() },
              u_progress: { value: 0 },
              u_opacity: { value: 1 },
            },
            transparent: !0,
          }),
        )),
        (this.transitionPass.name = "Project Menu to Project Transition"),
        (this.transitionPass.enabled = !1),
        o.Gl.composerPasses.add(this.renderPass, 10),
        o.Gl.composerPasses.add(this.savePass, 11),
        o.Gl.composerPasses.add(this.transitionPass, 15);
    }
    updateScrollPos() {
      this.allowControl &&
        (this.tweenParams.smoothScrollPos +=
          0.05 * (this.scrollPos - this.tweenParams.smoothScrollPos));
    }
    updateCamera() {
      this.camera.position.copy(this.initialCameraPosition),
        this.camera.lookAt(0, 0, 0),
        o.isTouch ||
          (this.brownianMotion.update(0.5 * o.clockDelta),
          this.camera.updateMatrix(),
          this.camera.matrix.multiply(this.brownianMotion.matrix),
          this.camera.matrix.decompose(
            this.camera.position,
            this.camera.quaternion,
            this.camera.scale,
          ),
          this.camera.translateZ(-this.options.cameraZOffset),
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
          this.camera.translateZ(this.options.cameraZOffset)),
        (this.camera.position.x += this.tweenParams.cameraXOffset),
        (this.camera.position.y += this.tweenParams.cameraYOffset),
        (this.camera.position.z += this.tweenParams.cameraZOffset),
        (this.camera.rotation.y += this.tweenParams.cameraYRotationOffset),
        this.camera.updateMatrixWorld();
    }
    calculateVelocity() {
      (this.scrollDelta = 5e-4 * (this.scrollPos - this.tweenParams.smoothScrollPos)),
        (this.smoothScrollDelta = s.M8C.lerp(this.scrollDelta, 0, 0.01)),
        (this.tweenParams.velocity += 0.075 * (this.smoothScrollDelta - this.tweenParams.velocity)),
        (this.globalUniforms.u_velocity.value = this.tweenParams.velocity);
    }
    updateProjectHoverPositions() {
      this.allowControl &&
        this.projects.children.forEach((e) => {
          e.visible && e.bbox.setFromObject(e);
        });
    }
    updateRaycaster() {
      var e;
      this.allowControl &&
        (this.raycaster.setFromCamera(o.mouse.glNormalized, this.camera),
        (o.isTouch || !this.pointerDown) &&
          ((this.intersects = []),
          this.clickableItems.forEach((e) => {
            e.visible && this.raycaster.ray.intersectsBox(e.bbox) && this.intersects.push(e);
          }),
          this.intersects.length > 0 && this.hoveredItem !== this.intersects[0]
            ? ("Group" === (null === (e = this.hoveredItem) || void 0 === e ? void 0 : e.type) &&
                v.ZP.to(this.hoveredItem.children[0].material.uniforms.u_innerScale, {
                  duration: 0.3,
                  ease: "power2.out",
                  value: 1,
                }),
              (this.hoveredItem = this.intersects[0]),
              o.isTouch ||
                (v.ZP.to(this.hoveredItem.children[0].material.uniforms.u_innerScale, {
                  duration: 0.3,
                  ease: "power2.out",
                  value: 1.1,
                }),
                (document.body.style.cursor = "pointer"),
                o.Cursor.hideEnter()))
            : 0 === this.intersects.length &&
              !1 !== this.hoveredItem &&
              void 0 !== this.hoveredItem &&
              (o.isTouch ||
                (v.ZP.to(this.hoveredItem.children[0].material.uniforms.u_innerScale, {
                  duration: 0.3,
                  ease: "power2.out",
                  value: 1,
                }),
                (document.body.style.cursor = "auto"),
                o.Cursor.hideLeave()),
              (this.hoveredItem = !1))));
    }
    addPreSceneEvents() {
      o.RAFCollection.add(this.onPreSceneRaf, 10);
    }
    removePreSceneEvents() {
      o.RAFCollection.remove(this.onPreSceneRaf);
    }
    addEvents() {
      o.RAFCollection.add(this.onRaf, 11),
        n.on("ProjectFilters:change", this.onProjectFiltersChange);
    }
    addInteractionEvents() {
      n.on("wheel", window, this.onScroll),
        n.on(o.events.MOUSEDRAG, this.onDrag),
        n.on(o.events.MOUSEUP, this.onClick);
    }
    sampleVideos() {
      this.assets.projects.forEach((e) => {
        for (const t in e.textures)
          e.textures[t].image.play &&
            e.textures[t].image.play().then(() => {
              e.textures[t].image.pause();
            });
      });
    }
    load() {
      (this.canvasArrow = new Image()),
        o.AssetLoader.add(
          new Promise((e) => {
            (this.canvasArrow.onload = e),
              (this.canvasArrow.src =
                "/wp-content/themes/unseen/resources/assets/svg-sprite/arrow.svg");
          }),
        );
      for (let e = 0; e < window.projects.length; e++) {
        const t = window.projects[e],
          i = { textures: {}, models: {} };
        for (let e = 0; e < t.images.length; e++)
          "ktx2" === t.images[e].image.split(".").pop()
            ? o.AssetLoader.loadKtxTexture(t.images[e].image).then((s) => {
                i.textures[t.images[e].name] = s;
              })
            : o.AssetLoader.loadTexture(t.images[e].image).then((s) => {
                i.textures[t.images[e].name] = s;
              });
        this.assets.projects.push(i);
      }
    }
    loadArches() {
      o.AssetLoader.loadKtxTexture(ft("images/project-menu/arch.ktx2")).then((e) => {
        this.assets.textures.arch = e;
      }),
        o.AssetLoader.loadTexture(ft("images/project-menu/sand-rotate.jpg"), {
          wrapping: s.rpg,
        }).then((e) => {
          e.repeat.set(5, 5), (e.needsUpdate = !0), (this.assets.textures.sand = e);
        }),
        o.AssetLoader.loadGltf(ft("models/project-menu/arch-dc.glb")).then((e) => {
          this.assets.models.arch = e.scene.children[0];
        }),
        o.AssetLoader.loadGltf(ft("models/project-menu/floor-dc.glb")).then((e) => {
          this.assets.models.floor = e.scene.children[0];
        });
    }
    destroy() {
      n.off("wheel", window, this.onScroll),
        n.off(o.events.MOUSEDRAG, this.onDrag),
        n.off(o.events.MOUSEUP, this.onClick),
        n.off("ProjectFilters:change", this.onProjectFiltersChange),
        o.RAFCollection.remove(this.onRaf),
        this.removePreSceneEvents(),
        o.Gl.fluidSim.disable(),
        o.ASScroll.containerElement.style.removeProperty("z-index"),
        o.body.style.removeProperty("cursor"),
        (this.options.cameraMovementMultiplier = 1),
        this.camera.position.copy(this.initialCameraPosition),
        this.camera.rotation.set(0, 0, 0),
        (this.scrollDelta = 0),
        (this.smoothScrollDelta = 0),
        (this.dragging = !1),
        (this.scrollPos = this.initialScrollPos),
        (this.allowControl = !1),
        (this.tweenParams = {
          smoothScrollPos: this.initialScrollPos,
          cameraXOffset: 0,
          cameraYOffset: 0,
          cameraZOffset: 0,
          cameraYRotationOffset: 0,
          velocity: 0,
        }),
        (this.projects.position.y = this.initialScrollPos);
      for (let e = 0; e < this.projects.children.length; e++)
        for (let t = 0; t < this.projects.children[e].children.length; t++) {
          const i = this.projects.children[e].children[t];
          "video" === i.mediaType &&
            ((i.material.uniforms.uTexture.value.image.src = ""),
            i.material.uniforms.uTexture.value.image.load());
        }
      this.resourceTracker.dispose(),
        (this.renderPass.enabled = !1),
        (this.savePass.enabled = !1),
        (this.transitionPass.enabled = !1);
    }
  }
