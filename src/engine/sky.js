import * as THREE from 'three';

/**
 * Procedural Volumetric Sky Dome Shader (iPhone-optimized: single sphere, 3-octave FBM clouds).
 * Renders atmospheric zenith-to-horizon gradient, Chongqing neon light-pollution haze band,
 * animated storm clouds under-lit by city glow, and a Mie sun/moon glow disc.
 */
export function createSkyDome(scene) {
  const uniforms = {
    uTime: { value: 0 },
    uTopColor: { value: new THREE.Color(0x050a18) },
    uMidColor: { value: new THREE.Color(0x0e1a36) },
    uHorizonColor: { value: new THREE.Color(0x2a183c) },
    uCityGlowA: { value: new THREE.Color(0x00c8ff) },
    uCityGlowB: { value: new THREE.Color(0xff2a6d) },
    uSunDir: { value: new THREE.Vector3(0.45, 0.35, 0.6).normalize() },
    uSunColor: { value: new THREE.Color(0x88d4ff) },
    uSunStrength: { value: 0.45 },
    uCloudOpacity: { value: 0.72 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec3 vWorldDir;
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uCityGlowA;
      uniform vec3 uCityGlowB;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunStrength;
      uniform float uCloudOpacity;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise(p);
          p *= 2.06;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);

        // Smooth atmospheric gradient
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.34, h));
        col = mix(col, uTopColor, smoothstep(0.28, 0.92, h));

        // Megacity neon light-pollution bounce along horizon
        float azim = atan(dir.z, dir.x);
        float cityMask = pow(1.0 - h, 4.5);
        vec3 neonBounce = mix(uCityGlowA, uCityGlowB, 0.5 + 0.5 * sin(azim * 2.0 + 0.6));
        col += neonBounce * cityMask * 0.38;

        // Animated storm clouds under-lit by city glow
        if (dir.y > 0.01) {
          vec2 cuv = dir.xz / (dir.y + 0.24) * 1.45;
          float n = fbm(cuv + vec2(uTime * 0.016, uTime * 0.008));
          float clouds = smoothstep(0.36, 0.78, n) * smoothstep(0.01, 0.22, dir.y);
          vec3 cloudLit = mix(uMidColor * 1.35, neonBounce * 0.65 + uHorizonColor * 0.85, (1.0 - h) * 0.85);
          col = mix(col, cloudLit, clouds * uCloudOpacity);
        }

        // Mie sun / moon glow disc
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 22.0) * 0.35 * uSunStrength;
        col += uSunColor * pow(sunDot, 220.0) * 1.2 * uSunStrength;

        // Slight subtle darkening below horizon (for mirror reflections)
        if (dir.y < 0.0) col = mix(uHorizonColor, uTopColor * 0.5, clamp(-dir.y * 3.0, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(520, 24, 16), mat);
  mesh.frustumCulled = false;
  scene.add(mesh);

  return {
    mesh,
    setPreset(preset) {
      if (preset === 'dusk') {
        uniforms.uTopColor.value.setHex(0x16122e);
        uniforms.uMidColor.value.setHex(0x4e213d);
        uniforms.uHorizonColor.value.setHex(0xff7844);
        uniforms.uCityGlowA.value.setHex(0xff9c44);
        uniforms.uCityGlowB.value.setHex(0xff3870);
        uniforms.uSunDir.value.set(0.82, 0.2, -0.45).normalize();
        uniforms.uSunColor.value.setHex(0xffbb66);
        uniforms.uSunStrength.value = 1.25;
        uniforms.uCloudOpacity.value = 0.62;
      } else if (preset === 'dawn') {
        uniforms.uTopColor.value.setHex(0x0c2238);
        uniforms.uMidColor.value.setHex(0x285673);
        uniforms.uHorizonColor.value.setHex(0x7ccae0);
        uniforms.uCityGlowA.value.setHex(0x4ad4ff);
        uniforms.uCityGlowB.value.setHex(0x9ec6ff);
        uniforms.uSunDir.value.set(-0.7, 0.34, 0.5).normalize();
        uniforms.uSunColor.value.setHex(0xd6f6ff);
        uniforms.uSunStrength.value = 0.9;
        uniforms.uCloudOpacity.value = 0.55;
      } else {
        // Default: Neo-Chongqing Rainy Cyber Night
        uniforms.uTopColor.value.setHex(0x050a18);
        uniforms.uMidColor.value.setHex(0x0e1d3b);
        uniforms.uHorizonColor.value.setHex(0x28183b);
        uniforms.uCityGlowA.value.setHex(0x00d9ff);
        uniforms.uCityGlowB.value.setHex(0xff2e6b);
        uniforms.uSunDir.value.set(0.38, 0.58, 0.45).normalize();
        uniforms.uSunColor.value.setHex(0x8ae0ff);
        uniforms.uSunStrength.value = 0.36;
        uniforms.uCloudOpacity.value = 0.78;
      }
    },
    update(time, camPos) {
      uniforms.uTime.value = time;
      mesh.position.copy(camPos);
    },
  };
}
