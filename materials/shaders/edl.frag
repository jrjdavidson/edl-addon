// Number of neighboring pixels to sample for EDL
#define NEIGHBOUR_COUNT 8

uniform float screenWidth;
uniform float screenHeight;
uniform vec2 neighbours[NEIGHBOUR_COUNT];
uniform float edlStrength;
uniform float radius;
uniform float opacity;
uniform float near;
uniform float far;
uniform sampler2D colorMap;
uniform sampler2D depthMap;
varying vec2 vUv;

float linearizeDepth(float depth) {
    float z = depth * 2.0 - 1.0;
    return (2.0 * near * far) / (far + near - z * (far - near));
}

float response(float centerDepth) {
    vec2 uvRadius = radius / vec2(screenWidth, screenHeight);
    float sum = 0.0;
    float weightSum = 0.0;
    for (int i = 0; i < NEIGHBOUR_COUNT; i++) {
        vec2 uvNeighbor = vUv + uvRadius * neighbours[i];
        float neighborRaw = texture2D(depthMap, uvNeighbor).r;
        float neighborDepth = linearizeDepth(neighborRaw);
        if (neighborDepth >= far * 0.99) continue;
        float diff = abs(centerDepth - neighborDepth);
        float weight = 1.0 / (1.0 + diff);
        sum += diff * weight;
        weightSum += weight;
    }
    return sum / weightSum;
}

void main() {
    vec4 color = texture2D(colorMap, vUv);
    float centerDepth = linearizeDepth(texture2D(depthMap, vUv).r);
    float contrast = response(centerDepth);
    float edgeStrength = clamp(contrast * edlStrength, 0.0, 1.0);
    vec3 finalColor = mix(color.rgb, vec3(0.0), edgeStrength);
    gl_FragColor = vec4(finalColor, opacity);
}
