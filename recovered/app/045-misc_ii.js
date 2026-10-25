// source: 3329.js lines 5510-5556
function ii(e) {
    const t = { animations: e.animations, scene: e.scene.clone(!0) },
      i = {};
    e.scene.traverse((e) => {
      e.isSkinnedMesh && (i[e.name] = e);
    });
    const o = {},
      n = {};
    t.scene.traverse((e) => {
      e.isBone && (o[e.name] = e), e.isSkinnedMesh && (n[e.name] = e);
    });
    for (const e in i) {
      const t = i[e].skeleton,
        r = n[e],
        a = [];
      for (let e = 0; e < t.bones.length; ++e) {
        const i = o[t.bones[e].name];
        a.push(i);
      }
      r.bind(new s.OdW(a, t.boneInverses), r.matrixWorld);
    }
    return t;
  }

var si =
    "#define GLSLIFY 1\nvarying vec3 vNormal;\nvarying vec3 vViewPosition;\n\nvoid main() {\n\tvec3 objectNormal = vec3( normal );\n\tvec3 transformedNormal = objectNormal;\n\t#ifdef USE_INSTANCING\n        mat3 m = mat3( instanceMatrix );\n        transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );\n        transformedNormal = m * transformedNormal;\n    #endif\n\ttransformedNormal = normalMatrix * transformedNormal;\n\tvNormal = normalize( transformedNormal );\n\n\tvec3 transformed = vec3( position );\n\tvec4 mvPosition = vec4( transformed, 1.0 );\n\tmvPosition = modelViewMatrix * mvPosition;\n    gl_Position = projectionMatrix * mvPosition;\n\n\tvViewPosition = - mvPosition.xyz;\n}";

const oi = {};

function ni(e, t, i) {
    return (
      t in e
        ? Object.defineProperty(e, t, { value: i, enumerable: !0, configurable: !0, writable: !0 })
        : (e[t] = i),
      e
    );
  }

var ri =
      "#define GLSLIFY 1\nvoid main () {\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1 );\n}",
    ai =
      "#define GLSLIFY 1\n#define M_PI 3.141592653589\n\nuniform vec2 u_resolution;\nuniform vec3 u_fromColor;\nuniform vec3 u_toColor;\nuniform float u_progress;\nuniform float u_adjust;\nuniform float u_velo;\nuniform vec3 fogColor;\nuniform float fogNear;\nuniform float fogFar;\n\nfloat parabola( float x, float k, float curve ){\n    return pow( curve * x * (1.0 - x), k );\n}\n\nvoid main() {\n\t// vec2 st = gl_FragCoord.xy / u_resolution.xy;\n\t// float curve = parabola(st.x, (1. - u_progress) * 4.340, u_progress * 4.728);\n\t// vec3 finalColor = mix(u_fromColor, u_toColor, step(st.y, curve));\n\t// gl_FragColor = vec4(finalColor, 1.);\n\n\tvec2 uv = gl_FragCoord.xy / u_resolution.xy;\n\tfloat pct = 1. - ((distance(uv, vec2(.5))) * u_adjust);\n    pct = smoothstep(0., 1., pct);\n    uv.y -= ((sin(uv.x * M_PI) * u_velo) * .5);\n    float tf = step(uv.y, clamp(u_progress * pct, 0., 1.));\n    vec3 finalColor = mix(u_fromColor, u_toColor, tf);\n\tgl_FragColor = vec4(finalColor, 1.);\n\n\tfloat depth = gl_FragCoord.z / gl_FragCoord.w;\n\tfloat fogFactor = smoothstep( fogNear, fogFar, depth );\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n}";

function li(e, t, i) {
    return (
      t in e
        ? Object.defineProperty(e, t, { value: i, enumerable: !0, configurable: !0, writable: !0 })
        : (e[t] = i),
      e
    );
  }

const ci = ["awwwards", "css", "euro", "fwa", "lovie", "webby"];
