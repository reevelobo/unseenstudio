// source: 3329.js lines 9681-10373
class ws {
    constructor() {
      ys(this, "onProjectsBtnClick", () => {
        n.off("mouseenter", this.viewProjectsBtn3D.element, this.onProjectsBtnEnter),
          n.off("mouseleave", this.viewProjectsBtn3D.element, this.onProjectsBtnLeave);
      }),
        ys(this, "onProjectsBtnEnter", () => {
          l.ZP.to(this.options, {
            cameraTranslateZ: -0.005,
            overwrite: !0,
            duration: 2,
            ease: "power2.out",
          });
        }),
        ys(this, "onProjectsBtnLeave", () => {
          l.ZP.to(this.options, {
            cameraTranslateZ: 0,
            overwrite: !0,
            duration: 1,
            ease: "power2.out",
          });
        }),
        ys(this, "onRaf", (e) => {
          this.smoothMouse.lerp(o.mouse.glNormalized, 0.075),
            this.smoothMouse2.lerp(o.mouse.glNormalized, 0.02),
            (this.world.rotation.y -= 1e-4),
            (this.globalUniforms.u_time.value = e),
            this.renderCss &&
              (this.camera.position.multiplyScalar(1e3),
              o.Gl.cssRenderer.render(o.Gl.cssScene, this.camera),
              this.camera.position.multiplyScalar(0.001)),
            this.updateCameraPosition();
        }),
        ys(this, "onResize", () => {
          (this.camera.aspect = o.window.w / o.window.fullHeight),
            this.camera.updateProjectionMatrix(),
            this.camera.setFocalLength(o.mq.sm.matches ? 36 : 42);
        }),
        ys(this, "updateHtmlScale", () => {
          if (!this.viewProjectsBtn3D) return;
          const e =
            1e3 * -(this.objectsData.ho.position.z - this.objectsData.cam.children[3].position.z);
          this.viewProjectsBtn3D.scale.setScalar(e / o.Gl.cssRenderer.cache.camera.fov),
            this.contactContent3D.scale.setScalar(100 / o.Gl.cssRenderer.cache.camera.fov);
        }),
        (this.scene = new s.xsS()),
        (this.camera = o.Gl.camera.clone()),
        (this.firstLoad = !1),
        (this.renderCss = !1),
        (this.isHome = document.body.classList.contains("home")),
        (this.dom = { navHome: p(".js-nav-home"), navContact: p(".js-nav-contact") }),
        (this.globalUniforms = { u_time: { value: 0 } }),
        (this.tweenParams = { cameraPathProgress: this.isHome ? 1 : 0, cameraYOffset: 0 }),
        (this.devCam = o.urlParams.has("devcam")),
        (this.camPos = new s.Pa4(-0.15, 0.05, 0)),
        (this.lookAt = new s.Pa4(-0.26, 0.04, -0.1)),
        (this.options = {
          mouseMoveAngleX: 0.135,
          mouseMoveAngleY: 0.035,
          cameraZOffset: 0.1,
          cameraTranslateZ: 0,
          cameraMotionPosAmplitude: 0.026,
          cameraMotionRotAmplitude: 0.0132,
          cameraMotionPosFrequency: 0.21,
          cameraMotionRotFrequency: 0.59,
          homeDemo: o.urlParams.has("homedemo"),
          disableCursor: o.urlParams.has("disablecursor"),
        }),
        (this.smoothMouse = new s.FM8()),
        (this.smoothMouse2 = new s.FM8()),
        (this.resourceTracker = new pi()),
        this.load();
    }
    build() {
      (this.instanceDummy = new s.Tme()),
        (this.brownianMotion = new ls()),
        (this.brownianMotion.positionAmplitude = this.options.cameraMotionPosAmplitude),
        (this.brownianMotion.rotationAmplitude = this.options.cameraMotionRotAmplitude),
        (this.brownianMotion.positionFrequency = this.options.cameraMotionPosFrequency),
        (this.brownianMotion.rotationFrequency = this.options.cameraMotionRotFrequency),
        this.brownianMotion.positionScale.multiplyScalar(0.1),
        this.mapObjectsData(),
        (this.camera.near = 0.001),
        (this.camera.far = 2),
        this.onResize(),
        this.buildObjects(),
        this.buildGrass(),
        this.buildWater(),
        this.buildText(),
        this.buildParticles(),
        this.buildCameraProps(),
        this.buildFluidSim(),
        this.buildHtml(),
        this.options.homeDemo &&
          this.options.disableCursor &&
          (f(".cursor").style.display = "none"),
        this.buildPasses(),
        this.firstLoad && this.enable(),
        n.on(o.events.RESIZE, this.onResize);
    }
    mapObjectsData() {
      this.objectsData = {};
      for (let e = 0; e < this.assets.objectsData.children.length; e++) {
        const t = this.assets.objectsData.children[e];
        this.objectsData[t.name] = t;
      }
    }
    buildObjects() {
      (this.container = new s.ZAu()),
        this.scene.add(this.container),
        (this.assets.textures.skymap.mapping = s.dSO),
        (this.assets.textures.skymap.wrapT = this.assets.textures.skymap.wrapS = s.rpg),
        (this.assets.textures.skymap.flipY = !0),
        this.assets.textures.skymap.repeat.set(6, 6),
        this.assets.textures.skymap.offset.set(0, 1.254),
        (this.assets.textures.skymap.needsUpdate = !0),
        (this.homeRoom = this.assets.models.homeRoom),
        (this.homeRoom.material = new s.vBJ({ map: this.assets.textures.homeRoom })),
        this.applyObjectTransforms(this.homeRoom, "room-1"),
        (this.homeRoom.matrixAutoUpdate = !1),
        this.homeRoom.updateMatrix(),
        this.container.add(this.homeRoom),
        (this.contactRoom = this.assets.models.contactRoom),
        (this.contactRoom.material = new s.vBJ({ map: this.assets.textures.contactRoom })),
        this.applyObjectTransforms(this.contactRoom, "room-2"),
        (this.contactRoom.matrixAutoUpdate = !1),
        this.contactRoom.updateMatrix(),
        this.container.add(this.contactRoom),
        (this.chair = this.assets.models.chair),
        (this.chair.material = new s.vBJ({ map: this.assets.textures.chair })),
        this.applyObjectTransforms(this.chair, "chair"),
        (this.chair.matrixAutoUpdate = !1),
        this.chair.updateMatrix(),
        this.container.add(this.chair),
        (this.pillows = this.assets.models.pillows),
        (this.pillows.material = new s.vBJ({ map: this.assets.textures.pillows })),
        this.applyObjectTransforms(this.pillows, "pillow"),
        (this.pillows.matrixAutoUpdate = !1),
        this.pillows.updateMatrix(),
        this.container.add(this.pillows),
        (this.rocks = this.assets.models.rocks),
        (this.rocks.material = new s.vBJ({ map: this.assets.textures.rock })),
        this.applyObjectTransforms(this.rocks, "rock"),
        (this.rocks.matrixAutoUpdate = !1),
        this.rocks.updateMatrix(),
        this.container.add(this.rocks),
        (this.table = this.assets.models.table),
        this.table.geometry.setAttribute(
          "uv2",
          new s.TlE(this.table.geometry.attributes.uv.array, 2),
        ),
        (this.table.material = new s.vBJ({
          map: this.assets.textures.table,
          envMap: this.assets.textures.skymap,
          reflectivity: 1,
        })),
        this.applyObjectTransforms(this.table, "table-3"),
        (this.table.matrixAutoUpdate = !1),
        this.table.updateMatrix(),
        this.container.add(this.table),
        (this.assets.textures.pearlMatcap.flipY = !0),
        (this.assets.textures.pearlMatcap.needsUpdate = !0),
        (this.ballContainer = new s.ZAu()),
        (this.ball = new s.Kj0(
          new s.Aip(1, 20, 20),
          new s.kaV({ matcap: this.assets.textures.pearlMatcap }),
        )),
        this.applyObjectTransforms(this.ballContainer, "sphere"),
        this.ballContainer.scale.setScalar(0.01),
        this.ball.geometry.computeBoundingBox(),
        (this.ball.position.y = this.ball.geometry.boundingBox.max.z),
        (this.ball.matrixAutoUpdate = !1),
        this.ball.updateMatrix(),
        this.ballContainer.add(this.ball),
        this.container.add(this.ballContainer),
        (this.world = new s.Kj0(
          new s.Aip(1, 6, 6),
          new s.vBJ({ color: 16777215, map: this.assets.textures.skymap, side: s._Li, fog: !1 }),
        )),
        this.container.add(this.world);
    }
    buildGrass() {
      let e;
      (this.grassSharedUniforms = {
        u_baseColor: { value: new s.Ilk(14396108) },
        u_gradientNoiseTexture: { value: o.Gl.assets.textures.gradientNoise },
        fogNear: { value: 0.29 },
        fogFar: { value: 1.09 },
        fogColor: { value: new s.Ilk(14733263) },
        lightPos: { value: new s.Pa4(-0.26, -1.06, -0.22) },
      }),
        (this.land = this.assets.models.land),
        (this.land.material = new s.jyz({
          vertexShader:
            "#define GLSLIFY 1\nvarying vec3 vWorldPosition;\n\nvoid main () {\n\tvWorldPosition = (modelMatrix * vec4(position, 1.)).xyz;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
          fragmentShader:
            "#define GLSLIFY 1\nvarying vec3 vWorldPosition;\n\nuniform vec3 u_baseColor;\nuniform sampler2D u_gradientNoiseTexture;\nuniform float u_time;\nuniform vec3 fogColor;\nuniform float fogNear;\nuniform float fogFar;\n\nvoid main() {\n\tvec3 baseColor = u_baseColor;\n\n\t// vec2 noisePos = vWorldPosition.xz * 8.;\n\n\t// vec3 n1 = (texture2D(u_gradientNoiseTexture, noisePos * 0.3 - vec2(0.5, 0.0)).rgb - 0.5) * 0.2;\n    // vec3 n2 = (texture2D(u_gradientNoiseTexture, noisePos * 0.6 + vec2(n1.x + n1.y) * 0.3 + 200.0 - vec2(0.0, n1.z * 1.0)).rgb - 0.5);\n\t// float noise = (n1.x + n2.x * 4.0 - n1.y + n2.y * 5.0) * 0.3;\n\n\t// baseColor += clamp(noise, -0.2, 0.2) * 0.5;\n\tgl_FragColor = vec4(baseColor, 1.);\n\n\tfloat depth = gl_FragCoord.z / gl_FragCoord.w;\n\tfloat fogFactor = smoothstep( fogNear, fogFar, depth );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n}",
          uniforms: {
            u_baseColor: this.grassSharedUniforms.u_baseColor,
            u_gradientNoiseTexture: this.grassSharedUniforms.u_gradientNoiseTexture,
            u_time: this.globalUniforms.u_time,
            fogNear: this.grassSharedUniforms.fogNear,
            fogFar: this.grassSharedUniforms.fogFar,
            fogColor: this.grassSharedUniforms.fogColor,
          },
        })),
        this.applyObjectTransforms(this.land, "land"),
        (this.land.matrixAutoUpdate = !1),
        this.land.updateMatrix(),
        this.container.add(this.land),
        (e = o.mq.md.matches ? 25e3 : o.mq.sm.matches ? 15e3 : 5e3);
      const t = new s.Pa4(),
        i = new s.Pa4(),
        n = this.land.geometry.clone().toNonIndexed(),
        r = new s.Kj0(n),
        a = new rs.a(r).build(),
        l = new s._12(0.01, 1, 2, 5),
        c = new s.yGw().makeTranslation(0, -0.5, 0);
      l.applyMatrix4(c);
      const h = new s.yGw().makeRotationX(-Math.PI);
      l.applyMatrix4(h);
      const u = l.attributes.position.array;
      for (let e = 0; e < u.length; e += 3) 0 === u[e + 0] && (u[e + 2] = 0.005);
      this.grass = new s.SPe(
        l,
        new s.FIo({
          vertexShader:
            "precision highp float;\n#define GLSLIFY 1\n\nattribute vec3 position;\nattribute vec3 normal;\nattribute vec2 uv;\nattribute mat4 instanceMatrix;\nattribute vec3 instanceColor;\nuniform mat3 normalMatrix;\nuniform mat4 modelViewMatrix;\nuniform mat4 projectionMatrix;\nuniform mat4 modelMatrix;\nuniform float u_time;\nuniform sampler2D u_noise;\nvarying vec3 vNormal;\nvarying vec3 vPosition;\nvarying vec4 vWorldPosition;\nvarying vec3 vViewPosition;\nvarying vec2 vUv;\n\nfloat inCubic(in float t) {\n  return t * t * t;\n}\n\nmat4 inverse(mat4 m) {\n  float a00 = m[0][0], a01 = m[0][1], a02 = m[0][2], a03 = m[0][3],\n      a10 = m[1][0], a11 = m[1][1], a12 = m[1][2], a13 = m[1][3],\n      a20 = m[2][0], a21 = m[2][1], a22 = m[2][2], a23 = m[2][3],\n      a30 = m[3][0], a31 = m[3][1], a32 = m[3][2], a33 = m[3][3],\n\n      b00 = a00 * a11 - a01 * a10,\n      b01 = a00 * a12 - a02 * a10,\n      b02 = a00 * a13 - a03 * a10,\n      b03 = a01 * a12 - a02 * a11,\n      b04 = a01 * a13 - a03 * a11,\n      b05 = a02 * a13 - a03 * a12,\n      b06 = a20 * a31 - a21 * a30,\n      b07 = a20 * a32 - a22 * a30,\n      b08 = a20 * a33 - a23 * a30,\n      b09 = a21 * a32 - a22 * a31,\n      b10 = a21 * a33 - a23 * a31,\n      b11 = a22 * a33 - a23 * a32,\n\n      det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;\n\n  return mat4(\n      a11 * b11 - a12 * b10 + a13 * b09,\n      a02 * b10 - a01 * b11 - a03 * b09,\n      a31 * b05 - a32 * b04 + a33 * b03,\n      a22 * b04 - a21 * b05 - a23 * b03,\n      a12 * b08 - a10 * b11 - a13 * b07,\n      a00 * b11 - a02 * b08 + a03 * b07,\n      a32 * b02 - a30 * b05 - a33 * b01,\n      a20 * b05 - a22 * b02 + a23 * b01,\n      a10 * b10 - a11 * b08 + a13 * b06,\n      a01 * b08 - a00 * b10 - a03 * b06,\n      a30 * b04 - a31 * b02 + a33 * b00,\n      a21 * b02 - a20 * b04 - a23 * b00,\n      a11 * b07 - a10 * b09 - a12 * b06,\n      a00 * b09 - a01 * b07 + a02 * b06,\n      a31 * b01 - a30 * b03 - a32 * b00,\n      a20 * b03 - a21 * b01 + a22 * b00) / det;\n}\n\nmat4 transpose(mat4 m) {\n  return mat4(m[0][0], m[1][0], m[2][0], m[3][0],\n              m[0][1], m[1][1], m[2][1], m[3][1],\n              m[0][2], m[1][2], m[2][2], m[3][2],\n              m[0][3], m[1][3], m[2][3], m[3][3]);\n}\n\nvoid main() {\n\tvUv = vec2(uv.x, 1.-uv.y);\n\t\n\tvec2 size = vec2(256.);\n\tfloat id = float(int(instanceColor.x));\n\tvec2 curlUv = instanceColor.yz;\n\tcurlUv = vec2(mod(id, size.x)/(size.x), (id/size.x)/(size.y));\n\tvec4 c = texture2D(u_noise, curlUv);\n\tfloat noise2 = texture2D(u_noise, curlUv * 0.08 + u_time * 0.007).r;\n\tfloat h = 0.8 + noise2;\n\t\n\t// noise2 = clamp((noise2 - 0.5), -0.15, 0.15);\n\tvec3 pNormal = (transpose(inverse(modelMatrix)) * vec4(normalize(vec3((noise2 - 0.5) * c.x, 1., (noise2 - 0.5) * c.z)), 1.)).xyz;\n\tvec3 target = normalize(position + pNormal ) * h;\n\tvNormal = normalMatrix * pNormal;\n\tvec3 offset;\n\tfloat f = inCubic(position.y);\n\toffset = mix(position, target, f);\n\t\n\tvec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(offset, 1.0);\n\tvPosition = mvPosition.xyz;\n\tvViewPosition = -mvPosition.xyz;\n\tvWorldPosition = (modelMatrix * instanceMatrix * vec4(position, 1.));\n\tgl_Position = projectionMatrix * mvPosition;\n}",
          fragmentShader:
            "precision highp float;\n#define GLSLIFY 1\n\nuniform vec3 cameraPosition;\n\nvarying vec2 vUv;\nvarying vec3 vNormal;\nvarying vec3 vPosition;\nvarying vec4 vWorldPosition;\n\nuniform sampler2D u_blade;\nuniform sampler2D u_noise;\nuniform float u_time;\nuniform vec3 fogColor;\nuniform float fogNear;\nuniform float fogFar;\nuniform vec3 u_color1;\nuniform vec3 u_color2;\n\nvoid main() {\n\tvec4 c = texture2D(u_blade, vUv);\n\tif(c.r < .35) {\n\t\tdiscard;\n\t}\n\n\tfloat noise = (texture2D(u_noise, vWorldPosition.xz * 1. + u_time * 0.01).r - 0.2) * 2.;\n\tnoise = clamp(noise, 0., 1.);\n\tvec3 color = mix(u_color1, u_color2, noise);\n\n\tgl_FragColor = vec4(color * clamp(vUv.y + 0.4, 1., 1.2) * clamp(1. - abs(vUv.x * 2. - 1.), 0.7, 1.) + 0.1, 1.);\n\n\t// vec3 adjustedLight = vec3(15., 2., -5.) + cameraPosition;\n\t// vec3 lightDirection = normalize(vPosition - adjustedLight);\n\t// gl_FragColor.rgb += dot(-lightDirection, vNormal) * vec3(1.);\n\n\tfloat depth = gl_FragCoord.z / gl_FragCoord.w;\n\tfloat fogFactor = smoothstep( fogNear, fogFar, depth );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n}",
          uniforms: {
            u_baseColor: this.grassSharedUniforms.u_baseColor,
            u_time: this.globalUniforms.u_time,
            u_blade: { value: this.assets.textures.blade },
            u_noise: this.grassSharedUniforms.u_gradientNoiseTexture,
            u_color1: { value: new s.Ilk(16765927) },
            u_color2: { value: new s.Ilk(13931456) },
            u_matcap: { value: o.Gl.assets.textures.projectModelMatcap },
            fogNear: this.grassSharedUniforms.fogNear,
            fogFar: this.grassSharedUniforms.fogFar,
            fogColor: this.grassSharedUniforms.fogColor,
            lightPos: this.grassSharedUniforms.lightPos,
          },
          side: s.ehD,
        }),
        e,
      );
      for (let o = 0; o < e; o++)
        a.sample(t, i),
          this.instanceDummy.position.copy(t),
          this.instanceDummy.scale.set(0.07, 0.005, 0.07),
          (this.instanceDummy.rotation.y = s.M8C.randFloat(-0.5, 0.5)),
          this.instanceDummy.updateMatrix(),
          this.grass.setMatrixAt(o, this.instanceDummy.matrix),
          this.grass.setColorAt(o, new s.Pa4(o, (o % 256) / 256, Math.floor(o / 256) / 256));
      this.applyObjectTransforms(this.grass, "land"),
        (this.grass.matrixAutoUpdate = !1),
        this.grass.updateMatrix(),
        this.container.add(this.grass);
    }
    buildWater() {
      (this.water = new xs(
        new s._12(),
        new s.jyz({
          vertexShader:
            "#define GLSLIFY 1\nvarying vec4 vMirrorCoord;\nvarying vec2 vUv;\nvarying vec3 vWorldPosition;\n\nuniform mat4 uTextureMatrix;\n\nvoid main () {\n\tvec3 transformedPosition = position;\n\n\tvUv = uv;\n\n\tvWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;\n\n\tvMirrorCoord = uTextureMatrix * vec4( transformedPosition, 1.0 );\n\n\tvec4 mvPosition = vec4( transformedPosition, 1.0 );\n\tmvPosition = modelViewMatrix * mvPosition;\n\n\tgl_Position = projectionMatrix * mvPosition;\n}",
          fragmentShader:
            '#define GLSLIFY 1\nvarying vec4 vMirrorCoord;\nvarying vec2 vUv;\nvarying vec3 vWorldPosition;\n\nuniform sampler2D uTexture;\nuniform sampler2D uAOTexture;\nuniform sampler2D uNoiseTexture;\nuniform sampler2D uFluidTexture;\nuniform vec2 uMipmapTextureSize;\nuniform vec2 uResolution;\nuniform vec3 uColor;\nuniform float uBaseLod;\nuniform float uDistortionAmount;\nuniform float uReflectionIntensity;\nuniform float uTime;\n\nvec4 cubic(float v) {\n    vec4 n = vec4(1.0, 2.0, 3.0, 4.0) - v;\n    vec4 s = n * n * n;\n    float x = s.x;\n    float y = s.y - 4.0 * s.x;\n    float z = s.z - 4.0 * s.y + 6.0 * s.x;\n    float w = 6.0 - x - y - z;\n    return vec4(x, y, z, w);\n}\n\n// https://stackoverflow.com/questions/13501081/efficient-bicubic-filtering-code-in-glsl\nvec4 textureBicubic(sampler2D t, vec2 texCoords, vec2 textureSize) {\n   vec2 invTexSize = 1.0 / textureSize;\n   texCoords = texCoords * textureSize - 0.5;\n\n    vec2 fxy = fract(texCoords);\n    texCoords -= fxy;\n    vec4 xcubic = cubic(fxy.x);\n    vec4 ycubic = cubic(fxy.y);\n\n    vec4 c = texCoords.xxyy + vec2 (-0.5, 1.5).xyxy;\n\n    vec4 s = vec4(xcubic.xz + xcubic.yw, ycubic.xz + ycubic.yw);\n    vec4 offset = c + vec4 (xcubic.yw, ycubic.yw) / s;\n\n    offset *= invTexSize.xxyy;\n\n    vec4 sample0 = texture2D(t, offset.xz);\n    vec4 sample1 = texture2D(t, offset.yz);\n    vec4 sample2 = texture2D(t, offset.xw);\n    vec4 sample3 = texture2D(t, offset.yw);\n\n    float sx = s.x / (s.x + s.y);\n    float sy = s.z / (s.z + s.w);\n\n    return mix(\n       mix(sample3, sample2, sx), mix(sample1, sample0, sx)\n    , sy);\n}\n\n// With original size argument\nvec4 packedTexture2DLOD( sampler2D tex, vec2 uv, int level, vec2 originalPixelSize ) {\n    float floatLevel = float( level );\n    vec2 atlasSize;\n    atlasSize.x = floor( originalPixelSize.x * 1.5 );\n    atlasSize.y = originalPixelSize.y;\n    \n    // we stop making mip maps when one dimension == 1\n    \n    float maxLevel = min( floor( log2( originalPixelSize.x ) ), floor( log2( originalPixelSize.y ) ) );\n    floatLevel = min( floatLevel, maxLevel );\n    \n    // use inverse pow of 2 to simulate right bit shift operator\n    \n    vec2 currentPixelDimensions = floor( originalPixelSize / pow( 2.0, floatLevel ) );\n    vec2 pixelOffset = vec2(\n    floatLevel > 0.0 ? originalPixelSize.x : 0.0, floatLevel > 0.0 ? currentPixelDimensions.y : 0.0\n    );\n    \n    // "minPixel / atlasSize" samples the top left piece of the first pixel\n    // "maxPixel / atlasSize" samples the bottom right piece of the last pixel\n    vec2 minPixel = pixelOffset;\n    vec2 maxPixel = pixelOffset + currentPixelDimensions;\n    vec2 samplePoint = mix( minPixel, maxPixel, uv );\n    samplePoint /= atlasSize;\n    vec2 halfPixelSize = 1.0 / ( 2.0 * atlasSize );\n    samplePoint = min( samplePoint, maxPixel / atlasSize - halfPixelSize );\n    samplePoint = max( samplePoint, minPixel / atlasSize + halfPixelSize );\n    return textureBicubic( tex, samplePoint, originalPixelSize );\n}\n\nvec4 packedTexture2DLOD( sampler2D tex, vec2 uv, float level, vec2 originalPixelSize ) {\n    float ratio = mod( level, 1.0 );\n    int minLevel = int( floor( level ) );\n    int maxLevel = int( ceil( level ) );\n    vec4 minValue = packedTexture2DLOD( tex, uv, minLevel, originalPixelSize );\n    vec4 maxValue = packedTexture2DLOD( tex, uv, maxLevel, originalPixelSize );\n    return mix( minValue, maxValue, ratio );\n}\n\nconst vec3 W = vec3(0.2125, 0.7154, 0.0721);\nfloat luminance(in vec3 color) {\n    return dot(color, W);\n}\n\nvoid main() {\n\tvec3 baseColor = uColor;\n    float ao = texture2D(uAOTexture, vUv).r;\n\tvec4 fluid = texture2D(uFluidTexture, vUv);\n\tvec2 fluidPos = normalize(fluid.rgb).xy;\n\n\tfloat noiseTime = uTime * 0.05;\n\tvec2 noisePos = vec2((vUv.x + 0.5) * 6., vUv.y * 20.) * 0.25;\n\tvec3 n1 = texture2D(uNoiseTexture, noisePos + vec2(0., 1. - noiseTime)).rgb - 0.5;\n\n\tfloat edgeReduce = smoothstep(0., uResolution.x * 0.1, gl_FragCoord.x) * smoothstep(uResolution.x, uResolution.x * 0.9, gl_FragCoord.x);\n\n    vec2 reflectionUv = vMirrorCoord.xy / vMirrorCoord.w;\n\treflectionUv.x += n1.x * 0.03 * edgeReduce * ao;\n\treflectionUv.xy += fluidPos * 0.02 * ao * edgeReduce;\n\n\tvec2 fluidSpec = n1.xy + abs(fluidPos * 8.);\n\tvec3 worldNormal = normalize(vec3(fluidSpec.x, 0.5 + fluidSpec.x, fluidSpec.y));\n\tvec3 specRay = reflect(normalize(vWorldPosition - cameraPosition), worldNormal);\n\tfloat spec = smoothstep(0.05, 1., dot(specRay, normalize(vec3(-1.0, 1.0, 1.0))));\n\t// spec += fluidPos.x + fluidPos.y;\n\n    float lod = clamp(uBaseLod + spec * 2., 0., 4.) * ao;\n\n    vec3 color = packedTexture2DLOD(uTexture, reflectionUv, lod + clamp(length(fluidPos.xy) * 12., 0., 2.), uMipmapTextureSize).rgb;\n\n\tcolor *= baseColor;\n\tcolor *= mix(0.9, 1., n1.x) + spec * 0.2 * ao;\n\n\tfloat lum = luminance(abs(fluid.rgb));\n    color += lum * 0.7 * ao;\n\n    gl_FragColor = vec4(color, 1.);\n    // gl_FragColor = vec4(vec3(ao), 1.);\n}',
          uniforms: {
            uNoiseTexture: { value: o.Gl.assets.textures.gradientNoise },
            uTime: o.Gl.globalUniforms.u_time,
            uColor: { value: new s.Ilk(14870006) },
            uAOTexture: { value: this.assets.textures.aoMap },
            uBaseLod: { value: 1 },
            uDistortionAmount: { value: 0.013 },
            uReflectionIntensity: { value: 0.24 },
            uFluidTexture: { value: null },
            uResolution: o.Gl.globalUniforms.u_resolution,
          },
        }),
        "water",
      )),
        this.applyObjectTransforms(this.water, "wate"),
        (this.water.rotation.x = s.M8C.degToRad(-90)),
        this.water.position.set(-0.1193, 0.007851, 0.048929),
        this.water.scale.setScalar(0.5),
        this.water.updateMatrix(),
        this.water.updateCameraScene(this.camera, this.scene),
        this.container.add(this.water);
    }
    buildText() {
      (this.textScene = new s.xsS()),
        (this.textCamera = new s.iKG(-1, 1, 1, -1, 0.1, 2)),
        (this.textCamera.position.z = 1),
        (this.textRT = new s.dd2(
          o.window.w * o.Gl.renderer.getPixelRatio() * 0.5,
          o.window.fullHeight * o.Gl.renderer.getPixelRatio() * 0.5,
        )),
        (this.homeText = new s.ZAu()),
        (this.introText = new nt.xv()),
        Object.assign(this.introText, {
          text: "A BRAND, DIGITAL & MOTION STUDIO",
          font: o.Gl.webglFonts["Neue Montreal"].url,
          fontSize: 0.0014,
          letterSpacing: -0.01,
          anchorX: "center",
          anchorY: "middle",
          color: 3487029,
          sdfGlyphSize: o.Gl.webglFonts["Neue Montreal"].sdfGlyphSize,
          textAlign: "center",
        }),
        (this.introText.position.y = this.introText.fontSize / 2 + 0.0082),
        this.introText.sync(),
        this.homeText.add(this.introText),
        (this.line1 = new nt.xv()),
        Object.assign(this.line1, {
          text: "Creating the",
          font: o.Gl.webglFonts["Saol Display"].url,
          fontSize: 0.009,
          letterSpacing: -0.04,
          anchorX: "center",
          anchorY: "middle",
          color: 3487029,
          sdfGlyphSize: o.Gl.webglFonts["Saol Display"].sdfGlyphSize,
        }),
        (this.line1.position.y = this.line1.fontSize / 2 - 4e-4),
        this.line1.sync(),
        this.homeText.add(this.line1),
        (this.line2 = new nt.xv()),
        Object.assign(this.line2, {
          text: "unexpected",
          font: o.Gl.webglFonts["Neue Montreal"].url,
          fontSize: 0.009,
          letterSpacing: -0.02,
          anchorX: "center",
          anchorY: "middle",
          color: 3487029,
          sdfGlyphSize: o.Gl.webglFonts["Neue Montreal"].sdfGlyphSize,
          textAlign: "center",
        }),
        (this.line2.position.y = -this.line2.fontSize / 2 + 4e-4),
        this.line2.sync(() => {
          (this.homeText.bbox = new s.ZzF().setFromObject(this.homeText)),
            this.homeText.bbox.getSize(this.homeTextMesh.scale),
            (this.homeTextMesh.scale.x *= 1.08),
            (this.homeTextMesh.scale.y *= 1.08),
            (this.homeTextMesh.scale.z = 1);
          const e = this.homeTextMesh.scale.x / 2,
            t = this.homeTextMesh.scale.y / 2;
          (this.textCamera.left = -e),
            (this.textCamera.right = e),
            (this.textCamera.top = t),
            (this.textCamera.bottom = -t),
            this.textCamera.updateProjectionMatrix(),
            o.Gl.renderer.setRenderTarget(this.textRT),
            o.Gl.renderer.clear(),
            o.Gl.renderer.render(this.textScene, this.textCamera),
            o.Gl.renderer.setRenderTarget(null);
        }),
        this.homeText.add(this.line2),
        this.textScene.add(this.homeText),
        (this.homeTextMesh = new s.Kj0(
          new s._12(),
          new s.jyz({
            vertexShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n\tvUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
            fragmentShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform sampler2D uTexture;\nuniform sampler2D uFluidTexture;\nuniform float uOpacity;\nuniform vec3 uTextColor1;\nuniform vec3 uTextColor2;\nuniform vec3 uTextColor3;\nuniform vec3 uTextColor4;\nuniform float uProgress;\n\nconst vec3 W = vec3(0.2125, 0.7154, 0.0721);\nfloat luminance(in vec3 color) {\n    return dot(color, W);\n}\n\nfloat scale = 15.; // = 4.0\nfloat smoothness = 0.1; // = 0.01\nfloat seed = 12.9898; // = 12.9898\n\n// http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/\nfloat random(vec2 co)\n{\n    highp float a = seed;\n    highp float b = 78.233;\n    highp float c = 43758.5453;\n    highp float dt= dot(co.xy ,vec2(a,b));\n    highp float sn= mod(dt,3.14);\n    return fract(sin(sn) * c);\n}\n\n// 2D Noise based on Morgan McGuire @morgan3d\n// https://www.shadertoy.com/view/4dS3Wd\nfloat noise (in vec2 st) {\n    vec2 i = floor(st);\n    vec2 f = fract(st);\n\n    // Four corners in 2D of a tile\n    float a = random(i);\n    float b = random(i + vec2(1.0, 0.0));\n    float c = random(i + vec2(0.0, 1.0));\n    float d = random(i + vec2(1.0, 1.0));\n\n    // Smooth Interpolation\n\n    // Cubic Hermine Curve.  Same as SmoothStep()\n    vec2 u = f*f*(3.0-2.0*f);\n    // u = smoothstep(0.,1.,f);\n\n    // Mix 4 coorners porcentages\n    return mix(a, b, u.x) +\n            (c - a)* u.y * (1.0 - u.x) +\n            (d - b) * u.x * u.y;\n}\n\nvoid main() {\n\tvec2 uv = vUv;\n\n\tvec2 ratio = vec2(1.0, 1.0 / 1.6);\n\tfloat dist = length((vec2(vUv) - vec2(0., 1.)) * ratio * 0.75);\n\n\tgl_FragColor = vec4(1.);\n\n\tvec4 fluid = texture2D(uFluidTexture, vUv);\n\tvec2 fluidPos = -normalize(fluid.rgb).xy;\n\n\tif (uProgress < 1.) {\n\t\tfloat n = noise(vUv * scale);\n\t\tfloat p = mix(-smoothness, 1.0 + smoothness, uProgress);\n\t\tfloat lower = p - smoothness;\n\t\tfloat higher = p + smoothness;\n\t\t\n\t\tfloat edge = smoothstep(lower, higher, n);\n\t\tfloat q = smoothstep(uProgress - edge, uProgress, dist);\n\t\tgl_FragColor.a *= 1. - q;\n\t}\n\n\tuv += fluidPos * 0.025;\n\n\tvec4 tex = texture2D(uTexture, uv);\n\tfloat lum = luminance(abs(fluid.rgb));\n\tfloat intensity = smoothstep(0., 1., (abs(normalize(fluid.xyz).r)) * 3.);\n\n\tfloat h = 0.333;\n\tvec3 col1 = mix(mix(uTextColor1, uTextColor2, intensity/h), mix(uTextColor2, uTextColor3, (intensity - h)/(1.0 - h*2.0)), step(h, intensity));  \n    vec3 col2 = mix(mix(uTextColor2, uTextColor3, (intensity - h)/(1.0 - h*2.0)), mix(uTextColor3, uTextColor4, (intensity - h*2.0)/(1.0-h*2.0)), step(h*2.0, intensity));\n    vec3 col = mix(col1,col2,step(h*2.0,intensity));\n\n\tvec3 color = col * lum;\n\tcolor = max(vec3(0.13), color);\n\tgl_FragColor.rgb = color;\n\tgl_FragColor.a *= tex.a * uOpacity;\n}",
            uniforms: {
              uTexture: { value: this.textRT.texture },
              uOpacity: { value: 0 },
              uFluidTexture: { value: null },
              uTextColor1: { value: new s.Ilk(16777215) },
              uTextColor2: { value: new s.Ilk(15650815) },
              uTextColor3: { value: new s.Ilk(11910143) },
              uTextColor4: { value: new s.Ilk(16048383) },
              uProgress: { value: this.firstLoad ? 0 : 1 },
            },
            transparent: !0,
          }),
        )),
        (this.homeTextMesh.name = "text"),
        this.homeTextMesh.position.copy(this.objectsData.ho.position),
        (this.homeTextMesh.rotation.y = -this.objectsData.ho.rotation.z),
        this.homeTextMesh.updateMatrixWorld(),
        this.container.add(this.homeTextMesh),
        this.water.ignoreObjects.push(this.homeTextMesh),
        (this.textFluidSim = new jt({
          raycastPointer: o.mouse.glNormalized,
          raycastCamera: this.camera,
          raycastObject: this.homeTextMesh,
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
        (this.homeTextMesh.material.uniforms.uFluidTexture.value =
          this.textFluidSim.velocitySim.texture),
        (this.contactText = new s.ZAu()),
        this.contactText.position.copy(this.objectsData.conta.position),
        (this.contactText.rotation.y = -this.objectsData.conta.rotation.z),
        this.container.add(this.contactText);
    }
    buildParticles() {
      this.particles = new s.SPe(
        new s._12(0.001, 0.001),
        new s.jyz({
          vertexShader:
            "#define GLSLIFY 1\nvarying vec3 vWorldPosition;\nvarying vec3 vPos;\nvarying vec2 vUv;\nvarying float aUv;\n\nattribute float a_progress;\nattribute float a_uv;\n\n// uniform sampler2D u_gradientNoiseTexture;\nuniform float u_time;\n\nvoid main () {\n\tvUv = uv;\n\taUv = a_uv;\n\tvWorldPosition = (modelMatrix * instanceMatrix * vec4(position, 1.)).xyz;\n\n\t// float noiseTime = 100. + u_time * 0.005;\n\n\tvec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);\n    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);\n    vec3 billboardPos = right * position.x + up * position.y;\n\n    vec4 mvPosition = vec4( billboardPos, 1.0 );\n\n    // vec4 mvPosition = modelViewMatrix * (instanceMatrix * vec4(0., 0., 0., 1.));\n\t// mvPosition += vec4(position.x, position.y, position.z, 0.);\n\n\t// vec4 mvPosition = modelViewMatrix * (instanceMatrix * vec4(position, 1.));\n\n\t// vec2 noisePos = vWorldPosition.xz * 1.5;\n\n\t// vec3 n1 = (texture2D(u_gradientNoiseTexture, noisePos * 0.3 - vec2(noiseTime * 0.5, 0.0)).rgb - 0.5) * 0.2;\n    // vec3 n2 = (texture2D(u_gradientNoiseTexture, noisePos * 0.6 + vec2(n1.x + n1.y) * 0.3 + 200.0 - vec2(0.0, noiseTime + n1.z * 1.0)).rgb - 0.5);\n\t// float noise = (n1.x + n2.x * 4.0 - n1.y + n2.y * 5.0) * 0.3;\n\n\tfloat progressTime = 100. + u_time * 0.8;\n\tfloat progress = mod(a_progress + progressTime * 0.002, 0.09);\n\n\tmvPosition = instanceMatrix * mvPosition;\n\n\tmvPosition.y -= progress;\n\tmvPosition.z -= progress;\n\tmvPosition.x += progress * 0.8;\n\n    // mvPosition.xyz += (noise * 0.0015);\n    // mvPosition.x += sin(noise) * 0.003;\n    // mvPosition.y -= sin(noise) * 0.004;\n    // mvPosition.z += sin(noise) * 0.005;\n\n\tvWorldPosition = mvPosition.xyz;\n\n\tmvPosition = modelViewMatrix * mvPosition;\n\tvPos = mvPosition.xyz;\n    gl_Position = projectionMatrix * mvPosition;\n}",
          fragmentShader:
            "#define GLSLIFY 1\nvarying vec3 vWorldPosition;\nvarying vec3 vPos;\nvarying vec2 vUv;\nvarying float aUv;\n\nuniform vec3 u_baseColor;\nuniform sampler2D u_particleTex;\nuniform vec3 u_lightPos;\n\nvec2 rotate2d(vec2 uv, float a) {\n    return mat2(cos(a), -sin(a), sin(a), cos(a)) * uv;\n}\n\nvoid main() {\n\tvec3 baseColor = u_baseColor;\n\n\tvec4 particleColor = texture2D(u_particleTex, vec2((vUv.x + aUv) * 0.125, vUv.y * 0.5));\n\tvec4 particleBlur = texture2D(u_particleTex, vec2((vUv.x + aUv) * 0.125, (vUv.y + 1.) * 0.5));\n\tvec4 particleMix = mix(particleBlur, particleColor, smoothstep(0., 1., (cameraPosition.z - vWorldPosition.z) * 10.));\n\t// vec4 particleMix = mix(vec4(1., 0., 0., 1.), vec4(0., 1., 0., 1.), (cameraPosition.z - vWorldPosition.z) * 10.);\n\n\tvec3 normal = vec3(particleMix.rg * 2.0 - 1.0, 0.0);\n    normal.xy = rotate2d(normal.xy, 3.1415926);\n    normal.z = sqrt(1.0 - normal.x * normal.x - normal.y * normal.y);\n    normal = normalize(normal);\n    vec3 lightPosition = u_lightPos;\n    float light = max(0.0, dot(normal, normalize(lightPosition)));\n    \n    float alpha = particleMix.b;\n    gl_FragColor = vec4(baseColor, alpha * light);\n\tgl_FragColor.a *= 1. - smoothstep(-0.015, -0.02, vPos.y);\n\t// gl_FragColor = particleMix;\n}",
          uniforms: {
            u_baseColor: { value: new s.Ilk(16049391) },
            u_time: this.globalUniforms.u_time,
            u_particleTex: { value: this.assets.textures.particle },
            u_lightPos: { value: new s.Pa4(0.79, 0.24, 0.63) },
          },
          transparent: !0,
          depthWrite: !1,
        }),
        300,
      );
      const e = [],
        t = [];
      this.instanceDummy.position.set(0, 0, 0),
        this.instanceDummy.rotation.set(0, 0, 0),
        this.instanceDummy.scale.setScalar(1);
      for (let i = 0; i < 300; i++)
        this.instanceDummy.position.set(
          s.M8C.randFloat(-0.2, 0.05),
          0.09,
          s.M8C.randFloat(-0.1, 0.3),
        ),
          this.instanceDummy.updateMatrix(),
          this.particles.setMatrixAt(i, this.instanceDummy.matrix),
          e.push(Math.random()),
          t.push(i % 8);
      this.particles.geometry.setAttribute("a_progress", new s.lb7(new Float32Array(e), 1)),
        this.particles.geometry.setAttribute("a_uv", new s.lb7(new Float32Array(t), 1)),
        this.container.add(this.particles),
        this.water.ignoreObjects.push(this.particles);
    }
    buildFluidSim() {
      (this.fluidSim = new jt({
        raycastPointer: o.mouse.glNormalized,
        raycastCamera: this.camera,
        raycastObject: this.water,
      })),
        (this.water.material.uniforms.uFluidTexture.value = this.fluidSim.velocitySim.texture);
    }
    applyObjectTransforms(e, t) {
      e.position.copy(this.objectsData[t].position),
        e.rotation.copy(this.objectsData[t].rotation),
        e.scale.copy(this.objectsData[t].scale);
    }
    buildPasses() {
      (this.renderPass = new qi.C(this.scene, this.camera)),
        (this.renderPass.name = "HomeContact"),
        (this.renderPass.enabled = !1),
        (this.savePass = new $i.o(
          new s.dd2(
            o.window.w * o.Gl.renderer.getPixelRatio(),
            o.window.fullHeight * o.Gl.renderer.getPixelRatio(),
            { minFilter: s.wem, magFilter: s.wem, depthBuffer: !1 },
          ),
        )),
        (this.savePass.name = "Home Final"),
        (this.savePass.enabled = !1),
        (this.transitionPass = new ot.T(
          new s.jyz({
            vertexShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main () {\n    vUv = uv;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
            fragmentShader:
              "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform sampler2D u_fromScene;\nuniform sampler2D u_toScene;\nuniform sampler2D u_noise;\nuniform float u_progress;\nuniform float u_time;\n\nvec2 mirrored(vec2 v) {\n\tvec2 m = mod(v, 2.);\n\treturn mix(m, 2.0 - m, step(1.0, m));\n}\n\nvoid main() {\n\tvec2 noiseUv = vUv + u_time * 0.04;\n\tnoiseUv.x *= 0.1;\n\tvec4 noise = texture2D(u_noise, mirrored(noiseUv));\n\tfloat prog = u_progress - 0.05 + noise.g * 0.06;\n\tfloat intpl = pow(abs(smoothstep(0., 1., (prog * 2. - vUv.y + 0.5))), 20.);\n\n\tvec4 fromColor = texture2D(u_fromScene, (vUv - 0.5) * (1.0 - intpl) + 0.5);\n\tvec4 toColor = texture2D(u_toScene, (vUv - 0.5) * intpl + 0.5);\n\tgl_FragColor = mix(fromColor, toColor, intpl);\n}",
            uniforms: {
              u_fromScene: { value: this.savePass.renderTarget.texture },
              u_toScene: { value: null },
              u_noise: { value: o.Gl.assets.textures.gradientNoise },
              u_progress: { value: 0 },
              u_time: this.globalUniforms.u_time,
            },
          }),
        )),
        (this.transitionPass.name = "Home Transition"),
        (this.transitionPass.enabled = !1),
        o.Gl.composerPasses.add(this.renderPass, 0),
        o.Gl.composerPasses.add(this.savePass, 1),
        o.Gl.composerPasses.add(this.transitionPass, 30);
    }
    buildHtml() {
      Object.assign(this.dom, {
        contactContent: f(".js-contact-content"),
        viewProjectsBtn: f(".js-view-projects-btn"),
      }),
        (o.contentToggle = new fs()),
        (this.viewProjectsBtn = new y(f(".js-btn", this.dom.viewProjectsBtn))),
        (this.contactBtns = []),
        p(".js-btn", this.dom.contactContent).forEach((e) => {
          this.contactBtns.push(new y(e));
        }),
        (this.viewProjectsBtn3D = new ut(this.dom.viewProjectsBtn)),
        this.viewProjectsBtn3D.position.copy(this.homeTextMesh.position).multiplyScalar(1e3),
        (this.viewProjectsBtn3D.position.y -= 13),
        this.viewProjectsBtn3D.rotation.copy(this.homeTextMesh.rotation);
      const e =
        1e3 * -(this.objectsData.ho.position.z - this.objectsData.cam.children[3].position.z);
      this.viewProjectsBtn3D.scale.setScalar(e / o.Gl.cssRenderer.cache.camera.fov),
        o.Gl.cssScene.add(this.viewProjectsBtn3D),
        (this.contactContent3D = new ut(this.dom.contactContent)),
        this.contactContent3D.position.copy(this.contactText.position).multiplyScalar(1e3),
        this.contactContent3D.rotation.copy(this.contactText.rotation),
        this.contactContent3D.scale.setScalar(100 / o.Gl.cssRenderer.cache.camera.fov),
        o.Gl.cssScene.add(this.contactContent3D);
    }
    buildCameraProps() {
      const e = [];
      for (let t = 0; t < this.objectsData.cam.children.length; t++)
        e[t] = this.objectsData.cam.children[t].position;
      this.cameraCurvePath = new s.YT8(e);
      const t = [];
      for (let e = 0; e < this.objectsData.tgt.children.length; e++)
        t[e] = this.objectsData.tgt.children[e].position;
      (this.cameraTargetPath = new s.YT8(t)), (this._q = new s._fP()), (this._e = new s.USm());
    }
    updateCameraPosition() {
      const e = this.cameraCurvePath.getPointAt(this.tweenParams.cameraPathProgress),
        t = this.cameraTargetPath.getPointAt(this.tweenParams.cameraPathProgress);
      this.devCam
        ? (this.camera.position.copy(this.camPos), this.camera.lookAt(this.lookAt))
        : (this.camera.position.copy(e), this.camera.lookAt(t)),
        this.camera.translateZ(this.options.cameraTranslateZ),
        this.options.disableCursor ||
          (this.brownianMotion.update(0.5 * o.clockDelta),
          this.camera.updateMatrix(),
          this.camera.matrix.multiply(this.brownianMotion.matrix),
          this.camera.matrix.decompose(
            this.camera.position,
            this.camera.quaternion,
            this.camera.scale,
          ),
          o.isTouch ||
            (this.camera.translateZ(-this.options.cameraZOffset),
            this._e.set(
              this.smoothMouse.y * this.options.mouseMoveAngleY,
              -this.smoothMouse.x * this.options.mouseMoveAngleX,
              0,
            ),
            this._q.setFromEuler(this._e),
            this.camera.quaternion.multiply(this._q),
            this._e.set(0, 0, -0.05 * (this.smoothMouse.x - this.smoothMouse2.x)),
            this._q.setFromEuler(this._e),
            this.camera.quaternion.multiply(this._q),
            this.camera.translateZ(this.options.cameraZOffset))),
        (this.camera.position.y += this.tweenParams.cameraYOffset),
        this.camera.updateMatrixWorld();
    }
    showContact(e = !1) {
      this.showUI();
      return l.ZP.timeline()
        .to(
          this.homeTextMesh.material.uniforms.uOpacity,
          { value: 0, duration: 1, ease: "expo.out" },
          e ? 0 : 1,
        )
        .to(this.dom.viewProjectsBtn, { autoAlpha: 0, ease: "expo.out" }, e ? 0 : 1.2)
        .fromTo(
          this.dom.contactContent.querySelectorAll(".js-reveal-anim"),
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            stagger: 0.04,
            duration: 1,
            ease: "power2.out",
            onComplete: () => {
              this.renderCss = !0;
            },
          },
          e ? 0 : 2,
        );
    }
    showHome(e = !1) {
      this.showUI();
      return l.ZP.timeline()
        .to(
          this.dom.contactContent.querySelectorAll(".js-reveal-anim"),
          { autoAlpha: 0, stagger: 0.05, duration: 1, ease: "expo.out" },
          e ? 0 : 0.5,
        )
        .to(
          this.homeTextMesh.material.uniforms.uOpacity,
          { value: 1, duration: 1, ease: "power2.out" },
          e ? 0 : 1.6,
        )
        .fromTo(
          this.dom.viewProjectsBtn,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            ease: "power2.out",
            onComplete: () => {
              this.renderCss = !0;
            },
          },
          e ? 0.25 : 1.85,
        );
    }
    showUI() {
      (this.dom.viewProjectsBtn.style.visibility = "visible"),
        (this.dom.contactContent.style.visibility = "visible");
    }
    hideUI() {
      (this.dom.viewProjectsBtn.style.visibility = "hidden"),
        (this.dom.contactContent.style.visibility = "hidden");
    }
    addEvents() {
      o.RAFCollection.add(this.onRaf, 100),
        n.on("cssrenderer:cacheUpdated", this.updateHtmlScale),
        n.on("click", this.viewProjectsBtn3D.element, this.onProjectsBtnClick),
        n.on("mouseenter", this.viewProjectsBtn3D.element, this.onProjectsBtnEnter),
        n.on("mouseleave", this.viewProjectsBtn3D.element, this.onProjectsBtnLeave);
    }
    load() {
      this.assets = { models: {}, textures: {} };
      const e = {
          homeRoom: "room-1.glb",
          contactRoom: "room-2.glb",
          chair: "chair.glb",
          pillows: "pillows.glb",
          rocks: "rocks.glb",
          table: "table-3.glb",
          land: "land-group.glb",
          grass: "grass-simple.glb",
        },
        t = {
          homeRoom: "room-1",
          contactRoom: "room-2",
          chair: "chair",
          pillows: "pillows",
          rock: "rocks",
          table: "table",
          pearlMatcap: "pearl-matcap",
          particle: "particles",
          skymap: "skymap-tile",
          aoMap: "ao",
        };
      for (const t in e)
        o.AssetLoader.loadGltf(`${o.assetsUrl}models/home/${e[t]}`).then((e) => {
          this.assets.models[t] = e.scene.children[0];
        });
      for (const e in t)
        o.AssetLoader.loadKtxTexture(ft(`images/home/${t[e]}.ktx2`)).then((t) => {
          this.assets.textures[e] = t;
        });
      o.AssetLoader.loadTexture(ft("images/home/blade.jpg")).then((e) => {
        this.assets.textures.blade = e;
      }),
        o.AssetLoader.loadGltf(ft("models/home/objectsData.glb")).then((e) => {
          this.assets.objectsData = e.scene;
        });
    }
    enable() {
      (this.renderPass.enabled = !0),
        (this.isHome = document.body.classList.contains("home")),
        (this.tweenParams.cameraPathProgress = this.isHome ? 1 : 0),
        this.addEvents(),
        this.fluidSim.addEvents(),
        this.textFluidSim.addEvents();
    }
    destroy() {
      o.RAFCollection.remove(this.onRaf),
        n.off("cssrenderer:cacheUpdated", this.updateHtmlScale),
        n.off("mouseenter", this.viewProjectsBtn3D.element, this.onProjectsBtnEnter),
        n.off("mouseleave", this.viewProjectsBtn3D.element, this.onProjectsBtnLeave),
        (this.renderCss = !1),
        (this.renderPass.enabled = !1),
        (this.savePass.enabled = !1),
        (this.transitionPass.enabled = !1),
        this.camera.position.set(0, 0, 0),
        this.camera.lookAt(0, 0, 0),
        (this.tweenParams.cameraYOffset = 0),
        (this.options.cameraTranslateZ = 0),
        o.Gl.renderer.setRenderTarget(null),
        o.Gl.renderer.setScissorTest(!1),
        this.resourceTracker.dispose(),
        this.fluidSim.removeEvents(),
        this.textFluidSim.removeEvents();
    }
  }
