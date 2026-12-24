import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';
import { SIDEWALK_HEIGHT } from './city.js';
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

/**
 * Instantiates a rigged Mixamo humanoid (`Soldier.glb` or `Xbot.glb`),
 * caches key upper/lower-body bones for procedural aiming, recoil, 3-hit melee,
 * jump tuck, and hit-flinch layering, and adds a grounded soft contact shadow!
 */
export function instantiateRiggedChar(gltf, { bodyTint = 0x8ea4be, visorColor = 0x00f0ff, castShadow = false, yawFix = Math.PI } = {}) {
  const root = new THREE.Group();
  const model = cloneSkinned(gltf.scene);
  model.rotation.y = yawFix;

  const bones = {};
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
      obj.material = m;
    }
  });

  root.add(model);

  // Soft grounded contact shadow decal beneath feet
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

  return { root, model, bones, mixer, setAnim };
}

/**
 * Layers procedural upper-body aiming, recoil kickback, 3-hit melee combo,
 * airborne jump tuck, and hit-flinch directly onto Mixamo bones AFTER mixer.update(dt)!
 */
export function applyCombatBonePose(bones, state) {
  if (!bones) return;
  const {
    aimBlend = 0,
    aimPitch = 0,
    twoHanded = false,
    recoil = 0,
    meleePhase = 0,
    meleeStep = 0,
    airborne = 0,
    flinch = 0,
  } = state;

  // 1. Tactical Upper-Body Shooting / Aiming Stance
  if (aimBlend > 0.01) {
    const a = aimBlend;
    const pitch = THREE.MathUtils.clamp(aimPitch, -0.55, 0.55);
    if (bones.Spine1) {
      bones.Spine1.rotation.y += 0.24 * a;
      bones.Spine1.rotation.x += (-0.08 + recoil * 0.14) * a;
    }
    if (bones.Spine2) {
      bones.Spine2.rotation.y += 0.28 * a;
      bones.Spine2.rotation.x += (-0.1 + pitch * 0.32 - recoil * 0.22) * a;
    }
    if (bones.Head) {
      bones.Head.rotation.y -= 0.42 * a;
      bones.Head.rotation.x += pitch * 0.25 * a;
    }
    if (bones.RightArm) {
      // Raise right arm forward to aim downrange
      bones.RightArm.rotation.x = THREE.MathUtils.lerp(bones.RightArm.rotation.x, -1.32 + pitch * 0.85 - recoil * 0.36, a);
      bones.RightArm.rotation.y = THREE.MathUtils.lerp(bones.RightArm.rotation.y, 0.15, a);
      bones.RightArm.rotation.z = THREE.MathUtils.lerp(bones.RightArm.rotation.z, 0.22, a);
    }
    if (bones.RightForeArm) {
      bones.RightForeArm.rotation.x = THREE.MathUtils.lerp(bones.RightForeArm.rotation.x, -0.18 - recoil * 0.24, a);
      bones.RightForeArm.rotation.z = THREE.MathUtils.lerp(bones.RightForeArm.rotation.z, -0.1, a);
    }
    if (bones.LeftArm) {
      if (twoHanded) {
        // Two-handed rifle/SMG/shotgun support grip
        bones.LeftArm.rotation.x = THREE.MathUtils.lerp(bones.LeftArm.rotation.x, -1.18 + pitch * 0.75 - recoil * 0.22, a);
        bones.LeftArm.rotation.y = THREE.MathUtils.lerp(bones.LeftArm.rotation.y, -0.58, a);
        bones.LeftArm.rotation.z = THREE.MathUtils.lerp(bones.LeftArm.rotation.z, -0.35, a);
      } else {
        // Pistol off-hand support
        bones.LeftArm.rotation.x = THREE.MathUtils.lerp(bones.LeftArm.rotation.x, -0.95 + pitch * 0.6, a);
        bones.LeftArm.rotation.y = THREE.MathUtils.lerp(bones.LeftArm.rotation.y, -0.45, a);
      }
    }
    if (bones.LeftForeArm && twoHanded) {
      bones.LeftForeArm.rotation.x = THREE.MathUtils.lerp(bones.LeftForeArm.rotation.x, -0.68, a);
      bones.LeftForeArm.rotation.z = THREE.MathUtils.lerp(bones.LeftForeArm.rotation.z, 0.45, a);
    }
  }

  // 2. 3-Hit Melee Combo (0: Right Hook, 1: Left Cross, 2: High Kick!)
  if (meleePhase > 0.01) {
    const swing = Math.sin(meleePhase * Math.PI);
    if (meleeStep === 0) {
      if (bones.Spine2) bones.Spine2.rotation.y -= swing * 0.72;
      if (bones.RightArm) {
        bones.RightArm.rotation.x -= swing * 1.45;
        bones.RightArm.rotation.z += swing * 0.35;
      }
      if (bones.RightForeArm) bones.RightForeArm.rotation.x -= swing * 0.45;
    } else if (meleeStep === 1) {
      if (bones.Spine2) bones.Spine2.rotation.y += swing * 0.78;
      if (bones.LeftArm) {
        bones.LeftArm.rotation.x -= swing * 1.5;
        bones.LeftArm.rotation.z -= swing * 0.35;
      }
      if (bones.LeftForeArm) bones.LeftForeArm.rotation.x -= swing * 0.42;
    } else {
      // High cyber kick!
      if (bones.Spine1) bones.Spine1.rotation.x -= swing * 0.35;
      if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= swing * 1.45;
      if (bones.RightLeg) bones.RightLeg.rotation.x += swing * 0.25;
      if (bones.LeftArm) bones.LeftArm.rotation.x -= swing * 0.75;
    }
  }

  // 3. Airborne Jump Knee Tuck
  if (airborne > 0.01) {
    if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x -= 0.48 * airborne;
    if (bones.LeftLeg) bones.LeftLeg.rotation.x += 0.65 * airborne;
    if (bones.RightUpLeg) bones.RightUpLeg.rotation.x -= 0.32 * airborne;
    if (bones.RightLeg) bones.RightLeg.rotation.x += 0.48 * airborne;
  }

  // 4. Hit Flinch Impulse
  if (flinch > 0.01) {
    if (bones.Spine2) bones.Spine2.rotation.x -= flinch * 0.42;
    if (bones.Head) bones.Head.rotation.x -= flinch * 0.3;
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
  });
  char.root.position.set(startX, 0, startZ);
  scene.add(char.root);

  // Meter-scale 3D weapon mount synced cleanly to mixamorig:RightHand every frame!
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
    bones: char.bones,
    mixer: char.mixer,
    setAnim: char.setAnim,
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

    // Combat, weapon, aiming & motion state
    currentWeapon: 'pistol',
    ownedWeapons: new Set(['unarmed', 'pistol', 'smg']),
    ammoInMag: { pistol: 12, smg: 32, shotgun: 6 },
    ammoReserve: { pistol: 96, smg: 160, shotgun: 30 },
    reloadTimer: 0,
    isAds: false,
    aimHoldTimer: 0,
    aimBlend: 0,
    aimPitch: 0,
    recoil: 0,
    meleeTimer: 0,
    meleeDuration: 0.34,
    meleeStep: 0,
    meleeComboReset: 0,
    hitFlinch: 0,
    airborneBlend: 0,

    setVisible(v) {
      char.root.visible = v;
    },
    getWeaponSpec() {
      return WEAPON_SPECS[this.currentWeapon] || WEAPON_SPECS.pistol;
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
      this.reloadTimer = spec.reloadTime;
      return true;
    },
    triggerMelee() {
      if (this.meleeTimer > 0.08) return false;
      this.meleeDuration = this.meleeStep === 2 ? 0.4 : 0.32;
      this.meleeTimer = this.meleeDuration;
      this.meleeComboReset = 1.2;
      const stepUsed = this.meleeStep;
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
      this.vehicle = null;
      this.invulnTimer = 1.5;
      this.reloadTimer = 0;
      this.meleeTimer = 0;
      this.isAds = false;
      this.setVisible(true);
      if (this.charHandle) this.charHandle.body.setTranslation({ x, y: 0.9, z }, true);
      char.root.position.set(x, 0, z);
    },
  };

  // Show default pistol at start
  weaponRigs.pistol.group.visible = true;
  return player;
}

export function updatePlayerOnFoot(player, moveX, moveZ, sprint, jump, dt, camYaw, camPitch, aimWorldPoint, city, physics) {
  if (player.invulnTimer > 0) player.invulnTimer -= dt;
  if (player.shootCooldown > 0) player.shootCooldown -= dt;
  if (player.aimHoldTimer > 0) player.aimHoldTimer -= dt;
  if (player.recoil > 0) player.recoil = Math.max(0, player.recoil - dt * 6.2);
  if (player.hitFlinch > 0) player.hitFlinch = Math.max(0, player.hitFlinch - dt * 5.0);
  if (player.meleeTimer > 0) player.meleeTimer = Math.max(0, player.meleeTimer - dt);
  if (player.meleeComboReset > 0) {
    player.meleeComboReset -= dt;
    if (player.meleeComboReset <= 0) player.meleeStep = 0;
  }

  // Reload timer completion
  if (player.reloadTimer > 0) {
    player.reloadTimer -= dt;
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

  if (mag > 0.08) {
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

  // Forward melee lunge
  if (player.meleeTimer > player.meleeDuration * 0.45) {
    player.vx += Math.sin(player.heading) * 6.5 * dt * 10;
    player.vz += Math.cos(player.heading) * 6.5 * dt * 10;
  }

  // Rotate character to match camera aim direction smoothly when aiming or shooting!
  if (isAimingNow) {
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

  let groundY = 0;
  const modX = Math.abs(((player.x + 38) % 76 + 76) % 76 - 38);
  const modZ = Math.abs(((player.z + 38) % 76 + 76) % 76 - 38);
  if (modX < 27 && modZ < 27) groundY = SIDEWALK_HEIGHT;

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

  // 1. Update base skeletal animation
  player.mixer.update(dt);

  // 2. Layer procedural upper-body aiming, recoil, melee combo, jump tuck, and flinch!
  const meleePhase = player.meleeTimer > 0 ? 1 - player.meleeTimer / player.meleeDuration : 0;
  const activeStep = (player.meleeStep + 2) % 3;
  applyCombatBonePose(player.bones, {
    aimBlend: player.aimBlend,
    aimPitch: player.aimPitch,
    twoHanded: spec.twoHanded,
    recoil: player.recoil,
    meleePhase,
    meleeStep: activeStep,
    airborne: player.airborneBlend,
    flinch: player.hitFlinch,
  });

  player.mesh.position.set(player.x, player.y, player.z);
  player.mesh.rotation.y = player.heading;

  // 3. Sync 3D weapon anchor to exact animated RightHand bone & orient barrel toward 3D aim point!
  if (spec.isGun && player.bones.RightHand) {
    player.mesh.updateMatrixWorld(true);
    player.bones.RightHand.getWorldPosition(_handWorld);
    _handLocal.copy(_handWorld);
    player.mesh.worldToLocal(_handLocal);

    // Blend between relaxed hip hand position and crisp shoulder aiming position
    const aimOffsetZ = player.aimBlend * 0.08 - player.recoil * 0.07;
    const aimOffsetY = -0.02 + player.aimBlend * 0.02 + player.recoil * 0.025;
    player.weaponAnchor.position.set(_handLocal.x, _handLocal.y + aimOffsetY, _handLocal.z + aimOffsetZ);

    if (aimWorldPoint && player.aimBlend > 0.35) {
      player.weaponAnchor.lookAt(aimWorldPoint);
      player.weaponAnchor.rotateX(-player.recoil * 0.24);
    } else {
      player.weaponAnchor.rotation.set(0.32 - player.aimBlend * 0.32, 0.12, 0);
    }
  }
}

export function createPedestrians(scene, assets, city, count = 12) {
  const tints = [0x8ea2ba, 0xb88f84, 0x7aa4aa, 0xa88eb8, 0xb8ab88, 0x82a896];
  const visors = [0x00f0ff, 0xff4275, 0xffc94d, 0x00ffaa, 0xb388ff];
  const peds = [];
  const hasXbot = !!assets.xbotGltf;

  for (let i = 0; i < count; i++) {
    const pos = pickSidewalkSpot(city);
    // Mix Xbot sleek cyber-citizens (75%) + Soldier citizens (25%) for distinct crowd variety
    const useXbot = hasXbot && i % 4 !== 0;
    const pedGltf = useXbot ? (i % 2 === 0 ? assets.xbotGltf : (assets.citizenFemaleGltf || assets.xbotGltf)) : assets.soldierGltf;
    const char = instantiateRiggedChar(pedGltf, {
      bodyTint: tints[i % tints.length],
      visorColor: visors[i % visors.length],
      castShadow: false,
      yawFix: useXbot ? 0 : Math.PI,
    });
    char.root.position.set(pos.x, SIDEWALK_HEIGHT, pos.z);
    char.setAnim('walk', 0.85);
    scene.add(char.root);

    peds.push({
      mesh: char.root,
      bones: char.bones,
      mixer: char.mixer,
      setAnim: char.setAnim,
      x: pos.x, z: pos.z,
      dirX: Math.random() < 0.5 ? 1 : -1,
      dirZ: 0,
      speed: 1.9 + Math.random() * 0.9,
      hp: 60,
      maxHp: 60,
      hitFlinch: 0,
      fleeTimer: 0,
      turnTimer: 3 + Math.random() * 6,
      hitCooldown: 0,
      knockedTimer: 0,
    });
  }
  return peds;
}

export function spawnFleeingPed(scene, assets, x, z, awayX, awayZ) {
  const useXbot = !!assets.xbotGltf;
  const char = instantiateRiggedChar(useXbot ? assets.xbotGltf : assets.soldierGltf, {
    bodyTint: 0xb09c88,
    visorColor: 0xffc94d,
    castShadow: false,
    yawFix: useXbot ? 0 : Math.PI,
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
    x, z,
    dirX: awayX / len, dirZ: awayZ / len,
    speed: 6.4, hp: 50, maxHp: 50, hitFlinch: 0,
    fleeTimer: 8.0, turnTimer: 5,
    hitCooldown: 1.0, knockedTimer: 0, temporary: true,
  };
}

export function panicNearbyPedestrians(peds, ox, oz, radius = 34) {
  const rSq = radius * radius;
  for (const p of peds) {
    if (p.knockedTimer > 0) continue;
    const dx = p.x - ox, dz = p.z - oz;
    const dSq = dx * dx + dz * dz;
    if (dSq < rSq) {
      const d = Math.sqrt(dSq) || 1;
      p.dirX = dx / d;
      p.dirZ = dz / d;
      p.fleeTimer = Math.max(p.fleeTimer, 6.5);
    }
  }
}

export function damagePedestrian(ped, dmg, knockX, knockZ, effects) {
  if (!ped || ped.knockedTimer > 0) return false;
  ped.hp -= dmg;
  ped.hitFlinch = 1.0;
  ped.x += knockX * 0.45;
  ped.z += knockZ * 0.45;
  const len = Math.hypot(knockX, knockZ) || 1;
  ped.dirX = knockX / len;
  ped.dirZ = knockZ / len;
  ped.fleeTimer = 8.0;
  if (effects) effects.spawnHitImpact(ped.x, SIDEWALK_HEIGHT + 1.1, ped.z, true);
  if (ped.hp <= 0) {
    ped.knockedTimer = 7.5;
    ped.hitCooldown = 8.0;
    if (effects) effects.spawnPickup('cash', ped.x, SIDEWALK_HEIGHT, ped.z, 80 + Math.floor(Math.random() * 90));
    return true;
  }
  return false;
}

export function updatePedestrians(peds, dt, vehicles, city, scene, onPedHit) {
  for (let i = peds.length - 1; i >= 0; i--) {
    const p = peds[i];
    if (p.hitCooldown > 0) p.hitCooldown -= dt;
    if (p.hitFlinch > 0) p.hitFlinch = Math.max(0, p.hitFlinch - dt * 5);

    if (p.knockedTimer > 0) {
      p.knockedTimer -= dt;
      p.mesh.rotation.x = Math.PI * 0.48;
      p.mesh.position.y = 0.28;
      if (p.knockedTimer <= 0) {
        if (p.temporary) { scene.remove(p.mesh); peds.splice(i, 1); continue; }
        const spot = pickSidewalkSpot(city);
        p.x = spot.x; p.z = spot.z;
        p.hp = p.maxHp;
        p.mesh.rotation.x = 0; p.mesh.position.y = SIDEWALK_HEIGHT;
      }
      continue;
    }

    if (p.fleeTimer > 0) {
      p.fleeTimer -= dt;
      p.setAnim('run', 1.15);
      if (p.fleeTimer <= 0 && p.temporary) { scene.remove(p.mesh); peds.splice(i, 1); continue; }
    } else {
      p.setAnim('walk', 0.85);
      p.turnTimer -= dt;
      if (p.turnTimer <= 0) {
        p.turnTimer = 3 + Math.random() * 6;
        const a = Math.random() * Math.PI * 2;
        p.dirX = Math.cos(a); p.dirZ = Math.sin(a);
      }
    }

    const spd = p.fleeTimer > 0 ? 6.8 : p.speed;
    p.x += p.dirX * spd * dt;
    p.z += p.dirZ * spd * dt;

    for (const b of city.colliders) {
      if (p.x > b.minX - 0.5 && p.x < b.maxX + 0.5 && p.z > b.minZ - 0.5 && p.z < b.maxZ + 0.5) {
        p.dirX = -p.dirX; p.dirZ = -p.dirZ;
        p.x += p.dirX * 1.2; p.z += p.dirZ * 1.2;
      }
    }
    const bound = city.worldHalf - 5;
    if (Math.abs(p.x) > bound) { p.dirX = -p.dirX; p.x = Math.sign(p.x) * bound; }
    if (Math.abs(p.z) > bound) { p.dirZ = -p.dirZ; p.z = Math.sign(p.z) * bound; }

    if (p.hitCooldown <= 0) {
      for (const v of vehicles) {
        const dx = p.x - v.x;
        const dz = p.z - v.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < (v.radius + 0.6) ** 2 && Math.abs(v.speed) > 4.5) {
          p.knockedTimer = 5.5; p.hitCooldown = 6;
          if (onPedHit && v.driverType === 'player') onPedHit(p, v);
          break;
        } else if (dSq < 64 && Math.abs(v.speed) > 16) {
          const d = Math.sqrt(dSq) || 1;
          p.dirX = dx / d; p.dirZ = dz / d;
          p.fleeTimer = 3.5;
        }
      }
    }

    if (p.mesh.visible) {
      p.mixer.update(dt);
      if (p.hitFlinch > 0.01) applyCombatBonePose(p.bones, { flinch: p.hitFlinch });
    }
    p.mesh.position.set(p.x, SIDEWALK_HEIGHT, p.z);
    p.mesh.rotation.y = Math.atan2(p.dirX, p.dirZ);
  }
}

function pickSidewalkSpot(city) {
  const rc = city.roadCenters[1 + Math.floor(Math.random() * (city.roadCenters.length - 2))];
  const side = Math.random() < 0.5 ? -1 : 1;
  const along = (Math.random() * 2 - 1) * (city.worldHalf - 35);
  return Math.random() < 0.5 ? { x: rc + side * 13.5, z: along } : { x: along, z: rc + side * 13.5 };
}
