const SAVE_KEY = 'neo_chongqing_save_v1';

export const RANKS = [
  { lv: 1, title: '길거리 해결사', xp: 0 },
  { lv: 2, title: '네온 러너', xp: 300 },
  { lv: 3, title: '구룡 집행자', xp: 750 },
  { lv: 4, title: '스카이 팬텀', xp: 1400 },
  { lv: 5, title: '홍야 그림자', xp: 2200 },
  { lv: 6, title: '양자 사냥꾼', xp: 3200 },
  { lv: 7, title: '사이버 아수라', xp: 4500 },
  { lv: 8, title: '신충칭의 전설', xp: 6200 },
];

export const CYBERWARE_COSTS = {
  kevlar: [900, 1800, 3200],
  firepower: [1100, 2200, 3800],
  overdrive: [1200, 2500], // starts at lv 1, upgrades to lv 2 & lv 3
};

/**
 * Mercenary Progression, Persistent Save (`localStorage`), Combo Multiplier,
 * Cyberware Upgrades, and Sandevistan Bullet-Time Overdrive System!
 */
export function createProgressionSystem() {
  let xp = 0;
  let upgrades = {
    kevlarLv: 0,     // 0..3 (+25 max HP/Armor per lv)
    firepowerLv: 0,  // 0..3 (+15% dmg, +12% reload speed per lv)
    overdriveLv: 1,  // 1..3 (slower drain, faster recharge)
  };
  let completedMissions = new Set();
  let savedState = null;

  // Load saved profile safely
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        savedState = parsed;
        if (typeof parsed.xp === 'number' && parsed.xp >= 0) xp = parsed.xp;
        if (parsed.upgrades) {
          upgrades.kevlarLv = Math.min(3, Math.max(0, parsed.upgrades.kevlarLv | 0));
          upgrades.firepowerLv = Math.min(3, Math.max(0, parsed.upgrades.firepowerLv | 0));
          upgrades.overdriveLv = Math.min(3, Math.max(1, (parsed.upgrades.overdriveLv | 0) || 1));
        }
        if (Array.isArray(parsed.completedMissions)) {
          completedMissions = new Set(parsed.completedMissions);
        }
      }
    }
  } catch { /* ignore storage errors */ }

  // Sandevistan Reflex Overdrive
  let overdriveEnergy = 100;
  let overdriveActive = false;

  // Style / Kill-Chain Combo
  let comboCount = 0;
  let comboTimer = 0;
  let comboLabel = '';

  function computeRank(currentXp) {
    let cur = RANKS[0];
    let next = RANKS[1];
    for (let i = 0; i < RANKS.length; i++) {
      if (currentXp >= RANKS[i].xp) {
        cur = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const progress = next ? Math.min(1, (currentXp - cur.xp) / (next.xp - cur.xp)) : 1;
    return { lv: cur.lv, title: cur.title, xp: currentXp, nextXp: next ? next.xp : cur.xp, progress };
  }

  function applyStatsToPlayer(player, hydrateSaved = false) {
    if (!player) return;
    if (hydrateSaved && savedState) {
      if (typeof savedState.cash === 'number' && savedState.cash >= 0) {
        player.cash = savedState.cash;
      }
      if (Array.isArray(savedState.ownedWeapons)) {
        for (const wid of savedState.ownedWeapons) player.ownedWeapons.add(wid);
      }
      if (typeof savedState.grenades === 'number') {
        player.grenades = Math.max(0, Math.min(player.maxGrenades || 6, savedState.grenades | 0));
      }
    }
    player.maxHp = 100 + upgrades.kevlarLv * 25;
    player.maxArmor = 100 + upgrades.kevlarLv * 25;
    player.damageMult = 1 + upgrades.firepowerLv * 0.15;
    player.reloadSpeedMult = 1 + upgrades.firepowerLv * 0.12;
    if (hydrateSaved) {
      player.hp = player.maxHp;
      player.armor = Math.min(player.maxArmor, 60 + upgrades.kevlarLv * 25);
    }
  }

  function save(player) {
    try {
      const payload = {
        xp,
        cash: player ? Math.round(player.cash) : 2500,
        ownedWeapons: player ? [...player.ownedWeapons] : ['unarmed', 'pistol', 'smg'],
        upgrades,
        completedMissions: [...completedMissions],
        grenades: player ? player.grenades : 3,
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch { /* ignore quota/private mode */ }
  }

  function resetSave(player) {
    xp = 0;
    upgrades = { kevlarLv: 0, firepowerLv: 0, overdriveLv: 1 };
    completedMissions.clear();
    savedState = null;
    overdriveEnergy = 100;
    overdriveActive = false;
    comboCount = 0;
    comboTimer = 0;
    comboLabel = '';
    try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
    if (player) {
      player.cash = 2500;
      player.ownedWeapons = new Set(['unarmed', 'pistol', 'smg']);
      player.grenades = 3;
      player.ammoInMag = { pistol: 12, smg: 32, shotgun: 6, railgun: 8 };
      player.ammoReserve = { pistol: 96, smg: 160, shotgun: 30, railgun: 32 };
      player.switchWeapon('pistol');
      applyStatsToPlayer(player, false);
      player.hp = player.maxHp;
      player.armor = 60;
    }
  }

  function toggleOverdrive(audio, hud) {
    if (overdriveActive) {
      overdriveActive = false;
      audio?.playOverdrive?.(false);
      return false;
    }
    if (overdriveEnergy < 18) {
      hud?.showNotification?.('산데비스탄 에너지가 부족합니다');
      return false;
    }
    overdriveActive = true;
    audio?.playOverdrive?.(true);
    return true;
  }

  function addOverdrive(amt) {
    overdriveEnergy = Math.min(100, Math.max(0, overdriveEnergy + amt));
  }

  function update(realDt, inVehicle = false) {
    if (comboTimer > 0) {
      comboTimer -= realDt;
      if (comboTimer <= 0) {
        comboTimer = 0;
        comboCount = 0;
        comboLabel = '';
      }
    }

    if (overdriveActive) {
      const drain = 21 / (1 + (upgrades.overdriveLv - 1) * 0.25);
      overdriveEnergy -= drain * realDt;
      if (overdriveEnergy <= 0) {
        overdriveEnergy = 0;
        overdriveActive = false;
      }
    } else {
      const regen = 8.5 + (upgrades.overdriveLv - 1) * 3.5;
      overdriveEnergy = Math.min(100, overdriveEnergy + regen * realDt);
    }

    return {
      active: overdriveActive,
      energy: overdriveEnergy,
      worldScale: overdriveActive ? (inVehicle ? 0.52 : 0.36) : 1.0,
      playerScale: overdriveActive ? 0.85 : 1.0,
    };
  }

  function award(label, baseCash, baseXp, { bumpCombo = true, player, hud, audio } = {}) {
    const prevLv = computeRank(xp).lv;
    if (bumpCombo) {
      comboCount++;
      comboTimer = 4.5;
      comboLabel = label;
    }
    const mult = bumpCombo ? Math.min(2.5, 1 + Math.max(0, comboCount - 1) * 0.2) : 1.0;
    const cashGain = Math.round(baseCash * mult);
    const xpGain = Math.round(baseXp * mult);
    if (player && cashGain > 0) player.cash += cashGain;
    xp += Math.max(0, xpGain);

    const curRank = computeRank(xp);
    if (curRank.lv > prevLv) {
      if (player) {
        player.hp = player.maxHp;
        player.armor = Math.max(player.armor, player.maxArmor);
      }
      audio?.playFanfare?.(true);
      hud?.showStamp?.('RANK UP · 등급 승급', `Lv.${curRank.lv} ${curRank.title} 달성! 체력·방탄 완충`, 'gold');
    }
    if (player) save(player);
    return { cashGain, xpGain, mult, comboCount };
  }

  function getUpgradePrice(kind) {
    if (kind === 'kevlar') return upgrades.kevlarLv < 3 ? CYBERWARE_COSTS.kevlar[upgrades.kevlarLv] : null;
    if (kind === 'firepower') return upgrades.firepowerLv < 3 ? CYBERWARE_COSTS.firepower[upgrades.firepowerLv] : null;
    if (kind === 'overdrive') return upgrades.overdriveLv < 3 ? CYBERWARE_COSTS.overdrive[upgrades.overdriveLv - 1] : null;
    return null;
  }

  function upgradeItem(kind, player, audio, hud) {
    const price = getUpgradePrice(kind);
    if (price === null) {
      hud?.showNotification?.('이미 최고 단계(MAX) 업그레이드입니다!');
      return false;
    }
    if (player.cash < price) {
      hud?.showNotification?.(`현금이 부족합니다! (필요: ¥${price.toLocaleString()})`);
      return false;
    }
    player.cash -= price;
    if (kind === 'kevlar') {
      upgrades.kevlarLv++;
      applyStatsToPlayer(player, false);
      player.hp = player.maxHp;
      player.armor = player.maxArmor;
      hud?.showNotification?.(`피하 장갑 Lv.${upgrades.kevlarLv} 장착! (최대 HP/방탄 ${player.maxHp})`);
    } else if (kind === 'firepower') {
      upgrades.firepowerLv++;
      applyStatsToPlayer(player, false);
      hud?.showNotification?.(`화력·장전 오버클럭 Lv.${upgrades.firepowerLv}! (피해 +${upgrades.firepowerLv * 15}%)`);
    } else if (kind === 'overdrive') {
      upgrades.overdriveLv++;
      overdriveEnergy = 100;
      hud?.showNotification?.(`산데비스탄 코어 Lv.${upgrades.overdriveLv} 장착! (지속·충전 강화)`);
    }
    audio?.playPickup?.();
    save(player);
    return true;
  }

  let freeUnlockAll = false;

  function grantFreeUpgrade(kind, player, hud) {
    if (kind === 'kevlar' && upgrades.kevlarLv < 3) {
      upgrades.kevlarLv++;
      applyStatsToPlayer(player, false);
      player.hp = player.maxHp;
      player.armor = player.maxArmor;
      save(player);
      hud?.showNotification?.(`마일스톤 보상: 피하 장갑 Lv.${upgrades.kevlarLv}!`);
      return true;
    }
    if (kind === 'firepower' && upgrades.firepowerLv < 3) {
      upgrades.firepowerLv++;
      applyStatsToPlayer(player, false);
      save(player);
      hud?.showNotification?.(`마일스톤 보상: 화력·장전 오버클럭 Lv.${upgrades.firepowerLv}!`);
      return true;
    }
    if (kind === 'overdrive' && upgrades.overdriveLv < 3) {
      upgrades.overdriveLv++;
      overdriveEnergy = 100;
      save(player);
      hud?.showNotification?.(`마일스톤 보상: 산데비스탄 코어 Lv.${upgrades.overdriveLv}!`);
      return true;
    }
    return false;
  }

  function getUnlockedChapterIndex(catalog) {
    if (!catalog || !catalog.length) return 0;
    let highest = -1;
    for (let i = 0; i < catalog.length; i++) {
      if (completedMissions.has(catalog[i].id)) highest = i;
    }
    return Math.min(catalog.length - 1, highest + 1);
  }

  function isMissionUnlocked(id, catalog) {
    if (freeUnlockAll || completedMissions.has(id)) return true;
    const idx = catalog ? catalog.findIndex((m) => m.id === id) : -1;
    if (idx < 0) return false;
    return idx <= getUnlockedChapterIndex(catalog);
  }

  function toggleFreeUnlock() {
    freeUnlockAll = !freeUnlockAll;
    return freeUnlockAll;
  }

  return {
    applyToPlayer: (player) => applyStatsToPlayer(player, true),
    save,
    resetSave,
    toggleOverdrive,
    addOverdrive,
    isOverdriveActive: () => overdriveActive,
    getOverdriveEnergy: () => overdriveEnergy,
    update,
    award,
    getRankInfo: () => computeRank(xp),
    getComboInfo: () => ({
      count: comboCount,
      mult: Math.min(2.5, 1 + Math.max(0, comboCount - 1) * 0.2),
      timer: comboTimer,
      maxTimer: 4.5,
      label: comboLabel,
    }),
    getUpgrades: () => ({ ...upgrades }),
    getUpgradePrice,
    upgradeItem,
    grantFreeUpgrade,
    getUnlockedChapterIndex,
    isMissionUnlocked,
    toggleFreeUnlock,
    isFreeUnlockAll: () => freeUnlockAll,
    markMissionCompleted: (id) => completedMissions.add(id),
    isMissionCompleted: (id) => completedMissions.has(id),
    getCompletedCount: () => completedMissions.size,
  };
}
