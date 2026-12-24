/**
 * Mobile TPS Multi-Touch Controls + Desktop Keyboard/Mouse Bindings.
 * Key mobile upgrade: `#btn-fire` supports simultaneous HOLD-TO-AUTOFIRE + DRAG-TO-AIM
 * (PUBG Mobile / GTA Mobile standard) so players can move, aim, and spray effortlessly!
 */
export function createControls({ onAction, onCameraDrag }) {
  const keys = new Set();
  const touchState = {
    joyX: 0,
    joyY: 0,
    gas: false,
    brake: false,
    drift: false,
    boost: false,
    sprint: false,
    firing: false,
    driveFiring: false,
    steerLeft: false,
    steerRight: false,
  };

  let steerMode = 'joystick';
  let joyPointerId = null;
  let joyCenter = { x: 0, y: 0 };
  let camPointerId = null;
  let camLast = { x: 0, y: 0 };
  let mouseFireDown = false;

  const joyZone = document.getElementById('joy-zone');
  const joyBase = document.getElementById('joy-base');
  const joyKnob = document.getElementById('joy-knob');
  const steerBtns = document.getElementById('steer-buttons');
  const camZone = document.getElementById('cam-drag-zone');

  function bindHoldButton(id, field) {
    const el = document.getElementById(id);
    if (!el) return;
    let activeId = null;
    const down = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (activeId !== null) return;
      activeId = e.pointerId;
      el.setPointerCapture?.(e.pointerId);
      el.classList.add('active');
      touchState[field] = true;
    };
    const up = (e) => {
      if (e.pointerId !== activeId) return;
      activeId = null;
      el.classList.remove('active');
      touchState[field] = false;
    };
    el.addEventListener('pointerdown', down, { passive: false });
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  }

  function bindTapButton(id, actionName) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      el.classList.add('active');
      onAction(actionName);
      setTimeout(() => el.classList.remove('active'), 140);
    }, { passive: false });
  }

  // Mobile TPS Hold-to-Fire + Drag-to-Aim button!
  const btnFire = document.getElementById('btn-fire');
  if (btnFire) {
    let firePid = null;
    let fireLast = { x: 0, y: 0 };
    btnFire.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (firePid !== null) return;
      firePid = e.pointerId;
      fireLast = { x: e.clientX, y: e.clientY };
      btnFire.setPointerCapture?.(e.pointerId);
      btnFire.classList.add('active');
      touchState.firing = true;
      onAction('fire');
    }, { passive: false });
    btnFire.addEventListener('pointermove', (e) => {
      if (e.pointerId !== firePid) return;
      e.preventDefault();
      const dx = e.clientX - fireLast.x;
      const dy = e.clientY - fireLast.y;
      fireLast = { x: e.clientX, y: e.clientY };
      if (Math.abs(dx) + Math.abs(dy) > 0.4) onCameraDrag(dx, dy);
    }, { passive: false });
    const endFire = (e) => {
      if (e.pointerId !== firePid) return;
      firePid = null;
      btnFire.classList.remove('active');
      touchState.firing = false;
    };
    btnFire.addEventListener('pointerup', endFire);
    btnFire.addEventListener('pointercancel', endFire);
  }

  // Driving buttons
  bindHoldButton('btn-gas', 'gas');
  bindHoldButton('btn-brake', 'brake');
  bindHoldButton('btn-drift', 'drift');
  bindHoldButton('btn-boost', 'boost');
  bindHoldButton('btn-drive-fire', 'driveFiring');
  bindTapButton('btn-exit', 'vehicle');
  bindTapButton('btn-horn', 'horn');
  bindTapButton('btn-cam', 'camera');

  // Steer button alternative mode
  bindHoldButton('btn-steer-l', 'steerLeft');
  bindHoldButton('btn-steer-r', 'steerRight');

  // On-foot TPS combat & NPC interaction buttons
  bindHoldButton('btn-sprint', 'sprint');
  bindTapButton('btn-jump', 'jump');
  bindTapButton('btn-melee', 'melee');
  bindTapButton('btn-aim', 'toggle_ads');
  bindTapButton('btn-reload', 'reload');
  bindTapButton('btn-enter', 'interact');
  bindTapButton('btn-overdrive', 'overdrive');
  bindTapButton('btn-drive-overdrive', 'overdrive');
  bindTapButton('btn-grenade', 'grenade');
  bindTapButton('btn-dodge', 'dodge');
  bindTapButton('btn-radio', 'radio');
  bindTapButton('btn-npc-greet', 'npc:greet');
  bindTapButton('btn-npc-provoke', 'npc:provoke');
  bindTapButton('btn-npc-buy', 'npc:buy');
  bindTapButton('btn-retry-mission', 'retry_mission');

  // Virtual analog joystick
  if (joyZone && joyBase && joyKnob) {
    const maxR = 44;
    joyZone.addEventListener('pointerdown', (e) => {
      if (steerMode !== 'joystick') return;
      e.preventDefault();
      if (joyPointerId !== null) return;
      joyPointerId = e.pointerId;
      joyZone.setPointerCapture?.(e.pointerId);
      const rect = joyBase.getBoundingClientRect();
      joyCenter = { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5 };
      updateJoy(e.clientX, e.clientY, maxR);
    }, { passive: false });

    joyZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== joyPointerId) return;
      e.preventDefault();
      updateJoy(e.clientX, e.clientY, maxR);
    }, { passive: false });

    const endJoy = (e) => {
      if (e.pointerId !== joyPointerId) return;
      joyPointerId = null;
      touchState.joyX = 0;
      touchState.joyY = 0;
      joyKnob.style.transform = 'translate(0px, 0px)';
    };
    joyZone.addEventListener('pointerup', endJoy);
    joyZone.addEventListener('pointercancel', endJoy);
  }

  function updateJoy(cx, cy, maxR) {
    let dx = cx - joyCenter.x;
    let dy = cy - joyCenter.y;
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    touchState.joyX = dx / maxR;
    touchState.joyY = dy / maxR;
  }

  // Camera drag orbit zone (also supports PC right-click ADS toggle & drag aim!)
  if (camZone) {
    let downPos = { x: 0, y: 0 };
    let moved = false;
    camZone.addEventListener('contextmenu', (e) => e.preventDefault());
    camZone.addEventListener('pointerdown', (e) => {
      if (e.button === 2) {
        onAction('toggle_ads');
        return;
      }
      if (camPointerId !== null) return;
      camPointerId = e.pointerId;
      camLast = { x: e.clientX, y: e.clientY };
      downPos = { x: e.clientX, y: e.clientY };
      moved = false;
      camZone.setPointerCapture?.(e.pointerId);
    });
    camZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== camPointerId) return;
      const dx = e.clientX - camLast.x;
      const dy = e.clientY - camLast.y;
      camLast = { x: e.clientX, y: e.clientY };
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 7) moved = true;
      onCameraDrag(dx, dy);
    });
    const endCam = (e) => {
      if (e.pointerId !== camPointerId) return;
      // Quick mouse left-click without dragging fires on desktop!
      if (e.pointerType === 'mouse' && e.button === 0 && !moved) {
        onAction('fire');
      }
      camPointerId = null;
      mouseFireDown = false;
    };
    camZone.addEventListener('pointerup', endCam);
    camZone.addEventListener('pointercancel', endCam);
  }

  // Desktop keyboard bindings
  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      e.preventDefault();
    }
    const firstPress = !keys.has(code);
    keys.add(code);
    if (!firstPress) return;

    if (code === 'KeyF' || code === 'KeyE') onAction('interact');
    if (code === 'KeyC') onAction('camera');
    if (code === 'KeyH') onAction('horn');
    if (code === 'KeyJ') onAction('fire');
    if (code === 'KeyK') onAction('melee');
    if (code === 'KeyQ') onAction('toggle_ads');
    if (code === 'KeyR') onAction('reload');
    if (code === 'KeyM') onAction('missions');
    if (code === 'KeyG') onAction('npc:greet');
    if (code === 'KeyB') onAction('npc:provoke');
    if (code === 'KeyV') onAction('npc:buy');
    if (code === 'KeyT') onAction('overdrive');
    if (code === 'KeyZ') onAction('grenade');
    if (code === 'KeyX') onAction('dodge');
    if (code === 'KeyN') onAction('radio');
    if (code === 'KeyY') onAction('retry_mission');
    if (code === 'Space') onAction('jump');
    if (code === 'Digit1') onAction('weapon:unarmed');
    if (code === 'Digit2') onAction('weapon:pistol');
    if (code === 'Digit3') onAction('weapon:smg');
    if (code === 'Digit4') onAction('weapon:shotgun');
    if (code === 'Digit5') onAction('weapon:railgun');
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
  });

  function setSteerMode(mode) {
    steerMode = mode;
    if (joyBase) joyBase.style.display = mode === 'joystick' ? 'flex' : 'none';
    if (steerBtns) steerBtns.style.display = mode === 'buttons' ? 'flex' : 'none';
  }

  function setModeUI(inVehicle) {
    const drivePanel = document.getElementById('drive-controls');
    const footPanel = document.getElementById('foot-controls');
    const weaponCluster = document.getElementById('weapon-cluster');
    if (drivePanel) drivePanel.classList.toggle('hidden', !inVehicle);
    if (footPanel) footPanel.classList.toggle('hidden', inVehicle);
    if (weaponCluster) weaponCluster.classList.toggle('hidden', inVehicle);
  }

  function getVehicleInput() {
    const keyThrottle = keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0;
    const keyBrake = keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0;
    const keySteer =
      (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) -
      (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0);

    const tSteer = steerMode === 'buttons'
      ? (touchState.steerLeft ? 1 : 0) - (touchState.steerRight ? 1 : 0)
      : -touchState.joyX;

    const joyThrottle = touchState.joyY < -0.25 ? Math.min(1, (-touchState.joyY - 0.25) / 0.75) : 0;
    const joyBrake = touchState.joyY > 0.35 ? Math.min(1, (touchState.joyY - 0.35) / 0.65) : 0;

    return {
      throttle: Math.max(keyThrottle, touchState.gas ? 1 : 0, joyThrottle),
      brake: Math.max(keyBrake, touchState.brake ? 1 : 0, joyBrake),
      steer: Math.max(-1, Math.min(1, keySteer + tSteer)),
      drift: keys.has('Space') || touchState.drift,
      boost: keys.has('ShiftLeft') || keys.has('ShiftRight') || touchState.boost,
      firing: keys.has('KeyJ') || touchState.driveFiring,
    };
  }

  function getFootInput() {
    const kx =
      (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) -
      (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
    const kz =
      (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) -
      (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0);
    const tx = steerMode === 'buttons'
      ? (touchState.steerRight ? 1 : 0) - (touchState.steerLeft ? 1 : 0)
      : touchState.joyX;
    const tz = touchState.joyY;

    return {
      moveX: Math.max(-1, Math.min(1, kx + tx)),
      moveZ: Math.max(-1, Math.min(1, kz + tz)),
      sprint: keys.has('ShiftLeft') || keys.has('ShiftRight') || touchState.sprint,
      firing: keys.has('KeyJ') || touchState.firing || mouseFireDown,
    };
  }

  return {
    getVehicleInput,
    getFootInput,
    setSteerMode,
    setModeUI,
  };
}
