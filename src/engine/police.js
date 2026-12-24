import * as THREE from 'three';
import { createVehicle, updateVehiclePhysics, normalizeAngle } from './vehicles.js';
import { instantiateRiggedChar, applyCombatBonePose } from './player.js';
import { buildWeaponRig } from './weapons.js';
import { SIDEWALK_HEIGHT } from './city.js';

const _copHand = new THREE.Vector3();
const _copAim = new THREE.Vector3();
const _copMuzzle = new THREE.Vector3();

/**
 * Escalating 1–5 Star Cyberpunk Police System:
 * - Interceptor cruisers & SWAT Armored Vans
 * - ARMED FOOT POLICE OFFICERS who deploy from nearby cruisers, sprint to tactical range,
 *   raise 3D rifles in an aiming stance, fire visible red tracer bursts with muzzle flashes,
 *   flinch when shot/punched, and drop cash + ammo on defeat!
 * - Overhead Searchlight Drones (3★+) & Illuminated Roadblocks (3★+)
 * - Line-of-sight evasion countdown & Busted capture mechanic
 */
export function createPoliceSystem(scene, city, sprites, assets, physics) {
  let heat = 0;
  let stars = 0;
  let isSeen = false;
  let evasionProgress = 0;
  let bustProgress = 0;
  let spawnCooldown = 0;
  let footSpawnCooldown = 0;
  let dispatchGrace = 0;
  let heatIdleTimer = 0;
  let droneRespawnCooldown = 0;
  let roadblocks = [];
  let drones = [];
  let footCops = [];
  const policeVehicles = [];

  const sirenLightRed = new THREE.PointLight(0xff1e3c, 0, 26, 1.5);
  const sirenLightBlue = new THREE.PointLight(0x1e8cff, 0, 26, 1.5);
  scene.add(sirenLightRed, sirenLightBlue);

  function calcStars(h) {
    if (h >= 560) return 5;
    if (h >= 400) return 4;
    if (h >= 260) return 3;
    if (h >= 135) return 2;
    if (h >= 45) return 1;
    return 0;
  }

  function addHeat(amount) {
    if (amount <= 0) return;
    heat = Math.min(660, heat + amount);
    heatIdleTimer = 0;
    const next = calcStars(heat);
    if (next > stars) {
      stars = next;
      evasionProgress = 0;
      dispatchGrace = 3.2;
    } else if (isSeen) {
      evasionProgress = Math.max(0, evasionProgress - 0.25);
    }
  }

  function clearFootCops() {
    for (const c of footCops) scene.remove(c.mesh);
    footCops = [];
  }

  function clearWanted(vehicles) {
    heat = 0;
    stars = 0;
    isSeen = false;
    evasionProgress = 0;
    bustProgress = 0;
    dispatchGrace = 0;
    heatIdleTimer = 0;
    droneRespawnCooldown = 0;
    clearDrones();
    clearRoadblocks();
    clearFootCops();
    for (let i = policeVehicles.length - 1; i >= 0; i--) {
      const pv = policeVehicles[i];
      pv.sirenActive = false;
      if (pv.driverType !== 'player') {
        pv.driverType = 'none';
        if (vehicles) {
          const idx = vehicles.indexOf(pv);
          if (idx >= 0) {
            scene.remove(pv.mesh);
            if (physics?.removeVehicleBody && pv.phys) physics.removeVehicleBody(pv.phys);
            vehicles.splice(idx, 1);
            policeVehicles.splice(i, 1);
          }
        }
      }
    }
  }

  function createFootCop(x, z, isSwatOfficer = false) {
    const char = instantiateRiggedChar(assets.policeCharGltf || assets.soldierGltf, {
      bodyTint: isSwatOfficer ? 0x1c222e : 0x26395c,
      visorColor: isSwatOfficer ? 0xff2e4c : 0x2aa8ff,
      castShadow: false,
      yawFix: Math.PI,
      archetype: isSwatOfficer ? 'swat' : 'police',
    });
    char.root.position.set(x, 0, z);

    // Shoulder flashing beacon
    const beacon = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.08, 0.12),
      new THREE.MeshBasicMaterial({ color: 0xff1e3c })
    );
    beacon.position.set(0.24, 1.55, 0);
    char.root.add(beacon);

    // Real 3D SMG held in tactical hands!
    const weaponRig = buildWeaponRig(isSwatOfficer ? 'shotgun' : 'smg', assets, 0xff2e4c);
    char.root.add(weaponRig.group);

    scene.add(char.root);
    return {
      mesh: char.root,
      bones: char.bones,
      mixer: char.mixer,
      setAnim: char.setAnim,
      setHitFlash: char.setHitFlash,
      weaponRig,
      beacon,
      x,
      z,
      heading: 0,
      hp: isSwatOfficer ? 110 : 75,
      maxHp: isSwatOfficer ? 110 : 75,
      isSwatOfficer,
      shootTimer: 1.1 + Math.random() * 0.8,
      recoil: 0,
      hitFlinch: 0,
      hitFlash: 0,
      hitVariant: 0,
      deathStyle: 'crumple_fwd',
      knockVx: 0,
      knockVz: 0,
      staggerTimer: 0,
      aimBlend: 0,
      deadTimer: 0,
      dead: false,
      strafeSign: Math.random() < 0.5 ? 1 : -1,
    };
  }

  function createDrone(x, z) {
    const g = new THREE.Group();
    g.position.set(x, 22, z);

    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 2.0, 0.75, 8),
      new THREE.MeshStandardMaterial({ color: 0x161f2e, metalness: 0.75, roughness: 0.25 })
    );
    g.add(body);

    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff2e4c })
    );
    eye.position.set(0, -0.35, 1.35);
    g.add(eye);

    const redL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.4), new THREE.MeshBasicMaterial({ color: 0xff1e3c }));
    redL.position.set(-1.5, 0.45, 0);
    g.add(redL);
    const blueL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.2, 0.4), new THREE.MeshBasicMaterial({ color: 0x1e8cff }));
    blueL.position.set(1.5, 0.45, 0);
    g.add(blueL);

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xdff6ff, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false,
    });
    const beam = new THREE.Mesh(new THREE.ConeGeometry(8.5, 23, 18, 1, true), beamMat);
    beam.position.set(0, -11.5, 0);
    g.add(beam);

    scene.add(g);
    return {
      mesh: g, x, y: 22, z,
      orbitAngle: Math.random() * Math.PI * 2,
      hp: 80, shootTimer: 3.0, redL, blueL, beam,
    };
  }

  function clearDrones() {
    for (const d of drones) scene.remove(d.mesh);
    drones = [];
  }

  function clearRoadblocks() {
    for (const rb of roadblocks) scene.remove(rb.group);
    roadblocks = [];
  }

  function spawnRoadblock(targetX, targetZ, playerHeading) {
    const dist = 88;
    const rx = targetX + Math.sin(playerHeading) * dist;
    const rz = targetZ + Math.cos(playerHeading) * dist;
    const bestX = city.roadCenters.reduce((a, b) => Math.abs(b - rx) < Math.abs(a - rx) ? b : a);
    const bestZ = city.roadCenters.reduce((a, b) => Math.abs(b - rz) < Math.abs(a - rz) ? b : a);
    const horiz = Math.abs(Math.sin(playerHeading)) > Math.abs(Math.cos(playerHeading));

    const g = new THREE.Group();
    const bx = horiz ? bestX : rx;
    const bz = horiz ? rz : bestZ;
    g.position.set(
      Math.max(-city.worldHalf + 24, Math.min(city.worldHalf - 24, bx)),
      0,
      Math.max(-city.worldHalf + 24, Math.min(city.worldHalf - 24, bz))
    );
    if (!horiz) g.rotation.y = Math.PI * 0.5;

    const barMat = new THREE.MeshStandardMaterial({ color: 0x1a2230, roughness: 0.5, metalness: 0.6 });
    const warnMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b });
    for (const ox of [-5.2, 0, 5.2]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.15, 0.9), barMat);
      b.position.set(ox, 0.58, 0); b.castShadow = true; g.add(b);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.25, 0.96), warnMat);
      stripe.position.set(ox, 0.95, 0); g.add(stripe);
    }
    scene.add(g);
    roadblocks.push({ group: g, x: g.position.x, z: g.position.z, life: 42 });
  }

  function spawnPoliceUnit(vehicles, targetPos, isSwat = false) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 64 + Math.random() * 32;
    let sx = Math.max(-city.worldHalf + 18, Math.min(city.worldHalf - 18, targetPos.x + Math.cos(angle) * dist));
    let sz = Math.max(-city.worldHalf + 18, Math.min(city.worldHalf - 18, targetPos.z + Math.sin(angle) * dist));

    if (Math.random() < 0.5) {
      sx = city.roadCenters.reduce((a, b) => Math.abs(b - sx) < Math.abs(a - sx) ? b : a);
    } else {
      sz = city.roadCenters.reduce((a, b) => Math.abs(b - sz) < Math.abs(a - sz) ? b : a);
    }

    const heading = Math.atan2(targetPos.x - sx, targetPos.z - sz);
    const pv = createVehicle(isSwat ? 'swat' : 'police', sx, sz, heading, assets, sprites, physics);
    pv.driverType = 'police';
    pv.isOccupied = true;
    pv.sirenActive = true;
    scene.add(pv.mesh);
    vehicles.push(pv);
    policeVehicles.push(pv);
    return pv;
  }

  function update(dt, time, player, vehicles, effects, audio, onBusted, onShotHit) {
    const px = player.vehicle ? player.vehicle.x : player.x;
    const py = player.vehicle ? player.vehicle.y + 0.9 : player.y + 1.25;
    const pz = player.vehicle ? player.vehicle.z : player.z;
    const pSpeed = player.vehicle ? Math.abs(player.vehicle.speed) : Math.hypot(player.vx, player.vz);
    const pHeading = player.vehicle ? player.vehicle.heading : player.heading;

    const flashA = Math.sin(time * 16) > 0;
    let closestCop = null;
    let closestDist = Infinity;

    for (const v of vehicles) {
      if (!v.spec.isPolice) continue;
      if (v.sirenActive && !v.destroyed) {
        if (v.sirenRed) v.sirenRed.material.color.setHex(flashA ? 0xff1e3c : 0x2b080e);
        if (v.sirenBlue) v.sirenBlue.material.color.setHex(flashA ? 0x091c33 : 0x2aa8ff);
        const d = Math.hypot(v.x - px, v.z - pz);
        if (d < closestDist) { closestDist = d; closestCop = v; }
      } else {
        if (v.sirenRed) v.sirenRed.material.color.setHex(0x4a0e18);
        if (v.sirenBlue) v.sirenBlue.material.color.setHex(0x0d2b4d);
      }
    }

    if (closestCop && closestDist < 65) {
      const fade = Math.max(0, 1 - closestDist / 65);
      sirenLightRed.intensity = flashA ? 38 * fade : 0;
      sirenLightBlue.intensity = flashA ? 0 : 38 * fade;
      sirenLightRed.position.set(closestCop.x - 0.6, closestCop.y + 3.0, closestCop.z);
      sirenLightBlue.position.set(closestCop.x + 0.6, closestCop.y + 3.0, closestCop.z);
    } else {
      sirenLightRed.intensity = 0;
      sirenLightBlue.intensity = 0;
    }

    for (let i = policeVehicles.length - 1; i >= 0; i--) {
      const pv = policeVehicles[i];
      if (pv.destroyed || pv.driverType === 'player') policeVehicles.splice(i, 1);
    }

    heatIdleTimer += dt;
    if (dispatchGrace > 0) dispatchGrace = Math.max(0, dispatchGrace - dt);
    if (droneRespawnCooldown > 0) droneRespawnCooldown = Math.max(0, droneRespawnCooldown - dt);

    if (stars === 0) {
      if (heat > 0 && heatIdleTimer > 3.0) {
        heat = Math.max(0, heat - dt * 7.5);
      }
      evasionProgress = 0;
      bustProgress = 0;
      isSeen = false;
      return;
    }

    const desiredCars = [0, 1, 2, 3, 4, 4][stars];
    const desiredSwat = stars >= 5 ? 2 : stars >= 4 ? 1 : 0;
    const desiredDrones = stars >= 5 ? 2 : stars >= 3 ? 1 : 0;
    const desiredFootCops = player.vehicle ? (stars >= 3 ? 2 : stars >= 2 ? 1 : 0) : [0, 1, 2, 3, 4, 4][stars];

    spawnCooldown -= dt;
    if (spawnCooldown <= 0) {
      const activeSwat = policeVehicles.filter((p) => p.typeId === 'swat').length;
      if (policeVehicles.length < desiredCars) {
        spawnPoliceUnit(vehicles, { x: px, z: pz }, activeSwat < desiredSwat);
        spawnCooldown = stars === 1 ? 4.5 : 3.2;
      } else if (stars >= 3 && roadblocks.length < 2) {
        spawnRoadblock(px, pz, pHeading);
        spawnCooldown = 6.5;
      } else {
        spawnCooldown = 1.6;
      }
    }

    // Deploy Armed Foot Police Officers from nearby cruisers or surrounding blocks!
    footSpawnCooldown -= dt;
    const aliveFoot = footCops.filter((c) => !c.dead).length;
    if (footSpawnCooldown <= 0 && aliveFoot < desiredFootCops) {
      let sx = null, sz = null;
      if (closestCop && closestDist < 34) {
        sx = closestCop.x + Math.cos(closestCop.heading) * 2.4;
        sz = closestCop.z - Math.sin(closestCop.heading) * 2.4;
      } else if (!player.vehicle) {
        const a = Math.random() * Math.PI * 2;
        const dist = 26 + Math.random() * 14;
        sx = Math.max(-city.worldHalf + 14, Math.min(city.worldHalf - 14, px + Math.cos(a) * dist));
        sz = Math.max(-city.worldHalf + 14, Math.min(city.worldHalf - 14, pz + Math.sin(a) * dist));
      }
      if (sx !== null) {
        footCops.push(createFootCop(sx, sz, stars >= 4 && Math.random() < 0.5));
        footSpawnCooldown = stars === 1 ? 5.0 : 3.6;
      }
    }

    while (drones.length < desiredDrones && droneRespawnCooldown <= 0) {
      drones.push(createDrone(px + (Math.random() - 0.5) * 44, pz + (Math.random() - 0.5) * 44));
    }

    let seenNow = false;
    for (let i = 0; i < policeVehicles.length; i++) {
      const pv = policeVehicles[i];
      const dx = px - pv.x;
      const dz = pz - pv.z;
      const dist = Math.hypot(dx, dz);

      if (dist > 175) {
        pv.sirenActive = false;
        scene.remove(pv.mesh);
        if (physics?.removeVehicleBody && pv.phys) physics.removeVehicleBody(pv.phys);
        const vIdx = vehicles.indexOf(pv);
        if (vIdx >= 0) vehicles.splice(vIdx, 1);
        policeVehicles.splice(i, 1);
        i--;
        continue;
      }

      if (dist < 48) seenNow = true;

      // When player is on foot, police cars stop ~16m out to form a tactical perimeter instead of endlessly ramming!
      const stopForShootout = !player.vehicle && dist < 16;
      const flankSide = i % 2 === 0 ? 1 : -1;
      const lead = stars >= 2 && dist > 16 ? Math.min(18, pSpeed * 0.45) : 0;
      const tx = px + Math.sin(pHeading) * lead + Math.cos(pHeading) * (dist < 18 ? 0 : flankSide * 4);
      const tz = pz + Math.cos(pHeading) * lead - Math.sin(pHeading) * (dist < 18 ? 0 : flankSide * 4);

      const targetHeading = Math.atan2(tx - pv.x, tz - pv.z);
      const diff = normalizeAngle(targetHeading - pv.heading);
      const steer = THREE.MathUtils.clamp(diff * 2.4, -1, 1);
      const ramMode = !!player.vehicle && dist < 24 && Math.abs(diff) < 0.7;

      const aiInput = stopForShootout
        ? { throttle: 0, brake: 0.9, steer, drift: false, boost: false }
        : {
            throttle: Math.abs(diff) > 1.8 && dist < 14 ? 0.25 : 0.9 + stars * 0.04,
            brake: Math.abs(diff) > 2.0 && pv.speed > 10 ? 0.75 : 0,
            steer,
            drift: Math.abs(diff) > 1.2 && pv.speed > 16,
            boost: ramMode && stars >= 3,
          };
      updateVehiclePhysics(pv, aiInput, dt, city, effects, false);
    }

    // Update Armed Foot Police Officers (tactical chase, aim pose, hit physics, gunfights!)
    for (let i = footCops.length - 1; i >= 0; i--) {
      const c = footCops[i];
      if (c.hitFlash > 0) {
        c.hitFlash = Math.max(0, c.hitFlash - dt * 9.5);
        if (c.setHitFlash) c.setHitFlash(c.hitFlash, c.hitVariant === 0 ? 0xffb703 : 0xff2244);
      }
      if (c.staggerTimer > 0) c.staggerTimer = Math.max(0, c.staggerTimer - dt);

      const hasKnock = Math.hypot(c.knockVx || 0, c.knockVz || 0) > 0.08;
      if (hasKnock && (!c.dead || (c.deadBlend || 0) < 0.88)) {
        c.x += c.knockVx * dt;
        c.z += c.knockVz * dt;
        const damp = Math.exp(-10 * dt);
        c.knockVx *= damp;
        c.knockVz *= damp;
        for (const b of city.colliders) {
          if (c.x > b.minX - 0.6 && c.x < b.maxX + 0.6 && c.z > b.minZ - 0.6 && c.z < b.maxZ + 0.6) {
            c.x -= c.knockVx * dt * 1.4;
            c.z -= c.knockVz * dt * 1.4;
            c.knockVx = 0; c.knockVz = 0;
            break;
          }
        }
      }

      if (c.dead) {
        c.deadTimer -= dt;
        c.deadBlend = Math.min(1, (c.deadBlend || 0) + dt * 3.2);
        const fall = c.deadBlend * c.deadBlend;
        if (c.deathStyle === 'back_launch') {
          c.mesh.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.47, fall);
        } else if (c.deathStyle === 'spin_fall') {
          c.mesh.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.44, fall);
          c.mesh.rotation.y += dt * (1 - c.deadBlend) * 4.5;
        } else {
          c.mesh.rotation.x = THREE.MathUtils.lerp(0, Math.PI * 0.47, fall);
        }
        c.mesh.position.set(c.x, THREE.MathUtils.lerp(c.mesh.position.y, 0.24, Math.min(1, dt * 8)), c.z);
        applyCombatBonePose(c.bones, { collapseProgress: c.deadBlend, deathStyle: c.deathStyle });
        if (c.deadBlend >= 0.99 && c.setHitFlash) c.setHitFlash(0);
        if (c.deadTimer <= 0) {
          scene.remove(c.mesh);
          footCops.splice(i, 1);
        }
        continue;
      }

      if (c.recoil > 0) c.recoil = Math.max(0, c.recoil - dt * 6);
      if (c.hitFlinch > 0) c.hitFlinch = Math.max(0, c.hitFlinch - dt * 4.5);
      c.beacon.material.color.setHex(flashA ? 0xff1e3c : 0x2aa8ff);

      const dx = px - c.x;
      const dz = pz - c.z;
      const dist = Math.hypot(dx, dz) || 1;
      if (dist > 110) {
        scene.remove(c.mesh);
        footCops.splice(i, 1);
        continue;
      }
      if (dist < 38) seenNow = true;

      c.heading = Math.atan2(dx, dz);
      const inFireRange = dist < 34;

      if (c.staggerTimer > 0) {
        c.setAnim('idle', 1.0);
      } else if (dist > 17) {
        const spd = stars === 1 ? 5.2 : 6.1;
        c.x += (dx / dist) * spd * dt;
        c.z += (dz / dist) * spd * dt;
        c.setAnim('run', 1.05);
      } else if (dist > 10) {
        const sx = (-dz / dist) * c.strafeSign * 2.1;
        const sz = (dx / dist) * c.strafeSign * 2.1;
        c.x += sx * dt;
        c.z += sz * dt;
        c.setAnim('walk', 0.9);
      } else {
        c.setAnim('idle', 1.0);
      }

      // Simple building collision pushout
      for (const b of city.colliders) {
        if (c.x > b.minX - 0.6 && c.x < b.maxX + 0.6 && c.z > b.minZ - 0.6 && c.z < b.maxZ + 0.6) {
          c.x -= (dx / dist) * 0.8;
          c.z -= (dz / dist) * 0.8;
          c.strafeSign *= -1;
        }
      }

      c.aimBlend += ((inFireRange && c.staggerTimer <= 0 ? 1 : 0.25) - c.aimBlend) * Math.min(1, 10 * dt);
      c.mixer.update(dt);
      applyCombatBonePose(c.bones, {
        aimBlend: c.aimBlend,
        aimPitch: 0,
        twoHanded: true,
        recoil: c.recoil,
        flinch: c.hitFlinch,
        hitVariant: c.hitVariant || 0,
      });

      const localX = ((c.x % 76) + 76) % 76;
      const localZ = ((c.z % 76) + 76) % 76;
      const cy = localX > 11 && localX < 65 && localZ > 11 && localZ < 65 ? SIDEWALK_HEIGHT : 0;
      c.mesh.position.set(c.x, cy, c.z);
      c.mesh.rotation.y = c.heading;

      // Sync cop's 3D SMG to RightHand & aim at player
      if (c.bones.RightHand) {
        c.mesh.updateMatrixWorld(true);
        c.bones.RightHand.getWorldPosition(_copHand);
        c.mesh.worldToLocal(_copHand);
        c.weaponRig.group.position.set(_copHand.x, _copHand.y + 0.04, _copHand.z + 0.14);
        _copAim.set(px, py, pz);
        c.weaponRig.group.lookAt(_copAim);
      }

      // Fire visible red bursts with fair escalating spread (paused while staggered!)
      if (inFireRange && c.staggerTimer <= 0) {
        c.shootTimer -= dt;
        if (c.shootTimer <= 0) {
          c.shootTimer = (stars === 1 ? 2.1 : c.isSwatOfficer ? 1.2 : 1.55) + Math.random() * 0.9;
          c.recoil = 1.0;
          c.mesh.updateMatrixWorld(true);
          c.weaponRig.muzzleTip.getWorldPosition(_copMuzzle);
          const spread = (Math.random() - 0.5) * 2.2;
          const baseHit = stars === 1 ? 0.24 : Math.min(0.5, 0.28 + stars * 0.04);
          const hitChance = player.vehicle ? Math.min(0.24, baseHit * 0.65) : Math.max(0.18, baseHit - pSpeed * 0.025);
          const didHit = Math.random() < hitChance;
          const tx = px + (didHit ? 0 : spread);
          const tz = pz + (didHit ? 0 : (Math.random() - 0.5) * 2.2);
          effects.spawnMuzzleFlash(_copMuzzle.x, _copMuzzle.y, _copMuzzle.z, 0xff4d6d, 0.75);
          effects.spawnTracer(_copMuzzle.x, _copMuzzle.y, _copMuzzle.z, tx, py, tz, 0xff2e4c);
          if (audio) audio.playGunshot('smg');
          if (didHit && onShotHit) onShotHit(c.isSwatOfficer ? 8 : stars === 1 ? 4 : 6);
        }
      }
    }

    // Update Escapable Speed-Capped Searchlight Drones
    for (let i = drones.length - 1; i >= 0; i--) {
      const dr = drones[i];
      dr.orbitAngle += dt * (0.55 + i * 0.2);
      const orbitR = 14 + i * 6;
      const tx = px + Math.cos(dr.orbitAngle) * orbitR;
      const tz = pz + Math.sin(dr.orbitAngle) * orbitR;
      const ddx = tx - dr.x, ddz = tz - dr.z;
      const dd = Math.hypot(ddx, ddz);
      const maxStep = (18.5 + stars * 0.6) * dt;
      if (dd > maxStep && dd > 0.001) {
        dr.x += (ddx / dd) * maxStep;
        dr.z += (ddz / dd) * maxStep;
      } else {
        dr.x = tx;
        dr.z = tz;
      }
      dr.y = 20 + Math.sin(time * 2 + i) * 1.4;
      dr.mesh.position.set(dr.x, dr.y, dr.z);
      dr.mesh.rotation.y = Math.atan2(px - dr.x, pz - dr.z);

      dr.redL.material.color.setHex(flashA ? 0xff1e3c : 0x22060b);
      dr.blueL.material.color.setHex(flashA ? 0x061930 : 0x1e8cff);

      const dPlayer = Math.hypot(px - dr.x, pz - dr.z);
      if (dPlayer > 130) {
        scene.remove(dr.mesh);
        drones.splice(i, 1);
        droneRespawnCooldown = 14;
        continue;
      }
      if (dPlayer < 35) seenNow = true;

      if (stars >= 4 && dPlayer < 44) {
        dr.shootTimer -= dt;
        if (dr.shootTimer <= 0) {
          dr.shootTimer = stars >= 5 ? 1.9 : 2.9;
          effects.spawnTracer(dr.x, dr.y - 1, dr.z, px, 1.0, pz, 0xff3b5c);
          if (onShotHit) onShotHit(stars >= 5 ? 8 : 5);
        }
      }
    }

    for (let i = roadblocks.length - 1; i >= 0; i--) {
      roadblocks[i].life -= dt;
      if (roadblocks[i].life <= 0) {
        scene.remove(roadblocks[i].group);
        roadblocks.splice(i, 1);
      }
    }

    seenNow = seenNow || dispatchGrace > 0;
    isSeen = seenNow;
    if (seenNow) {
      evasionProgress = Math.max(0, evasionProgress - dt * 0.35);
      const pinnedByFoot = !player.vehicle && footCops.some((c) => !c.dead && Math.hypot(c.x - px, c.z - pz) < 3.4);
      if ((closestCop && closestDist < 9.5 && pSpeed < 2.4) || (pinnedByFoot && pSpeed < 1.8)) {
        bustProgress = Math.min(1, bustProgress + dt * 0.25);
        if (bustProgress >= 1 && onBusted) onBusted();
      } else {
        bustProgress = Math.max(0, bustProgress - dt * 0.55);
      }
    } else {
      bustProgress = Math.max(0, bustProgress - dt * 0.85);
      const evadeRate = 1 / (5.5 + stars * 2.1);
      evasionProgress = Math.min(1, evasionProgress + dt * evadeRate);
      if (evasionProgress >= 1) clearWanted(vehicles);
    }
  }

  return {
    getStars: () => stars,
    getHeat: () => heat,
    isSeen: () => isSeen,
    getEvasionProgress: () => evasionProgress,
    getBustProgress: () => bustProgress,
    getPoliceVehicles: () => policeVehicles,
    getFootCops: () => footCops,
    getDrones: () => drones,
    addHeat,
    clearWanted,
    update,
    hitFootCop(idx, dmg, knockX, knockZ, effects, opts = {}) {
      const c = footCops[idx];
      if (!c || c.dead) return false;
      const { isCrit = false, isHeavy = false } = opts || {};
      c.hp -= dmg;
      c.hitFlash = 1.0;
      c.hitFlinch = isCrit || isHeavy ? 1.25 : 1.0;
      c.hitVariant = isCrit ? 0 : isHeavy ? 1 : (2 + Math.floor(Math.random() * 2));
      c.staggerTimer = isHeavy || isCrit ? 0.42 : 0.22;
      const len = Math.hypot(knockX, knockZ) || 1;
      const nx = knockX / len;
      const nz = knockZ / len;
      const kn = isHeavy ? 11.0 : 4.6;
      c.knockVx = nx * kn;
      c.knockVz = nz * kn;
      effects.spawnHitImpact(c.x, 1.25, c.z, true, { isCrit, isHeavy, dirX: nx, dirZ: nz });
      if (c.hp <= 0) {
        c.dead = true;
        c.deadTimer = 8.0;
        c.deathStyle = isHeavy ? 'back_launch' : isCrit ? 'spin_fall' : 'crumple_fwd';
        c.weaponRig.group.visible = false;
        effects.spawnPickup('cash', c.x, 0.2, c.z, c.isSwatOfficer ? 320 : 180);
        effects.spawnPickup('ammo', c.x + 0.6, 0.2, c.z - 0.4, 1);
        effects.spawnBloodPool?.(c.x, 0.04, c.z, c.isSwatOfficer ? 1.55 : 1.35);
        return true;
      }
      return false;
    },
    hitDrone(idx, dmg, effects) {
      const dr = drones[idx];
      if (!dr) return false;
      dr.hp -= dmg;
      effects.spawnSparks(dr.x, dr.y, dr.z, 8);
      if (dr.hp <= 0) {
        effects.spawnExplosion(dr.x, dr.y, dr.z);
        scene.remove(dr.mesh);
        drones.splice(idx, 1);
        droneRespawnCooldown = 16;
        return true;
      }
      return false;
    },
  };
}
