/**
 * Multi-Layered Procedural Web Audio Engine for Neo-Chongqing 2089.
 * Synthesizes punchy layered Pistol / SMG / Shotgun gunfire (bandpass noise crack + sub thump),
 * melee whoosh & punch impact, crisp hitmarker tick, reload click-clack, pickup chimes,
 * engine RPM, sirens, explosions, rain, and Cyberpunk-China pentatonic synthwave radio!
 */
export function createAudioEngine() {
  let ctx = null;
  let unlocked = false;
  let muted = false;
  let radioOn = true;

  let masterGain = null;
  let sharedNoiseBuf = null;
  let engineOsc1 = null;
  let engineOsc2 = null;
  let engineFilter = null;
  let engineGain = null;

  let sirenOsc = null;
  let sirenGain = null;

  let rainGain = null;
  let radioTimer = null;
  let radioStep = 0;

  const PENTATONIC = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 523.25];
  const BASS_SEQ = [73.42, 73.42, 87.31, 73.42, 98.0, 87.31, 65.41, 73.42];

  function createNoiseBuffer(audioCtx) {
    const len = audioCtx.sampleRate * 2;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function unlock() {
    if (unlocked) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();

      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.44;
      masterGain.connect(ctx.destination);

      sharedNoiseBuf = createNoiseBuffer(ctx);

      engineFilter = ctx.createBiquadFilter();
      engineFilter.type = 'lowpass';
      engineFilter.frequency.value = 320;
      engineGain = ctx.createGain();
      engineGain.gain.value = 0;

      engineOsc1 = ctx.createOscillator();
      engineOsc1.type = 'sawtooth';
      engineOsc1.frequency.value = 60;
      engineOsc2 = ctx.createOscillator();
      engineOsc2.type = 'triangle';
      engineOsc2.frequency.value = 120;

      engineOsc1.connect(engineFilter);
      engineOsc2.connect(engineFilter);
      engineFilter.connect(engineGain);
      engineGain.connect(masterGain);
      engineOsc1.start();
      engineOsc2.start();

      sirenOsc = ctx.createOscillator();
      sirenOsc.type = 'triangle';
      sirenOsc.frequency.value = 640;
      sirenGain = ctx.createGain();
      sirenGain.gain.value = 0;
      sirenOsc.connect(sirenGain);
      sirenGain.connect(masterGain);
      sirenOsc.start();

      const rainSrc = ctx.createBufferSource();
      rainSrc.buffer = sharedNoiseBuf;
      rainSrc.loop = true;
      const rainFilter = ctx.createBiquadFilter();
      rainFilter.type = 'bandpass';
      rainFilter.frequency.value = 1350;
      rainFilter.Q.value = 0.65;
      rainGain = ctx.createGain();
      rainGain.gain.value = 0.07;
      rainSrc.connect(rainFilter);
      rainFilter.connect(rainGain);
      rainGain.connect(masterGain);
      rainSrc.start();

      startRadioLoop();
      unlocked = true;
    } catch {
      // Audio unavailable
    }
  }

  function startRadioLoop() {
    if (radioTimer) clearInterval(radioTimer);
    radioTimer = setInterval(() => {
      if (!ctx || !radioOn || muted || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      const bassF = ctx.createBiquadFilter();
      bassOsc.type = 'sawtooth';
      bassOsc.frequency.value = BASS_SEQ[radioStep % BASS_SEQ.length];
      bassF.type = 'lowpass';
      bassF.frequency.setValueAtTime(520, now);
      bassF.frequency.exponentialRampToValueAtTime(140, now + 0.22);
      bassGain.gain.setValueAtTime(0.09, now);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      bassOsc.connect(bassF);
      bassF.connect(bassGain);
      bassGain.connect(masterGain);
      bassOsc.start(now);
      bassOsc.stop(now + 0.25);

      if (radioStep % 2 === 0 || Math.random() < 0.45) {
        const leadOsc = ctx.createOscillator();
        const leadGain = ctx.createGain();
        leadOsc.type = 'triangle';
        leadOsc.frequency.value = PENTATONIC[(radioStep * 3) % PENTATONIC.length];
        leadGain.gain.setValueAtTime(0.045, now);
        leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        leadOsc.connect(leadGain);
        leadGain.connect(masterGain);
        leadOsc.start(now);
        leadOsc.stop(now + 0.36);
      }
      radioStep++;
    }, 260);
  }

  function playCrash(intensity = 1) {
    if (!ctx || muted || !sharedNoiseBuf) return;
    const now = ctx.currentTime;
    const dur = 0.28;
    const src = ctx.createBufferSource();
    src.buffer = sharedNoiseBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(900, now);
    flt.frequency.exponentialRampToValueAtTime(120, now + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.min(0.45, 0.22 * intensity), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(flt); flt.connect(g); g.connect(masterGain);
    src.start(now, Math.random() * 1.2, dur + 0.02);

    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + dur);
    og.gain.setValueAtTime(Math.min(0.35, 0.16 * intensity), now);
    og.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(og); og.connect(masterGain);
    osc.start(now); osc.stop(now + dur + 0.02);
  }

  /**
   * Layered ballistic gunshot synthesis: filtered white-noise transient crack + low-end chest thump.
   */
  function playGunshot(weaponId = 'pistol') {
    if (!ctx || muted || !sharedNoiseBuf) return;
    const now = ctx.currentTime;
    const isShotgun = weaponId === 'shotgun';
    const isSmg = weaponId === 'smg';
    const dur = isShotgun ? 0.28 : isSmg ? 0.11 : 0.16;

    // Layer 1: Supersonic powder crack (filtered noise burst)
    const nSrc = ctx.createBufferSource();
    nSrc.buffer = sharedNoiseBuf;
    const nFlt = ctx.createBiquadFilter();
    nFlt.type = 'bandpass';
    nFlt.frequency.setValueAtTime(isShotgun ? 950 : isSmg ? 1900 : 1450, now);
    nFlt.frequency.exponentialRampToValueAtTime(isShotgun ? 180 : 380, now + dur);
    nFlt.Q.value = isShotgun ? 0.55 : 0.9;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(isShotgun ? 0.62 : isSmg ? 0.34 : 0.44, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    nSrc.connect(nFlt); nFlt.connect(nGain); nGain.connect(masterGain);
    nSrc.start(now, Math.random() * 1.4, dur + 0.02);

    // Layer 2: Punchy sub-bass chamber thump
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = isShotgun ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(isShotgun ? 165 : isSmg ? 240 : 200, now);
    osc.frequency.exponentialRampToValueAtTime(isShotgun ? 34 : 52, now + dur * 0.75);
    oGain.gain.setValueAtTime(isShotgun ? 0.52 : isSmg ? 0.24 : 0.34, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.8);
    osc.connect(oGain); oGain.connect(masterGain);
    osc.start(now); osc.stop(now + dur);
  }

  function playMelee(hit = false) {
    if (!ctx || muted || !sharedNoiseBuf) return;
    const now = ctx.currentTime;
    // Fast air whoosh
    const src = ctx.createBufferSource();
    src.buffer = sharedNoiseBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(hit ? 620 : 1100, now);
    flt.frequency.exponentialRampToValueAtTime(220, now + 0.14);
    const g = ctx.createGain();
    g.gain.setValueAtTime(hit ? 0.42 : 0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    src.connect(flt); flt.connect(g); g.connect(masterGain);
    src.start(now, Math.random() * 1.2, 0.16);

    if (hit) {
      // Heavy punch body thud
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.12);
      og.gain.setValueAtTime(0.45, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(og); og.connect(masterGain);
      osc.start(now); osc.stop(now + 0.14);
    }
  }

  function playHitmarker(kill = false) {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(kill ? 1480 : 1950, now);
    osc.frequency.exponentialRampToValueAtTime(kill ? 680 : 1150, now + 0.055);
    g.gain.setValueAtTime(kill ? 0.24 : 0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(g); g.connect(masterGain);
    osc.start(now); osc.stop(now + 0.065);
  }

  function playReload() {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    for (const [offset, freq] of [[0, 620], [0.16, 980]]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + offset + 0.045);
      g.gain.setValueAtTime(0.11, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.05);
      osc.connect(g); g.connect(masterGain);
      osc.start(now + offset); osc.stop(now + offset + 0.055);
    }
  }

  function playPickup() {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    for (const [offset, freq] of [[0, 587.33], [0.07, 880]]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.14, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
      osc.connect(g); g.connect(masterGain);
      osc.start(now + offset); osc.stop(now + offset + 0.15);
    }
  }

  function playExplosion() {
    if (!ctx || muted || !sharedNoiseBuf) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = sharedNoiseBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(640, now);
    flt.frequency.exponentialRampToValueAtTime(65, now + 0.72);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.55, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
    src.connect(flt); flt.connect(g); g.connect(masterGain);
    src.start(now, 0, 0.78);

    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(105, now);
    osc.frequency.exponentialRampToValueAtTime(22, now + 0.65);
    og.gain.setValueAtTime(0.38, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
    osc.connect(og); og.connect(masterGain);
    osc.start(now); osc.stop(now + 0.7);
  }

  function playHorn() {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    for (const f of [390, 492]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.11, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(g); g.connect(masterGain);
      osc.start(now); osc.stop(now + 0.3);
    }
  }

  function update(time, { inVehicle, speed, maxSpeed, boost, sirenLevel, rainOn }) {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    if (inVehicle) {
      const ratio = Math.min(1.2, Math.abs(speed) / (maxSpeed || 45));
      const freq = 52 + ratio * 155 + (boost ? 48 : 0);
      engineOsc1.frequency.setTargetAtTime(freq, now, 0.05);
      engineOsc2.frequency.setTargetAtTime(freq * 1.98, now, 0.05);
      engineFilter.frequency.setTargetAtTime(240 + ratio * 950 + (boost ? 500 : 0), now, 0.05);
      engineGain.gain.setTargetAtTime(0.075 + ratio * 0.075, now, 0.06);
    } else {
      engineGain.gain.setTargetAtTime(0, now, 0.08);
    }

    if (sirenLevel > 0.01) {
      const wail = 610 + Math.sin(time * 5.2) * 260;
      sirenOsc.frequency.setTargetAtTime(wail, now, 0.04);
      sirenGain.gain.setTargetAtTime(Math.min(0.09, sirenLevel * 0.09), now, 0.08);
    } else {
      sirenGain.gain.setTargetAtTime(0, now, 0.08);
    }

    rainGain.gain.setTargetAtTime(rainOn ? 0.065 : 0, now, 0.15);
  }

  return {
    unlock,
    update,
    playCrash,
    playGunshot,
    playMelee,
    playHitmarker,
    playReload,
    playPickup,
    playExplosion,
    playHorn,
    setMuted(m) {
      muted = m;
      if (masterGain && ctx) masterGain.gain.setTargetAtTime(m ? 0 : 0.44, ctx.currentTime, 0.05);
    },
    isMuted: () => muted,
    setRadio(on) { radioOn = on; },
    isRadioOn: () => radioOn,
  };
}
