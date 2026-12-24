import * as THREE from 'three';

/**
 * Zero-Allocation iPhone-Safe Effects & Tactile Combat Feedback System:
 * - Instanced sparks (1 draw call)
 * - Pooled smoke / nitro / fireball / muzzle-flash sprites
 * - Solid glowing 3D bullet bolts (not thin 1px hairlines!)
 * - Real-time 3D Aim Laser Sight beam + impact laser dot
 * - Pooled melee impact ring & shockwaves
 * - Rotating Cash (¥) / Ammo / Medkit world pickups
 */
export function createEffectsSystem(scene, sprites) {
  let shakeAmount = 0;

  const flashLight = new THREE.PointLight(0xff7b29, 0, 48, 1.4);
  scene.add(flashLight);
  let flashTimer = 0;

  const muzzleLight = new THREE.PointLight(0x88f4ff, 0, 14, 1.8);
  scene.add(muzzleLight);
  let muzzleLightTimer = 0;

  // ---- Rain Streaks (LineSegments around camera) ----
  const maxRain = 900;
  let activeRain = maxRain;
  const rainPositions = new Float32Array(maxRain * 6);
  const rainOffsets = [];
  for (let i = 0; i < maxRain; i++) {
    rainOffsets.push({
      x: (Math.random() - 0.5) * 90,
      y: Math.random() * 44,
      z: (Math.random() - 0.5) * 90,
      speed: 28 + Math.random() * 14,
    });
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: 0x9cd8ff,
    transparent: true,
    opacity: 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  scene.add(rainLines);

  // ---- 1. Pre-allocated Instanced Spark Pool (140 slots, 1 draw call!) ----
  const MAX_SPARKS = 140;
  const sparkGeo = new THREE.BoxGeometry(0.09, 0.09, 0.38);
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffcf6e });
  const sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, MAX_SPARKS);
  sparkMesh.frustumCulled = false;
  scene.add(sparkMesh);
  const sparks = Array.from({ length: MAX_SPARKS }, () => ({
    active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0,
  }));
  let sparkCursor = 0;
  const tmpObj = new THREE.Object3D();

  // ---- 2. Pre-allocated Sprite Pool (Smoke / Nitro / Fire / Muzzle Flash) ----
  const MAX_SPRITES = 88;
  const smokeMatShared = new THREE.SpriteMaterial({
    map: sprites.smoke, color: 0xd0dced, transparent: true, opacity: 0.4, depthWrite: false,
  });
  const nitroMatShared = new THREE.SpriteMaterial({
    map: sprites.glow, color: 0x38e8ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const fireMatShared = new THREE.SpriteMaterial({
    map: sprites.glow, color: 0xff7b29, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const muzzleMatShared = new THREE.SpriteMaterial({
    map: sprites.glow, color: 0xfff0b8, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const hitBloodMatShared = new THREE.SpriteMaterial({
    map: sprites.glow, color: 0xff3b5c, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const spritePool = Array.from({ length: MAX_SPRITES }, () => {
    const sp = new THREE.Sprite(smokeMatShared);
    sp.visible = false;
    scene.add(sp);
    return { sp, active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, scale: 1, grow: 0, life: 0, maxLife: 1 };
  });
  let spriteCursor = 0;

  function acquireSprite(mat, x, y, z, vx, vy, vz, scale, grow, life) {
    const slot = spritePool[spriteCursor];
    spriteCursor = (spriteCursor + 1) % MAX_SPRITES;
    slot.active = true;
    slot.sp.material = mat;
    slot.sp.visible = true;
    slot.x = x; slot.y = y; slot.z = z;
    slot.vx = vx; slot.vy = vy; slot.vz = vz;
    slot.scale = scale; slot.grow = grow;
    slot.life = life; slot.maxLife = life;
    slot.sp.position.set(x, y, z);
    slot.sp.scale.set(scale, scale, 1);
  }

  // ---- 3. Solid Glowing 3D Bullet Bolt / Tracer Pool (18 reusable beams!) ----
  const MAX_TRACERS = 18;
  const boltGeo = new THREE.BoxGeometry(0.055, 0.055, 1.0);
  const tracers = Array.from({ length: MAX_TRACERS }, () => {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const mesh = new THREE.Mesh(boltGeo, mat);
    mesh.visible = false;
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, mat, active: false, life: 0, maxLife: 0.11 };
  });
  let tracerCursor = 0;
  const tmpStart = new THREE.Vector3();
  const tmpEnd = new THREE.Vector3();
  const tmpMid = new THREE.Vector3();

  // ---- 4. Real-Time 3D Aim Laser Sight Beam + Impact Dot ----
  const laserGeo = new THREE.CylinderGeometry(0.01, 0.01, 1.0, 6).rotateX(Math.PI * 0.5);
  const laserMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const laserBeam = new THREE.Mesh(laserGeo, laserMat);
  laserBeam.visible = false;
  laserBeam.frustumCulled = false;
  scene.add(laserBeam);

  const laserDot = new THREE.Sprite(new THREE.SpriteMaterial({
    map: sprites.glow, color: 0x00f0ff, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  laserDot.scale.set(0.38, 0.38, 1);
  laserDot.visible = false;
  scene.add(laserDot);

  // ---- 5. Pre-allocated Shockwave Ring Pool (8 reusable rings) ----
  const shockGeo = new THREE.RingGeometry(0.55, 1.0, 24).rotateX(-Math.PI * 0.5);
  const shockMat = new THREE.MeshBasicMaterial({
    color: 0xffa644, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false,
  });
  const shockwaves = Array.from({ length: 8 }, () => {
    const mesh = new THREE.Mesh(shockGeo, shockMat);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, active: false, life: 0, maxLife: 0.42, maxScale: 15 };
  });
  let shockCursor = 0;

  // ---- 6. Dropped World Pickups (Cash ¥ / Ammo / Medkit) ----
  const pickupGeo = new THREE.OctahedronGeometry(0.32, 0);
  const pickupMats = {
    cash: new THREE.MeshBasicMaterial({ color: 0x38ff9c }),
    ammo: new THREE.MeshBasicMaterial({ color: 0xffc94d }),
    medkit: new THREE.MeshBasicMaterial({ color: 0xff4d6d }),
    grenade: new THREE.MeshBasicMaterial({ color: 0x00f0ff }),
  };
  const pickups = [];

  // ---- 7. Pre-allocated EMP-Frag Grenade Projectile Pool (4 slots) ----
  const grenGeo = new THREE.SphereGeometry(0.14, 8, 8);
  const grenMat = new THREE.MeshBasicMaterial({ color: 0xff3355 });
  const grenades = Array.from({ length: 4 }, () => {
    const mesh = new THREE.Mesh(grenGeo, grenMat);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0 };
  });
  let grenCursor = 0;

  let steamTimer = 0;

  function spawnSmoke(x, y, z, scale = 1.0, colorHex = 0xcad6e8) {
    const mat = colorHex === 0xff5a22 ? fireMatShared : smokeMatShared;
    acquireSprite(mat, x, y, z, (Math.random() - 0.5) * 1.2, 1.5 + Math.random() * 1.2, (Math.random() - 0.5) * 1.2, scale, 2.2 * scale, 0.82);
  }

  function spawnNitro(x, y, z, vx, vz) {
    acquireSprite(nitroMatShared, x, y, z, vx + (Math.random() - 0.5) * 1.6, 0.35, vz + (Math.random() - 0.5) * 1.6, 1.05, -2.6, 0.16);
  }

  function spawnSparks(x, y, z, count = 8) {
    for (let i = 0; i < count; i++) {
      const s = sparks[sparkCursor];
      sparkCursor = (sparkCursor + 1) % MAX_SPARKS;
      const a = Math.random() * Math.PI * 2;
      const spd = 5 + Math.random() * 13;
      s.active = true;
      s.x = x; s.y = y; s.z = z;
      s.vx = Math.cos(a) * spd;
      s.vy = 3.5 + Math.random() * 7.5;
      s.vz = Math.sin(a) * spd;
      s.life = 0.24 + Math.random() * 0.22;
    }
  }

  function spawnMuzzleFlash(x, y, z, colorHex = 0xfff0b8, scale = 0.95) {
    acquireSprite(muzzleMatShared, x, y, z, 0, 0.2, 0, scale, -5.0, 0.055);
    acquireSprite(smokeMatShared, x, y + 0.08, z, (Math.random() - 0.5) * 0.6, 0.9, (Math.random() - 0.5) * 0.6, 0.36, 1.4, 0.28);
    // Tiny ejecting brass casing spark
    const s = sparks[sparkCursor];
    sparkCursor = (sparkCursor + 1) % MAX_SPARKS;
    s.active = true;
    s.x = x; s.y = y; s.z = z;
    s.vx = (Math.random() - 0.5) * 3.2;
    s.vy = 2.4 + Math.random() * 1.4;
    s.vz = (Math.random() - 0.5) * 3.2;
    s.life = 0.28;
    muzzleLight.color.setHex(colorHex);
    muzzleLight.position.set(x, y, z);
    muzzleLight.intensity = 22;
    muzzleLightTimer = 0.055;
  }

  function spawnHitImpact(x, y, z, isFlesh = false) {
    acquireSprite(isFlesh ? hitBloodMatShared : muzzleMatShared, x, y, z, 0, 0.6, 0, isFlesh ? 0.65 : 0.75, 2.4, 0.16);
    spawnSparks(x, y, z, isFlesh ? 5 : 9);
  }

  function spawnMeleeImpact(x, y, z) {
    acquireSprite(nitroMatShared, x, y, z, 0, 0.4, 0, 1.05, 4.0, 0.18);
    spawnSparks(x, y, z, 10);
    const sw = shockwaves[shockCursor];
    shockCursor = (shockCursor + 1) % shockwaves.length;
    sw.active = true; sw.life = 0.22; sw.maxLife = 0.22; sw.maxScale = 3.2;
    sw.mesh.position.set(x, y, z);
    sw.mesh.scale.set(0.5, 0.5, 1);
    sw.mesh.visible = true;
  }

  function spawnExplosion(x, y, z) {
    shakeAmount = Math.min(1.5, shakeAmount + 1.1);
    flashLight.position.set(x, y + 3.5, z);
    flashLight.intensity = 120;
    flashTimer = 0.45;
    for (let i = 0; i < 10; i++) {
      acquireSprite(
        i < 7 ? fireMatShared : smokeMatShared,
        x + (Math.random() - 0.5) * 2.2, y + 1 + Math.random() * 1.5, z + (Math.random() - 0.5) * 2.2,
        (Math.random() - 0.5) * 7, 3 + Math.random() * 5, (Math.random() - 0.5) * 7,
        3.2 + Math.random() * 2.6, 5.8, 0.72 + Math.random() * 0.25
      );
    }
    spawnSparks(x, y + 1.5, z, 20);
    const sw = shockwaves[shockCursor];
    shockCursor = (shockCursor + 1) % shockwaves.length;
    sw.active = true; sw.life = 0.42; sw.maxLife = 0.42; sw.maxScale = 15;
    sw.mesh.position.set(x, 0.25, z);
    sw.mesh.scale.set(1, 1, 1);
    sw.mesh.visible = true;
  }

  function spawnTracer(x1, y1, z1, x2, y2, z2, colorHex = 0x00f0ff) {
    const t = tracers[tracerCursor];
    tracerCursor = (tracerCursor + 1) % MAX_TRACERS;
    tmpStart.set(x1, y1, z1);
    tmpEnd.set(x2, y2, z2);
    const dist = Math.max(0.2, tmpStart.distanceTo(tmpEnd));
    tmpMid.copy(tmpStart).add(tmpEnd).multiplyScalar(0.5);
    t.mesh.position.copy(tmpMid);
    t.mesh.lookAt(tmpEnd);
    t.mesh.scale.set(0.65, 0.65, Math.min(dist, 22));
    t.mat.color.setHex(colorHex);
    t.mat.opacity = 0.85;
    t.mesh.visible = true;
    t.active = true;
    t.life = 0.065;
    t.maxLife = 0.065;
  }

  function updateAimLaser() {
    // Disabled unnatural floating laser rod in favor of authentic GTA V / TPS center dot crosshair
    laserBeam.visible = false;
    laserDot.visible = false;
  }

  function spawnPickup(kind, x, y, z, value = 100) {
    if (pickups.length > 24) {
      const old = pickups.shift();
      scene.remove(old.mesh);
    }
    const mesh = new THREE.Mesh(pickupGeo, pickupMats[kind] || pickupMats.cash);
    mesh.position.set(x, Math.max(0.55, y + 0.55), z);
    scene.add(mesh);
    pickups.push({ kind, mesh, x, y: Math.max(0.55, y + 0.55), z, value, life: 35 });
  }

  function updatePickups(dt, time, px, py, pz, onCollect) {
    for (let i = pickups.length - 1; i >= 0; i--) {
      const pk = pickups[i];
      pk.life -= dt;
      if (pk.life <= 0) {
        scene.remove(pk.mesh);
        pickups.splice(i, 1);
        continue;
      }
      pk.mesh.rotation.y = time * 2.8 + i;
      const dx = px - pk.x;
      const dz = pz - pk.z;
      const dist = Math.hypot(dx, dz);
      // Gentle magnetic pull within 4.5m
      if (dist < 4.5 && dist > 0.1) {
        const pull = Math.min(1, dt * 8.5);
        pk.x += dx * pull;
        pk.z += dz * pull;
      }
      pk.mesh.position.set(pk.x, pk.y + Math.sin(time * 4 + i) * 0.14, pk.z);
      if (dist < 1.35) {
        scene.remove(pk.mesh);
        pickups.splice(i, 1);
        if (onCollect) onCollect(pk);
      }
    }
  }

  function throwGrenade(x, y, z, vx, vy, vz) {
    const g = grenades[grenCursor];
    grenCursor = (grenCursor + 1) % grenades.length;
    g.active = true;
    g.x = x; g.y = y; g.z = z;
    g.vx = vx; g.vy = vy; g.vz = vz;
    g.life = 1.15;
    g.mesh.position.set(x, y, z);
    g.mesh.visible = true;
  }

  function updateGrenades(dt, checkProximityFn, onDetonate) {
    for (let i = 0; i < grenades.length; i++) {
      const g = grenades[i];
      if (!g.active) continue;
      g.life -= dt;
      g.vy -= 21 * dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      g.z += g.vz * dt;
      if (g.y <= 0.16) {
        g.y = 0.16;
        g.vy = Math.abs(g.vy) * 0.42;
        g.vx *= 0.65;
        g.vz *= 0.65;
      }
      g.mesh.position.set(g.x, g.y, g.z);
      if (Math.random() < 0.45) {
        acquireSprite(smokeMatShared, g.x, g.y, g.z, 0, 0.7, 0, 0.28, 0.9, 0.24);
      }
      const proxHit = g.life < 0.98 && checkProximityFn && checkProximityFn(g.x, g.y, g.z);
      if (g.life <= 0 || proxHit) {
        g.active = false;
        g.mesh.visible = false;
        spawnExplosion(g.x, g.y, g.z);
        if (onDetonate) onDetonate(g.x, g.y, g.z);
      }
    }
  }

  return {
    spawnSmoke,
    spawnNitro,
    spawnSparks,
    spawnMuzzleFlash,
    spawnHitImpact,
    spawnMeleeImpact,
    spawnExplosion,
    spawnTracer,
    updateAimLaser,
    spawnPickup,
    updatePickups,
    throwGrenade,
    updateGrenades,
    addShake(amt) { shakeAmount = Math.min(1.5, shakeAmount + amt); },
    consumeShake: () => shakeAmount,
    setRainConfig(enabled, count) {
      rainLines.visible = enabled;
      activeRain = Math.min(maxRain, count);
      rainGeo.setDrawRange(0, activeRain * 2);
    },
    update(dt, camPos, steamVents = null) {
      shakeAmount = Math.max(0, shakeAmount - dt * 2.6);
      if (flashTimer > 0) {
        flashTimer -= dt;
        flashLight.intensity = Math.max(0, (flashTimer / 0.45) * 120);
      }
      if (muzzleLightTimer > 0) {
        muzzleLightTimer -= dt;
        muzzleLight.intensity = Math.max(0, (muzzleLightTimer / 0.06) * 22);
      }

      if (steamVents && steamVents.length > 0) {
        steamTimer -= dt;
        if (steamTimer <= 0) {
          steamTimer = 0.48;
          for (const sv of steamVents) {
            if (Math.hypot(sv.x - camPos.x, sv.z - camPos.z) < 55) {
              acquireSprite(smokeMatShared, sv.x, 0.25, sv.z, (Math.random() - 0.5) * 0.4, 1.8, (Math.random() - 0.5) * 0.4, 1.15, 2.0, 1.4);
            }
          }
        }
      }

      if (rainLines.visible) {
        const attr = rainGeo.attributes.position;
        for (let i = 0; i < activeRain; i++) {
          const r = rainOffsets[i];
          r.y -= r.speed * dt;
          if (r.y < 0) {
            r.y = 38 + Math.random() * 8;
            r.x = (Math.random() - 0.5) * 84;
            r.z = (Math.random() - 0.5) * 84;
          }
          const wx = camPos.x + r.x;
          const wz = camPos.z + r.z;
          const idx = i * 6;
          attr.array[idx] = wx;
          attr.array[idx + 1] = r.y;
          attr.array[idx + 2] = wz;
          attr.array[idx + 3] = wx + 0.14;
          attr.array[idx + 4] = r.y - 1.9;
          attr.array[idx + 5] = wz + 0.1;
        }
        attr.needsUpdate = true;
      }

      let anySpark = false;
      for (let i = 0; i < MAX_SPARKS; i++) {
        const s = sparks[i];
        if (!s.active) {
          tmpObj.scale.set(0, 0, 0);
          tmpObj.updateMatrix();
          sparkMesh.setMatrixAt(i, tmpObj.matrix);
          continue;
        }
        anySpark = true;
        s.life -= dt;
        if (s.life <= 0) {
          s.active = false;
          tmpObj.scale.set(0, 0, 0);
        } else {
          s.vy -= 24 * dt;
          s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
          tmpObj.position.set(s.x, s.y, s.z);
          tmpObj.rotation.set(s.life * 14, s.life * 10, 0);
          tmpObj.scale.set(1, 1, 1);
        }
        tmpObj.updateMatrix();
        sparkMesh.setMatrixAt(i, tmpObj.matrix);
      }
      if (anySpark) sparkMesh.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < MAX_SPRITES; i++) {
        const p = spritePool[i];
        if (!p.active) continue;
        p.life -= dt;
        if (p.life <= 0) {
          p.active = false;
          p.sp.visible = false;
          continue;
        }
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        p.scale = Math.max(0.05, p.scale + p.grow * dt);
        p.sp.position.set(p.x, p.y, p.z);
        p.sp.scale.set(p.scale, p.scale, 1);
      }

      for (let i = 0; i < MAX_TRACERS; i++) {
        const t = tracers[i];
        if (!t.active) continue;
        t.life -= dt;
        if (t.life <= 0) {
          t.active = false;
          t.mesh.visible = false;
        } else {
          t.mat.opacity = t.life / t.maxLife;
        }
      }

      for (let i = 0; i < shockwaves.length; i++) {
        const sw = shockwaves[i];
        if (!sw.active) continue;
        sw.life -= dt;
        if (sw.life <= 0) {
          sw.active = false;
          sw.mesh.visible = false;
        } else {
          const prog = 1 - sw.life / sw.maxLife;
          const sc = 0.5 + prog * sw.maxScale;
          sw.mesh.scale.set(sc, sc, 1);
        }
      }
    },
  };
}
