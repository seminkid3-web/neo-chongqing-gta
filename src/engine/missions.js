import * as THREE from 'three';
import { instantiateRiggedChar, applyCombatBonePose } from './player.js';
import { buildWeaponRig } from './weapons.js';
import { createVehicle, updateVehiclePhysics } from './vehicles.js';
import { SIDEWALK_HEIGHT, CELL_STRIDE } from './city.js';

const _rHand = new THREE.Vector3();
const _rAim = new THREE.Vector3();
const _rMuzzle = new THREE.Vector3();

/**
 * 6-Chapter Multi-Stage Fixer Campaign Catalog (Neo-Chongqing 2089 Director's Cut)
 */
export const MISSION_CATALOG = [
  {
    id: 'kowloon_purge',
    ch: 'CH.1',
    act: 'ACT 1 · 구룡 입성',
    title: '구룡의 피 · 야시장 숙청',
    district: '구룡 야시장',
    desc: '갱단 지대를 소탕하고 보스 혈아 웨이(血牙 魏)를 제거하세요.',
    bonusRewardText: '보상: 방탄복 완충 + EMP 수류탄 2발',
    reward: 2200,
    xp: 260,
    startX: -14,
    startZ: -16,
    color: 0xff4275,
  },
  {
    id: 'sky_heist',
    ch: 'CH.2',
    act: 'ACT 1 · 구룡 입성',
    title: '스카이 하이스트 · 황금 프로토타입',
    district: '스카이 금융구',
    desc: '기업 경비대를 뚫고 황금 하이퍼카를 탈취해 추격을 따돌리세요.',
    bonusRewardText: '보상: 황금 하이퍼카 + 전술 샷건 해금!',
    reward: 3200,
    xp: 360,
    startX: 60,
    startZ: -38,
    color: 0xffd166,
  },
  {
    id: 'hongya_hack',
    ch: 'CH.3',
    act: 'ACT 2 · 기업 전쟁',
    title: '홍야 블랙아웃 · 중계탑 해킹 사수',
    district: '홍야 구시가지',
    desc: '해킹 구역을 사수하며 2차 웨이브 습격을 버티고 탈출하세요.',
    bonusRewardText: '보상: 피하 장갑 무료 강화 (+25 HP/방탄)',
    reward: 3600,
    xp: 420,
    startX: -114,
    startZ: -38,
    color: 0x00f0ff,
  },
  {
    id: 'dock_convoy',
    ch: 'CH.4',
    act: 'ACT 2 · 기업 전쟁',
    title: '양자 부두 · 장갑 호송대 요격',
    district: '양자 부두',
    desc: '이동 중인 장갑 호송 차량을 무력화하고 보스 철벽 캉을 제압하세요.',
    bonusRewardText: '보상: 화력 오버클럭 무료 강화 (+15% 피해)',
    reward: 4200,
    xp: 500,
    startX: -38,
    startZ: -114,
    color: 0xff8c42,
  },
  {
    id: 'neon_gp',
    ch: 'CH.5',
    act: 'ACT 3 · 흑룡회 결전',
    title: '미드나잇 데스레이스 · 외곽 순환 GP',
    district: '네온 광장 ~ 외곽',
    desc: 'AI 라이벌 레이서 2명과 7개 체크포인트 고속 레이스를 펼치세요.',
    bonusRewardText: '보상: 산데비스탄 코어 강화 + 풀충전',
    reward: 3000,
    xp: 350,
    startX: 0,
    startZ: -56,
    color: 0x38ff9c,
  },
  {
    id: 'syndicate_finale',
    ch: 'CH.6',
    act: 'ACT 3 · 흑룡회 결전',
    title: '최종장 · 흑룡회 총수 롱황 결전',
    district: '사이버 외곽 고속지구',
    desc: '정예 호위대를 돌파하고 레일건을 든 최종 보스 롱황을 쓰러뜨리세요.',
    bonusRewardText: '보상: 양자 레일 카빈 해금 + 신충칭의 전설',
    reward: 7500,
    xp: 1000,
    startX: 114,
    startZ: -114,
    color: 0xff2e93,
  },
];

function getSidewalkY(x, z) {
  const lx = ((x % CELL_STRIDE) + CELL_STRIDE) % CELL_STRIDE;
  const lz = ((z % CELL_STRIDE) + CELL_STRIDE) % CELL_STRIDE;
  return lx > 11 && lx < 65 && lz > 11 && lz < 65 ? SIDEWALK_HEIGHT : 0;
}

/**
 * Full Campaign + Physical Street Beacons + Emergent Dynamic Street Events System
 */
export function createMissionSystem(scene, city, assets, sprites, physics, progression) {
  let active = null;
  let rogues = []; // Active campaign + street-event NPCs (max ~8 concurrent for iPhone safety)
  let missionVehicles = []; // Vehicles spawned by active mission or street event
  let hostileVehicles = []; // Subset targeted by drive-by & minimap danger blips
  let targetVehicle = null;
  let streetEvent = null;
  let eventCooldown = 65;
  let lastFailedId = null;
  let retryWindowTimer = 0;

  // Shared active holographic objective beacon
  const beaconGroup = new THREE.Group();
  const beaconCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(2.6, 2.6, 18, 20, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xffc94d, transparent: true, opacity: 0.22,
      blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false,
    })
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

  // Shared 16m hacking zone ring (for Ch.3 Hongya Blackout)
  const hackRing = new THREE.Mesh(
    new THREE.RingGeometry(15.2, 16.0, 40).rotateX(-Math.PI * 0.5),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
  );
  hackRing.position.y = 0.28;
  hackRing.visible = false;
  scene.add(hackRing);

  // 6 Physical Street Mission Trigger Beacons (visible when no campaign mission is active)
  const triggerRingGeo = new THREE.RingGeometry(2.1, 2.6, 24).rotateX(-Math.PI * 0.5);
  const triggerBeamGeo = new THREE.CylinderGeometry(1.1, 2.1, 9, 14, 1, true);
  const streetTriggers = MISSION_CATALOG.map((m) => {
    const g = new THREE.Group();
    g.position.set(m.startX, 0, m.startZ);
    const ring = new THREE.Mesh(
      triggerRingGeo,
      new THREE.MeshBasicMaterial({ color: m.color, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
    );
    ring.position.y = 0.28;
    const beam = new THREE.Mesh(
      triggerBeamGeo,
      new THREE.MeshBasicMaterial({
        color: m.color, transparent: true, opacity: 0.14,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false,
      })
    );
    beam.position.y = 4.6;
    g.add(ring, beam);
    scene.add(g);
    return { spec: m, group: g, ring };
  });

  function setBeacon(x, z, colorHex = 0xffd166) {
    beaconGroup.position.set(x, 0, z);
    beaconGroup.visible = true;
    beaconRing.material.color.setHex(colorHex);
    beaconCyl.material.color.setHex(colorHex);
  }

  function removeMissionVehicle(v, vehicles) {
    if (!v) return;
    scene.remove(v.mesh);
    if (physics?.removeVehicleBody && v.phys) physics.removeVehicleBody(v.phys);
    if (vehicles) {
      const idx = vehicles.indexOf(v);
      if (idx !== -1) vehicles.splice(idx, 1);
    }
    const hi = hostileVehicles.indexOf(v);
    if (hi !== -1) hostileVehicles.splice(hi, 1);
  }

  function clearStreetEvent(vehicles) {
    if (!streetEvent) return;
    for (let i = rogues.length - 1; i >= 0; i--) {
      if (rogues[i].isStreetEvent) {
        scene.remove(rogues[i].mesh);
        rogues.splice(i, 1);
      }
    }
    for (const v of streetEvent.vehicles || []) {
      removeMissionVehicle(v, vehicles);
      const mi = missionVehicles.indexOf(v);
      if (mi !== -1) missionVehicles.splice(mi, 1);
    }
    streetEvent = null;
  }

  function cleanup(vehicles, keepVehicle = null) {
    for (const r of rogues) scene.remove(r.mesh);
    rogues = [];
    for (const v of missionVehicles) {
      if (v === keepVehicle) {
        v.isMissionProtected = false;
        continue;
      }
      removeMissionVehicle(v, vehicles);
    }
    missionVehicles = [];
    hostileVehicles = [];
    targetVehicle = null;
    streetEvent = null;
    beaconGroup.visible = false;
    hackRing.visible = false;
    active = null;
    for (const t of streetTriggers) t.group.visible = true;
  }

  function spawnCombatant({
    x, z, name = '구룡 갱단원', weapon = 'smg', hp = 90,
    isBoss = false, faction = 'triad', isStreetEvent = false,
    bodyTint = null, visorColor = null, runner = false,
  }) {
    const tint = bodyTint ?? (faction === 'corp' ? 0x3b4d68 : isBoss ? 0x3d0d1d : 0x5c2228);
    const visor = visorColor ?? (faction === 'corp' ? 0x00f0ff : weapon === 'railgun' ? 0xff2e93 : isBoss ? 0xffd166 : 0xff4275);
    const gltf = faction === 'corp' ? (assets.soldierGltf || assets.gangCharGltf) : (assets.gangCharGltf || assets.soldierGltf);
    const char = instantiateRiggedChar(gltf, {
      bodyTint: tint,
      visorColor: visor,
      castShadow: isBoss,
      yawFix: Math.PI,
      archetype: isBoss ? 'boss' : faction === 'corp' ? 'police' : 'triad',
    });
    if (isBoss) char.root.scale.setScalar(1.16);
    const sy = getSidewalkY(x, z);
    char.root.position.set(x, sy, z);

    const weaponRig = buildWeaponRig(weapon, assets, visor);
    char.root.add(weaponRig.group);
    scene.add(char.root);

    const entry = {
      mesh: char.root,
      bones: char.bones,
      mixer: char.mixer,
      setAnim: char.setAnim,
      setHitFlash: char.setHitFlash,
      weaponRig,
      weapon,
      name,
      faction,
      isBoss,
      isStreetEvent,
      runner,
      x, z,
      heading: 0,
      hp,
      maxHp: hp,
      shootTimer: (isBoss ? 1.0 : 1.35) + Math.random() * 0.9,
      strafeSign: Math.random() < 0.5 ? 1 : -1,
      recoil: 0,
      hitFlinch: 0,
      hitFlash: 0,
      hitVariant: 0,
      deathStyle: 'crumple_fwd',
      knockVx: 0,
      knockVz: 0,
      staggerTimer: 0,
      aimBlend: 0,
      dead: false,
      deadTimer: 0,
      collapseAnim: 0,
      reinforced: false,
    };
    rogues.push(entry);
    return entry;
  }

  function spawnMissionVeh(typeId, x, z, heading, colorHex, vehicles, { hostile = false, hp = null, aiRole = 'chase', waypoints = null } = {}) {
    const v = createVehicle(typeId, x, z, heading, assets, sprites, physics, colorHex);
    v.driverType = 'mission';
    v.isMissionProtected = true;
    v.aiRole = aiRole;
    v.waypoints = waypoints;
    v.wpIdx = 0;
    if (hp !== null) { v.hp = hp; v.maxHp = hp; }
    scene.add(v.mesh);
    vehicles.push(v);
    missionVehicles.push(v);
    if (hostile) hostileVehicles.push(v);
    return v;
  }

  function getNextRecommendedMission() {
    return MISSION_CATALOG.find((m) => !progression?.isMissionCompleted?.(m.id)) || null;
  }

  function completeMission(vehicles, hud, audio, player, bonusCash = 0, bonusMsg = '', keepVehicle = null) {
    if (!active) return;
    const m = active;
    progression?.markMissionCompleted?.(m.id);
    let extraCash = bonusCash;
    let rewardSuffix = bonusMsg;

    // Grant authentic Chapter Milestone Gear Rewards!
    if (player) {
      if (m.id === 'kowloon_purge') {
        player.armor = player.maxArmor;
        player.grenades = Math.min(player.maxGrenades || 6, (player.grenades || 0) + 2);
        rewardSuffix += ' · 방탄 완충+수류탄2';
      } else if (m.id === 'sky_heist') {
        if (!player.ownedWeapons.has('shotgun')) {
          player.ownedWeapons.add('shotgun');
          player.ammoInMag.shotgun = 6;
          player.ammoReserve.shotgun = Math.max(24, player.ammoReserve.shotgun || 0);
          rewardSuffix += ' · 전술 샷건 해금!';
        }
      } else if (m.id === 'hongya_hack') {
        if (!progression?.grantFreeUpgrade?.('kevlar', player, hud)) extraCash += 1200;
      } else if (m.id === 'dock_convoy') {
        if (!progression?.grantFreeUpgrade?.('firepower', player, hud)) extraCash += 1500;
      } else if (m.id === 'neon_gp') {
        if (!progression?.grantFreeUpgrade?.('overdrive', player, hud)) extraCash += 1500;
        progression?.addOverdrive?.(100);
      } else if (m.id === 'syndicate_finale') {
        if (!player.ownedWeapons.has('railgun')) {
          player.ownedWeapons.add('railgun');
          player.ammoInMag.railgun = 8;
          player.ammoReserve.railgun = Math.max(32, player.ammoReserve.railgun || 0);
          rewardSuffix += ' · 양자 레일 카빈 해금!';
        }
      }
    }

    const totalCash = m.reward + extraCash;
    progression?.award?.(m.ch, totalCash, m.xp, { bumpCombo: false, player, hud, audio });
    progression?.addOverdrive?.(45);
    audio?.playFanfare?.(true);
    hud?.showStamp?.(
      'MISSION PASSED',
      `${m.title} · +¥${totalCash.toLocaleString()} · +${m.xp} XP${rewardSuffix}`,
      'gold'
    );
    const nextM = getNextRecommendedMission();
    hud?.showFixerComms?.(
      nextM
        ? `깔끔했어! 다음 의뢰 [${nextM.ch} ${nextM.title}] 해금됐다. 3D 화살표를 따라 이동해.`
        : '전 챕터 정복 완료! 너야말로 신충칭의 진짜 전설이다.'
    );
    lastFailedId = null;
    retryWindowTimer = 0;
    cleanup(vehicles, keepVehicle);
    eventCooldown = 55;
  }

  function failMission(reason, vehicles, hud, audio) {
    if (!active) return;
    const title = active.title;
    lastFailedId = active.id;
    retryWindowTimer = 16;
    audio?.playFanfare?.(false);
    hud?.showStamp?.('MISSION FAILED', `${title} · ${reason}`, 'red');
    hud?.showFixerComms?.(`젠장, 틀어졌군. (${reason}) 16초 내 [Y] 키나 버튼으로 즉시 재도전할 수 있어.`);
    cleanup(vehicles, null);
    eventCooldown = 50;
  }

  function cancelMission(vehicles, hud) {
    if (!active) return;
    cleanup(vehicles, null);
    hud?.showNotification?.('진행 중인 의뢰를 취소했습니다');
  }

  function startMission(missionId, vehicles, hud, audio) {
    const spec = MISSION_CATALOG.find((m) => m.id === missionId);
    if (!spec) return;
    if (progression?.isMissionUnlocked && !progression.isMissionUnlocked(missionId, MISSION_CATALOG)) {
      hud?.showNotification?.('이전 챕터를 먼저 완료하거나 자유 해금을 켜세요');
      return;
    }
    lastFailedId = null;
    retryWindowTimer = 0;
    clearStreetEvent(vehicles);
    cleanup(vehicles, null);
    for (const t of streetTriggers) t.group.visible = false;

    if (missionId === 'kowloon_purge') {
      active = { ...spec, stage: 'reach', total: 4, killed: 0, wave2Spawned: false };
      setBeacon(-44, 60, 0xff4275);
      hud?.showFixerComms?.('첸 브로커: 구룡 야시장에 혈아 웨이(血牙 魏) 일당이 집결했다. 지정 구역으로 접근해.');
      hud?.showNotification?.('Ch.1 시작: 구룡 야시장 갱단 구역으로 이동!');
    } else if (missionId === 'sky_heist') {
      const car = spawnMissionVeh('hypercar', 76, -68, Math.PI, 0xffb703, vehicles, { hostile: false, hp: 320, aiRole: 'parked' });
      targetVehicle = car;
      spawnCombatant({ x: 70, z: -64, name: '기업 경비병', weapon: 'smg', hp: 90, faction: 'corp' });
      spawnCombatant({ x: 82, z: -64, name: '기업 경비병', weapon: 'smg', hp: 90, faction: 'corp' });
      spawnCombatant({ x: 76, z: -76, name: '기업 보안 팀장', weapon: 'shotgun', hp: 130, faction: 'corp' });
      active = { ...spec, stage: 'clear_guards', guardsAlive: 3 };
      setBeacon(car.x, car.z, 0xffd166);
      hud?.showFixerComms?.('첸 브로커: 스카이 금융구의 황금 프로토타입이다. 경비대 3명을 먼저 처리하고 차를 탈취해!');
    } else if (missionId === 'hongya_hack') {
      active = { ...spec, stage: 'reach', hackPct: 0, wave1: false, wave2: false };
      setBeacon(-152, -38, 0x00f0ff);
      hud?.showFixerComms?.('첸 브로커: 홍야 중계탑에 도달해 16m 반경을 지키면서 데이터를 해킹해.');
    } else if (missionId === 'dock_convoy') {
      const wps = [
        { x: 0, z: -152 }, { x: -152, z: -152 }, { x: -152, z: -76 }, { x: 0, z: -76 },
      ];
      const van = spawnMissionVeh('swat', -38, -152, -Math.PI * 0.5, 0x223344, vehicles, {
        hostile: true, hp: 360, aiRole: 'convoy', waypoints: wps,
      });
      const escort = spawnMissionVeh('suv', -24, -152, -Math.PI * 0.5, 0x5c1926, vehicles, {
        hostile: true, hp: 180, aiRole: 'escort', waypoints: wps,
      });
      targetVehicle = van;
      active = { ...spec, stage: 'intercept', escort };
      setBeacon(van.x, van.z, 0xff8c42);
      hud?.showFixerComms?.('첸 브로커: 장갑 호송 차량이 양자 부두 외곽을 지나간다! 체력을 38% 아래로 깎아 멈춰 세워!');
    } else if (missionId === 'neon_gp') {
      const points = [
        { x: 0, z: -76 }, { x: 76, z: -76 }, { x: 152, z: -152 },
        { x: 152, z: 76 }, { x: 0, z: 152 }, { x: -76, z: 76 }, { x: 0, z: 0 },
      ];
      spawnMissionVeh('hypercar', -4, -64, Math.PI, 0x00d9ff, vehicles, { hostile: false, aiRole: 'racer', waypoints: points });
      spawnMissionVeh('hypercar', 4, -64, Math.PI, 0xff2e93, vehicles, { hostile: false, aiRole: 'racer', waypoints: points });
      active = { ...spec, stage: 'race', points, idx: 0, timer: 62 };
      setBeacon(points[0].x, points[0].z, 0x38ff9c);
      hud?.showFixerComms?.('첸 브로커: 신충칭 미드나잇 GP 개막! 라이벌 2대를 제치고 7개 게이트를 돌파해!');
    } else if (missionId === 'syndicate_finale') {
      for (const [gx, gz] of [[144, -144], [160, -144], [144, -160], [160, -160]]) {
        spawnCombatant({ x: gx, z: gz, name: '흑룡회 정예병', weapon: 'smg', hp: 135, faction: 'triad' });
      }
      active = { ...spec, stage: 'breach' };
      setBeacon(152, -152, 0xff2e93);
      hud?.showFixerComms?.('첸 브로커: 마지막 의뢰다. 외곽 거점의 흑룡회 정예병을 돌파해 총수 롱황을 끌어내!');
    }
    audio?.playPickup?.();
  }

  function spawnStreetEvent(player, vehicles, hud) {
    const px = player.vehicle ? player.vehicle.x : player.x;
    const pz = player.vehicle ? player.vehicle.z : player.z;
    const rp = city.getRandomRoadPointAround(px, pz, 68, 104);
    const roll = Math.random();
    clearStreetEvent(vehicles);

    if (roll < 0.38) {
      // Event 1: Turf War (Triad vs Corp Security)
      const ev = { kind: 'turf_war', x: rp.x, z: rp.z, title: '돌발 이벤트: 갱단·보안대 시가전', reward: 1000, xp: 150, timer: 90, vehicles: [] };
      for (let i = 0; i < 3; i++) {
        spawnCombatant({ x: rp.x - 7 + i * 2.5, z: rp.z - 5, name: '삼합회 습격대', weapon: 'smg', hp: 85, faction: 'triad', isStreetEvent: true });
      }
      for (let i = 0; i < 2; i++) {
        spawnCombatant({ x: rp.x + 6 + i * 2.5, z: rp.z + 5, name: '기업 보안대', weapon: 'smg', hp: 90, faction: 'corp', isStreetEvent: true });
      }
      streetEvent = ev;
      hud?.showFixerComms?.('⚡ 돌발 상황! 근처에서 삼합회와 기업 보안대 시가전이 벌어지고 있어.');
    } else if (roll < 0.72) {
      // Event 2: Armored Cash Van Intercept
      const van = spawnMissionVeh('swat', rp.x, rp.z, Math.atan2(rp.dirX, rp.dirZ), 0x1e5c42, vehicles, {
        hostile: true, hp: 260, aiRole: 'roam',
      });
      streetEvent = { kind: 'cash_van', x: rp.x, z: rp.z, title: '돌발 이벤트: 장갑 현금수송차 기습', reward: 1400, xp: 180, timer: 75, vehicles: [van], van, nextDropPct: 0.75 };
      hud?.showFixerComms?.('⚡ 현금수송차 포착! 차량을 부수면 지폐 다발이 쏟아진다!');
    } else {
      // Event 3: Black-Market VIP Courier Runner
      const runner = spawnCombatant({
        x: rp.x, z: rp.z, name: '암시장 밀사', weapon: 'pistol', hp: 150, faction: 'corp', isStreetEvent: true, runner: true, bodyTint: 0x00b894, visorColor: 0xffd166,
      });
      streetEvent = { kind: 'vip_runner', x: rp.x, z: rp.z, title: '돌발 이벤트: 암시장 밀사 추격', reward: 1100, xp: 160, timer: 45, vehicles: [], runner };
      hud?.showFixerComms?.('⚡ 암시장 기밀 밀사가 도주 중이다! 45초 안에 제압해 보너스를 챙겨!');
    }
  }

  function hitRogue(idx, dmg, knockX, knockZ, effects, player, hud, audio, vehicles, opts = {}) {
    const r = rogues[idx];
    if (!r || r.dead) return { killed: false, rogue: r };
    const { isCrit = false, isHeavy = false } = opts || {};
    r.hp -= dmg;
    r.hitFlash = 1.0;
    r.hitFlinch = isCrit || isHeavy ? 1.25 : 1.0;
    r.hitVariant = isCrit ? 0 : isHeavy ? 1 : (2 + Math.floor(Math.random() * 2));
    r.staggerTimer = r.isBoss ? 0.14 : (isHeavy || isCrit ? 0.42 : 0.22);
    const len = Math.hypot(knockX, knockZ) || 1;
    const nx = knockX / len;
    const nz = knockZ / len;
    const kn = (isHeavy ? 11.2 : 4.6) * (r.isBoss ? 0.35 : 1.0);
    r.knockVx = nx * kn;
    r.knockVz = nz * kn;
    effects?.spawnHitImpact?.(r.x, getSidewalkY(r.x, r.z) + 1.25, r.z, true, { isCrit, isHeavy, dirX: nx, dirZ: nz });

    // Ch.6 Final Boss reinforcement phase at < 50% HP
    if (r.isBoss && active?.id === 'syndicate_finale' && !r.reinforced && r.hp > 0 && r.hp < r.maxHp * 0.5) {
      r.reinforced = true;
      spawnCombatant({ x: r.x + 12, z: r.z + 8, name: '흑룡회 증원병', weapon: 'shotgun', hp: 120, faction: 'triad' });
      spawnCombatant({ x: r.x - 12, z: r.z + 8, name: '흑룡회 증원병', weapon: 'smg', hp: 110, faction: 'triad' });
      hud?.showFixerComms?.('롱황: 감히 날 건드려?! 전 병력 투입해라!!');
    }

    if (r.hp <= 0) {
      r.dead = true;
      r.deadTimer = 6.5;
      r.deathStyle = isHeavy ? 'back_launch' : isCrit ? 'spin_fall' : 'crumple_fwd';
      r.weaponRig.group.visible = false;
      const py = getSidewalkY(r.x, r.z);
      effects?.spawnPickup?.('cash', r.x, py, r.z, r.isBoss ? 600 : 180);
      effects?.spawnBloodPool?.(r.x, py + 0.025, r.z, r.isBoss ? 1.85 : 1.35);
      if (r.isBoss || Math.random() < 0.38) {
        effects?.spawnPickup?.(Math.random() < 0.45 ? 'grenade' : 'medkit', r.x + 0.8, py, r.z, 1);
      }

      if (r.isStreetEvent && streetEvent) {
        if (streetEvent.kind === 'vip_runner' && r === streetEvent.runner) {
          progression?.award?.('밀사 제압', streetEvent.reward, streetEvent.xp, { player, hud, audio });
          hud?.showNotification?.(`암시장 밀사 제압! +¥${streetEvent.reward.toLocaleString()}`);
          clearStreetEvent(vehicles);
        }
      }
      return { killed: true, rogue: r };
    }
    return { killed: false, rogue: r };
  }

  function updateMissionVehicles(dt, px, pz, cityRef, effects, vehicles) {
    for (let i = missionVehicles.length - 1; i >= 0; i--) {
      const v = missionVehicles[i];
      if (!v || v.destroyed || v.driverType === 'player') continue;

      let aiInput = { throttle: 0, brake: 0.4, steer: 0, drift: false, boost: false };

      if (v.aiRole === 'chase') {
        const dx = px - v.x, dz = pz - v.z;
        const targetAngle = Math.atan2(dx, dz);
        let diff = targetAngle - v.heading;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        aiInput = {
          throttle: 0.92,
          brake: 0,
          steer: THREE.MathUtils.clamp(diff * 2.2, -1, 1),
          drift: Math.abs(diff) > 0.75 && v.speed > 12,
          boost: Math.hypot(dx, dz) > 28,
        };
      } else if (v.aiRole === 'convoy' || v.aiRole === 'escort' || v.aiRole === 'racer') {
        const wps = v.waypoints || [];
        if (wps.length > 0) {
          const wp = wps[v.wpIdx % wps.length];
          const dx = wp.x - v.x, dz = wp.z - v.z;
          if (Math.hypot(dx, dz) < 14) v.wpIdx = (v.wpIdx + 1) % wps.length;
          const targetAngle = Math.atan2(dx, dz);
          let diff = targetAngle - v.heading;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          const spdCap = v.aiRole === 'racer' ? 1.0 : 0.62;
          aiInput = {
            throttle: Math.abs(diff) > 1.0 ? spdCap * 0.6 : spdCap,
            brake: 0,
            steer: THREE.MathUtils.clamp(diff * 2.0, -1, 1),
            drift: Math.abs(diff) > 0.85 && v.speed > 14,
            boost: v.aiRole === 'racer' && Math.abs(diff) < 0.2,
          };
        }
      } else if (v.aiRole === 'roam') {
        const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
        if (Math.abs(v.x) > 320 || Math.abs(v.z) > 320) {
          const diff = Math.atan2(-v.x, -v.z) - v.heading;
          aiInput = { throttle: 0.6, brake: 0, steer: Math.sin(diff) };
        } else {
          aiInput = { throttle: 0.56, brake: 0, steer: Math.sin((v.x + v.z) * 0.008) * 0.12 };
        }
        void fx; void fz;
      }

      if (v.aiRole !== 'parked') {
        updateVehiclePhysics(v, aiInput, dt, cityRef, effects, false);
      }
    }
    void vehicles;
  }

  function updateCombatants(dt, px, py, pz, player, effects, audio, onShotHit) {
    let nearestAlive = null;
    let nearestD = Infinity;
    for (let i = rogues.length - 1; i >= 0; i--) {
      const r = rogues[i];
      if (r.hitFlash > 0) {
        r.hitFlash = Math.max(0, r.hitFlash - dt * 9.5);
        if (r.setHitFlash) r.setHitFlash(r.hitFlash, r.hitVariant === 0 ? 0xffb703 : 0xff2244);
      }
      if (r.staggerTimer > 0) r.staggerTimer = Math.max(0, r.staggerTimer - dt);

      const hasKnock = Math.hypot(r.knockVx || 0, r.knockVz || 0) > 0.08;
      if (hasKnock && (!r.dead || r.collapseAnim < 0.88)) {
        r.x += r.knockVx * dt;
        r.z += r.knockVz * dt;
        const damp = Math.exp(-10 * dt);
        r.knockVx *= damp;
        r.knockVz *= damp;
        for (const b of city.colliders) {
          if (r.x > b.minX - 0.6 && r.x < b.maxX + 0.6 && r.z > b.minZ - 0.6 && r.z < b.maxZ + 0.6) {
            r.x -= r.knockVx * dt * 1.4;
            r.z -= r.knockVz * dt * 1.4;
            r.knockVx = 0; r.knockVz = 0;
            break;
          }
        }
      }

      if (r.dead) {
        r.deadTimer -= dt;
        r.collapseAnim = Math.min(1, r.collapseAnim + dt * 3.1);
        const fall = r.collapseAnim * r.collapseAnim;
        if (r.deathStyle === 'back_launch') {
          r.mesh.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.47, fall);
        } else if (r.deathStyle === 'spin_fall') {
          r.mesh.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.44, fall);
          r.mesh.rotation.y += dt * (1 - r.collapseAnim) * 4.5;
        } else {
          r.mesh.rotation.x = THREE.MathUtils.lerp(0, Math.PI * 0.47, fall);
        }
        r.mesh.position.set(r.x, THREE.MathUtils.lerp(r.mesh.position.y, 0.25, Math.min(1, dt * 8)), r.z);
        applyCombatBonePose(r.bones, { collapseProgress: r.collapseAnim, deathStyle: r.deathStyle });
        if (r.collapseAnim >= 0.99 && r.setHitFlash) r.setHitFlash(0);
        if (r.deadTimer <= 0) {
          scene.remove(r.mesh);
          rogues.splice(i, 1);
        }
        continue;
      }

      if (r.recoil > 0) r.recoil = Math.max(0, r.recoil - dt * 6);
      if (r.hitFlinch > 0) r.hitFlinch = Math.max(0, r.hitFlinch - dt * 4.5);

      const dx = px - r.x, dz = pz - r.z;
      const dist = Math.hypot(dx, dz) || 1;
      if (!r.isStreetEvent && dist < nearestD) { nearestD = dist; nearestAlive = r; }

      // Street-event turf war: shoot opposite faction if closer!
      let targetX = px, targetY = py, targetZ = pz, targetDist = dist, targetNpc = null;
      if (r.isStreetEvent && streetEvent?.kind === 'turf_war') {
        for (const other of rogues) {
          if (other === r || other.dead || !other.isStreetEvent || other.faction === r.faction) continue;
          const od = Math.hypot(other.x - r.x, other.z - r.z);
          if (od < targetDist && od < 32) {
            targetDist = od; targetX = other.x; targetY = 1.25; targetZ = other.z; targetNpc = other;
          }
        }
      }

      const tx = targetX - r.x, tz = targetZ - r.z;
      if (r.staggerTimer > 0) {
        r.setAnim('idle', 1.0);
      } else if (r.runner) {
        // Flee away from player
        r.heading = Math.atan2(-dx, -dz);
        if (dist < 65) {
          r.x -= (dx / dist) * 6.8 * dt;
          r.z -= (dz / dist) * 6.8 * dt;
          r.setAnim('run', 1.2);
        } else {
          r.setAnim('idle', 1.0);
        }
      } else {
        r.heading = Math.atan2(tx, tz);
        const engaged = targetDist < 48;
        if (engaged && targetDist > 16) {
          const spd = r.isBoss ? 5.2 : 4.8;
          r.x += (tx / (targetDist || 1)) * spd * dt;
          r.z += (tz / (targetDist || 1)) * spd * dt;
          r.setAnim('run', 1.02);
        } else if (engaged && targetDist > 9) {
          const spd = 2.1 * r.strafeSign;
          r.x += (-tz / (targetDist || 1)) * spd * dt;
          r.z += (tx / (targetDist || 1)) * spd * dt;
          r.setAnim('walk', 0.9);
        } else {
          r.setAnim('idle', 1.0);
        }

        // Building collision pushout
        for (const b of city.colliders) {
          if (r.x > b.minX - 0.6 && r.x < b.maxX + 0.6 && r.z > b.minZ - 0.6 && r.z < b.maxZ + 0.6) {
            r.x -= (tx / (targetDist || 1)) * 0.9;
            r.z -= (tz / (targetDist || 1)) * 0.9;
            r.strafeSign *= -1;
          }
        }

        if (engaged && targetDist < (r.weapon === 'railgun' ? 46 : 36)) {
          r.shootTimer -= dt;
          if (r.shootTimer <= 0) {
            r.shootTimer = (r.isBoss ? 1.15 : 1.55) + Math.random() * 0.75;
            r.recoil = 1.0;
            r.mesh.updateMatrixWorld(true);
            r.weaponRig.muzzleTip.getWorldPosition(_rMuzzle);
            const tracerCol = r.weapon === 'railgun' ? 0xff2e93 : r.weapon === 'shotgun' ? 0xff6b35 : 0xff9f1c;
            effects?.spawnMuzzleFlash?.(_rMuzzle.x, _rMuzzle.y, _rMuzzle.z, tracerCol, r.isBoss ? 1.05 : 0.72);
            const hit = Math.random() < (targetNpc ? 0.55 : player.vehicle ? 0.2 : 0.36);
            effects?.spawnTracer?.(
              _rMuzzle.x, _rMuzzle.y, _rMuzzle.z,
              targetX + (hit ? 0 : (Math.random() - 0.5) * 2.4),
              targetY,
              targetZ + (hit ? 0 : (Math.random() - 0.5) * 2.4),
              tracerCol,
              r.weapon === 'railgun' ? 2.2 : 1.0
            );
            audio?.playGunshot?.(r.weapon);
            if (hit) {
              if (targetNpc) {
                targetNpc.hp -= 12;
                targetNpc.hitFlash = 0.85;
                targetNpc.hitFlinch = 0.9;
                if (targetNpc.hp <= 0) {
                  targetNpc.dead = true;
                  targetNpc.deadTimer = 5;
                  targetNpc.deathStyle = 'crumple_fwd';
                  targetNpc.weaponRig.group.visible = false;
                }
              } else if (onShotHit) {
                onShotHit(r.weapon === 'railgun' ? 14 : r.weapon === 'shotgun' ? 9 : 6);
              }
            }
          }
        }
      }

      r.aimBlend += ((targetDist < 42 && !r.runner && r.staggerTimer <= 0 ? 1.0 : 0.2) - r.aimBlend) * Math.min(1, 10 * dt);
      r.mixer.update(dt);
      applyCombatBonePose(r.bones, {
        aimBlend: r.aimBlend,
        twoHanded: true,
        recoil: r.recoil,
        flinch: r.hitFlinch,
        hitVariant: r.hitVariant || 0,
      });

      const sy = getSidewalkY(r.x, r.z);
      r.mesh.position.set(r.x, sy, r.z);
      r.mesh.rotation.y = r.heading;

      if (r.bones.RightHand && !r.runner) {
        r.mesh.updateMatrixWorld(true);
        r.bones.RightHand.getWorldPosition(_rHand);
        r.mesh.worldToLocal(_rHand);
        r.weaponRig.group.position.set(_rHand.x, _rHand.y + 0.04, _rHand.z + 0.14);
        _rAim.set(targetX, targetY, targetZ);
        r.weaponRig.group.lookAt(_rAim);
      }
    }
    return nearestAlive;
  }

  function update(dt, time, player, vehicles, police, effects, audio, hud, onShotHit) {
    const px = player.vehicle ? player.vehicle.x : player.x;
    const py = player.vehicle ? player.vehicle.y + 0.9 : player.y + 1.25;
    const pz = player.vehicle ? player.vehicle.z : player.z;

    if (retryWindowTimer > 0) {
      retryWindowTimer = Math.max(0, retryWindowTimer - dt);
    }

    // Pulse unlocked street mission triggers when idle (highlight next chapter!)
    if (!active) {
      const nextM = getNextRecommendedMission();
      const sc = 0.94 + Math.sin(time * 3.6) * 0.09;
      for (const t of streetTriggers) {
        const unlocked = !progression?.isMissionUnlocked || progression.isMissionUnlocked(t.spec.id, MISSION_CATALOG);
        t.group.visible = unlocked;
        if (unlocked) {
          const isNext = nextM && nextM.id === t.spec.id;
          t.ring.scale.set(isNext ? sc * 1.18 : sc, isNext ? sc * 1.18 : sc, 1);
        }
      }
    } else if (beaconGroup.visible) {
      const sc = 0.92 + Math.sin(time * 4.2) * 0.12;
      beaconRing.scale.set(sc, sc, 1);
    }

    updateMissionVehicles(dt, px, pz, city, effects, vehicles);
    const nearestAlive = updateCombatants(dt, px, py, pz, player, effects, audio, onShotHit);

    // ---- Free-Roam Emergent Street Events (only when calm / 0★ so no pile-ups!) ----
    if (!active) {
      if (!streetEvent) {
        if ((police?.getStars?.() || 0) === 0) {
          eventCooldown -= dt;
          if (eventCooldown <= 0) spawnStreetEvent(player, vehicles, hud);
        }
      } else {
        streetEvent.timer -= dt;
        const distEv = Math.hypot(streetEvent.x - px, streetEvent.z - pz);
        if (streetEvent.kind === 'cash_van' && streetEvent.van) {
          streetEvent.x = streetEvent.van.x; streetEvent.z = streetEvent.van.z;
          const pct = streetEvent.van.hp / streetEvent.van.maxHp;
          if (pct <= streetEvent.nextDropPct && pct > 0) {
            streetEvent.nextDropPct -= 0.25;
            effects?.spawnPickup?.('cash', streetEvent.x, 0.2, streetEvent.z, 250);
          }
          if (streetEvent.van.destroyed || streetEvent.van.hp <= 0) {
            progression?.award?.('수송차 기습', streetEvent.reward, streetEvent.xp, { player, hud, audio });
            hud?.showNotification?.(`장갑 현금수송차 탈취! +¥${streetEvent.reward.toLocaleString()}`);
            clearStreetEvent(vehicles);
            eventCooldown = 58;
          }
        } else if (streetEvent.kind === 'turf_war') {
          const left = rogues.filter((r) => r.isStreetEvent && !r.dead).length;
          if (left === 0) {
            progression?.award?.('시가전 제압', streetEvent.reward, streetEvent.xp, { player, hud, audio });
            hud?.showNotification?.(`시가전 정리 완료! +¥${streetEvent.reward.toLocaleString()}`);
            clearStreetEvent(vehicles);
            eventCooldown = 58;
          }
        }
        if (streetEvent && (streetEvent.timer <= 0 || distEv > 180)) {
          clearStreetEvent(vehicles);
          eventCooldown = 48;
        }
      }
      return;
    }

    // ---- Active 6-Chapter Campaign Logic ----
    if (active.id === 'kowloon_purge') {
      if (active.stage === 'reach') {
        if (Math.hypot(px - (-44), pz - 60) < 18) {
          active.stage = 'wave1';
          for (const [rx, rz] of [[-42, 46], [-56, 54], [-34, 62], [-48, 70]]) {
            spawnCombatant({ x: rx, z: rz, name: '구룡 갱단원', weapon: 'smg', hp: 85 });
          }
          hud?.showFixerComms?.('첸 브로커: 녀석들이 나타났다! 4명 전부 쓸어버려!');
        }
      } else if (active.stage === 'wave1') {
        const aliveCount = rogues.filter((r) => !r.dead).length;
        if (nearestAlive) setBeacon(nearestAlive.x, nearestAlive.z, 0xff4275);
        if (aliveCount === 0) {
          active.stage = 'boss';
          spawnCombatant({ x: -56, z: 76, name: '혈아 웨이 (血牙 魏)', weapon: 'shotgun', hp: 340, isBoss: true });
          spawnCombatant({ x: -52, z: 72, name: '웨이 경호원', weapon: 'shotgun', hp: 115 });
          spawnCombatant({ x: -60, z: 72, name: '웨이 경호원', weapon: 'shotgun', hp: 115 });
          hud?.showFixerComms?.('혈아 웨이: 내 구역에서 깽판을 쳐?! 찢어주마!!');
          hud?.showNotification?.('보스 출현: 혈아 웨이 (血牙 魏)!');
        }
      } else if (active.stage === 'boss') {
        const aliveCount = rogues.filter((r) => !r.dead).length;
        if (nearestAlive) setBeacon(nearestAlive.x, nearestAlive.z, 0xff2e4c);
        if (aliveCount === 0) completeMission(vehicles, hud, audio, player);
      }
    } else if (active.id === 'sky_heist') {
      if (!targetVehicle || targetVehicle.destroyed) {
        failMission('황금 하이퍼카 파괴됨', vehicles, hud, audio);
        return;
      }
      if (active.stage === 'clear_guards') {
        const left = rogues.filter((r) => !r.dead).length;
        active.guardsAlive = left;
        setBeacon(targetVehicle.x, targetVehicle.z, 0xffd166);
        if (left === 0 || player.vehicle === targetVehicle) {
          active.stage = 'steal';
          hud?.showFixerComms?.('첸 브로커: 좋아! 황금 하이퍼카에 탑승해!');
        }
      }
      if (active.stage === 'steal') {
        setBeacon(targetVehicle.x, targetVehicle.z, 0xffd166);
        if (player.vehicle === targetVehicle) {
          active.stage = 'deliver';
          police.addHeat(95);
          spawnMissionVeh('suv', targetVehicle.x - 16, targetVehicle.z - 22, 0, 0x3b121c, vehicles, {
            hostile: true, hp: 200, aiRole: 'chase',
          });
          hud?.showFixerComms?.('첸 브로커: 삼합회 SUV와 공안이 추격한다! 사이버 개조소(賽博改裝)로 몰아!');
        }
      } else if (active.stage === 'deliver') {
        setBeacon(city.garagePos.x, city.garagePos.z, 0x00ffaa);
        if (player.vehicle === targetVehicle && Math.hypot(px - city.garagePos.x, pz - city.garagePos.z) < city.garageRadius + 3) {
          police.clearWanted([]);
          completeMission(vehicles, hud, audio, player, 0, ' · 황금 하이퍼카 획득!', targetVehicle);
        }
      }
    } else if (active.id === 'hongya_hack') {
      const hx = -152, hz = -38;
      if (active.stage === 'reach') {
        setBeacon(hx, hz, 0x00f0ff);
        if (Math.hypot(px - hx, pz - hz) < 16) {
          active.stage = 'defend';
          hackRing.position.set(hx, 0.28, hz);
          hackRing.visible = true;
          hud?.showFixerComms?.('첸 브로커: 업링크 연결! 16m 반경을 벗어나지 말고 버텨!');
        }
      } else if (active.stage === 'defend') {
        const inside = Math.hypot(px - hx, pz - hz) <= 16.5;
        if (inside) active.hackPct = Math.min(100, active.hackPct + dt * 4.6);
        if (active.hackPct >= 15 && !active.wave1) {
          active.wave1 = true;
          for (const [ox, oz] of [[18, -8], [-18, -8], [0, 20]]) {
            spawnCombatant({ x: hx + ox, z: hz + oz, name: '중계탑 습격병', weapon: 'smg', hp: 90, faction: 'corp' });
          }
          hud?.showNotification?.('1차 웨이브 접근! 해킹 구역을 사수하세요!');
        }
        if (active.hackPct >= 60 && !active.wave2) {
          active.wave2 = true;
          police.addHeat(48);
          for (const [ox, oz] of [[20, 10], [-20, 10], [0, -22]]) {
            spawnCombatant({ x: hx + ox, z: hz + oz, name: '특수 보안대', weapon: 'shotgun', hp: 110, faction: 'corp' });
          }
          hud?.showNotification?.('2차 웨이브 + 공안 경보 발령!');
        }
        if (active.hackPct >= 100) {
          hackRing.visible = false;
          active.stage = 'exfil';
          hud?.showFixerComms?.('첸 브로커: 데이터 확보 완료! 즉시 중계탑에서 75m 이상 이탈해!');
          setBeacon(-76, -38, 0x38ff9c);
        }
      } else if (active.stage === 'exfil') {
        if (Math.hypot(px - hx, pz - hz) >= 75) {
          completeMission(vehicles, hud, audio, player);
        }
      }
    } else if (active.id === 'dock_convoy') {
      if (active.stage === 'intercept') {
        if (!targetVehicle) { failMission('호송 차량 분실', vehicles, hud, audio); return; }
        setBeacon(targetVehicle.x, targetVehicle.z, 0xff8c42);
        if (targetVehicle.destroyed || targetVehicle.hp <= targetVehicle.maxHp * 0.38) {
          targetVehicle.aiRole = 'parked';
          targetVehicle.driverType = 'none';
          active.stage = 'boss';
          spawnCombatant({ x: targetVehicle.x + 4, z: targetVehicle.z, name: '호송대장 철벽 캉 (鐵壁 康)', weapon: 'shotgun', hp: 260, isBoss: true, faction: 'corp' });
          spawnCombatant({ x: targetVehicle.x - 4, z: targetVehicle.z + 2, name: '호송 정예병', weapon: 'smg', hp: 115, faction: 'corp' });
          spawnCombatant({ x: targetVehicle.x - 4, z: targetVehicle.z - 2, name: '호송 정예병', weapon: 'smg', hp: 115, faction: 'corp' });
          hud?.showFixerComms?.('철벽 캉: 호송 차량이 멈췄다! 전 대원 하차, 침입자를 제거해!');
        }
      } else if (active.stage === 'boss') {
        if (nearestAlive) setBeacon(nearestAlive.x, nearestAlive.z, 0xff2e4c);
        if (rogues.filter((r) => !r.dead).length === 0) {
          active.stage = 'deliver';
          setBeacon(-38, -38, 0x00f0ff);
          hud?.showFixerComms?.('첸 브로커: 양자 코어 회수 완료! 네온 광장(-38, -38)으로 가져와!');
        }
      } else if (active.stage === 'deliver') {
        if (Math.hypot(px - (-38), pz - (-38)) < 14) {
          completeMission(vehicles, hud, audio, player);
        }
      }
    } else if (active.id === 'neon_gp') {
      active.timer -= dt;
      if (active.timer <= 0) {
        failMission('제한시간 초과', vehicles, hud, audio);
        return;
      }
      const pt = active.points[active.idx];
      setBeacon(pt.x, pt.z, 0x38ff9c);
      if (Math.hypot(px - pt.x, pz - pt.z) < 10.5) {
        audio?.playPickup?.();
        if (player.vehicle) player.vehicle.nitro = Math.min(100, player.vehicle.nitro + 18);
        active.idx++;
        if (active.idx >= active.points.length) {
          const fastBonus = active.timer > 15 ? 800 : 0;
          completeMission(vehicles, hud, audio, player, fastBonus, fastBonus ? ' · 초고속 보너스 +¥800!' : '');
        } else {
          active.timer += 9;
          hud?.showNotification?.(`체크포인트 ${active.idx}/${active.points.length} 통과! (+9초 · 니트로 충전)`);
        }
      }
    } else if (active.id === 'syndicate_finale') {
      if (active.stage === 'breach') {
        if (nearestAlive) setBeacon(nearestAlive.x, nearestAlive.z, 0xff2e93);
        if (rogues.filter((r) => !r.dead).length === 0) {
          active.stage = 'boss';
          spawnCombatant({ x: 152, z: -158, name: '흑룡회 총수 롱황 (黑龍會 龍皇)', weapon: 'railgun', hp: 620, isBoss: true, faction: 'triad' });
          spawnCombatant({ x: 145, z: -152, name: '황실 친위대', weapon: 'shotgun', hp: 135, faction: 'triad' });
          spawnCombatant({ x: 159, z: -152, name: '황실 친위대', weapon: 'smg', hp: 130, faction: 'triad' });
          spawnCombatant({ x: 152, z: -145, name: '황실 친위대', weapon: 'smg', hp: 130, faction: 'triad' });
          police.addHeat(95);
          hud?.showFixerComms?.('롱황: 신충칭의 밤은 나의 것이다! 양자 레일건으로 재로 만들어주마!');
          hud?.showNotification?.('최종 보스 출현: 흑룡회 총수 롱황!');
        }
      } else if (active.stage === 'boss') {
        if (nearestAlive) setBeacon(nearestAlive.x, nearestAlive.z, 0xff2e4c);
        if (rogues.filter((r) => !r.dead).length === 0) {
          active.stage = 'escape';
          setBeacon(-38, -38, 0x38ff9c);
          hud?.showFixerComms?.('첸 브로커: 롱황이 쓰러졌다!! 네온 광장이나 가까운 사이버 개조소로 탈출해!');
        }
      } else if (active.stage === 'escape') {
        if (Math.hypot(px - (-38), pz - (-38)) < 16 || city.isNearAnyGarage(px, pz)) {
          police.clearWanted([]);
          completeMission(vehicles, hud, audio, player, 0, ' · 캠페인 최종 클리어!');
        }
      }
    }
  }

  function getActiveObjective(px = 0, pz = 0) {
    if (!active) return null;
    const dist = (x, z) => Math.round(Math.hypot(x - px, z - pz));
    let x = beaconGroup.position.x, z = beaconGroup.position.z, detail = '';
    if (active.id === 'kowloon_purge') {
      detail = active.stage === 'reach' ? '야시장 구역으로 이동' : active.stage === 'boss' ? `보스·경호원 ${rogues.filter((r) => !r.dead).length}명 처치` : `갱단 ${rogues.filter((r) => !r.dead).length}명 소탕`;
    } else if (active.id === 'sky_heist') {
      detail = active.stage === 'clear_guards' ? `기업 경비병 ${rogues.filter((r) => !r.dead).length}명 제거` : active.stage === 'steal' ? '황금 하이퍼카 탑승' : '사이버 개조소(賽博改裝) 배달';
    } else if (active.id === 'hongya_hack') {
      detail = active.stage === 'reach' ? '중계탑 해킹 구역 이동' : active.stage === 'defend' ? `업로드 ${Math.floor(active.hackPct)}% (16m 사수)` : '중계탑에서 75m 이탈';
    } else if (active.id === 'dock_convoy') {
      detail = active.stage === 'intercept' ? `호송 차량 체력 ${Math.max(0, Math.round(((targetVehicle?.hp || 0) / (targetVehicle?.maxHp || 1)) * 100))}%` : active.stage === 'boss' ? '보스 철벽 캉 & 경호원 처치' : '양자 코어 네온 광장 배달';
    } else if (active.id === 'neon_gp') {
      detail = `게이트 ${active.idx}/${active.points.length} · ${Math.ceil(active.timer)}초`;
    } else if (active.id === 'syndicate_finale') {
      detail = active.stage === 'breach' ? `정예병 ${rogues.filter((r) => !r.dead).length}명 돌파` : active.stage === 'boss' ? '최종 보스 롱황 처치' : '네온 광장 / 개조소 탈출';
    }
    return { id: active.id, title: `${active.ch} ${active.title}`, detail, x, z, dist: dist(x, z) };
  }

  function getBossInfo() {
    const boss = rogues.find((r) => r.isBoss && !r.dead);
    return boss ? { name: boss.name, hp: Math.max(0, boss.hp), maxHp: boss.maxHp } : null;
  }

  function getNearbyMissionTrigger(px, pz, maxDist = 5.6) {
    if (active) return null;
    for (const m of MISSION_CATALOG) {
      const unlocked = !progression?.isMissionUnlocked || progression.isMissionUnlocked(m.id, MISSION_CATALOG);
      if (unlocked && Math.hypot(px - m.startX, pz - m.startZ) <= maxDist) return m;
    }
    return null;
  }

  function getStreetEventObjective() {
    if (!streetEvent || active) return null;
    return { title: streetEvent.title, x: streetEvent.x, z: streetEvent.z, timer: Math.ceil(streetEvent.timer) };
  }

  function getRetryMissionId() {
    return !active && retryWindowTimer > 0 && lastFailedId ? lastFailedId : null;
  }

  function retryLastMission(vehicles, hud, audio) {
    const rid = getRetryMissionId();
    if (!rid) return false;
    startMission(rid, vehicles, hud, audio);
    return true;
  }

  return {
    startMission,
    cancelMission,
    failMission,
    getRogues: () => rogues,
    getHostileVehicles: () => hostileVehicles,
    hitRogue,
    update,
    getActiveObjective,
    getBossInfo,
    getStreetMarkers: () => MISSION_CATALOG.filter((m) => !progression?.isMissionUnlocked || progression.isMissionUnlocked(m.id, MISSION_CATALOG)),
    getStreetEventObjective,
    getNearbyMissionTrigger,
    getNextRecommendedMission,
    getRetryMissionId,
    retryLastMission,
    isActive: () => !!active,
    getActiveId: () => active?.id || null,
  };
}
