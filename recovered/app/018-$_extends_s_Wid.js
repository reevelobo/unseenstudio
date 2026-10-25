// source: 3329.js lines 1891-1998
class $ extends s.Wid {
    constructor(e) {
      super(), (this.isGLTFSpecularGlossinessMaterial = !0);
      const t = ["#ifdef USE_SPECULARMAP", "\tuniform sampler2D specularMap;", "#endif"].join("\n"),
        i = ["#ifdef USE_GLOSSINESSMAP", "\tuniform sampler2D glossinessMap;", "#endif"].join("\n"),
        o = [
          "vec3 specularFactor = specular;",
          "#ifdef USE_SPECULARMAP",
          "\tvec4 texelSpecular = texture2D( specularMap, vUv );",
          "\t// reads channel RGB, compatible with a glTF Specular-Glossiness (RGBA) texture",
          "\tspecularFactor *= texelSpecular.rgb;",
          "#endif",
        ].join("\n"),
        n = [
          "float glossinessFactor = glossiness;",
          "#ifdef USE_GLOSSINESSMAP",
          "\tvec4 texelGlossiness = texture2D( glossinessMap, vUv );",
          "\t// reads channel A, compatible with a glTF Specular-Glossiness (RGBA) texture",
          "\tglossinessFactor *= texelGlossiness.a;",
          "#endif",
        ].join("\n"),
        r = [
          "PhysicalMaterial material;",
          "material.diffuseColor = diffuseColor.rgb * ( 1. - max( specularFactor.r, max( specularFactor.g, specularFactor.b ) ) );",
          "vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );",
          "float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );",
          "material.roughness = max( 1.0 - glossinessFactor, 0.0525 ); // 0.0525 corresponds to the base mip of a 256 cubemap.",
          "material.roughness += geometryRoughness;",
          "material.roughness = min( material.roughness, 1.0 );",
          "material.specularColor = specularFactor;",
        ].join("\n"),
        a = {
          specular: { value: new s.Ilk().setHex(16777215) },
          glossiness: { value: 1 },
          specularMap: { value: null },
          glossinessMap: { value: null },
        };
      (this._extraUniforms = a),
        (this.onBeforeCompile = function (e) {
          for (const t in a) e.uniforms[t] = a[t];
          e.fragmentShader = e.fragmentShader
            .replace("uniform float roughness;", "uniform vec3 specular;")
            .replace("uniform float metalness;", "uniform float glossiness;")
            .replace("#include <roughnessmap_pars_fragment>", t)
            .replace("#include <metalnessmap_pars_fragment>", i)
            .replace("#include <roughnessmap_fragment>", o)
            .replace("#include <metalnessmap_fragment>", n)
            .replace("#include <lights_physical_fragment>", r);
        }),
        Object.defineProperties(this, {
          specular: {
            get: function () {
              return a.specular.value;
            },
            set: function (e) {
              a.specular.value = e;
            },
          },
          specularMap: {
            get: function () {
              return a.specularMap.value;
            },
            set: function (e) {
              (a.specularMap.value = e),
                e ? (this.defines.USE_SPECULARMAP = "") : delete this.defines.USE_SPECULARMAP;
            },
          },
          glossiness: {
            get: function () {
              return a.glossiness.value;
            },
            set: function (e) {
              a.glossiness.value = e;
            },
          },
          glossinessMap: {
            get: function () {
              return a.glossinessMap.value;
            },
            set: function (e) {
              (a.glossinessMap.value = e),
                e
                  ? ((this.defines.USE_GLOSSINESSMAP = ""), (this.defines.USE_UV = ""))
                  : (delete this.defines.USE_GLOSSINESSMAP, delete this.defines.USE_UV);
            },
          },
        }),
        delete this.metalness,
        delete this.roughness,
        delete this.metalnessMap,
        delete this.roughnessMap,
        this.setValues(e);
    }
    copy(e) {
      return (
        super.copy(e),
        (this.specularMap = e.specularMap),
        this.specular.copy(e.specular),
        (this.glossinessMap = e.glossinessMap),
        (this.glossiness = e.glossiness),
        delete this.metalness,
        delete this.roughness,
        delete this.metalnessMap,
        delete this.roughnessMap,
        this
      );
    }
  }
