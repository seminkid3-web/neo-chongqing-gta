import * as THREE from 'three';

const _proj = new THREE.Vector3();

/**
 * GTA 6-style Korean HUD + Live Rotating Minimap Radar (Chunk-Streamed 1.82km Megacity) +
 * Clean Minimalist Center-Dot Crosshair + Hitmarker + Floating NPC Speech Bubbles +
 * Quick Player-to-NPC Interaction Bar!
 */
export function createHUD(city) {
  const elCash = document.getElementById('hud-cash');
  const elStars = document.getElementById('hud-stars');
  const elEvadeWrap = document.getElementById('evade-bar-wrap');
  const elEvadeFill = document.getElementById('evade-bar-fill');
  const elBustWrap = document.getElementById('bust-bar-wrap');
  const elBustFill = document.getElementById('bust-bar-fill');
  const elHpFill = document.getElementById('hp-fill');
  const elArmorFill = document.getElementById('armor-fill');
  const elSpeedWrap = document.getElementById('speed-cluster');
  const elSpeedNum = document.getElementById('speed-num');
  const elNitroFill = document.getElementById('nitro-fill');
  const elVehName = document.getElementById('veh-name');
  const elDistrict = document.getElementById('district-toast');
  const elPrompt = document.getElementById('context-prompt');
  const elBtnEnter = document.getElementById('btn-enter');
  const elBtnAim = document.getElementById('btn-aim');
  const elFps = document.getElementById('hud-fps');
  const elCrosshair = document.getElementById('crosshair');
  const elHitmarker = document.getElementById('hitmarker');
  const elWeaponName = document.getElementById('weapon-name');
  const elAmmoNums = document.getElementById('ammo-nums');
  const elMissionBanner = document.getElementById('mission-banner');
  const elMissionTitle = document.getElementById('mission-title');
  const elMissionDetail = document.getElementById('mission-detail');
  const elNpcBar = document.getElementById('npc-interact-bar');
  const elNpcName = document.getElementById('npc-target-name');
  const elBtnNpcBuy = document.getElementById('btn-npc-buy');
  const elSpeechLayer = document.getElementById('speech-layer');
  const weaponSlotBtns = document.querySelectorAll('.w-slot');

  // Pre-allocated pool of 4 DOM speech bubbles (zero GC churn!)
  const speechPool = [];
  if (elSpeechLayer) {
    for (let i = 0; i < 4; i++) {
      const div = document.createElement('div');
      div.className = 'speech-bubble hidden';
      elSpeechLayer.appendChild(div);
      speechPool.push(div);
    }
  }

  const radarCanvas = document.getElementById('minimap-canvas');
  const rctx = radarCanvas ? radarCanvas.getContext('2d') : null;

  let lastDistrict = '';
  let toastTimer = 0;
  let hitmarkerTimer = 0;

  function flashHitmarker(isKill = false) {
    if (!elHitmarker) return;
    hitmarkerTimer = isKill ? 0.24 : 0.14;
    elHitmarker.classList.remove('hidden');
    elHitmarker.classList.toggle('kill', isKill);
  }

  function updateSpeechBubbles(camera, peds) {
    if (!speechPool.length || !camera || !peds) return;
    const W = window.innerWidth;
    const H = window.innerHeight;
    let used = 0;
    for (let i = 0; i < peds.length && used < speechPool.length; i++) {
      const p = peds[i];
      if (p.knockedTimer > 0 || p.speechTimer <= 0 || !p.speechText || !p.mesh.visible) continue;
      _proj.set(p.x, 2.25, p.z);
      if (_proj.distanceToSquared(camera.position) > 36 * 36) continue;
      _proj.project(camera);
      if (_proj.z > 1) continue;
      const sx = (_proj.x * 0.5 + 0.5) * W;
      const sy = (-_proj.y * 0.5 + 0.5) * H;
      if (sx < 40 || sx > W - 40 || sy < 40 || sy > H - 40) continue;

      const el = speechPool[used++];
      el.textContent = p.speechText;
      el.style.left = `${sx.toFixed(0)}px`;
      el.style.top = `${sy.toFixed(0)}px`;
      el.classList.remove('hidden');
      el.classList.toggle('alert', p.state === 'call_police' || p.state === 'fight' || p.state === 'flee' || p.state === 'cower');
      el.classList.toggle('vendor', p.role === 'vendor');
    }
    for (let j = used; j < speechPool.length; j++) {
      speechPool[j].classList.add('hidden');
    }
  }

  function drawMinimap(time, player, vehicles, police, missionObj, rogues) {
    if (!rctx) return;
    const w = radarCanvas.width;
    const h = radarCanvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const scale = 0.72;

    const px = player.vehicle ? player.vehicle.x : player.x;
    const pz = player.vehicle ? player.vehicle.z : player.z;
    const heading = player.vehicle ? player.vehicle.heading : player.heading;

    rctx.clearRect(0, 0, w, h);
    rctx.save();
    rctx.beginPath();
    rctx.arc(cx, cy, cx - 2, 0, Math.PI * 2);
    rctx.clip();

    rctx.fillStyle = '#090e18';
    rctx.fillRect(0, 0, w, h);

    rctx.translate(cx, cy);
    rctx.rotate(heading - Math.PI);

    // Draw only nearby roads within radar view radius (fast across 1.82km world!)
    rctx.fillStyle = '#1e2a3d';
    const rHalf = 11 * scale;
    const span = 260 * scale;
    for (const rc of city.roadCenters) {
      if (Math.abs(rc - px) < 150) {
        const rx = (rc - px) * scale;
        rctx.fillRect(rx - rHalf, -span, rHalf * 2, span * 2);
      }
      if (Math.abs(rc - pz) < 150) {
        const rz = (rc - pz) * scale;
        rctx.fillRect(-span, rz - rHalf, span * 2, rHalf * 2);
      }
    }

    // Active chunk building footprints
    for (const b of city.buildingRects) {
      const bx = (b.minX - px) * scale;
      const bz = (b.minZ - pz) * scale;
      if (Math.abs(bx) > cx + 40 || Math.abs(bz) > cy + 40) continue;
      const bw = (b.maxX - b.minX) * scale;
      const bd = (b.maxZ - b.minZ) * scale;
      if (b.isGarage) {
        rctx.fillStyle = 'rgba(0, 255, 170, 0.45)';
        rctx.strokeStyle = '#00ffaa';
        rctx.lineWidth = 2;
        rctx.fillRect(bx, bz, bw, bd);
        rctx.strokeRect(bx, bz, bw, bd);
      } else if (b.isArmory) {
        rctx.fillStyle = 'rgba(255, 183, 3, 0.45)';
        rctx.strokeStyle = '#ffb703';
        rctx.lineWidth = 2;
        rctx.fillRect(bx, bz, bw, bd);
        rctx.strokeRect(bx, bz, bw, bd);
      } else {
        rctx.fillStyle = '#0f1624';
        rctx.fillRect(bx, bz, bw, bd);
      }
    }

    // Primary Garage & Armory beacons
    const gx = (city.garagePos.x - px) * scale;
    const gz = (city.garagePos.z - pz) * scale;
    rctx.fillStyle = '#00ffaa';
    rctx.beginPath(); rctx.arc(gx, gz, 4.5, 0, Math.PI * 2); rctx.fill();

    if (city.armoryPos) {
      const ax = (city.armoryPos.x - px) * scale;
      const az = (city.armoryPos.z - pz) * scale;
      rctx.fillStyle = '#ffb703';
      rctx.beginPath(); rctx.arc(ax, az, 4.5, 0, Math.PI * 2); rctx.fill();
    }

    // Civilian vehicles
    for (const v of vehicles) {
      if (v === player.vehicle || v.destroyed) continue;
      if (v.spec.isPolice && v.sirenActive) continue;
      const vx = (v.x - px) * scale;
      const vz = (v.z - pz) * scale;
      if (vx * vx + vz * vz > cx * cx * 1.4) continue;
      rctx.fillStyle = v.typeId === 'hypercar' ? '#00f0ff' : 'rgba(200,220,245,0.65)';
      rctx.fillRect(vx - 2, vz - 2, 4, 4);
    }

    const flashRed = Math.sin(time * 14) > 0;
    for (const pv of police.getPoliceVehicles()) {
      const vx = (pv.x - px) * scale;
      const vz = (pv.z - pz) * scale;
      rctx.save();
      rctx.translate(vx, vz);
      rctx.rotate(-pv.heading + Math.PI);
      rctx.fillStyle = flashRed ? 'rgba(255,45,75,0.22)' : 'rgba(40,150,255,0.22)';
      rctx.beginPath();
      rctx.moveTo(0, 0);
      rctx.arc(0, 0, 26, Math.PI * 0.5 - 0.55, Math.PI * 0.5 + 0.55);
      rctx.closePath();
      rctx.fill();
      rctx.restore();

      rctx.fillStyle = flashRed ? '#ff2e4c' : '#2aa8ff';
      rctx.beginPath(); rctx.arc(vx, vz, 4.2, 0, Math.PI * 2); rctx.fill();
    }

    for (const fc of police.getFootCops()) {
      if (fc.dead) continue;
      const fx = (fc.x - px) * scale;
      const fz = (fc.z - pz) * scale;
      rctx.fillStyle = flashRed ? '#ff2e4c' : '#38b6ff';
      rctx.beginPath(); rctx.arc(fx, fz, 3.0, 0, Math.PI * 2); rctx.fill();
    }

    for (const dr of police.getDrones()) {
      const dx = (dr.x - px) * scale;
      const dz = (dr.z - pz) * scale;
      rctx.strokeStyle = flashRed ? '#ff2e4c' : '#38b6ff';
      rctx.lineWidth = 2;
      rctx.beginPath(); rctx.arc(dx, dz, 6, 0, Math.PI * 2); rctx.stroke();
    }

    if (rogues) {
      for (const r of rogues) {
        if (r.dead) continue;
        const rx = (r.x - px) * scale;
        const rz = (r.z - pz) * scale;
        rctx.fillStyle = '#ff9f1c';
        rctx.beginPath(); rctx.arc(rx, rz, 3.8, 0, Math.PI * 2); rctx.fill();
      }
    }

    if (missionObj) {
      let mx = (missionObj.x - px) * scale;
      let mz = (missionObj.z - pz) * scale;
      const md = Math.hypot(mx, mz);
      const maxR = cx - 9;
      if (md > maxR) {
        mx = (mx / md) * maxR;
        mz = (mz / md) * maxR;
      }
      rctx.fillStyle = '#ffd166';
      rctx.strokeStyle = '#090e18';
      rctx.lineWidth = 1.5;
      rctx.beginPath();
      rctx.arc(mx, mz, 5.2 + Math.sin(time * 6) * 1.0, 0, Math.PI * 2);
      rctx.fill();
      rctx.stroke();
    }

    rctx.restore();

    rctx.save();
    rctx.translate(cx, cy);
    rctx.fillStyle = '#00f0ff';
    rctx.strokeStyle = '#060a12';
    rctx.lineWidth = 1.5;
    rctx.beginPath();
    rctx.moveTo(0, -7); rctx.lineTo(5.5, 6); rctx.lineTo(0, 3); rctx.lineTo(-5.5, 6);
    rctx.closePath();
    rctx.fill(); rctx.stroke();
    rctx.restore();

    rctx.strokeStyle = police.getStars() > 0
      ? (flashRed ? 'rgba(255,46,76,0.9)' : 'rgba(42,168,255,0.9)')
      : 'rgba(0,240,255,0.5)';
    rctx.lineWidth = 2.5;
    rctx.beginPath();
    rctx.arc(cx, cy, cx - 2, 0, Math.PI * 2);
    rctx.stroke();
  }

  function update(dt, time, player, vehicles, police, nearbyVehicle, nearArmory, nearbyNpc, district, fps, aimLocked, missionObj, rogues, camera, peds) {
    if (elCash) elCash.textContent = `¥${player.cash.toLocaleString()}`;
    if (elHpFill) elHpFill.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
    if (elArmorFill) elArmorFill.style.width = `${Math.max(0, (player.armor / player.maxArmor) * 100)}%`;

    if (hitmarkerTimer > 0) {
      hitmarkerTimer -= dt;
      if (hitmarkerTimer <= 0 && elHitmarker) elHitmarker.classList.add('hidden');
    }

    if (elCrosshair) {
      const spec = player.getWeaponSpec();
      const showCh = !player.vehicle && (spec.isGun || player.isAds);
      elCrosshair.classList.toggle('hidden', !showCh);
      if (showCh) {
        elCrosshair.classList.toggle('locked', !!aimLocked);
        elCrosshair.classList.toggle('ads', !!player.isAds);
        const gapPx = (player.isAds ? 4 : 6) + Math.round(player.recoil * 12);
        elCrosshair.style.setProperty('--gap', `${gapPx}px`);
      }
    }

    if (elBtnAim) elBtnAim.classList.toggle('toggled', !!player.isAds);

    const wSpec = player.getWeaponSpec();
    if (elWeaponName) elWeaponName.textContent = wSpec.koName;
    if (elAmmoNums) {
      if (!wSpec.isGun) elAmmoNums.textContent = '3연타 콤보';
      else if (player.reloadTimer > 0) elAmmoNums.textContent = '재장전 중...';
      else elAmmoNums.textContent = `${player.ammoInMag[wSpec.id] ?? 0} / ${player.ammoReserve[wSpec.id] ?? 0}`;
    }
    weaponSlotBtns.forEach((b) => {
      const wid = b.dataset.weapon;
      b.classList.toggle('active', player.currentWeapon === wid);
      b.classList.toggle('locked', !player.ownedWeapons.has(wid));
    });

    // Quick NPC Interaction Bar
    if (elNpcBar) {
      const showNpc = !player.vehicle && !!nearbyNpc;
      elNpcBar.classList.toggle('hidden', !showNpc);
      if (showNpc) {
        if (elNpcName) elNpcName.textContent = nearbyNpc.name || '신충칭 시민';
        if (elBtnNpcBuy) elBtnNpcBuy.classList.toggle('hidden', nearbyNpc.role !== 'vendor');
      }
    }

    if (elMissionBanner) {
      elMissionBanner.classList.toggle('hidden', !missionObj);
      if (missionObj) {
        if (elMissionTitle) elMissionTitle.textContent = missionObj.title;
        if (elMissionDetail) elMissionDetail.textContent = missionObj.detail;
      }
    }

    const stars = police.getStars();
    const seen = police.isSeen();
    if (elStars) {
      const flashRed = Math.sin(time * 12) > 0;
      const blinkWhite = Math.sin(time * 8) > 0;
      let html = '';
      for (let i = 1; i <= 5; i++) {
        if (i <= stars) {
          const cls = seen
            ? (flashRed ? 'star active-red' : 'star active-blue')
            : (blinkWhite ? 'star active-evade' : 'star dim');
          html += `<span class="${cls}">★</span>`;
        } else {
          html += '<span class="star">★</span>';
        }
      }
      elStars.innerHTML = html;
    }

    if (elEvadeWrap && elEvadeFill) {
      const showEvade = stars > 0 && !seen;
      elEvadeWrap.classList.toggle('hidden', !showEvade);
      if (showEvade) elEvadeFill.style.width = `${police.getEvasionProgress() * 100}%`;
    }

    if (elBustWrap && elBustFill) {
      const bp = police.getBustProgress();
      elBustWrap.classList.toggle('hidden', bp <= 0.02);
      if (bp > 0.02) elBustFill.style.width = `${bp * 100}%`;
    }

    if (elSpeedWrap) {
      const inVeh = !!player.vehicle;
      elSpeedWrap.classList.toggle('hidden', !inVeh);
      if (inVeh) {
        const kmh = Math.round(Math.abs(player.vehicle.speed) * 3.8);
        if (elSpeedNum) elSpeedNum.textContent = String(kmh).padStart(3, '0');
        if (elNitroFill) elNitroFill.style.width = `${player.vehicle.nitro}%`;
        if (elVehName) elVehName.textContent = player.vehicle.spec.koName;
      }
    }

    if (district.zh !== lastDistrict) {
      lastDistrict = district.zh;
      toastTimer = 3.2;
      if (elDistrict) {
        elDistrict.innerHTML = `<span class="zh">${district.zh}</span><span class="ko">${district.ko}</span>`;
        elDistrict.classList.add('show');
      }
    }
    if (toastTimer > 0) {
      toastTimer -= dt;
      if (toastTimer <= 0 && elDistrict) elDistrict.classList.remove('show');
    }

    const canArmory = !player.vehicle && !!nearArmory;
    const canEnter = !player.vehicle && !canArmory && !!nearbyVehicle;
    if (elBtnEnter) {
      elBtnEnter.classList.toggle('highlight', canEnter || canArmory);
      elBtnEnter.textContent = canArmory
        ? '상점'
        : canEnter
        ? (nearbyVehicle.driverType === 'civilian' || nearbyVehicle.driverType === 'police' ? '탈취' : '탑승')
        : '탑승';
    }
    if (elPrompt) {
      elPrompt.classList.toggle('hidden', !canEnter && !canArmory);
      if (canArmory) {
        elPrompt.textContent = '[F] 賽博軍火 · 흑시장 무기 상점 열기';
      } else if (canEnter) {
        const act = nearbyVehicle.driverType === 'civilian' || nearbyVehicle.driverType === 'police' ? '차량 탈취' : '탑승';
        elPrompt.textContent = `[F] ${nearbyVehicle.spec.koName} ${act}`;
      }
    }

    if (elFps) elFps.textContent = `${Math.round(fps)} FPS`;

    updateSpeechBubbles(camera, peds);
    drawMinimap(time, player, vehicles, police, missionObj, rogues);
  }

  function showNotification(text) {
    if (!elDistrict) return;
    toastTimer = 2.8;
    elDistrict.innerHTML = `<span class="ko" style="font-size:14.5px">${text}</span>`;
    elDistrict.classList.add('show');
  }

  return { update, showNotification, flashHitmarker };
}
