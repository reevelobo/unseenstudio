// source: 3329.js lines 5495-5509
const ei = new s._12(),
    ti = new s.jyz({
      uniforms: {
        u_bgColor: { value: [0, 0, 0] },
        u_progress: { value: 0 },
        u_scrollPos: { value: 0 },
        u_ratio: { value: 1 },
      },
      vertexShader:
        "#define GLSLIFY 1\nvarying vec3 vWorldPosition;\nvarying vec2 vUv;\n\nvoid main () {\n\tvUv = uv;\n\tvWorldPosition = (modelMatrix * vec4(position, 1.)).xyz;\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
      fragmentShader:
        "precision highp float;\n#define GLSLIFY 1\n\nvarying vec3 vWorldPosition;\nvarying vec2 vUv;\n\nuniform vec3 u_bgColor;\nuniform float u_progress;\nuniform float u_scrollPos;\nuniform float u_ratio;\n\nfloat scale = 0.03; // = 4.0\nfloat smoothness = 0.5; // = 0.01\nfloat seed = 12.9898; // = 12.9898\n\n// http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/\nfloat random(vec2 co)\n{\n    highp float a = seed;\n    highp float b = 78.233;\n    highp float c = 43758.5453;\n    highp float dt= dot(co.xy ,vec2(a,b));\n    highp float sn= mod(dt,3.14);\n    return fract(sin(sn) * c);\n}\n\n// 2D Noise based on Morgan McGuire @morgan3d\n// https://www.shadertoy.com/view/4dS3Wd\nfloat noise (in vec2 st) {\n    vec2 i = floor(st);\n    vec2 f = fract(st);\n\n    // Four corners in 2D of a tile\n    float a = random(i);\n    float b = random(i + vec2(1.0, 0.0));\n    float c = random(i + vec2(0.0, 1.0));\n    float d = random(i + vec2(1.0, 1.0));\n\n    // Smooth Interpolation\n\n    // Cubic Hermine Curve.  Same as SmoothStep()\n    vec2 u = f*f*(3.0-2.0*f);\n    // u = smoothstep(0.,1.,f);\n\n    // Mix 4 coorners porcentages\n    return mix(a, b, u.x) +\n            (c - a)* u.y * (1.0 - u.x) +\n            (d - b) * u.x * u.y;\n}\n\nvoid main() {\n    vec4 from = vec4(u_bgColor.rgb, 1.);\n    vec4 to = vec4(u_bgColor.rgb, 0.);\n\n\tvec2 ratio = vec2(1.0, 1.0 / u_ratio);\n\tfloat dist = length((vec2(vUv) - vec2(0., 1.)) * ratio * 0.75);\n\n    float n = noise(vec2(vWorldPosition.x, vWorldPosition.y - u_scrollPos) * scale);\n  \n    float p = mix(-smoothness, 1.0 + smoothness, u_progress);\n    float lower = p - smoothness;\n    float higher = p + smoothness;\n    \n\tfloat edge = smoothstep(lower, higher, n);\n\tfloat q = smoothstep(u_progress - edge, u_progress, dist);\n\n\tgl_FragColor = mix(from, to, 1. - q);\n}",
      transparent: !0,
      depthTest: !1,
    });
