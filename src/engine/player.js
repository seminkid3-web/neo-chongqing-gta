import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';
import { SIDEWALK_HEIGHT, CELL_STRIDE } from './city.js';
import { WEAPON_SPECS, WEAPON_LIST, buildWeaponRig } from './weapons.js';

let charShadowMat = null;
function getCharShadowMat() {
  if (charShadowMat) return charShadowMat;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  g.addColorStop(0, 'rgba(0,0,0,0.68)');
  g.addColorStop(0.6, 'rgba(0,0,0,0.28)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  charShadowMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(c),
    transparent: true,
    depthWrite: false,
  });
  return charShadowMat;
}

const gearDarkMat = new THREE.MeshStandardMaterial({ color: 0x121822, roughness: 0.42, metalness: 0.72 });
const gearBoxGeo = new THREE.BoxGeometry(1, 1, 1);

function applyRimLight(material, rimHex) {
  const rimCol = new THREE.Color(rimHex);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uRimColor = { value: rimCol };
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRimColor;')
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `
        #include <emissivemap_fragment>
        float rim = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 3.0);
        totalEmissiveRadiance += uRimColor * rim * 0.55;
        `
      );
  };
  material.customProgramCacheKey = () => 'char-rim-v1';
}

function attachArchetypeGear(bones, root, archetype, visorColor) {
  const torso = bones.Spine2 || bones.Spine1 || root;
  const head = bones.Head || root;
  const glowMat = new THREE.MeshBasicMaterial({ color: visorColor });
  const addBox = (parent, sx, sy, sz, x, y, z, mat) => {
    const m = new THREE.Mesh(gearBoxGeo, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(x, y, z);
    parent.add(m);
  };
  // Bone local units vary slightly on Mixamo rigged GLBs (~0.01 vs 1.0); use bone world-agnostic root-relative scale factor
  const s = bones.Spine2 && Math.abs(bones.Spine2.position.y) > 3 ? 100 : 1;

  if (archetype === 'protagonist') {
    addBox(torso, 0.24 * s, 0.28 * s, 0.1 * s, 0, 0.08 * s, -0.15 * s, gearDarkMat);
    addBox(torso, 0.04 * s, 0.22 * s, 0.03 * s, 0, 0.08 * s, -0.205 * s, glowMat);
    addBox(torso, 0.28 * s, 0.035 * s, 0.18 * s, 0, 0.24 * s, 0, glowMat);
  } else if (archetype === 'police' || archetype === 'swat') {
    addBox(torso, 0.34 * s, 0.3 * s, 0.24 * s, 0, 0.07 * s, 0, gearDarkMat);
    addBox(torso, 0.18 * s, 0.035 * s, 0.02 * s, 0, 0.14 * s, 0.125 * s, glowMat);
    if (archetype === 'swat') {
      addBox(torso, 0.16 * s, 0.12 * s, 0.22 * s, 0.22 * s, 0.18 * s, 0, gearDarkMat);
      addBox(torso, 0.16 * s, 0.12 * s, 0.22 * s, -0.22 * s, 0.18 * s, 0, gearDarkMat);
    }
  } else if (archetype === 'triad' || archetype === 'boss') {
    addBox(torso, 0.18 * s, 0.12 * s, 0.22 * s, -0.21 * s, 0.18 * s, 0, gearDarkMat);
    addBox(torso, 0.19 * s, 0.03 * s, 0.23 * s, -0.21 * s, 0.23 * s, 0, glowMat);
    addBox(torso, 0.045 * s, 0.26 * s, 0.04 * s, 0, 0.07 * s, -0.14 * s, glowMat);
    if (archetype === 'boss') {
      const goldMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
      addBox(torso, 0.2 * s, 0.13 * s, 0.24 * s, 0.22 * s, 0.2 * s, 0, gearDarkMat);
      addBox(torso, 0.21 * s, 0.035 * s, 0.25 * s, 0.22 * s, 0.26 * s, 0, goldMat);
    }
  } else if (archetype === 'vendor') {
    addBox(head, 0.24 * s, 0.025 * s, 0.28 * s, 0, 0.11 * s, 0.04 * s, glowMat);
    addBox(torso, 0.28 * s, 0.28 * s, 0.03 * s, 0, -0.04 * s, 0.13 * s, gearDarkMat);
  }
}

export function instantiateRiggedChar(gltf, { bodyTint = 0x8ea4be, visorColor = 0x00f0ff, castShadow = false, yawFix = Math.PI, archetype = 'citizen' } = {}) {
  const root = new THREE.Group();
  const model = cloneSkinned(gltf.scene);
  model.rotation.y = yawFix;

  const bones = {};
  const bodyMats = [];
  model.traverse((obj) => {
    if (obj.isBone || (obj.name && obj.name.includes('mixamorig'))) {
      const short = obj.name.replace(/^mixamorig:?/, '');
      bones[short] = obj;
    }
    if (!obj.isMesh) return;
    obj.castShadow = castShadow;
    obj.receiveShadow = true;
    const mName = (obj.material?.name || '').toLowerCase();
    if (mName.includes('visor') || mName.includes('joints')) {
      obj.material = new THREE.MeshStandardMaterial({
        color: visorColor,
        emissive: visorColor,
        emissiveIntensity: mName.includes('visor') ? 1.2 : 0.35,
        roughness: 0.3,
        metalness: 0.6,
      });
    } else if (obj.material) {
      const m = obj.material.clone();
      if (m.color) m.color.multiply(new THREE.Color(bodyTint));
      m.envMapIntensity = 0.55;
      applyRimLight(m, visorColor);
      obj.material = m;
      if (m.emissive) bodyMats.push(m);
    }
  });

  if (archetype !== 'citizen') {
    attachArchetypeGear(bones, root, archetype, visorColor);
  }

  let wasFlashing = false;
  function setHitFlash(amount, colorHex = 0xff2244) {
    if (amount > 0.01) {
      wasFlashing = true;
      for (let i = 0; i < bodyMats.length; i++) {
        bodyMats[i].emissive.setHex(colorHex);
        bodyMats[i].emissiveIntensity = amount * 1.35;
      }
    } else if (wasFlashing) {
      wasFlashing = false;
      for (let i = 0; i < bodyMats.length; i++) {
        bodyMats[i].emissive.setHex(0x000000);
        bodyMats[i].emissiveIntensity = 0;
      }
    }
  }

  root.add(model);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.15, 1.15).rotateX(-Math.PI * 0.5),
    getCharShadowMat()
  );
  shadow.position.y = 0.03;
  root.add(shadow);

  const mixer = new THREE.AnimationMixer(model);
  const actions = {};
  for (const clip of gltf.animations || []) {
    actions[clip.name.toLowerCase()] = mixer.clipAction(clip);
  }
  const startClip = actions.idle || Object.values(actions)[0];
  if (startClip) startClip.play();
  let currentAnim = 'idle';

  function setAnim(name, timeScale = 1.0) {
    const key = name.toLowerCase();
    const next = actions[key] || actions.idle;
    if (!next) return;
    next.timeScale = timeScale;
    if (currentAnim === key) return;
    const prev = actions[currentAnim];
    next.reset().setEffectiveWeight(1).fadeIn(0.16).play();
    if (prev) prev.fadeOut(0.16);
    currentAnim = key;
  }

  function hasAnim(name) {
    return !!actions[name.toLowerCase()];
  }

  return { root, model, bones, mixer, setAnim, hasAnim, setHitFlash };
}

/**
 * Multi-Joint Keyframed Upper/Lower Body Combat & Social Animation Layer.
 * Blends realistic shoulder/clavicle/elbow/spine/hip motion ON TOP of Mixamo Walk/Run/Idle:
 * - Bladed Pistol & Two-Handed Rifle Aim + Snappy Recoil Recovery
 * - 4-Stage Magazine Reload Motion (tilt -> grab hip mag -> insert -> rack slide)
 * - Fluid 3-Hit Martial Arts Combo (Jab -> Overhand Cross -> Roundhouse Kick)
 * - NPC Social Gestures (Chatting, Calling Police, Cowering in Terror, Smooth Collapse)
 */
export function applyCombatBonePose(bones, state) {
  if (!bones) return;
  const {
    aimBlend = 0,
    aimPitch = 0,
    twoHanded = false,
    recoil = 0,
    reloadPhase = 0,
    meleePhase = 0,
    meleeStep = 0,
    airborne = 0,
    flinch = 0,
    hitVariant = 0, // 0: headshot whiplash, 1: gut-fold, 2: left shoulder spin, 3: right shoulder spin
    deathStyle = 'crumple_fwd', // 'crumple_fwd' | 'back_launch' | 'spin_fall'
    npcGesture = 'none', // 'chat' | 'call' | 'cower'
    gestureTime = 0,
    collapseProgress = 0, // 0..1 smooth knee-buckle collapse
    dodgePhase = 0, // 0..1 crisp tactical dash-roll pose
    breathTime = 0, // subtle living chest breathing
    strafeTwist = 0, // upper/lower body separation while aiming & strafing
    adsCrouch = 0, // subtle tactical knee bend while ADS
  } = state;

  // 0. Multi-Style Cinematic Death Collapse
  if (collapseProgress > 0.01) {
    const t = Math.min(1, collapseProgress);
    const e = t * t * (3 - 2 * t);
    if (deathStyle === 'back_launch') {
      // Heavy knockback / shotgun / finisher: chest arches backward, arms fling wide, legs kick up
      if (bones.Spine1) bones.Spine1.rotation.x -= 0.62 * e;
      if (bones.Spine2) bones.Spine2.rotation.x -= 0.45 * e;
      if (bones.Head) bones.Head.rotation.x -= 0.55 * e;
      if (bones.RightArm) { bones.RightArm.rotation.z -= 0.95 * e; bones.RightArm.rotation.x -= 0.8 * e; }
      if (bones.LeftArm) { bones.LeftArm.rotation.z += 0.95 * e; bones.LeftArm.rotation.x -= 0.72 * e; }
      if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= 0.42 * e;
      if (bones.LeftLeg) bones.LeftLeg.rotation.x += 0.35 * e;
      if (bones.RightUpLeg) bones.RightUpLeg.rotation.x += 0.18 * e;
      if (bones.RightLeg) bones.RightLeg.rotation.x += 0.52 * e;
    } else if (deathStyle === 'spin_fall') {
      // Crit headshot / spinning knock: dramatic torso twist + asymmetric knee buckle
      if (bones.Spine1) { bones.Spine1.rotation.y += 0.55 * e; bones.Spine1.rotation.x -= 0.32 * e; }
      if (bones.Spine2) { bones.Spine2.rotation.y += 0.45 * e; bones.Spine2.rotation.z += 0.28 * e; }
      if (bones.Head) { bones.Head.rotation.y += 0.5 * e; bones.Head.rotation.x -= 0.45 * e; }
      if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= 0.62 * e;
      if (bones.LeftLeg) bones.LeftLeg.rotation.x += 1.08 * e;
      if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= 0.22 * e;
      if (bones.RightLeg) bones.RightLeg.rotation.x += 0.48 * e;
      if (bones.RightArm) bones.RightArm.rotation.z -= 0.85 * e;
      if (bones.LeftArm) bones.LeftArm.rotation.z += 0.52 * e;
    } else {
      // 'crumple_fwd': 2-stage knee fold (0..0.5) followed by upper-body slump (0.5..1.0)
      const legStage = Math.min(1, t / 0.5);
      const legE = legStage * legStage * (3 - 2 * legStage);
      const torsoStage = Math.max(0, (t - 0.32) / 0.68);
      const torsoE = torsoStage * torsoStage * (3 - 2 * torsoStage);
      if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= 0.68 * legE;
      if (bones.LeftLeg) bones.LeftLeg.rotation.x += 1.15 * legE;
      if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= 0.48 * legE;
      if (bones.RightLeg) bones.RightLeg.rotation.x += 0.88 * legE;
      if (bones.Spine1) bones.Spine1.rotation.x += 0.48 * torsoE;
      if (bones.Spine2) bones.Spine2.rotation.x += 0.38 * torsoE;
      if (bones.Head) bones.Head.rotation.x += 0.42 * torsoE;
      if (bones.RightArm) bones.RightArm.rotation.z -= 0.58 * torsoE;
      if (bones.LeftArm) bones.LeftArm.rotation.z += 0.58 * torsoE;
    }
    return;
  }

  // 0b. Crisp Tactical Dodge Dash-Roll Lean
  if (dodgePhase > 0.01) {
    const arc = Math.sin(dodgePhase * Math.PI);
    if (bones.Spine1) bones.Spine1.rotation.x += arc * 0.72;
    if (bones.Spine2) bones.Spine2.rotation.x += arc * 0.35;
    if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= arc * 0.68;
    if (bones.LeftLeg) bones.LeftLeg.rotation.x += arc * 0.95;
    if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= arc * 0.45;
    if (bones.RightLeg) bones.RightLeg.rotation.x += arc * 0.72;
    if (bones.RightArm) bones.RightArm.rotation.x = -0.65 * arc;
    if (bones.LeftArm) bones.LeftArm.rotation.x = -0.65 * arc;
    return;
  }

  // 1. 4-Stage Keyframed Reload Animation (Overrides Aim cleanly while reloading!)
  if (reloadPhase > 0.01) {
    const p = reloadPhase;
    // Right hand holds tilted receiver steady at chest
    if (bones.Spine2) bones.Spine2.rotation.y += 0.25;
    if (bones.RightArm) {
      bones.RightArm.rotation.x = -0.95;
      bones.RightArm.rotation.z = 0.38;
    }
    if (bones.RightForeArm) {
      bones.RightForeArm.rotation.x = -0.82;
      bones.RightForeArm.rotation.y = -0.55;
    }
    // Left hand: reach hip pouch (0..0.32) -> insert mag (0.32..0.64) -> rack slide (0.64..0.88) -> recover
    let laX = -0.4, laY = -0.2, lfX = -0.5;
    if (p < 0.32) {
      const k = p / 0.32;
      laX = THREE.MathUtils.lerp(-0.9, 0.22, k);
      laY = THREE.MathUtils.lerp(-0.4, 0.15, k);
      lfX = THREE.MathUtils.lerp(-0.5, -1.15, k);
    } else if (p < 0.64) {
      const k = (p - 0.32) / 0.32;
      laX = THREE.MathUtils.lerp(0.22, -0.95, k);
      laY = THREE.MathUtils.lerp(0.15, -0.58, k);
      lfX = THREE.MathUtils.lerp(-1.15, -0.85, k);
    } else if (p < 0.88) {
      const k = Math.sin(((p - 0.64) / 0.24) * Math.PI);
      laX = -1.02 + k * 0.28;
      laY = -0.52;
      lfX = -0.92 - k * 0.32;
    } else {
      const k = (p - 0.88) / 0.12;
      laX = THREE.MathUtils.lerp(-1.02, -1.1, k);
      laY = -0.5;
      lfX = THREE.MathUtils.lerp(-0.92, -0.65, k);
    }
    if (bones.LeftArm) { bones.LeftArm.rotation.x = laX; bones.LeftArm.rotation.y = laY; }
    if (bones.LeftForeArm) bones.LeftForeArm.rotation.x = lfX;
    return;
  }

  // 2. Tactical Bladed Shooting / Aiming Stance with Clavicle & Recoil
  if (aimBlend > 0.01) {
    const a = aimBlend;
    const pitch = THREE.MathUtils.clamp(aimPitch, -0.52, 0.52);
    const kick = recoil * recoil; // crisp nonlinear snap back
    if (bones.Spine1) {
      bones.Spine1.rotation.y += 0.22 * a;
      bones.Spine1.rotation.x += (-0.06 + kick * 0.12) * a;
    }
    if (bones.Spine2) {
      bones.Spine2.rotation.y += 0.3 * a;
      bones.Spine2.rotation.x += (-0.08 + pitch * 0.32 - kick * 0.22) * a;
    }
    if (bones.Head) {
      bones.Head.rotation.y -= 0.44 * a;
      bones.Head.rotation.x += pitch * 0.28 * a;
    }
    if (bones.RightShoulder) {
      bones.RightShoulder.rotation.y += 0.12 * a;
    }
    if (bones.RightArm) {
      bones.RightArm.rotation.x = THREE.MathUtils.lerp(bones.RightArm.rotation.x, -1.36 + pitch * 0.85 - kick * 0.38, a);
      bones.RightArm.rotation.y = THREE.MathUtils.lerp(bones.RightArm.rotation.y, 0.16, a);
      bones.RightArm.rotation.z = THREE.MathUtils.lerp(bones.RightArm.rotation.z, 0.18, a);
    }
    if (bones.RightForeArm) {
      bones.RightForeArm.rotation.x = THREE.MathUtils.lerp(bones.RightForeArm.rotation.x, -0.22 - kick * 0.28, a);
      bones.RightForeArm.rotation.z = THREE.MathUtils.lerp(bones.RightForeArm.rotation.z, -0.08, a);
    }
    if (bones.LeftArm) {
      if (twoHanded) {
        bones.LeftArm.rotation.x = THREE.MathUtils.lerp(bones.LeftArm.rotation.x, -1.16 + pitch * 0.78 - kick * 0.2, a);
        bones.LeftArm.rotation.y = THREE.MathUtils.lerp(bones.LeftArm.rotation.y, -0.62, a);
        bones.LeftArm.rotation.z = THREE.MathUtils.lerp(bones.LeftArm.rotation.z, -0.32, a);
      } else {
        bones.LeftArm.rotation.x = THREE.MathUtils.lerp(bones.LeftArm.rotation.x, -1.12 + pitch * 0.72 - kick * 0.18, a);
        bones.LeftArm.rotation.y = THREE.MathUtils.lerp(bones.LeftArm.rotation.y, -0.48, a);
        bones.LeftArm.rotation.z = THREE.MathUtils.lerp(bones.LeftArm.rotation.z, -0.22, a);
      }
    }
    if (bones.LeftForeArm) {
      bones.LeftForeArm.rotation.x = THREE.MathUtils.lerp(bones.LeftForeArm.rotation.x, twoHanded ? -0.74 : -0.58, a);
      bones.LeftForeArm.rotation.z = THREE.MathUtils.lerp(bones.LeftForeArm.rotation.z, 0.42, a);
    }
  }

  // 3. Fluid 4-Phase 3-Hit Martial Arts Combo (coil -> snap strike -> impact hold -> guard recovery)
  if (meleePhase > 0.01) {
    let coil = 0;
    let swing = 0;
    if (meleePhase < 0.12) {
      coil = Math.sin((meleePhase / 0.12) * Math.PI * 0.5);
    } else if (meleePhase < 0.38) {
      const k = (meleePhase - 0.12) / 0.26;
      coil = 1 - k;
      swing = 1 - Math.pow(1 - k, 3);
    } else if (meleePhase < 0.54) {
      swing = 1.0;
    } else {
      const k = (meleePhase - 0.54) / 0.46;
      swing = Math.cos(k * Math.PI * 0.5);
    }

    if (meleeStep === 0) {
      // Step 0: Snap Jab with shoulder coil
      if (bones.Spine1) bones.Spine1.rotation.y += coil * 0.26 - swing * 0.48;
      if (bones.Spine2) { bones.Spine2.rotation.y += coil * 0.34 - swing * 0.72; bones.Spine2.rotation.x += swing * 0.2; }
      if (bones.RightArm) {
        bones.RightArm.rotation.x = THREE.MathUtils.lerp(bones.RightArm.rotation.x, -1.62 + coil * 0.42, Math.max(coil, swing));
        bones.RightArm.rotation.z += swing * 0.28 - coil * 0.18;
      }
      if (bones.RightForeArm) bones.RightForeArm.rotation.x = THREE.MathUtils.lerp(bones.RightForeArm.rotation.x, -0.1 - coil * 0.85, Math.max(coil, swing));
      if (bones.LeftArm) bones.LeftArm.rotation.x = THREE.MathUtils.lerp(bones.LeftArm.rotation.x, -0.82, swing);
    } else if (meleeStep === 1) {
      // Step 1: Spinning Overhand Cross / Elbow whip
      if (bones.Spine1) bones.Spine1.rotation.y -= coil * 0.32 - swing * 0.58;
      if (bones.Spine2) { bones.Spine2.rotation.y -= coil * 0.42 - swing * 0.88; bones.Spine2.rotation.x += swing * 0.25; }
      if (bones.LeftArm) {
        bones.LeftArm.rotation.x = THREE.MathUtils.lerp(bones.LeftArm.rotation.x, -1.64 + coil * 0.48, Math.max(coil, swing));
        bones.LeftArm.rotation.z -= swing * 0.34 - coil * 0.22;
      }
      if (bones.LeftForeArm) bones.LeftForeArm.rotation.x = THREE.MathUtils.lerp(bones.LeftForeArm.rotation.x, -0.16 - coil * 0.78, Math.max(coil, swing));
      if (bones.RightArm) bones.RightArm.rotation.x = THREE.MathUtils.lerp(bones.RightArm.rotation.x, -0.62, swing);
    } else {
      // Step 2: High Dragon Roundhouse Kick with chamber + torso lean-back
      const chamber = meleePhase < 0.24 ? Math.sin((meleePhase / 0.24) * Math.PI) : 0;
      if (bones.Spine1) { bones.Spine1.rotation.x -= swing * 0.48; bones.Spine1.rotation.y += coil * 0.35 - swing * 0.62; }
      if (bones.Spine2) { bones.Spine2.rotation.z -= swing * 0.22; bones.Spine2.rotation.y -= swing * 0.38; }
      if (bones.RightUpLeg) {
        bones.RightUpLeg.rotation.x = THREE.MathUtils.lerp(bones.RightUpLeg.rotation.x, -1.68, swing);
        bones.RightUpLeg.rotation.z -= swing * 0.42;
      }
      if (bones.RightLeg) {
        bones.RightLeg.rotation.x = THREE.MathUtils.lerp(bones.RightLeg.rotation.x, chamber * 1.15 + 0.12, Math.max(chamber, swing));
      }
      if (bones.LeftArm) bones.LeftArm.rotation.x -= swing * 0.92;
      if (bones.RightArm) bones.RightArm.rotation.z -= swing * 0.78;
    }
  }

  // 4. Airborne Jump Tuck
  if (airborne > 0.01) {
    if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= 0.48 * airborne;
    if (bones.LeftLeg) bones.LeftLeg.rotation.x += 0.68 * airborne;
    if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= 0.32 * airborne;
    if (bones.RightLeg) bones.RightLeg.rotation.x += 0.5 * airborne;
  }

  // 5. NPC Living Social & Panic Gestures
  if (npcGesture === 'chat') {
    const wave = Math.sin(gestureTime * 3.8);
    if (bones.RightArm) bones.RightArm.rotation.x -= 0.42 + wave * 0.14;
    if (bones.RightForeArm) bones.RightForeArm.rotation.x -= 0.65 + wave * 0.18;
    if (bones.Head) bones.Head.rotation.x += Math.sin(gestureTime * 2.1) * 0.12;
  } else if (npcGesture === 'call') {
    // Witness holding phone up to right ear calling Public Security!
    if (bones.RightArm) { bones.RightArm.rotation.x = -1.05; bones.RightArm.rotation.z = -0.35; }
    if (bones.RightForeArm) bones.RightForeArm.rotation.x = -1.65;
    if (bones.Head) bones.Head.rotation.z = 0.14;
  } else if (npcGesture === 'cower') {
    // Crouching with both hands shielding head in terror
    if (bones.Spine1) bones.Spine1.rotation.x += 0.48;
    if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= 0.72;
    if (bones.LeftLeg) bones.LeftLeg.rotation.x += 1.25;
    if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= 0.72;
    if (bones.RightLeg) bones.RightLeg.rotation.x += 1.25;
    if (bones.RightArm) { bones.RightArm.rotation.x = -1.45; bones.RightArm.rotation.z = -0.4; }
    if (bones.RightForeArm) bones.RightForeArm.rotation.x = -1.45;
    if (bones.LeftArm) { bones.LeftArm.rotation.x = -1.45; bones.LeftArm.rotation.z = 0.4; }
    if (bones.LeftForeArm) bones.LeftForeArm.rotation.x = -1.45;
  }

  // 6. Whole-Body Directional Hit Reaction (4 distinct variants!)
  if (flinch > 0.01) {
    const f = Math.sin(Math.min(1, flinch) * Math.PI * 0.82) * Math.min(1.35, flinch);
    if (hitVariant === 0) {
      // Variant 0: Headshot Whiplash — head & chest snap back, arms jerk wide, knees dip
      if (bones.Head) { bones.Head.rotation.x -= f * 0.92; bones.Head.rotation.y += f * 0.58; }
      if (bones.Spine2) bones.Spine2.rotation.x -= f * 0.65;
      if (bones.Spine1) bones.Spine1.rotation.x -= f * 0.25;
      if (bones.RightArm) bones.RightArm.rotation.z -= f * 0.52;
      if (bones.LeftArm) bones.LeftArm.rotation.z += f * 0.52;
      if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= f * 0.22;
      if (bones.LeftLeg) bones.LeftLeg.rotation.x += f * 0.36;
    } else if (hitVariant === 1) {
      // Variant 1: Gut-Fold Double-Over — torso folds forward, head & arms clutch inward
      if (bones.Spine1) bones.Spine1.rotation.x += f * 0.68;
      if (bones.Spine2) bones.Spine2.rotation.x += f * 0.52;
      if (bones.Head) bones.Head.rotation.x += f * 0.34;
      if (bones.RightArm) { bones.RightArm.rotation.x -= f * 0.65; bones.RightArm.rotation.z += f * 0.24; }
      if (bones.LeftArm) { bones.LeftArm.rotation.x -= f * 0.65; bones.LeftArm.rotation.z -= f * 0.24; }
      if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= f * 0.32;
      if (bones.LeftLeg) bones.LeftLeg.rotation.x += f * 0.52;
      if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= f * 0.28;
      if (bones.RightLeg) bones.RightLeg.rotation.x += f * 0.44;
    } else {
      // Variant 2 / 3: Directional Shoulder Spin-Stagger
      const s = hitVariant === 2 ? 1 : -1;
      if (bones.Spine1) { bones.Spine1.rotation.y += s * 0.42 * f; bones.Spine1.rotation.z += s * 0.14 * f; }
      if (bones.Spine2) { bones.Spine2.rotation.y += s * 0.4 * f; bones.Spine2.rotation.z += s * 0.12 * f; bones.Spine2.rotation.x -= 0.28 * f; }
      if (bones.Head) { bones.Head.rotation.y -= s * 0.35 * f; bones.Head.rotation.x -= 0.24 * f; }
      if (s > 0 && bones.LeftArm) bones.LeftArm.rotation.x -= f * 0.72;
      if (s < 0 && bones.RightArm) bones.RightArm.rotation.x -= f * 0.72;
    }
  }
  // 7. Living Idle Breathing, Aim-Strafe Hip/Torso Separation & ADS Tactical Crouch
  if (breathTime > 0) {
    const b = Math.sin(breathTime * 2.1);
    if (bones.Spine1) bones.Spine1.rotation.x += b * 0.022;
    if (bones.Spine2) bones.Spine2.rotation.x += b * 0.028;
    if (bones.RightArm) bones.RightArm.rotation.z -= b * 0.018;
    if (bones.LeftArm) bones.LeftArm.rotation.z += b * 0.018;
  }
  if (Math.abs(strafeTwist) > 0.01) {
    if (bones.Hips) bones.Hips.rotation.y += strafeTwist * 0.42;
    if (bones.Spine1) bones.Spine1.rotation.y -= strafeTwist * 0.22;
    if (bones.Spine2) bones.Spine2.rotation.y -= strafeTwist * 0.2;
  }
  if (adsCrouch > 0.01) {
    if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= adsCrouch * 0.16;
    if (bones.LeftLeg) bones.LeftLeg.rotation.x += adsCrouch * 0.28;
    if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= adsCrouch * 0.14;
    if (bones.RightLeg) bones.RightLeg.rotation.x += adsCrouch * 0.24;
    if (bones.Spine1) bones.Spine1.rotation.x += adsCrouch * 0.08;
  }
}

const _handWorld = new THREE.Vector3();
const _handLocal = new THREE.Vector3();
const _muzzleWorld = new THREE.Vector3();

export function createPlayer(scene, assets, physics, startX = -4.5, startZ = 22) {
  const char = instantiateRiggedChar(assets.soldierGltf, {
    bodyTint: 0x9ab4d4,
    visorColor: 0x00f0ff,
    castShadow: true,
    yawFix: Math.PI,
    archetype: 'protagonist',
  });
  char.root.position.set(startX, 0, startZ);
  scene.add(char.root);

  const weaponAnchor = new THREE.Group();
  char.root.add(weaponAnchor);
  const weaponRigs = {};
  for (const wid of WEAPON_LIST) {
    const rig = buildWeaponRig(wid, assets);
    rig.group.visible = false;
    weaponAnchor.add(rig.group);
    weaponRigs[wid] = rig;
  }

  const charHandle = physics ? physics.createCharacterCollider(startX, 0, startZ) : null;

  const player = {
    mesh: char.root,
    model: char.model,
    bones: char.bones,
    mixer: char.mixer,
    setAnim: char.setAnim,
    breathClock: 0,
    bankRoll: 0,
    strafeTwist: 0,
    weaponAnchor,
    weaponRigs,
    charHandle,
    x: startX,
    y: 0,
    z: startZ,
    vx: 0,
    vy: 0,
    vz: 0,
    heading: Math.PI,
    hp: 100,
    maxHp: 100,
    armor: 60,
    maxArmor: 100,
    cash: 2500,
    onGround: true,
    vehicle: null,
    shootCooldown: 0,
    invulnTimer: 0,
    radius: 0.52,

    currentWeapon: 'pistol',
    ownedWeapons: new Set(['unarmed', 'pistol', 'smg']),
    ammoInMag: { pistol: 12, smg: 32, shotgun: 6, railgun: 8 },
    ammoReserve: { pistol: 96, smg: 160, shotgun: 30, railgun: 32 },
    grenades: 3,
    maxGrenades: 6,
    damageMult: 1,
    reloadSpeedMult: 1,
    dodgeTimer: 0,
    dodgeCooldown: 0,
    dodgeDirX: 0,
    dodgeDirZ: 0,
    reloadTimer: 0,
    reloadDuration: 1.2,
    isAds: false,
    aimHoldTimer: 0,
    aimBlend: 0,
    aimPitch: 0,
    recoil: 0,
    meleeTimer: 0,
    meleeDuration: 0.34,
    meleeStep: 0,
    meleeComboReset: 0,
    lungeVx: 0,
    lungeVz: 0,
    lungeTimer: 0,
    hitFlinch: 0,
    airborneBlend: 0,

    setVisible(v) { char.root.visible = v; },
    getWeaponSpec() { return WEAPON_SPECS[this.currentWeapon] || WEAPON_SPECS.pistol; },
    triggerDodge(moveX, moveZ, camYaw) {
      if (this.vehicle || !this.onGround || this.dodgeCooldown > 0) return false;
      const forwardX = -Math.sin(camYaw);
      const forwardZ = -Math.cos(camYaw);
      const rightX = Math.cos(camYaw);
      const rightZ = -Math.sin(camYaw);
      let dx = rightX * moveX + forwardX * -moveZ;
      let dz = rightZ * moveX + forwardZ * -moveZ;
      const len = Math.hypot(dx, dz);
      if (len > 0.1) { dx /= len; dz /= len; }
      else { dx = Math.sin(this.heading); dz = Math.cos(this.heading); }
      this.dodgeDirX = dx;
      this.dodgeDirZ = dz;
      this.dodgeTimer = 0.34;
      this.dodgeCooldown = 0.95;
      this.invulnTimer = Math.max(this.invulnTimer, 0.36);
      this.heading = Math.atan2(dx, dz);
      return true;
    },
    switchWeapon(wid) {
      if (!WEAPON_SPECS[wid] || !this.ownedWeapons.has(wid)) return false;
      if (this.currentWeapon === wid) return true;
      this.currentWeapon = wid;
      this.reloadTimer = 0;
      for (const id of WEAPON_LIST) {
        if (this.weaponRigs[id]) this.weaponRigs[id].group.visible = id === wid && WEAPON_SPECS[wid].isGun;
      }
      return true;
    },
    startReload() {
      const spec = this.getWeaponSpec();
      if (!spec.isGun || this.reloadTimer > 0) return false;
      const inMag = this.ammoInMag[spec.id] || 0;
      const res = this.ammoReserve[spec.id] || 0;
      if (inMag >= spec.magSize || res <= 0) return false;
      this.reloadDuration = spec.reloadTime;
      this.reloadTimer = spec.reloadTime;
      return true;
    },
    triggerMelee() {
      if (this.meleeTimer > 0.08) return false;
      this.meleeDuration = this.meleeStep === 2 ? 0.42 : 0.32;
      this.meleeTimer = this.meleeDuration;
      this.meleeComboReset = 1.25;
      const stepUsed = this.meleeStep;
      if (stepUsed === 2 && this.onGround) {
        this.vy = 3.2;
        this.onGround = false;
      }
      this.meleeStep = (this.meleeStep + 1) % 3;
      return { step: stepUsed };
    },
    getMuzzleWorldPos(out = _muzzleWorld) {
      const rig = this.weaponRigs[this.currentWeapon];
      if (rig && WEAPON_SPECS[this.currentWeapon]?.isGun) {
        char.root.updateMatrixWorld(true);
        rig.muzzleTip.getWorldPosition(out);
        return out;
      }
      return out.set(this.x + Math.sin(this.heading) * 0.5, this.y + 1.38, this.z + Math.cos(this.heading) * 0.5);
    },
    damage(amount) {
      if (this.invulnTimer > 0) return;
      this.hitFlinch = 1.0;
      this.timeSinceHit = 0;
      if (this.armor > 0) {
        const absorb = Math.min(this.armor, amount * 0.65);
        this.armor -= absorb;
        amount -= absorb;
      }
      this.hp = Math.max(0, this.hp - amount);
    },
    reset(x, z) {
      this.x = x; this.y = 0; this.z = z;
      this.vx = this.vy = this.vz = 0;
      this.heading = Math.PI;
      this.hp = this.maxHp;
      this.armor = 60;
      this.timeSinceHit = 10;
      this.vehicle = null;
      this.invulnTimer = 1.5;
      this.reloadTimer = 0;
      this.meleeTimer = 0;
      this.isAds = false;
      this.setVisible(true);
      if (this.charHandle) this.charHandle.body.setTranslation({ x, y: 0.9, z }, true);
      char.root.position.set(x, 0, z);
    },
    timeSinceHit: 10,
  };

  weaponRigs.pistol.group.visible = true;
  return player;
}

export function updatePlayerOnFoot(player, moveX, moveZ, sprint, jump, dt, camYaw, camPitch, aimWorldPoint, city, physics) {
  player.timeSinceHit = (player.timeSinceHit ?? 10) + dt;
  if (player.timeSinceHit > 6.5 && player.hp > 0 && player.hp < player.maxHp * 0.55) {
    player.hp = Math.min(player.maxHp * 0.55, player.hp + 7.5 * dt);
  }
  if (player.invulnTimer > 0) player.invulnTimer -= dt;
  if (player.shootCooldown > 0) player.shootCooldown -= dt;
  if (player.aimHoldTimer > 0) player.aimHoldTimer -= dt;
  if (player.recoil > 0) player.recoil = Math.max(0, player.recoil - dt * 6.5);
  if (player.hitFlinch > 0) player.hitFlinch = Math.max(0, player.hitFlinch - dt * 5.0);
  if (player.meleeTimer > 0) player.meleeTimer = Math.max(0, player.meleeTimer - dt);
  if (player.meleeComboReset > 0) {
    player.meleeComboReset -= dt;
    if (player.meleeComboReset <= 0) player.meleeStep = 0;
  }

  if (player.dodgeCooldown > 0) player.dodgeCooldown = Math.max(0, player.dodgeCooldown - dt);
  if (player.dodgeTimer > 0) player.dodgeTimer = Math.max(0, player.dodgeTimer - dt);

  if (player.reloadTimer > 0) {
    player.reloadTimer -= dt * (player.reloadSpeedMult || 1);
    if (player.reloadTimer <= 0) {
      player.reloadTimer = 0;
      const spec = player.getWeaponSpec();
      if (spec.isGun) {
        const need = spec.magSize - (player.ammoInMag[spec.id] || 0);
        const take = Math.min(need, player.ammoReserve[spec.id] || 0);
        player.ammoInMag[spec.id] = (player.ammoInMag[spec.id] || 0) + take;
        player.ammoReserve[spec.id] = (player.ammoReserve[spec.id] || 0) - take;
      }
    }
  }

  const spec = player.getWeaponSpec();
  const isAimingNow = spec.isGun && (player.isAds || player.aimHoldTimer > 0) && player.meleeTimer <= 0;
  const targetAimBlend = isAimingNow ? 1.0 : (spec.isGun ? 0.25 : 0.0);
  player.aimBlend += (targetAimBlend - player.aimBlend) * Math.min(1, 14 * dt);
  player.aimPitch = -(camPitch - 0.24) * 1.1;

  const forwardX = -Math.sin(camYaw);
  const forwardZ = -Math.cos(camYaw);
  const rightX = Math.cos(camYaw);
  const rightZ = -Math.sin(camYaw);

  const worldDirX = rightX * moveX + forwardX * -moveZ;
  const worldDirZ = rightZ * moveX + forwardZ * -moveZ;
  const mag = Math.hypot(worldDirX, worldDirZ);
  const maxSpeed = isAimingNow ? 4.4 : (sprint ? 10.6 : 5.6);

  if (player.dodgeTimer > 0) {
    player.vx = player.dodgeDirX * 14.2;
    player.vz = player.dodgeDirZ * 14.2;
    player.heading = Math.atan2(player.dodgeDirX, player.dodgeDirZ);
    player.setAnim('Run', 1.5);
  } else if (mag > 0.08) {
    const nx = worldDirX / mag;
    const nz = worldDirZ / mag;
    const spd = maxSpeed * Math.min(1, mag);
    player.vx = nx * spd;
    player.vz = nz * spd;
    if (!isAimingNow) {
      const targetHeading = Math.atan2(nx, nz);
      let diff = targetHeading - player.heading;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      player.heading += diff * Math.min(1, 12 * dt);
    }
    player.setAnim(!isAimingNow && sprint ? 'Run' : 'Walk', !isAimingNow && sprint ? 1.15 : 1.0);
  } else {
    player.vx *= Math.pow(0.001, dt);
    player.vz *= Math.pow(0.001, dt);
    player.setAnim('Idle', 1.0);
  }

  if (player.lungeTimer > 0) {
    player.lungeTimer = Math.max(0, player.lungeTimer - dt);
    player.vx = player.lungeVx;
    player.vz = player.lungeVz;
    player.lungeVx *= Math.exp(-8 * dt);
    player.lungeVz *= Math.exp(-8 * dt);
  } else if (player.meleeTimer > player.meleeDuration * 0.62) {
    player.vx += Math.sin(player.heading) * 1.4;
    player.vz += Math.cos(player.heading) * 1.4;
  }

  if (isAimingNow && player.dodgeTimer <= 0) {
    const aimYaw = Math.atan2(forwardX, forwardZ);
    let diff = aimYaw - player.heading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    player.heading += diff * Math.min(1, 18 * dt);
  }

  if (jump && player.onGround) {
    player.vy = 8.4;
    player.onGround = false;
  }

  // Sidewalk elevation check aligned to chunked 76m road grid (roads at multiples of 76m, blocks at +38m)
  const localX = ((player.x % CELL_STRIDE) + CELL_STRIDE) % CELL_STRIDE;
  const localZ = ((player.z % CELL_STRIDE) + CELL_STRIDE) % CELL_STRIDE;
  const groundY = (localX > 11 && localX < 65 && localZ > 11 && localZ < 65) ? SIDEWALK_HEIGHT : 0;

  let dy = 0;
  if (player.y > groundY || player.vy > 0) {
    player.vy -= 22 * dt;
    dy = player.vy * dt;
    if (player.y + dy <= groundY) {
      dy = groundY - player.y;
      player.vy = 0;
      player.onGround = true;
    }
  } else {
    dy = groundY - player.y;
    player.onGround = true;
  }

  if (physics && player.charHandle) {
    const next = physics.moveCharacter(player.charHandle, player.vx * dt, dy, player.vz * dt);
    player.x = next.x;
    player.y = Math.max(0, next.y - 0.9);
    player.z = next.z;
  } else {
    player.x += player.vx * dt;
    player.y += dy;
    player.z += player.vz * dt;
  }

  player.airborneBlend += ((player.onGround ? 0 : 1) - player.airborneBlend) * Math.min(1, 12 * dt);
  player.breathClock = (player.breathClock || 0) + dt;
  const targetStrafe = isAimingNow && mag > 0.1 ? THREE.MathUtils.clamp(moveX * 0.9, -1, 1) : 0;
  player.strafeTwist = (player.strafeTwist || 0) + (targetStrafe - (player.strafeTwist || 0)) * Math.min(1, 10 * dt);
  const targetBank = !isAimingNow && mag > 0.1 ? THREE.MathUtils.clamp(-moveX * (sprint ? 0.1 : 0.055), -0.11, 0.11) : 0;
  player.bankRoll = (player.bankRoll || 0) + (targetBank - (player.bankRoll || 0)) * Math.min(1, 9 * dt);
  if (player.model) player.model.rotation.z = player.bankRoll;

  player.mixer.update(dt);

  const reloadPhase = player.reloadTimer > 0 ? 1 - player.reloadTimer / (player.reloadDuration || 1.2) : 0;
  const meleePhase = player.meleeTimer > 0 ? 1 - player.meleeTimer / player.meleeDuration : 0;
  const dodgePhase = player.dodgeTimer > 0 ? 1 - player.dodgeTimer / 0.34 : 0;
  const activeStep = (player.meleeStep + 2) % 3;
  applyCombatBonePose(player.bones, {
    aimBlend: player.aimBlend,
    aimPitch: player.aimPitch,
    twoHanded: spec.twoHanded,
    recoil: player.recoil,
    reloadPhase,
    meleePhase,
    meleeStep: activeStep,
    airborne: player.airborneBlend,
    flinch: player.hitFlinch,
    hitVariant: 1,
    dodgePhase,
    breathTime: player.breathClock,
    strafeTwist: player.strafeTwist,
    adsCrouch: player.isAds ? player.aimBlend : 0,
  });

  player.mesh.position.set(player.x, player.y, player.z);
  player.mesh.rotation.y = player.heading;

  const activeRig = player.weaponRigs[player.currentWeapon];
  if (activeRig?.slideGroup) {
    activeRig.slideGroup.position.z = -player.recoil * 0.065;
  }

  if (spec.isGun && player.bones.RightHand) {
    player.mesh.updateMatrixWorld(true);
    player.bones.RightHand.getWorldPosition(_handWorld);
    _handLocal.copy(_handWorld);
    player.mesh.worldToLocal(_handLocal);

    const aimOffsetZ = player.aimBlend * 0.08 - player.recoil * 0.07;
    const aimOffsetY = -0.02 + player.aimBlend * 0.02 + player.recoil * 0.025;
    player.weaponAnchor.position.set(_handLocal.x, _handLocal.y + aimOffsetY, _handLocal.z + aimOffsetZ);

    if (reloadPhase > 0.01) {
      player.weaponAnchor.rotation.set(0.35, -0.55, 0.45);
    } else if (meleePhase > 0.05) {
      player.weaponAnchor.rotation.set(0.15, 0, 0);
    } else if (aimWorldPoint && player.aimBlend > 0.35) {
      player.weaponAnchor.lookAt(aimWorldPoint);
      player.weaponAnchor.rotateX(-player.recoil * 0.24);
    } else {
      player.weaponAnchor.rotation.set(0.32 - player.aimBlend * 0.32, 0.12, 0);
    }
  }
}

// ---- LIVING INTERACTIVE NPC ECOSYSTEM (Citizens, Night-Market Vendors, Triad Gangsters) ----

const CITIZEN_CHAT_LINES = [
  '오늘 구룡 야시장 샤오미엔 끝내주더라',
  '공안 드론 요즘 너무 자주 뜨네...',
  '저 빨간 용영 하이퍼카 봤어? 미쳤던데',
  '비 오는 날엔 네온 광장이 제일 예뻐',
  '흑시장 무기점에 신형 샷건 들어왔대',
  '홍야 구시가지 쪽에 갱단들 모인다더라',
  '스카이 금융구 야경 진짜 높다...',
];
const GREET_REPLIES = [
  '안녕! 구룡 야시장 노점 국수 먹으면 체력 확 차.',
  '조심해, 공안 순찰대가 요즘 빡세게 돌아.',
  '수배 올라가면 초록색 수리소(賽博改裝)로 튀어!',
  '야시장 흑시장(賽博軍火)에서 샷건 파는 거 알지?',
  '양자 부두 점프대에서 날아보면 보너스 준대!',
];
const PANIC_LINES = ['으악! 총이다!!', '미친놈이다! 도망쳐!', '공안 불러!!', '살려주세요!'];
const CALL_LINES = ['여보세요 공안이죠? 여기 총격전이에요!', '신고합니다! 무장 용의자가 있어요!'];
const TRIAD_TAUNTS = ['구룡 구역에서 나대냐?!', '오늘 제대로 걸렸어!', '주먹 맛 좀 볼래?!'];

export function createPedestrians(scene, assets, city, count = 14) {
  const tints = [0x8ea2ba, 0xb88f84, 0x7aa4aa, 0xa88eb8, 0xb8ab88, 0x82a896];
  const visors = [0x00f0ff, 0xff4275, 0xffc94d, 0x00ffaa, 0xb388ff];
  const peds = [];
  const hasXbot = !!assets.xbotGltf;

  for (let i = 0; i < count; i++) {
    const pos = pickSidewalkSpotAround(0, 0, 14, 66);
    const role = i % 6 === 0 ? 'vendor' : (i % 5 === 0 ? 'triad' : 'citizen');
    const useXbot = hasXbot && role !== 'triad';
    const pedGltf = role === 'triad'
      ? (assets.gangCharGltf || assets.soldierGltf)
      : useXbot
      ? (i % 2 === 0 ? assets.xbotGltf : (assets.citizenFemaleGltf || assets.xbotGltf))
      : assets.soldierGltf;

    const char = instantiateRiggedChar(pedGltf, {
      bodyTint: role === 'triad' ? 0x8a323c : role === 'vendor' ? 0xc8a464 : tints[i % tints.length],
      visorColor: role === 'triad' ? 0xff4275 : role === 'vendor' ? 0xffc94d : visors[i % visors.length],
      castShadow: false,
      yawFix: useXbot ? 0 : Math.PI,
      archetype: role,
    });
    char.root.position.set(pos.x, SIDEWALK_HEIGHT, pos.z);
    char.setAnim(role === 'vendor' ? 'idle' : 'walk', 0.85);
    scene.add(char.root);

    peds.push({
      mesh: char.root,
      bones: char.bones,
      mixer: char.mixer,
      setAnim: char.setAnim,
      hasAnim: char.hasAnim,
      setHitFlash: char.setHitFlash,
      role,
      name: role === 'vendor' ? '야시장 노점상' : role === 'triad' ? '구룡 갱단원' : '신충칭 시민',
      x: pos.x, z: pos.z,
      dirX: Math.random() < 0.5 ? 1 : -1,
      dirZ: 0,
      speed: role === 'vendor' ? 0 : (1.8 + Math.random() * 0.9),
      hp: role === 'triad' ? 80 : 60,
      maxHp: role === 'triad' ? 80 : 60,
      state: role === 'vendor' ? 'vendor' : 'walk', // walk | chat | flee | cower | call_police | fight | vendor
      chatPartner: null,
      stateTimer: 2 + Math.random() * 5,
      speechText: role === 'vendor' ? '따끈한 충칭 샤오미엔 ¥60!' : '',
      speechTimer: role === 'vendor' ? 5 : 0,
      reportedPolice: false,
      attackCooldown: 0,
      comboStep: 0,
      hitFlinch: 0,
      hitFlash: 0,
      hitVariant: 0,
      deathStyle: 'crumple_fwd',
      knockVx: 0,
      knockVz: 0,
      staggerTimer: 0,
      collapseAnim: 0,
      fleeTimer: 0,
      turnTimer: 3 + Math.random() * 6,
      hitCooldown: 0,
      knockedTimer: 0,
    });
  }
  return peds;
}

export function spawnFleeingPed(scene, assets, x, z, awayX, awayZ, tough = false) {
  const useXbot = !!assets.xbotGltf && !tough;
  const char = instantiateRiggedChar(useXbot ? assets.xbotGltf : (assets.gangCharGltf || assets.soldierGltf), {
    bodyTint: tough ? 0x8a343e : 0xb09c88,
    visorColor: tough ? 0xff3b5c : 0xffc94d,
    castShadow: false,
    yawFix: useXbot ? 0 : Math.PI,
    archetype: tough ? 'triad' : 'citizen',
  });
  char.root.position.set(x, 0, z);
  char.setAnim('run', 1.1);
  scene.add(char.root);
  const len = Math.hypot(awayX, awayZ) || 1;
  return {
    mesh: char.root,
    bones: char.bones,
    mixer: char.mixer,
    setAnim: char.setAnim,
    hasAnim: char.hasAnim,
    setHitFlash: char.setHitFlash,
    role: tough ? 'triad' : 'citizen',
    name: tough ? '분노한 차주' : '도망치는 운전자',
    x, z,
    dirX: awayX / len, dirZ: awayZ / len,
    speed: 6.4, hp: tough ? 75 : 50, maxHp: tough ? 75 : 50,
    state: tough ? 'fight' : 'flee',
    stateTimer: 9.0,
    speechText: tough ? '내 차에서 내려!!' : '내 차!! 도둑이야!!',
    speechTimer: 3.5,
    reportedPolice: false,
    attackCooldown: 1.0,
    comboStep: 0,
    hitFlinch: 0, hitFlash: 0, hitVariant: 0, deathStyle: 'crumple_fwd',
    knockVx: 0, knockVz: 0, staggerTimer: 0, collapseAnim: 0,
    fleeTimer: 8.5, turnTimer: 5,
    hitCooldown: 1.0, knockedTimer: 0, temporary: true,
  };
}

let witnessReportCooldown = 0;

export function panicNearbyPedestrians(peds, ox, oz, radius = 30, suppressWitness = false) {
  const rSq = radius * radius;
  let witnessAssigned = false;
  for (const p of peds) {
    if (p.knockedTimer > 0) continue;
    const dx = p.x - ox, dz = p.z - oz;
    const dSq = dx * dx + dz * dz;
    if (dSq < rSq) {
      const d = Math.sqrt(dSq) || 1;
      p.dirX = dx / d; p.dirZ = dz / d;
      p.chatPartner = null;
      if (p.role === 'triad' && d < 22) {
        p.state = 'fight';
        p.speechText = TRIAD_TAUNTS[Math.floor(Math.random() * TRIAD_TAUNTS.length)];
        p.speechTimer = 3.0;
      } else if (!suppressWitness && witnessReportCooldown <= 0 && !witnessAssigned && d > 10 && d < 28 && !p.reportedPolice) {
        witnessAssigned = true;
        witnessReportCooldown = 20.0;
        p.state = 'call_police';
        p.stateTimer = 4.8;
        p.speechText = '📞 공안 신고 중! (제지 가능)';
        p.speechTimer = 4.8;
      } else if (d < 12 && Math.random() < 0.45) {
        p.state = 'cower';
        p.stateTimer = 5.0;
        p.speechText = PANIC_LINES[Math.floor(Math.random() * PANIC_LINES.length)];
        p.speechTimer = 2.8;
      } else {
        p.state = 'flee';
        p.fleeTimer = 7.5;
        p.speechText = PANIC_LINES[Math.floor(Math.random() * PANIC_LINES.length)];
        p.speechTimer = 2.6;
      }
    }
  }
}

export function damagePedestrian(ped, dmg, knockX, knockZ, effects, opts = {}) {
  if (!ped || ped.knockedTimer > 0) return false;
  const { isCrit = false, isHeavy = false } = opts || {};
  ped.hp -= dmg;
  ped.hitFlash = 1.0;
  ped.hitFlinch = isCrit || isHeavy ? 1.25 : 1.0;
  ped.hitVariant = isCrit ? 0 : isHeavy ? 1 : (2 + Math.floor(Math.random() * 2));
  ped.staggerTimer = isHeavy ? 0.48 : 0.25;
  ped.chatPartner = null;
  const len = Math.hypot(knockX, knockZ) || 1;
  const nx = knockX / len;
  const nz = knockZ / len;
  ped.knockVx = nx * (isHeavy ? 10.5 : 4.8);
  ped.knockVz = nz * (isHeavy ? 10.5 : 4.8);
  ped.dirX = nx;
  ped.dirZ = nz;
  if (ped.role === 'triad') {
    ped.state = 'fight';
    ped.speechText = '이 자식이!!';
    ped.speechTimer = 2.5;
  } else {
    ped.state = 'flee';
    ped.fleeTimer = 8.0;
    ped.speechText = '악! 살려줘!';
    ped.speechTimer = 2.4;
  }
  if (effects) effects.spawnHitImpact(ped.x, SIDEWALK_HEIGHT + 1.15, ped.z, true, { isCrit, isHeavy, dirX: nx, dirZ: nz });
  if (ped.hp <= 0) {
    ped.knockedTimer = 8.0;
    ped.collapseAnim = 0.01;
    ped.hitCooldown = 8.5;
    ped.speechTimer = 0;
    ped.deathStyle = isHeavy ? 'back_launch' : isCrit ? 'spin_fall' : 'crumple_fwd';
    if (effects) {
      effects.spawnPickup('cash', ped.x, SIDEWALK_HEIGHT, ped.z, ped.role === 'triad' ? 220 : 90 + Math.floor(Math.random() * 80));
      effects.spawnBloodPool?.(ped.x, SIDEWALK_HEIGHT + 0.025, ped.z, ped.role === 'triad' ? 1.45 : 1.25);
    }
    return true;
  }
  return false;
}

/**
 * Direct Player-to-NPC Interaction:
 * - 'greet'  : Friendly reply / district tips & rumors
 * - 'provoke': Intimidate/mug citizen (drops cash + heat) OR trigger Triad brawl!
 * - 'buy'    : Buy street food from Night-Market Vendor (¥60 -> HP +35, Armor +15)
 */
export function interactWithNpc(ped, action, player, police, effects, audio, hud) {
  if (!ped || ped.knockedTimer > 0) return;
  ped.chatPartner = null;
  ped.dirX = player.x - ped.x;
  ped.dirZ = player.z - ped.z;
  const len = Math.hypot(ped.dirX, ped.dirZ) || 1;
  ped.dirX /= len; ped.dirZ /= len;

  if (action === 'buy' && ped.role === 'vendor') {
    if (player.cash < 60) {
      ped.speechText = '돈이 모자라네, ¥60이야!';
      ped.speechTimer = 2.6;
      hud.showNotification('현금 부족 (필요: ¥60)');
      return;
    }
    player.cash -= 60;
    player.hp = Math.min(player.maxHp, player.hp + 35);
    player.armor = Math.min(player.maxArmor, player.armor + 15);
    audio.playPickup();
    ped.speechText = '맛있게 먹어! 기운 날 거야!';
    ped.speechTimer = 3.0;
    hud.showNotification('충칭 샤오미엔 섭취! 체력 +35 · 방탄 +15');
    return;
  }

  if (action === 'greet') {
    ped.state = 'chat';
    ped.stateTimer = 3.5;
    if (ped.role === 'triad') {
      ped.speechText = '볼일 없으면 빨리 꺼져.';
    } else if (ped.role === 'vendor') {
      ped.speechText = '어서 와! 샤오미엔 한 그릇 ¥60에 줄게!';
    } else {
      ped.speechText = GREET_REPLIES[Math.floor(Math.random() * GREET_REPLIES.length)];
    }
    ped.speechTimer = 3.6;
    return;
  }

  if (action === 'provoke') {
    if (ped.role === 'triad') {
      ped.state = 'fight';
      ped.speechText = TRIAD_TAUNTS[Math.floor(Math.random() * TRIAD_TAUNTS.length)];
      ped.speechTimer = 3.0;
      hud.showNotification('구룡 갱단원이 적대적으로 변했습니다!');
    } else if (ped.state === 'call_police') {
      ped.reportedPolice = true;
      ped.state = 'flee';
      ped.fleeTimer = 7.0;
      ped.dirX = -ped.dirX; ped.dirZ = -ped.dirZ;
      ped.speechText = '아, 알겠어요! 신고 안 할게요!';
      ped.speechTimer = 2.6;
      hud.showNotification('목격자 신고 저지 성공!');
    } else {
      const loot = 90 + Math.floor(Math.random() * 110);
      effects.spawnPickup('cash', ped.x, SIDEWALK_HEIGHT, ped.z, loot);
      ped.state = 'flee';
      ped.fleeTimer = 8.0;
      ped.dirX = -ped.dirX; ped.dirZ = -ped.dirZ;
      ped.speechText = '돈 줄게요! 제발 살려주세요!';
      ped.speechTimer = 3.0;
      police.addHeat(16);
      hud.showNotification(`시민 협박 성공! 현금 ¥${loot} 드랍`);
    }
  }
}

export function updatePedestrians(peds, dt, time, player, vehicles, city, scene, police, effects, audio, onPedHit, onPlayerHit) {
  if (witnessReportCooldown > 0) witnessReportCooldown = Math.max(0, witnessReportCooldown - dt);
  const px = player.vehicle ? player.vehicle.x : player.x;
  const pz = player.vehicle ? player.vehicle.z : player.z;

  for (let i = peds.length - 1; i >= 0; i--) {
    const p = peds[i];
    if (p.hitCooldown > 0) p.hitCooldown -= dt;
    if (p.hitFlinch > 0) p.hitFlinch = Math.max(0, p.hitFlinch - dt * 4.5);
    if (p.staggerTimer > 0) p.staggerTimer = Math.max(0, p.staggerTimer - dt);
    if (p.hitFlash > 0) {
      p.hitFlash = Math.max(0, p.hitFlash - dt * 9.5);
      if (p.setHitFlash) p.setHitFlash(p.hitFlash, p.hitVariant === 0 ? 0xffb703 : 0xff2244);
    }
    if (p.speechTimer > 0) p.speechTimer -= dt;
    if (p.attackCooldown > 0) p.attackCooldown -= dt;

    // Smooth knockback integration + friction (alive and first 0.45s of death)
    const hasKnock = Math.hypot(p.knockVx || 0, p.knockVz || 0) > 0.08;
    if (hasKnock && (p.knockedTimer <= 0 || p.collapseAnim < 0.88)) {
      p.x += p.knockVx * dt;
      p.z += p.knockVz * dt;
      const damp = Math.exp(-10 * dt);
      p.knockVx *= damp;
      p.knockVz *= damp;
      for (const b of city.colliders) {
        if (p.x > b.minX - 0.5 && p.x < b.maxX + 0.5 && p.z > b.minZ - 0.5 && p.z < b.maxZ + 0.5) {
          p.x -= p.knockVx * dt * 1.4;
          p.z -= p.knockVz * dt * 1.4;
          p.knockVx = 0; p.knockVz = 0;
          break;
        }
      }
    }

    // Multi-style cinematic collapse when knocked down
    if (p.knockedTimer > 0) {
      p.knockedTimer -= dt;
      p.collapseAnim = Math.min(1, p.collapseAnim + dt * 2.9);
      const ease = p.collapseAnim * p.collapseAnim;
      if (p.deathStyle === 'back_launch') {
        p.mesh.rotation.x = -ease * Math.PI * 0.47;
      } else if (p.deathStyle === 'spin_fall') {
        p.mesh.rotation.x = -ease * Math.PI * 0.44;
        p.mesh.rotation.y += dt * (1 - p.collapseAnim) * 4.5;
      } else {
        p.mesh.rotation.x = ease * Math.PI * 0.48;
      }
      p.mesh.position.set(p.x, THREE.MathUtils.lerp(SIDEWALK_HEIGHT, 0.26, ease), p.z);
      applyCombatBonePose(p.bones, { collapseProgress: p.collapseAnim, deathStyle: p.deathStyle });
      if (p.knockedTimer <= 0) {
        if (p.setHitFlash) p.setHitFlash(0);
        if (p.temporary) { scene.remove(p.mesh); peds.splice(i, 1); continue; }
        const spot = pickSidewalkSpotAround(px, pz, 28, 72);
        p.x = spot.x; p.z = spot.z;
        p.hp = p.maxHp; p.collapseAnim = 0; p.reportedPolice = false;
        p.hitFlash = 0; p.knockVx = 0; p.knockVz = 0; p.staggerTimer = 0;
        p.state = p.role === 'vendor' ? 'vendor' : 'walk';
        p.mesh.rotation.x = 0; p.mesh.position.y = SIDEWALK_HEIGHT;
      }
      continue;
    }

    // Dynamic crowd streaming across the 1.82 km megacity!
    const distToPlayer = Math.hypot(p.x - px, p.z - pz);
    if (distToPlayer > 86) {
      if (p.temporary) { scene.remove(p.mesh); peds.splice(i, 1); continue; }
      const spot = p.role === 'vendor' && city.vendorSpots?.length
        ? city.vendorSpots[i % city.vendorSpots.length]
        : pickSidewalkSpotAround(px, pz, 30, 74);
      p.x = spot.x; p.z = spot.z;
      p.state = p.role === 'vendor' ? 'vendor' : 'walk';
      p.chatPartner = null; p.reportedPolice = false;
      p.mesh.position.set(p.x, SIDEWALK_HEIGHT, p.z);
      continue;
    }

    let gesture = 'none';
    let moveSpd = 0;

    if (p.state === 'fight') {
      const dx = px - p.x, dz = pz - p.z;
      const d = Math.hypot(dx, dz) || 1;
      p.dirX = dx / d; p.dirZ = dz / d;
      if (p.staggerTimer > 0) {
        p.setAnim('idle', 1.0);
      } else if (d > 2.2 && !player.vehicle) {
        moveSpd = 5.4;
        p.setAnim('run', 1.05);
      } else {
        p.setAnim('idle', 1.0);
        if (!player.vehicle && d <= 2.4 && p.attackCooldown <= 0) {
          p.attackCooldown = 1.25;
          p.comboStep = ((p.comboStep || 0) + 1) % 3;
          if (audio) audio.playMelee(true, p.comboStep === 2);
          if (effects) effects.spawnSparks(px, player.y + 1.1, pz, 6);
          if (onPlayerHit) onPlayerHit(p.comboStep === 2 ? 14 : 10);
        }
      }
    } else if (p.state === 'call_police') {
      gesture = 'call';
      p.setAnim('idle', 1.0);
      p.stateTimer -= dt;
      if (p.stateTimer <= 0) {
        p.reportedPolice = true;
        if (police) police.addHeat(24);
        p.state = 'flee';
        p.fleeTimer = 6.0;
        p.speechText = '신고 완료! 공안 온다!';
        p.speechTimer = 2.4;
      }
    } else if (p.state === 'cower') {
      const hasSad = p.hasAnim && p.hasAnim('sad_pose');
      gesture = hasSad ? 'none' : 'cower';
      p.setAnim(hasSad ? 'sad_pose' : 'idle', 1.0);
      p.stateTimer -= dt;
      if (p.stateTimer <= 0) { p.state = 'flee'; p.fleeTimer = 5.0; }
    } else if (p.state === 'flee' || p.fleeTimer > 0) {
      p.fleeTimer -= dt;
      moveSpd = p.staggerTimer > 0 ? 1.5 : 6.6;
      const sneakStart = p.hasAnim && p.hasAnim('sneak_pose') && p.fleeTimer > 6.6;
      p.setAnim(sneakStart ? 'sneak_pose' : 'run', sneakStart ? 1.2 : 1.15);
      if (p.fleeTimer <= 0) {
        if (p.temporary) { scene.remove(p.mesh); peds.splice(i, 1); continue; }
        p.state = p.role === 'vendor' ? 'vendor' : 'walk';
      }
    } else if (p.state === 'chat') {
      const chatClip = p.hasAnim && (i % 2 === 0 ? p.hasAnim('agree') : p.hasAnim('headshake'))
        ? (i % 2 === 0 ? 'agree' : 'headShake')
        : null;
      gesture = chatClip ? 'none' : 'chat';
      p.setAnim(chatClip || 'idle', 1.0);
      p.stateTimer -= dt;
      if (p.stateTimer <= 0) { p.state = p.role === 'vendor' ? 'vendor' : 'walk'; p.chatPartner = null; }
    } else if (p.state === 'vendor') {
      const vendorClip = p.hasAnim && p.hasAnim('agree') && Math.sin(time * 0.6 + i) > 0.35 ? 'agree' : 'idle';
      gesture = vendorClip === 'agree' ? 'none' : (Math.sin(time + i) > 0.3 ? 'chat' : 'none');
      p.setAnim(vendorClip, 0.9);
      if (distToPlayer < 12 && p.speechTimer <= 0 && Math.random() < dt * 0.25) {
        p.speechText = '충칭 샤오미엔 ¥60 · [V] 구매!';
        p.speechTimer = 4.0;
      }
    } else {
      // Casual sidewalk stroll + organic NPC-to-NPC social chatting!
      moveSpd = p.speed;
      p.setAnim('walk', 0.88);
      p.turnTimer -= dt;
      if (p.turnTimer <= 0) {
        p.turnTimer = 3.5 + Math.random() * 5.5;
        const a = Math.random() * Math.PI * 2;
        p.dirX = Math.cos(a); p.dirZ = Math.sin(a);
      }
      // Look for another strolling citizen nearby to stop and chat!
      if (Math.random() < dt * 0.14) {
        for (let j = i - 1; j >= 0; j--) {
          const o = peds[j];
          if (o.state === 'walk' && Math.hypot(o.x - p.x, o.z - p.z) < 2.8) {
            const dx = o.x - p.x, dz = o.z - p.z;
            const d = Math.hypot(dx, dz) || 1;
            p.state = 'chat'; o.state = 'chat';
            p.stateTimer = o.stateTimer = 4.5 + Math.random() * 3;
            p.dirX = dx / d; p.dirZ = dz / d;
            o.dirX = -dx / d; o.dirZ = -dz / d;
            p.speechText = CITIZEN_CHAT_LINES[Math.floor(Math.random() * CITIZEN_CHAT_LINES.length)];
            p.speechTimer = 4.0;
            break;
          }
        }
      }
    }

    if (moveSpd > 0) {
      p.x += p.dirX * moveSpd * dt;
      p.z += p.dirZ * moveSpd * dt;
      for (const b of city.colliders) {
        if (p.x > b.minX - 0.5 && p.x < b.maxX + 0.5 && p.z > b.minZ - 0.5 && p.z < b.maxZ + 0.5) {
          p.dirX = -p.dirX; p.dirZ = -p.dirZ;
          p.x += p.dirX * 1.1; p.z += p.dirZ * 1.1;
        }
      }
    }

    if (p.hitCooldown <= 0) {
      for (const v of vehicles) {
        const dx = p.x - v.x;
        const dz = p.z - v.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < (v.radius + 0.6) ** 2 && Math.abs(v.speed) > 4.5) {
          const vd = Math.sqrt(dSq) || 1;
          p.knockedTimer = 6.0; p.collapseAnim = 0.01; p.hitCooldown = 6.5;
          p.deathStyle = 'back_launch';
          p.knockVx = (dx / vd) * Math.min(14, Math.abs(v.speed) * 0.65);
          p.knockVz = (dz / vd) * Math.min(14, Math.abs(v.speed) * 0.65);
          p.hitFlash = 1.0;
          if (onPedHit && v.driverType === 'player') onPedHit(p, v);
          break;
        } else if (dSq < 64 && Math.abs(v.speed) > 16 && p.state !== 'flee') {
          const d = Math.sqrt(dSq) || 1;
          p.dirX = dx / d; p.dirZ = dz / d;
          p.state = 'flee'; p.fleeTimer = 3.5;
        }
      }
    }

    if (p.mesh.visible) {
      p.mixer.update(dt);
      applyCombatBonePose(p.bones, {
        flinch: p.hitFlinch,
        hitVariant: p.hitVariant || 0,
        npcGesture: gesture,
        gestureTime: time + i * 1.3,
        meleePhase: p.state === 'fight' && p.attackCooldown > 0.9 ? (1.25 - p.attackCooldown) / 0.35 : 0,
        meleeStep: p.comboStep || 0,
      });
    }
    p.mesh.position.set(p.x, SIDEWALK_HEIGHT, p.z);
    p.mesh.rotation.y = Math.atan2(p.dirX, p.dirZ);
  }
}

export function pickSidewalkSpotAround(cx, cz, minDist = 20, maxDist = 68) {
  const a = Math.random() * Math.PI * 2;
  const r = minDist + Math.random() * (maxDist - minDist);
  const rawX = cx + Math.cos(a) * r;
  const rawZ = cz + Math.sin(a) * r;
  // Snap cleanly onto a sidewalk edge next to nearest 76m avenue
  const nearestRoadX = Math.round(rawX / CELL_STRIDE) * CELL_STRIDE;
  const nearestRoadZ = Math.round(rawZ / CELL_STRIDE) * CELL_STRIDE;
  const side = Math.random() < 0.5 ? -1 : 1;
  return Math.random() < 0.5
    ? { x: nearestRoadX + side * 13.5, z: rawZ }
    : { x: rawX, z: nearestRoadZ + side * 13.5 };
}
