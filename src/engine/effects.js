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

  // ---- 1. Pre-allocated Instanced Spark Pool (140 slots, 1 draw call, hidden when idle!) ----
  const MAX_SPARKS = 140;
  const sparkGeo = new THREE.BoxGeometry(0.09, 0.09, 0.38);
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffcf6e });
  const sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, MAX_SPARKS);
  sparkMesh.frustumCulled = false;
  sparkMesh.visible = false;
  scene.add(sparkMesh);
  const sparks = Array.from({ length: MAX_SPARKS }, () => ({
    active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0,
  }));
  let sparkCursor = 0;
  const tmpObj = new THREE.Object3D();

  // ---- 1b. Pre-allocated Instanced Spinning Brass Shell Casings (24 slots, hidden when idle!) ----
  const MAX_SHELLS = 24;
  const shellGeo = new THREE.BoxGeometry(0.028, 0.028, 0.075);
  const shellMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
  const shellMesh = new THREE.InstancedMesh(shellGeo, shellMat, MAX_SHELLS);
  shellMesh.frustumCulled = false;
  shellMesh.visible = false;
  scene.add(shellMesh);
  const shells = Array.from({ length: MAX_SHELLS }, () => ({
    active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, spin: 18, life: 0,
  }));
  let shellCursor = 0;

  // ---- 2. Pre-allocated Sprite Pool (Smoke / Nitro / Fire / Star Flash / Splatter) ----
  const MAX_SPRITES = 96;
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
    map: sprites.starFlash || sprites.glow, color: 0xfff2c2, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const critStarMatShared = new THREE.SpriteMaterial({
    map: sprites.starFlash || sprites.glow, color: 0xffd166, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const hitBloodSplatMat = new THREE.SpriteMaterial({
    map: sprites.splatter || sprites.glow, color: 0xd90429, transparent: true, opacity: 0.92, depthWrite: false,
  });
  const hitBloodGlowMat = new THREE.SpriteMaterial({
    map: sprites.glow, color: 0xff2e5f, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const spritePool = Array.from({ length: MAX_SPRITES }, () => {
    const sp = new THREE.Sprite(smokeMatShared);
    sp.visible = false;
    scene.add(sp);
    return { sp, active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, scale: 1, grow: 0, gravity: 0, life: 0, maxLife: 1 };
  });
  let spriteCursor = 0;

  function acquireSprite(mat, x, y, z, vx, vy, vz, scale, grow, life, gravity = 0) {
    const slot = spritePool[spriteCursor];
    spriteCursor = (spriteCursor + 1) % MAX_SPRITES;
    slot.active = true;
    slot.sp.material = mat;
    slot.sp.visible = true;
    slot.x = x; slot.y = y; slot.z = z;
    slot.vx = vx; slot.vy = vy; slot.vz = vz;
    slot.scale = scale; slot.grow = grow;
    slot.gravity = gravity;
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

  // ---- 4. Real-Time 3D Aim Laser Sight Beam + Impact Dot (kept hidden for clean TPS dot) ----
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

  // ---- 5. Per-Slot Fading & Oriented 3D Shockwave Ring Pool (12 reusable rings) ----
  const MAX_SHOCKS = 12;
  const shockGeo = new THREE.RingGeometry(0.48, 0.96, 24);
  const shockwaves = Array.from({ length: MAX_SHOCKS }, () => {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffa644, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false,
    });
    const mesh = new THREE.Mesh(shockGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, mat, active: false, life: 0, maxLife: 0.42, maxScale: 15 };
  });
  let shockCursor = 0;

  // ---- 5b. Pooled 3D Martial-Arts Crescent Slash Arcs (5 reusable arcs) ----
  const MAX_SLASHES = 5;
  const slashGeo = new THREE.RingGeometry(0.58, 1.28, 18, 1, -Math.PI * 0.46, Math.PI * 0.92).rotateX(-Math.PI * 0.5);
  const slashes = Array.from({ length: MAX_SLASHES }, () => {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false,
    });
    const mesh = new THREE.Mesh(slashGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, mat, active: false, life: 0, maxLife: 0.17, baseYaw: 0, tilt: 0, baseScale: 1.0, dir: 1 };
  });
  let slashCursor = 0;

  // ---- 6. Dropped World Pickups (Cash ¥ / Ammo / Medkit / Grenade) ----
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

  // ---- 8. Persistent World-Space Decal Pools (Instanced, 0 idle draw calls!) ----
  const decalGroundGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI * 0.5);
  const decalWallGeo = new THREE.PlaneGeometry(1, 1);
  const decalObj = new THREE.Object3D();

  const makeDecalMat = (tex, opacity = 0.85, factor = -2) => new THREE.MeshBasicMaterial({
    map: tex || sprites.glow,
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: factor,
    polygonOffsetUnits: -2,
    side: THREE.DoubleSide,
  });

  const initInstZero = (mesh, count) => {
    decalObj.scale.set(0, 0, 0);
    decalObj.updateMatrix();
    for (let i = 0; i < count; i++) mesh.setMatrixAt(i, decalObj.matrix);
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
  };

  const MAX_SKIDS = 96;
  const skidMesh = new THREE.InstancedMesh(decalGroundGeo, makeDecalMat(sprites.skid, 0.72, -2), MAX_SKIDS);
  initInstZero(skidMesh, MAX_SKIDS);
  let skidCursor = 0;

  const MAX_SCORCHES = 16;
  const scorchMesh = new THREE.InstancedMesh(decalGroundGeo, makeDecalMat(sprites.scorch, 0.9, -3), MAX_SCORCHES);
  initInstZero(scorchMesh, MAX_SCORCHES);
  let scorchCursor = 0;

  const MAX_BLOOD_POOLS = 24;
  const bloodPoolMesh = new THREE.InstancedMesh(decalGroundGeo, makeDecalMat(sprites.bloodPool, 0.86, -2), MAX_BLOOD_POOLS);
  initInstZero(bloodPoolMesh, MAX_BLOOD_POOLS);
  const bloodPools = Array.from({ length: MAX_BLOOD_POOLS }, () => ({ active: false, x: 0, y: 0, z: 0, targetScale: 1, prog: 1, yaw: 0 }));
  let bloodCursor = 0;

  const MAX_BULLET_MARKS = 48;
  const bulletMarkMesh = new THREE.InstancedMesh(decalWallGeo, makeDecalMat(sprites.bulletHole, 0.92, -4), MAX_BULLET_MARKS);
  initInstZero(bulletMarkMesh, MAX_BULLET_MARKS);
  let bulletCursor = 0;

  function spawnSkidMark(x, y, z, heading, width = 0.34, length = 1.15) {
    decalObj.position.set(x, y + 0.032, z);
    decalObj.rotation.set(0, heading, 0);
    decalObj.scale.set(width, 1, length);
    decalObj.updateMatrix();
    skidMesh.setMatrixAt(skidCursor, decalObj.matrix);
    skidCursor = (skidCursor + 1) % MAX_SKIDS;
    skidMesh.instanceMatrix.needsUpdate = true;
    skidMesh.visible = true;
  }

  function spawnScorchMark(x, y, z, radius = 3.2) {
    decalObj.position.set(x, Math.max(0.035, y), z);
    decalObj.rotation.set(0, Math.random() * Math.PI * 2, 0);
    decalObj.scale.set(radius * 2, 1, radius * 2);
    decalObj.updateMatrix();
    scorchMesh.setMatrixAt(scorchCursor, decalObj.matrix);
    scorchCursor = (scorchCursor + 1) % MAX_SCORCHES;
    scorchMesh.instanceMatrix.needsUpdate = true;
    scorchMesh.visible = true;
  }

  function spawnBloodPool(x, y, z, scale = 1.45) {
    const bp = bloodPools[bloodCursor];
    bloodCursor = (bloodCursor + 1) % MAX_BLOOD_POOLS;
    bp.active = true;
    bp.x = x; bp.y = Math.max(0.035, y); bp.z = z;
    bp.targetScale = scale;
    bp.prog = 0.12;
    bp.yaw = Math.random() * Math.PI * 2;
    bloodPoolMesh.visible = true;
  }

  function spawnBulletMark(x, y, z, nx = 0, ny = 1, nz = 0) {
    const bx = x + nx * 0.035;
    const by = y + ny * 0.035;
    const bz = z + nz * 0.035;
    decalObj.position.set(bx, by, bz);
    decalObj.lookAt(bx + nx, by + ny, bz + nz);
    decalObj.rotateZ(Math.random() * Math.PI * 2);
    const s = 0.24 + Math.random() * 0.12;
    decalObj.scale.set(s, s, 1);
    decalObj.updateMatrix();
    bulletMarkMesh.setMatrixAt(bulletCursor, decalObj.matrix);
    bulletCursor = (bulletCursor + 1) % MAX_BULLET_MARKS;
    bulletMarkMesh.instanceMatrix.needsUpdate = true;
    bulletMarkMesh.visible = true;
  }

  let steamTimer = 0;

  function spawnSmoke(x, y, z, scale = 1.0, colorHex = 0xcad6e8) {
    const mat = colorHex === 0xff5a22 ? fireMatShared : smokeMatShared;
    acquireSprite(mat, x, y, z, (Math.random() - 0.5) * 1.2, 1.5 + Math.random() * 1.2, (Math.random() - 0.5) * 1.2, scale, 2.2 * scale, 0.82);
  }

  function spawnNitro(x, y, z, vx, vz) {
    acquireSprite(nitroMatShared, x, y, z, vx + (Math.random() - 0.5) * 1.6, 0.35, vz + (Math.random() - 0.5) * 1.6, 1.05, -2.6, 0.16);
  }

  function spawnSparks(x, y, z, count = 8, dirX = 0, dirZ = 0) {
    const hasDir = Math.abs(dirX) + Math.abs(dirZ) > 0.01;
    for (let i = 0; i < count; i++) {
      const s = sparks[sparkCursor];
      sparkCursor = (sparkCursor + 1) % MAX_SPARKS;
      const a = Math.random() * Math.PI * 2;
      const spd = 5.5 + Math.random() * 14;
      s.active = true;
      s.x = x; s.y = y; s.z = z;
      if (hasDir && i < count * 0.65) {
        const cone = 0.7 + Math.random() * 0.75;
        s.vx = (dirX * spd * cone) + (Math.random() - 0.5) * 5.2;
        s.vz = (dirZ * spd * cone) + (Math.random() - 0.5) * 5.2;
      } else {
        s.vx = Math.cos(a) * spd;
        s.vz = Math.sin(a) * spd;
      }
      s.vy = 3.2 + Math.random() * 8.2;
      s.life = 0.22 + Math.random() * 0.22;
    }
    sparkMesh.visible = true;
  }

  function spawnShellCasing(x, y, z, rightX = 0, rightZ = 0) {
    const sh = shells[shellCursor];
    shellCursor = (shellCursor + 1) % MAX_SHELLS;
    let rx = rightX, rz = rightZ;
    if (Math.abs(rx) + Math.abs(rz) < 0.01) {
      const a = Math.random() * Math.PI * 2;
      rx = Math.cos(a); rz = Math.sin(a);
    }
    const ejectSpd = 2.2 + Math.random() * 1.6;
    sh.active = true;
    sh.x = x; sh.y = y; sh.z = z;
    sh.vx = rx * ejectSpd + (Math.random() - 0.5) * 0.9;
    sh.vy = 2.6 + Math.random() * 1.4;
    sh.vz = rz * ejectSpd + (Math.random() - 0.5) * 0.9;
    sh.rx = Math.random() * Math.PI;
    sh.ry = Math.random() * Math.PI;
    sh.spin = 16 + Math.random() * 14;
    sh.life = 0.65;
    shellMesh.visible = true;
  }

  function spawnShockRing(x, y, z, colorHex = 0xffa644, maxScale = 3.5, duration = 0.24, dirX = 0, dirY = 1, dirZ = 0) {
    const sw = shockwaves[shockCursor];
    shockCursor = (shockCursor + 1) % shockwaves.length;
    sw.active = true;
    sw.life = duration;
    sw.maxLife = duration;
    sw.maxScale = maxScale;
    sw.mat.color.setHex(colorHex);
    sw.mat.opacity = 0.92;
    sw.mesh.position.set(x, y, z);
    if (Math.abs(dirY) > 0.9) {
      sw.mesh.rotation.set(-Math.PI * 0.5, 0, 0);
    } else {
      sw.mesh.lookAt(x + dirX, y + dirY, z + dirZ);
    }
    sw.mesh.scale.set(0.32, 0.32, 1);
    sw.mesh.visible = true;
  }

  function spawnMeleeSlash(x, y, z, heading, step = 0) {
    const sl = slashes[slashCursor];
    slashCursor = (slashCursor + 1) % slashes.length;
    const isFinisher = step === 2;
    const color = step === 0 ? 0x00f0ff : step === 1 ? 0xffb703 : 0xff2e7e;
    sl.active = true;
    sl.life = isFinisher ? 0.21 : 0.16;
    sl.maxLife = sl.life;
    sl.baseYaw = heading - Math.PI * 0.5;
    sl.tilt = step === 0 ? -0.26 : step === 1 ? 0.32 : -0.18;
    sl.baseScale = step === 0 ? 1.05 : step === 1 ? 1.2 : 1.62;
    sl.dir = step === 1 ? -1 : 1;
    sl.mat.color.setHex(color);
    sl.mat.opacity = 0.95;
    sl.mesh.position.set(x, y, z);
    sl.mesh.rotation.set(sl.tilt, sl.baseYaw - sl.dir * 0.55, 0);
    sl.mesh.scale.setScalar(sl.baseScale * 0.72);
    sl.mesh.visible = true;
    if (isFinisher) {
      spawnShockRing(x, Math.max(0.14, y - 0.85), z, 0xff2e7e, 3.6, 0.26, 0, 1, 0);
    }
  }

  function spawnMuzzleFlash(x, y, z, colorHex = 0xfff0b8, scale = 0.95, ejectRightX = 0, ejectRightZ = 0) {
    muzzleMatShared.rotation = Math.random() * Math.PI;
    acquireSprite(muzzleMatShared, x, y, z, 0, 0.15, 0, scale * 1.18, -7.2, 0.06);
    acquireSprite(smokeMatShared, x, y + 0.08, z, (Math.random() - 0.5) * 0.65, 1.05, (Math.random() - 0.5) * 0.65, 0.38, 1.55, 0.3);
    spawnShellCasing(x, y + 0.04, z, ejectRightX, ejectRightZ);
    muzzleLight.color.setHex(colorHex);
    muzzleLight.position.set(x, y, z);
    muzzleLight.intensity = 28;
    muzzleLightTimer = 0.06;
  }

  function spawnHitImpact(x, y, z, isFlesh = false, opts = {}) {
    const { isCrit = false, isHeavy = false, dirX = 0, dirZ = 0 } = opts || {};
    if (isFlesh) {
      const splatScale = isCrit ? 1.35 : isHeavy ? 1.15 : 0.9;
      const glowScale = isCrit ? 1.45 : 0.95;
      acquireSprite(hitBloodSplatMat, x, y, z, dirX * 1.4, 0.35, dirZ * 1.4, splatScale, 2.2, 0.24);
      acquireSprite(hitBloodGlowMat, x, y, z, 0, 0.4, 0, glowScale, 2.6, 0.15);
      // 3 directional crimson droplets flying along bullet/strike vector
      for (let i = 0; i < 3; i++) {
        acquireSprite(
          hitBloodSplatMat,
          x + (Math.random() - 0.5) * 0.18,
          y + (Math.random() - 0.5) * 0.18,
          z + (Math.random() - 0.5) * 0.18,
          dirX * (3.5 + Math.random() * 4.0) + (Math.random() - 0.5) * 2.2,
          1.6 + Math.random() * 2.8,
          dirZ * (3.5 + Math.random() * 4.0) + (Math.random() - 0.5) * 2.2,
          0.26 + Math.random() * 0.16,
          0.4,
          0.32 + Math.random() * 0.12,
          16
        );
      }
      spawnSparks(x, y, z, isCrit ? 14 : isHeavy ? 10 : 6, dirX, dirZ);
      if (isCrit || isHeavy) {
        critStarMatShared.rotation = Math.random() * Math.PI;
        acquireSprite(critStarMatShared, x, y, z, 0, 0.2, 0, isCrit ? 1.55 : 1.25, -5.5, 0.11);
        spawnShockRing(x, y, z, isCrit ? 0xffd166 : 0xff2e63, isCrit ? 2.6 : 2.2, 0.2, dirX || 0, 0.1, dirZ || 1);
      }
    } else {
      muzzleMatShared.rotation = Math.random() * Math.PI;
      acquireSprite(muzzleMatShared, x, y, z, 0, 0.3, 0, 0.78, -3.2, 0.09);
      acquireSprite(smokeMatShared, x, y + 0.05, z, -dirX * 0.8, 1.1, -dirZ * 0.8, 0.42, 1.6, 0.34);
      spawnSparks(x, y, z, 9, -dirX, -dirZ);
      spawnShockRing(x, y, z, 0x7ee8ff, 1.8, 0.16, dirX || 0, 0.2, dirZ || 1);
    }
  }

  function spawnMeleeImpact(x, y, z, step = 0) {
    const isFinisher = step === 2;
    const col = step === 0 ? 0x00f0ff : step === 1 ? 0xffb703 : 0xff2e7e;
    critStarMatShared.rotation = Math.random() * Math.PI;
    acquireSprite(critStarMatShared, x, y, z, 0, 0.25, 0, isFinisher ? 1.75 : 1.15, -5.0, 0.12);
    acquireSprite(nitroMatShared, x, y, z, 0, 0.35, 0, isFinisher ? 1.35 : 1.0, 4.2, 0.18);
    spawnSparks(x, y, z, isFinisher ? 16 : 10);
    spawnShockRing(x, y, z, col, isFinisher ? 3.8 : 2.6, isFinisher ? 0.26 : 0.2, 0, 1, 0);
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
    spawnShockRing(x, 0.25, z, 0xffa644, 15, 0.42, 0, 1, 0);
    spawnScorchMark(x, 0.035, z, 3.2);
  }

  function spawnTracer(x1, y1, z1, x2, y2, z2, colorHex = 0x00f0ff, thickness = 1.0) {
    const t = tracers[tracerCursor];
    tracerCursor = (tracerCursor + 1) % MAX_TRACERS;
    tmpStart.set(x1, y1, z1);
    tmpEnd.set(x2, y2, z2);
    const dist = Math.max(0.2, tmpStart.distanceTo(tmpEnd));
    tmpMid.copy(tmpStart).add(tmpEnd).multiplyScalar(0.5);
    t.mesh.position.copy(tmpMid);
    t.mesh.lookAt(tmpEnd);
    const w = 0.65 * thickness;
    t.mesh.scale.set(w, w, Math.min(dist, thickness > 1.8 ? 48 : 22));
    t.mat.color.setHex(colorHex);
    t.mat.opacity = thickness > 1.8 ? 1.0 : 0.88;
    t.mesh.visible = true;
    t.active = true;
    t.life = thickness > 1.5 ? 0.12 : 0.065;
    t.maxLife = t.life;
    if (thickness > 1.8) {
      const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
      const len = Math.max(0.1, Math.hypot(dx, dy, dz));
      const nx = dx / len, ny = dy / len, nz = dz / len;
      spawnShockRing(x1 + dx * 0.28, y1 + dy * 0.28, z1 + dz * 0.28, 0x00f0ff, 1.5, 0.2, nx, ny, nz);
      spawnShockRing(x1 + dx * 0.62, y1 + dy * 0.62, z1 + dz * 0.62, 0xff2e93, 1.9, 0.24, nx, ny, nz);
    }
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
    spawnShellCasing,
    spawnShockRing,
    spawnMeleeSlash,
    spawnSkidMark,
    spawnScorchMark,
    spawnBloodPool,
    spawnBulletMark,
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
        muzzleLight.intensity = Math.max(0, (muzzleLightTimer / 0.06) * 28);
      }

      let bloodDirty = false;
      for (let i = 0; i < MAX_BLOOD_POOLS; i++) {
        const bp = bloodPools[i];
        if (!bp.active || bp.prog >= 1) continue;
        bp.prog = Math.min(1, bp.prog + dt * 1.65);
        const e = 1 - Math.pow(1 - bp.prog, 2.2);
        const sc = bp.targetScale * (0.25 + e * 0.75);
        decalObj.position.set(bp.x, bp.y, bp.z);
        decalObj.rotation.set(0, bp.yaw, 0);
        decalObj.scale.set(sc, 1, sc);
        decalObj.updateMatrix();
        bloodPoolMesh.setMatrixAt(i, decalObj.matrix);
        bloodDirty = true;
      }
      if (bloodDirty) bloodPoolMesh.instanceMatrix.needsUpdate = true;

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
      sparkMesh.visible = anySpark;
      if (anySpark) sparkMesh.instanceMatrix.needsUpdate = true;

      let anyShell = false;
      for (let i = 0; i < MAX_SHELLS; i++) {
        const sh = shells[i];
        if (!sh.active) {
          tmpObj.scale.set(0, 0, 0);
          tmpObj.updateMatrix();
          shellMesh.setMatrixAt(i, tmpObj.matrix);
          continue;
        }
        anyShell = true;
        sh.life -= dt;
        if (sh.life <= 0) {
          sh.active = false;
          tmpObj.scale.set(0, 0, 0);
        } else {
          sh.vy -= 22 * dt;
          sh.x += sh.vx * dt; sh.y += sh.vy * dt; sh.z += sh.vz * dt;
          if (sh.y <= 0.05) {
            sh.y = 0.05;
            sh.vy = Math.abs(sh.vy) * 0.38;
            sh.vx *= 0.62;
            sh.vz *= 0.62;
            sh.spin *= 0.65;
          }
          sh.rx += sh.spin * dt;
          sh.ry += sh.spin * 0.65 * dt;
          tmpObj.position.set(sh.x, sh.y, sh.z);
          tmpObj.rotation.set(sh.rx, sh.ry, 0);
          tmpObj.scale.set(1, 1, 1);
        }
        tmpObj.updateMatrix();
        shellMesh.setMatrixAt(i, tmpObj.matrix);
      }
      shellMesh.visible = anyShell;
      if (anyShell) shellMesh.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < MAX_SPRITES; i++) {
        const p = spritePool[i];
        if (!p.active) continue;
        p.life -= dt;
        if (p.life <= 0) {
          p.active = false;
          p.sp.visible = false;
          continue;
        }
        if (p.gravity) p.vy -= p.gravity * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        if (p.gravity && p.y < 0.06) { p.y = 0.06; p.vy = 0; p.vx *= 0.4; p.vz *= 0.4; }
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
          const ease = 1 - Math.pow(1 - prog, 2.2);
          const sc = 0.35 + ease * sw.maxScale;
          sw.mesh.scale.set(sc, sc, 1);
          sw.mat.opacity = Math.pow(1 - prog, 1.35) * 0.92;
        }
      }

      for (let i = 0; i < slashes.length; i++) {
        const sl = slashes[i];
        if (!sl.active) continue;
        sl.life -= dt;
        if (sl.life <= 0) {
          sl.active = false;
          sl.mesh.visible = false;
        } else {
          const prog = 1 - sl.life / sl.maxLife;
          const ease = 1 - Math.pow(1 - prog, 2.4);
          sl.mesh.rotation.y = sl.baseYaw + sl.dir * (-0.55 + ease * 1.45);
          const sc = sl.baseScale * (0.72 + ease * 0.48);
          sl.mesh.scale.setScalar(sc);
          sl.mat.opacity = Math.pow(1 - prog, 1.5) * 0.95;
        }
      }
    },
  };
}
