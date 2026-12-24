import * as THREE from 'three';

/**
 * 4-Slot Cyberpunk Weapon Catalog for Neo-Chongqing 2089.
 * Slot 0: Unarmed 3-hit melee combo
 * Slot 1: Neon Pistol (unlocked at start)
 * Slot 2: Pulse SMG (unlocked at start with reserve ammo, refill/upgrade at Armory)
 * Slot 3: Tactical Shotgun (unlocked at Armory or dropped by SWAT/bounties)
 */
export const WEAPON_LIST = ['unarmed', 'pistol', 'smg', 'shotgun', 'railgun'];

export const WEAPON_SPECS = {
  unarmed: {
    id: 'unarmed',
    koName: '맨손 격투',
    shortName: '격투',
    isGun: false,
    twoHanded: false,
    damage: 28,
    fireRate: 0.34,
    range: 2.8,
    pellets: 1,
    spread: 0,
    magSize: 0,
    reloadTime: 0,
    recoilKick: 0,
    auto: false,
    tracerColor: 0x00f0ff,
    cost: 0,
  },
  pistol: {
    id: 'pistol',
    koName: '네온 9mm 권총',
    shortName: '권총',
    isGun: true,
    twoHanded: false,
    damage: 28,
    fireRate: 0.24,
    range: 62,
    pellets: 1,
    spread: 0.012,
    magSize: 12,
    reloadTime: 1.15,
    recoilKick: 0.55,
    auto: true,
    tracerColor: 0x00f0ff,
    muzzleColor: 0x60f8ff,
    scale: 0.44,
    muzzleZ: 0.24,
    cost: 0,
  },
  smg: {
    id: 'smg',
    koName: '펄스 SMG',
    shortName: 'SMG',
    isGun: true,
    twoHanded: true,
    damage: 16,
    fireRate: 0.095,
    range: 58,
    pellets: 1,
    spread: 0.028,
    magSize: 32,
    reloadTime: 1.45,
    recoilKick: 0.34,
    auto: true,
    tracerColor: 0xffd166,
    muzzleColor: 0xffc857,
    scale: 1.02,
    muzzleZ: 0.36,
    cost: 600,
  },
  shotgun: {
    id: 'shotgun',
    koName: '전술 샷건',
    shortName: '샷건',
    isGun: true,
    twoHanded: true,
    damage: 18,
    fireRate: 0.72,
    range: 34,
    pellets: 6,
    spread: 0.072,
    magSize: 6,
    reloadTime: 1.85,
    recoilKick: 1.0,
    auto: false,
    tracerColor: 0xff5a36,
    muzzleColor: 0xff8c42,
    scale: 1.24,
    muzzleZ: 0.48,
    cost: 1000,
  },
  railgun: {
    id: 'railgun',
    koName: '양자 레일 카빈',
    shortName: '레일건',
    isGun: true,
    twoHanded: true,
    damage: 82,
    fireRate: 0.45,
    range: 96,
    pellets: 1,
    spread: 0.002,
    magSize: 8,
    reloadTime: 1.55,
    recoilKick: 0.85,
    auto: true,
    tracerColor: 0xff2e93,
    muzzleColor: 0x00f0ff,
    scale: 1.28,
    muzzleZ: 0.58,
    cost: 2800,
  },
};

const gunmetalMat = new THREE.MeshStandardMaterial({
  color: 0x1d2430,
  metalness: 0.84,
  roughness: 0.28,
});
const gripDarkMat = new THREE.MeshStandardMaterial({
  color: 0x0d1118,
  metalness: 0.35,
  roughness: 0.65,
});

/**
 * Clones a loaded CC0 3D blaster GLB, upgrades its materials to brushed tactical
 * cyber-gunmetal + neon sight rails, and attaches an exact `muzzleTip` Object3D!
 */
export function buildWeaponRig(weaponId, assets, accentHex = null) {
  const spec = WEAPON_SPECS[weaponId];
  const group = new THREE.Group();
  const slideGroup = new THREE.Group();
  const muzzleTip = new THREE.Object3D();
  group.add(slideGroup);

  if (!spec || !spec.isGun) {
    group.add(muzzleTip);
    return { group, muzzleTip, slideGroup };
  }

  const accent = accentHex ?? spec.tracerColor ?? 0x00f0ff;
  const railMat = new THREE.MeshBasicMaterial({ color: accent });
  const srcGltf = weaponId === 'railgun'
    ? (assets?.weapons?.shotgun || assets?.weapons?.smg)
    : assets?.weapons?.[weaponId];

  if (srcGltf && srcGltf.scene) {
    const model = srcGltf.scene.clone(true);
    model.scale.setScalar(spec.scale || 1.0);
    // Kenney blasters point along +Z or -Z; verify alignment via bounds and orient +Z forward
    model.rotation.y = Math.PI;
    model.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      const mn = (obj.material?.name || '').toLowerCase();
      if (mn.includes('pink') || mn.includes('purple')) {
        obj.material = railMat;
      } else if (mn.includes('dark') && !mn.includes('metal')) {
        obj.material = gripDarkMat;
      } else {
        obj.material = gunmetalMat;
      }
    });
    slideGroup.add(model);
  } else {
    // Sleek metallic fallback if GLB failed to load
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, spec.muzzleZ * 1.5), gunmetalMat);
    body.position.set(0, 0.03, spec.muzzleZ * 0.45);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.02, spec.muzzleZ * 1.2), railMat);
    rail.position.set(0, 0.095, spec.muzzleZ * 0.45);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.06), gripDarkMat);
    grip.position.set(0, -0.05, 0);
    grip.rotation.x = 0.25;
    slideGroup.add(body, rail, grip);
  }

  // Tactical holo-sight frame + tiny neon ammo-status strip on receiver
  const sightFrame = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.028, 0.012), gunmetalMat);
  sightFrame.position.set(0, 0.092, 0.06);
  const sightDot = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.014), railMat);
  sightDot.position.set(0, 0.092, 0.06);
  const ammoStrip = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.012, 0.09), railMat);
  ammoStrip.position.set(0.03, 0.055, 0.09);
  slideGroup.add(sightFrame, sightDot, ammoStrip);

  // Twin glowing cyan accelerator rails + magenta core strip for Quantum Rail Carbine
  if (weaponId === 'railgun') {
    const accelGeo = new THREE.BoxGeometry(0.018, 0.022, 0.44);
    const accelMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const leftRail = new THREE.Mesh(accelGeo, accelMat);
    leftRail.position.set(-0.028, 0.055, 0.34);
    const rightRail = new THREE.Mesh(accelGeo, accelMat);
    rightRail.position.set(0.028, 0.055, 0.34);
    const coreStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.014, 0.42),
      new THREE.MeshBasicMaterial({ color: 0xff2e93 })
    );
    coreStrip.position.set(0, 0.055, 0.34);
    slideGroup.add(leftRail, rightRail, coreStrip);
  }

  // Exact world-trackable muzzle tip + tiny glowing barrel accent
  muzzleTip.position.set(0, 0.04, spec.muzzleZ || 0.34);
  group.add(muzzleTip);

  return { group, muzzleTip, slideGroup };
}
