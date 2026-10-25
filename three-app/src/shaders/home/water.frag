varying vec4 vMirrorCoord;
varying vec2 vUv;
varying vec3 vWorldPosition;

uniform sampler2D tDiffuse;
uniform sampler2D uAOTexture;
uniform sampler2D uNoiseTexture;
uniform sampler2D uFluidTexture;
uniform vec2 uResolution;
uniform vec3 uColor;
uniform float uBaseLod;
uniform float uDistortionAmount;
uniform float uReflectionIntensity;
uniform float uTime;

const vec3 W = vec3(0.2125, 0.7154, 0.0721);
float lumaOf(in vec3 color) {
    return dot(color, W);
}

void main() {
	vec3 baseColor = uColor;
    float ao = texture2D(uAOTexture, vUv).r;
	vec4 fluid = texture2D(uFluidTexture, vUv);
	vec2 fluidPos = length(fluid.rgb) > 0.0001 ? normalize(fluid.rgb).xy : vec2(0.);

	float noiseTime = uTime * 0.05;
	vec2 noisePos = vec2((vUv.x + 0.5) * 6., vUv.y * 20.) * 0.25;
	vec3 n1 = texture2D(uNoiseTexture, noisePos + vec2(0., 1. - noiseTime)).rgb - 0.5;

	float edgeReduce = smoothstep(0., uResolution.x * 0.1, gl_FragCoord.x) * smoothstep(uResolution.x, uResolution.x * 0.9, gl_FragCoord.x);

    vec2 reflectionUv = vMirrorCoord.xy / vMirrorCoord.w;
	reflectionUv.x += n1.x * 0.03 * edgeReduce * ao;
	reflectionUv.xy += fluidPos * 0.02 * ao * edgeReduce;

	vec2 fluidSpec = n1.xy + abs(fluidPos * 8.);
	vec3 worldNormal = normalize(vec3(fluidSpec.x, 0.5 + fluidSpec.x, fluidSpec.y));
	vec3 specRay = reflect(normalize(vWorldPosition - cameraPosition), worldNormal);
	float spec = smoothstep(0.05, 1., dot(specRay, normalize(vec3(-1.0, 1.0, 1.0))));
	// spec += fluidPos.x + fluidPos.y;

    float lod = clamp(uBaseLod + spec * 2., 0., 4.) * ao;

    vec3 color = textureLod(tDiffuse, reflectionUv, lod + clamp(length(fluidPos.xy) * 12., 0., 2.)).rgb;

	color *= baseColor;
	color *= mix(0.9, 1., n1.x) + spec * 0.2 * ao;

	float lum = lumaOf(abs(fluid.rgb));
    color += lum * 0.7 * ao;

    gl_FragColor = vec4(color, 1.);
    // gl_FragColor = vec4(vec3(ao), 1.);
}
