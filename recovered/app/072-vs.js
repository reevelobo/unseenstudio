// source: 3329.js lines 9458-9539
class vs {
    constructor() {
      (this.material = new s.jyz({
        vertexShader:
          "#define GLSLIFY 1\nvarying vec2 vUv;\n\nvoid main() {\n    #include <begin_vertex>\n    #include <project_vertex>\n    vUv = uv;\n}",
        fragmentShader:
          '#define GLSLIFY 1\nvarying vec2 vUv;\n\nuniform sampler2D map;\nuniform int parentLevel;\nuniform vec2 parentMapSize;\nuniform vec2 originalMapSize;\n\n// With original size argument\nvec4 packedTexture2DLOD( sampler2D tex, vec2 uv, int level, vec2 originalPixelSize ) {\n\n    float floatLevel = float( level );\n    vec2 atlasSize;\n    atlasSize.x = floor( originalPixelSize.x * 1.5 );\n    atlasSize.y = originalPixelSize.y;\n\n    // we stop making mip maps when one dimension == 1\n    float maxLevel = min( floor( log2( originalPixelSize.x ) ), floor( log2( originalPixelSize.y ) ) );\n    floatLevel = min( floatLevel, maxLevel );\n\n    // use inverse pow of 2 to simulate right bit shift operator\n    vec2 currentPixelDimensions = floor( originalPixelSize / pow( 2.0, floatLevel ) );\n    vec2 pixelOffset = vec2(\n        floatLevel > 0.0 ? originalPixelSize.x : 0.0,\n        floatLevel > 0.0 ? currentPixelDimensions.y : 0.0\n    );\n\n    // "minPixel / atlasSize" samples the top left piece of the first pixel\n    // "maxPixel / atlasSize" samples the bottom right piece of the last pixel\n    vec2 minPixel = pixelOffset;\n    vec2 maxPixel = pixelOffset + currentPixelDimensions;\n    vec2 samplePoint = mix( minPixel, maxPixel, uv );\n    samplePoint /= atlasSize;\n\n    vec2 halfPixelSize = 1.0 / ( 2.0 * atlasSize );\n    samplePoint = min( samplePoint, maxPixel / atlasSize - halfPixelSize );\n    samplePoint = max( samplePoint, minPixel / atlasSize + halfPixelSize );\n\n    return texture2D( tex, samplePoint );\n\n}\n\n#define SAMPLES 9\n\nvec4 sampleAt( vec2 uv ) {\n    return packedTexture2DLOD( map, uv, parentLevel, originalMapSize );\n}\n\nvoid main() {\n\n    vec2 childMapSize = parentMapSize / 2.0;\n    vec2 childPixelPos = floor( vUv * childMapSize );\n\n    vec2 parentPixelSize = 1.0 / parentMapSize;\n    vec2 halfParentPixelSize = parentPixelSize / 2.0;\n    vec2 parentPixelPos = childPixelPos * 2.0;\n\n    vec2 baseUv = ( parentPixelPos / parentMapSize ) + halfParentPixelSize;\n\n    vec4 samples[ SAMPLES ];\n    float weights[ SAMPLES ];\n\n    float xden = 2.0 * parentMapSize.x + 1.0;\n    float wx0 = ( parentMapSize.x - parentPixelPos.x ) / xden;\n    float wx1 = ( parentMapSize.x ) / xden;\n    float wx2 = ( parentPixelPos.x + 1.0 ) / xden;\n\n    float yden = 2.0 * parentMapSize.y + 1.0;\n    float wy0 = ( parentMapSize.y - parentPixelPos.y ) / yden;\n    float wy1 = ( parentMapSize.y ) / yden;\n    float wy2 = ( parentPixelPos.y + 1.0 ) / yden;\n\n    samples[ 0 ] = sampleAt( baseUv );\n    samples[ 1 ] = sampleAt( baseUv + vec2( parentPixelSize.x, 0.0 ) );\n    samples[ 2 ] = sampleAt( baseUv + vec2( 2.0 * parentPixelSize.x, 0.0 ) );\n\n    samples[ 3 ] = sampleAt( baseUv + vec2( 0.0, parentPixelSize.y ) );\n    samples[ 4 ] = sampleAt( baseUv + vec2( parentPixelSize.x, parentPixelSize.y ) );\n    samples[ 5 ] = sampleAt( baseUv + vec2( 2.0 * parentPixelSize.x, parentPixelSize.y ) );\n\n    samples[ 6 ] = sampleAt( baseUv + vec2( 0.0, 2.0 * parentPixelSize.y ) );\n    samples[ 7 ] = sampleAt( baseUv + vec2( parentPixelSize.x, 2.0 * parentPixelSize.y ) );\n    samples[ 8 ] = sampleAt( baseUv + vec2( 2.0 * parentPixelSize.x, 2.0 * parentPixelSize.y ) );\n\n    weights[ 0 ] = wx0 * wy0;\n    weights[ 1 ] = wx1 * wy0;\n    weights[ 2 ] = wx2 * wy0;\n\n    weights[ 3 ] = wx0 * wy1;\n    weights[ 4 ] = wx1 * wy1;\n    weights[ 5 ] = wx2 * wy1;\n\n    weights[ 6 ] = wx0 * wy2;\n    weights[ 7 ] = wx1 * wy2;\n    weights[ 8 ] = wx2 * wy2;\n\n    #pragma unroll_loop\n    for ( int i = 0; i < SAMPLES; i ++ ) {\n        gl_FragColor += samples[ i ] * weights[ i ];\n    }\n}',
        uniforms: {
          map: { value: null },
          originalMapSize: { value: new s.FM8() },
          parentMapSize: { value: new s.FM8() },
          parentLevel: { value: 0 },
        },
      })),
        (this.swapTarget = new s.dd2()),
        (this.swapTarget.texture.minFilter = s.TyD),
        (this.swapTarget.texture.magFilter = s.TyD),
        (this.copyQuad = new gs(
          new s.FIo({
            vertexShader:
              "precision highp float;\nprecision highp int;\n#define GLSLIFY 1\n\nattribute vec3 position;\nattribute vec2 uv;\n\nvarying vec2 vUv;\n\nvoid main() {\n    vUv = uv;\n    gl_Position = vec4(position, 1.0 );\n}",
            fragmentShader:
              "precision highp float;\nprecision highp int;\n#define GLSLIFY 1\n\nuniform sampler2D uTexture;\n\nvarying vec2 vUv;\n\nvoid main () {\n    gl_FragColor = texture2D(uTexture, vUv);\n}\n",
            uniforms: { uTexture: { value: null } },
            depthTest: !1,
            depthWrite: !1,
            blending: s.jFi,
          }),
        )),
        (this.mipQuad = new gs(this.material)),
        (this.size = new s.FM8()),
        (this.targetSize = new s.FM8()),
        (this.maxMipMapLevel = 1);
    }
    resize(e, t) {
      const i = Math.floor(e.x),
        s = Math.floor(e.y);
      this.size.set(i, s),
        this.targetSize.set(Math.floor(1.5 * this.size.x), this.size.y),
        (this.maxMipMapLevel = 1),
        t.setSize(this.targetSize.x, this.targetSize.y),
        this.swapTarget.setSize(this.targetSize.x, this.targetSize.y);
    }
    update(e, t, i) {
      const s = i.autoClear,
        o = i.getRenderTarget();
      (i.autoClear = !1),
        (this.copyQuad.material.uniforms.uTexture.value = e),
        i.setRenderTarget(this.swapTarget),
        this.copyQuad.render(i);
      let n = this.size.x,
        r = this.size.y,
        a = 0;
      for (; n > this.maxMipMapLevel && r > this.maxMipMapLevel; ) {
        (this.material.uniforms.map.value = this.swapTarget.texture),
          (this.material.uniforms.parentLevel.value = a),
          this.material.uniforms.parentMapSize.value.set(n, r),
          this.material.uniforms.originalMapSize.value.set(this.size.x, this.size.y),
          (n = Math.floor(n / 2)),
          (r = Math.floor(r / 2));
        const e = this.targetSize.y - 2 * r;
        i.setRenderTarget(t),
          this.mipQuad.camera.setViewOffset(
            n,
            r,
            -this.size.x,
            -e,
            this.targetSize.x,
            this.targetSize.y,
          ),
          this.mipQuad.render(i),
          i.setRenderTarget(this.swapTarget),
          (this.material.uniforms.map.value = t.texture),
          this.mipQuad.render(i),
          a++;
      }
      i.setRenderTarget(o), (i.autoClear = s);
    }
    dispose() {
      this.swapTarget.dispose(), this.mipQuad.dispose(), this.copyQuad.dispose();
    }
  }
