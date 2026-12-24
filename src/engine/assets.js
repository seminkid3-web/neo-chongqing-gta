import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

/**
 * Genuine Studio Asset Loader for Neo-Chongqing 2089.
 * Loads real artist-made GLB vehicles, weapons, rigged humanoids, 3D street props,
 * Poly Haven photogrammetry PBR maps, 360° urban night HDRI, and 3 distinct
 * photoreal Chongqing storefront sets — zero Web Workers / zero Draco hangs.
 */
export async function loadGameAssets(renderer, maxAniso = 4, onProgress = () => {}) {
  const gltfLoader = new GLTFLoader();
  const rgbeLoader = new HDRLoader();
  const texLoader = new THREE.TextureLoader();

  const steps = 10;
  let done = 0;
  const tick = (label) => {
    done++;
    onProgress(Math.min(100, Math.round((done / steps) * 100)), label);
  };

  const safeGltf = (url) => gltfLoader.loadAsync(url).catch(() => null);

  function loadTex(url, srgb = true, wrap = THREE.RepeatWrapping) {
    return new Promise((resolve, reject) => {
      texLoader.load(
        url,
        (t) => {
          t.wrapS = wrap;
          t.wrapT = wrap;
          t.anisotropy = maxAniso;
          t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          t.needsUpdate = true;
          resolve(t);
        },
        undefined,
        reject
      );
    });
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }

  // 1. Real 360° Urban Night HDRI -> PMREM (with safe procedural fallback)
  onProgress(5, '야경 HDRI 환경맵 로딩...');
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envMapTex = null;
  try {
    pmrem.compileEquirectangularShader();
    const hdrTex = await new Promise((resolve, reject) => {
      rgbeLoader.load('./assets/hdri/city_night.hdr', resolve, undefined, reject);
    });
    // Soft-compress extreme >40.0 HDR lamp spikes so bloom & wet asphalt never blow out into white blobs!
    const hd = hdrTex.image?.data;
    if (hd) {
      if (hd instanceof Float32Array) {
        for (let i = 0; i < hd.length; i += 4) {
          for (let c = 0; c < 3; c++) {
            const v = hd[i + c];
            hd[i + c] = v / (1 + v * 0.45);
          }
        }
      } else if (hd instanceof Uint16Array && THREE.DataUtils?.fromHalfFloat) {
        for (let i = 0; i < hd.length; i += 4) {
          for (let c = 0; c < 3; c++) {
            const v = THREE.DataUtils.fromHalfFloat(hd[i + c]);
            hd[i + c] = THREE.DataUtils.toHalfFloat(v / (1 + v * 0.45));
          }
        }
      }
      hdrTex.needsUpdate = true;
    }
    const rt = pmrem.fromEquirectangular(hdrTex);
    hdrTex.dispose();
    envMapTex = rt.texture;
  } catch {
    const fallbackScene = new THREE.Scene();
    fallbackScene.background = new THREE.Color(0x0b1222);
    const panels = [
      [[0, 8, -14], [26, 6, 1], 0x00e5ff],
      [[-14, 6, 0], [1, 8, 22], 0xff2e88],
      [[14, 7, 2], [1, 6, 20], 0xffb84d],
    ];
    for (const [pos, sc, col] of panels) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: col }));
      m.position.set(...pos);
      m.scale.set(...sc);
      fallbackScene.add(m);
    }
    envMapTex = pmrem.fromScene(fallbackScene, 0.04).texture;
  }
  pmrem.dispose();
  tick('야경 HDRI 완료');

  // 2. Real Multi-Vehicle GLB Fleet (Fixed un-joined CarConcept + Taxi/SUV/Police/SWAT)
  onProgress(18, '실사 3D 차량 라인업 로딩...');
  const [conceptGltf, taxiGltf, suvGltf, policeGltf, swatGltf] = await Promise.all([
    gltfLoader.loadAsync('./assets/models/car_concept.glb'),
    safeGltf('./assets/models/taxi.glb'),
    safeGltf('./assets/models/suv.glb'),
    safeGltf('./assets/models/police.glb'),
    safeGltf('./assets/models/swat_van.glb'),
  ]);
  tick('차량 모델 완료');

  // 3. Rigged Humanoids (Soldier protagonist/police + Xbot cyber-civilians)
  onProgress(32, '애니메이션 캐릭터 리깅 로딩...');
  const [soldierGltf, xbotGltf] = await Promise.all([
    gltfLoader.loadAsync('./assets/models/soldier.glb'),
    safeGltf('./assets/models/xbot.glb'),
  ]);
  tick('캐릭터 모델 완료');

  // 4. Real 3D Cyber Weapons & Street Props
  onProgress(44, '3D 무기 및 거리 에셋 로딩...');
  const [pistolGltf, smgGltf, shotgunGltf, foodStallGltf, trafficLightGltf, benchGltf, trashcanGltf, barrelGltf, coneGltf] =
    await Promise.all([
      safeGltf('./assets/models/weapon_pistol.glb'),
      safeGltf('./assets/models/weapon_smg.glb'),
      safeGltf('./assets/models/weapon_shotgun.glb'),
      safeGltf('./assets/props/food_stall.glb'),
      safeGltf('./assets/props/traffic_light.glb'),
      safeGltf('./assets/props/bench.glb'),
      safeGltf('./assets/props/trashcan.glb'),
      safeGltf('./assets/props/barrel.glb'),
      safeGltf('./assets/props/cone.glb'),
    ]);
  tick('무기 · 거리 소품 완료');

  // 5. Poly Haven Photogrammetry Asphalt + Seamless Value-Noise Wet Puddles
  onProgress(56, '실사 아스팔트 PBR 스캔맵 로딩...');
  const [asphaltImg, asphaltNor, asphaltRough] = await Promise.all([
    loadImage('./assets/pbr/asphalt_diff.jpg'),
    loadTex('./assets/pbr/asphalt_nor.jpg', false),
    loadTex('./assets/pbr/asphalt_rough.jpg', false),
  ]);
  // Shared tileable seamless wet-puddle roughness map for BOTH straight roads & intersections!
  const sharedWetRough = buildSeamlessWetRoughness(asphaltRough.image, maxAniso);
  const roadTex = buildRoadComposite(asphaltImg, asphaltNor, sharedWetRough, maxAniso);
  const interTex = buildIntersectionComposite(asphaltImg, asphaltNor, sharedWetRough, maxAniso);
  tick('아스팔트 PBR 완료');

  // 6. Poly Haven Photogrammetry Sidewalk Concrete Pavers (realistic ~0.4m brick scale)
  onProgress(66, '보도블록 PBR 스캔맵 로딩...');
  const [paverDiff, paverNor, paverRough] = await Promise.all([
    loadTex('./assets/pbr/paver_diff.jpg', true),
    loadTex('./assets/pbr/paver_nor.jpg', false),
    loadTex('./assets/pbr/paver_rough.jpg', false),
  ]);
  for (const t of [paverDiff, paverNor, paverRough]) t.repeat.set(22, 22);
  tick('보도블록 PBR 완료');

  // 7. Photorealistic Chongqing Towers & Kowloon Facades
  onProgress(76, '충칭 고층 빌딩 실사 텍스처 로딩...');
  const [towerAlb, towerEmi, towerNor, kowloonAlb, kowloonEmi, kowloonNor] = await Promise.all([
    loadTex('./assets/textures/tower_alb.jpg', true),
    loadTex('./assets/textures/tower_emi.jpg', true),
    loadTex('./assets/textures/tower_nor.jpg', false),
    loadTex('./assets/textures/kowloon_alb.jpg', true),
    loadTex('./assets/textures/kowloon_emi.jpg', true),
    loadTex('./assets/textures/kowloon_nor.jpg', false),
  ]);
  tick('빌딩 외벽 완료');

  // 8. Three Distinct Photorealistic 24h Chongqing Streetfront Sets
  onProgress(85, '24시 야시장 · 아케이드 · 흑시장 상가 로딩...');
  const [sf1Alb, sf1Emi, sf1Nor, sf2Alb, sf2Emi, sf2Nor, sf3Alb, sf3Emi, sf3Nor] = await Promise.all([
    loadTex('./assets/textures/storefront_alb.jpg', true),
    loadTex('./assets/textures/storefront_emi.jpg', true),
    loadTex('./assets/textures/storefront_nor.jpg', false),
    loadTex('./assets/textures/storefront2_alb.jpg', true).catch(() => null),
    loadTex('./assets/textures/storefront2_emi.jpg', true).catch(() => null),
    loadTex('./assets/textures/storefront2_nor.jpg', false).catch(() => null),
    loadTex('./assets/textures/storefront3_alb.jpg', true).catch(() => null),
    loadTex('./assets/textures/storefront3_emi.jpg', true).catch(() => null),
    loadTex('./assets/textures/storefront3_nor.jpg', false).catch(() => null),
  ]);
  const storefrontSets = [
    { map: sf1Alb, emissiveMap: sf1Emi, normalMap: sf1Nor },
    sf2Alb ? { map: sf2Alb, emissiveMap: sf2Emi, normalMap: sf2Nor } : { map: sf1Alb, emissiveMap: sf1Emi, normalMap: sf1Nor },
    sf3Alb ? { map: sf3Alb, emissiveMap: sf3Emi, normalMap: sf3Nor } : { map: sf1Alb, emissiveMap: sf1Emi, normalMap: sf1Nor },
  ];
  tick('상가 텍스처 완료');

  // 9. Photorealistic Cyber-China Neon Billboards
  onProgress(94, '사이버 네온 간판 로딩...');
  const [bbAlb, bbEmi, sMainAlb, sMainEmi, sSub1Alb, sSub1Emi, sSub2Alb, sSub2Emi] = await Promise.all([
    loadTex('./assets/textures/billboard_alb.jpg', true, THREE.ClampToEdgeWrapping),
    loadTex('./assets/textures/billboard_emi.jpg', true, THREE.ClampToEdgeWrapping),
    loadTex('./assets/textures/sign_main_alb.jpg', true, THREE.ClampToEdgeWrapping),
    loadTex('./assets/textures/sign_main_emi.jpg', true, THREE.ClampToEdgeWrapping),
    loadTex('./assets/textures/sign_sub1_alb.jpg', true, THREE.ClampToEdgeWrapping),
    loadTex('./assets/textures/sign_sub1_emi.jpg', true, THREE.ClampToEdgeWrapping),
    loadTex('./assets/textures/sign_sub2_alb.jpg', true, THREE.ClampToEdgeWrapping),
    loadTex('./assets/textures/sign_sub2_emi.jpg', true, THREE.ClampToEdgeWrapping),
  ]);
  tick('네온 간판 완료');

  tick('도시 초기화 중...');

  // Optional custom studio GLB overrides registered in custom-manifest.json (zero 404s when empty!)
  let customManifest = {};
  try {
    const r = await fetch('./assets/custom-manifest.json');
    if (r.ok) customManifest = await r.json();
  } catch { /* ignore */ }
  const customLoaded = {};
  const customKeys = Object.keys(customManifest);
  if (customKeys.length > 0) {
    await Promise.all(customKeys.map(async (k) => {
      customLoaded[k] = await safeGltf(customManifest[k]);
    }));
  }

  return {
    envMap: envMapTex,
    conceptGltf: customLoaded.hypercar || conceptGltf,
    vehicleModels: {
      concept: customLoaded.hypercar || conceptGltf,
      taxi: customLoaded.taxi || taxiGltf || conceptGltf,
      suv: customLoaded.suv || suvGltf || conceptGltf,
      police: customLoaded.police_car || policeGltf || conceptGltf,
      swat: customLoaded.swat || swatGltf || conceptGltf,
    },
    soldierGltf: customLoaded.protagonist || soldierGltf,
    policeCharGltf: customLoaded.police_char || soldierGltf,
    gangCharGltf: customLoaded.gang || soldierGltf,
    xbotGltf: customLoaded.citizen_m || xbotGltf,
    citizenFemaleGltf: customLoaded.citizen_f || xbotGltf,
    weapons: {
      pistol: pistolGltf,
      smg: smgGltf,
      shotgun: shotgunGltf,
    },
    props: {
      foodStall: foodStallGltf,
      trafficLight: trafficLightGltf,
      bench: benchGltf,
      trashcan: trashcanGltf,
      barrel: barrelGltf,
      cone: coneGltf,
    },
    roadTex,
    interTex,
    sidewalkTex: { map: paverDiff, normalMap: paverNor, roughnessMap: paverRough },
    facadeSets: [
      { map: towerAlb, emissiveMap: towerEmi, normalMap: towerNor, accent: '#38e8ff', tint: 0xd8e4f2 },
      { map: kowloonAlb, emissiveMap: kowloonEmi, normalMap: kowloonNor, accent: '#ff5268', tint: 0xe6dcd6 },
      { map: towerAlb, emissiveMap: towerEmi, normalMap: towerNor, accent: '#5cc8ff', tint: 0xb8cee6 },
      { map: kowloonAlb, emissiveMap: kowloonEmi, normalMap: kowloonNor, accent: '#ffc94d', tint: 0xe2d0be },
      { map: towerAlb, emissiveMap: towerEmi, normalMap: towerNor, accent: '#00ffaa', tint: 0xbce6dc },
      { map: kowloonAlb, emissiveMap: kowloonEmi, normalMap: kowloonNor, accent: '#ff5ec4', tint: 0xdac2d6 },
    ],
    storefrontTex: storefrontSets[0],
    storefrontSets,
    billboards: [
      { map: bbAlb, emissiveMap: bbEmi, ratio: 16 / 9 },
      { map: sMainAlb, emissiveMap: sMainEmi, ratio: 3.0 },
      { map: sSub1Alb, emissiveMap: sSub1Emi, ratio: 2.56 },
      { map: sSub2Alb, emissiveMap: sSub2Emi, ratio: 2.56 },
    ],
  };
}

/**
 * Generates a tileable, seamless multi-octave smooth value-noise wet-asphalt roughness map
 * shared identically by straight roads AND intersections — eliminating all polka-dot spots
 * and harsh road-to-intersection seams!
 */
function buildSeamlessWetRoughness(roughImg, anisotropy) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.drawImage(roughImg, 0, 0, size, size);
  const imgData = ctx.getImageData(0, 0, size, size);
  const d = imgData.data;

  // Periodic hash for seamless tiling across 0..period
  const hash2 = (x, y, p) => {
    const ix = ((x % p) + p) % p;
    const iy = ((y % p) + p) % p;
    const s = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const vnoise = (u, v, p) => {
    const fx = u * p;
    const fy = v * p;
    const x0 = Math.floor(fx), y0 = Math.floor(fy);
    const tx = fx - x0, ty = fy - y0;
    const sx = tx * tx * (3 - 2 * tx);
    const sy = ty * ty * (3 - 2 * ty);
    const a = hash2(x0, y0, p), b = hash2(x0 + 1, y0, p);
    const c0 = hash2(x0, y0 + 1, p), d0 = hash2(x0 + 1, y0 + 1, p);
    return (a * (1 - sx) + b * sx) * (1 - sy) + (c0 * (1 - sx) + d0 * sx) * sy;
  };

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      // 3-octave periodic FBM -> organic smooth rain sheen & shallow puddles
      const fbm = vnoise(u, v, 3) * 0.58 + vnoise(u, v, 6) * 0.28 + vnoise(u, v, 12) * 0.14;
      const idx = (y * size + x) * 4;
      const baseRough = d[idx] / 255;
      // Smooth continuous roughness between 0.14 (glossy damp film) and 0.62 (wet asphalt)
      const puddleMask = Math.max(0, Math.min(1, (fbm - 0.34) / 0.36));
      const finalR = Math.round((0.16 + puddleMask * 0.36 + baseRough * 0.14) * 255);
      d[idx] = d[idx + 1] = d[idx + 2] = Math.max(30, Math.min(185, finalR));
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = anisotropy;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Composites realistic worn Chinese highway lane lines & tire tracks directly
 * onto the Poly Haven photographed asphalt scan texture!
 */
function buildRoadComposite(asphaltImg, norTex, sharedWetRough, anisotropy) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  // Matching asphalt wetness tone across straight roads & intersections
  ctx.drawImage(asphaltImg, 0, 0, size, size);
  ctx.fillStyle = 'rgba(9, 13, 21, 0.58)';
  ctx.fillRect(0, 0, size, size);

  // Subtle darker tire tracks
  ctx.fillStyle = 'rgba(4, 6, 10, 0.22)';
  for (const tx of [0.16, 0.32, 0.60, 0.75]) ctx.fillRect(size * tx, 0, size * 0.08, size);

  // Double amber centerlines
  ctx.fillStyle = 'rgba(218, 158, 44, 0.82)';
  ctx.fillRect(size * 0.484, 0, 4, size);
  ctx.fillRect(size * 0.508, 0, 4, size);

  // Dashed white lane dividers
  ctx.fillStyle = 'rgba(215, 224, 234, 0.68)';
  for (let y = 14; y < size; y += 96) {
    ctx.fillRect(size * 0.255, y, 4, 46);
    ctx.fillRect(size * 0.735, y, 4, 46);
  }

  // Edge lines
  ctx.fillStyle = 'rgba(200, 210, 222, 0.52)';
  ctx.fillRect(8, 0, 4, size);
  ctx.fillRect(size - 12, 0, 4, size);

  // Subtle Chinese lane stencil
  ctx.save();
  ctx.fillStyle = 'rgba(220, 204, 152, 0.32)';
  ctx.font = 'bold 44px "Noto Sans SC", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('慢', size * 0.37, size * 0.52);
  ctx.translate(size * 0.63, size * 0.52);
  ctx.rotate(Math.PI);
  ctx.fillText('60', 0, 0);
  ctx.restore();

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = anisotropy;
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  return { map, normalMap: norTex, roughnessMap: sharedWetRough };
}

function buildIntersectionComposite(asphaltImg, norTex, sharedWetRough, anisotropy) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  // Exact same base asphalt darkening so intersections match straight roads seamlessly
  ctx.drawImage(asphaltImg, 0, 0, size, size);
  ctx.fillStyle = 'rgba(9, 13, 21, 0.58)';
  ctx.fillRect(0, 0, size, size);

  // Zebra crosswalks
  const stripeCount = 11;
  const pad = 42;
  const step = (size - pad * 2) / stripeCount;
  ctx.fillStyle = 'rgba(215, 224, 234, 0.65)';
  for (let i = 0; i < stripeCount; i++) {
    const p = pad + i * step + 4;
    const w = step * 0.5;
    ctx.fillRect(p, 16, w, 30);
    ctx.fillRect(p, size - 46, w, 30);
    ctx.fillRect(16, p, 30, w);
    ctx.fillRect(size - 46, p, 30, w);
  }
  // Subtle yellow anti-gridlock box
  ctx.strokeStyle = 'rgba(218, 168, 52, 0.24)';
  ctx.lineWidth = 3;
  ctx.strokeRect(size * 0.3, size * 0.3, size * 0.4, size * 0.4);

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = anisotropy;
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  return { map, normalMap: norTex, roughnessMap: sharedWetRough };
}
