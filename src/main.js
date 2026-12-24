import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';
import './style.css';

import { loadGameAssets } from './engine/assets.js';
import { createEffectSprites } from './engine/textures.js';
import { createPhysicsWorld } from './engine/physics.js';
import { createSkyDome } from './engine/sky.js';
import { createWetRoadReflection } from './engine/wetRoad.js';
import { CyberGradeShader } from './engine/postfx.js';
import { buildCity, getDistrictName } from './engine/city.js';
import {
  createVehicle,
  updateVehiclePhysics,
  resolveVehicleCollisions,
  computeTrafficInput,
} from './engine/vehicles.js';
import {
  createPlayer,
  updatePlayerOnFoot,
  createPedestrians,
  spawnFleeingPed,
  panicNearbyPedestrians,
  damagePedestrian,
  interactWithNpc,
  updatePedestrians,
} from './engine/player.js';
import { createPoliceSystem } from './engine/police.js';
import { createMissionSystem, MISSION_CATALOG } from './engine/missions.js';
import { createProgressionSystem } from './engine/progression.js';
import { createEffectsSystem } from './engine/effects.js';
import { createAudioEngine } from './engine/audio.js';
import { createControls } from './ui/controls.js';
import { createHUD } from './ui/hud.js';

const WEATHER_PRESETS = {
  night: {
    sky: 0x060b18,
    fog: 0x091124,
    fogDensity: 0.0042,
    hemiSky: 0x5288cc,
    hemiGround: 0x1c2234,
    hemiInt: 0.88,
    sunColor: 0x8ac4ff,
    sunInt: 0.68,
    sunPos: [45, 72, 35],
    exposure: 1.08,
    bloomStrength: 0.24,
    emissiveBoost: 1.22,
    rain: true,
    shadowTint: [0.91, 0.97, 1.08],
    highlightTint: [1.05, 1.0, 0.94],
  },
  dusk: {
    sky: 0x261224,
    fog: 0x3d1a2c,
    fogDensity: 0.004,
    hemiSky: 0xff8c5c,
    hemiGround: 0x1e1324,
    hemiInt: 0.85,
    sunColor: 0xff9a52,
    sunInt: 1.35,
    sunPos: [80, 32, -45],
    exposure: 0.9,
    bloomStrength: 0.2,
    emissiveBoost: 0.65,
    rain: false,
    shadowTint: [0.98, 0.91, 1.06],
    highlightTint: [1.08, 0.98, 0.88],
  },
  dawn: {
    sky: 0x122638,
    fog: 0x1b3446,
    fogDensity: 0.0048,
    hemiSky: 0x90e6ff,
    hemiGround: 0x1d2430,
    hemiInt: 1.35,
    sunColor: 0xbef2ff,
    sunInt: 1.75,
    sunPos: [-65, 55, 40],
    exposure: 1.08,
    bloomStrength: 0.32,
    emissiveBoost: 0.95,
    rain: false,
    shadowTint: [0.91, 0.99, 1.06],
    highlightTint: [1.03, 1.02, 0.98],
  },
};

const QUALITY_PRESETS = {
  low: { dpr: 1.0, bloom: false, fxaa: false, shadows: false, shadowSize: 512, rainCount: 220, planarRefl: false },
  high: { dpr: 1.5, bloom: true, fxaa: true, shadows: true, shadowSize: 1024, rainCount: 520, planarRefl: true },
  ultra: { dpr: 2.0, bloom: true, fxaa: true, shadows: true, shadowSize: 2048, rainCount: 850, planarRefl: true },
};

const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

// ---- iPhone-Optimized WebGL2 Renderer ----
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance',
  stencil: false,
});
renderer.toneMapping = THREE.NoToneMapping;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setSize(window.innerWidth, window.innerHeight);

const maxAniso = Math.min(isMobile ? 4 : 8, renderer.capabilities.getMaxAnisotropy());
const scene = new THREE.Scene();
scene.background = new THREE.Color(WEATHER_PRESETS.night.sky);
scene.fog = new THREE.FogExp2(WEATHER_PRESETS.night.fog, WEATHER_PRESETS.night.fogDensity);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.35, 720);

const skyDome = createSkyDome(scene);
const hemiLight = new THREE.HemisphereLight(0x4580c2, 0x1e1828, 1.05);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0x8ad8ff, 1.45);
sunLight.position.set(45, 72, 35);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 180;
sunLight.shadow.camera.left = -48;
sunLight.shadow.camera.right = 48;
sunLight.shadow.camera.top = 48;
sunLight.shadow.camera.bottom = -48;
sunLight.shadow.bias = -0.0006;
scene.add(sunLight);
scene.add(sunLight.target);

const carHeadSpot = new THREE.SpotLight(0xdff8ff, 0, 52, Math.PI * 0.24, 0.65, 1.2);
scene.add(carHeadSpot);
scene.add(carHeadSpot.target);

const wetRoad = createWetRoadReflection(renderer, scene, 0.02);

let composer = null;
let bloomPass = null;
let gradePass = null;
let fxaaPass = null;
try {
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(
    new THREE.Vector2(Math.floor(window.innerWidth * 0.5), Math.floor(window.innerHeight * 0.5)),
    0.22,
    0.24,
    1.48
  );
  composer.addPass(bloomPass);
  gradePass = new ShaderPass(CyberGradeShader);
  composer.addPass(gradePass);
  fxaaPass = new ShaderPass(FXAAShader);
  composer.addPass(fxaaPass);
} catch {
  composer = null;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
}

const elLoadWrap = document.getElementById('load-bar-wrap');
const elLoadLabel = document.getElementById('load-label');
const elLoadFill = document.getElementById('load-fill');
const btnStart = document.getElementById('btn-start');

function setLoadProgress(pct, label) {
  if (elLoadFill) elLoadFill.style.width = `${pct}%`;
  if (elLoadLabel) elLoadLabel.textContent = `${label} ${pct}%`;
}

// Runtime globals initialized inside boot()
let assets = null;
let physics = null;
let city = null;
let sprites = null;
let effects = null;
let audio = null;
let police = null;
let missions = null;
let progression = null;
let hud = null;
let player = null;
let vehicles = [];
let peds = [];
let controls = null;

let currentQuality = 'high';
let currentWeather = 'night';
let gameState = 'loading';
let isPaused = false;
let cameraMode = 0;
let camYaw = 0;
let camPitch = 0.22;
let camUserIdle = 0;
let garageCooldown = 0;
let drsEnabled = true;
let renderScale = 1.0;
let drsTimer = 0;
let userReflEnabled = true;
let fps = 60;
let fpsAccum = 0;
let fpsFrames = 0;
let sceneDrawCalls = 0;
let sceneTriangles = 0;
let shadowInitialized = false;
let jumpRequested = false;
let hitstopTimer = 0;
let camFovKick = 0;
let recoilPitchOffset = 0;
let camRollKick = 0;
let impactPulse = 0;
let camTransitionLerp = 1.0;
let headbobTime = 0;
let driftAccum = 0;
let nearMissCooldown = 0;
let gunHeatCooldown = 0;
let pedHitHeatCd = 0;
let gpsGroup = null;
let gpsArrowMat = null;
let gpsRingMat = null;

function isActualPoliceVehicle(v) {
  return !!(v && v.spec?.isPolice && v.driverType !== 'mission' && !v.isMissionProtected);
}

// Reusable raycast / aiming vectors (zero GC inside animate!)
const aimOrigin = new THREE.Vector3();
const aimDir = new THREE.Vector3();
const aimWorldPoint = new THREE.Vector3();
const muzzlePos = new THREE.Vector3();
let currentAimHit = null;

// ---- Boot Real Studio Assets + Rapier3D WASM (with graceful fallback) ----
async function boot() {
  try {
    setLoadProgress(2, '에셋 로딩 준비 중...');
    const physicsPromise = Promise.race([
      createPhysicsWorld().catch(() => null),
      new Promise((resolve) => setTimeout(() => resolve(null), 8000)),
    ]);
    const [loadedAssets, loadedPhysics] = await Promise.all([
      loadGameAssets(renderer, maxAniso, setLoadProgress),
      physicsPromise,
    ]);
    physics = loadedPhysics;
    assets = loadedAssets;

    scene.environment = assets.envMap;
    scene.environmentIntensity = 0.72;

    sprites = createEffectSprites();
    city = buildCity(scene, {
      roadTex: assets.roadTex,
      interTex: assets.interTex,
      sidewalkTex: assets.sidewalkTex,
      facadeSets: assets.facadeSets,
      storefrontSets: assets.storefrontSets,
      storefrontTex: assets.storefrontTex,
      billboards: assets.billboards,
      props: assets.props,
      sprites,
      wetRoad,
      physics,
    });

    effects = createEffectsSystem(scene, sprites);
    audio = createAudioEngine();
    progression = createProgressionSystem();
    police = createPoliceSystem(scene, city, sprites, assets, physics);
    missions = createMissionSystem(scene, city, assets, sprites, physics, progression);
    hud = createHUD(city);

    // Lightweight 2-mesh holographic 3D GPS navigation arrow (0 GC!)
    gpsGroup = new THREE.Group();
    gpsArrowMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.85, depthWrite: false });
    const arrowMesh = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.15, 4).rotateX(Math.PI * 0.5), gpsArrowMat);
    arrowMesh.scale.set(1.0, 0.45, 1.0);
    arrowMesh.position.y = 0.2;
    gpsRingMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
    const ringMesh = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 18).rotateX(-Math.PI * 0.5), gpsRingMat);
    gpsGroup.add(arrowMesh, ringMesh);
    gpsGroup.visible = false;
    scene.add(gpsGroup);

    player = createPlayer(scene, assets, physics, -4.5, 22);
    progression.applyToPlayer(player);
    hud.setRadioLabel(audio.getRadioName());
    refreshMissionModal();
    peds = createPedestrians(scene, assets, city, isMobile ? 10 : 14);

    // Spawn Hero Concept Hypercar + Distinct Taxi / SUV / Police Cruiser right on the avenue!
    const heroCar = createVehicle('hypercar', 3.2, 16, Math.PI, assets, sprites, physics, 0xc8102e);
    scene.add(heroCar.mesh);
    vehicles.push(heroCar);

    const bonusSpecs = [
      { type: 'gt', x: -16, z: -38, h: Math.PI * 0.5, col: 0x0b7285 },
      { type: 'taxi', x: 8.5, z: 4, h: 0, col: 0xf0b822 },
      { type: 'suv', x: -8.5, z: 34, h: 0, col: 0x26384d },
      { type: 'police', x: 18, z: -12, h: Math.PI, col: 0x142038 },
    ];
    for (const s of bonusSpecs) {
      const v = createVehicle(s.type, s.x, s.z, s.h, assets, sprites, physics, s.col);
      scene.add(v.mesh);
      vehicles.push(v);
    }

    const trafficTypes = ['taxi', 'suv', 'gt', 'taxi', 'suv', 'police', 'taxi'];
    const trafficCount = isMobile ? 7 : 10;
    for (let i = 0; i < trafficCount; i++) {
      const pt = city.getRandomRoadPoint();
      const v = createVehicle(trafficTypes[i % trafficTypes.length], pt.x, pt.z, Math.atan2(pt.dirX, pt.dirZ), assets, sprites, physics);
      v.driverType = 'civilian';
      v.isOccupied = true;
      v.aiDirX = pt.dirX;
      v.aiDirZ = pt.dirZ;
      scene.add(v.mesh);
      vehicles.push(v);
    }

    controls = createControls({
      onAction(action) {
        audio.unlock();
        if (action === 'interact' || action === 'vehicle') handleInteractOrVehicle();
        else if (action === 'camera') cameraMode = (cameraMode + 1) % 3;
        else if (action === 'horn') {
          audio.playHorn();
          if (player.vehicle && player.vehicle.spec.isPolice) player.vehicle.sirenActive = !player.vehicle.sirenActive;
        } else if (action === 'fire') {
          if (player.vehicle) handleDriveByFire();
          else handleFire();
        } else if (action === 'melee') handleMeleeAttack();
        else if (action === 'toggle_ads') {
          if (!player.vehicle) player.isAds = !player.isAds;
        } else if (action === 'reload') {
          if (!player.vehicle && player.startReload()) {
            audio.playReload();
            hud.showNotification('재장전 중...');
          }
        } else if (action === 'overdrive') {
          progression.toggleOverdrive(audio, hud);
        } else if (action === 'grenade') {
          handleThrowGrenade();
        } else if (action === 'dodge') {
          const fi = controls.getFootInput();
          if (player.triggerDodge(fi.moveX, fi.moveZ, camYaw)) {
            audio.playMelee(false);
            let nearHostile = player.timeSinceHit < 1.2;
            if (!nearHostile) {
              for (const r of missions.getRogues()) if (!r.dead && Math.hypot(r.x - player.x, r.z - player.z) < 6.5) { nearHostile = true; break; }
            }
            if (!nearHostile) {
              for (const c of police.getFootCops()) if (!c.dead && Math.hypot(c.x - player.x, c.z - player.z) < 6.5) { nearHostile = true; break; }
            }
            if (!nearHostile) {
              for (const p of peds) if (p.knockedTimer <= 0 && p.state === 'fight' && Math.hypot(p.x - player.x, p.z - player.z) < 6.5) { nearHostile = true; break; }
            }
            if (nearHostile) {
              progression.addOverdrive(14);
              effects.spawnShockRing(player.x, player.y + 0.12, player.z, 0x00f0ff, 2.8, 0.22, 0, 1, 0);
              hud.spawnWorldPopup(player.x, player.y + 2.1, player.z, '⚡ 회피!', 'bonus');
            }
          }
        } else if (action === 'radio') {
          const st = audio.cycleRadio();
          hud.setRadioLabel(st);
          hud.showNotification(`📻 ${st}`);
        } else if (action === 'retry_mission') {
          if (missions.retryLastMission(vehicles, hud, audio)) {
            document.getElementById('end-overlay')?.classList.add('hidden');
            if (gameState !== 'playing') { player.reset(player.x, player.z); gameState = 'playing'; }
          }
        } else if (action === 'missions') {
          refreshMissionModal();
          document.getElementById('mission-modal')?.classList.toggle('hidden');
        } else if (action === 'jump') jumpRequested = true;
        else if (action === 'reset') respawnAtPlaza();
        else if (action.startsWith('weapon:')) {
          const wid = action.split(':')[1];
          if (!player.switchWeapon(wid)) {
            hud.showNotification('구룡 흑시장 무기 상점(賽博軍火)에서 구매할 수 있습니다');
          }
        } else if (action.startsWith('npc:')) {
          if (!player.vehicle) {
            const npc = findNearestNpc(4.6);
            if (npc) {
              interactWithNpc(npc, action.split(':')[1], player, police, effects, audio, hud);
            } else {
              hud.showNotification('근처에 대화할 시민이나 상인이 없습니다');
            }
          }
        }
      },
      onCameraDrag(dx, dy) {
        if (gameState !== 'playing') return;
        const sens = player?.isAds ? 0.0038 : 0.0055;
        camYaw -= dx * sens;
        camPitch = THREE.MathUtils.clamp(camPitch + dy * (sens * 0.72), -0.18, 0.78);
        camUserIdle = 2.6;
      },
    });

    // Weapon switcher button taps
    document.querySelectorAll('.w-slot').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        audio.unlock();
        const wid = btn.dataset.weapon;
        if (!player.switchWeapon(wid)) {
          hud.showNotification('구룡 흑시장 무기 상점(賽博軍火)에서 구매할 수 있습니다');
        }
      }, { passive: false });
    });

    applyQuality(currentQuality);
    applyWeather('night');

    if (elLoadWrap) elLoadWrap.classList.add('hidden');
    if (btnStart) {
      btnStart.disabled = false;
      btnStart.textContent = '게임 시작';
    }
    gameState = 'title';
    requestAnimationFrame(animate);
  } catch (err) {
    console.error('Boot error:', err);
    if (elLoadLabel) elLoadLabel.textContent = `로딩 실패: ${err.message}`;
  }
}

function updatePixelRatio() {
  const preset = QUALITY_PRESETS[currentQuality] || QUALITY_PRESETS.high;
  const baseDpr = Math.min(window.devicePixelRatio || 1, preset.dpr);
  const effDpr = Math.max(0.65, baseDpr * renderScale);
  renderer.setPixelRatio(effDpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) composer.setSize(window.innerWidth, window.innerHeight);
  if (bloomPass) bloomPass.setSize(Math.floor(window.innerWidth * 0.5), Math.floor(window.innerHeight * 0.5));
  if (fxaaPass) {
    fxaaPass.uniforms.resolution.value.set(1 / (window.innerWidth * effDpr), 1 / (window.innerHeight * effDpr));
  }
  wetRoad.resize(window.innerWidth * effDpr, window.innerHeight * effDpr);
}

function applyQuality(q) {
  currentQuality = q;
  renderScale = 1.0;
  const preset = QUALITY_PRESETS[q] || QUALITY_PRESETS.high;
  updatePixelRatio();
  if (bloomPass) bloomPass.enabled = preset.bloom;
  if (fxaaPass) fxaaPass.enabled = preset.fxaa;
  if (composer && preset.bloom && gradePass) {
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  } else {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMappingExposure = WEATHER_PRESETS[currentWeather].exposure;
  }
  renderer.shadowMap.enabled = preset.shadows;
  sunLight.castShadow = preset.shadows;
  if (preset.shadows && sunLight.shadow.mapSize.x !== preset.shadowSize) {
    sunLight.shadow.mapSize.set(preset.shadowSize, preset.shadowSize);
    sunLight.shadow.map?.dispose();
    sunLight.shadow.map = null;
  }
  wetRoad.setEnabled(preset.planarRefl && userReflEnabled);
  if (effects) effects.setRainConfig(WEATHER_PRESETS[currentWeather].rain, preset.rainCount);
  document.querySelectorAll('[data-q]').forEach((b) => b.classList.toggle('active', b.dataset.q === q));
  document.querySelectorAll('[data-set-q]').forEach((b) => b.classList.toggle('active', b.dataset.setQ === q));
}

function applyWeather(w) {
  currentWeather = w;
  const wp = WEATHER_PRESETS[w] || WEATHER_PRESETS.night;
  scene.background.setHex(wp.sky);
  scene.fog.color.setHex(wp.fog);
  scene.fog.density = wp.fogDensity;
  hemiLight.color.setHex(wp.hemiSky);
  hemiLight.groundColor.setHex(wp.hemiGround);
  hemiLight.intensity = wp.hemiInt;
  sunLight.color.setHex(wp.sunColor);
  sunLight.intensity = wp.sunInt;
  sunLight.position.set(...wp.sunPos);
  skyDome.setPreset(w);
  wetRoad.setRainActive(wp.rain);
  if (bloomPass) bloomPass.strength = wp.bloomStrength;
  if (gradePass) {
    gradePass.uniforms.uExposure.value = wp.exposure;
    gradePass.uniforms.uRain.value = wp.rain ? 1.0 : 0.0;
    gradePass.uniforms.uShadowTint.value = wp.shadowTint;
    gradePass.uniforms.uHighlightTint.value = wp.highlightTint;
  } else {
    renderer.toneMappingExposure = wp.exposure;
  }
  if (city) {
    for (const m of city.emissiveMaterials) m.emissiveIntensity = wp.emissiveBoost;
  }
  if (effects) effects.setRainConfig(wp.rain, QUALITY_PRESETS[currentQuality].rainCount);
  document.querySelectorAll('[data-weather]').forEach((b) => b.classList.toggle('active', b.dataset.weather === w));
}

document.addEventListener('visibilitychange', () => {
  isPaused = document.hidden;
  if (document.hidden && audio) audio.setMuted(true);
});
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); isPaused = true; });
canvas.addEventListener('webglcontextrestored', () => { isPaused = false; updatePixelRatio(); });

window.__GAME_STATS__ = () => ({
  drawCalls: sceneDrawCalls || renderer.info.render.calls,
  triangles: sceneTriangles || renderer.info.render.triangles,
  geometries: renderer.info.memory.geometries,
  textures: renderer.info.memory.textures,
  renderScale: Number(renderScale.toFixed(2)),
  planarReflection: wetRoad.isEnabled(),
  rapierPhysics: !!physics,
  realAssetsLoaded: !!assets,
  hasConceptCar: !!assets?.conceptGltf,
  weapon: player?.currentWeapon || null,
  isAds: !!player?.isAds,
  footCops: police?.getFootCops()?.length || 0,
  activeChunks: city?.getActiveChunkCount?.() || 0,
  rank: progression?.getRankInfo()?.lv || 1,
  xp: progression?.getRankInfo()?.xp || 0,
  overdriveEnergy: Math.round(progression?.getOverdriveEnergy?.() || 0),
  overdriveActive: !!progression?.isOverdriveActive?.(),
  grenades: player?.grenades ?? 0,
  activeMission: missions?.getActiveId?.() || null,
  completedMissions: progression?.getCompletedCount?.() || 0,
  unlockedChapters: (progression?.getUnlockedChapterIndex?.(MISSION_CATALOG) ?? 0) + 1,
  nextMission: missions?.getNextRecommendedMission?.()?.id || null,
  stars: police?.getStars?.() || 0,
  heat: Math.round(police?.getHeat?.() || 0),
  streetEvent: !!missions?.getStreetEventObjective?.(),
  fps: Math.round(fps),
});
window.__SET_PAUSED__ = (v) => { isPaused = !!v; };

function refreshMissionModal() {
  const listEl = document.getElementById('mission-list');
  const unlockBtn = document.getElementById('btn-unlock-all');
  if (unlockBtn && progression) {
    const free = progression.isFreeUnlockAll();
    unlockBtn.textContent = free ? '자유 해금 ON' : '순차 해금';
    unlockBtn.classList.toggle('active', free);
  }
  if (!listEl || !missions) return;
  const nextM = missions.getNextRecommendedMission();
  listEl.innerHTML = '';
  for (const m of MISSION_CATALOG) {
    const done = progression?.isMissionCompleted?.(m.id);
    const unlocked = !progression?.isMissionUnlocked || progression.isMissionUnlocked(m.id, MISSION_CATALOG);
    const isNext = nextM && nextM.id === m.id;
    const btn = document.createElement('button');
    btn.className = `mission-item${done ? ' done' : ''}${!unlocked ? ' locked' : ''}${isNext && unlocked ? ' next-up' : ''}`;
    btn.dataset.mission = m.id;
    btn.disabled = !unlocked;
    btn.innerHTML = `
      <div class="mi-head">
        <strong><span class="mi-ch">${unlocked ? m.ch : '🔒 ' + m.ch}</span>${m.title}${done ? ' ✓' : isNext ? ' · 추천' : ''}</strong>
        <span class="mi-pay">+¥${m.reward.toLocaleString()}</span>
      </div>
      <p>${m.desc}</p>
      <div class="mi-meta">${m.act} · ${m.district} · +${m.xp} XP</div>
      <div class="mi-bonus">${m.bonusRewardText || ''}</div>
    `;
    btn.addEventListener('click', () => {
      if (!unlocked) {
        hud.showNotification('이전 챕터를 먼저 완료하거나 상단 자유 해금을 켜세요');
        return;
      }
      audio.unlock();
      missions.startMission(m.id, vehicles, hud, audio);
      document.getElementById('mission-modal')?.classList.add('hidden');
    });
    listEl.appendChild(btn);
  }
}

function findNearestNpc(maxDist = 4.2) {
  if (!player) return null;
  let best = null, bestD = maxDist;
  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (!p || p.dead || p.knockedTimer > 0) continue;
    const d = Math.hypot(p.x - player.x, p.z - player.z);
    if (d < bestD) { bestD = d; best = p; }
  }
  return best;
}

function findNearestVehicle(maxDist = 5.6) {
  let best = null, bestD = maxDist;
  for (const v of vehicles) {
    if (v.destroyed) continue;
    const d = Math.hypot(v.x - player.x, v.z - player.z);
    if (d < bestD) { bestD = d; best = v; }
  }
  return best;
}

function isNearArmory() {
  if (!city?.armoryPos || !player || player.vehicle) return false;
  return Math.hypot(player.x - city.armoryPos.x, player.z - city.armoryPos.z) < city.armoryRadius;
}

function refreshArmoryUI() {
  const cashEl = document.getElementById('armory-cash-val');
  if (cashEl && player) cashEl.textContent = `¥${player.cash.toLocaleString()}`;
  if (!progression) return;
  const up = progression.getUpgrades();
  const fmt = (kind, label, lv) => {
    const p = progression.getUpgradePrice(kind);
    const lEl = document.getElementById(`lbl-${kind}`);
    const pEl = document.getElementById(`price-${kind}`);
    if (lEl) lEl.textContent = p === null ? `${label} (MAX Lv.${lv})` : `${label} (Lv.${lv} → ${lv + 1})`;
    if (pEl) pEl.textContent = p === null ? 'MAX' : `¥${p.toLocaleString()}`;
  };
  fmt('kevlar', '피하 장갑 강화', up.kevlarLv);
  fmt('firepower', '화력·장전 오버클럭', up.firepowerLv);
  fmt('overdrive', '산데비스탄 코어', up.overdriveLv);
}

function openArmoryModal() {
  refreshArmoryUI();
  document.getElementById('armory-modal')?.classList.remove('hidden');
}

function handleInteractOrVehicle() {
  if (gameState !== 'playing') return;
  if (!player.vehicle && isNearArmory()) {
    openArmoryModal();
    return;
  }
  if (!player.vehicle) {
    const trigger = missions.getNearbyMissionTrigger(player.x, player.z);
    if (trigger) {
      missions.startMission(trigger.id, vehicles, hud, audio);
      return;
    }
  }
  if (player.vehicle) {
    const v = player.vehicle;
    player.x = v.x - Math.cos(v.heading) * (v.spec.width * 0.98);
    player.z = v.z + Math.sin(v.heading) * (v.spec.width * 0.98);
    player.y = v.y;
    player.heading = v.heading;
    if (player.charHandle) player.charHandle.body.setTranslation({ x: player.x, y: player.y + 0.9, z: player.z }, true);
    player.vehicle = null;
    player.invulnTimer = Math.max(player.invulnTimer, 0.85);
    camTransitionLerp = 0.08;
    v.driverType = 'none';
    v.isOccupied = false;
    player.setVisible(true);
    controls.setModeUI(false);
    return;
  }
  const near = findNearestVehicle(5.8);
  if (!near) return;
  if (near.driverType === 'civilian' || near.driverType === 'police') {
    const wasPolice = near.driverType === 'police' || isActualPoliceVehicle(near);
    const tough = !wasPolice && Math.random() < 0.35;
    peds.push(spawnFleeingPed(scene, assets, near.x + Math.cos(near.heading) * 2.4, near.z - Math.sin(near.heading) * 2.4, Math.cos(near.heading), -Math.sin(near.heading), tough));
    police.addHeat(wasPolice ? 140 : (missions.isActive() ? 22 : 46));
    player.cash += wasPolice ? 0 : 120;
    hud.showNotification(wasPolice ? '공안 차량 탈취! 수배 +2★' : tough ? '차량 탈취! 격분한 운전자가 반격합니다!' : '차량 탈취! 수배 +1★');
  }
  player.vehicle = near;
  player.isAds = false;
  camTransitionLerp = 0.08;
  near.driverType = 'player';
  near.isOccupied = true;
  player.setVisible(false);
  camYaw = near.heading + Math.PI;
  controls.setModeUI(true);
}

/**
 * Ray-sphere / ray-cylinder hit detection from camera crosshair into the 3D world
 * against Foot Cops, Rogue Mission Targets, Drones, Pedestrians, Vehicles,
 * Explosive Barrels/Props, and City Buildings — with gentle mobile sticky aim-assist!
 */
function raycastAim(maxRange = 64, spreadAngle = 0) {
  aimOrigin.copy(camera.position);
  camera.getWorldDirection(aimDir);
  if (spreadAngle > 0) {
    aimDir.x += (Math.random() - 0.5) * spreadAngle;
    aimDir.y += (Math.random() - 0.5) * spreadAngle;
    aimDir.z += (Math.random() - 0.5) * spreadAngle;
    aimDir.normalize();
  }

  let bestT = maxRange;
  let bestHit = null;

  const testSphere = (cx, cy, cz, r, kind, idx, obj, isHeadshot = false) => {
    const ox = cx - aimOrigin.x, oy = cy - aimOrigin.y, oz = cz - aimOrigin.z;
    const proj = ox * aimDir.x + oy * aimDir.y + oz * aimDir.z;
    if (proj < 1.2 || proj > bestT) return;
    const perpSq = (ox * ox + oy * oy + oz * oz) - proj * proj;
    if (perpSq <= r * r) {
      bestT = proj;
      bestHit = { kind, idx, obj, isHeadshot, x: aimOrigin.x + aimDir.x * proj, y: aimOrigin.y + aimDir.y * proj, z: aimOrigin.z + aimDir.z * proj };
    }
  };

  const mobileAssist = isMobile ? 1.35 : 1.0;
  // 1. Foot Police Officers (Headshot first, then body)
  const cops = police.getFootCops();
  for (let i = 0; i < cops.length; i++) {
    if (cops[i].dead) continue;
    testSphere(cops[i].x, 1.62, cops[i].z, 0.34 * mobileAssist, 'cop', i, cops[i], true);
    testSphere(cops[i].x, 1.15, cops[i].z, 1.08 * mobileAssist, 'cop', i, cops[i], false);
  }
  // 2. Mission Rogue Enforcers & Bosses (Headshot first, then body)
  const rogues = missions.getRogues();
  for (let i = 0; i < rogues.length; i++) {
    if (rogues[i].dead) continue;
    const hy = rogues[i].isBoss ? 1.88 : 1.62;
    testSphere(rogues[i].x, hy, rogues[i].z, (rogues[i].isBoss ? 0.42 : 0.34) * mobileAssist, 'rogue', i, rogues[i], true);
    testSphere(rogues[i].x, 1.22, rogues[i].z, (rogues[i].isBoss ? 1.25 : 1.08) * mobileAssist, 'rogue', i, rogues[i], false);
  }
  // 3. Police Drones
  const drones = police.getDrones();
  for (let i = 0; i < drones.length; i++) {
    testSphere(drones[i].x, drones[i].y, drones[i].z, 2.35 * mobileAssist, 'drone', i, drones[i], false);
  }
  // 4. Civilians
  for (let i = 0; i < peds.length; i++) {
    if (peds[i].knockedTimer > 0) continue;
    testSphere(peds[i].x, 1.62, peds[i].z, 0.32 * mobileAssist, 'ped', i, peds[i], true);
    testSphere(peds[i].x, 1.12, peds[i].z, 0.88, 'ped', i, peds[i], false);
  }
  // 5. All Vehicles
  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    if (v.destroyed || v === player.vehicle) continue;
    testSphere(v.x, v.y + 0.9, v.z, Math.max(1.5, v.radius * 1.1), 'vehicle', i, v);
  }
  // 6. Shootable Explosive Barrels & Cones
  for (let i = 0; i < city.destructibles.length; i++) {
    const d = city.destructibles[i];
    if (!d.knocked) testSphere(d.x, 0.75, d.z, 0.9, 'prop', i, d);
  }
  // 7. Building AABB Ray Intersection
  for (let i = 0; i < city.colliders.length; i++) {
    const b = city.colliders[i];
    const tMinX = (b.minX - aimOrigin.x) / (aimDir.x || 1e-6);
    const tMaxX = (b.maxX - aimOrigin.x) / (aimDir.x || 1e-6);
    const t1 = Math.min(tMinX, tMaxX), t2 = Math.max(tMinX, tMaxX);
    const tMinZ = (b.minZ - aimOrigin.z) / (aimDir.z || 1e-6);
    const tMaxZ = (b.maxZ - aimOrigin.z) / (aimDir.z || 1e-6);
    const t3 = Math.min(tMinZ, tMaxZ), t4 = Math.max(tMinZ, tMaxZ);
    const tNear = Math.max(t1, t3);
    const tFar = Math.min(t2, t4);
    if (tFar >= tNear && tNear > 1.0 && tNear < bestT) {
      const hy = aimOrigin.y + aimDir.y * tNear;
      if (hy >= 0 && hy <= (b.maxY || 40)) {
        bestT = tNear;
        const hx = aimOrigin.x + aimDir.x * tNear;
        const hz = aimOrigin.z + aimDir.z * tNear;
        const nx = t1 >= t3 ? (aimDir.x > 0 ? -1 : 1) : 0;
        const nz = t3 > t1 ? (aimDir.z > 0 ? -1 : 1) : 0;
        bestHit = { kind: 'building', idx: i, obj: b, x: hx, y: hy, z: hz, nx, ny: 0, nz };
      }
    }
  }
  // 8. Ground plane intersection (y = 0.05)
  if (aimDir.y < -0.01) {
    const tG = (0.05 - aimOrigin.y) / aimDir.y;
    if (tG > 1.0 && tG < bestT) {
      bestT = tG;
      bestHit = { kind: 'ground', idx: -1, obj: null, x: aimOrigin.x + aimDir.x * tG, y: 0.05, z: aimOrigin.z + aimDir.z * tG, nx: 0, ny: 1, nz: 0 };
    }
  }

  const endX = bestHit ? bestHit.x : aimOrigin.x + aimDir.x * bestT;
  const endY = bestHit ? bestHit.y : Math.max(0.2, aimOrigin.y + aimDir.y * bestT);
  const endZ = bestHit ? bestHit.z : aimOrigin.z + aimDir.z * bestT;
  return { hit: bestHit, endX, endY, endZ };
}

function findMeleeTarget(maxDist = 4.4) {
  const fx = -Math.sin(camYaw);
  const fz = -Math.cos(camYaw);
  let best = null;
  let bestScore = Infinity;

  const evalCand = (x, z, priorityBias = 0) => {
    const dx = x - player.x;
    const dz = z - player.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.05 || d > maxDist) return;
    const dot = (dx * fx + dz * fz) / d;
    if (dot < -0.25) return;
    const score = d + priorityBias - dot * 1.1;
    if (score < bestScore) { bestScore = score; best = { x, z, d, dx: dx / d, dz: dz / d }; }
  };

  for (const r of missions.getRogues()) if (!r.dead) evalCand(r.x, r.z, 0);
  for (const c of police.getFootCops()) if (!c.dead) evalCand(c.x, c.z, 0.25);
  for (const p of peds) if (p.knockedTimer <= 0 && p.state === 'fight') evalCand(p.x, p.z, 0.35);
  if (!best) {
    for (const p of peds) if (p.knockedTimer <= 0) evalCand(p.x, p.z, 1.0);
    for (const d of city.destructibles) if (!d.knocked) evalCand(d.x, d.z, 1.4);
  }
  return best;
}

function handleMeleeAttack() {
  if (gameState !== 'playing' || player.vehicle) return;
  const triggered = player.triggerMelee();
  if (!triggered) return;

  const isFinisher = triggered.step === 2;
  const locked = findMeleeTarget(4.4);
  if (locked) {
    player.heading = Math.atan2(locked.dx, locked.dz);
    if (locked.d > 1.2) {
      const closeDist = Math.max(0, locked.d - 1.15);
      const lungeSpd = Math.min(18.5, closeDist / 0.14);
      player.lungeVx = locked.dx * lungeSpd;
      player.lungeVz = locked.dz * lungeSpd;
      player.lungeTimer = 0.14;
    }
  }

  const fx = Math.sin(player.heading), fz = Math.cos(player.heading);
  const hitX = player.x + fx * (isFinisher ? 1.65 : 1.45);
  const hitZ = player.z + fz * (isFinisher ? 1.65 : 1.45);
  const reach = isFinisher ? 2.95 : 2.55;
  const dmg = Math.round((isFinisher ? 52 : 30) * (player.damageMult || 1));
  const hitOpts = { isHeavy: isFinisher };
  let landed = false;
  let killed = false;

  // Vivid 3D cyber crescent slash arc on EVERY swing
  effects.spawnMeleeSlash(player.x + fx * 0.85, player.y + 1.12, player.z + fz * 0.85, player.heading, triggered.step);

  const inArc = (tx, tz) => {
    const dx = tx - player.x;
    const dz = tz - player.z;
    const d = Math.hypot(dx, dz);
    if (d > reach) return false;
    if (d < 0.85) return true;
    return (dx * fx + dz * fz) / d > -0.05;
  };

  // Hit Foot Cops
  const cops = police.getFootCops();
  for (let i = 0; i < cops.length; i++) {
    const c = cops[i];
    if (!c.dead && inArc(c.x, c.z)) {
      landed = true;
      hud.spawnWorldPopup(c.x, 2.05, c.z, isFinisher ? `KO! -${dmg}` : `-${dmg}`, isFinisher ? 'crit' : 'hit');
      if (police.hitFootCop(i, dmg, fx, fz, effects, hitOpts)) {
        killed = true; police.addHeat(45);
        const aw = progression.award('격투 제압', 180, 45, { player, hud, audio });
        progression.addOverdrive(14);
        hud.spawnWorldPopup(c.x, 2.45, c.z, `+¥${aw.cashGain}`, 'kill');
      }
    }
  }
  // Hit Mission Rogues / Street Events
  const rogues = missions.getRogues();
  for (let i = 0; i < rogues.length; i++) {
    const r = rogues[i];
    if (!r.dead && inArc(r.x, r.z)) {
      landed = true;
      hud.spawnWorldPopup(r.x, 2.05, r.z, isFinisher ? `KO! -${dmg}` : `-${dmg}`, isFinisher ? 'crit' : 'hit');
      const res = missions.hitRogue(i, dmg, fx, fz, effects, player, hud, audio, vehicles, hitOpts);
      if (res.killed) {
        killed = true;
        const aw = progression.award('격투 처치', r.isBoss ? 500 : 120, r.isBoss ? 180 : 40, { player, hud, audio });
        progression.addOverdrive(r.isBoss ? 30 : 14);
        hud.spawnWorldPopup(r.x, 2.5, r.z, `KO +¥${aw.cashGain}`, 'kill');
      }
    }
  }
  // Hit Pedestrians
  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    if (p.knockedTimer <= 0 && inArc(p.x, p.z)) {
      landed = true;
      if (damagePedestrian(p, dmg, fx, fz, effects, hitOpts)) {
        killed = true; police.addHeat(34);
      } else {
        police.addHeat(16);
      }
    }
  }
  // Hit Props
  for (const d of city.destructibles) {
    if (!d.knocked && inArc(d.x, d.z)) {
      landed = true;
      d.knocked = true; d.vx = fx * 10; d.vy = 5; d.vz = fz * 10; d.rotVel = 10; d.respawnTimer = 18;
    }
  }

  audio.playMelee(landed, isFinisher);
  if (landed) {
    effects.spawnMeleeImpact(hitX, player.y + 1.15, hitZ, triggered.step);
    effects.addShake(isFinisher ? 0.34 : 0.16);
    camFovKick = Math.min(3.5, camFovKick + (isFinisher ? 2.6 : 0.9));
    camRollKick += (triggered.step === 1 ? -1 : 1) * (isFinisher ? 0.028 : 0.014);
    if (isFinisher || killed) impactPulse = Math.max(impactPulse, isFinisher ? 0.85 : 0.6);
    hud.flashHitmarker(killed ? 'kill' : isFinisher ? 'crit' : 'hit');
    audio.playHitmarker(killed, isFinisher);
    hitstopTimer = killed || isFinisher ? 0.052 : 0.026;
  }
}

function handleFire() {
  if (gameState !== 'playing' || player.vehicle) return;
  const spec = player.getWeaponSpec();
  if (!spec.isGun) {
    handleMeleeAttack();
    return;
  }
  if (player.shootCooldown > 0 || player.reloadTimer > 0) return;

  const mag = player.ammoInMag[spec.id] || 0;
  if (mag <= 0) {
    if (player.startReload()) {
      audio.playReload();
      hud.showNotification('자동 재장전 중...');
    } else {
      hud.showNotification('탄약 부족! 구룡 무기 상점(賽博軍火)에서 보급하세요');
    }
    return;
  }

  player.ammoInMag[spec.id] = mag - 1;
  player.shootCooldown = spec.fireRate;
  player.aimHoldTimer = 1.65;
  player.recoil = Math.min(1.0, player.recoil + spec.recoilKick);
  // Spring-recovering camera recoil kick (no permanent upward pitch drift!)
  recoilPitchOffset = Math.min(0.14, recoilPitchOffset + spec.recoilKick * 0.026);
  camFovKick = Math.min(3.5, camFovKick + (spec.id === 'shotgun' || spec.id === 'railgun' ? 2.4 : spec.id === 'pistol' ? 0.8 : 0.42));

  player.heading = Math.atan2(-Math.sin(camYaw), -Math.cos(camYaw));
  player.getMuzzleWorldPos(muzzlePos);

  const rightX = Math.cos(camYaw);
  const rightZ = -Math.sin(camYaw);
  audio.playGunshot(spec.id);
  effects.spawnMuzzleFlash(
    muzzlePos.x, muzzlePos.y, muzzlePos.z,
    spec.muzzleColor,
    spec.id === 'shotgun' || spec.id === 'railgun' ? 1.38 : 0.94,
    rightX, rightZ
  );
  effects.addShake(spec.recoilKick * 0.2);
  panicNearbyPedestrians(peds, player.x, player.z, 30, missions.isActive() || !!missions.getStreetEventObjective());

  let anyHit = false;
  let anyKill = false;
  let anyHeadshot = false;
  let maxShotHeat = 0;
  let maxNonLethalHeat = 0;
  const fx = Math.sin(player.heading), fz = Math.cos(player.heading);
  const baseDmg = spec.damage * (player.damageMult || 1);
  const isHeavyGun = spec.id === 'shotgun' || spec.id === 'railgun';
  const tracerThick = spec.id === 'railgun' ? 2.5 : 1.0;

  for (let p = 0; p < spec.pellets; p++) {
    const res = raycastAim(spec.range, spec.spread * (player.isAds ? 0.52 : 1.0));
    effects.spawnTracer(muzzlePos.x, muzzlePos.y, muzzlePos.z, res.endX, res.endY, res.endZ, spec.tracerColor, tracerThick);

    const h = res.hit;
    if (!h) continue;
    const isCrit = !!h.isHeadshot;
    const dmg = Math.round(baseDmg * (isCrit ? 2.2 : 1.0));
    const hitOpts = { isCrit, isHeavy: isHeavyGun, dirX: fx, dirZ: fz };

    if (h.kind === 'cop') {
      anyHit = true;
      if (isCrit) anyHeadshot = true;
      hud.spawnWorldPopup(h.x, h.y + 0.35, h.z, isCrit ? `CRIT -${dmg}` : `-${dmg}`, isCrit ? 'crit' : 'hit');
      if (police.hitFootCop(h.idx, dmg, fx, fz, effects, hitOpts)) {
        anyKill = true;
        maxShotHeat = Math.max(maxShotHeat, 34);
        const aw = progression.award(isCrit ? '헤드샷!' : '공안 제압', isCrit ? 220 : 140, isCrit ? 60 : 38, { player, hud, audio });
        progression.addOverdrive(isCrit ? 20 : 12);
        hud.spawnWorldPopup(h.x, h.y + 0.72, h.z, `+¥${aw.cashGain}`, 'kill');
      } else {
        maxNonLethalHeat = Math.max(maxNonLethalHeat, 10);
      }
    } else if (h.kind === 'rogue') {
      anyHit = true;
      if (isCrit) anyHeadshot = true;
      hud.spawnWorldPopup(h.x, h.y + 0.35, h.z, isCrit ? `CRIT -${dmg}` : `-${dmg}`, isCrit ? 'crit' : 'hit');
      const rRes = missions.hitRogue(h.idx, dmg, fx, fz, effects, player, hud, audio, vehicles, hitOpts);
      if (rRes.killed) {
        anyKill = true;
        const isBoss = !!rRes.rogue?.isBoss;
        const aw = progression.award(isBoss ? '보스 처치!' : isCrit ? '헤드샷!' : '갱단 제압', isBoss ? 600 : isCrit ? 180 : 110, isBoss ? 180 : isCrit ? 52 : 34, { player, hud, audio });
        progression.addOverdrive(isBoss ? 36 : isCrit ? 18 : 11);
        hud.spawnWorldPopup(h.x, h.y + 0.78, h.z, `${isBoss ? 'BOSS ' : ''}+¥${aw.cashGain}`, 'kill');
      }
    } else if (h.kind === 'drone') {
      anyHit = true;
      hud.spawnWorldPopup(h.x, h.y + 0.4, h.z, `-${dmg}`, 'hit');
      if (police.hitDrone(h.idx, dmg, effects)) {
        anyKill = true; audio.playExplosion();
        maxShotHeat = Math.max(maxShotHeat, 42);
        const aw = progression.award('드론 격추', 500, 90, { player, hud, audio });
        progression.addOverdrive(18);
        hud.spawnWorldPopup(h.x, h.y + 0.9, h.z, `+¥${aw.cashGain}`, 'kill');
      }
    } else if (h.kind === 'ped') {
      anyHit = true;
      if (isCrit) anyHeadshot = true;
      if (damagePedestrian(h.obj, dmg, fx, fz, effects, hitOpts)) {
        anyKill = true;
        maxShotHeat = Math.max(maxShotHeat, missions.isActive() ? 18 : 34);
      } else {
        maxNonLethalHeat = Math.max(maxNonLethalHeat, 10);
      }
    } else if (h.kind === 'vehicle') {
      anyHit = true;
      const vDmg = Math.round(dmg * (spec.id === 'railgun' ? 1.35 : 0.9));
      h.obj.hp -= vDmg;
      effects.spawnHitImpact(h.x, h.y, h.z, false, hitOpts);
      hud.spawnWorldPopup(h.x, h.y + 0.5, h.z, `-${vDmg}`, 'hit');
      if (h.obj.driverType !== 'mission' && !h.obj.isMissionProtected) {
        if (isActualPoliceVehicle(h.obj)) maxNonLethalHeat = Math.max(maxNonLethalHeat, 18);
        else if (h.obj.driverType === 'civilian') maxNonLethalHeat = Math.max(maxNonLethalHeat, 6);
      }
    } else if (h.kind === 'prop') {
      anyHit = true;
      const d = h.obj;
      d.hp -= dmg;
      effects.spawnSparks(h.x, h.y, h.z, 8, -fx, -fz);
      if (d.hp <= 0) {
        d.knocked = true; d.respawnTimer = 18;
        if (d.explosive) {
          d.mesh.visible = false;
          effects.spawnExplosion(d.x, 0.8, d.z);
          audio.playExplosion();
          if (!missions.isActive()) maxNonLethalHeat = Math.max(maxNonLethalHeat, 14);
          applyExplosionDamage(d.x, d.z, 8.0, 95);
          anyKill = true;
        } else {
          d.vx = fx * 12; d.vy = 5; d.vz = fz * 12; d.rotVel = 12;
        }
      }
    } else if (h.kind === 'building' || h.kind === 'ground') {
      effects.spawnHitImpact(h.x, h.y, h.z, false, { dirX: fx, dirZ: fz });
      effects.spawnBulletMark?.(h.x, h.y, h.z, h.nx ?? 0, h.ny ?? 1, h.nz ?? 0);
    }
  }

  // Apply heat ONCE per shot (fixes shotgun 6x pellet spam bug!)
  if (maxShotHeat > 0) {
    police.addHeat(maxShotHeat);
  } else if (maxNonLethalHeat > 0 && gunHeatCooldown <= 0) {
    police.addHeat(maxNonLethalHeat);
    gunHeatCooldown = 0.55;
  }

  if (anyHit) {
    hud.flashHitmarker(anyKill ? 'kill' : anyHeadshot ? 'crit' : 'hit');
    if (anyHeadshot) { audio.playHeadshot(); impactPulse = Math.max(impactPulse, 0.72); }
    else audio.playHitmarker(anyKill, anyHeadshot);
    if (anyKill) { hitstopTimer = 0.042; impactPulse = Math.max(impactPulse, 0.65); }
    else if (anyHeadshot || isHeavyGun) hitstopTimer = 0.024;
  }
  if (player.ammoInMag[spec.id] === 0 && (player.ammoReserve[spec.id] || 0) > 0) {
    player.startReload();
    audio.playReload();
  }
}

function applyExplosionDamage(ex, ez, radius, dmg) {
  camFovKick = Math.min(3.5, camFovKick + 2.8);
  impactPulse = Math.max(impactPulse, 1.0);
  const cops = police.getFootCops();
  for (let ci = 0; ci < cops.length; ci++) {
    const c = cops[ci];
    if (!c.dead && Math.hypot(c.x - ex, c.z - ez) < radius) {
      if (police.hitFootCop(ci, dmg, c.x - ex, c.z - ez, effects, { isHeavy: true })) {
        progression.award('폭발 제압', 180, 48, { player, hud, audio });
        progression.addOverdrive(14);
      }
    }
  }
  const rogues = missions.getRogues();
  for (let ri = 0; ri < rogues.length; ri++) {
    const r = rogues[ri];
    if (!r.dead && Math.hypot(r.x - ex, r.z - ez) < radius) {
      const res = missions.hitRogue(ri, dmg, r.x - ex, r.z - ez, effects, player, hud, audio, vehicles, { isHeavy: true });
      if (res.killed) {
        progression.award('폭발 처치', r.isBoss ? 600 : 150, r.isBoss ? 180 : 45, { player, hud, audio });
        progression.addOverdrive(18);
      }
    }
  }
  const drones = police.getDrones();
  for (let di = 0; di < drones.length; di++) {
    const dr = drones[di];
    if (Math.hypot(dr.x - ex, dr.z - ez) < radius + 2.5) {
      if (police.hitDrone(di, dmg, effects)) progression.award('드론 격추', 500, 90, { player, hud, audio });
    }
  }
  for (const v of vehicles) {
    if (!v.destroyed && Math.hypot(v.x - ex, v.z - ez) < radius + 1.2) {
      v.hp -= dmg * 1.15;
    }
  }
}

function handleThrowGrenade() {
  if (gameState !== 'playing') return;
  if ((player.grenades || 0) <= 0) {
    hud.showNotification('EMP 수류탄이 없습니다! 무기 상점(賽博軍火)에서 구매하세요');
    return;
  }
  player.grenades--;
  progression.save(player);
  const ox = player.vehicle ? player.vehicle.x : player.x;
  const oy = player.vehicle ? player.vehicle.y + 1.6 : player.y + 1.5;
  const oz = player.vehicle ? player.vehicle.z : player.z;
  let dirX = -Math.sin(camYaw), dirZ = -Math.cos(camYaw);
  if (player.vehicle) { dirX = Math.sin(player.vehicle.heading); dirZ = Math.cos(player.vehicle.heading); }
  effects.throwGrenade(ox + dirX * 0.8, oy, oz + dirZ * 0.8, dirX * 19.5, 7.8, dirZ * 19.5);
  audio.playMelee(false);
  hud.showNotification(`EMP 파쇄 수류탄 투척! (남은 수량 ${player.grenades})`);
}

function handleDriveByFire() {
  if (gameState !== 'playing' || !player.vehicle || player.shootCooldown > 0) return;
  player.shootCooldown = 0.14;
  const v = player.vehicle;
  const ox = v.x, oy = v.y + 1.15, oz = v.z;
  let best = null, bestD = 50, kind = 'none', idx = -1;

  // Priority: Mission Rogues -> Hostile Mission Vehicles -> Police Drones -> Foot Cops -> Police Cars
  const rogues = missions.getRogues();
  for (let i = 0; i < rogues.length; i++) {
    const r = rogues[i];
    if (r.dead) continue;
    const d = Math.hypot(r.x - ox, r.z - oz);
    if (d < bestD) { bestD = d; best = { x: r.x, y: 1.25, z: r.z }; kind = 'rogue'; idx = i; }
  }
  const hostiles = missions.getHostileVehicles();
  for (let i = 0; i < hostiles.length; i++) {
    const hv = hostiles[i];
    if (!hv || hv.destroyed || hv === v) continue;
    const d = Math.hypot(hv.x - ox, hv.z - oz);
    if (d < bestD) { bestD = d; best = { x: hv.x, y: 1.1, z: hv.z }; kind = 'hveh'; idx = i; }
  }
  for (let i = 0; i < police.getDrones().length; i++) {
    const dr = police.getDrones()[i];
    const d = Math.hypot(dr.x - ox, dr.z - oz);
    if (d < bestD) { bestD = d; best = dr; kind = 'drone'; idx = i; }
  }
  for (let i = 0; i < police.getFootCops().length; i++) {
    const c = police.getFootCops()[i];
    if (c.dead) continue;
    const d = Math.hypot(c.x - ox, c.z - oz);
    if (d < bestD) { bestD = d; best = { x: c.x, y: 1.2, z: c.z }; kind = 'cop'; idx = i; }
  }
  for (let i = 0; i < vehicles.length; i++) {
    const ov = vehicles[i];
    if (ov === v || ov.destroyed || !ov.spec.isPolice) continue;
    const d = Math.hypot(ov.x - ox, ov.z - oz);
    if (d < bestD) { bestD = d; best = { x: ov.x, y: 1.0, z: ov.z }; kind = 'vehicle'; idx = i; }
  }

  audio.playGunshot('smg');
  effects.spawnMuzzleFlash(ox, oy, oz, 0xffc857, 0.8);
  const dmg = Math.round(24 * (player.damageMult || 1));
  if (best) {
    effects.spawnTracer(ox, oy, oz, best.x, best.y, best.z, 0xffd166);
    hud.flashHitmarker(false);
    audio.playHitmarker(false);
    if (kind === 'rogue') {
      const res = missions.hitRogue(idx, dmg, best.x - ox, best.z - oz, effects, player, hud, audio, vehicles);
      if (res.killed) progression.award('드라이브바이', 150, 42, { player, hud, audio });
    } else if (kind === 'hveh') {
      hostiles[idx].hp -= dmg * 1.1;
      effects.spawnSparks(best.x, best.y, best.z, 6);
    } else if (kind === 'drone') {
      if (police.hitDrone(idx, dmg, effects)) { audio.playExplosion(); progression.award('드론 격추', 500, 90, { player, hud, audio }); }
      if (gunHeatCooldown <= 0) { police.addHeat(10); gunHeatCooldown = 0.55; }
    } else if (kind === 'cop') {
      police.hitFootCop(idx, dmg, best.x - ox, best.z - oz, effects);
      if (gunHeatCooldown <= 0) { police.addHeat(10); gunHeatCooldown = 0.55; }
    } else if (kind === 'vehicle') {
      vehicles[idx].hp -= dmg * 0.9; effects.spawnSparks(best.x, best.y, best.z, 6);
      if (isActualPoliceVehicle(vehicles[idx]) && gunHeatCooldown <= 0) { police.addHeat(10); gunHeatCooldown = 0.55; }
    }
  } else {
    effects.spawnTracer(ox, oy, oz, ox + Math.sin(v.heading) * 32, oy, oz + Math.cos(v.heading) * 32, 0xffd166);
  }
}

function triggerEndState(kind) {
  if (gameState !== 'playing') return;
  gameState = kind;
  if (missions?.isActive?.()) {
    missions.failMission(kind === 'busted' ? '체포됨' : '사망', vehicles, hud, audio);
  }
  const ov = document.getElementById('end-overlay');
  const title = document.getElementById('end-title');
  const sub = document.getElementById('end-sub');
  title.textContent = kind === 'busted' ? 'BUSTED' : 'WASTED';
  title.classList.toggle('busted', kind === 'busted');
  sub.textContent = kind === 'busted' ? '공안 체포 · 벌금 ¥500' : '사망 · 긴급 복원';
  ov.classList.remove('hidden');
  if (kind === 'busted') {
    player.cash = Math.max(0, player.cash - 500);
    progression?.save?.(player);
  }
}

function respawnAtPlaza() {
  police.clearWanted(vehicles);
  if (player.vehicle) { player.vehicle.driverType = 'none'; player.vehicle.isOccupied = false; player.vehicle = null; }
  player.reset(-4.5, 22);
  controls.setModeUI(false);
  const fresh = createVehicle('hypercar', 3.2, 16, Math.PI, assets, sprites, physics, 0xc8102e);
  scene.add(fresh.mesh);
  vehicles.push(fresh);
  document.getElementById('end-overlay').classList.add('hidden');
  gameState = 'playing';
  hud.showNotification('네온 광장으로 복귀했습니다');
}

// ---- UI Wiring ----
document.querySelectorAll('[data-q]').forEach((btn) => btn.addEventListener('click', () => applyQuality(btn.dataset.q)));
document.querySelectorAll('[data-set-q]').forEach((btn) => btn.addEventListener('click', () => applyQuality(btn.dataset.setQ)));
document.querySelectorAll('[data-weather]').forEach((btn) => btn.addEventListener('click', () => applyWeather(btn.dataset.weather)));
document.querySelectorAll('[data-steer]').forEach((btn) => {
  btn.addEventListener('click', () => {
    controls?.setSteerMode(btn.dataset.steer);
    document.querySelectorAll('[data-steer]').forEach((b) => b.classList.toggle('active', b === btn));
  });
});

btnStart?.addEventListener('click', () => {
  if (gameState !== 'title') return;
  audio.unlock();
  document.getElementById('title-screen').classList.add('hidden');
  document.getElementById('hud').classList.remove('hidden');
  controls.setModeUI(false);
  gameState = 'playing';
  hud.showFixerComms('첸 브로커: 신충칭에 온 걸 환영해. 🎯 의뢰 보드나 거리의 네온 비컨으로 작업을 시작해!');
});

document.getElementById('btn-settings')?.addEventListener('click', () => document.getElementById('settings-modal').classList.remove('hidden'));
document.getElementById('btn-close-settings')?.addEventListener('click', () => document.getElementById('settings-modal').classList.add('hidden'));
document.getElementById('btn-missions')?.addEventListener('click', () => {
  refreshMissionModal();
  document.getElementById('mission-modal').classList.remove('hidden');
});
document.getElementById('btn-close-missions')?.addEventListener('click', () => document.getElementById('mission-modal').classList.add('hidden'));
document.getElementById('btn-close-armory')?.addEventListener('click', () => document.getElementById('armory-modal').classList.add('hidden'));
document.getElementById('btn-respawn')?.addEventListener('click', respawnAtPlaza);

document.getElementById('btn-cancel-mission')?.addEventListener('click', () => {
  missions.cancelMission(vehicles, hud);
  document.getElementById('mission-modal').classList.add('hidden');
});
document.getElementById('btn-unlock-all')?.addEventListener('click', () => {
  const free = progression.toggleFreeUnlock();
  refreshMissionModal();
  hud.showNotification(free ? '자유 해금 ON: 모든 챕터를 바로 선택할 수 있습니다' : '스토리 순차 해금 모드로 전환되었습니다');
});

// Cyber Armory & Cyberware Shop Purchases
document.querySelectorAll('[data-buy]').forEach((btn) => {
  btn.addEventListener('click', () => {
    audio.unlock();
    const item = btn.dataset.buy;
    if (item === 'kevlar' || item === 'firepower' || item === 'overdrive') {
      progression.upgradeItem(item, player, audio, hud);
      refreshArmoryUI();
      return;
    }
    const prices = { shotgun: 1000, railgun: 2800, grenade: 350, ammo: 250, armor: 400, medkit: 300 };
    const cost = prices[item] || 0;
    if ((item === 'shotgun' || item === 'railgun') && player.ownedWeapons.has(item)) {
      hud.showNotification(`이미 ${item === 'railgun' ? '양자 레일 카빈' : '전술 샷건'}을 보유 중입니다!`);
      return;
    }
    if (item === 'grenade' && player.grenades >= player.maxGrenades) {
      hud.showNotification(`수류탄을 이미 최대치(${player.maxGrenades}발) 보유 중입니다!`);
      return;
    }
    if (player.cash < cost) {
      hud.showNotification(`현금이 부족합니다! (필요: ¥${cost.toLocaleString()})`);
      return;
    }
    player.cash -= cost;
    audio.playPickup();
    if (item === 'shotgun') {
      player.ownedWeapons.add('shotgun');
      player.ammoInMag.shotgun = 6;
      player.ammoReserve.shotgun = 36;
      player.switchWeapon('shotgun');
      hud.showNotification('전술 샷건 구매 완료 & 장착!');
    } else if (item === 'railgun') {
      player.ownedWeapons.add('railgun');
      player.ammoInMag.railgun = 8;
      player.ammoReserve.railgun = 32;
      player.switchWeapon('railgun');
      hud.showNotification('양자 레일 카빈 구매 완료 & 장착!');
    } else if (item === 'grenade') {
      player.grenades = Math.min(player.maxGrenades, player.grenades + 2);
      hud.showNotification(`EMP 파쇄 수류탄 +2발 (총 ${player.grenades}발)`);
    } else if (item === 'ammo') {
      player.ammoReserve.pistol = 120;
      player.ammoReserve.smg = 240;
      player.ammoReserve.shotgun = 42;
      player.ammoReserve.railgun = 40;
      hud.showNotification('전 무기 탄약 풀충전 완료!');
    } else if (item === 'armor') {
      player.armor = player.maxArmor;
      hud.showNotification('방탄복 100% 완충!');
    } else if (item === 'medkit') {
      player.hp = player.maxHp;
      hud.showNotification('체력 100% 회복!');
    }
    progression.save(player);
    refreshArmoryUI();
  });
});

const btnRefl = document.getElementById('btn-toggle-refl');
btnRefl?.addEventListener('click', () => {
  userReflEnabled = !userReflEnabled;
  wetRoad.setEnabled(userReflEnabled && QUALITY_PRESETS[currentQuality].planarRefl);
  btnRefl.textContent = userReflEnabled ? 'ON' : 'OFF';
  btnRefl.classList.toggle('active', userReflEnabled);
});
const btnDrs = document.getElementById('btn-toggle-drs');
btnDrs?.addEventListener('click', () => {
  drsEnabled = !drsEnabled;
  if (!drsEnabled) { renderScale = 1.0; updatePixelRatio(); }
  btnDrs.textContent = drsEnabled ? '자동 최적화' : '고정 해상도';
  btnDrs.classList.toggle('active', drsEnabled);
});
const btnSfx = document.getElementById('btn-toggle-sfx');
btnSfx?.addEventListener('click', () => {
  const next = !audio.isMuted();
  audio.setMuted(next);
  btnSfx.textContent = next ? '효과음 OFF' : '효과음 ON';
  btnSfx.classList.toggle('active', !next);
});
const btnRadio = document.getElementById('btn-toggle-radio');
btnRadio?.addEventListener('click', () => {
  const next = !audio.isRadioOn();
  audio.setRadio(next);
  btnRadio.textContent = next ? '라디오 ON' : '라디오 OFF';
  btnRadio.classList.toggle('active', next);
});
document.getElementById('btn-spawn-car')?.addEventListener('click', () => {
  const px = player.vehicle ? player.vehicle.x : player.x;
  const pz = player.vehicle ? player.vehicle.z : player.z;
  const hd = player.vehicle ? player.vehicle.heading : player.heading;
  const v = createVehicle('hypercar', px + Math.cos(hd) * 5, pz - Math.sin(hd) * 5, hd, assets, sprites, physics, 0xc8102e);
  scene.add(v.mesh);
  vehicles.push(v);
  hud.showNotification('용영 컨셉 하이퍼카가 도착했습니다!');
  document.getElementById('settings-modal').classList.add('hidden');
});
document.getElementById('btn-reset-pos')?.addEventListener('click', () => {
  respawnAtPlaza();
  document.getElementById('settings-modal').classList.add('hidden');
});
document.getElementById('btn-reset-save')?.addEventListener('click', () => {
  progression.resetSave(player);
  missions.cancelMission(vehicles, hud);
  refreshMissionModal();
  hud.showNotification('저장 진행도가 초기화되었습니다');
  document.getElementById('settings-modal').classList.add('hidden');
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  updatePixelRatio();
});

// ---- Main Loop ----
let prevTime = performance.now();
const tmpTarget = new THREE.Vector3();
const tmpCamPos = new THREE.Vector3();
let shoulderBlend = 0;

function cullByDistance(cx, cz) {
  for (let i = 0; i < vehicles.length; i++) {
    const v = vehicles[i];
    if (v === player.vehicle) { v.mesh.visible = true; continue; }
    const dSq = (v.x - cx) * (v.x - cx) + (v.z - cz) * (v.z - cz);
    v.mesh.visible = dSq < 105 * 105;
  }
  for (let i = 0; i < peds.length; i++) {
    const p = peds[i];
    const dSq = (p.x - cx) * (p.x - cx) + (p.z - cz) * (p.z - cz);
    p.mesh.visible = dSq < 64 * 64;
  }
}

function animate(now) {
  requestAnimationFrame(animate);
  if (isPaused) { prevTime = now; return; }

  const rawDt = (now - prevTime) * 0.001;
  prevTime = now;
  const dt = Math.min(0.05, Math.max(0.001, rawDt));
  const time = now * 0.001;

  fpsAccum += rawDt;
  fpsFrames++;
  if (fpsAccum >= 0.5) {
    fps = fpsFrames / fpsAccum;
    fpsAccum = 0;
    fpsFrames = 0;
  }

  if (drsEnabled && gameState === 'playing') {
    drsTimer += dt;
    if (drsTimer >= 1.5) {
      drsTimer = 0;
      if (fps > 8 && fps < 42 && renderScale > 0.68) {
        renderScale = Math.max(0.65, renderScale - 0.1);
        updatePixelRatio();
      } else if (fps > 55 && renderScale < 1.0) {
        renderScale = Math.min(1.0, renderScale + 0.08);
        updatePixelRatio();
      }
      if (fps > 8 && fps < 28 && wetRoad.isEnabled()) wetRoad.setEnabled(false);
    }
  }

  city.update(dt, time, player ? player.x : 0, player ? player.z : 0);

  if (gameState === 'title') {
    const a = time * 0.24;
    camera.position.set(3.2 + Math.cos(a) * 11.2, 2.7 + Math.sin(a * 0.7) * 0.5, 16 + Math.sin(a) * 11.2);
    camera.lookAt(3.2, 1.15, 16);
    player.mixer.update(dt);
    skyDome.update(time, camera.position);
    effects.update(dt, camera.position, city.steamVents);
    renderFrame(time, 0);
    return;
  }

  let boostAmt = 0;

  if (gameState === 'playing') {
    const od = progression.update(dt, !!player.vehicle);
    const worldDt = dt * od.worldScale;
    const playerDt = dt * od.playerScale;

    if (hitstopTimer > 0) {
      hitstopTimer = Math.max(0, hitstopTimer - dt);
      skyDome.update(time, camera.position);
      renderFrame(time, 0);
      return;
    }

    if (garageCooldown > 0) garageCooldown -= dt;
    if (nearMissCooldown > 0) nearMissCooldown -= dt;
    if (gunHeatCooldown > 0) gunHeatCooldown = Math.max(0, gunHeatCooldown - dt);
    if (pedHitHeatCd > 0) pedHitHeatCd = Math.max(0, pedHitHeatCd - dt);

    if (player.vehicle) {
      player.timeSinceHit = (player.timeSinceHit ?? 10) + dt;
      if (player.timeSinceHit > 6.5 && player.hp > 0 && player.hp < player.maxHp * 0.55) {
        player.hp = Math.min(player.maxHp * 0.55, player.hp + 7.5 * dt);
      }
      effects.updateAimLaser(false);
      const v = player.vehicle;
      const vInput = controls.getVehicleInput();
      boostAmt = vInput.boost && v.nitro > 4 && vInput.throttle > 0.1 ? 1.0 : 0.0;
      updateVehiclePhysics(v, vInput, playerDt, city, effects, true);

      // Stunt jump bonus
      if (v.y > 1.75) {
        v._stuntAir = (v._stuntAir || 0) + playerDt;
      } else if (v._stuntAir > 0.35 && v.y < 0.35) {
        const bonus = Math.min(800, 200 + Math.round(v._stuntAir * 250));
        progression.award('스턴트 점프', bonus, 75, { player, hud, audio });
        progression.addOverdrive(20);
        audio.playPickup();
        hud.spawnWorldPopup(v.x, v.y + 2.2, v.z, `STUNT +¥${bonus}`, 'bonus');
        v._stuntAir = 0;
      } else if (v.y < 0.25) {
        v._stuntAir = 0;
      }

      // Continuous Drift Combo bonus
      if (vInput.drift && Math.abs(v.speed) > 12) {
        driftAccum += dt;
        if (driftAccum >= 1.3) {
          driftAccum = 0;
          const aw = progression.award('드리프트', 60, 18, { player, hud, audio });
          progression.addOverdrive(10);
          hud.spawnWorldPopup(v.x, v.y + 2.0, v.z, `드리프트! +¥${aw.cashGain}`, 'bonus');
        }
      } else {
        driftAccum = Math.max(0, driftAccum - dt * 0.8);
      }

      // Traffic Near-Miss high-speed bonus
      if (nearMissCooldown <= 0 && Math.abs(v.speed) > 20) {
        for (const ov of vehicles) {
          if (ov === v || ov.destroyed) continue;
          const d = Math.hypot(ov.x - v.x, ov.z - v.z);
          if (d < 3.9 && d > v.radius + ov.radius - 0.1) {
            nearMissCooldown = 1.25;
            v.nitro = Math.min(100, v.nitro + 8);
            progression.addOverdrive(8);
            const aw = progression.award('아슬아슬!', 45, 14, { player, hud, audio });
            hud.spawnWorldPopup(v.x, v.y + 2.1, v.z, `아슬아슬! +¥${aw.cashGain}`, 'bonus');
            break;
          }
        }
      }

      if (vInput.firing) handleDriveByFire();
      player.x = v.x; player.y = v.y; player.z = v.z; player.heading = v.heading;

      const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
      carHeadSpot.intensity = 24;
      carHeadSpot.color.setHex(v.spec.ledColor);
      carHeadSpot.position.set(v.x + fx * 1.9, v.y + 1.0, v.z + fz * 1.9);
      carHeadSpot.target.position.set(v.x + fx * 22, v.y, v.z + fz * 22);
      carHeadSpot.target.updateMatrixWorld();

      if (garageCooldown <= 0 && city.isNearAnyGarage(v.x, v.z)) {
        v.hp = v.maxHp; v.nitro = 100;
        const cols = [0xc8102e, 0x00b8d9, 0x1098c4, 0xf59f00, 0xe8edf5, 0x0b2545];
        v.repaint(cols[Math.floor(Math.random() * cols.length)]);
        police.clearWanted(vehicles);
        garageCooldown = 8;
        hud.showNotification('賽博改裝 · 수리 · 도색 · 수배 해제!');
      }
    } else {
      carHeadSpot.intensity = 0;
      const fInput = controls.getFootInput();
      const spec = player.getWeaponSpec();

      // Compute exact 3D crosshair aim world point BEFORE posing player & weapon
      const aimRes = raycastAim(spec.isGun ? spec.range : 25, 0);
      currentAimHit = aimRes.hit;
      aimWorldPoint.set(aimRes.endX, aimRes.endY, aimRes.endZ);

      updatePlayerOnFoot(player, fInput.moveX, fInput.moveZ, fInput.sprint, jumpRequested, playerDt, camYaw, camPitch, aimWorldPoint, city, physics);
      jumpRequested = false;

      // Clean shipped-game aiming (no unnatural floating laser stick!)
      effects.updateAimLaser(false);

      if (fInput.firing) handleFire();
    }

    for (const v of vehicles) {
      if (v === player.vehicle || v.driverType === 'police' || v.driverType === 'mission' || v.destroyed) continue;
      if (v.driverType === 'civilian') {
        if (!v.isMissionProtected && Math.hypot(v.x - player.x, v.z - player.z) > 138) {
          const rp = city.getRandomRoadPointAround(player.x, player.z, 64, 118);
          const laneOff = 3.2;
          const nx = rp.x + (rp.dirZ !== 0 ? (rp.dirZ > 0 ? laneOff : -laneOff) : 0);
          const nz = rp.z + (rp.dirX !== 0 ? (rp.dirX > 0 ? -laneOff : laneOff) : 0);
          const nh = Math.atan2(rp.dirX, rp.dirZ);
          v.x = nx; v.y = 0; v.z = nz; v.heading = nh; v.speed = 11;
          v.vx = rp.dirX * 11; v.vy = 0; v.vz = rp.dirZ * 11;
          v.aiDirX = rp.dirX; v.aiDirZ = rp.dirZ; v.aiTurnCooldown = 1.2; v.panicTimer = 0;
          if (v.phys?.body) {
            v.phys.body.setTranslation({ x: nx, y: 0.55, z: nz }, true);
            v.phys.body.setRotation({ x: 0, y: Math.sin(nh * 0.5), z: 0, w: Math.cos(nh * 0.5) }, true);
            v.phys.body.setLinvel({ x: v.vx, y: 0, z: v.vz }, true);
          }
        }
        updateVehiclePhysics(v, computeTrafficInput(v, worldDt, city, { x: player.x, z: player.z }, vehicles), worldDt, city, effects, false);
      } else {
        updateVehiclePhysics(v, { throttle: 0, brake: 0.2, steer: 0 }, worldDt, city, effects, false);
      }
    }

    if (physics) physics.step(worldDt);

    resolveVehicleCollisions(vehicles, effects, (a, b, severity) => {
      if (a === player.vehicle || b === player.vehicle) {
        audio.playCrash(Math.min(2, severity / 16));
        effects.addShake(Math.min(0.8, severity * 0.03));
        const other = a === player.vehicle ? b : a;
        if (isActualPoliceVehicle(other) && severity > 11) police.addHeat(26);
        else if (other.driverType === 'civilian' && severity > 18 && !missions.isActive()) police.addHeat(10);
        if (other.driverType === 'civilian') other.panicTimer = 8;
      }
    }, worldDt);

    for (const v of vehicles) {
      if (!v.destroyed && v.hp <= 0) {
        v.destroyed = true;
        v.repaint(0x161616);
        effects.spawnExplosion(v.x, v.y + 0.8, v.z);
        audio.playExplosion();
        if (isActualPoliceVehicle(v)) {
          police.addHeat(65);
          progression.award('공안차 파괴', 350, 75, { player, hud, audio });
          hud.showNotification('공안 차량 파괴! +¥350');
        }
        if (v === player.vehicle) { player.hp = 0; triggerEndState('wasted'); }
      }
    }

    const onPlayerShot = (dmg) => {
      const hadArmor = player.armor > 4;
      player.damage(dmg);
      hud.flashDamage(hadArmor);
      audio.playPlayerHit(hadArmor);
      effects.addShake(0.24);
      camRollKick += (Math.random() < 0.5 ? -1 : 1) * 0.02;
      impactPulse = Math.max(impactPulse, hadArmor ? 0.45 : 0.78);
      if (player.hp <= 0) triggerEndState('wasted');
    };

    updatePedestrians(
      peds, worldDt, time, player, vehicles, city, scene, police, effects, audio,
      (_ped, veh) => {
        if (veh.driverType === 'player') {
          if (pedHitHeatCd <= 0) {
            police.addHeat(missions.isActive() ? 16 : 28);
            pedHitHeatCd = 1.4;
          }
          player.cash += 40;
          effects.addShake(0.18);
        }
      },
      onPlayerShot
    );

    police.update(worldDt, time, player, vehicles, effects, audio, () => triggerEndState('busted'), onPlayerShot);
    missions.update(worldDt, time, player, vehicles, police, effects, audio, hud, onPlayerShot);

    // Pooled EMP-Frag Grenades
    effects.updateGrenades(
      worldDt,
      (gx, _gy, gz) => {
        for (const r of missions.getRogues()) if (!r.dead && Math.hypot(r.x - gx, r.z - gz) < 1.9) return true;
        for (const c of police.getFootCops()) if (!c.dead && Math.hypot(c.x - gx, c.z - gz) < 1.9) return true;
        for (const hv of missions.getHostileVehicles()) if (!hv.destroyed && Math.hypot(hv.x - gx, hv.z - gz) < 3.0) return true;
        return false;
      },
      (gx, _gy, gz) => {
        audio.playExplosion();
        if (!missions.isActive()) police.addHeat(18);
        applyExplosionDamage(gx, gz, 9.5, 135);
      }
    );

    // Collect magnetic cash / ammo / medkit / grenade pickups
    effects.updatePickups(dt, time, player.x, player.y, player.z, (pk) => {
      audio.playPickup();
      if (pk.kind === 'cash') {
        player.cash += pk.value;
        hud.spawnWorldPopup(pk.x, pk.y + 0.8, pk.z, `+¥${pk.value}`, 'bonus');
        progression.save(player);
      } else if (pk.kind === 'ammo') {
        player.ammoReserve.pistol += 18;
        player.ammoReserve.smg += 32;
        if (player.ownedWeapons.has('shotgun')) player.ammoReserve.shotgun += 6;
        if (player.ownedWeapons.has('railgun')) player.ammoReserve.railgun += 6;
        hud.showNotification('탄약 보급 획득!');
      } else if (pk.kind === 'grenade') {
        player.grenades = Math.min(player.maxGrenades, player.grenades + 1);
        hud.showNotification(`EMP 수류탄 +1 (총 ${player.grenades}발)`);
        progression.save(player);
      } else if (pk.kind === 'medkit') {
        player.hp = Math.min(player.maxHp, player.hp + 45);
        hud.showNotification('체력 회복 +45');
      }
    });

    const nearestCopDist = police.getPoliceVehicles().reduce((min, pv) => Math.min(min, Math.hypot(pv.x - player.x, pv.z - player.z)), 999);
    const sirenLevel = (player.vehicle && player.vehicle.sirenActive) ? 0.95 : police.getStars() > 0 ? Math.max(0.15, 1 - nearestCopDist / 85) : 0;
    audio.update(time, {
      inVehicle: !!player.vehicle,
      speed: player.vehicle ? player.vehicle.speed : 0,
      maxSpeed: player.vehicle ? player.vehicle.spec.maxSpeed : 45,
      boost: boostAmt > 0.5,
      sirenLevel,
      rainOn: WEATHER_PRESETS[currentWeather].rain,
    });

    if (camUserIdle > 0) camUserIdle -= dt;
    if (player.vehicle && camUserIdle <= 0) {
      let diff = (player.vehicle.heading + Math.PI) - camYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      camYaw += diff * Math.min(1, 5.2 * dt);
    }

    // Over-the-Shoulder TPS Aiming Camera + Vehicle Chase Camera!
    const wantShoulder = !player.vehicle && (player.isAds || player.aimHoldTimer > 0);
    shoulderBlend += ((wantShoulder ? 1 : 0) - shoulderBlend) * Math.min(1, 10 * dt);

    recoilPitchOffset *= Math.exp(-14 * dt);
    camFovKick *= Math.exp(-11 * dt);
    camRollKick *= Math.exp(-12 * dt);
    impactPulse *= Math.exp(-9 * dt);
    camTransitionLerp = Math.min(1.0, camTransitionLerp + dt * 2.2);

    const shake = effects.consumeShake();
    const sx = (Math.random() - 0.5) * shake * 0.6;
    const sy = (Math.random() - 0.5) * shake * 0.42;

    if (player.vehicle && cameraMode === 2) {
      const v = player.vehicle, fx = Math.sin(v.heading), fz = Math.cos(v.heading);
      camera.position.set(v.x + fx * 0.5 + sx, v.y + v.roofY + 0.1 + sy, v.z + fz * 0.5);
      camera.lookAt(v.x + fx * 30, v.y + 1.0, v.z + fz * 30);
    } else if (player.vehicle) {
      const dist = (cameraMode === 0 ? 9.6 : 6.6) + boostAmt * 1.35;
      const height = cameraMode === 0 ? 3.4 : 2.5;
      tmpTarget.set(player.x, player.y + 1.15, player.z);
      tmpCamPos.set(
        tmpTarget.x + Math.sin(camYaw) * Math.cos(camPitch) * dist,
        tmpTarget.y + Math.sin(camPitch) * dist + height * 0.3,
        tmpTarget.z + Math.cos(camYaw) * Math.cos(camPitch) * dist
      );
      camera.position.lerp(tmpCamPos, Math.min(1, (6.5 + camTransitionLerp * 5.0) * dt));
      camera.position.x += sx;
      camera.position.y += sy;
      camera.lookAt(tmpTarget);
    } else {
      const effPitch = THREE.MathUtils.clamp(camPitch - recoilPitchOffset, -0.24, 0.78);
      const dist = THREE.MathUtils.lerp(5.2, player.isAds ? 2.65 : 3.35, shoulderBlend);
      const rightOff = THREE.MathUtils.lerp(0.28, 0.78, shoulderBlend);
      const camRightX = Math.cos(camYaw);
      const camRightZ = -Math.sin(camYaw);
      const camFwdX = -Math.sin(camYaw);
      const camFwdZ = -Math.cos(camYaw);

      // Subtle grounded walk/sprint headbob (damped to 0 while aiming/ADS!)
      const footSpd = Math.hypot(player.vx, player.vz);
      if (player.onGround && footSpd > 1.2 && !player.isAds) {
        headbobTime += dt * (footSpd > 7.5 ? 12.5 : 8.5);
      }
      const bobAmt = (player.onGround && !player.isAds && footSpd > 1.2)
        ? Math.min(1, footSpd / 10) * (1 - shoulderBlend * 0.9) * 0.045
        : 0;
      const bobY = Math.sin(headbobTime) * bobAmt;
      const bobX = Math.cos(headbobTime * 0.5) * bobAmt * 0.5;

      tmpTarget.set(
        player.x + camRightX * (rightOff + bobX) + camFwdX * (shoulderBlend * 8.0),
        player.y + THREE.MathUtils.lerp(1.42, 1.56, shoulderBlend) + bobY * 0.6 - Math.sin(effPitch) * (shoulderBlend * 4.5),
        player.z + camRightZ * (rightOff + bobX) + camFwdZ * (shoulderBlend * 8.0)
      );
      tmpCamPos.set(
        player.x + camRightX * (rightOff + bobX) + Math.sin(camYaw) * Math.cos(effPitch) * dist,
        player.y + 1.58 + bobY + Math.sin(effPitch) * dist * 0.85,
        player.z + camRightZ * (rightOff + bobX) + Math.cos(camYaw) * Math.cos(effPitch) * dist
      );
      camera.position.lerp(tmpCamPos, Math.min(1, (7.5 + camTransitionLerp * 6.0) * dt));
      camera.position.x += sx;
      camera.position.y += sy;
      camera.lookAt(tmpTarget);
    }
    if (Math.abs(camRollKick) > 0.0005) camera.rotateZ(camRollKick);

    const targetFov = (player.vehicle
      ? 62 + Math.min(16, Math.abs(player.vehicle.speed) * 0.28) + boostAmt * 4.5
      : THREE.MathUtils.lerp(60, player.isAds ? 46 : 52, shoulderBlend)) + camFovKick;
    camera.fov += (targetFov - camera.fov) * Math.min(1, 12 * dt);
    camera.updateProjectionMatrix();

    const wp = WEATHER_PRESETS[currentWeather];
    sunLight.position.set(player.x + wp.sunPos[0] * 0.65, wp.sunPos[1], player.z + wp.sunPos[2] * 0.65);
    sunLight.target.position.set(player.x, 0, player.z);
    sunLight.target.updateMatrixWorld();

    const activeObj = missions.getActiveObjective(player.x, player.z);
    const streetEvObj = missions.getStreetEventObjective();
    const nextMission = missions.getNextRecommendedMission();
    const retryMissionId = missions.getRetryMissionId();

    // Update 3D Holographic GPS Arrow near player/vehicle
    if (gpsGroup) {
      let gtx = null, gtz = null, gCol = 0x00f0ff;
      if (activeObj) {
        gtx = activeObj.x; gtz = activeObj.z; gCol = 0xffd166;
      } else if (streetEvObj && Math.hypot(streetEvObj.x - player.x, streetEvObj.z - player.z) < 130) {
        gtx = streetEvObj.x; gtz = streetEvObj.z; gCol = 0xff9f1c;
      } else if (police.getStars() >= 2) {
        gtx = city.garagePos.x; gtz = city.garagePos.z; gCol = 0x00ffaa;
      } else if (nextMission) {
        gtx = nextMission.startX; gtz = nextMission.startZ; gCol = 0x00f0ff;
      }

      if (gtx !== null && gtz !== null) {
        const dx = gtx - player.x;
        const dz = gtz - player.z;
        const d = Math.hypot(dx, dz);
        if (d > 10) {
          const offset = player.vehicle ? 4.4 : 3.2;
          gpsGroup.position.set(
            player.x + (dx / d) * offset,
            player.y + 0.34 + Math.sin(time * 5.2) * 0.08,
            player.z + (dz / d) * offset
          );
          gpsGroup.rotation.y = Math.atan2(dx, dz);
          gpsArrowMat.color.setHex(gCol);
          gpsRingMat.color.setHex(gCol);
          gpsGroup.visible = true;
        } else {
          gpsGroup.visible = false;
        }
      } else {
        gpsGroup.visible = false;
      }
    }

    const aimLocked = !player.vehicle && currentAimHit && ['cop', 'rogue', 'drone', 'ped', 'vehicle', 'prop'].includes(currentAimHit.kind);
    const nearbyNpc = !player.vehicle ? findNearestNpc(4.2) : null;
    const nearMissionTrigger = !player.vehicle ? missions.getNearbyMissionTrigger(player.x, player.z) : null;
    hud.update(
      dt, time, player, vehicles, police,
      !player.vehicle ? findNearestVehicle(5.8) : null,
      isNearArmory(),
      nearbyNpc,
      nearMissionTrigger,
      getDistrictName(player.x, player.z),
      fps,
      aimLocked,
      activeObj,
      missions.getBossInfo(),
      missions.getStreetMarkers(),
      streetEvObj,
      missions.getRogues(),
      camera,
      peds,
      progression,
      nextMission,
      retryMissionId
    );

    skyDome.update(time, camera.position);
    effects.update(worldDt, camera.position, city.steamVents);
    renderFrame(time, boostAmt);
    return;
  }

  skyDome.update(time, camera.position);
  effects.update(dt, camera.position, city.steamVents);
  renderFrame(time, boostAmt);
}

function renderFrame(time, boostAmt) {
  cullByDistance(camera.position.x, camera.position.z);
  if (shadowInitialized) wetRoad.render(camera, time);
  if (gradePass) {
    gradePass.uniforms.uTime.value = time;
    gradePass.uniforms.uBoost.value += (boostAmt - gradePass.uniforms.uBoost.value) * 0.14;
    if (gradePass.uniforms.uImpact) gradePass.uniforms.uImpact.value = impactPulse;
  }
  if (composer && bloomPass && bloomPass.enabled) {
    const prevAuto = renderer.info.autoReset;
    renderer.info.autoReset = false;
    renderer.info.reset();
    composer.render();
    sceneDrawCalls = renderer.info.render.calls;
    sceneTriangles = renderer.info.render.triangles;
    renderer.info.autoReset = prevAuto;
  } else {
    renderer.render(scene, camera);
    sceneDrawCalls = renderer.info.render.calls;
    sceneTriangles = renderer.info.render.triangles;
  }
  if (!shadowInitialized) {
    shadowInitialized = true;
    wetRoad.markReady();
  }
}

boot();
