// source: 3329.js lines 4575-4800
class Lt {
    constructor() {
      At(this, "onRaf", (e) => {
        (o.clockDelta = this.clock.getDelta()),
          (this.globalUniforms.u_time.value = e),
          (this.globalUniforms.u_delta.value = o.clockDelta > 0.016 ? 0.016 : o.clockDelta),
          (this.screenFxPass.uniforms.u_time.value = e),
          o.mouse.smooth.glNormalized.lerp(o.mouse.glNormalized, 0.05),
          this.composer.render();
      }),
        At(this, "onFPSChecked", (e) => {
          e < 4 &&
            (2 === this.renderer.getPixelRatio()
              ? (this.renderer.setPixelRatio(1.5), this.composer.setPixelRatio(1.5))
              : 1.5 !== this.renderer.getPixelRatio() ||
                o.isTouch ||
                (this.composer.reset(new s.dd2(o.window.w, o.window.fullHeight, { samples: 0 })),
                this.renderer.setPixelRatio(1),
                this.composer.setPixelRatio(1)),
            this.composer.setSize(o.window.w, o.window.fullHeight),
            this.fxaaPass.material.uniforms.resolution.value.set(
              1 / (o.window.w * this.renderer.getPixelRatio()),
              1 / (o.window.fullHeight * this.renderer.getPixelRatio()),
            ),
            this.globalUniforms.u_resolution.value.set(
              o.window.w * this.renderer.getPixelRatio(),
              o.window.fullHeight * this.renderer.getPixelRatio(),
            ));
        }),
        n.bindAll(this, ["onResize"]),
        (this.dom = { canvas: document.getElementById("gl") }),
        (this.assets = { models: {}, textures: {} }),
        l.ZP.registerPlugin(_t),
        this.setup(),
        this.addEvents();
    }
    setup() {
      (this.renderer = new s.CP7({
        alpha: !0,
        antialias: !1,
        canvas: this.dom.canvas,
        powerPreference: "high-performance",
        stencil: !1,
      })),
        this.renderer.setPixelRatio(o.window.dpr <= 2 ? o.window.dpr : 2),
        this.renderer.setSize(o.window.w, o.window.fullHeight);
      const e = 1500,
        t = (2 * Math.atan(o.window.fullHeight / 2 / e) * 180) / Math.PI;
      (this.camera = new s.cPb(t, o.window.w / o.window.fullHeight, 1, 2200)),
        this.camera.position.set(0, 0, e),
        (this.scene = new s.xsS()),
        (this.scene.fog = new s.ybr(16777215, e, this.camera.far)),
        (this.scene.fog.origVals = { near: this.scene.fog.near, far: this.scene.fog.far }),
        o.AssetLoader.ktxLoader.detectSupport(this.renderer);
      const i = this.renderer.getDrawingBufferSize(new s.FM8());
      let n;
      n = o.isTouch ? 0 : o.window.dpr > 1 ? 1 : 2;
      const r = new s.dd2(i.width, i.height, { samples: n });
      (this.composer = new st.xC(this.renderer, r)),
        (this.composerPasses = new at(this.composer.passes)),
        (this.clock = new s.SUY()),
        (this.cssRenderer = new pt()),
        this.cssRenderer.setSize(o.window.w, o.window.fullHeight),
        (this.cssRenderer.domElement.style.position = "absolute"),
        (this.cssRenderer.domElement.style.top = 0),
        (this.cssRenderer.domElement.style.zIndex = 60),
        (this.cssRenderer.domElement.style.pointerEvents = "none"),
        (this.cssRenderer.domElement.style.opacity = 0),
        (this.cssRenderer.domElement.style.visibility = "hidden"),
        document.body.appendChild(this.cssRenderer.domElement),
        (this.cssScene = new s.xsS()),
        (this.globalUniforms = {
          u_time: { value: 0 },
          u_delta: { value: 0 },
          u_resolution: {
            value: new s.FM8(
              o.window.w * this.renderer.getPixelRatio(),
              o.window.fullHeight * this.renderer.getPixelRatio(),
            ),
          },
          fogNear: { value: e },
          fogFar: { value: this.camera.far },
          fogColor: { value: new s.Ilk() },
        }),
        this.loadGlobalAssets();
    }
    loadGlobalAssets() {
      (this.webglFonts = {
        "Neue Montreal": {
          url: `${o.assetsUrl}fonts/NeueMontreal-Regular.woff`,
          sdfGlyphSize: 128,
        },
        "Saol Display": {
          url: `${o.assetsUrl}fonts/SaolDisplay-LightItalic.woff`,
          sdfGlyphSize: 128,
        },
      }),
        o.AssetLoader.add(
          new Promise((e) => {
            (0, nt.C5)(
              {
                font: this.webglFonts["Neue Montreal"].url,
                characters: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789’()&-,",
                sdfGlyphSize: this.webglFonts["Neue Montreal"].sdfGlyphSize,
              },
              e,
            );
          }),
        ),
        o.AssetLoader.add(
          new Promise((e) => {
            (0, nt.C5)(
              {
                font: this.webglFonts["Saol Display"].url,
                characters: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789’()&-",
                sdfGlyphSize: this.webglFonts["Saol Display"].sdfGlyphSize,
              },
              e,
            );
          }),
        ),
        o.AssetLoader.loadTexture(ft("images/matcap-white.png")).then((e) => {
          this.assets.textures.matcap = e;
        }),
        o.AssetLoader.loadTexture(ft("images/matcap-black.png")).then((e) => {
          this.assets.textures.matcapBlack = e;
        }),
        o.AssetLoader.loadTexture(ft("images/project-model-matcap.png")).then((e) => {
          this.assets.textures.projectModelMatcap = e;
        }),
        o.AssetLoader.loadTexture(ft("images/project-model-matcap-dark.png")).then((e) => {
          this.assets.textures.projectModelMatcapDark = e;
        }),
        o.AssetLoader.loadTexture(ft("images/noise-small.png"), { wrapping: s.rpg }).then((e) => {
          this.assets.textures.noiseSmall = e;
        }),
        o.AssetLoader.loadTexture(ft("images/gradient-noise.jpg"), { wrapping: s.rpg }).then(
          (e) => {
            this.assets.textures.gradientNoise = e;
          },
        );
    }
    generateTexture(e, t = {}, i = !1) {
      return (
        e instanceof HTMLImageElement
          ? (e = new s.xEZ(e))
          : e instanceof HTMLVideoElement && (e = new s.fO1(e)),
        (e.minFilter = t.minFilter || (i ? s.wem : s.D1R)),
        (e.magFilter = t.magFilter || s.wem),
        (e.wrapS = e.wrapT = t.wrapping || s.uWy),
        (e.flipY = void 0 === t.flipY || t.flipY),
        (e.needsUpdate = !0),
        this.renderer.initTexture(e),
        e
      );
    }
    addPasses() {
      (this.screenFxPass = new ot.T({
        uniforms: {
          tDiffuse: { value: null },
          u_time: { value: 0 },
          u_noiseOnly: { value: 0 },
          u_maxDistort: { value: 0.4 },
          u_bendAmount: { value: -0.15 },
          u_vignetteStrength: { value: o.urlParams.has("novignette") ? 0 : 0.05 },
        },
        fragmentShader:
          "precision highp float;\n#define GLSLIFY 1\n\nuniform sampler2D tDiffuse;\nuniform float u_time;\nuniform float u_noiseOnly;\nuniform float u_maxDistort;\nuniform float u_bendAmount;\nuniform float u_vignetteStrength;\nvarying vec2 vUv;\n\nconst int iterations = 5;\n\nvec2 barrelDistortion(vec2 coord, float amt) {\n\tvec2 cc = coord - 0.5;\n\tfloat dist = dot(cc, cc);\n\treturn coord + cc * dist * amt;\n}\n\nfloat sat( float t )\n{\n\treturn clamp( t, 0.0, 1.0 );\n}\n\nfloat linterp( float t ) {\n\treturn sat( 1.0 - abs( 2.0*t - 1.0 ) );\n}\n\nfloat remap( float t, float a, float b ) {\n\treturn sat( (t - a) / (b - a) );\n}\n\nvec4 spectrum_offset( float t ) {\n\tvec4 ret;\n\tfloat lo = step(t,0.5);\n\tfloat hi = 1.0-lo;\n\tfloat w = linterp( remap( t, 1.0/6.0, 5.0/6.0 ) );\n\tret = vec4(lo,1.0,hi, 1.) * vec4(1.0-w, w, 1.0-w, 1.);\n\n\treturn pow( ret, vec4(1.0/2.2) );\n}\n\nfloat hash12(vec2 p) {\n\tvec3 p3  = fract(vec3(p.xyx) * .1031);\n    p3 += dot(p3, p3.yzx + 33.33);\n    return fract((p3.x + p3.y) * p3.z);\n}\n\nvoid main() {\n    float f = hash12(gl_FragCoord.xy + u_time);\n    vec4 noise = vec4(vec3(f), 0.05) * 0.07;\n\n\tvec4 baseColor;\n\tif (u_noiseOnly > 0.) {\n\t\tbaseColor = texture2D(tDiffuse, vUv);\n\t}\n\n\tvec4 screenFx;\n\tif (u_noiseOnly < 1.) {\n\t\tvec4 sumcol = vec4(0.0);\n\t\tvec4 sumw = vec4(0.0);\n\t\tfloat reci_num_iter_f = 1.0 / float(iterations);\n\t\tfor (int i = 0; i < iterations; i++){\n\t\t\tfloat t = float(i) * reci_num_iter_f;\n\t\t\tvec4 w = spectrum_offset( t );\n\t\t\tsumw += w;\n\t\t\tsumcol += w * texture2D( tDiffuse, barrelDistortion(vUv, u_bendAmount * u_maxDistort*t ) );\n\t\t}\n\n\t\tvec2 uv2 = vUv;\n\t\tuv2 *= 1.0 - vUv.yx;   //vec2(1.0)- uv.yx; -> 1.-u.yx; Thanks FabriceNeyret !\n\t\tfloat vig = uv2.x*uv2.y * 20.0; // multiply with sth for intensity\n\t\tvig = pow(vig, u_vignetteStrength); // change pow for modifying the extend of the  vignette\n\n\t\tscreenFx = mix(vec4(vec3(0.), 1.), sumcol / sumw, vig);\n\t}\n\t\n\t\t\n\tgl_FragColor = mix(screenFx, baseColor, u_noiseOnly) + noise;\n}",
        vertexShader: it,
      })),
        (this.fxaaPass = new ot.T(rt.C)),
        (this.fxaaPass.material.uniforms.resolution.value.x =
          1 / (o.window.w * this.renderer.getPixelRatio())),
        (this.fxaaPass.material.uniforms.resolution.value.y =
          1 / (o.window.fullHeight * this.renderer.getPixelRatio())),
        (this.fluidSim = new jt({
          fluid: {
            resolution: 128,
            force: 20,
            iterations: 1,
            mouseRadius: 0.2,
            pressure: 0.999,
            viscosity: 0.999,
            forceClamp: !1,
          },
        })),
        (this.fluidPass = new ot.T(
          new s.jyz({
            vertexShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main()\t{\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",
            fragmentShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform sampler2D uFluidTexture;\nuniform sampler2D tDiffuse;\nuniform float uOpacity;\nuniform vec2 uRamp;\nuniform float uImageDistortion;\n\nconst vec3 W = vec3(0.2125, 0.7154, 0.0721);\nfloat luminance(in vec3 color) {\n    return dot(color, W);\n}\n\nvoid main(){\n    vec4 fluid = texture2D(uFluidTexture, vUv);\n\tvec2 fluidPos = -normalize(fluid.rgb).xy;\n    vec4 sceneColor = texture2D(tDiffuse, vUv + fluidPos * uImageDistortion);\n    float lum = luminance(abs(fluid.rgb));\n    float gradient = smoothstep(uRamp.x, uRamp.y, lum);\n\tsceneColor.rgb += gradient * uOpacity * (1. - sceneColor.a );\n\tgl_FragColor = sceneColor;\n}",
            uniforms: {
              uFluidTexture: { value: this.fluidSim.velocitySim.texture },
              tDiffuse: { value: null },
              uOpacity: { value: 0.03 },
              uImageDistortion: { value: 0 },
              uRamp: { value: new s.FM8(0, 1) },
            },
          }),
        )),
        this.composerPasses.add(this.screenFxPass, 101);
    }
    addEvents() {
      n.on(o.events.RESIZE, this.onResize),
        o.RAFCollection.add(this.onRaf, 99),
        n.on("FPSChecked", this.onFPSChecked);
    }
    onResize() {
      (this.camera.fov =
        (2 * Math.atan(o.window.fullHeight / 2 / this.camera.position.z) * 180) / Math.PI),
        (this.camera.aspect = o.window.w / o.window.fullHeight),
        this.camera.updateProjectionMatrix(),
        this.renderer.setSize(o.window.w, o.window.fullHeight),
        this.composer.setSize(o.window.w, o.window.fullHeight),
        (this.fxaaPass.material.uniforms.resolution.value.x =
          1 / (o.window.w * this.renderer.getPixelRatio())),
        (this.fxaaPass.material.uniforms.resolution.value.y =
          1 / (o.window.fullHeight * this.renderer.getPixelRatio())),
        this.cssRenderer.setSize(o.window.w, o.window.fullHeight),
        this.globalUniforms.u_resolution.value.set(
          o.window.w * this.renderer.getPixelRatio(),
          o.window.fullHeight * this.renderer.getPixelRatio(),
        );
    }
  }
