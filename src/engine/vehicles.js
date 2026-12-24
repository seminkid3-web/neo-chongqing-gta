import * as THREE from 'three';

export const VEHICLE_SPECS = {
  hypercar: {
    id: 'hypercar',
    model: 'concept',
    name: '龍影 Concept Hyper',
    koName: '용영 컨셉 하이퍼카',
    width: 2.15,
    length: 4.65,
    height: 1.24,
    maxSpeed: 56,
    accel: 36,
    brake: 44,
    handling: 2.85,
    driftGrip: 0.9,
    mass: 1.2,
    maxHp: 150,
    colors: [0xc8102e, 0x0b2545, 0xe8edf5, 0x0f3d3e],
    ledColor: 0x8ef4ff,
    tailColor: 0xff2244,
    isPolice: false,
  },
  gt: {
    id: 'gt',
    model: 'concept',
    name: '龍影 Concept GT',
    koName: '용영 컨셉 GT',
    width: 2.08,
    length: 4.58,
    height: 1.28,
    maxSpeed: 51,
    accel: 32,
    brake: 40,
    handling: 2.75,
    driftGrip: 0.88,
    mass: 1.3,
    maxHp: 140,
    colors: [0xd92670, 0x1098c4, 0xe68414, 0xd8e0ec],
    ledColor: 0xfff0b0,
    tailColor: 0xff265e,
    isPolice: false,
  },
  taxi: {
    id: 'taxi',
    model: 'taxi',
    name: '重慶出租 Cyber',
    koName: '충칭 사이버 택시',
    width: 2.1,
    length: 4.45,
    height: 1.65,
    maxSpeed: 40,
    accel: 23,
    brake: 35,
    handling: 2.6,
    driftGrip: 0.9,
    mass: 1.45,
    maxHp: 125,
    colors: [0xf0b822],
    ledColor: 0xfff3c4,
    tailColor: 0xff3b30,
    isTaxi: true,
    isPolice: false,
  },
  suv: {
    id: 'suv',
    model: 'suv',
    name: '鐵甲 Cruiser',
    koName: '철갑 SUV',
    width: 2.24,
    length: 4.75,
    height: 1.78,
    maxSpeed: 41,
    accel: 24,
    brake: 33,
    handling: 2.35,
    driftGrip: 0.92,
    mass: 2.1,
    maxHp: 210,
    colors: [0x222e40, 0x2f3e46, 0x5c222a, 0xc8d0dc],
    ledColor: 0xcff6ff,
    tailColor: 0xff334e,
    isPolice: false,
  },
  police: {
    id: 'police',
    model: 'police',
    name: '公安 Interceptor',
    koName: '공안 순찰차',
    width: 2.12,
    length: 4.6,
    height: 1.6,
    maxSpeed: 50,
    accel: 32,
    brake: 42,
    handling: 2.75,
    driftGrip: 0.91,
    mass: 1.6,
    maxHp: 170,
    colors: [0x142038],
    ledColor: 0x90ebff,
    tailColor: 0xff2244,
    isPolice: true,
  },
  swat: {
    id: 'swat',
    model: 'swat',
    name: '特警 Enforcer',
    koName: '특경 장갑밴',
    width: 2.38,
    length: 5.15,
    height: 2.15,
    maxSpeed: 37,
    accel: 22,
    brake: 30,
    handling: 2.0,
    driftGrip: 0.94,
    mass: 3.0,
    maxHp: 300,
    colors: [0x181f2c],
    ledColor: 0xdff8ff,
    tailColor: 0xff2e3b,
    isPolice: true,
    isSwat: true,
  },
};

const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const trimDarkMat = new THREE.MeshStandardMaterial({ color: 0x0b0e14, roughness: 0.4, metalness: 0.7 });

// Shared soft radial contact shadow texture for grounded vehicles & characters
let contactShadowMat = null;
function getContactShadowMaterial() {
  if (contactShadowMat) return contactShadowMat;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  g.addColorStop(0.55, 'rgba(0, 0, 0, 0.36)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  contactShadowMat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
  });
  return contactShadowMat;
}

const templateMetrics = new Map();

function getTemplateMetrics(key, sceneRoot, yawFix) {
  if (templateMetrics.has(key)) return templateMetrics.get(key);
  const wrap = new THREE.Group();
  const sample = sceneRoot.clone(true);
  sample.rotation.y = yawFix;
  wrap.add(sample);
  wrap.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(wrap);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const info = { size, center, minY: box.min.y, maxY: box.max.y };
  templateMetrics.set(key, info);
  return info;
}

/**
 * Instantiates genuine multi-vehicle GLB models:
 * - Un-joined Khronos CarConcept.glb for Hypercar/GT (independent spinning wheels + full clearcoat paint)
 * - Distinct CC0 GLBs for Taxi, Luxury SUV, Police Cruiser, and SWAT Armored Van
 * Upgraded with glossy clearcoat PBR, grounded contact shadow, glowing lights, and Rapier3D physics!
 */
export function createVehicle(typeId, x, z, heading, assets, sprites, physics, colorOverride = null) {
  const spec = VEHICLE_SPECS[typeId] || VEHICLE_SPECS.hypercar;
  const colorHex = colorOverride !== null
    ? colorOverride
    : spec.colors[Math.floor(Math.random() * spec.colors.length)];

  const modelKey = spec.model || 'concept';
  const srcGltf = assets.vehicleModels?.[modelKey] || assets.conceptGltf;
  const isConcept = srcGltf === assets.conceptGltf;
  const yawFix = 0;
  const metrics = getTemplateMetrics(isConcept ? 'concept' : modelKey, srcGltf.scene, yawFix);

  const root = new THREE.Group();
  root.position.set(x, 0, z);
  root.rotation.y = heading;

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const model = srcGltf.scene.clone(true);
  model.rotation.y = yawFix;

  // Authentic proportional scaling from measured bounds
  const rawW = Math.max(0.5, metrics.size.x);
  const rawL = Math.max(1.0, metrics.size.z);
  const rawH = Math.max(0.4, metrics.size.y);

  let scaleX, scaleY, scaleZ;
  if (isConcept) {
    const s = Math.max(0.95, Math.min(spec.width / rawW, spec.length / rawL));
    scaleX = s;
    scaleZ = s;
    scaleY = s * 1.08;
  } else {
    scaleX = spec.width / rawW;
    scaleZ = spec.length / rawL;
    scaleY = spec.isSwat ? (scaleX + scaleZ) * 0.62 : (scaleX + scaleZ) * 0.52;
  }

  model.scale.set(scaleX, scaleY, scaleZ);
  model.position.set(
    -metrics.center.x * scaleX,
    -metrics.minY * scaleY - 0.01,
    -metrics.center.z * scaleZ
  );
  const actualRoofY = Math.max(1.15, rawH * scaleY);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: colorHex,
    metalness: spec.isSwat ? 0.42 : 0.68,
    roughness: spec.isSwat ? 0.34 : 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.07,
    envMapIntensity: 0.82,
  });

  const tailMat = new THREE.MeshBasicMaterial({ color: spec.tailColor });
  const headMat = new THREE.MeshBasicMaterial({ color: spec.ledColor });
  const wheels = [];
  const frontWheels = [];
  const seenWheelNames = new Set();

  model.traverse((obj) => {
    const n = (obj.name || '').toLowerCase();

    // Collect independent wheel hub nodes (never merged!)
    if (isConcept) {
      if (
        (n === 'wheelfrontl' || n === 'wheelfrontr' || n === 'wheelrearl' || n === 'wheelrearr') &&
        !seenWheelNames.has(n)
      ) {
        seenWheelNames.add(n);
        wheels.push(obj);
        if (n.includes('front')) frontWheels.push(obj);
      }
    } else if (
      (n === 'wheel-front-left' || n === 'wheel-front-right' || n === 'wheel-back-left' || n === 'wheel-back-right') &&
      !seenWheelNames.has(n)
    ) {
      seenWheelNames.add(n);
      wheels.push(obj);
      if (n.includes('front')) frontWheels.push(obj);
    }

    if (!obj.isMesh) return;
    const mName = (obj.material?.name || '').toLowerCase();
    obj.castShadow = isConcept && (n.includes('body') || n.includes('roof') || n.includes('hood'));
    obj.receiveShadow = true;

    if (isConcept) {
      // Un-joined CarConcept preserves exact 'Paint 1 Carmine' & 'Paint 2 Carmine' material names!
      if (
        mName.includes('paint 1') ||
        mName.includes('paint 2') ||
        mName.includes('body_color') ||
        n === 'body' ||
        n.includes('bodyrearpanels') ||
        n.includes('bodyroofpanel')
      ) {
        obj.material = paintMat;
      } else if (mName.includes('taillight') || n.includes('taillight') || n.includes('lights_red')) {
        obj.material = tailMat;
      } else if (mName.includes('projector') || n.includes('headlight') || (n.includes('lights') && !n.includes('red') && !n.includes('turn'))) {
        obj.material = headMat;
      }
    } else {
      // Upgrade Kenney vehicle colormap mesh to glossy clearcoat automotive PBR!
      const origTex = obj.material?.map || null;
      const upgraded = new THREE.MeshPhysicalMaterial({
        map: origTex,
        color: spec.isPolice || spec.isTaxi ? 0xe6e6e6 : colorHex,
        metalness: spec.isSwat ? 0.3 : 0.28,
        roughness: spec.isSwat ? 0.44 : 0.34,
        clearcoat: 0.42,
        clearcoatRoughness: 0.22,
        envMapIntensity: 0.35,
      });
      obj.material = upgraded;
      if (n === 'body' || n.includes('body')) {
        // Keep a reference so repainting at Cyber Garage visibly tints non-concept cars too
        paintMat.map = origTex;
      }
    }
  });

  bodyPivot.add(model);

  // Ensure ALL front wheels (including CarConcept!) steer cleanly around local Y while spinning around X
  for (const fw of frontWheels) fw.rotation.order = 'YXZ';

  // Seated Cyber-Driver Silhouette inside cabin (auto-toggles with isOccupied!)
  const driverSeatGroup = new THREE.Group();
  const seatX = isConcept ? -0.34 : -0.36;
  const seatY = isConcept ? 0.56 : spec.isSwat ? 1.05 : 0.78;
  const seatZ = isConcept ? 0.12 : 0.24;
  driverSeatGroup.position.set(seatX, seatY, seatZ);
  const torsoMesh = new THREE.Mesh(boxGeo, trimDarkMat);
  torsoMesh.scale.set(0.36, 0.42, 0.24);
  const helmMesh = new THREE.Mesh(boxGeo, trimDarkMat);
  helmMesh.scale.set(0.24, 0.24, 0.26);
  helmMesh.position.set(0, 0.34, 0.02);
  const visorMesh = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: spec.isPolice ? 0x2aa8ff : spec.ledColor }));
  visorMesh.scale.set(0.2, 0.06, 0.04);
  visorMesh.position.set(0, 0.35, 0.145);
  driverSeatGroup.add(torsoMesh, helmMesh, visorMesh);
  driverSeatGroup.visible = false;
  bodyPivot.add(driverSeatGroup);

  // For non-concept vehicles, add crisp glowing headlight & taillight strips so night visibility pops!
  if (!isConcept) {
    const hl = new THREE.Mesh(boxGeo, headMat);
    hl.scale.set(spec.width * 0.76, 0.16, 0.08);
    hl.position.set(0, 0.62, spec.length * 0.49);
    bodyPivot.add(hl);

    const tl = new THREE.Mesh(boxGeo, tailMat);
    tl.scale.set(spec.width * 0.78, 0.16, 0.08);
    tl.position.set(0, 0.68, -spec.length * 0.49);
    bodyPivot.add(tl);
  }

  // Twin Brake / Taillight Glow Flare Sprites (flare brightly on brake/drift!)
  const brakeFlares = [];
  if (sprites?.glow) {
    const flareY = isConcept ? 0.74 : 0.68;
    const flareZ = -spec.length * 0.505;
    for (const side of [-1, 1]) {
      const fMat = new THREE.SpriteMaterial({
        map: sprites.glow,
        color: spec.tailColor,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(fMat);
      sp.position.set(side * spec.width * 0.34, flareY, flareZ);
      sp.scale.set(0.95, 0.55, 1);
      bodyPivot.add(sp);
      brakeFlares.push(sp);
    }
  }

  // Grounded soft contact shadow under every vehicle
  const shadowDecal = new THREE.Mesh(
    new THREE.PlaneGeometry(spec.width * 1.38, spec.length * 1.22).rotateX(-Math.PI * 0.5),
    getContactShadowMaterial()
  );
  shadowDecal.position.set(0, 0.032, 0);
  root.add(shadowDecal);

  // Subtle grounded headlight light cone on wet asphalt
  const cone = new THREE.Mesh(
    new THREE.PlaneGeometry(spec.width * 2.4, 13.5),
    new THREE.MeshBasicMaterial({
      map: sprites.lightCone,
      color: spec.ledColor,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  cone.rotation.x = -Math.PI * 0.5;
  cone.position.set(0, 0.055, spec.length * 0.5 + 6.2);
  root.add(cone);

  // Subtle underglow on hypercar / GT
  if (typeId === 'hypercar' || typeId === 'gt') {
    const ugCol = typeId === 'hypercar' ? 0x00d9ff : 0xff2e88;
    const ug = new THREE.Mesh(
      new THREE.PlaneGeometry(spec.width * 1.12, spec.length * 1.02),
      new THREE.MeshBasicMaterial({
        map: sprites.glow,
        color: ugCol,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ug.rotation.x = -Math.PI * 0.5;
    ug.position.set(0, 0.045, 0);
    root.add(ug);
  }

  // Police flashing red/blue aero lightbar aligned to true measured roof height
  let sirenRed = null;
  let sirenBlue = null;
  if (spec.isPolice) {
    const barY = actualRoofY + 0.04;
    const housing = new THREE.Mesh(boxGeo, trimDarkMat);
    housing.scale.set(1.24, 0.12, 0.26);
    housing.position.set(0, barY, 0.05);
    bodyPivot.add(housing);

    sirenRed = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0xff1e3c }));
    sirenRed.scale.set(0.46, 0.13, 0.28);
    sirenRed.position.set(-0.35, barY, 0.05);
    bodyPivot.add(sirenRed);

    sirenBlue = new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0x1e8cff }));
    sirenBlue.scale.set(0.46, 0.13, 0.28);
    sirenBlue.position.set(0.35, barY, 0.05);
    bodyPivot.add(sirenBlue);
  }

  // Real Rapier3D dynamic RigidBody!
  const phys = physics ? physics.createVehicleBody(x, 0, z, heading, spec) : null;

  return {
    typeId,
    spec,
    mesh: root,
    bodyPivot,
    model,
    driverSeatGroup,
    brakeFlares,
    isConcept,
    paintMat,
    tailMat,
    cone,
    sirenRed,
    sirenBlue,
    wheels,
    frontWheels,
    phys,
    x,
    y: 0,
    z,
    vx: 0,
    vy: 0,
    vz: 0,
    heading,
    speed: 0,
    steerAngle: 0,
    hp: spec.maxHp,
    maxHp: spec.maxHp,
    nitro: 100,
    onGround: true,
    sirenActive: false,
    destroyed: false,
    isOccupied: false,
    driverType: 'none',
    aiDirX: Math.sin(heading),
    aiDirZ: Math.cos(heading),
    aiTurnCooldown: 0,
    panicTimer: 0,
    _skidAccum: 0,
    colorHex,
    radius: spec.width * 0.62,
    roofY: actualRoofY,
    repaint(newHex) {
      this.colorHex = newHex;
      this.paintMat.color.setHex(newHex);
      if (!this.isConcept) {
        this.model.traverse((o) => {
          if (o.isMesh && o.material && o.material.color) o.material.color.setHex(newHex);
        });
      }
    },
  };
}

/**
 * Drives the vehicle via Rapier3D dynamic RigidBody velocities + forces
 * with clean independent wheel spin, front-wheel steering, drift smoke, and destructible collisions.
 */
export function updateVehiclePhysics(v, input, dt, city, effects, isPlayer = false) {
  if (v.phys) {
    const body = v.phys.body;
    const t = body.translation();
    const rot = body.rotation();
    const lin = body.linvel();

    v.heading = Math.atan2(2 * (rot.w * rot.y + rot.x * rot.z), 1 - 2 * (rot.y * rot.y + rot.z * rot.z));
    v.x = t.x;
    v.y = Math.max(0, t.y - 0.55);
    v.z = t.z;
    v.vx = lin.x;
    v.vy = lin.y;
    v.vz = lin.z;

    if (!v.destroyed) {
      const spec = v.spec;
      const fwdX = Math.sin(v.heading);
      const fwdZ = Math.cos(v.heading);
      const rightX = Math.cos(v.heading);
      const rightZ = -Math.sin(v.heading);

      let fwdVel = v.vx * fwdX + v.vz * fwdZ;
      let latVel = v.vx * rightX + v.vz * rightZ;

      const throttle = input.throttle || 0;
      const brake = input.brake || 0;
      const steer = input.steer || 0;
      const drift = !!input.drift;
      const boost = !!input.boost && v.nitro > 4 && throttle > 0.1;

      const maxSpd = spec.maxSpeed * (boost ? 1.38 : 1.0);
      if (boost) {
        v.nitro = Math.max(0, v.nitro - 28 * dt);
        if (effects && Math.random() < 0.72) {
          effects.spawnNitro(v.x - fwdX * (spec.length * 0.52), 0.45 + v.y, v.z - fwdZ * (spec.length * 0.52), -fwdX * 8, -fwdZ * 8);
        }
      } else {
        v.nitro = Math.min(100, v.nitro + (drift && Math.abs(fwdVel) > 10 ? 22 : 9) * dt);
      }

      if (throttle > 0.01) fwdVel += spec.accel * (boost ? 1.65 : 1.0) * throttle * dt;
      if (brake > 0.01) {
        if (fwdVel > 1.5) fwdVel = Math.max(0, fwdVel - spec.brake * brake * dt);
        else fwdVel = Math.max(-spec.maxSpeed * 0.42, fwdVel - spec.accel * 0.65 * brake * dt);
      }
      if (drift && Math.abs(fwdVel) > 2) fwdVel *= Math.pow(0.65, dt);
      const drag = Math.abs(throttle) < 0.05 && Math.abs(brake) < 0.05 ? 0.5 : 0.88;
      fwdVel *= Math.pow(drag, dt);
      fwdVel = Math.max(-spec.maxSpeed * 0.42, Math.min(maxSpd, fwdVel));

      const grip = drift ? 0.24 : spec.driftGrip;
      latVel *= Math.pow(1 - grip, dt * 8.5);

      const speedFactor = Math.min(1, Math.abs(fwdVel) / 8.5);
      const revFlip = fwdVel >= -0.2 ? 1 : -1;
      const yawRate = steer * spec.handling * speedFactor * (drift ? 1.48 : 1.0) * revFlip;

      v.steerAngle += (steer * 0.42 - v.steerAngle) * Math.min(1, 10 * dt);

      body.setLinvel({ x: fwdX * fwdVel + rightX * latVel, y: lin.y, z: fwdZ * fwdVel + rightZ * latVel }, true);
      body.setAngvel({ x: 0, y: yawRate, z: 0 }, true);
      v.speed = fwdVel;

      // Drift tire smoke & persistent dark asphalt skidmarks!
      const isSkidding = (drift && Math.abs(fwdVel) > 9) || Math.abs(latVel) > 6.5 || (brake > 0.7 && fwdVel > 14);
      if (effects && isSkidding) {
        if (Math.random() < (isPlayer ? 0.72 : 0.2)) {
          for (const s of [-0.78, 0.78]) {
            effects.spawnSmoke(v.x - fwdX * (spec.length * 0.36) + rightX * s, 0.22 + v.y, v.z - fwdZ * (spec.length * 0.36) + rightZ * s, 0.62);
          }
        }
        v._skidAccum = (v._skidAccum || 0) + Math.abs(fwdVel) * dt;
        if (v._skidAccum > 0.85 && effects.spawnSkidMark && v.y < 0.2) {
          v._skidAccum = 0;
          const skidHeading = Math.atan2(v.vx, v.vz);
          for (const s of [-0.78, 0.78]) {
            effects.spawnSkidMark(
              v.x - fwdX * (spec.length * 0.35) + rightX * s,
              v.y,
              v.z - fwdZ * (spec.length * 0.35) + rightZ * s,
              skidHeading,
              0.36,
              1.2
            );
          }
        }
      } else {
        v._skidAccum = 0;
      }

      // Knock destructible street barrels & cones
      if (Math.abs(v.speed) > 4) {
        for (const d of city.destructibles) {
          if (d.knocked) continue;
          const dx = d.x - v.x;
          const dz = d.z - v.z;
          if (dx * dx + dz * dz < (v.radius + 0.55) ** 2) {
            d.knocked = true;
            d.vx = v.vx * 1.15 + (Math.random() - 0.5) * 6;
            d.vy = 5 + Math.random() * 5;
            d.vz = v.vz * 1.15 + (Math.random() - 0.5) * 6;
            d.rotVel = (Math.random() - 0.5) * 14;
            d.respawnTimer = 18;
            if (d.explosive && Math.abs(v.speed) > 16 && effects) {
              effects.spawnExplosion(d.x, 0.8, d.z);
              d.mesh.visible = false;
            } else if (effects) {
              effects.spawnSparks(d.x, 0.8, d.z, 6);
            }
          }
        }
      }

      // Visual suspension roll/pitch
      const targetRoll = THREE.MathUtils.clamp(-latVel * 0.014 - steer * (Math.abs(fwdVel) / 45) * 0.085, -0.11, 0.11);
      const targetPitch = THREE.MathUtils.clamp(-throttle * 0.032 + brake * 0.044, -0.065, 0.065);
      v.bodyPivot.rotation.z += (targetRoll - v.bodyPivot.rotation.z) * Math.min(1, 10 * dt);
      v.bodyPivot.rotation.x += (targetPitch - v.bodyPivot.rotation.x) * Math.min(1, 10 * dt);
      const brakingNow = brake > 0.1 || drift;
      v.tailMat.color.setHex(brakingNow ? 0xff7088 : spec.tailColor);
      if (v.brakeFlares) {
        const targetOp = brakingNow ? 0.9 : 0.22;
        const targetSx = brakingNow ? 1.55 : 0.95;
        const targetSy = brakingNow ? 0.9 : 0.55;
        for (const sp of v.brakeFlares) {
          sp.material.opacity += (targetOp - sp.material.opacity) * Math.min(1, 16 * dt);
          sp.scale.set(targetSx, targetSy, 1);
        }
      }

      // Independent wheel spin (fixed per-wheel hubs!) + front wheel steering on ALL vehicles
      const spin = (fwdVel / 0.38) * dt;
      for (const w of v.wheels) w.rotation.x += spin;
      for (const fw of v.frontWheels) fw.rotation.y = v.steerAngle;
    }

    if (v.driverSeatGroup) {
      v.driverSeatGroup.visible = !!v.isOccupied && !v.destroyed;
    }

    const hpRatio = v.hp / v.maxHp;
    if (!v.destroyed && hpRatio < 0.45 && effects && Math.random() < (hpRatio < 0.22 ? 0.65 : 0.25)) {
      const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
      effects.spawnSmoke(v.x + fx * (v.spec.length * 0.32), v.y + 0.9, v.z + fz * (v.spec.length * 0.32), 0.72, hpRatio < 0.22 ? 0xff5a22 : 0x333842);
    }

    v.mesh.position.set(v.x, v.y, v.z);
    v.mesh.rotation.y = v.heading;
    return 0;
  }

  // Graceful fallback driving & sliding collision when Rapier3D WASM is unavailable
  if (!v.destroyed) {
    const spec = v.spec;
    const fwdX = Math.sin(v.heading), fwdZ = Math.cos(v.heading);
    const rightX = Math.cos(v.heading), rightZ = -Math.sin(v.heading);
    let fwdVel = v.vx * fwdX + v.vz * fwdZ;
    let latVel = v.vx * rightX + v.vz * rightZ;
    const throttle = input.throttle || 0, brake = input.brake || 0, steer = input.steer || 0;
    const drift = !!input.drift, boost = !!input.boost && v.nitro > 4 && throttle > 0.1;
    if (throttle > 0.01) fwdVel += spec.accel * (boost ? 1.65 : 1.0) * throttle * dt;
    if (brake > 0.01) fwdVel = fwdVel > 1.5 ? Math.max(0, fwdVel - spec.brake * brake * dt) : Math.max(-spec.maxSpeed * 0.4, fwdVel - spec.accel * 0.65 * brake * dt);
    fwdVel *= Math.pow(Math.abs(throttle) < 0.05 && Math.abs(brake) < 0.05 ? 0.5 : 0.88, dt);
    fwdVel = Math.max(-spec.maxSpeed * 0.4, Math.min(spec.maxSpeed * (boost ? 1.38 : 1.0), fwdVel));
    latVel *= Math.pow(1 - (drift ? 0.24 : spec.driftGrip), dt * 8.5);
    const speedFactor = Math.min(1, Math.abs(fwdVel) / 8.5);
    v.heading += steer * spec.handling * speedFactor * (drift ? 1.48 : 1.0) * (fwdVel >= -0.2 ? 1 : -1) * dt;
    v.steerAngle += (steer * 0.42 - v.steerAngle) * Math.min(1, 10 * dt);
    const nfX = Math.sin(v.heading), nfZ = Math.cos(v.heading), nrX = Math.cos(v.heading), nrZ = -Math.sin(v.heading);
    v.vx = nfX * fwdVel + nrX * latVel;
    v.vz = nfZ * fwdVel + nrZ * latVel;
    v.x += v.vx * dt; v.z += v.vz * dt; v.speed = fwdVel;
    const bound = city.worldHalf - 3;
    v.x = Math.max(-bound, Math.min(bound, v.x));
    v.z = Math.max(-bound, Math.min(bound, v.z));
    for (const b of city.colliders) {
      const cx = Math.max(b.minX, Math.min(v.x, b.maxX)), cz = Math.max(b.minZ, Math.min(v.z, b.maxZ));
      const dx = v.x - cx, dz = v.z - cz, dSq = dx * dx + dz * dz;
      if (dSq < v.radius * v.radius) {
        const d = Math.sqrt(dSq) || 0.001, pen = v.radius - d;
        v.x += (dx / d) * pen; v.z += (dz / d) * pen;
        v.vx *= 0.6; v.vz *= 0.6;
      }
    }
    const spin = (fwdVel / 0.38) * dt;
    for (const w of v.wheels) w.rotation.x += spin;
    if (!v.isConcept) {
      for (const fw of v.frontWheels) fw.rotation.y = v.steerAngle;
    }
    v.mesh.position.set(v.x, v.y, v.z);
    v.mesh.rotation.y = v.heading;
  }
  return 0;
}

export function resolveVehicleCollisions(vehicles, effects, onCollision, dt = 0.016) {
  for (let i = 0; i < vehicles.length; i++) {
    vehicles[i]._colCd = Math.max(0, (vehicles[i]._colCd || 0) - dt);
  }
  for (let i = 0; i < vehicles.length; i++) {
    const a = vehicles[i];
    for (let j = i + 1; j < vehicles.length; j++) {
      const b = vehicles[j];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const minDist = a.radius + b.radius + 0.35;
      if (dx * dx + dz * dz < minDist * minDist) {
        if (a._colCd > 0 && b._colCd > 0) continue;
        const relSpd = Math.hypot(b.vx - a.vx, b.vz - a.vz);
        if (relSpd > 9.0) {
          a._colCd = 0.55;
          b._colCd = 0.55;
          if (effects) effects.spawnSparks((a.x + b.x) * 0.5, 0.85, (a.z + b.z) * 0.5, Math.min(12, Math.floor(relSpd)));
          const dmg = (relSpd - 7.5) * 0.55;
          if (!a.destroyed) a.hp = Math.max(0, a.hp - dmg * (a.driverType === 'player' ? 0.28 : 0.48));
          if (!b.destroyed) b.hp = Math.max(0, b.hp - dmg * (b.driverType === 'player' ? 0.28 : 0.48));
          if (onCollision) onCollision(a, b, relSpd);
        }
      }
    }
  }
}

export function computeTrafficInput(v, dt, city, playerPos, allVehicles = null) {
  if (v.panicTimer > 0) v.panicTimer -= dt;
  if (v.aiTurnCooldown > 0) v.aiTurnCooldown -= dt;
  const targetSpeed = v.panicTimer > 0 ? 22 : 12.5;

  if (v.aiTurnCooldown <= 0) {
    for (const rcX of city.roadCenters) {
      if (Math.abs(v.x - rcX) < 3.8) {
        for (const rcZ of city.roadCenters) {
          if (Math.abs(v.z - rcZ) < 3.8) {
            const atEdge = Math.abs(v.x) > city.worldHalf - 28 || Math.abs(v.z) > city.worldHalf - 28;
            if (atEdge || Math.random() < 0.35) {
              if (Math.abs(v.aiDirX) > 0.5) { v.aiDirX = 0; v.aiDirZ = v.z > 0 ? -1 : 1; }
              else { v.aiDirZ = 0; v.aiDirX = v.x > 0 ? -1 : 1; }
              v.aiTurnCooldown = 3.5;
            } else v.aiTurnCooldown = 2.0;
          }
        }
      }
    }
  }

  const laneOff = 4.6;
  let desiredX = v.x + v.aiDirX * 18;
  let desiredZ = v.z + v.aiDirZ * 18;
  if (Math.abs(v.aiDirX) > 0.5) {
    desiredZ = findNearest(city.roadCenters, v.z) + (v.aiDirX > 0 ? laneOff : -laneOff);
  } else {
    desiredX = findNearest(city.roadCenters, v.x) + (v.aiDirZ > 0 ? -laneOff : laneOff);
  }

  const diff = normalizeAngle(Math.atan2(desiredX - v.x, desiredZ - v.z) - v.heading);
  const steer = THREE.MathUtils.clamp(diff * 2.2, -1, 1);

  const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
  let obstacleAhead = false;
  if (playerPos && v.panicTimer <= 0) {
    const dx = playerPos.x - v.x, dz = playerPos.z - v.z;
    const d = Math.hypot(dx, dz);
    if (d < 10 && (dx * fx + dz * fz) / (d || 1) > 0.72) obstacleAhead = true;
  }
  if (!obstacleAhead && allVehicles) {
    for (let i = 0; i < allVehicles.length; i++) {
      const o = allVehicles[i];
      if (o === v) continue;
      const dx = o.x - v.x, dz = o.z - v.z;
      const d = Math.hypot(dx, dz);
      if (d < 11.5 && (dx * fx + dz * fz) / (d || 1) > 0.8) { obstacleAhead = true; break; }
    }
  }

  return {
    throttle: obstacleAhead ? 0 : (v.speed < targetSpeed ? 0.62 : 0.15),
    brake: obstacleAhead ? 0.85 : 0,
    steer,
    drift: false,
    boost: false,
  };
}

function findNearest(arr, val) {
  let best = arr[0], bestD = Math.abs(val - best);
  for (let i = 1; i < arr.length; i++) {
    const d = Math.abs(val - arr[i]);
    if (d < bestD) { bestD = d; best = arr[i]; }
  }
  return best;
}

export function normalizeAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
