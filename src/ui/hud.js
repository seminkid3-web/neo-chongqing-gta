/**
 * GTA 6-style Korean HUD + Live Rotating Minimap Radar (with Cyber Garage, Cyber Armory,
 * Foot Police, Rogues, and Mission GPS Waypoint) + Dynamic Crosshair & Hitmarker + Weapon Readout!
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
  const weaponSlotBtns = document.querySelectorAll('.w-slot');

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

    // Roads
    rctx.fillStyle = '#1e2a3d';
    const rHalf = 11 * scale;
    const worldSpan = city.worldHalf * 2 * scale;
    for (const rc of city.roadCenters) {
      const rx = (rc - px) * scale;
      const rz = (rc - pz) * scale;
      rctx.fillRect(rx - rHalf, (-city.worldHalf - pz) * scale, rHalf * 2, worldSpan);
      rctx.fillRect((-city.worldHalf - px) * scale, rz - rHalf, worldSpan, rHalf * 2);
    }

    // Building footprints (Cyber Garage = green, Cyber Armory = amber)
    for (const b of city.buildingRects) {
      const bx = (b.minX - px) * scale;
      const bz = (b.minZ - pz) * scale;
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

    // Garage & Armory beacons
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

    // Police vehicles & vision cones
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

    // Foot police officers
    for (const fc of police.getFootCops()) {
      if (fc.dead) continue;
      const fx = (fc.x - px) * scale;
      const fz = (fc.z - pz) * scale;
      rctx.fillStyle = flashRed ? '#ff2e4c' : '#38b6ff';
      rctx.beginPath(); rctx.arc(fx, fz, 3.0, 0, Math.PI * 2); rctx.fill();
    }

    // Police drones
    for (const dr of police.getDrones()) {
      const dx = (dr.x - px) * scale;
      const dz = (dr.z - pz) * scale;
      rctx.strokeStyle = flashRed ? '#ff2e4c' : '#38b6ff';
      rctx.lineWidth = 2;
      rctx.beginPath(); rctx.arc(dx, dz, 6, 0, Math.PI * 2); rctx.stroke();
    }

    // Mission rogues (amber dots)
    if (rogues) {
      for (const r of rogues) {
        if (r.dead) continue;
        const rx = (r.x - px) * scale;
        const rz = (r.z - pz) * scale;
        rctx.fillStyle = '#ff9f1c';
        rctx.beginPath(); rctx.arc(rx, rz, 3.8, 0, Math.PI * 2); rctx.fill();
      }
    }

    // Active Mission GPS Waypoint (clamped to radar edge if far away!)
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

    // Player center arrow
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

  function update(dt, time, player, vehicles, police, nearbyVehicle, nearArmory, district, fps, aimLocked, missionObj, rogues) {
    if (elCash) elCash.textContent = `¥${player.cash.toLocaleString()}`;
    if (elHpFill) elHpFill.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
    if (elArmorFill) elArmorFill.style.width = `${Math.max(0, (player.armor / player.maxArmor) * 100)}%`;

    if (hitmarkerTimer > 0) {
      hitmarkerTimer -= dt;
      if (hitmarkerTimer <= 0 && elHitmarker) elHitmarker.classList.add('hidden');
    }

    // Dynamic TPS Crosshair
    if (elCrosshair) {
      const spec = player.getWeaponSpec();
      const showCh = !player.vehicle && (spec.isGun || player.isAds);
      elCrosshair.classList.toggle('hidden', !showCh);
      if (showCh) {
        elCrosshair.classList.toggle('locked', !!aimLocked);
        elCrosshair.classList.toggle('ads', !!player.isAds);
        const gapPx = (player.isAds ? 4 : 7) + Math.round(player.recoil * 14);
        elCrosshair.style.setProperty('--gap', `${gapPx}px`);
      }
    }

    if (elBtnAim) elBtnAim.classList.toggle('toggled', !!player.isAds);

    // Weapon & Ammo readout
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

    // Mission objective banner
    if (elMissionBanner) {
      elMissionBanner.classList.toggle('hidden', !missionObj);
      if (missionObj) {
        if (elMissionTitle) elMissionTitle.textContent = missionObj.title;
        if (elMissionDetail) elMissionDetail.textContent = missionObj.detail;
      }
    }

    // Wanted Stars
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

    // Contextual Carjack / Enter / Armory Shop prompt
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
