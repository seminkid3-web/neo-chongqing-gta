import * as THREE from 'three';

/**
 * iPhone-Safe Real-Time Planar Wet-Road Mirror Reflection System.
 * Renders an upright mirrored pass at ~0.35x resolution (no MSAA, ultra-low VRAM),
 * excludes road meshes & blinding additive halos from the mirror pass, and
 * soft-clamps reflected radiance so wet asphalt never blows out into white blobs!
 */
export function createWetRoadReflection(renderer, scene, planeY = 0.02) {
  const mirrorCamera = new THREE.PerspectiveCamera();
  const rt = new THREE.WebGLRenderTarget(
    Math.max(128, Math.floor(window.innerWidth * 0.35)),
    Math.max(128, Math.floor(window.innerHeight * 0.35)),
    {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: true,
      stencilBuffer: false,
      samples: 0,
    }
  );

  let enabled = true;
  let rainActive = true;
  let ready = false;
  const hiddenMeshes = [];
  const reflMatrix = new THREE.Matrix4();
  const tmpDir = new THREE.Vector3();
  const tmpTarget = new THREE.Vector3();

  const uniforms = {
    uReflTex: { value: rt.texture },
    uReflMatrix: { value: reflMatrix },
    uReflStrength: { value: 0.56 },
    uReflTime: { value: 0 },
    uRainRipples: { value: 1.0 },
  };

  function registerRoadMesh(mesh) {
    if (mesh && !hiddenMeshes.includes(mesh)) hiddenMeshes.push(mesh);
  }

  function unregisterRoadMesh(mesh) {
    const idx = hiddenMeshes.indexOf(mesh);
    if (idx >= 0) hiddenMeshes.splice(idx, 1);
  }

  function registerReflectionHidden(mesh) {
    if (mesh && !hiddenMeshes.includes(mesh)) hiddenMeshes.push(mesh);
  }

  function resize(w, h) {
    const rw = Math.max(128, Math.floor(w * 0.35));
    const rh = Math.max(128, Math.floor(h * 0.35));
    rt.setSize(rw, rh);
  }

  function render(mainCamera, time) {
    uniforms.uReflTime.value = time;
    uniforms.uRainRipples.value = rainActive ? 1.0 : 0.0;
    if (!enabled || !ready) {
      uniforms.uReflStrength.value = 0.0;
      return;
    }
    uniforms.uReflStrength.value = rainActive ? 0.54 : 0.32;

    // Build exact mirrored camera across y = planeY with upright +Y vector
    mirrorCamera.fov = mainCamera.fov;
    mirrorCamera.aspect = mainCamera.aspect;
    mirrorCamera.near = mainCamera.near;
    mirrorCamera.far = mainCamera.far;
    mirrorCamera.position.set(
      mainCamera.position.x,
      2 * planeY - mainCamera.position.y,
      mainCamera.position.z
    );
    mainCamera.getWorldDirection(tmpDir);
    tmpDir.y = -tmpDir.y;
    tmpTarget.copy(mirrorCamera.position).add(tmpDir);
    mirrorCamera.up.set(0, 1, 0);
    mirrorCamera.lookAt(tmpTarget);
    mirrorCamera.updateMatrixWorld();
    mirrorCamera.updateProjectionMatrix();

    reflMatrix.multiplyMatrices(mirrorCamera.projectionMatrix, mirrorCamera.matrixWorldInverse);

    // Temporarily hide road surfaces & glare sprites during mirror pass
    const prevTarget = renderer.getRenderTarget();
    const prevShadowAuto = renderer.shadowMap.autoUpdate;
    const prevVis = hiddenMeshes.map((m) => m.visible);
    renderer.shadowMap.autoUpdate = false;
    for (const m of hiddenMeshes) m.visible = false;

    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(scene, mirrorCamera);

    for (let i = 0; i < hiddenMeshes.length; i++) hiddenMeshes[i].visible = prevVis[i];
    renderer.shadowMap.autoUpdate = prevShadowAuto;
    renderer.setRenderTarget(prevTarget);
  }

  /**
   * Patches a MeshStandardMaterial to blend real-time planar mirror reflections
   * masked by puddle roughness, grazing Fresnel angle, soft-clamped highlights,
   * and raindrop ripple distortion.
   */
  function applyWetReflectionShader(material) {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uReflTex = uniforms.uReflTex;
      shader.uniforms.uReflMatrix = uniforms.uReflMatrix;
      shader.uniforms.uReflStrength = uniforms.uReflStrength;
      shader.uniforms.uReflTime = uniforms.uReflTime;
      shader.uniforms.uRainRipples = uniforms.uRainRipples;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          uniform mat4 uReflMatrix;
          varying vec4 vReflClip;
          varying vec3 vWetWorldPos;
          `
        )
        .replace(
          '#include <worldpos_vertex>',
          /* glsl */ `
          #include <worldpos_vertex>
          vec4 wetWp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wetWp = instanceMatrix * wetWp;
          #endif
          wetWp = modelMatrix * wetWp;
          vWetWorldPos = wetWp.xyz;
          vReflClip = uReflMatrix * wetWp;
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          uniform sampler2D uReflTex;
          uniform float uReflStrength;
          uniform float uReflTime;
          uniform float uRainRipples;
          varying vec4 vReflClip;
          varying vec3 vWetWorldPos;

          vec3 wetRippleLayer(vec2 wp, float t, float scale, float speed) {
            vec2 p = wp * scale;
            vec2 id = floor(p);
            vec2 gv = fract(p) - 0.5;
            float rnd = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
            float phase = fract(t * speed + rnd);
            float dist = length(gv);
            float wavePos = phase * 0.38;
            float env = exp(-abs(dist - wavePos) * 26.0) * exp(-dist * 5.2) * (1.0 - phase);
            float ring = sin((dist - wavePos) * 42.0) * env;
            float mask = smoothstep(0.42, 0.06, dist);
            vec2 dir = normalize(gv + 0.0001) * ring * mask;
            float spark = max(0.0, ring) * mask * (1.0 - phase);
            return vec3(dir, spark);
          }

          vec3 wetRippleOffset(vec2 wp, float t) {
            vec3 r1 = wetRippleLayer(wp, t, 0.92, 1.18);
            vec3 r2 = wetRippleLayer(wp + vec2(3.7, 9.1), t, 0.55, 0.72);
            return vec3((r1.xy * 0.0026 + r2.xy * 0.0032), (r1.z * 0.55 + r2.z * 0.45));
          }
          `
        )
        .replace(
          '#include <opaque_fragment>',
          /* glsl */ `
          if (uReflStrength > 0.01 && vReflClip.w > 0.01) {
            vec2 ruv = (vReflClip.xy / vReflClip.w) * 0.5 + 0.5;
            float distFade = 1.0 - smoothstep(34.0, 125.0, length(cameraPosition - vWetWorldPos));
            vec3 rip = (uRainRipples > 0.5 && distFade > 0.04) ? wetRippleOffset(vWetWorldPos.xz, uReflTime) * distFade : vec3(0.0);
            vec2 sampleUv = clamp(ruv + rip.xy, 0.004, 0.996);

            // Soft-clamp reflection radiance so bright halos/lights never blow out the road
            vec3 rawRefl = texture2D(uReflTex, sampleUv).rgb;
            vec3 reflCol = rawRefl / (vec3(1.0) + rawRefl * 0.58);

            // Sharper puddle contrast: dark dry tire lanes vs crisp neon-mirroring puddles
            float puddle = smoothstep(0.56, 0.16, roughnessFactor);
            vec3 viewDirW = normalize(cameraPosition - vWetWorldPos);
            float fresnel = pow(1.0 - clamp(viewDirW.y, 0.0, 1.0), 2.8);
            float reflAmt = uReflStrength * (0.06 + puddle * 0.68) * (0.18 + fresnel * 0.82);
            vec3 dryDarkened = outgoingLight * mix(0.88, 0.62, puddle);
            vec3 rippleGlint = vec3(0.62, 0.84, 1.0) * rip.z * puddle * 0.065;
            outgoingLight = mix(dryDarkened, dryDarkened * 0.68 + reflCol * 0.72, clamp(reflAmt, 0.0, 0.64)) + rippleGlint;
          }
          #include <opaque_fragment>
          `
        );
    };
    material.customProgramCacheKey = () => 'wet-road-planar-v5';
    material.needsUpdate = true;
  }

  return {
    uniforms,
    registerRoadMesh,
    unregisterRoadMesh,
    registerReflectionHidden,
    applyWetReflectionShader,
    render,
    resize,
    markReady() { ready = true; },
    setEnabled(val) { enabled = !!val; },
    isEnabled: () => enabled,
    setRainActive(val) { rainActive = !!val; },
    dispose() { rt.dispose(); },
  };
}
