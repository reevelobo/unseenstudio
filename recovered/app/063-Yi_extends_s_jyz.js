// source: 3329.js lines 7849-7875
class Yi extends s.jyz {
    constructor() {
      super({
        uniforms: {
          fogColor: { value: null },
          fogNear: { value: null },
          fogFar: { value: null },
          u_texture: { value: null },
          u_textureSize: { value: [1, 1] },
          u_meshSize: { value: [1, 1] },
          u_velocity: { value: 0 },
          opacity: { value: 1 },
        },
        fragmentShader:
          "#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform vec3 fogColor;\nuniform float fogNear;\nuniform float fogFar;\nuniform sampler2D u_texture;\nuniform vec2 u_textureSize;\nuniform vec2 u_meshSize;\nuniform float u_velocity;\nuniform float opacity;\n\nvoid main() {\n\n\tvec2 uv = vUv;\n\tvec2 scaleOrigin = vec2(0.5, 0.5);\n\n\tvec4 origColor = texture2D(u_texture, vec2(vec2(vUv - scaleOrigin) / (1. + u_velocity) + scaleOrigin));\n\torigColor.a = origColor.a * opacity;\n\n\tgl_FragColor = origColor;\n\n\t#ifdef USE_FOG\n\t\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\t\tfloat depth = gl_FragDepthEXT / gl_FragCoord.w;\n\t\t#else\n\t\t\tfloat depth = gl_FragCoord.z / gl_FragCoord.w;\n\t\t#endif\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, depth );\n\t\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n\t#endif\n\n}",
        vertexShader: it,
        fog: !0,
        transparent: !0,
        depthTest: !1,
      });
    }
    setFog(e) {
      (this.uniforms.fogColor.value = e.color),
        (this.uniforms.fogNear.value = e.near),
        (this.uniforms.fogFar.value = e.far);
    }
  }
