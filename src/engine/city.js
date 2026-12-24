import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const BLOCK_SIZE = 54;
export const ROAD_WIDTH = 22;
export const CELL_STRIDE = BLOCK_SIZE + ROAD_WIDTH; // 76m per deterministic city chunk
export const SIDEWALK_HEIGHT = 0.22;
export const WORLD_CHUNKS_HALF = 12; // 24x24 = 576 blocks (1,824m x 1,824m = 3.33 km²!)
export const WORLD_HALF = WORLD_CHUNKS_HALF * CELL_STRIDE; // 912m radius
export const ACTIVE_CHUNK_RADIUS = 2; // 5x5 = 25 active chunks (~380m live window) for iPhone 60FPS!

/**
 * Maps any world position (x, z) inside the 1.82 km megacity to one of 6 rich Cyberpunk-China districts.
 */
export function getDistrictName(x, z) {
  const gx = Math.floor((x + CELL_STRIDE * 0.5) / CELL_STRIDE);
  const gz = Math.floor((z + CELL_STRIDE * 0.5) / CELL_STRIDE);
  if (Math.abs(gx) >= 5 || Math.abs(gz) >= 5) return { zh: '賽博高架區', ko: '사이버 외곽 고속지구', id: 'expressway' };
  if (gx >= -1 && gx <= 0 && gz >= -1 && gz <= 0) return { zh: '霓虹廣場', ko: '네온 광장', id: 'plaza' };
  if (gx >= 1 && gz <= 0) return { zh: '天際金融區', ko: '스카이 금융구', id: 'financial' };
  if (gx <= 0 && gz >= 1) return { zh: '九龍夜市', ko: '구룡 야시장', id: 'kowloon' };
  if (gx <= -2 && gz <= 0) return { zh: '洪崖舊城', ko: '홍야 구시가지', id: 'hongya' };
  return { zh: '量子碼頭', ko: '양자 부두', id: 'dock' };
}

function hashSeed(cx, cz, salt = 882089) {
  let h = (cx * 374761393 + cz * 668265263 + salt * 1442695041) | 0;
  h = ((h ^ (h >> 13)) * 1274126177) | 0;
  let s = Math.abs(h ^ (h >> 16)) % 2147483647;
  if (s <= 0) s += 1234567;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeBoxPart(x, y, z, sx, sy, sz, uvTileX = 1, uvTileY = 1, colorHex = null) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  if (uvTileX !== 1 || uvTileY !== 1) {
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * uvTileX, uv.getY(i) * uvTileY);
  }
  g.translate(x, y, z);
  const nonIdx = g.toNonIndexed();
  g.dispose();
  if (colorHex !== null) {
    const col = new THREE.Color(colorHex);
    const count = nonIdx.attributes.position.count;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b;
    }
    nonIdx.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  }
  return nonIdx;
}

function safeMerge(list) {
  if (!list || list.length === 0) return null;
  const merged = mergeGeometries(list, false);
  for (const g of list) g.dispose();
  return merged;
}

/**
 * Extracts merged static geometry templates from CC0 prop GLBs once at startup
 * so every streamed chunk builds ultra-fast with minimal draw calls and clean disposal!
 */
function preparePropTemplate(gltf, scale = 1.0, matTuning = {}) {
  if (!gltf || !gltf.scene) return null;
  const root = gltf.scene;
  root.updateMatrixWorld(true);
  const parts = [];
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry) return;
    const geo = obj.geometry.clone();
    geo.applyMatrix4(obj.matrixWorld);
    geo.scale(scale, scale, scale);
    const mat = obj.material.clone();
    if (matTuning.roughness !== undefined) mat.roughness = matTuning.roughness;
    if (matTuning.metalness !== undefined) mat.metalness = matTuning.metalness;
    mat.envMapIntensity = matTuning.envMapIntensity ?? 0.55;
    parts.push({ geo, mat });
  });
  return parts.length ? parts : null;
}

/**
 * GTA-Style Deterministic Chunk-Streamed Neo-Chongqing Megacity (1.82 km x 1.82 km):
 * Streams a 5x5 live window of 76m x 76m city blocks seamlessly around the player,
 * disposing far chunk geometries & Rapier colliders cleanly so iPhone Safari stays
 * locked at 60 FPS across an enormous 6-district open world!
 */
export function buildCity(scene, { roadTex, interTex, sidewalkTex, facadeSets, storefrontSets, storefrontTex, billboards, props, sprites, wetRoad, physics }) {
  const cityGroup = new THREE.Group();
  scene.add(cityGroup);

  const emissiveMaterials = [];
  const globalAnimated = [];

  // ---- Shared Seamless Wet Road, Sidewalk & Building Materials ----
  const roadMatNS = new THREE.MeshStandardMaterial({
    map: roadTex.map,
    roughnessMap: roadTex.roughnessMap,
    normalMap: roadTex.normalMap,
    normalScale: new THREE.Vector2(0.14, 0.14),
    roughness: 0.85,
    metalness: 0.14,
    envMapIntensity: 0.32,
  });

  const roadTexEW = {
    map: roadTex.map.clone(),
    roughnessMap: roadTex.roughnessMap.clone(),
    normalMap: roadTex.normalMap.clone(),
  };
  for (const t of [roadTexEW.map, roadTexEW.roughnessMap, roadTexEW.normalMap]) {
    t.needsUpdate = true;
    t.rotation = Math.PI * 0.5;
    t.center.set(0.5, 0.5);
  }
  const roadMatEW = new THREE.MeshStandardMaterial({
    map: roadTexEW.map,
    roughnessMap: roadTexEW.roughnessMap,
    normalMap: roadTexEW.normalMap,
    normalScale: new THREE.Vector2(0.14, 0.14),
    roughness: 0.85,
    metalness: 0.14,
    envMapIntensity: 0.32,
  });

  const interMat = new THREE.MeshStandardMaterial({
    map: interTex.map,
    roughnessMap: interTex.roughnessMap,
    normalMap: interTex.normalMap,
    normalScale: new THREE.Vector2(0.14, 0.14),
    roughness: 0.85,
    metalness: 0.14,
    envMapIntensity: 0.32,
  });

  if (wetRoad) {
    wetRoad.applyWetReflectionShader(roadMatNS);
    wetRoad.applyWetReflectionShader(roadMatEW);
    wetRoad.applyWetReflectionShader(interMat);
  }

  const sidewalkMat = new THREE.MeshStandardMaterial({
    map: sidewalkTex.map,
    roughnessMap: sidewalkTex.roughnessMap,
    normalMap: sidewalkTex.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.82,
    metalness: 0.08,
    envMapIntensity: 0.45,
  });

  const trimSteelMat = new THREE.MeshStandardMaterial({
    color: 0x18202c,
    roughness: 0.48,
    metalness: 0.55,
    envMapIntensity: 0.48,
  });

  const neonVertMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const lanternMat = new THREE.MeshBasicMaterial({ color: 0xff3b2f });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2244 });
  const rampMat = new THREE.MeshStandardMaterial({ color: 0x1e2634, metalness: 0.58, roughness: 0.36 });
  const chevMat = new THREE.MeshBasicMaterial({ color: 0xffc94d });

  // ---- GPU Parallax Interior Mapping (0 extra tris, 0 extra draw calls!) ----
  function applyInteriorMappingShader(material) {
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          varying vec3 vIntWorldPos;
          varying vec3 vIntWorldNorm;
          `
        )
        .replace(
          '#include <worldpos_vertex>',
          /* glsl */ `
          #include <worldpos_vertex>
          vec4 intWp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            intWp = instanceMatrix * intWp;
          #endif
          intWp = modelMatrix * intWp;
          vIntWorldPos = intWp.xyz;
          vIntWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          varying vec3 vIntWorldPos;
          varying vec3 vIntWorldNorm;

          float intHash(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }
          `
        )
        .replace(
          '#include <emissivemap_fragment>',
          /* glsl */ `
          #include <emissivemap_fragment>
          vec3 nAbs = abs(vIntWorldNorm);
          if (nAbs.y < 0.45) {
            vec3 viewW = normalize(vIntWorldPos - cameraPosition);
            float useX = step(0.5, nAbs.x);
            float horizCoord = mix(vIntWorldPos.x, vIntWorldPos.z, useX);
            float normalSign = mix(sign(vIntWorldNorm.z + 0.0001), sign(vIntWorldNorm.x + 0.0001), useX);
            float uView = mix(viewW.x, viewW.z, useX) * normalSign;
            float dView = mix(viewW.z, viewW.x, useX) * normalSign;

            vec2 roomSize = vec2(4.2, 3.6);
            vec2 roomId = floor(vec2(horizCoord, vIntWorldPos.y) / roomSize);
            vec2 fUv = fract(vec2(horizCoord, vIntWorldPos.y) / roomSize);
            float rnd = intHash(vec3(roomId, floor((useX > 0.5 ? vIntWorldPos.x : vIntWorldPos.z) * 0.12)));

            // Intersect interior room box (back wall at depth = 1.0, floor/ceil at 0/1, side walls at 0/1)
            float invD = 1.0 / (abs(dView) + 0.25);
            vec2 wallDist = mix(1.0 - fUv, fUv, step(vec2(0.0), vec2(-uView, -viewW.y)));
            float tX = wallDist.x / (abs(uView) + 0.001);
            float tY = wallDist.y / (abs(viewW.y) + 0.001);
            float tBack = 0.88 * invD;
            float tMin = min(tBack, min(tX, tY));
            float isBack = step(tBack - 0.02, tMin);
            float isFloorCeil = step(tY - 0.01, tMin) * (1.0 - isBack);

            // Mask parallax interior strictly to lit window panes + subtle floor-slab occlusion
            float winMask = smoothstep(0.08, 0.38, max(totalEmissiveRadiance.r, max(totalEmissiveRadiance.g, totalEmissiveRadiance.b)));
            float slabAO = smoothstep(0.0, 0.12, fUv.y) * smoothstep(1.0, 0.88, fUv.y);
            vec3 roomCol = rnd < 0.48
              ? vec3(1.0, 0.72, 0.36)   // warm tungsten office/apt
              : (rnd < 0.80 ? vec3(0.18, 0.84, 1.0) : vec3(0.96, 0.24, 0.58)); // cyber cyan / magenta
            float roomLit = smoothstep(0.22, 0.28, rnd) * (0.28 + isBack * 0.72 + isFloorCeil * 0.22);
            vec3 interior = roomCol * roomLit * slabAO * 0.62;

            // Grazing glass Fresnel glint
            float fDist = length(cameraPosition - vIntWorldPos);
            float fade = 1.0 - smoothstep(140.0, 290.0, fDist);
            float glassF = pow(1.0 - clamp(abs(dot(normalize(vIntWorldNorm), -viewW)), 0.0, 1.0), 3.2);
            totalEmissiveRadiance += (interior * winMask + vec3(0.14, 0.28, 0.46) * glassF * (0.35 + winMask * 0.65)) * fade;
          }
          `
        );
    };
    material.customProgramCacheKey = () => 'facade-interior-v1';
    material.needsUpdate = true;
  }

  const facadeMaterials = facadeSets.map((set) => {
    const m = new THREE.MeshStandardMaterial({
      color: set.tint || 0xc4d0dc,
      map: set.map,
      emissiveMap: set.emissiveMap,
      normalMap: set.normalMap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.92,
      roughness: 0.65,
      metalness: 0.18,
      envMapIntensity: 0.42,
    });
    applyInteriorMappingShader(m);
    emissiveMaterials.push(m);
    return m;
  });

  const sfSources = storefrontSets && storefrontSets.length > 0 ? storefrontSets : [storefrontTex];
  const storefrontMaterials = sfSources.map((sf) => {
    const m = new THREE.MeshStandardMaterial({
      map: sf.map,
      emissiveMap: sf.emissiveMap,
      normalMap: sf.normalMap,
      normalScale: new THREE.Vector2(0.6, 0.6),
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.98,
      roughness: 0.52,
      metalness: 0.18,
      envMapIntensity: 0.45,
    });
    emissiveMaterials.push(m);
    return m;
  });

  const billboardMats = billboards.map((bb) => {
    const m = new THREE.MeshStandardMaterial({
      map: bb.map,
      emissiveMap: bb.emissiveMap,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.9,
      roughness: 0.3,
      metalness: 0.12,
      side: THREE.DoubleSide,
    });
    emissiveMaterials.push(m);
    return m;
  });

  // Shared Volumetric Streetlamp Fog Cone Geometry & Additive Materials (inner 3x3 LOD only)
  const lampConeGeo = new THREE.CylinderGeometry(0.18, 2.9, 8.5, 8, 1, true);
  const lampConeCyanMat = new THREE.MeshBasicMaterial({
    color: 0x8ef4ff,
    map: sprites?.lightCone || null,
    transparent: true,
    opacity: 0.065,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const lampConeAmberMat = new THREE.MeshBasicMaterial({
    color: 0xffc682,
    map: sprites?.lightCone || null,
    transparent: true,
    opacity: 0.065,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // Shared static geometries reused across every chunk (zero re-allocation!)
  const interGeo = new THREE.PlaneGeometry(ROAD_WIDTH, ROAD_WIDTH).rotateX(-Math.PI * 0.5);
  const segGeoNS = new THREE.PlaneGeometry(ROAD_WIDTH, BLOCK_SIZE).rotateX(-Math.PI * 0.5);
  const segGeoEW = new THREE.PlaneGeometry(BLOCK_SIZE, ROAD_WIDTH).rotateX(-Math.PI * 0.5);
  const slabGeo = new THREE.BoxGeometry(BLOCK_SIZE, SIDEWALK_HEIGHT, BLOCK_SIZE);
  const lanternGeo = new THREE.SphereGeometry(0.45, 7, 5);
  const fallbackCyl = new THREE.CylinderGeometry(0.32, 0.32, 1.05, 8);
  const fallbackRed = new THREE.MeshStandardMaterial({ color: 0xcc2233, roughness: 0.4, metalness: 0.65 });

  // Prepared 3D prop templates
  const propTemplates = {
    trafficLight: preparePropTemplate(props?.trafficLight, 2.8, { roughness: 0.4, metalness: 0.65 }),
    foodStall: preparePropTemplate(props?.foodStall, 1.45, { roughness: 0.48, metalness: 0.3 }),
    bench: preparePropTemplate(props?.bench, 1.5, { roughness: 0.6, metalness: 0.25 }),
    trashcan: preparePropTemplate(props?.trashcan, 1.5, { roughness: 0.45, metalness: 0.55 }),
  };

  // Infinite dark under-ground plane following player
  const baseGround = new THREE.Mesh(
    new THREE.PlaneGeometry(2400, 2400),
    new THREE.MeshStandardMaterial({ color: 0x070a10, roughness: 0.55, metalness: 0.15 })
  );
  baseGround.rotation.x = -Math.PI * 0.5;
  baseGround.position.y = -0.06;
  baseGround.receiveShadow = true;
  cityGroup.add(baseGround);
  if (wetRoad) wetRoad.registerRoadMesh(baseGround);

  // Endless Glowing Horizon Megacity Skyline Ring (follows player smoothly around fog rim!)
  const skylineRing = new THREE.Group();
  const skyGeo = new THREE.BoxGeometry(1, 1, 1);
  const skyMat = new THREE.MeshStandardMaterial({ color: 0x090e1c, roughness: 0.82, metalness: 0.22 });
  skyMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSkyLocalPos;\nvarying vec3 vSkyWorldPos;')
      .replace(
        '#include <worldpos_vertex>',
        /* glsl */ `
        #include <worldpos_vertex>
        vSkyLocalPos = position;
        vec4 swp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          swp = instanceMatrix * swp;
        #endif
        vSkyWorldPos = (modelMatrix * swp).xyz;
        `
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSkyLocalPos;\nvarying vec3 vSkyWorldPos;')
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        float floorBand = step(0.55, fract(vSkyWorldPos.y * 0.11));
        float colBand = step(0.42, fract((vSkyWorldPos.x + vSkyWorldPos.z) * 0.085));
        float seed = fract(sin(dot(floor(vec2(vSkyWorldPos.x * 0.06, vSkyWorldPos.y * 0.09)), vec2(12.9898, 78.233))) * 43758.5453);
        float lit = step(0.62, seed) * floorBand * colBand;
        vec3 winCol = seed > 0.86 ? vec3(0.0, 0.78, 1.0) : (seed > 0.76 ? vec3(1.0, 0.22, 0.48) : vec3(1.0, 0.74, 0.36));
        float roofPip = smoothstep(0.46, 0.495, vSkyLocalPos.y) * smoothstep(0.18, 0.02, length(vSkyLocalPos.xz));
        totalEmissiveRadiance += winCol * lit * 0.55 + vec3(1.0, 0.15, 0.22) * roofPip * 1.4;
        `
      );
  };
  skyMat.customProgramCacheKey = () => 'horizon-skyline-v1';

  const skyMesh = new THREE.InstancedMesh(skyGeo, skyMat, 64);
  const sRng = hashSeed(77, 99, 111);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const d = 290 + sRng() * 115;
    const sw = 28 + sRng() * 46;
    const sh = 75 + sRng() * 170;
    dummy.position.set(Math.cos(a) * d, sh * 0.5, Math.sin(a) * d);
    dummy.scale.set(sw, sh, sw * (0.7 + sRng() * 0.6));
    dummy.rotation.set(0, sRng() * Math.PI, 0);
    dummy.updateMatrix();
    skyMesh.setMatrixAt(i, dummy.matrix);
  }
  skyMesh.instanceMatrix.needsUpdate = true;
  skylineRing.add(skyMesh);
  cityGroup.add(skylineRing);

  // Central Monorail spanning across the city + Landmark arches near center
  buildMonorail(cityGroup, globalAnimated);
  buildNeonArch(cityGroup, 0, -28, 0xff2e63, 0x00f0ff);
  buildNeonArch(cityGroup, 0, 46, 0x00f0ff, 0xffc94d);
  buildNeonArch(cityGroup, 76, -12, 0xff47c2, 0x00ffaa);

  // Fixed Hero Landmarks (Neon Plaza at (-1,-1) -> (-38,-38), Primary Garage at (0,0) -> (38,38), Armory at (-1,0) -> (-38, 20))
  const garagePos = new THREE.Vector3(38, 0, 38);
  const armoryPos = new THREE.Vector3(-38, 0, 20);
  const eaveGlowColors = [0xff2e63, 0x00f0ff, 0xffc94d, 0xff47c2, 0x00ffaa];

  // Dynamic Active Chunk Registry (key -> chunk record)
  const activeChunks = new Map();
  const pendingChunkQueue = [];
  let lastPlayerCx = 99999;
  let lastPlayerCz = 99999;

  // Live flattened active arrays (rebuilt cleanly whenever chunks stream in/out!)
  let colliders = [];
  let buildingRects = [];
  let ramps = [];
  let destructibles = [];
  let steamVents = [];
  let vendorSpots = [];
  let roadCenters = [];
  for (let i = -WORLD_CHUNKS_HALF; i <= WORLD_CHUNKS_HALF; i++) roadCenters.push(i * CELL_STRIDE);

  function rebuildActiveLists() {
    colliders = [];
    buildingRects = [];
    ramps = [];
    destructibles = [];
    steamVents = [];
    vendorSpots = [];
    for (const ch of activeChunks.values()) {
      for (const c of ch.colliders) colliders.push(c);
      for (const b of ch.buildingRects) buildingRects.push(b);
      for (const r of ch.ramps) ramps.push(r);
      for (const d of ch.destructibles) destructibles.push(d);
      for (const s of ch.steamVents) steamVents.push(s);
      for (const vs of ch.vendorSpots) vendorSpots.push(vs);
    }
    cityApi.colliders = colliders;
    cityApi.buildingRects = buildingRects;
    cityApi.ramps = ramps;
    cityApi.destructibles = destructibles;
    cityApi.steamVents = steamVents;
    cityApi.vendorSpots = vendorSpots;
  }

  function addInstancedToChunk(group, template, transforms, ownGeos) {
    if (!template || !transforms.length) return;
    for (const part of template) {
      const im = new THREE.InstancedMesh(part.geo, part.mat, transforms.length);
      im.receiveShadow = true;
      im.castShadow = false;
      for (let i = 0; i < transforms.length; i++) {
        const t = transforms[i];
        dummy.position.set(t.x, t.y, t.z);
        dummy.rotation.set(0, t.ry || 0, 0);
        dummy.scale.setScalar(t.s || 1);
        dummy.updateMatrix();
        im.setMatrixAt(i, dummy.matrix);
      }
      im.instanceMatrix.needsUpdate = true;
      group.add(im);
      void ownGeos;
    }
  }

  function buildChunk(cxIdx, czIdx) {
    const key = `${cxIdx},${czIdx}`;
    if (activeChunks.has(key)) return;

    const rng = hashSeed(cxIdx, czIdx);
    const group = new THREE.Group();
    const ownGeos = [];
    const chColliders = [];
    const chBuildings = [];
    const chRamps = [];
    const chDestructibles = [];
    const chSteam = [];
    const chVendors = [];
    const chAnimated = [];
    const chRoadMeshes = [];

    // Block center is shifted by +38 so road lines run cleanly on multiples of 76m (0, ±76, ±152...)!
    const bx = cxIdx * CELL_STRIDE + CELL_STRIDE * 0.5;
    const bz = czIdx * CELL_STRIDE + CELL_STRIDE * 0.5;
    const roadX = cxIdx * CELL_STRIDE;
    const roadZ = czIdx * CELL_STRIDE;
    const district = getDistrictName(bx, bz);

    // 1. Seamless Wet Road Segments & Intersection belonging to this chunk
    const interM = new THREE.Mesh(interGeo, interMat);
    interM.position.set(roadX, 0.015, roadZ);
    interM.receiveShadow = true;
    const segNS = new THREE.Mesh(segGeoNS, roadMatNS);
    segNS.position.set(roadX, 0.015, bz);
    segNS.receiveShadow = true;
    const segEW = new THREE.Mesh(segGeoEW, roadMatEW);
    segEW.position.set(bx, 0.015, roadZ);
    segEW.receiveShadow = true;
    group.add(interM, segNS, segEW);
    chRoadMeshes.push(interM, segNS, segEW);
    if (wetRoad) {
      wetRoad.registerRoadMesh(interM);
      wetRoad.registerRoadMesh(segNS);
      wetRoad.registerRoadMesh(segEW);
    }

    // 2. Sidewalk Slab
    const slab = new THREE.Mesh(slabGeo, sidewalkMat);
    slab.position.set(bx, SIDEWALK_HEIGHT * 0.5, bz);
    slab.receiveShadow = true;
    group.add(slab);

    // Per-chunk merged geometry buckets (lean draw calls!)
    const facadeBuckets = facadeSets.map(() => []);
    const sfBuckets = storefrontMaterials.map(() => []);
    const trimBucket = [];
    const neonBucket = [];
    const bbBuckets = billboards.map(() => []);
    const lanternPos = [];
    const trafficLights = [];
    const foodStalls = [];
    const benches = [];
    const trashcans = [];

    // Raised curb steel trim & neon district accent
    const curbOff = BLOCK_SIZE * 0.5 - 0.14;
    trimBucket.push(
      makeBoxPart(bx, SIDEWALK_HEIGHT * 0.52, bz - curbOff, BLOCK_SIZE, SIDEWALK_HEIGHT + 0.03, 0.28),
      makeBoxPart(bx, SIDEWALK_HEIGHT * 0.52, bz + curbOff, BLOCK_SIZE, SIDEWALK_HEIGHT + 0.03, 0.28),
      makeBoxPart(bx - curbOff, SIDEWALK_HEIGHT * 0.52, bz, 0.28, SIDEWALK_HEIGHT + 0.03, BLOCK_SIZE),
      makeBoxPart(bx + curbOff, SIDEWALK_HEIGHT * 0.52, bz, 0.28, SIDEWALK_HEIGHT + 0.03, BLOCK_SIZE)
    );
    const curbColor =
      district.id === 'plaza' ? 0x00e5ff :
      district.id === 'kowloon' ? 0xff3b6b :
      district.id === 'financial' ? 0x52bfff :
      district.id === 'hongya' ? 0xff8c42 :
      district.id === 'expressway' ? 0xb388ff : 0x00e69a;
    neonBucket.push(
      makeBoxPart(bx, 0.18, bz - curbOff - 0.02, BLOCK_SIZE - 14, 0.04, 0.08, 1, 1, curbColor),
      makeBoxPart(bx, 0.18, bz + curbOff + 0.02, BLOCK_SIZE - 14, 0.04, 0.08, 1, 1, curbColor),
      makeBoxPart(bx - curbOff - 0.02, 0.18, bz, 0.08, 0.04, BLOCK_SIZE - 14, 1, 1, curbColor),
      makeBoxPart(bx + curbOff + 0.02, 0.18, bz, 0.08, 0.04, BLOCK_SIZE - 14, 1, 1, curbColor)
    );

    // Street lamps on opposite corners
    const lpOff = BLOCK_SIZE * 0.5 - 1.4;
    for (const [lx, lz, dx, dz, col] of [
      [bx - lpOff, bz - lpOff, -1, -1, 0xaef6ff],
      [bx + lpOff, bz + lpOff, 1, 1, 0xffc682],
    ]) {
      trimBucket.push(
        makeBoxPart(lx, 4.4, lz, 0.2, 8.8, 0.2),
        makeBoxPart(lx + dx * 1.1, 8.75, lz + dz * 1.1, 2.4, 0.14, 0.2)
      );
      neonBucket.push(makeBoxPart(lx + dx * 1.9, 8.6, lz + dz * 1.1, 0.85, 0.12, 0.34, 1, 1, col));
    }

    // 3D Traffic light at chunk intersection
    if ((cxIdx + czIdx) % 2 === 0) {
      trafficLights.push({ x: roadX + ROAD_WIDTH * 0.5 + 1.0, y: SIDEWALK_HEIGHT, z: roadZ + ROAD_WIDTH * 0.5 + 1.0, ry: Math.PI });
      chSteam.push({ x: roadX + 6.5, z: roadZ + 9.2 });
    }

    // Benches, trashcans & interactive Night-Market Food Stalls
    const edge = BLOCK_SIZE * 0.5 - 2.3;
    benches.push({ x: bx - 7, y: SIDEWALK_HEIGHT, z: bz + edge, ry: Math.PI });
    trashcans.push({ x: bx - 10.5, y: SIDEWALK_HEIGHT, z: bz + edge, ry: 0 });
    if (district.id === 'kowloon' || district.id === 'hongya' || district.id === 'plaza') {
      const fx = bx + edge - 0.5, fz = bz + 2;
      foodStalls.push({ x: fx, y: SIDEWALK_HEIGHT, z: fz, ry: -Math.PI * 0.5 });
      chVendors.push({ x: fx - 1.2, z: fz, name: district.id === 'hongya' ? '홍야 훠궈 노점' : '충칭 샤오미엔 노점' });
    }

    if ((district.id === 'kowloon' || district.id === 'hongya') && (cxIdx + czIdx) % 2 === 0) {
      for (let li = -2; li <= 2; li++) {
        lanternPos.push({ x: bx + li * 5.4, y: 6.4 - Math.abs(li) * 0.12, z: bz + BLOCK_SIZE * 0.5 - 0.8 });
      }
    }

    // Stunt Jump Ramps scattered in dock / expressway + iconic central ramp!
    if ((cxIdx === 0 && czIdx === -1) || ((district.id === 'dock' || district.id === 'expressway') && rng() < 0.22)) {
      const rSpec = { cx: roadX, cz: roadZ - 32, dirX: 0, dirZ: -1, width: 7.5, length: 14, height: 3.1 };
      const rg = new THREE.Group();
      rg.position.set(rSpec.cx, 0, rSpec.cz);
      const slopeLen = Math.hypot(rSpec.length, rSpec.height);
      const angle = Math.atan2(rSpec.height, rSpec.length);
      const slabGeoR = new THREE.BoxGeometry(rSpec.width, 0.35, slopeLen);
      const railGeoR = new THREE.BoxGeometry(0.2, 0.45, slopeLen);
      ownGeos.push(slabGeoR, railGeoR);
      const slabR = new THREE.Mesh(slabGeoR, rampMat);
      slabR.position.set(0, rSpec.height * 0.5, 0); slabR.rotation.x = -angle; slabR.receiveShadow = true;
      rg.add(slabR);
      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(railGeoR, chevMat);
        rail.position.set(s * (rSpec.width * 0.5 - 0.1), rSpec.height * 0.5 + 0.18, 0);
        rail.rotation.x = -angle;
        rg.add(rail);
      }
      group.add(rg);
      chRamps.push(rSpec);
    }

    // Explosive Red Barrel / Cone destructibles at chunk corners
    const barrelProto = props?.barrel?.scene;
    const coneProto = props?.cone?.scene;
    if ((cxIdx + czIdx) % 2 === 0) {
      const bxD = roadX + ROAD_WIDTH * 0.5 + 1.35;
      const bzD = roadZ + ROAD_WIDTH * 0.5 + 1.35;
      const explosive = Math.abs(cxIdx + czIdx) % 4 === 0 || district.id === 'dock';
      let mesh;
      if (explosive && barrelProto) { mesh = barrelProto.clone(true); mesh.scale.setScalar(1.45); }
      else if (!explosive && coneProto) { mesh = coneProto.clone(true); mesh.scale.setScalar(1.6); }
      else { mesh = new THREE.Mesh(fallbackCyl, fallbackRed); }
      const homeY = (explosive && barrelProto) || (!explosive && coneProto) ? SIDEWALK_HEIGHT : SIDEWALK_HEIGHT + 0.52;
      mesh.position.set(bxD, homeY, bzD);
      group.add(mesh);
      chDestructibles.push({
        mesh, x: bxD, z: bzD, homeX: bxD, homeY, homeZ: bzD,
        vx: 0, vy: 0, vz: 0, rotVel: 0, explosive, hp: explosive ? 25 : 10, knocked: false, respawnTimer: 0,
      });
    }

    // Special Landmark Blocks vs Procedural District Architecture
    const isPlaza = cxIdx === -1 && czIdx === -1;
    const isPrimaryGarage = cxIdx === 0 && czIdx === 0;
    const isSatelliteGarage = !isPrimaryGarage && Math.abs(cxIdx) % 5 === 3 && Math.abs(czIdx) % 5 === 3;
    const isArmory = cxIdx === -1 && czIdx === 0;

    if (isPlaza) {
      buildNeonPlaza(group, bx, bz, chColliders, chBuildings, chAnimated, sprites, wetRoad, ownGeos);
    } else if (isPrimaryGarage || isSatelliteGarage) {
      buildCyberGarage(group, bx, bz, chColliders, chBuildings, chAnimated, billboardMats[1], ownGeos);
    } else {
      const isMegatower = !isArmory && (rng() < 0.34 || (district.id === 'financial' && rng() < 0.62));
      const lots = isMegatower
        ? [{ ox: 0, oz: 0, w: 34 + rng() * 6, d: 34 + rng() * 6 }]
        : isArmory
        ? [
            { ox: -10.5, oz: 10.5, w: 18, d: 18 },
            { ox:  10.5, oz: 10.5, w: 18, d: 18 },
          ]
        : [
            { ox: -10.5, oz: -10.5, w: 17 + rng() * 2, d: 17 + rng() * 2 },
            { ox:  10.5, oz: -10.5, w: 17 + rng() * 2, d: 17 + rng() * 2 },
            { ox: -10.5, oz:  10.5, w: 17 + rng() * 2, d: 17 + rng() * 2 },
            { ox:  10.5, oz:  10.5, w: 17 + rng() * 2, d: 17 + rng() * 2 },
          ];

      if (isArmory) {
        buildCyberArmory(group, armoryPos.x, armoryPos.z, chColliders, chBuildings, chAnimated, billboardMats[2], ownGeos);
      }

      for (let li = 0; li < lots.length; li++) {
        const lot = lots[li];
        const px = bx + lot.ox;
        const pz = bz + lot.oz;
        let h;
        if (district.id === 'financial') h = isMegatower ? 80 + rng() * 58 : 40 + rng() * 34;
        else if (district.id === 'plaza') h = isMegatower ? 58 + rng() * 42 : 28 + rng() * 28;
        else if (district.id === 'kowloon' || district.id === 'hongya') h = isMegatower ? 46 + rng() * 24 : 22 + rng() * 24;
        else if (district.id === 'dock') h = isMegatower ? 26 + rng() * 18 : 14 + rng() * 16;
        else h = isMegatower ? 48 + rng() * 36 : 24 + rng() * 26;

        let fIdx;
        if (district.id === 'financial') fIdx = rng() < 0.75 ? (rng() < 0.5 ? 0 : 2) : 4;
        else if (district.id === 'kowloon' || district.id === 'hongya') fIdx = rng() < 0.78 ? (rng() < 0.55 ? 1 : 3) : 5;
        else fIdx = Math.floor(rng() * facadeSets.length);

        const sfIdx = isArmory ? 2 : (Math.abs(cxIdx + czIdx) + li) % sfBuckets.length;
        const sfH = 6.2;
        const uvW = Math.max(1, Math.round(lot.w / 18));
        sfBuckets[sfIdx].push(makeBoxPart(px, SIDEWALK_HEIGHT + sfH * 0.5, pz, lot.w + 0.16, sfH, lot.d + 0.16, uvW, 1));
        const canopyCol = eaveGlowColors[(Math.abs(cxIdx * 3 + czIdx * 5) + li) % eaveGlowColors.length];
        // Cantilevered steel awning + glowing underside neon strip
        trimBucket.push(makeBoxPart(px, SIDEWALK_HEIGHT + sfH + 0.18, pz, lot.w + 2.2, 0.26, lot.d + 2.2));
        neonBucket.push(makeBoxPart(px, SIDEWALK_HEIGHT + sfH + 0.02, pz, lot.w + 1.85, 0.06, lot.d + 1.85, 1, 1, canopyCol));

        const bodyH = h - sfH;
        const uTile = Math.max(1, Math.round(lot.w / 22));
        const vTile = Math.max(1, Math.round(bodyH / 32));
        facadeBuckets[fIdx].push(makeBoxPart(px, SIDEWALK_HEIGHT + sfH + bodyH * 0.5, pz, lot.w, bodyH, lot.d, uTile, vTile));

        // Vertical corner steel pilasters framing taller facades
        if (h > 32) {
          const pOffX = lot.w * 0.5 + 0.12;
          const pOffZ = lot.d * 0.5 + 0.12;
          const pY = SIDEWALK_HEIGHT + sfH + bodyH * 0.5;
          trimBucket.push(
            makeBoxPart(px - pOffX, pY, pz - pOffZ, 0.55, bodyH, 0.55),
            makeBoxPart(px + pOffX, pY, pz - pOffZ, 0.55, bodyH, 0.55),
            makeBoxPart(px - pOffX, pY, pz + pOffZ, 0.55, bodyH, 0.55),
            makeBoxPart(px + pOffX, pY, pz + pOffZ, 0.55, bodyH, 0.55)
          );
        }

        let topY = SIDEWALK_HEIGHT + h;
        const roofRimW = lot.w + 1.1;
        const roofRimD = lot.d + 1.1;
        if (h > 36) {
          const tierH = 10 + rng() * 14;
          facadeBuckets[fIdx].push(makeBoxPart(px, topY + tierH * 0.5, pz, lot.w * 0.72, tierH, lot.d * 0.72, 1, 1));
          trimBucket.push(makeBoxPart(px, topY + 0.4, pz, roofRimW, 0.72, roofRimD));
          neonBucket.push(makeBoxPart(px, topY + 0.12, pz, lot.w + 1.25, 0.16, lot.d + 1.25, 1, 1, eaveGlowColors[Math.floor(rng() * eaveGlowColors.length)]));
          topY += tierH;
        }
        // Rooftop parapet rim + twin HVAC chillers
        trimBucket.push(
          makeBoxPart(px, topY + 0.45, pz - (h > 36 ? lot.d * 0.36 : lot.d * 0.5), h > 36 ? lot.w * 0.74 : lot.w + 0.3, 0.9, 0.45),
          makeBoxPart(px, topY + 0.45, pz + (h > 36 ? lot.d * 0.36 : lot.d * 0.5), h > 36 ? lot.w * 0.74 : lot.w + 0.3, 0.9, 0.45),
          makeBoxPart(px - lot.w * 0.18, topY + 0.9, pz + lot.d * 0.12, 2.2, 1.8, 1.6),
          makeBoxPart(px + lot.w * 0.16, topY + 0.75, pz - lot.d * 0.14, 1.8, 1.5, 1.4)
        );
        if (rng() < 0.55) {
          const ph = 3.2 + rng() * 4.2;
          trimBucket.push(makeBoxPart(px, topY + ph * 0.5, pz, lot.w * 0.36, ph, lot.d * 0.36));
          topY += ph;
        }
        // Tall spire antenna + glowing crimson aviation beacon on megatowers
        if (h > 44) {
          const spH = 8 + rng() * 11;
          trimBucket.push(makeBoxPart(px, topY + spH * 0.5, pz, 0.34, spH, 0.34));
          neonBucket.push(makeBoxPart(px, topY + spH + 0.35, pz, 0.75, 0.75, 0.75, 1, 1, 0xff2244));
          topY += spH;
        }

        const rect = { minX: px - lot.w * 0.5, maxX: px + lot.w * 0.5, minZ: pz - lot.d * 0.5, maxZ: pz + lot.d * 0.5, maxY: topY, accent: facadeSets[fIdx].accent };
        chColliders.push(rect);
        chBuildings.push(rect);

        if (rng() < 0.78) {
          const bIdx = Math.floor(rng() * billboards.length);
          const bb = billboards[bIdx];
          const sw = Math.min(lot.w * 0.82, 14.5);
          const sh = sw / bb.ratio;
          const sy = 10 + rng() * Math.min(Math.max(4, h - 14), 22);
          const faceDir = Math.floor(rng() * 4);
          const pg = new THREE.PlaneGeometry(sw, sh);
          if (faceDir === 0) pg.translate(px, sy, pz + lot.d * 0.5 + 0.32);
          else if (faceDir === 1) { pg.rotateY(Math.PI); pg.translate(px, sy, pz - lot.d * 0.5 - 0.32); }
          else if (faceDir === 2) { pg.rotateY(Math.PI * 0.5); pg.translate(px + lot.w * 0.5 + 0.32, sy, pz); }
          else { pg.rotateY(-Math.PI * 0.5); pg.translate(px - lot.w * 0.5 - 0.32, sy, pz); }
          bbBuckets[bIdx].push(pg.toNonIndexed());
          pg.dispose();
        }

        // Protruding 3D Vertical Chongqing Neon Sign Lightbox
        if (rng() < 0.68) {
          const vsH = 5.2 + rng() * 4.0;
          const vsW = 1.4;
          const vsY = 7.4 + rng() * Math.min(Math.max(3, h - 10), 14);
          const side = Math.floor(rng() * 4);
          const vCol = eaveGlowColors[Math.floor(rng() * eaveGlowColors.length)];
          const reach = vsW * 0.5 + 0.9;
          let sx = px, sz = pz, bw = 0.22, bd = vsW, bxOff = 0, bzOff = 0;
          if (side === 0) { sz = pz + lot.d * 0.5 + reach; bzOff = -reach * 0.5; }
          else if (side === 1) { sz = pz - lot.d * 0.5 - reach; bzOff = reach * 0.5; }
          else if (side === 2) { sx = px + lot.w * 0.5 + reach; bw = vsW; bd = 0.22; bxOff = -reach * 0.5; }
          else { sx = px - lot.w * 0.5 - reach; bw = vsW; bd = 0.22; bxOff = reach * 0.5; }
          trimBucket.push(
            makeBoxPart(sx + bxOff, vsY + vsH * 0.3, sz + bzOff, Math.max(0.18, Math.abs(bxOff) * 2), 0.14, Math.max(0.18, Math.abs(bzOff) * 2)),
            makeBoxPart(sx, vsY, sz, bw + 0.08, vsH + 0.16, bd + 0.08)
          );
          neonBucket.push(makeBoxPart(sx, vsY, sz, bw + 0.14, vsH - 0.25, bd + 0.14, 1, 1, vCol));
        }
      }
    }

    // Finalize merged static chunk meshes (low draw call count!)
    facadeBuckets.forEach((parts, idx) => {
      const geo = safeMerge(parts);
      if (!geo) return;
      ownGeos.push(geo);
      const m = new THREE.Mesh(geo, facadeMaterials[idx]);
      m.receiveShadow = true;
      group.add(m);
    });
    sfBuckets.forEach((parts, idx) => {
      const geo = safeMerge(parts);
      if (!geo) return;
      ownGeos.push(geo);
      const m = new THREE.Mesh(geo, storefrontMaterials[idx]);
      m.receiveShadow = true;
      group.add(m);
    });
    const trimGeo = safeMerge(trimBucket);
    if (trimGeo) {
      ownGeos.push(trimGeo);
      const m = new THREE.Mesh(trimGeo, trimSteelMat);
      m.receiveShadow = true;
      group.add(m);
    }
    const neonGeo = safeMerge(neonBucket);
    if (neonGeo) {
      ownGeos.push(neonGeo);
      group.add(new THREE.Mesh(neonGeo, neonVertMat));
    }
    bbBuckets.forEach((parts, idx) => {
      const geo = safeMerge(parts);
      if (!geo) return;
      ownGeos.push(geo);
      group.add(new THREE.Mesh(geo, billboardMats[idx]));
    });

    const detailGroup = new THREE.Group();
    if (lanternPos.length > 0) {
      const lm = new THREE.InstancedMesh(lanternGeo, lanternMat, lanternPos.length);
      lanternPos.forEach((t, i) => {
        dummy.position.set(t.x, t.y, t.z); dummy.scale.set(0.85, 1.15, 0.85); dummy.rotation.set(0, 0, 0); dummy.updateMatrix();
        lm.setMatrixAt(i, dummy.matrix);
      });
      lm.instanceMatrix.needsUpdate = true;
      detailGroup.add(lm);
    }

    addInstancedToChunk(detailGroup, propTemplates.trafficLight, trafficLights, ownGeos);
    addInstancedToChunk(detailGroup, propTemplates.foodStall, foodStalls, ownGeos);
    addInstancedToChunk(detailGroup, propTemplates.bench, benches, ownGeos);
    addInstancedToChunk(detailGroup, propTemplates.trashcan, trashcans, ownGeos);

    // Volumetric fog light cones under the chunk's 2 corner streetlamps (inner 3x3 LOD only!)
    const coneSpecs = [
      [bx - lpOff - 1.9, 4.35, bz - lpOff - 1.1, lampConeCyanMat],
      [bx + lpOff + 1.9, 4.35, bz + lpOff + 1.1, lampConeAmberMat],
    ];
    for (const [cxL, cyL, czL, matL] of coneSpecs) {
      const lc = new THREE.Mesh(lampConeGeo, matL);
      lc.position.set(cxL, cyL, czL);
      detailGroup.add(lc);
      chRoadMeshes.push(lc);
      if (wetRoad) wetRoad.registerReflectionHidden(lc);
    }

    group.add(detailGroup);

    cityGroup.add(group);
    if (physics) physics.addChunkColliders(key, chColliders, chRamps);

    activeChunks.set(key, {
      key, cxIdx, czIdx, group, detailGroup, ownGeos,
      colliders: chColliders,
      buildingRects: chBuildings,
      ramps: chRamps,
      destructibles: chDestructibles,
      steamVents: chSteam,
      vendorSpots: chVendors,
      animated: chAnimated,
      roadMeshes: chRoadMeshes,
    });
  }

  function unloadChunk(key) {
    const ch = activeChunks.get(key);
    if (!ch) return;
    cityGroup.remove(ch.group);
    for (const g of ch.ownGeos) g.dispose();
    if (wetRoad && wetRoad.unregisterRoadMesh) {
      for (const m of ch.roadMeshes) wetRoad.unregisterRoadMesh(m);
    }
    if (physics) physics.removeChunkColliders(key);
    activeChunks.delete(key);
  }

  function updateStreaming(focusX, focusZ, immediate = false) {
    // Follow player seamlessly with horizon ground & distant skyline ring
    baseGround.position.set(focusX, -0.06, focusZ);
    skylineRing.position.set(focusX, 0, focusZ);

    const cx = Math.max(-WORLD_CHUNKS_HALF, Math.min(WORLD_CHUNKS_HALF - 1, Math.floor(focusX / CELL_STRIDE)));
    const cz = Math.max(-WORLD_CHUNKS_HALF, Math.min(WORLD_CHUNKS_HALF - 1, Math.floor(focusZ / CELL_STRIDE)));

    if (cx !== lastPlayerCx || cz !== lastPlayerCz) {
      lastPlayerCx = cx;
      lastPlayerCz = cz;

      // Unload out-of-range chunks cleanly
      let changed = false;
      for (const [k, ch] of activeChunks) {
        if (Math.abs(ch.cxIdx - cx) > ACTIVE_CHUNK_RADIUS || Math.abs(ch.czIdx - cz) > ACTIVE_CHUNK_RADIUS) {
          unloadChunk(k);
          changed = true;
        }
      }

      // Queue needed chunks sorted nearest-first
      pendingChunkQueue.length = 0;
      for (let dx = -ACTIVE_CHUNK_RADIUS; dx <= ACTIVE_CHUNK_RADIUS; dx++) {
        for (let dz = -ACTIVE_CHUNK_RADIUS; dz <= ACTIVE_CHUNK_RADIUS; dz++) {
          const nx = cx + dx;
          const nz = cz + dz;
          if (nx < -WORLD_CHUNKS_HALF || nx >= WORLD_CHUNKS_HALF || nz < -WORLD_CHUNKS_HALF || nz >= WORLD_CHUNKS_HALF) continue;
          const k = `${nx},${nz}`;
          if (!activeChunks.has(k)) {
            pendingChunkQueue.push({ nx, nz, distSq: dx * dx + dz * dz });
          }
        }
      }
      pendingChunkQueue.sort((a, b) => a.distSq - b.distSq);
      if (changed) rebuildActiveLists();
    }

    // Stream chunks (all at once on boot, or max 2 per frame during driving so 0 stutter!)
    if (pendingChunkQueue.length > 0) {
      const budget = immediate ? pendingChunkQueue.length : 2;
      for (let i = 0; i < budget && pendingChunkQueue.length > 0; i++) {
        const next = pendingChunkQueue.shift();
        buildChunk(next.nx, next.nz);
      }
      rebuildActiveLists();
    }

    // LOD: render fine street furniture only in inner 3x3 chunks around player (cuts draw calls & tris!)
    for (const ch of activeChunks.values()) {
      if (ch.detailGroup) {
        ch.detailGroup.visible = Math.abs(ch.cxIdx - cx) <= 1 && Math.abs(ch.czIdx - cz) <= 1;
      }
    }
  }

  const cityApi = {
    group: cityGroup,
    colliders,
    buildingRects,
    ramps,
    destructibles,
    steamVents,
    vendorSpots,
    roadCenters,
    garagePos,
    garageRadius: 11,
    armoryPos,
    armoryRadius: 7.5,
    emissiveMaterials,
    worldHalf: WORLD_HALF,
    getActiveChunkCount: () => activeChunks.size,
    updateStreaming,
    isNearAnyGarage(x, z) {
      for (const b of buildingRects) {
        if (b.isGarage && x > b.minX - 2 && x < b.maxX + 2 && z > b.minZ - 2 && z < b.maxZ + 2) return true;
      }
      return Math.hypot(x - garagePos.x, z - garagePos.z) < 11;
    },
    update(dt, time, focusX = 0, focusZ = 0) {
      updateStreaming(focusX, focusZ, false);
      for (const fn of globalAnimated) fn(time, dt);
      for (const ch of activeChunks.values()) {
        for (const fn of ch.animated) fn(time, dt);
      }
      for (const d of destructibles) {
        if (!d.knocked) continue;
        d.vy -= 22 * dt;
        d.mesh.position.x += d.vx * dt; d.mesh.position.y += d.vy * dt; d.mesh.position.z += d.vz * dt;
        d.mesh.rotation.x += d.rotVel * dt; d.mesh.rotation.z += d.rotVel * 0.7 * dt;
        if (d.mesh.position.y < 0.25) { d.mesh.position.y = 0.25; d.vy *= -0.35; d.vx *= 0.8; d.vz *= 0.8; d.rotVel *= 0.8; }
        d.respawnTimer -= dt;
        if (d.respawnTimer <= 0) {
          d.knocked = false;
          d.hp = d.explosive ? 25 : 10;
          d.mesh.visible = true;
          d.mesh.position.set(d.homeX, d.homeY, d.homeZ);
          d.mesh.rotation.set(0, 0, 0);
          d.vx = d.vy = d.vz = d.rotVel = 0;
        }
      }
    },
    getRandomRoadPointAround(cx = 0, cz = 0, minDist = 32, maxDist = 115) {
      const horiz = Math.random() < 0.5;
      const baseGridX = Math.round(cx / CELL_STRIDE);
      const baseGridZ = Math.round(cz / CELL_STRIDE);
      const off = (Math.floor(Math.random() * 3) - 1);
      const dist = minDist + Math.random() * (maxDist - minDist);
      const sign = Math.random() < 0.5 ? 1 : -1;
      if (horiz) {
        const rz = Math.max(-WORLD_HALF + 38, Math.min(WORLD_HALF - 38, (baseGridZ + off) * CELL_STRIDE));
        const rx = Math.max(-WORLD_HALF + 38, Math.min(WORLD_HALF - 38, cx + sign * dist));
        return { x: rx, z: rz, dirX: Math.random() < 0.5 ? 1 : -1, dirZ: 0 };
      }
      const rx = Math.max(-WORLD_HALF + 38, Math.min(WORLD_HALF - 38, (baseGridX + off) * CELL_STRIDE));
      const rz = Math.max(-WORLD_HALF + 38, Math.min(WORLD_HALF - 38, cz + sign * dist));
      return { x: rx, z: rz, dirX: 0, dirZ: Math.random() < 0.5 ? 1 : -1 };
    },
    getRandomRoadPoint() {
      return this.getRandomRoadPointAround(0, 0, 28, 125);
    },
  };

  if (physics) physics.addWorldBounds(WORLD_HALF);
  // Immediately populate initial 5x5 city around spawn!
  updateStreaming(0, 0, true);

  void beaconMat;
  return cityApi;
}

function buildNeonPlaza(parent, cx, cz, colliders, buildingRects, animatedObjects, sprites, wetRoad, ownGeos) {
  const g = new THREE.Group();
  g.position.set(cx, SIDEWALK_HEIGHT, cz);
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x141a24, roughness: 0.65, metalness: 0.35 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x101622, roughness: 0.32, metalness: 0.8 });

  const g1 = new THREE.CylinderGeometry(10.5, 11.4, 0.5, 24);
  const g2 = new THREE.CylinderGeometry(6.6, 7.4, 1.1, 18);
  const g3 = new THREE.CylinderGeometry(1.1, 2.2, 16.5, 6);
  const gFin = new THREE.BoxGeometry(0.42, 14.5, 3.2);
  const gStrip = new THREE.BoxGeometry(0.14, 13.8, 0.22);
  const gRing = new THREE.RingGeometry(7.9, 9.2, 36).rotateX(-Math.PI * 0.5);
  const gT1 = new THREE.TorusGeometry(5.2, 0.12, 8, 40);
  const gT2 = new THREE.TorusGeometry(6.6, 0.09, 8, 40);
  const gPyl = new THREE.BoxGeometry(1.1, 6.2, 1.1);
  const gBar = new THREE.BoxGeometry(1.18, 0.22, 1.18);
  ownGeos.push(g1, g2, g3, gFin, gStrip, gRing, gT1, gT2, gPyl, gBar);

  const step1 = new THREE.Mesh(g1, stoneMat); step1.position.y = 0.25; step1.receiveShadow = true; g.add(step1);
  const step2 = new THREE.Mesh(g2, stoneMat); step2.position.y = 0.8; g.add(step2);
  const core = new THREE.Mesh(g3, darkMetal); core.position.y = 9.5; g.add(core);
  for (let fi = 0; fi < 3; fi++) {
    const a = (fi / 3) * Math.PI * 2;
    const fin = new THREE.Mesh(gFin, darkMetal);
    fin.position.set(Math.sin(a) * 1.9, 8.6, Math.cos(a) * 1.9); fin.rotation.y = a; g.add(fin);
    const strip = new THREE.Mesh(gStrip, new THREE.MeshBasicMaterial({ color: fi === 0 ? 0xff2e63 : 0x00d8f5 }));
    strip.position.set(Math.sin(a) * 3.48, 8.6, Math.cos(a) * 3.48); strip.rotation.y = a; g.add(strip);
  }
  const ring = new THREE.Mesh(gRing, new THREE.MeshBasicMaterial({ color: 0x0088aa, side: THREE.DoubleSide }));
  ring.position.y = 0.54; g.add(ring);
  const t1 = new THREE.Mesh(gT1, new THREE.MeshBasicMaterial({ color: 0xff2e63 })); t1.position.y = 14.5; g.add(t1);
  const t2 = new THREE.Mesh(gT2, new THREE.MeshBasicMaterial({ color: 0x00d9ff })); t2.position.y = 14.5; g.add(t2);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprites.glow, color: 0x00b8e6, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.position.y = 14.5; halo.scale.set(9, 9, 1); g.add(halo);
  if (wetRoad) wetRoad.registerReflectionHidden(halo);

  const pylonMat = new THREE.MeshStandardMaterial({ color: 0x161c26, metalness: 0.78, roughness: 0.28 });
  const glowBarMat = new THREE.MeshBasicMaterial({ color: 0x48e0ff });
  for (const [px, pz] of [[-17, -17], [17, -17], [-17, 17], [17, 17]]) {
    const pylon = new THREE.Mesh(gPyl, pylonMat); pylon.position.set(px, 3.1, pz); g.add(pylon);
    const bar = new THREE.Mesh(gBar, glowBarMat); bar.position.set(px, 5.8, pz); g.add(bar);
  }
  parent.add(g);
  colliders.push({ minX: cx - 6.6, maxX: cx + 6.6, minZ: cz - 6.6, maxZ: cz + 6.6, maxY: 18 });
  buildingRects.push({ minX: cx - 6.6, maxX: cx + 6.6, minZ: cz - 6.6, maxZ: cz + 6.6, accent: '#00f0ff' });
  animatedObjects.push((time) => {
    t1.rotation.x = time * 0.55; t1.rotation.y = time * 0.35;
    t2.rotation.x = -time * 0.42; t2.rotation.z = time * 0.48;
  });
}

function buildCyberGarage(parent, cx, cz, colliders, buildingRects, animatedObjects, signMat, ownGeos) {
  const g = new THREE.Group();
  g.position.set(cx, SIDEWALK_HEIGHT, cz);
  const gPad = new THREE.PlaneGeometry(24, 24).rotateX(-Math.PI * 0.5);
  const gRoof = new THREE.BoxGeometry(24, 1.4, 22);
  const gTrim = new THREE.BoxGeometry(24.4, 0.3, 22.4);
  const gCol = new THREE.BoxGeometry(1.5, 8.2, 1.5);
  const gSign = new THREE.PlaneGeometry(14, 4.2);
  const gRing = new THREE.RingGeometry(5.5, 6.2, 28).rotateX(-Math.PI * 0.5);
  ownGeos.push(gPad, gRoof, gTrim, gCol, gSign, gRing);

  const pad = new THREE.Mesh(gPad, new THREE.MeshBasicMaterial({ color: 0x00ff99, transparent: true, opacity: 0.18, side: THREE.DoubleSide }));
  pad.position.y = 0.06; g.add(pad);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x101c1a, roughness: 0.38, metalness: 0.65 });
  const roof = new THREE.Mesh(gRoof, roofMat); roof.position.y = 8.4; g.add(roof);
  const trim = new THREE.Mesh(gTrim, new THREE.MeshBasicMaterial({ color: 0x00ffaa })); trim.position.y = 7.75; g.add(trim);
  for (const [px, pz] of [[-10.8, -9.8], [10.8, -9.8], [-10.8, 9.8], [10.8, 9.8]]) {
    const p = new THREE.Mesh(gCol, roofMat); p.position.set(px, 4.1, pz); g.add(p);
    colliders.push({ minX: cx + px - 0.85, maxX: cx + px + 0.85, minZ: cz + pz - 0.85, maxZ: cz + pz + 0.85, maxY: 9 });
  }
  const s1 = new THREE.Mesh(gSign, signMat); s1.position.set(0, 11.2, 10.6); g.add(s1);
  const s2 = new THREE.Mesh(gSign, signMat); s2.position.set(0, 11.2, -10.6); s2.rotation.y = Math.PI; g.add(s2);
  const beaconRing = new THREE.Mesh(gRing, new THREE.MeshBasicMaterial({ color: 0x38ff9c, side: THREE.DoubleSide }));
  beaconRing.position.y = 0.1; g.add(beaconRing);
  parent.add(g);
  buildingRects.push({ minX: cx - 12, maxX: cx + 12, minZ: cz - 11, maxZ: cz + 11, accent: '#00ffaa', isGarage: true });
  animatedObjects.push((time) => {
    const sc = 0.92 + Math.sin(time * 3.5) * 0.12;
    beaconRing.scale.set(sc, sc, 1);
  });
}

function buildCyberArmory(parent, ax, az, colliders, buildingRects, animatedObjects, signMat, ownGeos) {
  const g = new THREE.Group();
  g.position.set(ax, SIDEWALK_HEIGHT, az);
  const gPad = new THREE.PlaneGeometry(14, 10).rotateX(-Math.PI * 0.5);
  const gRoof = new THREE.BoxGeometry(16, 1.0, 10);
  const gTrim = new THREE.BoxGeometry(16.3, 0.26, 10.3);
  const gCol = new THREE.BoxGeometry(0.9, 6.0, 0.9);
  const gSign = new THREE.PlaneGeometry(11, 3.6);
  const gRing = new THREE.RingGeometry(3.4, 4.1, 28).rotateX(-Math.PI * 0.5);
  const gPil = new THREE.CylinderGeometry(0.18, 0.6, 10, 12, 1, true);
  ownGeos.push(gPad, gRoof, gTrim, gCol, gSign, gRing, gPil);

  const pad = new THREE.Mesh(gPad, new THREE.MeshBasicMaterial({ color: 0xffa62b, transparent: true, opacity: 0.2, side: THREE.DoubleSide }));
  pad.position.y = 0.06; g.add(pad);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x1d1614, roughness: 0.42, metalness: 0.65 });
  const roof = new THREE.Mesh(gRoof, roofMat); roof.position.set(0, 6.2, 0); g.add(roof);
  const trim = new THREE.Mesh(gTrim, new THREE.MeshBasicMaterial({ color: 0xffa62b })); trim.position.set(0, 5.7, 0); g.add(trim);
  for (const [px, pz] of [[-7.2, -4.2], [7.2, -4.2], [-7.2, 4.2], [7.2, 4.2]]) {
    const p = new THREE.Mesh(gCol, roofMat); p.position.set(px, 3.0, pz); g.add(p);
    colliders.push({ minX: ax + px - 0.55, maxX: ax + px + 0.55, minZ: az + pz - 0.55, maxZ: az + pz + 0.55, maxY: 6.5 });
  }
  const sign = new THREE.Mesh(gSign, signMat); sign.position.set(0, 8.6, 5.1); g.add(sign);
  const signB = new THREE.Mesh(gSign, signMat); signB.position.set(0, 8.6, -5.1); signB.rotation.y = Math.PI; g.add(signB);
  const beaconRing = new THREE.Mesh(gRing, new THREE.MeshBasicMaterial({ color: 0xffb703, side: THREE.DoubleSide }));
  beaconRing.position.y = 0.1; g.add(beaconRing);
  const pillar = new THREE.Mesh(gPil, new THREE.MeshBasicMaterial({ color: 0xffa62b, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
  pillar.position.y = 5.0; g.add(pillar);
  parent.add(g);
  buildingRects.push({ minX: ax - 8, maxX: ax + 8, minZ: az - 5, maxZ: az + 5, accent: '#ffb703', isArmory: true });
  animatedObjects.push((time) => {
    const sc = 0.92 + Math.sin(time * 4.2) * 0.14;
    beaconRing.scale.set(sc, sc, 1);
  });
}

function buildMonorail(parent, animatedObjects) {
  const trackZ = -76, trackY = 14.5;
  const g = new THREE.Group();
  const beamMat = new THREE.MeshStandardMaterial({ color: 0x1a2230, metalness: 0.72, roughness: 0.3 });
  const railGlow = new THREE.MeshBasicMaterial({ color: 0x00d9ff });
  const beam = new THREE.Mesh(new THREE.BoxGeometry(1200, 1.35, 3.1), beamMat);
  beam.position.set(0, trackY, trackZ); g.add(beam);
  for (const sz of [-1.62, 1.62]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(1200, 0.2, 0.12), railGlow);
    strip.position.set(0, trackY - 0.1, trackZ + sz); g.add(strip);
  }
  for (let ix = -7; ix <= 7; ix++) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.7, trackY, 1.7), beamMat);
    pier.position.set(ix * CELL_STRIDE + ROAD_WIDTH * 0.5 + 1.8, trackY * 0.5, trackZ); g.add(pier);
  }
  const train = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0xe6f1ff, metalness: 0.5, roughness: 0.16, clearcoat: 1.0 });
  const winMat = new THREE.MeshBasicMaterial({ color: 0x39f3ff });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2e63 });
  for (let c = 0; c < 4; c++) {
    const ox = (c - 1.5) * 14.2;
    const car = new THREE.Mesh(new THREE.BoxGeometry(13.2, 2.9, 3.0), bodyMat);
    car.position.set(ox, trackY + 2.0, trackZ); train.add(car);
    const win = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.85, 3.12), winMat);
    win.position.set(ox, trackY + 2.35, trackZ); train.add(win);
  }
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.55, 2.4), winMat); head.position.set(28.1, trackY + 1.75, trackZ); train.add(head);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.55, 2.4), tailMat); tail.position.set(-28.1, trackY + 1.75, trackZ); train.add(tail);
  g.add(train); parent.add(g);
  animatedObjects.push((time) => { train.position.x = ((time * 36) % 1100) - 550; });
}

function buildNeonArch(parent, x, z, colA, colB) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const matP = new THREE.MeshStandardMaterial({ color: 0x151b26, metalness: 0.78, roughness: 0.28 });
  const half = ROAD_WIDTH * 0.5 + 1.0;
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.85, 11.2, 0.85), matP);
    p.position.set(s * half, 5.6, 0); g.add(p);
  }
  const top = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 2.1, 1.1, 1.05), matP); top.position.set(0, 11.2, 0); g.add(top);
  const glow1 = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 1.5, 0.22, 1.16), new THREE.MeshBasicMaterial({ color: colA })); glow1.position.set(0, 11.5, 0); g.add(glow1);
  const glow2 = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 1.5, 0.22, 1.16), new THREE.MeshBasicMaterial({ color: colB })); glow2.position.set(0, 10.9, 0); g.add(glow2);
  parent.add(g);
}
