/**
 * Single-Pass GTA 6 Cinema Post-FX Shader.
 * Combines ACES Filmic tone mapping, split-tone color grading (deep cyan-blue shadows /
 * warm golden highlights), subtle vignette, boost radial chromatic aberration, and lens rain sheen.
 */
export const CyberGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uExposure: { value: 1.18 },
    uContrast: { value: 1.08 },
    uSaturation: { value: 1.16 },
    uBoost: { value: 0.0 },
    uTime: { value: 0.0 },
    uRain: { value: 1.0 },
    uShadowTint: { value: [0.91, 0.98, 1.08] },
    uHighlightTint: { value: [1.05, 1.0, 0.94] },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uExposure;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uBoost;
    uniform float uTime;
    uniform float uRain;
    uniform vec3 uShadowTint;
    uniform vec3 uHighlightTint;
    varying vec2 vUv;

    vec3 acesFilm(vec3 x) {
      const float a = 2.51;
      const float b = 0.03;
      const float c = 2.43;
      const float d = 0.59;
      const float e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float r2 = dot(centered, centered);

      // Subtle nitro boost radial chromatic aberration (GTA 6 / Asphalt speed rush!)
      float ca = (0.0008 + uBoost * 0.0045) * r2;
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + centered * ca).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - centered * ca).b;

      // ACES Filmic Tone Mapping
      col *= uExposure;
      col = acesFilm(col);

      // Contrast & Saturation
      col = clamp((col - 0.5) * uContrast + 0.5, 0.0, 1.0);
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, uSaturation);

      // Split-tone cinematic grade (cool cyan shadows / warm golden highlights)
      vec3 grade = mix(uShadowTint, uHighlightTint, smoothstep(0.15, 0.85, luma));
      col *= grade;

      // Smooth cinema vignette
      float vig = 1.0 - smoothstep(0.32, 0.82, r2 * 1.45);
      col *= mix(0.76, 1.0, vig);

      // Convert linear to sRGB
      col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};
