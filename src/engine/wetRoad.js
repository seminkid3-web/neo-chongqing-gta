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

          vec2 wetRippleOffset(vec2 wp, float t) {
            vec2 p = wp * 0.34;
            vec2 id = floor(p);
            vec2 gv = fract(p) - 0.5;
            float rnd = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453);
            float phase = fract(t * 0.65 + rnd);
            float dist = length(gv);
            float ring = sin((dist - phase * 0.42) * 24.0) * exp(-dist * 7.5) * (1.0 - phase);
            float mask = smoothstep(0.45, 0.1, dist);
            return normalize(gv + 0.0001) * ring * mask * 0.0042;
          }
          `
        )
        .replace(
          '#include <opaque_fragment>',
          /* glsl */ `
          if (uReflStrength > 0.01 && vReflClip.w > 0.01) {
            vec2 ruv = (vReflClip.xy / vReflClip.w) * 0.5 + 0.5;
            float distFade = 1.0 - smoothstep(40.0, 150.0, length(cameraPosition - vWetWorldPos));
            vec2 rip = (uRainRipples > 0.5 && distFade > 0.05) ? wetRippleOffset(vWetWorldPos.xz, uReflTime) * distFade : vec2(0.0);
            vec2 sampleUv = clamp(ruv + rip, 0.004, 0.996);

            // Soft-clamp reflection radiance so bright halos/lights never blow out the road
            vec3 rawRefl = texture2D(uReflTex, sampleUv).rgb;
            vec3 reflCol = rawRefl / (vec3(1.0) + rawRefl * 0.65);

            float puddle = clamp(1.0 - (roughnessFactor - 0.14) / 0.46, 0.0, 1.0);
            vec3 viewDirW = normalize(cameraPosition - vWetWorldPos);
            float fresnel = pow(1.0 - clamp(viewDirW.y, 0.0, 1.0), 2.5);
            float reflAmt = uReflStrength * (0.12 + puddle * 0.58) * (0.22 + fresnel * 0.78);
            outgoingLight = mix(outgoingLight, outgoingLight * 0.78 + reflCol * 0.62, clamp(reflAmt, 0.0, 0.58));
          }
          #include <opaque_fragment>
          `
        );
    };
    material.customProgramCacheKey = () => 'wet-road-planar-v3';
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
