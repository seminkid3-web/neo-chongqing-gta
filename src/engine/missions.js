import * as THREE from 'three';
import { instantiateRiggedChar, applyCombatBonePose } from './player.js';
import { buildWeaponRig } from './weapons.js';
import { createVehicle } from './vehicles.js';
import { SIDEWALK_HEIGHT } from './city.js';

const _rHand = new THREE.Vector3();
const _rAim = new THREE.Vector3();
const _rMuzzle = new THREE.Vector3();

/**
 * 3 Replayable Open-World GTA Missions for Neo-Chongqing 2089:
 * 1. bounty     — 현상금 사냥: Neutralize 4 armed cyber-enforcers in Kowloon (+¥1,500)
 * 2. checkpoint — 네온 질주: High-speed 5-checkpoint street race under timer (+¥1,200)
 * 3. heist      — 차량 강탈: Hijack marked Gold Hypercar & deliver to Cyber Garage (+¥2,000)
 */
export function createMissionSystem(scene, city, assets, sprites, physics) {
  let active = null; // { id, title, timer, ... }
  let rogues = [];
  let checkpointMesh = null;
  let targetVehicle = null;

  // Reusable glowing holographic mission beacon ring/column
  const beaconGroup = new THREE.Group();
  const beaconCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(2.6, 2.6, 18, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
  );
  beaconCyl.position.y = 9;
  const beaconRing = new THREE.Mesh(
    new THREE.RingGeometry(2.4, 3.0, 28).rotateX(-Math.PI * 0.5),
    new THREE.MeshBasicMaterial({ color: 0xffd166, side: THREE.DoubleSide })
  );
  beaconRing.position.y = 0.26;
  beaconGroup.add(beaconCyl, beaconRing);
  beaconGroup.visible = false;
  scene.add(beaconGroup);

  function cleanup() {
    for (const r of rogues) scene.remove(r.mesh);
    rogues = [];
    if (checkpointMesh) {
      scene.remove(checkpointMesh);
      checkpointMesh = null;
    }
    beaconGroup.visible = false;
    targetVehicle = null;
    active = null;
  }

  function spawnRogue(x, z) {
    const char = instantiateRiggedChar(assets.gangCharGltf || assets.soldierGltf, {
      bodyTint: 0x5c2228,
      visorColor: 0xffb703,
      castShadow: false,
      yawFix: Math.PI,
    });
    char.root.position.set(x, SIDEWALK_HEIGHT, z);
    const weaponRig = buildWeaponRig('smg', assets, 0xff9f1c);
    char.root.add(weaponRig.group);
    scene.add(char.root);
    return {
      mesh: char.root,
      bones: char.bones,
      mixer: char.mixer,
      setAnim: char.setAnim,
      weaponRig,
      x, z,
      heading: 0,
      hp: 85,
      maxHp: 85,
      shootTimer: 1.4 + Math.random() * 1.0,
      recoil: 0,
      hitFlinch: 0,
      dead: false,
      deadTimer: 0,
    };
  }

  function startMission(missionId, vehicles, hud) {
    cleanup();
    if (missionId === 'bounty') {
      const spots = [
        [-42, 46], [-56, 54], [-34, 62], [-48, 70],
      ];
      for (const [rx, rz] of spots) rogues.push(spawnRogue(rx, rz));
      active = { id: 'bounty', title: '현상금 사냥 · 구룡 갱단 섬멸', total: rogues.length, killed: 0, reward: 1500 };
      hud.showNotification('미션 시작: 구룡 야시장 갱단 4명 처치 (+¥1,500)');
    } else if (missionId === 'checkpoint') {
      const points = [
        { x: 0, z: -76 },
        { x: 76, z: -76 },
        { x: 76, z: 76 },
        { x: -76, z: 76 },
        { x: 0, z: 0 },
      ];
      active = { id: 'checkpoint', title: '네온 체크포인트 질주', points, idx: 0, timer: 55, reward: 1200 };
      beaconGroup.position.set(points[0].x, 0, points[0].z);
      beaconGroup.visible = true;
      hud.showNotification('미션 시작: 제한시간 55초 내 5개 체크포인트 돌파!');
    } else if (missionId === 'heist') {
      const car = createVehicle('hypercar', 76, -68, Math.PI, assets, sprites, physics, 0xffb703);
      scene.add(car.mesh);
      vehicles.push(car);
      targetVehicle = car;
      active = { id: 'heist', title: '황금 하이퍼카 강탈 배달', stage: 'steal', reward: 2000 };
      beaconGroup.position.set(car.x, 0, car.z);
      beaconGroup.visible = true;
      hud.showNotification('미션 시작: 스카이 금융구의 황금 하이퍼카를 탈취해 수리소로 배달하세요!');
    }
  }

  function hitRogue(idx, dmg, knockX, knockZ, effects, player, hud) {
    const r = rogues[idx];
    if (!r || r.dead) return false;
    r.hp -= dmg;
    r.hitFlinch = 1.0;
    r.x += knockX * 0.35;
    r.z += knockZ * 0.35;
    effects.spawnHitImpact(r.x, SIDEWALK_HEIGHT + 1.2, r.z, true);
    if (r.hp <= 0) {
      r.dead = true;
      r.deadTimer = 7;
      r.weaponRig.group.visible = false;
      effects.spawnPickup('cash', r.x, SIDEWALK_HEIGHT, r.z, 250);
      if (active && active.id === 'bounty') {
        active.killed++;
        if (active.killed >= active.total) {
          player.cash += active.reward;
          hud.showNotification(`미션 완료! 현상금 +¥${active.reward.toLocaleString()}`);
          cleanup();
        }
      }
      return true;
    }
    return false;
  }

  function update(dt, time, player, police, effects, audio, hud, onShotHit) {
    if (!active) return;

    const px = player.vehicle ? player.vehicle.x : player.x;
    const py = player.vehicle ? player.vehicle.y + 0.9 : player.y + 1.25;
    const pz = player.vehicle ? player.vehicle.z : player.z;

    if (beaconGroup.visible) {
      const sc = 0.92 + Math.sin(time * 4.2) * 0.12;
      beaconRing.scale.set(sc, sc, 1);
    }

    if (active.id === 'bounty') {
      let nearestAlive = null;
      let nearestD = Infinity;
      for (let i = rogues.length - 1; i >= 0; i--) {
        const r = rogues[i];
        if (r.dead) {
          r.deadTimer -= dt;
          r.mesh.rotation.x = Math.PI * 0.48;
          r.mesh.position.y = 0.28;
          if (r.deadTimer <= 0) { scene.remove(r.mesh); rogues.splice(i, 1); }
          continue;
        }
        if (r.recoil > 0) r.recoil = Math.max(0, r.recoil - dt * 6);
        if (r.hitFlinch > 0) r.hitFlinch = Math.max(0, r.hitFlinch - dt * 5);

        const dx = px - r.x, dz = pz - r.z;
        const dist = Math.hypot(dx, dz) || 1;
        if (dist < nearestD) { nearestD = dist; nearestAlive = r; }

        r.heading = Math.atan2(dx, dz);
        const engaged = dist < 40;
        if (engaged && dist > 15) {
          r.x += (dx / dist) * 4.5 * dt;
          r.z += (dz / dist) * 4.5 * dt;
          r.setAnim('run', 1.0);
        } else {
          r.setAnim('idle', 1.0);
        }
        r.mixer.update(dt);
        applyCombatBonePose(r.bones, {
          aimBlend: engaged ? 1.0 : 0.2,
          twoHanded: true,
          recoil: r.recoil,
          flinch: r.hitFlinch,
        });
        r.mesh.position.set(r.x, SIDEWALK_HEIGHT, r.z);
        r.mesh.rotation.y = r.heading;

        if (r.bones.RightHand) {
          r.mesh.updateMatrixWorld(true);
          r.bones.RightHand.getWorldPosition(_rHand);
          r.mesh.worldToLocal(_rHand);
          r.weaponRig.group.position.set(_rHand.x, _rHand.y + 0.04, _rHand.z + 0.14);
          _rAim.set(px, py, pz);
          r.weaponRig.group.lookAt(_rAim);
        }

        if (engaged && dist < 34) {
          r.shootTimer -= dt;
          if (r.shootTimer <= 0) {
            r.shootTimer = 1.6 + Math.random() * 0.8;
            r.recoil = 1.0;
            r.mesh.updateMatrixWorld(true);
            r.weaponRig.muzzleTip.getWorldPosition(_rMuzzle);
            const hit = Math.random() < (player.vehicle ? 0.2 : 0.38);
            effects.spawnMuzzleFlash(_rMuzzle.x, _rMuzzle.y, _rMuzzle.z, 0xffa62b, 0.72);
            effects.spawnTracer(_rMuzzle.x, _rMuzzle.y, _rMuzzle.z, px + (hit ? 0 : (Math.random() - 0.5) * 2.5), py, pz + (hit ? 0 : (Math.random() - 0.5) * 2.5), 0xff9f1c);
            if (audio) audio.playGunshot('smg');
            if (hit && onShotHit) onShotHit(6);
          }
        }
      }
      if (nearestAlive) {
        beaconGroup.position.set(nearestAlive.x, 0, nearestAlive.z);
        beaconGroup.visible = true;
      }
    } else if (active.id === 'checkpoint') {
      active.timer -= dt;
      if (active.timer <= 0) {
        hud.showNotification('시간 초과! 체크포인트 미션 실패');
        cleanup();
        return;
      }
      const pt = active.points[active.idx];
      beaconGroup.position.set(pt.x, 0, pt.z);
      if (Math.hypot(px - pt.x, pz - pt.z) < 7.5) {
        if (audio) audio.playPickup();
        active.idx++;
        if (active.idx >= active.points.length) {
          player.cash += active.reward;
          hud.showNotification(`체크포인트 질주 완료! +¥${active.reward.toLocaleString()}`);
          cleanup();
        } else {
          active.timer += 8;
          hud.showNotification(`체크포인트 ${active.idx}/${active.points.length} 통과! (+8초)`);
        }
      }
    } else if (active.id === 'heist') {
      if (!targetVehicle || targetVehicle.destroyed) {
        hud.showNotification('목표 차량 파괴됨 · 강탈 미션 실패');
        cleanup();
        return;
      }
      if (active.stage === 'steal') {
        beaconGroup.position.set(targetVehicle.x, 0, targetVehicle.z);
        if (player.vehicle === targetVehicle) {
          active.stage = 'deliver';
          police.addHeat(110);
          hud.showNotification('황금 하이퍼카 탈취 성공! 공안을 따돌리고 수리소(賽博改裝)로 배달하세요!');
        }
      } else if (active.stage === 'deliver') {
        beaconGroup.position.set(city.garagePos.x, 0, city.garagePos.z);
        if (player.vehicle === targetVehicle && Math.hypot(px - city.garagePos.x, pz - city.garagePos.z) < city.garageRadius + 2) {
          player.cash += active.reward;
          if (audio) audio.playPickup();
          police.clearWanted([]);
          hud.showNotification(`강탈 배달 완료! +¥${active.reward.toLocaleString()}`);
          cleanup();
        }
      }
    }
  }

  function getActiveObjective() {
    if (!active) return null;
    if (active.id === 'bounty') {
      const alive = rogues.find((r) => !r.dead);
      return {
        id: 'bounty',
        title: active.title,
        detail: `남은 갱단 ${active.total - active.killed}명`,
        x: alive ? alive.x : 0,
        z: alive ? alive.z : 0,
      };
    }
    if (active.id === 'checkpoint') {
      const pt = active.points[active.idx];
      return {
        id: 'checkpoint',
        title: active.title,
        detail: `${active.idx}/${active.points.length} · ${Math.ceil(active.timer)}초`,
        x: pt.x,
        z: pt.z,
      };
    }
    if (active.id === 'heist') {
      const deliver = active.stage === 'deliver';
      return {
        id: 'heist',
        title: active.title,
        detail: deliver ? '수리소(賽博改裝)로 배달' : '황금 하이퍼카 탑승',
        x: deliver ? city.garagePos.x : (targetVehicle?.x || 0),
        z: deliver ? city.garagePos.z : (targetVehicle?.z || 0),
      };
    }
    return null;
  }

  return {
    startMission,
    cancelMission: cleanup,
    getRogues: () => rogues,
    hitRogue,
    update,
    getActiveObjective,
    isActive: () => !!active,
  };
}
