// source: 3329.js lines 6279-6303
const ui = new s._12(1, 1, 4, 20),
    di = new s.jyz({
      uniforms: {
        u_texture: { value: null },
        u_texture2: { value: null },
        u_opacity: { value: 1 },
        u_innerScale: { value: 1 },
        u_innerY: { value: 0 },
        u_innerX: { value: 0 },
        u_screenCenterTexture: { value: 0 },
        u_edgeFade: { value: 1 },
        u_progress: { value: 0 },
        u_enableBend: { value: !1 },
        u_time: { value: 0 },
        u_size: { value: [1, 1] },
        fogNear: { value: 0 },
        fogFar: { value: 0 },
        fogColor: { value: new s.Ilk() },
      },
      vertexShader:
        "#define GLSLIFY 1\nvarying vec2 vUv;\nvarying vec4 v_worldPos;\nvarying vec2 ssCoords;\n\nuniform float u_progress;\nuniform bool u_enableBend;\n\n#define M_PI 3.1415926535897932384626433832795\n\nvoid main () {\n\n    vec3 pos = position;\n    v_worldPos = modelMatrix * vec4(position, 1.);\n\n    mat4 MVPM = projectionMatrix * modelViewMatrix;\n    vec4 originalPosition = MVPM * vec4(position, 1.);\n    ssCoords = vec2(originalPosition.xy / originalPosition.w);\n\n\tif (u_enableBend) {\n\t\tfloat startAt = uv.y - 0.5;\n\t\tfloat finishAt = uv.y;\n\t\tfloat bend = smoothstep(startAt, finishAt, 1. - u_progress);\n\t\t\n\t\tpos.x *= 1. + (bend * .2) * abs(ssCoords.x);\n\t\tpos.z += ((1. - u_progress + 0.5) * 250.);\n\t}\n    \n    vUv = uv;\n    gl_Position = MVPM * vec4(pos, 1.);\n\n}",
      fragmentShader:
        "vec4 blur9(sampler2D image, vec2 uv, vec2 resolution, vec2 direction) {\n  vec4 color = vec4(0.0);\n  vec2 off1 = vec2(1.3846153846) * direction;\n  vec2 off2 = vec2(3.2307692308) * direction;\n  color += texture2D(image, uv) * 0.2270270270;\n  color += texture2D(image, uv + (off1 / resolution)) * 0.3162162162;\n  color += texture2D(image, uv - (off1 / resolution)) * 0.3162162162;\n  color += texture2D(image, uv + (off2 / resolution)) * 0.0702702703;\n  color += texture2D(image, uv - (off2 / resolution)) * 0.0702702703;\n  return color;\n}\n\nvec2 scaleUv(vec2 uv, vec2 scaleOrigin, float scale) {\n    return vec2(uv - scaleOrigin) / scale + scaleOrigin;\n}\n\nprecision highp float;\n#define GLSLIFY 1\n\nvarying vec2 vUv;\nvarying vec4 v_worldPos;\nvarying vec2 ssCoords;\n\nuniform sampler2D u_texture;\nuniform float u_opacity;\nuniform float u_innerScale;\nuniform float u_innerY;\nuniform float u_innerX;\nuniform float u_screenCenterTexture;\nuniform float u_edgeFade;\nuniform vec2 u_resolution;\nuniform vec2 u_size;\nuniform vec3 fogColor;\nuniform float fogNear;\nuniform float fogFar;\n\nvec2 scaleOrigin = vec2(0.5, 0.5);\n\nvoid main() {\n    vec2 uv = vUv;\n    uv.y += u_innerY;\n    uv.x += u_innerX;\n\n    vec2 screenCenter = (v_worldPos.xy / u_size) + 0.5;\n    uv = screenCenter * (0. + u_screenCenterTexture) + uv * (1. - u_screenCenterTexture);\n\n\tvec4 color = texture2D(u_texture, vec2(vec2(uv - scaleOrigin) / u_innerScale + scaleOrigin));\n    \n    float colorShiftR = blur9(u_texture, scaleUv(uv + vec2(0., 0.005), scaleOrigin, u_innerScale), u_resolution, vec2(3., -3.)).r;\n    float colorShiftG = blur9(u_texture, scaleUv(uv + vec2(0., -0.005), scaleOrigin, u_innerScale), u_resolution, vec2(-3., 3.)).g;\n\tcolor.a = color.a * u_opacity;\n\n    float thresholdLeft = smoothstep(-0.85, -1., ssCoords.x) * u_edgeFade;\n    float thresholdRight = smoothstep(0.85, 1., ssCoords.x) * u_edgeFade;\n    float thresholdTop = smoothstep(0.85, 1., ssCoords.y) * u_edgeFade;\n    float thresholdBottom = smoothstep(-0.85, -1., ssCoords.y) * u_edgeFade;\n    float threshold = thresholdLeft + thresholdRight + thresholdBottom + thresholdTop;\n    color.r = mix(color.r, colorShiftR, threshold);\n    color.g = mix(color.g, colorShiftG, threshold);\n\n\tgl_FragColor = color;\n\n\tfloat depth = gl_FragCoord.z / gl_FragCoord.w;\n\tfloat fogFactor = smoothstep( fogNear, fogFar, depth );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n}",
      transparent: !0,
    });
