import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const BLOCK_SIZE = 54;
export const ROAD_WIDTH = 22;
export const CELL_STRIDE = BLOCK_SIZE + ROAD_WIDTH; // 76m
export const GRID_BLOCKS = 6;
export const ROAD_COUNT = GRID_BLOCKS + 1;
export const SIDEWALK_HEIGHT = 0.22;
export const WORLD_HALF = (GRID_BLOCKS * CELL_STRIDE + ROAD_WIDTH) * 0.5;

export function roadCenter(idx) {
  return (idx - GRID_BLOCKS * 0.5) * CELL_STRIDE;
}

export function blockCenter(idx) {
  return (idx - (GRID_BLOCKS - 1) * 0.5) * CELL_STRIDE;
}

export function getDistrictName(x, z) {
  if (x < 0 && z < 0) return { zh: '霓虹廣場', ko: '네온 광장' };
  if (x >= 0 && z < 0) return { zh: '天際金融區', ko: '스카이 금융구' };
  if (x < 0 && z >= 0) return { zh: '九龍夜市', ko: '구룡 야시장' };
  return { zh: '量子碼頭', ko: '양자 부두' };
}

function seededRand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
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
 * Extracts first mesh geometry & upgrades material from a CC0 prop GLB
 * so we can render dozens of real 3D street props in a SINGLE InstancedMesh draw call!
 */
function buildInstancedProp(gltf, transforms, scale = 1.0, matTuning = {}) {
  if (!gltf || !transforms.length) return null;
  const group = new THREE.Group();
  const root = gltf.scene;
  root.updateMatrixWorld(true);

  const subMeshes = [];
  root.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry) return;
    const geo = obj.geometry.clone();
    geo.applyMatrix4(obj.matrixWorld);
    const mat = obj.material.clone();
    if (matTuning.roughness !== undefined) mat.roughness = matTuning.roughness;
    if (matTuning.metalness !== undefined) mat.metalness = matTuning.metalness;
    if (matTuning.colorTint) mat.color.multiply(new THREE.Color(matTuning.colorTint));
    mat.envMapIntensity = matTuning.envMapIntensity ?? 0.65;
    subMeshes.push({ geo, mat });
  });

  const dummy = new THREE.Object3D();
  for (const { geo, mat } of subMeshes) {
    const im = new THREE.InstancedMesh(geo, mat, transforms.length);
    im.castShadow = !!matTuning.castShadow;
    im.receiveShadow = true;
    for (let i = 0; i < transforms.length; i++) {
      const t = transforms[i];
      dummy.position.set(t.x, t.y, t.z);
      dummy.rotation.set(0, t.ry || 0, 0);
      const s = (t.s || 1) * scale;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    group.add(im);
  }
  return group;
}

/**
 * Builds Neo-Chongqing using genuine Poly Haven photogrammetry PBR maps,
 * 3 distinct photorealistic Chongqing streetfront sets, Kowloon megablocks,
 * real instanced 3D street props (night-market food stalls, traffic lights,
 * benches, trashcans, explosive barrels, cones), Cyber Garage & Cyber Armory!
 */
export function buildCity(scene, { roadTex, interTex, sidewalkTex, facadeSets, storefrontSets, storefrontTex, billboards, props, sprites, wetRoad }) {
  const rng = seededRand(882089);
  const cityGroup = new THREE.Group();
  scene.add(cityGroup);

  const colliders = [];
  const buildingRects = [];
  const ramps = [];
  const destructibles = [];
  const animatedObjects = [];
  const emissiveMaterials = [];
  const steamVents = [];
  const roadCenters = [];
  for (let i = 0; i < ROAD_COUNT; i++) roadCenters.push(roadCenter(i));

  // ---- Seamless Photogrammetry Wet Road & Intersection Materials ----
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

  // Exact matching material parameters so intersections blend invisibly with straight roads!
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

  const baseGround = new THREE.Mesh(
    new THREE.PlaneGeometry(1600, 1600),
    new THREE.MeshStandardMaterial({ color: 0x070a10, roughness: 0.55, metalness: 0.15 })
  );
  baseGround.rotation.x = -Math.PI * 0.5;
  baseGround.position.y = -0.06;
  baseGround.receiveShadow = true;
  cityGroup.add(baseGround);
  if (wetRoad) wetRoad.registerRoadMesh(baseGround);

  // ---- Roads & Intersections ----
  const interGeo = new THREE.PlaneGeometry(ROAD_WIDTH, ROAD_WIDTH).rotateX(-Math.PI * 0.5);
  const interMesh = new THREE.InstancedMesh(interGeo, interMat, ROAD_COUNT * ROAD_COUNT);
  interMesh.receiveShadow = true;

  const segGeoNS = new THREE.PlaneGeometry(ROAD_WIDTH, BLOCK_SIZE).rotateX(-Math.PI * 0.5);
  const segMeshNS = new THREE.InstancedMesh(segGeoNS, roadMatNS, ROAD_COUNT * GRID_BLOCKS);
  segMeshNS.receiveShadow = true;

  const segGeoEW = new THREE.PlaneGeometry(BLOCK_SIZE, ROAD_WIDTH).rotateX(-Math.PI * 0.5);
  const segMeshEW = new THREE.InstancedMesh(segGeoEW, roadMatEW, ROAD_COUNT * GRID_BLOCKS);
  segMeshEW.receiveShadow = true;

  const dummy = new THREE.Object3D();
  let ii = 0, nsi = 0, ewi = 0;
  for (let ix = 0; ix < ROAD_COUNT; ix++) {
    const rx = roadCenter(ix);
    for (let iz = 0; iz < ROAD_COUNT; iz++) {
      dummy.position.set(rx, 0.015, roadCenter(iz));
      dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      interMesh.setMatrixAt(ii++, dummy.matrix);
    }
    for (let bz = 0; bz < GRID_BLOCKS; bz++) {
      dummy.position.set(rx, 0.015, blockCenter(bz));
      dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      segMeshNS.setMatrixAt(nsi++, dummy.matrix);
    }
  }
  for (let iz = 0; iz < ROAD_COUNT; iz++) {
    const rz = roadCenter(iz);
    for (let bx = 0; bx < GRID_BLOCKS; bx++) {
      dummy.position.set(blockCenter(bx), 0.015, rz);
      dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      segMeshEW.setMatrixAt(ewi++, dummy.matrix);
    }
  }
  interMesh.instanceMatrix.needsUpdate = true;
  segMeshNS.instanceMatrix.needsUpdate = true;
  segMeshEW.instanceMatrix.needsUpdate = true;
  cityGroup.add(interMesh, segMeshNS, segMeshEW);
  if (wetRoad) {
    wetRoad.registerRoadMesh(interMesh);
    wetRoad.registerRoadMesh(segMeshNS);
    wetRoad.registerRoadMesh(segMeshEW);
  }

  // ---- Photogrammetry Sidewalks ----
  const slabMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(BLOCK_SIZE, SIDEWALK_HEIGHT, BLOCK_SIZE), sidewalkMat, GRID_BLOCKS * GRID_BLOCKS);
  slabMesh.receiveShadow = true;
  let si = 0;
  for (let bx = 0; bx < GRID_BLOCKS; bx++) {
    for (let bz = 0; bz < GRID_BLOCKS; bz++) {
      dummy.position.set(blockCenter(bx), SIDEWALK_HEIGHT * 0.5, blockCenter(bz));
      dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      slabMesh.setMatrixAt(si++, dummy.matrix);
    }
  }
  slabMesh.instanceMatrix.needsUpdate = true;
  cityGroup.add(slabMesh);

  // ---- Photorealistic Facade, 3-Variant Storefront & Billboard Materials ----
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

  // Geometry merge buckets
  const facadeBuckets = facadeSets.map(() => []);
  const storefrontBuckets = storefrontMaterials.map(() => []);
  const trimBucket = [];
  const neonStripBucket = [];
  const bbBuckets = billboards.map(() => []);
  const lampPostParts = [];
  const lampHeadParts = [];
  const lanternTransforms = [];
  const guardrailParts = [];
  const spireBeaconTransforms = [];

  // 3D Street Prop instance transforms
  const foodStallTransforms = [];
  const trafficLightTransforms = [];
  const benchTransforms = [];
  const trashcanTransforms = [];

  const eaveGlowColors = [0xff2e63, 0x00f0ff, 0xffc94d, 0xff47c2, 0x00ffaa];
  const plazaBlock = { bx: 2, bz: 2 };
  const garageBlock = { bx: 3, bz: 3 };
  const armoryBlock = { bx: 2, bz: 3 }; // Kowloon Night Market Black-Market Armory!
  const garagePos = new THREE.Vector3(blockCenter(garageBlock.bx), 0, blockCenter(garageBlock.bz));
  const armoryPos = new THREE.Vector3(blockCenter(armoryBlock.bx), 0, blockCenter(armoryBlock.bz) - 18);

  for (let bx = 0; bx < GRID_BLOCKS; bx++) {
    for (let bz = 0; bz < GRID_BLOCKS; bz++) {
      const cx = blockCenter(bx);
      const cz = blockCenter(bz);
      const district = getDistrictName(cx, cz);

      // Raised dark steel curb edging + subtle district LED accent strip
      const curbOff = BLOCK_SIZE * 0.5 - 0.14;
      trimBucket.push(
        makeBoxPart(cx, SIDEWALK_HEIGHT * 0.52, cz - curbOff, BLOCK_SIZE, SIDEWALK_HEIGHT + 0.03, 0.28),
        makeBoxPart(cx, SIDEWALK_HEIGHT * 0.52, cz + curbOff, BLOCK_SIZE, SIDEWALK_HEIGHT + 0.03, 0.28),
        makeBoxPart(cx - curbOff, SIDEWALK_HEIGHT * 0.52, cz, 0.28, SIDEWALK_HEIGHT + 0.03, BLOCK_SIZE),
        makeBoxPart(cx + curbOff, SIDEWALK_HEIGHT * 0.52, cz, 0.28, SIDEWALK_HEIGHT + 0.03, BLOCK_SIZE)
      );

      const grOff = BLOCK_SIZE * 0.5 - 0.65;
      guardrailParts.push(
        makeBoxPart(cx, SIDEWALK_HEIGHT + 0.48, cz - grOff, 14, 0.08, 0.08),
        makeBoxPart(cx, SIDEWALK_HEIGHT + 0.48, cz + grOff, 14, 0.08, 0.08),
        makeBoxPart(cx - grOff, SIDEWALK_HEIGHT + 0.48, cz, 0.08, 0.08, 14),
        makeBoxPart(cx + grOff, SIDEWALK_HEIGHT + 0.48, cz, 0.08, 0.08, 14)
      );

      const curbColorHex =
        district.zh === '霓虹廣場' ? 0x00e5ff :
        district.zh === '九龍夜市' ? 0xff3b6b :
        district.zh === '天際金融區' ? 0x52bfff : 0x00e69a;
      neonStripBucket.push(
        makeBoxPart(cx, 0.18, cz - curbOff - 0.02, BLOCK_SIZE - 14, 0.04, 0.08, 1, 1, curbColorHex),
        makeBoxPart(cx, 0.18, cz + curbOff + 0.02, BLOCK_SIZE - 14, 0.04, 0.08, 1, 1, curbColorHex),
        makeBoxPart(cx - curbOff - 0.02, 0.18, cz, 0.08, 0.04, BLOCK_SIZE - 14, 1, 1, curbColorHex),
        makeBoxPart(cx + curbOff + 0.02, 0.18, cz, 0.08, 0.04, BLOCK_SIZE - 14, 1, 1, curbColorHex)
      );

      // Street lamps + real 3D benches, trashcans, and night-market food stalls on sidewalks!
      const lpOff = BLOCK_SIZE * 0.5 - 1.4;
      const corners = [
        [cx - lpOff, cz - lpOff, -1, -1],
        [cx + lpOff, cz - lpOff,  1, -1],
        [cx - lpOff, cz + lpOff, -1,  1],
        [cx + lpOff, cz + lpOff,  1,  1],
      ];
      for (let ci = 0; ci < corners.length; ci++) {
        if ((bx + bz + ci) % 2 !== 0) continue;
        const [lx, lz, dx, dz] = corners[ci];
        lampPostParts.push(makeBoxPart(lx, 4.4, lz, 0.2, 8.8, 0.2));
        lampPostParts.push(makeBoxPart(lx + dx * 1.1, 8.75, lz + dz * 1.1, Math.abs(dx) * 2.4, 0.14, 0.2));
        lampHeadParts.push(makeBoxPart(lx + dx * 1.9, 8.6, lz + dz * 1.1, 0.85, 0.12, 0.34, 1, 1, ci % 2 === 0 ? 0xaef6ff : 0xffc682));
      }

      // Real 3D Benches & Trashcans along central blocks
      if (bx >= 1 && bx <= 4 && bz >= 1 && bz <= 4) {
        const edge = BLOCK_SIZE * 0.5 - 2.3;
        benchTransforms.push(
          { x: cx - 7, y: SIDEWALK_HEIGHT, z: cz + edge, ry: Math.PI },
          { x: cx + 7, y: SIDEWALK_HEIGHT, z: cz - edge, ry: 0 }
        );
        trashcanTransforms.push(
          { x: cx - 10.5, y: SIDEWALK_HEIGHT, z: cz + edge, ry: 0 },
          { x: cx + 10.5, y: SIDEWALK_HEIGHT, z: cz - edge, ry: Math.PI }
        );
        // Night-market 3D food stalls along Kowloon & Plaza streets!
        if ((district.zh === '九龍夜市' || district.zh === '霓虹廣場') && !(bx === plazaBlock.bx && bz === plazaBlock.bz)) {
          foodStallTransforms.push(
            { x: cx + edge - 0.5, y: SIDEWALK_HEIGHT, z: cz + 2, ry: -Math.PI * 0.5 },
            { x: cx - edge + 0.5, y: SIDEWALK_HEIGHT, z: cz - 4, ry: Math.PI * 0.5 }
          );
        }
      }

      if (district.zh === '九龍夜市' && (bx + bz) % 2 === 0) {
        for (let li = -3; li <= 3; li++) {
          lanternTransforms.push({ x: cx + li * 4.5, y: 6.4 - Math.abs(li) * 0.12, z: cz + BLOCK_SIZE * 0.5 - 0.8 });
          lanternTransforms.push({ x: cx + li * 4.5, y: 6.4 - Math.abs(li) * 0.12, z: cz - BLOCK_SIZE * 0.5 + 0.8 });
        }
      }

      if (bx === plazaBlock.bx && bz === plazaBlock.bz) {
        buildNeonPlaza(cityGroup, cx, cz, colliders, buildingRects, animatedObjects, sprites, wetRoad);
        steamVents.push({ x: cx + 22, z: cz + 28 }, { x: cx - 22, z: cz + 28 });
        continue;
      }
      if (bx === garageBlock.bx && bz === garageBlock.bz) {
        buildCyberGarage(cityGroup, cx, cz, colliders, buildingRects, animatedObjects, billboardMats[1]);
        continue;
      }

      const isArmoryBlock = bx === armoryBlock.bx && bz === armoryBlock.bz;
      const isMegatower = !isArmoryBlock && (rng() < 0.32 || (district.zh === '天際金融區' && rng() < 0.58));
      const lots = isMegatower
        ? [{ ox: 0, oz: 0, w: 34 + rng() * 6, d: 34 + rng() * 6 }]
        : isArmoryBlock
        ? [
            { ox: -10.5, oz:  10.5, w: 18, d: 18 },
            { ox:  10.5, oz:  10.5, w: 18, d: 18 },
          ]
        : [
            { ox: -10.5, oz: -10.5, w: 17 + rng() * 2, d: 17 + rng() * 2 },
            { ox:  10.5, oz: -10.5, w: 17 + rng() * 2, d: 17 + rng() * 2 },
            { ox: -10.5, oz:  10.5, w: 17 + rng() * 2, d: 17 + rng() * 2 },
            { ox:  10.5, oz:  10.5, w: 17 + rng() * 2, d: 17 + rng() * 2 },
          ];

      if (isArmoryBlock) {
        buildCyberArmory(cityGroup, armoryPos.x, armoryPos.z, colliders, buildingRects, animatedObjects, billboardMats[2]);
      }

      for (let li = 0; li < lots.length; li++) {
        const lot = lots[li];
        const px = cx + lot.ox;
        const pz = cz + lot.oz;
        let h;
        if (district.zh === '天際金融區') h = isMegatower ? 72 + rng() * 54 : 36 + rng() * 34;
        else if (district.zh === '霓虹廣場') h = isMegatower ? 56 + rng() * 44 : 28 + rng() * 30;
        else if (district.zh === '九龍夜市') h = isMegatower ? 44 + rng() * 24 : 22 + rng() * 24;
        else h = isMegatower ? 40 + rng() * 28 : 20 + rng() * 22;

        let fIdx;
        if (district.zh === '天際金融區') fIdx = rng() < 0.72 ? (rng() < 0.5 ? 0 : 2) : 4;
        else if (district.zh === '九龍夜市') fIdx = rng() < 0.78 ? (rng() < 0.55 ? 1 : 3) : 5;
        else fIdx = Math.floor(rng() * facadeSets.length);

        // Varied 3-set ground-floor photorealistic Chongqing storefronts (0..6.2m)
        const sfIdx = isArmoryBlock
          ? 2
          : district.zh === '九龍夜市'
          ? (li + bx) % 2 === 0 ? 1 : 0
          : (bx + bz + li) % storefrontBuckets.length;
        const sfH = 6.2;
        const uvW = Math.max(1, Math.round(lot.w / 18));
        storefrontBuckets[sfIdx].push(makeBoxPart(px, SIDEWALK_HEIGHT + sfH * 0.5, pz, lot.w + 0.16, sfH, lot.d + 0.16, uvW, 1));
        trimBucket.push(makeBoxPart(px, SIDEWALK_HEIGHT + sfH + 0.25, pz, lot.w + 1.4, 0.45, lot.d + 1.4));

        // Upper photorealistic tower facade
        const bodyH = h - sfH;
        const uTile = Math.max(1, Math.round(lot.w / 22));
        const vTile = Math.max(1, Math.round(bodyH / 32));
        facadeBuckets[fIdx].push(makeBoxPart(px, SIDEWALK_HEIGHT + sfH + bodyH * 0.5, pz, lot.w, bodyH, lot.d, uTile, vTile));

        let topY = SIDEWALK_HEIGHT + h;
        if (h > 36) {
          const tierH = 10 + rng() * 14;
          const tw = lot.w * 0.72;
          const td = lot.d * 0.72;
          facadeBuckets[fIdx].push(makeBoxPart(px, topY + tierH * 0.5, pz, tw, tierH, td, 1, 1));
          trimBucket.push(makeBoxPart(px, topY + 0.4, pz, lot.w + 1.1, 0.72, lot.d + 1.1));
          const glowCol = eaveGlowColors[Math.floor(rng() * eaveGlowColors.length)];
          neonStripBucket.push(makeBoxPart(px, topY + 0.12, pz, lot.w + 1.25, 0.16, lot.d + 1.25, 1, 1, glowCol));
          topY += tierH;
        }
        if (rng() < 0.65) {
          const ph = 3.2 + rng() * 4.2;
          trimBucket.push(makeBoxPart(px, topY + ph * 0.5, pz, lot.w * 0.36, ph, lot.d * 0.36));
          topY += ph;
        }
        if (h > 48 && rng() < 0.55) {
          const spireH = 12 + rng() * 18;
          trimBucket.push(makeBoxPart(px, topY + spireH * 0.5, pz, 0.52, spireH, 0.52));
          spireBeaconTransforms.push({ x: px, y: topY + spireH + 0.35, z: pz });
        }

        const rect = { minX: px - lot.w * 0.5, maxX: px + lot.w * 0.5, minZ: pz - lot.d * 0.5, maxZ: pz + lot.d * 0.5, maxY: topY, accent: facadeSets[fIdx].accent };
        colliders.push(rect);
        buildingRects.push(rect);

        // Photorealistic Neon Billboards (flush + protruding vertical Chongqing lightboxes!)
        if (rng() < 0.82) {
          const bIdx = Math.floor(rng() * billboards.length);
          const bb = billboards[bIdx];
          const sw = Math.min(lot.w * 0.82, 14.5);
          const sh = sw / bb.ratio;
          const sy = 10 + rng() * Math.min(h - 14, 24);
          const faceDir = Math.floor(rng() * 4);
          const pg = new THREE.PlaneGeometry(sw, sh);
          if (faceDir === 0) pg.translate(px, sy, pz + lot.d * 0.5 + 0.32);
          else if (faceDir === 1) { pg.rotateY(Math.PI); pg.translate(px, sy, pz - lot.d * 0.5 - 0.32); }
          else if (faceDir === 2) { pg.rotateY(Math.PI * 0.5); pg.translate(px + lot.w * 0.5 + 0.32, sy, pz); }
          else { pg.rotateY(-Math.PI * 0.5); pg.translate(px - lot.w * 0.5 - 0.32, sy, pz); }
          bbBuckets[bIdx].push(pg.toNonIndexed());
          pg.dispose();
        }

        // Protruding 3D Vertical Chongqing Neon Sign Blades sticking out over sidewalks!
        if (rng() < 0.65) {
          const vsH = 5.4 + rng() * 4.2;
          const vsW = 1.45;
          const vsY = 7.5 + rng() * Math.min(14, h - 10);
          const side = Math.floor(rng() * 4);
          const vCol = eaveGlowColors[Math.floor(rng() * eaveGlowColors.length)];
          const reach = vsW * 0.5 + 0.9;
          let sx = px, sz = pz, bw = 0.22, bd = vsW, bxOff = 0, bzOff = 0;
          if (side === 0) { sz = pz + lot.d * 0.5 + reach; bzOff = -reach * 0.5; }
          else if (side === 1) { sz = pz - lot.d * 0.5 - reach; bzOff = reach * 0.5; }
          else if (side === 2) { sx = px + lot.w * 0.5 + reach; bw = vsW; bd = 0.22; bxOff = -reach * 0.5; }
          else { sx = px - lot.w * 0.5 - reach; bw = vsW; bd = 0.22; bxOff = reach * 0.5; }
          // Steel mounting bracket + glowing vertical lightbox blade (batched into existing merged meshes = 0 extra draw calls!)
          trimBucket.push(makeBoxPart(sx + bxOff, vsY + vsH * 0.3, sz + bzOff, Math.max(0.18, Math.abs(bxOff) * 2), 0.14, Math.max(0.18, Math.abs(bzOff) * 2)));
          trimBucket.push(makeBoxPart(sx, vsY, sz, bw + 0.08, vsH + 0.16, bd + 0.08));
          neonStripBucket.push(makeBoxPart(sx, vsY, sz, bw + 0.14, vsH - 0.25, bd + 0.14, 1, 1, vCol));
        }
      }
    }
  }

  // Real 3D Traffic Lights at Intersections
  for (let ix = 1; ix < ROAD_COUNT - 1; ix++) {
    for (let iz = 1; iz < ROAD_COUNT - 1; iz++) {
      const rx = roadCenter(ix);
      const rz = roadCenter(iz);
      if ((ix + iz) % 2 === 0) {
        trafficLightTransforms.push(
          { x: rx + ROAD_WIDTH * 0.5 + 1.0, y: SIDEWALK_HEIGHT, z: rz + ROAD_WIDTH * 0.5 + 1.0, ry: Math.PI },
          { x: rx - ROAD_WIDTH * 0.5 - 1.0, y: SIDEWALK_HEIGHT, z: rz - ROAD_WIDTH * 0.5 - 1.0, ry: 0 }
        );
      }
      if (Math.abs(rx) <= 76 && Math.abs(rz) <= 76) steamVents.push({ x: rx + 6.5, z: rz + 9.2 });
    }
  }

  // Finalize Merged Static Meshes
  facadeBuckets.forEach((parts, idx) => {
    const geo = safeMerge(parts);
    if (!geo) return;
    const mesh = new THREE.Mesh(geo, facadeMaterials[idx]);
    mesh.receiveShadow = true;
    cityGroup.add(mesh);
  });
  storefrontBuckets.forEach((parts, idx) => {
    const geo = safeMerge(parts);
    if (!geo) return;
    const m = new THREE.Mesh(geo, storefrontMaterials[idx]);
    m.receiveShadow = true;
    cityGroup.add(m);
  });
  const trimGeo = safeMerge([...trimBucket, ...lampPostParts, ...guardrailParts]);
  if (trimGeo) {
    const m = new THREE.Mesh(trimGeo, trimSteelMat);
    m.castShadow = true;
    m.receiveShadow = true;
    cityGroup.add(m);
  }
  const neonMerged = safeMerge([...neonStripBucket, ...lampHeadParts]);
  if (neonMerged) cityGroup.add(new THREE.Mesh(neonMerged, new THREE.MeshBasicMaterial({ vertexColors: true })));
  bbBuckets.forEach((parts, idx) => {
    const geo = safeMerge(parts);
    if (geo) cityGroup.add(new THREE.Mesh(geo, billboardMats[idx]));
  });

  // Mount Real Instanced 3D Street Props (zero shadow-pass bloat for iPhone Safari!)
  if (props) {
    const tl = buildInstancedProp(props.trafficLight, trafficLightTransforms, 2.8, { roughness: 0.4, metalness: 0.65, castShadow: false });
    if (tl) cityGroup.add(tl);
    const fs = buildInstancedProp(props.foodStall, foodStallTransforms, 1.45, { roughness: 0.48, metalness: 0.3, castShadow: false });
    if (fs) cityGroup.add(fs);
    const bn = buildInstancedProp(props.bench, benchTransforms, 1.5, { roughness: 0.6, metalness: 0.25, castShadow: false });
    if (bn) cityGroup.add(bn);
    const tc = buildInstancedProp(props.trashcan, trashcanTransforms, 1.5, { roughness: 0.45, metalness: 0.55, castShadow: false });
    if (tc) cityGroup.add(tc);
  }

  if (lanternTransforms.length > 0) {
    const lMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.46, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3b2f }), lanternTransforms.length);
    lanternTransforms.forEach((t, i) => {
      dummy.position.set(t.x, t.y, t.z); dummy.scale.set(0.85, 1.15, 0.85); dummy.rotation.set(0, 0, 0); dummy.updateMatrix();
      lMesh.setMatrixAt(i, dummy.matrix);
    });
    lMesh.instanceMatrix.needsUpdate = true;
    cityGroup.add(lMesh);
  }

  if (spireBeaconTransforms.length > 0) {
    const bMat = new THREE.MeshBasicMaterial({ color: 0xff2244 });
    const bMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.6, 6, 6), bMat, spireBeaconTransforms.length);
    spireBeaconTransforms.forEach((t, i) => {
      dummy.position.set(t.x, t.y, t.z); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      bMesh.setMatrixAt(i, dummy.matrix);
    });
    bMesh.instanceMatrix.needsUpdate = true;
    cityGroup.add(bMesh);
    animatedObjects.push((time) => {
      const p = Math.sin(time * 3.8) > 0.25 ? 1.0 : 0.14;
      bMat.color.setRGB(p, 0.08 * p, 0.16 * p);
    });
  }

  const skyGeo = new THREE.BoxGeometry(1, 1, 1);
  const skyMesh = new THREE.InstancedMesh(skyGeo, new THREE.MeshStandardMaterial({ color: 0x0b101b, roughness: 0.78, metalness: 0.25 }), 56);
  for (let i = 0; i < 56; i++) {
    const a = (i / 56) * Math.PI * 2;
    const d = 310 + rng() * 110;
    const sw = 28 + rng() * 44;
    const sh = 75 + rng() * 155;
    dummy.position.set(Math.cos(a) * d, sh * 0.5, Math.sin(a) * d);
    dummy.scale.set(sw, sh, sw * (0.7 + rng() * 0.6));
    dummy.rotation.set(0, rng() * Math.PI, 0);
    dummy.updateMatrix();
    skyMesh.setMatrixAt(i, dummy.matrix);
  }
  skyMesh.instanceMatrix.needsUpdate = true;
  cityGroup.add(skyMesh);

  buildMonorail(cityGroup, animatedObjects);
  buildNeonArch(cityGroup, 0, -28, 0xff2e63, 0x00f0ff);
  buildNeonArch(cityGroup, 0, 46, 0x00f0ff, 0xffc94d);
  buildNeonArch(cityGroup, 76, -12, 0xff47c2, 0x00ffaa);

  const rampSpecs = [
    { cx: 0, cz: -46, dirX: 0, dirZ: -1, width: 7.5, length: 14, height: 3.1 },
    { cx: 76, cz: 32, dirX: 0, dirZ: 1, width: 7.5, length: 14, height: 3.1 },
    { cx: -76, cz: 108, dirX: 0, dirZ: -1, width: 7.5, length: 14, height: 3.1 },
  ];
  const rampMat = new THREE.MeshStandardMaterial({ color: 0x1e2634, metalness: 0.58, roughness: 0.36 });
  const chevMat = new THREE.MeshBasicMaterial({ color: 0xffc94d });
  for (const r of rampSpecs) {
    const rg = new THREE.Group();
    rg.position.set(r.cx, 0, r.cz);
    rg.rotation.y = Math.atan2(r.dirX, r.dirZ);
    const slopeLen = Math.hypot(r.length, r.height);
    const angle = Math.atan2(r.height, r.length);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(r.width, 0.35, slopeLen), rampMat);
    slab.position.set(0, r.height * 0.5, 0);
    slab.rotation.x = -angle;
    slab.receiveShadow = true;
    rg.add(slab);
    for (const s of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.45, slopeLen), chevMat);
      rail.position.set(s * (r.width * 0.5 - 0.1), r.height * 0.5 + 0.18, 0);
      rail.rotation.x = -angle;
      rg.add(rail);
    }
    cityGroup.add(rg);
    ramps.push(r);
  }

  // Shootable / Rammable Real 3D Explosive Red Barrels & Traffic Cones on Street Corners!
  const barrelProto = props?.barrel?.scene;
  const coneProto = props?.cone?.scene;
  const fallbackCyl = new THREE.CylinderGeometry(0.32, 0.32, 1.05, 10);
  const fallbackRed = new THREE.MeshStandardMaterial({ color: 0xcc2233, roughness: 0.4, metalness: 0.65 });

  for (let ix = 1; ix < ROAD_COUNT - 1; ix++) {
    for (let iz = 1; iz < ROAD_COUNT - 1; iz++) {
      if ((ix + iz) % 2 !== 0) continue;
      const rx = roadCenter(ix), rz = roadCenter(iz);
      const spots = [
        { ox: ROAD_WIDTH * 0.5 + 1.35, oz: ROAD_WIDTH * 0.5 + 1.35, explosive: true },
        { ox: -ROAD_WIDTH * 0.5 - 1.35, oz: -ROAD_WIDTH * 0.5 - 1.35, explosive: false },
      ];
      for (const sp of spots) {
        let mesh;
        if (sp.explosive && barrelProto) {
          mesh = barrelProto.clone(true);
          mesh.scale.setScalar(1.45);
        } else if (!sp.explosive && coneProto) {
          mesh = coneProto.clone(true);
          mesh.scale.setScalar(1.6);
        } else {
          mesh = new THREE.Mesh(fallbackCyl, fallbackRed);
        }
        const homeY = sp.explosive && barrelProto ? SIDEWALK_HEIGHT : (!sp.explosive && coneProto ? SIDEWALK_HEIGHT : SIDEWALK_HEIGHT + 0.52);
        mesh.position.set(rx + sp.ox, homeY, rz + sp.oz);
        cityGroup.add(mesh);
        destructibles.push({
          mesh,
          x: rx + sp.ox,
          z: rz + sp.oz,
          homeX: rx + sp.ox,
          homeY,
          homeZ: rz + sp.oz,
          vx: 0,
          vy: 0,
          vz: 0,
          rotVel: 0,
          explosive: sp.explosive,
          hp: sp.explosive ? 25 : 10,
          knocked: false,
          respawnTimer: 0,
        });
      }
    }
  }

  return {
    group: cityGroup,
    colliders,
    buildingRects,
    ramps,
    destructibles,
    steamVents,
    roadCenters,
    garagePos,
    garageRadius: 11,
    armoryPos,
    armoryRadius: 7.5,
    emissiveMaterials,
    worldHalf: WORLD_HALF,
    update(dt, time) {
      for (const fn of animatedObjects) fn(time, dt);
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
    getRandomRoadPoint() {
      const horiz = Math.random() < 0.5;
      const rc = roadCenters[1 + Math.floor(Math.random() * (ROAD_COUNT - 2))];
      const pos = (Math.random() * 2 - 1) * (WORLD_HALF - 40);
      return horiz ? { x: pos, z: rc, dirX: Math.random() < 0.5 ? 1 : -1, dirZ: 0 }
                   : { x: rc, z: pos, dirX: 0, dirZ: Math.random() < 0.5 ? 1 : -1 };
    },
  };
}

/**
 * Architectural Neon Plaza Cyber-Tower Monument (replaces basic Sims-style octahedron
 * and hides subtle glow sprite from planar reflection pass to prevent road whiteout).
 */
function buildNeonPlaza(parent, cx, cz, colliders, buildingRects, animatedObjects, sprites, wetRoad) {
  const g = new THREE.Group();
  g.position.set(cx, SIDEWALK_HEIGHT, cz);
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x141a24, roughness: 0.65, metalness: 0.35 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x101622, roughness: 0.32, metalness: 0.8 });

  const step1 = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 11.4, 0.5, 24), stoneMat);
  step1.position.y = 0.25; step1.receiveShadow = true; g.add(step1);
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 7.4, 1.1, 18), stoneMat);
  step2.position.y = 0.8; step2.castShadow = true; g.add(step2);

  // Architectural 3-fin steel cyber obelisk core
  const core = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.2, 16.5, 6), darkMetal);
  core.position.y = 9.5; core.castShadow = true; g.add(core);
  for (let fi = 0; fi < 3; fi++) {
    const a = (fi / 3) * Math.PI * 2;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 14.5, 3.2), darkMetal);
    fin.position.set(Math.sin(a) * 1.9, 8.6, Math.cos(a) * 1.9);
    fin.rotation.y = a;
    g.add(fin);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 13.8, 0.22), new THREE.MeshBasicMaterial({ color: fi === 0 ? 0xff2e63 : 0x00d8f5 }));
    strip.position.set(Math.sin(a) * 3.48, 8.6, Math.cos(a) * 3.48);
    strip.rotation.y = a;
    g.add(strip);
  }

  const ring = new THREE.Mesh(new THREE.RingGeometry(7.9, 9.2, 36).rotateX(-Math.PI * 0.5), new THREE.MeshBasicMaterial({ color: 0x0088aa, side: THREE.DoubleSide }));
  ring.position.y = 0.54; g.add(ring);

  const t1 = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.12, 8, 48), new THREE.MeshBasicMaterial({ color: 0xff2e63 }));
  t1.position.y = 14.5; g.add(t1);
  const t2 = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.09, 8, 48), new THREE.MeshBasicMaterial({ color: 0x00d9ff }));
  t2.position.y = 14.5; g.add(t2);

  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprites.glow, color: 0x00b8e6, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.position.y = 14.5; halo.scale.set(9, 9, 1); g.add(halo);
  if (wetRoad) wetRoad.registerReflectionHidden(halo);

  const pylonMat = new THREE.MeshStandardMaterial({ color: 0x161c26, metalness: 0.78, roughness: 0.28 });
  const glowBarMat = new THREE.MeshBasicMaterial({ color: 0x48e0ff });
  for (const [px, pz] of [[-17, -17], [17, -17], [-17, 17], [17, 17]]) {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.2, 1.1), pylonMat);
    pylon.position.set(px, 3.1, pz); pylon.castShadow = true; g.add(pylon);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 1.18), glowBarMat);
    bar.position.set(px, 5.8, pz); g.add(bar);
  }
  parent.add(g);
  colliders.push({ minX: cx - 6.6, maxX: cx + 6.6, minZ: cz - 6.6, maxZ: cz + 6.6, maxY: 18 });
  buildingRects.push({ minX: cx - 6.6, maxX: cx + 6.6, minZ: cz - 6.6, maxZ: cz + 6.6, accent: '#00f0ff' });
  animatedObjects.push((time) => {
    t1.rotation.x = time * 0.55; t1.rotation.y = time * 0.35;
    t2.rotation.x = -time * 0.42; t2.rotation.z = time * 0.48;
  });
}

function buildCyberGarage(parent, cx, cz, colliders, buildingRects, animatedObjects, signMat) {
  const g = new THREE.Group();
  g.position.set(cx, SIDEWALK_HEIGHT, cz);
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(24, 24).rotateX(-Math.PI * 0.5), new THREE.MeshBasicMaterial({ color: 0x00ff99, transparent: true, opacity: 0.18, side: THREE.DoubleSide }));
  pad.position.y = 0.06; g.add(pad);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x101c1a, roughness: 0.38, metalness: 0.65 });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(24, 1.4, 22), roofMat);
  roof.position.y = 8.4; roof.castShadow = true; g.add(roof);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.3, 22.4), new THREE.MeshBasicMaterial({ color: 0x00ffaa }));
  trim.position.y = 7.75; g.add(trim);
  for (const [px, pz] of [[-10.8, -9.8], [10.8, -9.8], [-10.8, 9.8], [10.8, 9.8]]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.5, 8.2, 1.5), roofMat);
    p.position.set(px, 4.1, pz); p.castShadow = true; g.add(p);
    colliders.push({ minX: cx + px - 0.85, maxX: cx + px + 0.85, minZ: cz + pz - 0.85, maxZ: cz + pz + 0.85, maxY: 9 });
  }
  const s1 = new THREE.Mesh(new THREE.PlaneGeometry(14, 4.2), signMat);
  s1.position.set(0, 11.2, 10.6); g.add(s1);
  const s2 = new THREE.Mesh(new THREE.PlaneGeometry(14, 4.2), signMat);
  s2.position.set(0, 11.2, -10.6); s2.rotation.y = Math.PI; g.add(s2);
  const beaconRing = new THREE.Mesh(new THREE.RingGeometry(5.5, 6.2, 32).rotateX(-Math.PI * 0.5), new THREE.MeshBasicMaterial({ color: 0x38ff9c, side: THREE.DoubleSide }));
  beaconRing.position.y = 0.1; g.add(beaconRing);
  parent.add(g);
  buildingRects.push({ minX: cx - 12, maxX: cx + 12, minZ: cz - 11, maxZ: cz + 11, accent: '#00ffaa', isGarage: true });
  animatedObjects.push((time) => {
    const sc = 0.92 + Math.sin(time * 3.5) * 0.12;
    beaconRing.scale.set(sc, sc, 1);
  });
}

/**
 * Interactive Black-Market Cyber Armory (賽博軍火) in Kowloon Night Market.
 */
function buildCyberArmory(parent, ax, az, colliders, buildingRects, animatedObjects, signMat) {
  const g = new THREE.Group();
  g.position.set(ax, SIDEWALK_HEIGHT, az);

  const pad = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 10).rotateX(-Math.PI * 0.5),
    new THREE.MeshBasicMaterial({ color: 0xffa62b, transparent: true, opacity: 0.2, side: THREE.DoubleSide })
  );
  pad.position.y = 0.06; g.add(pad);

  const roofMat = new THREE.MeshStandardMaterial({ color: 0x1d1614, roughness: 0.42, metalness: 0.65 });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(16, 1.0, 10), roofMat);
  roof.position.set(0, 6.2, 0); roof.castShadow = true; g.add(roof);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(16.3, 0.26, 10.3), new THREE.MeshBasicMaterial({ color: 0xffa62b }));
  trim.position.set(0, 5.7, 0); g.add(trim);

  for (const [px, pz] of [[-7.2, -4.2], [7.2, -4.2], [-7.2, 4.2], [7.2, 4.2]]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6.0, 0.9), roofMat);
    p.position.set(px, 3.0, pz); g.add(p);
    colliders.push({ minX: ax + px - 0.55, maxX: ax + px + 0.55, minZ: az + pz - 0.55, maxZ: az + pz + 0.55, maxY: 6.5 });
  }

  const sign = new THREE.Mesh(new THREE.PlaneGeometry(11, 3.6), signMat);
  sign.position.set(0, 8.6, 5.1); g.add(sign);
  const signB = new THREE.Mesh(new THREE.PlaneGeometry(11, 3.6), signMat);
  signB.position.set(0, 8.6, -5.1); signB.rotation.y = Math.PI; g.add(signB);

  const beaconRing = new THREE.Mesh(
    new THREE.RingGeometry(3.4, 4.1, 32).rotateX(-Math.PI * 0.5),
    new THREE.MeshBasicMaterial({ color: 0xffb703, side: THREE.DoubleSide })
  );
  beaconRing.position.y = 0.1; g.add(beaconRing);

  const pillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.6, 10, 12, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffa62b, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
  );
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
  const beam = new THREE.Mesh(new THREE.BoxGeometry(560, 1.35, 3.1), beamMat);
  beam.position.set(0, trackY, trackZ); g.add(beam);
  for (const sz of [-1.62, 1.62]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(560, 0.2, 0.12), railGlow);
    strip.position.set(0, trackY - 0.1, trackZ + sz); g.add(strip);
  }
  for (let ix = 0; ix < ROAD_COUNT; ix++) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.7, trackY, 1.7), beamMat);
    pier.position.set(roadCenter(ix) + ROAD_WIDTH * 0.5 + 1.8, trackY * 0.5, trackZ); g.add(pier);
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
  animatedObjects.push((time) => { train.position.x = ((time * 32) % 540) - 270; });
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
