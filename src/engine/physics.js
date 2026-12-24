/**
 * Real Rapier3D WASM Physics Engine with Dynamic World-Chunk Collider Streaming.
 * Supports attaching and detaching city chunk static colliders on the fly as the
 * player explores the 1.82 km x 1.82 km Neo-Chongqing megacity — zero memory leaks!
 */
export async function createPhysicsWorld() {
  const mod = await import('@dimforge/rapier3d-compat');
  const RAPIER = mod.default || mod;
  await RAPIER.init();
  const world = new RAPIER.World({ x: 0.0, y: -22.0, z: 0.0 });

  // Fixed infinite ground slab at y = 0 (covers full 2km+ megacity)
  const groundBody = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  world.createCollider(
    RAPIER.ColliderDesc.cuboid(1400, 0.5, 1400).setTranslation(0, -0.5, 0).setFriction(0.75),
    groundBody
  );

  // Shared fixed body for world boundaries + per-chunk collider tracking
  const staticBody = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
  const chunkColliderMap = new Map();

  // Smooth kinematic character controller for on-foot protagonist
  const charController = world.createCharacterController(0.08);
  charController.enableAutostep(0.35, 0.25, true);
  charController.setApplyImpulsesToDynamicBodies(false);

  function addWorldBounds(worldHalf) {
    const wallH = 14;
    const wh = worldHalf;
    const walls = [
      [0, wallH, -wh, wh + 4, wallH, 2],
      [0, wallH,  wh, wh + 4, wallH, 2],
      [-wh, wallH, 0, 2, wallH, wh + 4],
      [ wh, wallH, 0, 2, wallH, wh + 4],
    ];
    for (const [x, y, z, hx, hy, hz] of walls) {
      world.createCollider(
        RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z).setFriction(0.1),
        staticBody
      );
    }
  }

  function addChunkColliders(chunkKey, colliders, ramps) {
    if (chunkColliderMap.has(chunkKey)) return;
    const handles = [];

    for (const b of colliders) {
      const cx = (b.minX + b.maxX) * 0.5;
      const cz = (b.minZ + b.maxZ) * 0.5;
      const hx = Math.max(0.2, (b.maxX - b.minX) * 0.5);
      const hz = Math.max(0.2, (b.maxZ - b.minZ) * 0.5);
      const hy = Math.max(2, (b.maxY || 20) * 0.5);
      const col = world.createCollider(
        RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(cx, hy, cz).setFriction(0.2).setRestitution(0.25),
        staticBody
      );
      handles.push(col);
    }

    for (const r of ramps) {
      const slopeLen = Math.hypot(r.length, r.height);
      const pitch = -Math.atan2(r.height, r.length);
      const yaw = Math.atan2(r.dirX, r.dirZ);
      const cy = Math.cos(yaw * 0.5), sy = Math.sin(yaw * 0.5);
      const cp = Math.cos(pitch * 0.5), sp = Math.sin(pitch * 0.5);
      const q = { x: cy * sp, y: sy * cp, z: -sy * sp, w: cy * cp };
      const col = world.createCollider(
        RAPIER.ColliderDesc.cuboid(r.width * 0.5, 0.18, slopeLen * 0.5)
          .setTranslation(r.cx, r.height * 0.5, r.cz)
          .setRotation(q)
          .setFriction(0.6),
        staticBody
      );
      handles.push(col);
    }

    chunkColliderMap.set(chunkKey, handles);
  }

  function removeChunkColliders(chunkKey) {
    const handles = chunkColliderMap.get(chunkKey);
    if (!handles) return;
    for (const col of handles) {
      try {
        world.removeCollider(col, false);
      } catch { /* ignore */ }
    }
    chunkColliderMap.delete(chunkKey);
  }

  function createVehicleBody(x, y, z, heading, spec) {
    const cy = Math.cos(heading * 0.5);
    const sy = Math.sin(heading * 0.5);
    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(x, y + 0.55, z)
      .setRotation({ x: 0, y: sy, z: 0, w: cy })
      .setLinearDamping(0.35)
      .setAngularDamping(2.8)
      .enabledRotations(false, true, false);

    const body = world.createRigidBody(bodyDesc);
    const collider = world.createCollider(
      RAPIER.ColliderDesc.cuboid(spec.width * 0.46, 0.55, spec.length * 0.46)
        .setDensity(spec.mass)
        .setFriction(0.18)
        .setRestitution(0.32),
      body
    );
    return { body, collider };
  }

  function removeVehicleBody(phys) {
    if (!phys || !phys.body) return;
    try {
      world.removeRigidBody(phys.body);
    } catch { /* ignore */ }
  }

  function createCharacterCollider(x, y, z) {
    const body = world.createRigidBody(
      RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(x, y + 0.9, z)
    );
    const collider = world.createCollider(
      RAPIER.ColliderDesc.capsule(0.45, 0.42),
      body
    );
    return { body, collider };
  }

  function moveCharacter(charHandle, dx, dy, dz) {
    const desired = { x: dx, y: dy, z: dz };
    charController.computeColliderMovement(charHandle.collider, desired);
    const corr = charController.computedMovement();
    const pos = charHandle.body.translation();
    const next = { x: pos.x + corr.x, y: pos.y + corr.y, z: pos.z + corr.z };
    charHandle.body.setNextKinematicTranslation(next);
    return next;
  }

  function step(dt) {
    world.timestep = Math.min(0.04, Math.max(0.008, dt));
    world.step();
  }

  return {
    RAPIER,
    world,
    addWorldBounds,
    addChunkColliders,
    removeChunkColliders,
    createVehicleBody,
    removeVehicleBody,
    createCharacterCollider,
    moveCharacter,
    step,
  };
}
