// source: 3329.js lines 10444-10580
class Ls extends s.SPe {
    constructor() {
      super(),
        Cs(this, "onMouseMove", ({ mousePos: e }) => {
          this.mouse.set(e.x - o.window.w / 2, e.y - o.window.h / 2);
        }),
        (this.centralPosition = new s.Pa4(0, 0, -200)),
        (this.mouse = new s.FM8(1e4, 1e4)),
        this.load();
    }
    build() {
      this.count = 120;
      const e = [];
      for (let t = 0, i = 4 * this.count; t < i; t += 4) {
        const i = Math.random() * js - As,
          o = Math.random() * js - As,
          n = 3e3 * Math.random() - 2e3;
        (e[t + 0] = i + this.centralPosition.x),
          (e[t + 1] = s.M8C.mapLinear(o + this.centralPosition.y, -1250, js, -200, 1e3)),
          (e[t + 2] = n + this.centralPosition.z),
          (e[t + 3] = t % 12 == 0 ? 1 : 2);
      }
      const t = [];
      for (let e = 0, i = 4 * this.count; e < i; e += 4) {
        const i = Math.random() - 0.5,
          s = Math.random() - 0.5,
          o = Math.random() - 0.5;
        (t[e + 0] = i), (t[e + 1] = s), (t[e + 2] = o), (t[e + 3] = 1);
      }
      (this.positionSim = new Mt({
        fragmentShader:
          "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform sampler2D uBaseTexture;\nuniform sampler2D uTexture;\nuniform sampler2D u_velocity;\nuniform float u_time;\nuniform float uDelta;\nuniform vec2 uResolution;\nuniform vec2 u_screenResolution;\nuniform vec3 u_mouse;\n\nfloat random(vec2 co) {\n\tfloat a = 12.9898;\n\tfloat b = 78.233;\n\tfloat c = 43758.5453;\n\tfloat dt = dot(co.xy, vec2(a, b));\n\tfloat sn = mod(dt, 3.14);\n\treturn fract(sin(sn) * c);\n}\n\nvoid main() {\n\tvec2 uv = gl_FragCoord.xy / uResolution.xy;\n\tvec4 origPos = texture2D(uBaseTexture, uv);\n\tvec4 tmpPos = texture2D(uTexture, uv);\n\tvec3 position = tmpPos.xyz;\n\tvec3 velocity = texture2D(u_velocity, uv).xyz;\n\n\tfloat phase = tmpPos.w;\n\t\n\tfloat randomVal = random(position.xy);\n\n\tif (abs(u_mouse.x) < 1.0 && abs(u_mouse.y) < 1.0 && randomVal < 0.01 && origPos.w > 1. && phase < 100.) {\n\t\tphase = 100.;\n\t\tposition.xyz = vec3(u_mouse.x * u_screenResolution.x * 0.6, u_mouse.y * u_screenResolution.y * 0.6, 800.0);\n\t}\n\n\tif (phase >= 100. && phase <= 101.) {\n\t\tphase += 0.05;\n\t}\n\n\tif (phase >= 101.) {\n\t\tphase = max(0.06, length(velocity) * 0.04);\n\t} else if (phase < 100.) {\n\t\tphase += max(0.06, length(velocity) * 0.04);\n\t}\n\n\tgl_FragColor = vec4(position + velocity * uDelta * 12., phase);\n}",
        data: e,
        count: this.count,
        wrap: s.rpg,
        type: s.VzW,
        uniforms: {
          u_velocity: { value: null },
          u_mouse: { value: new s.Pa4(1e4, 1e4, 0) },
          u_screenResolution: { value: new s.FM8(o.window.w, o.window.h) },
        },
      })),
        (this.velocitySim = new Mt({
          fragmentShader:
            "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform float uTime;\nuniform float testing;\nuniform float uDelta; // about 0.016\nuniform float u_separationDistance; // 20\nuniform float u_alignmentDistance; // 40\nuniform float u_cohesionDistance; //\nuniform float u_freedomFactor;\nuniform vec3 u_mouse;\nuniform vec3 uCentralPosition;\nuniform vec2 uResolution;\nuniform sampler2D u_position;\nuniform sampler2D uBaseTexture;\nuniform sampler2D uTexture;\n\nconst float PI = 3.141592653589793;\nconst float PI_2 = PI * 2.0;\n\nconst float UPPER_BOUNDS = 2500.;\nconst float LOWER_BOUNDS = -UPPER_BOUNDS;\n\nconst float SPEED_LIMIT = 8.0;\n\nvoid main() {\n\n\tfloat zoneRadius = u_separationDistance + u_alignmentDistance + u_cohesionDistance;\n\tfloat separationThresh = u_separationDistance / zoneRadius;\n\tfloat alignmentThresh = (u_separationDistance + u_alignmentDistance) / zoneRadius;\n\tfloat zoneRadiusSquared = zoneRadius * zoneRadius;\n\n\tfloat delta = 0.016;\n\n\tvec2 uv = gl_FragCoord.xy / uResolution.xy;\n\tvec3 birdPosition, birdVelocity;\n\n\tvec3 selfPosition = texture2D(u_position, uv).xyz;\n\tvec3 selfVelocity = texture2D(uTexture, uv).xyz;\n\n\tfloat dist;\n\tvec3 dir; // direction\n\tfloat distSquared;\n\n\tfloat f;\n\tfloat percent;\n\n\tvec3 velocity = selfVelocity;\n\n\tfloat limit = SPEED_LIMIT;\n\n\tdir = u_mouse * UPPER_BOUNDS - selfPosition;\n\tdir.z = 0.;\n\tdist = length(dir);\n\tdistSquared = dist * dist;\n\n\tfloat preyRadius = 250.0;\n\tfloat preyRadiusSq = preyRadius * preyRadius;\n\n\t// move birds away from predator\n\t// if (dist < preyRadius && selfPosition.z > 500.) {\n\t// \tf = (distSquared / preyRadiusSq - 1.0) * delta * 100.; // turn speed\n\t// \tvelocity -= normalize(dir) * f;\n\t// \tlimit += 5.0; // move speed\n\t// }\n\n\t// Attract flocks to the center\n\tvec3 central = uCentralPosition;\n\tdir = selfPosition - central;\n\tdist = length(dir);\n\t// velocity -= normalize(dir) * delta * 1.5;\n\n\tdir.x *= 0.5;\n\tdir.z *= 0.005;\n\tvelocity -= normalize( dir ) * delta * 1.;\n\n\t// avoid floor\n\tif (selfPosition.y < -150.) {\n\t\tvelocity.y -= normalize(vec3(0., -150., 0.) - uCentralPosition).y * 0.4;\n\t}\n\n\tif (selfPosition.y < -250.) {\n\t\tvelocity.y = 1.;\n\t}\n\n\t// move back towards center if near projects\n\tif (selfPosition.z > 900.) {\n\t\tvelocity.z -= normalize(vec3(0., 0., 1800.) - uCentralPosition).z * 0.4;\n\t}\n\n\t// move back towards center if too far in the distances\n\tif (selfPosition.z < -2000.) {\n\t\tvelocity.z -= normalize(vec3(0., 0., -2000.) - uCentralPosition).z * 0.4;\n\t}\n\n\tfor (float y = 0.0; y < uResolution.y; y++) {\n\t\tfor (float x = 0.0; x < uResolution.x; x++) {\n\n\t\t\tvec2 ref = vec2(x + 0.5, y + 0.5) / uResolution;\n\t\t\tbirdPosition = texture2D(u_position, ref).xyz;\n\n\t\t\tdir = birdPosition - selfPosition;\n\t\t\tdist = length(dir);\n\n\t\t\tif (dist < 0.0001)\n\t\t\t\tcontinue;\n\n\t\t\tdistSquared = dist * dist;\n\n\t\t\tif (distSquared > zoneRadiusSquared)\n\t\t\t\tcontinue;\n\n\t\t\tpercent = distSquared / zoneRadiusSquared;\n\n\t\t\tif (percent < separationThresh) { // low\n\n\t\t\t\t// Separation - Move apart for comfort\n\t\t\t\tf = (separationThresh / percent - 1.0) * delta;\n\t\t\t\tvelocity -= normalize(dir) * f;\n\n\t\t\t} else if (percent < alignmentThresh) { // high\n\n\t\t\t\t// Alignment - fly the same direction\n\t\t\t\tfloat threshDelta = alignmentThresh - separationThresh;\n\t\t\t\tfloat adjustedPercent = (percent - separationThresh) / threshDelta;\n\n\t\t\t\tbirdVelocity = texture2D(uTexture, ref).xyz;\n\n\t\t\t\tf = (0.5 - cos(adjustedPercent * PI_2) * 0.5 + 0.5) * delta;\n\t\t\t\tvelocity += normalize(birdVelocity) * f;\n\n\t\t\t} else {\n\n\t\t\t\t// Attraction / Cohesion - move closer\n\t\t\t\tfloat threshDelta = 1.0 - alignmentThresh;\n\t\t\t\tfloat adjustedPercent;\n\t\t\t\tif (threshDelta == 0.)\n\t\t\t\t\tadjustedPercent = 1.;\n\t\t\t\telse\n\t\t\t\t\tadjustedPercent = (percent - alignmentThresh) / threshDelta;\n\n\t\t\t\tf = (0.5 - (cos(adjustedPercent * PI_2) * -0.5 + 0.5)) * delta;\n\n\t\t\t\tvelocity += normalize(dir) * f;\n\n\t\t\t}\n\n\t\t}\n\n\t}\n\n\t// this make tends to fly around than down or up\n\t// if (velocity.y > 0.) velocity.y *= (1. - 0.2 * delta);\n\n\t// Speed Limits\n\tif (length(velocity) > limit) {\n\t\tvelocity = normalize(velocity) * limit;\n\t}\n\n\t// minimum velocity\n\tif (length(velocity) < 1.) {\n\t\tvelocity = normalize(velocity) * 2.;\n\t}\n\n\tgl_FragColor = vec4(velocity, 1.0);\n}",
          data: t,
          count: this.count,
          wrap: s.rpg,
          type: s.VzW,
          uniforms: {
            u_position: { value: null },
            u_separationDistance: { value: 100 },
            u_alignmentDistance: { value: 5 },
            u_cohesionDistance: { value: 5 },
            u_mouse: { value: new s.Pa4(1e4, 1e4, 0) },
            uCentralPosition: { value: this.centralPosition },
          },
        })),
        (this.positionSim.uniforms.u_velocity.value = this.velocitySim.texture),
        (this.velocitySim.uniforms.u_position.value = this.positionSim.texture),
        (this.geometry = this.assets.models.butterfly.geometry),
        this.geometry.scale(16, 16, 16),
        this.geometry.rotateY(s.M8C.degToRad(-90)),
        (this.material = new s.jyz({
          vertexShader:
            "#define GLSLIFY 1\nattribute vec2 aFboUv;\nattribute vec3 color;\nattribute float aScale;\nattribute vec2 aUvOffset;\nattribute vec2 uv2;\nattribute vec4 tangent;\n\nuniform sampler2D tPosition;\nuniform sampler2D tVelocity;\n\nvarying float z;\nvarying vec2 vUv;\nvarying vec2 vUv2;\nvarying vec2 vUvOffset;\nvarying vec3 vColor;\nvarying vec3 vViewPosition;\nvarying vec3 vNormal;\nvarying vec3 vTangent;\nvarying vec3 vBitangent;\n\nuniform float u_time;\n\nvec3 animate(vec3 geometryPosition, vec4 texturePosition, vec3 velocity) {\n    vec3 position = geometryPosition;\n    vec3 v = velocity;\n    vec4 p = texturePosition;\n    float wingFlap = sin( p.w) * (10. + (sin(uv2.y * 10. + u_time * 3.) * 5.)) * smoothstep(0., 1., pow(1. - color.r, 2.));\n    position.y += wingFlap;\n    position *= aScale;\n    if (p.w >= 100.) {\n        position *= p.w - 100.;\n    }\n    position = mat3(modelMatrix) * position;\n    v.z *= -1.;\n    float xz = length(v.xz);\n    float xyz = 1.;\n    float x = sqrt(1. - v.y * v.y);\n    float cosry = v.x / xz;\n    float sinry = v.z / xz;\n    float cosrz = x / xyz;\n    float sinrz = v.y / xyz;\n    mat3 maty = mat3(cosry, 0, -sinry, 0, 1, 0, sinry, 0, cosry);\n    mat3 matz = mat3(cosrz, sinrz, 0, -sinrz, cosrz, 0, 0, 0, 1);\n    position = maty * matz * position;\n    position += p.xyz;\n    return position;\n}\n\n  // http://lolengine.net/blog/2013/09/21/picking-orthogonal-vector-combing-coconuts\nvec3 orthogonal(vec3 v) {\n    return normalize(abs(v.x) > abs(v.z) ? vec3(-v.y, v.x, 0.0) : vec3(0.0, -v.z, v.y));\n}\n\nfloat tangentFactor = 0.005;\n\nvoid main() {\n    vUv = uv;\n    vUv2 = uv2;\n    vUvOffset = aUvOffset;\n    vColor = color;\n\n    vec4 texturePosition = texture2D(tPosition, aFboUv);\n    vec3 velocity = normalize(texture2D(tVelocity, aFboUv).xyz);\n\n    vec3 newPosition = position;\n\n    newPosition = animate(newPosition, texturePosition, velocity);\n\n    vec3 tangent1 = orthogonal(normal);\n    vec3 tangent2 = normalize(cross(normal, tangent1));\n    vec3 nearby1 = position + tangent1 * tangentFactor;\n    vec3 nearby2 = position + tangent2 * tangentFactor;\n    vec3 distorted1 = animate(nearby1, texturePosition, velocity);\n    vec3 distorted2 = animate(nearby2, texturePosition, velocity);\n    vec3 distortedNormal = normalize(cross(distorted1 - newPosition, distorted2 - newPosition));\n\n    // Recalculate normals\n    vec3 transformedNormal = distortedNormal;\n    transformedNormal = normalMatrix * transformedNormal;\n    vNormal = normalize(transformedNormal);\n\n    vec3 objectTangent = vec3(tangent.xyz);\n    vec3 transformedTangent = mat3(modelMatrix) * objectTangent;\n    transformedTangent = normalize(transformedTangent);\n\n    vNormal = transformedNormal;\n    vTangent = normalize((modelViewMatrix * vec4(transformedTangent, 0.0)).xyz);\n    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);\n\n    vec4 newPosition2 = vec4(newPosition, 1.);\n    vec4 mvPosition = viewMatrix * newPosition2;\n    vViewPosition = -mvPosition.xyz;\n\n    gl_Position = projectionMatrix * viewMatrix * vec4(newPosition, 1.0);\n}",
          fragmentShader:
            "#define GLSLIFY 1\nvarying vec2 vUv;\nvarying vec2 vUv2;\nvarying vec2 vUvOffset;\nvarying vec3 vColor;\nvarying vec3 vViewPosition;\nvarying vec3 vNormal;\nvarying vec3 vTangent;\nvarying vec3 vBitangent;\n\nuniform sampler2D tDiffuse;\nuniform sampler2D tLightingMatcap;\nuniform sampler2D tMatcap;\nuniform sampler2D tNormal;\nuniform float uNormalMapStrength;\nuniform vec3 fogColor;\nuniform float fogNear;\nuniform float fogFar;\n\nvoid main() {\n\tvec2 wingUvOffset = vec2(8., 2.);\n\tvec4 body = texture2D(tDiffuse, vUv);\n\tvec4 wings = texture2D(tDiffuse, vUv2 + vUvOffset / wingUvOffset);\n\n    vec4 diffuseColor = body + wings * (1. - body.a);\n\n    if (diffuseColor.a < 0.5) {\n        discard;\n    }\n\n    // calculate TBN matrix for perturbing normals\n    vec3 normal = normalize( vNormal );\n\tvec3 tangent = normalize( vTangent );\n\tvec3 bitangent = normalize( vBitangent );\n\tmat3 tbn = mat3( tangent, bitangent, normal );\n\n    // sample normal map\n\tvec3 normalTexture = texture2D(tNormal, vUv2 + vUvOffset / wingUvOffset).rgb;\n\tnormalTexture = normalTexture * 2.0 - 1.0;\n\tnormalTexture.xy *= uNormalMapStrength;\n\tnormalTexture = normalize( normalTexture );\n\n  \tnormal = tbn * normalTexture;\n\n    float faceDirection = 1.0;\n\n    #ifdef FLIP_SIDED\n        faceDirection = -1.0;\n    #endif\n\n    normal = normal * faceDirection;\n\n\tvec3 viewDir = normalize( vViewPosition );\n    vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n    vec3 y = cross( viewDir, x );\n    vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks\n\t\n\tvec3 matcapColor = texture2D( tMatcap, uv ).rgb;\n    vec3 matcapLighting = texture2D( tLightingMatcap, uv ).rgb;\n\n    // vec3 diffuse = mix(diffuseColor.rgb, matcapColor * 1., 0.9);\n    // vec3 diffuse = clamp(vec3(0.5) + matcapColor * 0.5, 0.0, 1.0);\n    vec3 diffuse = matcapColor.rgb;\n    // diffuse += matcapLighting * 0.9;\n    diffuse = clamp(diffuse, 0.0, 1.0);\n\n    gl_FragColor = vec4(diffuse, diffuseColor.a);\n\n    float depth = gl_FragCoord.z / gl_FragCoord.w;\n\tfloat fogFactor = smoothstep( fogNear, fogFar, depth );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n\n    gl_FragColor.a = smoothstep( 50., 100., depth );\n}",
          uniforms: Ms(
            {
              tDiffuse: { value: this.assets.textures.diffuse },
              tNormal: { value: this.assets.textures.normal },
              tLightingMatcap: { value: o.Gl.assets.textures.matcap },
              tMatcap: { value: o.Gl.assets.textures.projectModelMatcap },
              tPosition: { value: null },
              tVelocity: { value: null },
              uNormalMapStrength: { value: 1 },
            },
            o.Gl.globalUniforms,
          ),
          transparent: !0,
          side: s.ehD,
        })),
        this.geometry.setAttribute("aFboUv", this.positionSim.fboUv.attributeInstanced),
        this.geometry.computeTangents();
      const i = [],
        r = [];
      for (let e = 0; e < this.count; e++) {
        i.push(s.M8C.randFloat(0.7, 1));
        const e = s.M8C.randInt(0, 4),
          t = s.M8C.randInt(0, 1);
        7 === e && 1 === t ? r.push(0, 0) : r.push(e, t);
      }
      this.geometry.setAttribute("aScale", new s.lb7(new Float32Array(i), 1)),
        this.geometry.setAttribute("aUvOffset", new s.lb7(new Float32Array(r), 2)),
        n.on(o.events.MOUSEMOVE, this.onMouseMove);
    }
    update() {
      this.positionSim.uniforms.u_screenResolution.value.set(o.window.w, o.window.h),
        this.velocitySim.uniforms.u_mouse.value.set(
          (0.5 * this.mouse.x) / (o.window.w / 2),
          (-0.5 * this.mouse.y) / (o.window.h / 2),
          0.1,
        ),
        this.positionSim.uniforms.u_mouse.value.copy(this.velocitySim.uniforms.u_mouse.value),
        this.mouse.set(1e4, 1e4),
        (this.positionSim.uniforms.u_velocity.value = this.velocitySim.texture),
        (this.velocitySim.uniforms.u_position.value = this.positionSim.texture),
        this.velocitySim.update(),
        this.positionSim.update(),
        (this.positionSim.uniforms.u_velocity.value = this.velocitySim.texture),
        (this.velocitySim.uniforms.u_position.value = this.positionSim.texture),
        (this.material.uniforms.tPosition.value = this.positionSim.texture),
        (this.material.uniforms.tVelocity.value = this.velocitySim.texture);
    }
    load() {
      (this.assets = { models: {}, textures: {} }),
        o.AssetLoader.loadGltf(ft("models/project-menu/butterfly.glb")).then((e) => {
          this.assets.models.butterfly = e.scene.children[0];
        }),
        o.AssetLoader.loadTexture(ft("images/project-menu/butterfly-atlas-diffuse-1.png"), {
          flipY: !1,
        }).then((e) => {
          (e.anisotropy = o.Gl.renderer.capabilities.getMaxAnisotropy()),
            (this.assets.textures.diffuse = e);
        }),
        o.AssetLoader.loadTexture(ft("images/project-menu/butterfly-atlas-normal-1.png"), {
          flipY: !1,
        }).then((e) => {
          (e.anisotropy = o.Gl.renderer.capabilities.getMaxAnisotropy()),
            (this.assets.textures.normal = e);
        }),
        o.AssetLoader.loadTexture(ft("images/iri-32.png"), { flipY: !1 }).then((e) => {
          this.assets.textures.matcap = e;
        });
    }
  }
