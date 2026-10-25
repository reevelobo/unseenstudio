// source: 3329.js lines 7876-7888
var Ki =
      "#define GLSLIFY 1\nvarying vec2 vUv;\nvarying vec3 vViewPosition;\nvarying vec3 vNormal;\n\nvoid main () {\n    vUv = uv;\n\n\tvec3 objectNormal = vec3(normal);\n\tvec3 transformedNormal = objectNormal;\n\tvNormal = normalMatrix * transformedNormal;\n\n\tvec4 mvPosition = vec4( position, 1.0 );\n\tmvPosition = modelViewMatrix * mvPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\n\tvViewPosition = -mvPosition.xyz;\n}",
    Xi =
      "precision highp float;\n#define GLSLIFY 1\n\nvarying vec2 vUv;\nvarying vec3 vViewPosition;\nvarying vec3 vNormal;\n\nuniform float uAlpha;\nuniform sampler2D uMatcap;\nuniform sampler2D uMatcapMap;\n\nvoid main() {\n    vec2 uv = vUv;\n\n\tvec3 normal = normalize( vNormal );\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 matcapUv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\n\tvec4 matcapColor = texture2D( uMatcap, matcapUv );\n\n\tvec3 matcapMap = texture2D(uMatcapMap, uv).rgb;\n\n\tvec3 matcapMask = matcapColor.rgb * matcapMap.r;\n\tvec3 finalColor = (1. - matcapMap) + matcapMask;\n\n    gl_FragColor = vec4(finalColor, uAlpha);\n}\n",
    $i = i(5184),
    Qi = i(8304);

const Ji = {
    uniforms: { damp: { value: 0.96 }, tOld: { value: null }, tNew: { value: null } },
    vertexShader:
      "\n\n\t\tvarying vec2 vUv;\n\n\t\tvoid main() {\n\n\t\t\tvUv = uv;\n\t\t\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n\t\t}",
    fragmentShader:
      "\n\n\t\tuniform float damp;\n\n\t\tuniform sampler2D tOld;\n\t\tuniform sampler2D tNew;\n\n\t\tvarying vec2 vUv;\n\n\t\tvec4 when_gt( vec4 x, float y ) {\n\n\t\t\treturn max( sign( x - y ), 0.0 );\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvec4 texelOld = texture2D( tOld, vUv );\n\t\t\tvec4 texelNew = texture2D( tNew, vUv );\n\n\t\t\ttexelOld *= damp * when_gt( texelOld, 0.05 );\n\n\t\t\tgl_FragColor = max(texelNew, texelOld);\n\n\t\t}",
  };
