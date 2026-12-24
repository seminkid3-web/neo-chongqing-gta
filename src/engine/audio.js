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

  const RADIO_STATIONS = [
    '신충칭 신스웨이브 FM',
    '구룡 다크 트랩 FM',
    '양자 인더스트리얼 FM',
    '라디오 OFF',
  ];
  let stationIdx = 0;

  const PENTATONIC = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 523.25];
  const BASS_SEQ = [73.42, 73.42, 87.31, 73.42, 98.0, 87.31, 65.41, 73.42];
  const TRAP_BASS = [55.0, 55.0, 0, 65.41, 55.0, 49.0, 0, 58.27];
  const ACID_SEQ = [110, 110, 164.81, 110, 130.81, 110, 146.83, 196.0];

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
    const intervalMs = stationIdx === 2 ? 210 : stationIdx === 1 ? 240 : 260;
    radioTimer = setInterval(() => {
      if (!ctx || !radioOn || stationIdx === 3 || muted || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const step = radioStep % 8;

      if (stationIdx === 0) {
        // Station 0: Neo-Chongqing Pentatonic Synthwave
        const bassOsc = ctx.createOscillator();
        const bassGain = ctx.createGain();
        const bassF = ctx.createBiquadFilter();
        bassOsc.type = 'sawtooth';
        bassOsc.frequency.value = BASS_SEQ[step];
        bassF.type = 'lowpass';
        bassF.frequency.setValueAtTime(520, now);
        bassF.frequency.exponentialRampToValueAtTime(140, now + 0.22);
        bassGain.gain.setValueAtTime(0.085, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        bassOsc.connect(bassF); bassF.connect(bassGain); bassGain.connect(masterGain);
        bassOsc.start(now); bassOsc.stop(now + 0.25);

        if (radioStep % 2 === 0 || Math.random() < 0.45) {
          const leadOsc = ctx.createOscillator();
          const leadGain = ctx.createGain();
          leadOsc.type = 'triangle';
          leadOsc.frequency.value = PENTATONIC[(radioStep * 3) % PENTATONIC.length];
          leadGain.gain.setValueAtTime(0.042, now);
          leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
          leadOsc.connect(leadGain); leadGain.connect(masterGain);
          leadOsc.start(now); leadOsc.stop(now + 0.36);
        }
      } else if (stationIdx === 1) {
        // Station 1: Kowloon Dark Trap (808 sub glide + crisp hi-hat ticks)
        const f = TRAP_BASS[step];
        if (f > 0) {
          const sub = ctx.createOscillator();
          const sg = ctx.createGain();
          sub.type = 'sine';
          sub.frequency.setValueAtTime(f * 1.35, now);
          sub.frequency.exponentialRampToValueAtTime(f, now + 0.08);
          sg.gain.setValueAtTime(0.14, now);
          sg.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
          sub.connect(sg); sg.connect(masterGain);
          sub.start(now); sub.stop(now + 0.36);
        }
        if (sharedNoiseBuf && (step % 2 === 1 || Math.random() < 0.35)) {
          const hh = ctx.createBufferSource();
          hh.buffer = sharedNoiseBuf;
          const hf = ctx.createBiquadFilter();
          hf.type = 'highpass'; hf.frequency.value = 6800;
          const hg = ctx.createGain();
          hg.gain.setValueAtTime(0.032, now);
          hg.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
          hh.connect(hf); hf.connect(hg); hg.connect(masterGain);
          hh.start(now, Math.random(), 0.05);
        }
      } else if (stationIdx === 2) {
        // Station 2: Quantum Industrial (4-on-the-floor kick + acid square line)
        if (step % 2 === 0) {
          const kick = ctx.createOscillator();
          const kg = ctx.createGain();
          kick.type = 'sine';
          kick.frequency.setValueAtTime(140, now);
          kick.frequency.exponentialRampToValueAtTime(42, now + 0.11);
          kg.gain.setValueAtTime(0.14, now);
          kg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
          kick.connect(kg); kg.connect(masterGain);
          kick.start(now); kick.stop(now + 0.15);
        }
        const acid = ctx.createOscillator();
        const af = ctx.createBiquadFilter();
        const ag = ctx.createGain();
        acid.type = 'square';
        acid.frequency.value = ACID_SEQ[step];
        af.type = 'lowpass';
        af.Q.value = 6;
        af.frequency.setValueAtTime(step % 3 === 0 ? 1200 : 620, now);
        af.frequency.exponentialRampToValueAtTime(180, now + 0.17);
        ag.gain.setValueAtTime(0.042, now);
        ag.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        acid.connect(af); af.connect(ag); ag.connect(masterGain);
        acid.start(now); acid.stop(now + 0.2);
      }
      radioStep++;
    }, intervalMs);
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
    if (weaponId === 'railgun') {
      // Sci-fi electromagnetic coil snap + crisp highpass crack
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.26);
      og.gain.setValueAtTime(0.45, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(og); og.connect(masterGain);
      osc.start(now); osc.stop(now + 0.3);

      const nSrc = ctx.createBufferSource();
      nSrc.buffer = sharedNoiseBuf;
      const nFlt = ctx.createBiquadFilter();
      nFlt.type = 'highpass';
      nFlt.frequency.setValueAtTime(2100, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.32, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      nSrc.connect(nFlt); nFlt.connect(ng); ng.connect(masterGain);
      nSrc.start(now, Math.random(), 0.16);
      return;
    }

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

  function playHeadshot() {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    // Visor-shatter high-frequency crack transient
    if (sharedNoiseBuf) {
      const nSrc = ctx.createBufferSource();
      nSrc.buffer = sharedNoiseBuf;
      const nf = ctx.createBiquadFilter();
      nf.type = 'highpass'; nf.frequency.value = 3200;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.32, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
      nSrc.connect(nf); nf.connect(ng); ng.connect(masterGain);
      nSrc.start(now, Math.random(), 0.055);
    }
    // Crisp metallic double chime
    for (const [off, f1, f2] of [[0, 2350, 1780], [0.042, 2080, 1380]]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f1, now + off);
      osc.frequency.exponentialRampToValueAtTime(f2, now + off + 0.055);
      g.gain.setValueAtTime(0.26, now + off);
      g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.07);
      osc.connect(g); g.connect(masterGain);
      osc.start(now + off); osc.stop(now + off + 0.075);
    }
  }

  function playOverdrive(entering = true) {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = 1800;
    osc.frequency.setValueAtTime(entering ? 240 : 760, now);
    osc.frequency.exponentialRampToValueAtTime(entering ? 920 : 180, now + 0.28);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    osc.connect(flt); flt.connect(g); g.connect(masterGain);
    osc.start(now); osc.stop(now + 0.36);
  }

  function playFanfare(isSuccess = true) {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    const notes = isSuccess ? [523.25, 659.25, 783.99, 1046.5] : [220, 164.8];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = isSuccess ? 'triangle' : 'sawtooth';
      const t = now + i * (isSuccess ? 0.085 : 0.18);
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(isSuccess ? 0.16 : 0.13, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (isSuccess ? 0.38 : 0.42));
      osc.connect(g); g.connect(masterGain);
      osc.start(t); osc.stop(t + 0.45);
    });
  }

  function playMelee(hit = false, isFinisher = false) {
    if (!ctx || muted || !sharedNoiseBuf) return;
    const now = ctx.currentTime;
    // Fast air whoosh
    const src = ctx.createBufferSource();
    src.buffer = sharedNoiseBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(hit ? 680 : (isFinisher ? 920 : 1180), now);
    flt.frequency.exponentialRampToValueAtTime(200, now + (isFinisher ? 0.2 : 0.14));
    const g = ctx.createGain();
    g.gain.setValueAtTime(hit ? 0.46 : 0.19, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (isFinisher ? 0.22 : 0.15));
    src.connect(flt); flt.connect(g); g.connect(masterGain);
    src.start(now, Math.random() * 1.2, 0.24);

    if (hit) {
      // Mid-high impact crack
      const cSrc = ctx.createBufferSource();
      cSrc.buffer = sharedNoiseBuf;
      const cf = ctx.createBiquadFilter();
      cf.type = 'bandpass'; cf.frequency.value = 1550; cf.Q.value = 1.2;
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(isFinisher ? 0.42 : 0.3, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      cSrc.connect(cf); cf.connect(cg); cg.connect(masterGain);
      cSrc.start(now, Math.random(), 0.052);

      // Heavy chest sub-thud
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.13);
      og.gain.setValueAtTime(isFinisher ? 0.56 : 0.48, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(og); og.connect(masterGain);
      osc.start(now); osc.stop(now + 0.16);

      if (isFinisher) {
        // Finisher deep sub-boom + electric snap
        const boom = ctx.createOscillator();
        const bg = ctx.createGain();
        boom.type = 'triangle';
        boom.frequency.setValueAtTime(115, now);
        boom.frequency.exponentialRampToValueAtTime(25, now + 0.24);
        bg.gain.setValueAtTime(0.55, now);
        bg.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        boom.connect(bg); bg.connect(masterGain);
        boom.start(now); boom.stop(now + 0.28);

        const snap = ctx.createOscillator();
        const sg = ctx.createGain();
        snap.type = 'sawtooth';
        snap.frequency.setValueAtTime(1900, now);
        snap.frequency.exponentialRampToValueAtTime(420, now + 0.075);
        sg.gain.setValueAtTime(0.18, now);
        sg.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        snap.connect(sg); sg.connect(masterGain);
        snap.start(now); snap.stop(now + 0.09);
      }
    }
  }

  function playHitmarker(kill = false, isCrit = false) {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    // Layered flesh/kevlar thump beneath crisp hitmarker click
    const thump = ctx.createOscillator();
    const tg = ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(kill ? 250 : 230, now);
    thump.frequency.exponentialRampToValueAtTime(kill ? 52 : 72, now + (kill ? 0.09 : 0.048));
    tg.gain.setValueAtTime(kill ? 0.34 : 0.22, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + (kill ? 0.1 : 0.052));
    thump.connect(tg); tg.connect(masterGain);
    thump.start(now); thump.stop(now + 0.11);

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(kill ? 1480 : (isCrit ? 2280 : 1950), now);
    osc.frequency.exponentialRampToValueAtTime(kill ? 680 : 1150, now + 0.055);
    g.gain.setValueAtTime(kill ? 0.26 : 0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.062);
    osc.connect(g); g.connect(masterGain);
    osc.start(now); osc.stop(now + 0.068);

    if (kill) {
      // Kill-confirm secondary chime
      const kc = ctx.createOscillator();
      const kcg = ctx.createGain();
      kc.type = 'sine';
      kc.frequency.setValueAtTime(1180, now + 0.05);
      kc.frequency.exponentialRampToValueAtTime(1620, now + 0.12);
      kcg.gain.setValueAtTime(0.22, now + 0.05);
      kcg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      kc.connect(kcg); kcg.connect(masterGain);
      kc.start(now + 0.05); kc.stop(now + 0.15);
    }
  }

  function playPlayerHit(armorAbsorbed = false) {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    if (armorAbsorbed) {
      // Metallic cyber-armor deflection zip
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1680, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);
      g.gain.setValueAtTime(0.2, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(g); g.connect(masterGain);
      osc.start(now); osc.stop(now + 0.11);
    } else {
      // Heavy raw-HP chest impact thump
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.16);
      g.gain.setValueAtTime(0.45, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(g); g.connect(masterGain);
      osc.start(now); osc.stop(now + 0.2);
    }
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

  function cycleRadio() {
    stationIdx = (stationIdx + 1) % RADIO_STATIONS.length;
    radioOn = stationIdx !== 3;
    if (unlocked) startRadioLoop();
    return RADIO_STATIONS[stationIdx];
  }

  return {
    unlock,
    update,
    playCrash,
    playGunshot,
    playHeadshot,
    playOverdrive,
    playFanfare,
    playMelee,
    playHitmarker,
    playPlayerHit,
    playReload,
    playPickup,
    playExplosion,
    playHorn,
    cycleRadio,
    getRadioName: () => RADIO_STATIONS[stationIdx],
    setMuted(m) {
      muted = m;
      if (masterGain && ctx) masterGain.gain.setTargetAtTime(m ? 0 : 0.44, ctx.currentTime, 0.05);
    },
    isMuted: () => muted,
    setRadio(on) {
      radioOn = on;
      if (!on) stationIdx = 3;
      else if (stationIdx === 3) stationIdx = 0;
      if (unlocked) startRadioLoop();
    },
    isRadioOn: () => radioOn && stationIdx !== 3,
  };
}
