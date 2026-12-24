import * as THREE from 'three';

const _proj = new THREE.Vector3();

/**
 * Director's Cut HUD for Neo-Chongqing 2089:
 * - Rotating Radar Minimap (1.82km Chunked Megacity + Street Missions ★ + Street Events ⚡)
 * - Clean Minimalist Center-Dot Crosshair + Hitmarker
 * - Pooled World-Space NPC Speech Bubbles, Floating Damage/Bonus Popups & Enemy Micro HP Bars
 * - Boss HP Bar, Fixer Radio Comms, Combo Meter, Mission Stamp, Rank & Overdrive Bars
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
  const elOdFill = document.getElementById('od-fill');
  const elRank = document.getElementById('hud-rank');
  const elOdVig = document.getElementById('overdrive-vignette');
  const elDmgVig = document.getElementById('damage-vignette');
  const elBtnOd = document.getElementById('btn-overdrive');
  const elBtnDriveOd = document.getElementById('btn-drive-overdrive');
  const elBtnGren = document.getElementById('btn-grenade');

  const elSpeedWrap = document.getElementById('speed-cluster');
  const elSpeedNum = document.getElementById('speed-num');
  const elVehHpFill = document.getElementById('veh-hp-fill');
  const elNitroFill = document.getElementById('nitro-fill');
  const elVehName = document.getElementById('veh-name');
  const elRadioLabel = document.getElementById('radio-label');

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
  const elBossWrap = document.getElementById('boss-bar-wrap');
  const elBossName = document.getElementById('boss-name');
  const elBossFill = document.getElementById('boss-hp-fill');
  const elFixerComms = document.getElementById('fixer-comms');
  const elFixerText = document.getElementById('fixer-text');
  const elComboHud = document.getElementById('combo-hud');
  const elComboMult = document.getElementById('combo-mult');
  const elComboLabel = document.getElementById('combo-label');
  const elComboFill = document.getElementById('combo-fill');
  const elStamp = document.getElementById('mission-stamp');
  const elStampTitle = document.getElementById('stamp-title');
  const elStampSub = document.getElementById('stamp-sub');
  const elBtnRetry = document.getElementById('btn-retry-mission');

  const elNpcBar = document.getElementById('npc-interact-bar');
  const elNpcName = document.getElementById('npc-target-name');
  const elBtnNpcBuy = document.getElementById('btn-npc-buy');
  const elSpeechLayer = document.getElementById('speech-layer');
  const weaponSlotBtns = document.querySelectorAll('.w-slot');

  // Pre-allocated DOM pools (zero GC churn inside animate!)
  const speechPool = [];
  const popupPool = [];
  const popups = [];
  const enemyBarPool = [];

  if (elSpeechLayer) {
    for (let i = 0; i < 4; i++) {
      const div = document.createElement('div');
      div.className = 'speech-bubble hidden';
      elSpeechLayer.appendChild(div);
      speechPool.push(div);
    }
    for (let i = 0; i < 10; i++) {
      const div = document.createElement('div');
      div.className = 'world-popup hidden';
      elSpeechLayer.appendChild(div);
      popupPool.push(div);
      popups.push({ active: false, el: div, x: 0, y: 0, z: 0, life: 0, maxLife: 1, text: '', kind: 'hit' });
    }
    for (let i = 0; i < 6; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'enemy-hp-tag hidden';
      const fill = document.createElement('div');
      fill.className = 'enemy-hp-fill';
      wrap.appendChild(fill);
      elSpeechLayer.appendChild(wrap);
      enemyBarPool.push({ wrap, fill });
    }
  }
  let popupCursor = 0;

  const radarCanvas = document.getElementById('minimap-canvas');
  const rctx = radarCanvas ? radarCanvas.getContext('2d') : null;

  let lastDistrict = '';
  let toastTimer = 0;
  let hitmarkerTimer = 0;
  let hmScale = 1.0;
  let damageFlashTimer = 0;
  let damageArmorOnly = false;
  let fixerTimer = 0;
  let stampTimer = 0;

  function flashHitmarker(tier = 'hit') {
    if (!elHitmarker) return;
    const mode = tier === true ? 'kill' : tier === false ? 'hit' : tier;
    hitmarkerTimer = mode === 'kill' ? 0.28 : mode === 'crit' ? 0.22 : 0.14;
    hmScale = mode === 'kill' ? 1.45 : mode === 'crit' ? 1.32 : 1.18;
    elHitmarker.style.setProperty('--hm-scale', hmScale.toFixed(2));
    elHitmarker.classList.remove('hidden');
    elHitmarker.classList.toggle('kill', mode === 'kill');
    elHitmarker.classList.toggle('crit', mode === 'crit');
  }

  function flashDamage(armorOnly = false) {
    if (!elDmgVig) return;
    damageArmorOnly = !!armorOnly;
    damageFlashTimer = armorOnly ? 0.24 : 0.34;
    elDmgVig.classList.toggle('armor', damageArmorOnly);
    elDmgVig.classList.remove('hidden');
    elDmgVig.style.opacity = armorOnly ? '0.78' : '0.92';
  }

  function showFixerComms(text, duration = 4.6) {
    if (!elFixerComms || !elFixerText) return;
    elFixerText.textContent = text;
    elFixerComms.classList.remove('hidden');
    fixerTimer = duration;
  }

  function showStamp(title, sub, theme = 'gold', duration = 3.4) {
    if (!elStamp || !elStampTitle || !elStampSub) return;
    elStampTitle.textContent = title;
    elStampSub.textContent = sub;
    elStamp.classList.toggle('red', theme === 'red');
    elStamp.classList.remove('hidden');
    stampTimer = duration;
  }

  function setRadioLabel(name) {
    if (elRadioLabel) elRadioLabel.textContent = name;
  }

  function spawnWorldPopup(x, y, z, text, kind = 'hit') {
    if (!popups.length) return;
    const p = popups[popupCursor];
    popupCursor = (popupCursor + 1) % popups.length;
    p.active = true;
    p.x = x; p.y = y; p.z = z;
    p.text = text;
    p.kind = kind;
    p.life = kind === 'bonus' ? 1.15 : 0.85;
    p.maxLife = p.life;
    p.el.textContent = text;
    p.el.className = `world-popup ${kind}`;
  }

  function updateWorldOverlays(dt, camera, peds, cops, rogues) {
    if (!camera) return;
    const W = window.innerWidth;
    const H = window.innerHeight;

    // 1. Speech Bubbles
    let usedSpeech = 0;
    if (peds) {
      for (let i = 0; i < peds.length && usedSpeech < speechPool.length; i++) {
        const p = peds[i];
        if (p.knockedTimer > 0 || p.speechTimer <= 0 || !p.speechText || !p.mesh.visible) continue;
        _proj.set(p.x, 2.25, p.z);
        if (_proj.distanceToSquared(camera.position) > 36 * 36) continue;
        _proj.project(camera);
        if (_proj.z > 1) continue;
        const sx = (_proj.x * 0.5 + 0.5) * W;
        const sy = (-_proj.y * 0.5 + 0.5) * H;
        if (sx < 40 || sx > W - 40 || sy < 40 || sy > H - 40) continue;

        const el = speechPool[usedSpeech++];
        el.textContent = p.speechText;
        el.style.left = `${sx.toFixed(0)}px`;
        el.style.top = `${sy.toFixed(0)}px`;
        el.classList.remove('hidden');
        el.classList.toggle('alert', p.state === 'call_police' || p.state === 'fight' || p.state === 'flee' || p.state === 'cower');
        el.classList.toggle('vendor', p.role === 'vendor');
      }
    }
    for (let j = usedSpeech; j < speechPool.length; j++) speechPool[j].classList.add('hidden');

    // 2. Floating Damage / Headshot / Cash Bonus Popups
    for (let i = 0; i < popups.length; i++) {
      const p = popups[i];
      if (!p.active) continue;
      p.life -= dt;
      p.y += dt * 1.45;
      if (p.life <= 0) {
        p.active = false;
        p.el.classList.add('hidden');
        continue;
      }
      _proj.set(p.x, p.y, p.z).project(camera);
      if (_proj.z > 1) { p.el.classList.add('hidden'); continue; }
      const sx = (_proj.x * 0.5 + 0.5) * W;
      const sy = (-_proj.y * 0.5 + 0.5) * H;
      const age = p.maxLife - p.life;
      const pop = age < 0.15 ? 1 + (1 - age / 0.15) * (p.kind === 'crit' || p.kind === 'kill' ? 0.58 : 0.34) : 1.0;
      p.el.style.left = `${sx.toFixed(0)}px`;
      p.el.style.top = `${sy.toFixed(0)}px`;
      p.el.style.transform = `translate(-50%, -100%) scale(${pop.toFixed(2)})`;
      p.el.style.opacity = String(Math.min(1, (p.life / p.maxLife) * 1.4));
      p.el.classList.remove('hidden');
    }

    // 3. Enemy Micro HP Bars (damaged rogues/bosses & foot cops within 38m)
    let usedBars = 0;
    const renderBar = (ent) => {
      if (usedBars >= enemyBarPool.length || ent.dead || ent.isBoss) return;
      if (ent.hp >= ent.maxHp) return;
      _proj.set(ent.x, 2.35, ent.z);
      if (_proj.distanceToSquared(camera.position) > 38 * 38) return;
      _proj.project(camera);
      if (_proj.z > 1) return;
      const sx = (_proj.x * 0.5 + 0.5) * W;
      const sy = (-_proj.y * 0.5 + 0.5) * H;
      if (sx < 24 || sx > W - 24 || sy < 24 || sy > H - 24) return;
      const b = enemyBarPool[usedBars++];
      b.wrap.style.left = `${sx.toFixed(0)}px`;
      b.wrap.style.top = `${sy.toFixed(0)}px`;
      b.fill.style.width = `${Math.max(0, Math.min(100, (ent.hp / ent.maxHp) * 100))}%`;
      b.wrap.classList.remove('hidden');
    };
    if (rogues) for (let i = 0; i < rogues.length; i++) renderBar(rogues[i]);
    if (cops) for (let i = 0; i < cops.length; i++) renderBar(cops[i]);
    for (let j = usedBars; j < enemyBarPool.length; j++) enemyBarPool[j].wrap.classList.add('hidden');
  }

  function drawMinimap(time, player, vehicles, police, missionObj, rogues, streetMarkers, streetEventObj) {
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

    // Nearby roads only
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

    // Active chunk footprints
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
    const drawPin = (wx, wz, col, r = 4.2, clamp = false) => {
      let lx = (wx - px) * scale;
      let lz = (wz - pz) * scale;
      const md = Math.hypot(lx, lz);
      const maxR = cx - 9;
      if (clamp && md > maxR) { lx = (lx / md) * maxR; lz = (lz / md) * maxR; }
      else if (md > cx + 10) return;
      rctx.fillStyle = col;
      rctx.beginPath(); rctx.arc(lx, lz, r, 0, Math.PI * 2); rctx.fill();
    };

    drawPin(city.garagePos.x, city.garagePos.z, '#00ffaa', 4.5, false);
    if (city.armoryPos) drawPin(city.armoryPos.x, city.armoryPos.z, '#ffb703', 4.5, false);

    // Street mission markers when no mission is active
    if (!missionObj && streetMarkers) {
      for (const m of streetMarkers) {
        drawPin(m.startX, m.startZ, `#${m.color.toString(16).padStart(6, '0')}`, 4.0, true);
      }
    }

    // Emergent Street Event ⚡ marker
    if (streetEventObj) {
      drawPin(streetEventObj.x, streetEventObj.z, Math.sin(time * 9) > 0 ? '#00f0ff' : '#ffd166', 5.0, true);
    }

    // Civilian vehicles
    for (const v of vehicles) {
      if (v === player.vehicle || v.destroyed) continue;
      if (v.spec.isPolice && v.sirenActive) continue;
      const vx = (v.x - px) * scale;
      const vz = (v.z - pz) * scale;
      if (vx * vx + vz * vz > cx * cx * 1.4) continue;
      rctx.fillStyle = v.driverType === 'mission' ? '#ff8c42' : v.typeId === 'hypercar' ? '#00f0ff' : 'rgba(200,220,245,0.65)';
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
      drawPin(fc.x, fc.z, flashRed ? '#ff2e4c' : '#38b6ff', 3.0, false);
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
        drawPin(r.x, r.z, r.isBoss ? '#ff2e4c' : '#ff9f1c', r.isBoss ? 5.2 : 3.6, false);
      }
    }

    if (missionObj) {
      let mx = (missionObj.x - px) * scale;
      let mz = (missionObj.z - pz) * scale;
      const md = Math.hypot(mx, mz);
      const maxR = cx - 9;
      if (md > maxR) { mx = (mx / md) * maxR; mz = (mz / md) * maxR; }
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

  function update(dt, time, player, vehicles, police, nearbyVehicle, nearArmory, nearbyNpc, nearMissionTrigger, district, fps, aimLocked, missionObj, bossInfo, streetMarkers, streetEventObj, rogues, camera, peds, progression, nextMission = null, retryMissionId = null) {
    if (elCash) elCash.textContent = `¥${player.cash.toLocaleString()}`;
    if (elHpFill) elHpFill.style.width = `${Math.max(0, (player.hp / player.maxHp) * 100)}%`;
    if (elArmorFill) elArmorFill.style.width = `${Math.max(0, (player.armor / player.maxArmor) * 100)}%`;

    if (progression) {
      const rank = progression.getRankInfo();
      if (elRank) elRank.textContent = `Lv.${rank.lv} ${rank.title}`;
      const odOn = progression.isOverdriveActive();
      const odPct = progression.getOverdriveEnergy();
      if (elOdFill) elOdFill.style.width = `${odPct}%`;
      if (elOdVig) elOdVig.classList.toggle('hidden', !odOn);
      if (elBtnOd) elBtnOd.classList.toggle('toggled', odOn);
      if (elBtnDriveOd) elBtnDriveOd.classList.toggle('toggled', odOn);

      const combo = progression.getComboInfo();
      if (elComboHud) {
        const showC = combo.count >= 2 && combo.timer > 0;
        elComboHud.classList.toggle('hidden', !showC);
        if (showC) {
          if (elComboMult) elComboMult.textContent = `x${combo.mult.toFixed(1)}`;
          if (elComboLabel) elComboLabel.textContent = `${combo.label} ${combo.count}`;
          if (elComboFill) elComboFill.style.width = `${(combo.timer / combo.maxTimer) * 100}%`;
        }
      }
    }

    if (elBtnGren) elBtnGren.textContent = `폭탄 ${player.grenades ?? 0}`;
    if (elBtnRetry) elBtnRetry.classList.toggle('hidden', !retryMissionId);

    if (hitmarkerTimer > 0) {
      hitmarkerTimer -= dt;
      hmScale += (1.0 - hmScale) * Math.min(1, dt * 16);
      if (elHitmarker) elHitmarker.style.setProperty('--hm-scale', hmScale.toFixed(2));
      if (hitmarkerTimer <= 0 && elHitmarker) elHitmarker.classList.add('hidden');
    }
    if (elDmgVig) {
      if (damageFlashTimer > 0) {
        damageFlashTimer -= dt;
        const maxT = damageArmorOnly ? 0.24 : 0.34;
        elDmgVig.style.opacity = String(Math.max(0, (damageFlashTimer / maxT) * (damageArmorOnly ? 0.78 : 0.92)));
        elDmgVig.classList.toggle('armor', damageArmorOnly);
        elDmgVig.classList.remove('hidden');
      } else if (player.hp > 0 && player.hp < 28) {
        const pulse = 0.22 + Math.sin(time * 6.5) * 0.14;
        elDmgVig.classList.remove('armor');
        elDmgVig.style.opacity = pulse.toFixed(2);
        elDmgVig.classList.remove('hidden');
      } else {
        elDmgVig.classList.add('hidden');
      }
    }
    if (fixerTimer > 0) {
      fixerTimer -= dt;
      if (fixerTimer <= 0 && elFixerComms) elFixerComms.classList.add('hidden');
    }
    if (stampTimer > 0) {
      stampTimer -= dt;
      if (stampTimer <= 0 && elStamp) elStamp.classList.add('hidden');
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

    if (elNpcBar) {
      const showNpc = !player.vehicle && !!nearbyNpc;
      elNpcBar.classList.toggle('hidden', !showNpc);
      if (showNpc) {
        if (elNpcName) elNpcName.textContent = nearbyNpc.name || '신충칭 시민';
        if (elBtnNpcBuy) elBtnNpcBuy.classList.toggle('hidden', nearbyNpc.role !== 'vendor');
      }
    }

    if (elMissionBanner) {
      const px = player.vehicle ? player.vehicle.x : player.x;
      const pz = player.vehicle ? player.vehicle.z : player.z;
      const starsNow = police.getStars();
      const showEvadeGuide = !missionObj && starsNow >= 2;
      const showNextGuide = !missionObj && !streetEventObj && !showEvadeGuide && !!nextMission;
      const showBanner = !!missionObj || !!streetEventObj || showEvadeGuide || showNextGuide;
      elMissionBanner.classList.toggle('hidden', !showBanner);
      if (missionObj) {
        if (elMissionTitle) elMissionTitle.textContent = missionObj.title;
        if (elMissionDetail) elMissionDetail.textContent = `${missionObj.detail} · ${missionObj.dist}m`;
      } else if (streetEventObj) {
        if (elMissionTitle) elMissionTitle.textContent = streetEventObj.title;
        if (elMissionDetail) elMissionDetail.textContent = `남은 시간 ${streetEventObj.timer}초`;
      } else if (showEvadeGuide) {
        const gDist = Math.round(Math.hypot(city.garagePos.x - px, city.garagePos.z - pz));
        if (elMissionTitle) elMissionTitle.textContent = '수배 추격 회피';
        if (elMissionDetail) elMissionDetail.textContent = `시야 이탈 또는 개조소(賽博改裝) 진입 · ${gDist}m`;
      } else if (showNextGuide) {
        const mDist = Math.round(Math.hypot(nextMission.startX - px, nextMission.startZ - pz));
        if (elMissionTitle) elMissionTitle.textContent = `다음 메인 의뢰 · ${nextMission.ch}`;
        if (elMissionDetail) elMissionDetail.textContent = `${nextMission.title} · ${mDist}m`;
      }
    }

    if (elBossWrap) {
      elBossWrap.classList.toggle('hidden', !bossInfo);
      if (bossInfo) {
        if (elBossName) elBossName.textContent = bossInfo.name;
        if (elBossFill) elBossFill.style.width = `${Math.max(0, (bossInfo.hp / bossInfo.maxHp) * 100)}%`;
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
        if (elVehHpFill) elVehHpFill.style.width = `${Math.max(0, (player.vehicle.hp / player.vehicle.maxHp) * 100)}%`;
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
    const canMission = !player.vehicle && !canArmory && !!nearMissionTrigger;
    const canEnter = !player.vehicle && !canArmory && !canMission && !!nearbyVehicle;
    if (elBtnEnter) {
      elBtnEnter.classList.toggle('highlight', canEnter || canArmory || canMission);
      elBtnEnter.textContent = canArmory
        ? '상점'
        : canMission
        ? '의뢰'
        : canEnter
        ? (nearbyVehicle.driverType === 'civilian' || nearbyVehicle.driverType === 'police' ? '탈취' : '탑승')
        : '탑승';
    }
    if (elPrompt) {
      elPrompt.classList.toggle('hidden', !canEnter && !canArmory && !canMission);
      if (canArmory) {
        elPrompt.textContent = '[F] 賽博軍火 · 무기 & 사이버웨어 상점';
      } else if (canMission) {
        elPrompt.textContent = `[F] 의뢰 시작: ${nearMissionTrigger.ch} ${nearMissionTrigger.title}`;
      } else if (canEnter) {
        const act = nearbyVehicle.driverType === 'civilian' || nearbyVehicle.driverType === 'police' ? '차량 탈취' : '탑승';
        elPrompt.textContent = `[F] ${nearbyVehicle.spec.koName} ${act}`;
      }
    }

    if (elFps) elFps.textContent = `${Math.round(fps)} FPS`;

    updateWorldOverlays(dt, camera, peds, police.getFootCops(), rogues);
    drawMinimap(time, player, vehicles, police, missionObj, rogues, streetMarkers, streetEventObj);
  }

  function showNotification(text) {
    if (!elDistrict) return;
    toastTimer = 2.8;
    elDistrict.innerHTML = `<span class="ko" style="font-size:14.5px">${text}</span>`;
    elDistrict.classList.add('show');
  }

  return {
    update,
    showNotification,
    flashHitmarker,
    flashDamage,
    showFixerComms,
    showStamp,
    spawnWorldPopup,
    setRadioLabel,
  };
}
