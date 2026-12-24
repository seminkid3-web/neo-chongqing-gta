import * as THREE from 'three';

/**
 * iPhone-Optimized Procedural PBR Texture & Normal Map Generator.
 * Synthesizes Albedo, Roughness, Emissive, and tangent-space Sobel Normal maps
 * while keeping total GPU VRAM strictly lean (~16-20 MB).
 */

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true, anisotropy = 4, wrap = THREE.RepeatWrapping } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = wrap;
  tex.wrapT = wrap;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function seededRand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Converts a grayscale height canvas into a tileable tangent-space RGB normal map via Sobel filter.
 */
function heightToNormalCanvas(heightCanvas, strength = 2.2) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const hctx = heightCanvas.getContext('2d');
  const src = hctx.getImageData(0, 0, w, h).data;

  const outCanvas = makeCanvas(w, h);
  const octx = outCanvas.getContext('2d');
  const out = octx.createImageData(w, h);
  const dst = out.data;

  const sample = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t  = sample(x,     y - 1);
      const tr = sample(x + 1, y - 1);
      const l  = sample(x - 1, y);
      const r  = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b  = sample(x,     y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - tl - 2 * l - bl) * strength;
      const dy = (bl + 2 * b + br - tl - 2 * t - tr) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.hypot(dx, dy, dz);

      const idx = (y * w + x) * 4;
      dst[idx]     = Math.round(((-dx * invLen) * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round(((-dy * invLen) * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((( dz * invLen) * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  octx.putImageData(out, 0, 0);
  return outCanvas;
}

/**
 * Generates wet rain-slicked asphalt road PBR set (albedo + puddle roughness + Sobel normal).
 */
export function createRoadTextures(anisotropy = 4) {
  const size = 512;
  const rng = seededRand(2089);

  const alb = makeCanvas(size, size);
  const ctx = alb.getContext('2d');
  const hgt = makeCanvas(size, size);
  const hctx = hgt.getContext('2d');

  ctx.fillStyle = '#181c22';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#808080';
  hctx.fillRect(0, 0, size, size);

  // Fine asphalt mineral aggregate (albedo + micro height)
  for (let i = 0; i < 22000; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const sz = rng() < 0.85 ? 1 : 2;
    const v = 16 + Math.floor(rng() * 32);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(x, y, sz, sz);
    const hv = 96 + Math.floor(rng() * 68);
    hctx.fillStyle = `rgb(${hv},${hv},${hv})`;
    hctx.fillRect(x, y, sz, sz);
  }

  // Worn tire polishing tracks
  const tracks = [0.18, 0.34, 0.61, 0.77];
  for (const tx of tracks) {
    const g = ctx.createLinearGradient(size * (tx - 0.05), 0, size * (tx + 0.05), 0);
    g.addColorStop(0, 'rgba(6,8,12,0)');
    g.addColorStop(0.5, 'rgba(8,10,14,0.42)');
    g.addColorStop(1, 'rgba(6,8,12,0)');
    ctx.fillStyle = g;
    ctx.fillRect(size * (tx - 0.05), 0, size * 0.1, size);
  }

  // Subtle dark tar repair cracks
  ctx.strokeStyle = 'rgba(7, 8, 11, 0.65)';
  hctx.strokeStyle = '#383838';
  for (let c = 0; c < 6; c++) {
    let cx = rng() * size;
    let cy = rng() * size;
    ctx.lineWidth = 1.5;
    hctx.lineWidth = 2.0;
    ctx.beginPath();
    hctx.beginPath();
    ctx.moveTo(cx, cy);
    hctx.moveTo(cx, cy);
    for (let s = 0; s < 10; s++) {
      cx += (rng() - 0.5) * 44;
      cy += (rng() - 0.5) * 44;
      ctx.lineTo(cx, cy);
      hctx.lineTo(cx, cy);
    }
    ctx.stroke();
    hctx.stroke();
  }

  // Cast-iron manhole cover
  const mhX = size * 0.13;
  const mhY = size * 0.28;
  ctx.fillStyle = '#252930';
  ctx.beginPath();
  ctx.arc(mhX, mhY, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#111418';
  ctx.lineWidth = 3;
  ctx.stroke();
  hctx.fillStyle = '#404040';
  hctx.beginPath();
  hctx.arc(mhX, mhY, 18, 0, Math.PI * 2);
  hctx.fill();
  hctx.fillStyle = '#9c9c9c';
  hctx.beginPath();
  hctx.arc(mhX, mhY, 14, 0, Math.PI * 2);
  hctx.fill();

  // Slightly weathered double amber centerlines
  ctx.fillStyle = 'rgba(222, 162, 48, 0.88)';
  ctx.fillRect(size * 0.482, 0, 5, size);
  ctx.fillRect(size * 0.508, 0, 5, size);

  // Dashed lane lines
  ctx.fillStyle = 'rgba(218, 224, 232, 0.72)';
  for (let y = 14; y < size; y += 96) {
    ctx.fillRect(size * 0.255, y, 5, 48);
    ctx.fillRect(size * 0.735, y, 5, 48);
  }

  // Edge shoulder lines
  ctx.fillStyle = 'rgba(205, 214, 224, 0.65)';
  ctx.fillRect(8, 0, 6, size);
  ctx.fillRect(size - 14, 0, 6, size);

  // Worn Chinese road stencils ("慢" & "60")
  ctx.save();
  ctx.fillStyle = 'rgba(228, 210, 152, 0.44)';
  ctx.font = 'bold 52px "Noto Sans SC", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('慢', size * 0.37, size * 0.52);
  ctx.save();
  ctx.translate(size * 0.63, size * 0.52);
  ctx.rotate(Math.PI);
  ctx.fillText('60', 0, 0);
  ctx.restore();
  ctx.restore();

  // Roughness map (dark glossy puddles vs damp rough aggregate)
  const rough = makeCanvas(size, size);
  const rctx = rough.getContext('2d');
  rctx.fillStyle = 'rgb(152,152,152)'; // ~0.59 damp tarmac
  rctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4000; i++) {
    const val = Math.floor(110 + rng() * 68);
    rctx.fillStyle = `rgba(${val},${val},${val},0.22)`;
    rctx.beginPath();
    rctx.arc(rng() * size, rng() * size, 5 + rng() * 14, 0, Math.PI * 2);
    rctx.fill();
  }

  // Mirror rain puddles (roughness ~0.04) — flattened in heightmap so puddles look glassy!
  for (let i = 0; i < 20; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const rx = 34 + rng() * 76;
    const ry = 26 + rng() * 68;

    const rg = rctx.createRadialGradient(px, py, rx * 0.1, px, py, Math.max(rx, ry));
    rg.addColorStop(0, 'rgba(10,10,10,0.96)');
    rg.addColorStop(0.62, 'rgba(22,22,22,0.82)');
    rg.addColorStop(1, 'rgba(152,152,152,0)');
    rctx.save();
    rctx.translate(px, py);
    rctx.scale(1, ry / rx);
    rctx.fillStyle = rg;
    rctx.beginPath();
    rctx.arc(0, 0, rx, 0, Math.PI * 2);
    rctx.fill();
    rctx.restore();

    const hg = hctx.createRadialGradient(px, py, rx * 0.1, px, py, Math.max(rx, ry));
    hg.addColorStop(0, 'rgba(128,128,128,0.92)');
    hg.addColorStop(1, 'rgba(128,128,128,0)');
    hctx.save();
    hctx.translate(px, py);
    hctx.scale(1, ry / rx);
    hctx.fillStyle = hg;
    hctx.beginPath();
    hctx.arc(0, 0, rx, 0, Math.PI * 2);
    hctx.fill();
    hctx.restore();
  }

  const normalCanvas = heightToNormalCanvas(hgt, 2.4);

  return {
    map: finalizeTexture(alb, { anisotropy }),
    roughnessMap: finalizeTexture(rough, { srgb: false, anisotropy }),
    normalMap: finalizeTexture(normalCanvas, { srgb: false, anisotropy }),
  };
}

/**
 * Generates realistic worn intersection PBR set (NO cartoon cyan diamond).
 */
export function createIntersectionTextures(anisotropy = 4) {
  const size = 512;
  const rng = seededRand(9021);
  const alb = makeCanvas(size, size);
  const ctx = alb.getContext('2d');
  const hgt = makeCanvas(size, size);
  const hctx = hgt.getContext('2d');

  ctx.fillStyle = '#171b22';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#808080';
  hctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 18000; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const v = 16 + Math.floor(rng() * 30);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
    ctx.fillRect(x, y, 2, 2);
    const hv = 100 + Math.floor(rng() * 62);
    hctx.fillStyle = `rgb(${hv},${hv},${hv})`;
    hctx.fillRect(x, y, 2, 2);
  }

  // Worn zebra crosswalks + crisp white stop lines on all 4 sides
  const stripeCount = 11;
  const pad = 42;
  const span = size - pad * 2;
  const step = span / stripeCount;
  ctx.fillStyle = 'rgba(218, 224, 232, 0.72)';
  for (let i = 0; i < stripeCount; i++) {
    const p = pad + i * step + 4;
    const w = step * 0.52;
    ctx.fillRect(p, 16, w, 32);
    ctx.fillRect(p, size - 48, w, 32);
    ctx.fillRect(16, p, 32, w);
    ctx.fillRect(size - 48, p, 32, w);
  }
  ctx.fillStyle = 'rgba(220, 226, 235, 0.62)';
  ctx.fillRect(pad, 6, span, 4);
  ctx.fillRect(pad, size - 10, span, 4);
  ctx.fillRect(6, pad, 4, span);
  ctx.fillRect(size - 10, pad, 4, span);

  // Subtle grime tire wear in center
  const cg = ctx.createRadialGradient(size * 0.5, size * 0.5, 16, size * 0.5, size * 0.5, size * 0.45);
  cg.addColorStop(0, 'rgba(6,8,12,0.38)');
  cg.addColorStop(1, 'rgba(6,8,12,0)');
  ctx.fillStyle = cg;
  ctx.fillRect(0, 0, size, size);

  // Drainage grates at corners
  ctx.fillStyle = '#0d1015';
  for (const [gx, gy] of [[70, 70], [size - 90, 70], [70, size - 90], [size - 90, size - 90]]) {
    ctx.fillRect(gx, gy, 22, 22);
    ctx.fillStyle = '#2d343e';
    for (let s = 2; s < 20; s += 5) ctx.fillRect(gx + 2, gy + s, 18, 2);
    ctx.fillStyle = '#0d1015';
  }

  // Subtle yellow hatched anti-gridlock box lines (authentic Asian megacity intersection!)
  ctx.strokeStyle = 'rgba(218, 168, 52, 0.28)';
  ctx.lineWidth = 4;
  ctx.strokeRect(size * 0.3, size * 0.3, size * 0.4, size * 0.4);
  ctx.beginPath();
  ctx.moveTo(size * 0.3, size * 0.3);
  ctx.lineTo(size * 0.7, size * 0.7);
  ctx.moveTo(size * 0.7, size * 0.3);
  ctx.lineTo(size * 0.3, size * 0.7);
  ctx.stroke();

  const rough = makeCanvas(size, size);
  const rctx = rough.getContext('2d');
  rctx.fillStyle = 'rgb(142,142,142)';
  rctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 18; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const r = 38 + rng() * 82;
    const g = rctx.createRadialGradient(px, py, r * 0.1, px, py, r);
    g.addColorStop(0, 'rgba(10,10,10,0.95)');
    g.addColorStop(0.65, 'rgba(22,22,22,0.75)');
    g.addColorStop(1, 'rgba(142,142,142,0)');
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.arc(px, py, r, 0, Math.PI * 2);
    rctx.fill();
  }

  const normalCanvas = heightToNormalCanvas(hgt, 2.2);

  return {
    map: finalizeTexture(alb, { anisotropy }),
    roughnessMap: finalizeTexture(rough, { srgb: false, anisotropy }),
    normalMap: finalizeTexture(normalCanvas, { srgb: false, anisotropy }),
  };
}

/**
 * Generates wet slate/concrete sidewalk tiles with Sobel normal & puddle roughness.
 */
export function createSidewalkTextures(anisotropy = 4) {
  const size = 256;
  const rng = seededRand(4044);
  const alb = makeCanvas(size, size);
  const ctx = alb.getContext('2d');
  const hgt = makeCanvas(size, size);
  const hctx = hgt.getContext('2d');

  ctx.fillStyle = '#252a32';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#383838'; // Grout depth
  hctx.fillRect(0, 0, size, size);

  const tiles = 4;
  const ts = size / tiles;
  for (let gx = 0; gx < tiles; gx++) {
    for (let gy = 0; gy < tiles; gy++) {
      const shade = 38 + Math.floor(rng() * 14);
      ctx.fillStyle = `rgb(${shade},${shade + 3},${shade + 8})`;
      ctx.fillRect(gx * ts + 2, gy * ts + 2, ts - 4, ts - 4);
      hctx.fillStyle = `rgb(${155 + Math.floor(rng() * 25)},${155},${155})`;
      hctx.fillRect(gx * ts + 3, gy * ts + 3, ts - 6, ts - 6);
    }
  }
  for (let i = 0; i < 2200; i++) {
    const v = 22 + Math.floor(rng() * 34);
    ctx.fillStyle = `rgba(${v},${v},${v + 6},0.22)`;
    ctx.fillRect(rng() * size, rng() * size, 2, 2);
  }

  const rough = makeCanvas(size, size);
  const rctx = rough.getContext('2d');
  rctx.fillStyle = 'rgb(142,142,142)';
  rctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 12; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const r = 18 + rng() * 44;
    const g = rctx.createRadialGradient(px, py, 2, px, py, r);
    g.addColorStop(0, 'rgba(20,20,20,0.88)');
    g.addColorStop(1, 'rgba(142,142,142,0)');
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.arc(px, py, r, 0, Math.PI * 2);
    rctx.fill();
  }

  return {
    map: finalizeTexture(alb, { anisotropy }),
    roughnessMap: finalizeTexture(rough, { srgb: false, anisotropy }),
    normalMap: finalizeTexture(heightToNormalCanvas(hgt, 2.5), { srgb: false, anisotropy }),
  };
}

/**
 * Generates 6 realistic architectural facade PBR sets (glass curtain walls, brutalist concrete,
 * Kowloon apartments, neo-temple corporate towers) + a shared Sobel normal map.
 */
export function createBuildingFacadeSets(anisotropy = 4) {
  const configs = [
    // 0: Brutalist cool concrete residential tower
    { base: '#1d222b', trim: '#2c3442', cols: 8, rows: 16, winColors: ['#ffdfa8', '#b8e8ff', '#ffecc9', '#8fd3ff'], litChance: 0.36, style: 'grid', accent: '#39e8ff' },
    // 1: Kowloon warm tungsten high-density apartments
    { base: '#242024', trim: '#342e35', cols: 10, rows: 20, winColors: ['#ffbe6b', '#ff9452', '#fff0c8', '#a8ebff'], litChance: 0.44, style: 'kowloon', accent: '#ff426e' },
    // 2: Sleek dark-blue glass curtain-wall financial spire
    { base: '#101b29', trim: '#223852', cols: 10, rows: 22, winColors: ['#7ad9ff', '#c9f3ff', '#ffe8be', '#66b2ff'], litChance: 0.34, style: 'glass', accent: '#28d7ff' },
    // 3: Charcoal-bronze corporate neo-China tower
    { base: '#1e191a', trim: '#382b27', cols: 8, rows: 14, winColors: ['#ffd07b', '#ffebb8', '#ff795e', '#9fe7ff'], litChance: 0.34, style: 'grid', accent: '#ffc94d' },
    // 4: High-tech steel ribbed dock tower
    { base: '#171d22', trim: '#2a353e', cols: 6, rows: 12, winColors: ['#6ef7d2', '#9be2ff', '#ffe49e'], litChance: 0.28, style: 'strip', accent: '#00ffaa' },
    // 5: Dark slate entertainment megablock
    { base: '#181622', trim: '#2b2638', cols: 8, rows: 16, winColors: ['#ff88c8', '#78e8ff', '#ffdc8a', '#ffa066'], litChance: 0.38, style: 'strip', accent: '#ff47c2' },
  ];

  // Shared recessed-window normal map (saves 5 texture slots on iPhone!)
  const nh = makeCanvas(256, 512);
  const nhctx = nh.getContext('2d');
  nhctx.fillStyle = '#c8c8c8'; // Raised facade concrete/mullions
  nhctx.fillRect(0, 0, 256, 512);
  for (let r = 0; r < 16; r++) {
    for (let c = 0; c < 8; c++) {
      nhctx.fillStyle = '#505050'; // Recessed glass pane
      nhctx.fillRect(c * 32 + 4, r * 32 + 5, 24, 22);
    }
  }
  const sharedNormalMap = finalizeTexture(heightToNormalCanvas(nh, 2.8), { srgb: false, anisotropy });

  const sets = configs.map((cfg, idx) => {
    const w = 256;
    const h = 512;
    const rng = seededRand(1000 + idx * 777);

    const alb = makeCanvas(w, h);
    const actx = alb.getContext('2d');
    const emi = makeCanvas(w, h);
    const ectx = emi.getContext('2d');

    actx.fillStyle = cfg.base;
    actx.fillRect(0, 0, w, h);
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, w, h);

    // Subtle concrete panel tone variation
    const cw = w / cfg.cols;
    const ch = h / cfg.rows;
    for (let r = 0; r < cfg.rows; r++) {
      actx.fillStyle = `rgba(255,255,255,${(rng() * 0.045).toFixed(3)})`;
      actx.fillRect(0, r * ch, w, ch);
    }

    // Structural mullions & ledges
    actx.fillStyle = cfg.trim;
    for (let x = 0; x <= cfg.cols; x++) actx.fillRect(x * cw - 2, 0, 4, h);
    for (let y = 0; y <= cfg.rows; y++) actx.fillRect(0, y * ch - 2, w, 4);

    // Vertical rain weathering streaks
    for (let i = 0; i < 90; i++) {
      actx.fillStyle = 'rgba(0,0,0,0.2)';
      actx.fillRect(rng() * w, 0, 1 + rng() * 2.5, h);
    }

    // Realistic recessed windows with interior ceiling-to-floor gradient & blinds
    for (let r = 0; r < cfg.rows; r++) {
      const isMech = cfg.style !== 'kowloon' && r % 7 === 3;
      if (isMech) {
        actx.fillStyle = '#0d1118';
        actx.fillRect(0, r * ch + 2, w, ch - 4);
        // Louver vents
        actx.fillStyle = '#18202c';
        for (let lv = 4; lv < ch - 4; lv += 4) actx.fillRect(6, r * ch + lv, w - 12, 2);
        if (rng() < 0.45) {
          ectx.fillStyle = cfg.accent;
          ectx.globalAlpha = 0.65;
          ectx.fillRect(0, r * ch + ch * 0.48, w, 2);
          ectx.globalAlpha = 1;
        }
        continue;
      }

      const rowBoost = rng() < 0.16 ? 0.22 : 0;
      for (let c = 0; c < cfg.cols; c++) {
        const px = c * cw + 4;
        const py = r * ch + 5;
        const pw = cw - 8;
        const ph = ch - 10;

        // Unlit reflective window sky tint
        actx.fillStyle = cfg.style === 'glass' ? '#172c44' : '#0f141d';
        actx.fillRect(px, py, pw, ph);
        // Diagonal subtle sky sheen on glass towers
        if (cfg.style === 'glass') {
          actx.fillStyle = 'rgba(130, 195, 255, 0.08)';
          actx.fillRect(px, py, pw, ph * 0.42);
        }

        if (rng() < cfg.litChance + rowBoost) {
          const col = cfg.winColors[Math.floor(rng() * cfg.winColors.length)];
          const dim = 0.35 + rng() * 0.6;
          // Interior lighting gradient (bright ceiling, darker floor)
          const ig = ectx.createLinearGradient(px, py, px, py + ph);
          ig.addColorStop(0, col);
          ig.addColorStop(1, '#12151a');

          ectx.save();
          ectx.globalAlpha = dim;
          ectx.fillStyle = ig;
          if (cfg.style === 'strip') {
            ectx.fillRect(px, py + ph * 0.22, pw, ph * 0.54);
          } else {
            ectx.fillRect(px + 1, py + 1, pw - 2, ph - 2);
          }
          // Vertical curtain / office pillar silhouette
          ectx.fillStyle = '#05070a';
          ectx.globalAlpha = 0.45 + rng() * 0.25;
          if (rng() < 0.55) {
            ectx.fillRect(px + 1, py + 1, pw * (0.28 + rng() * 0.3), ph - 2);
          }
          if (rng() < 0.35) {
            // Venetian blind half drawn
            ectx.fillRect(px + 1, py + 1, pw - 2, ph * 0.42);
          }
          ectx.restore();

          actx.save();
          actx.globalAlpha = 0.22;
          actx.fillStyle = col;
          actx.fillRect(px, py, pw, ph);
          actx.restore();
        }
      }
    }

    // Kowloon exterior AC compressor boxes
    if (cfg.style === 'kowloon') {
      actx.fillStyle = '#0d1016';
      for (let i = 0; i < 48; i++) {
        const ax = Math.floor(rng() * cfg.cols) * cw + 2;
        const ay = Math.floor(rng() * cfg.rows) * ch + ch - 7;
        actx.fillRect(ax, ay, 7, 5);
      }
    }

    return {
      map: finalizeTexture(alb, { anisotropy }),
      emissiveMap: finalizeTexture(emi, { anisotropy }),
      normalMap: sharedNormalMap,
      accent: cfg.accent,
    };
  });

  return sets;
}

/**
 * Ground-floor realistic cyber-China storefront texture (ramen shop, 24h convenience, pharmacy, shutters).
 */
export function createStorefrontTextures(anisotropy = 4) {
  const w = 512;
  const h = 256;
  const alb = makeCanvas(w, h);
  const actx = alb.getContext('2d');
  const emi = makeCanvas(w, h);
  const ectx = emi.getContext('2d');
  const hgt = makeCanvas(w, h);
  const hctx = hgt.getContext('2d');

  actx.fillStyle = '#151920';
  actx.fillRect(0, 0, w, h);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, w, h);
  hctx.fillStyle = '#c8c8c8';
  hctx.fillRect(0, 0, w, h);

  const shops = [
    { x: 10, w: 152, sign: '便利24時 · MART', sBg: '#0b222e', sFg: '#42f2ff', glow: '#ffdfaa' },
    { x: 178, w: 156, sign: '重慶小麵 · NOODLE', sBg: '#2b0d12', sFg: '#ff5268', glow: '#ffb86b' },
    { x: 350, w: 152, sign: '賽博藥局 · MED', sBg: '#09241d', sFg: '#42ffa8', glow: '#a8f8ff' },
  ];

  for (const sh of shops) {
    // Illuminated fascia signboard
    actx.fillStyle = sh.sBg;
    actx.fillRect(sh.x, 38, sh.w, 46);
    ectx.fillStyle = sh.sBg;
    ectx.fillRect(sh.x, 38, sh.w, 46);
    ectx.strokeStyle = sh.sFg;
    ectx.lineWidth = 3;
    ectx.strokeRect(sh.x + 2, 40, sh.w - 4, 42);
    ectx.fillStyle = sh.sFg;
    ectx.font = 'bold 17px "Noto Sans SC", "PingFang SC", sans-serif';
    ectx.textAlign = 'center';
    ectx.textBaseline = 'middle';
    ectx.fillText(sh.sign, sh.x + sh.w * 0.5, 61);
    actx.fillStyle = sh.sFg;
    actx.font = 'bold 17px "Noto Sans SC", "PingFang SC", sans-serif';
    actx.textAlign = 'center';
    actx.textBaseline = 'middle';
    actx.fillText(sh.sign, sh.x + sh.w * 0.5, 61);

    // Warm recessed shop window interior
    const wg = ectx.createLinearGradient(sh.x, 96, sh.x, 238);
    wg.addColorStop(0, sh.glow);
    wg.addColorStop(0.55, '#2b221a');
    wg.addColorStop(1, '#080a0f');
    ectx.fillStyle = wg;
    ectx.fillRect(sh.x + 8, 96, sh.w - 16, 146);

    actx.fillStyle = '#202630';
    actx.fillRect(sh.x + 8, 96, sh.w - 16, 146);
    actx.fillStyle = '#0c1016';
    actx.fillRect(sh.x + sh.w * 0.5 - 2, 96, 4, 146);
    // Display silhouettes
    ectx.fillStyle = 'rgba(0,0,0,0.6)';
    ectx.fillRect(sh.x + 18, 178, 36, 64);
    ectx.fillRect(sh.x + sh.w - 58, 170, 42, 72);

    // Recessed window depth in normal map
    hctx.fillStyle = '#404040';
    hctx.fillRect(sh.x + 8, 96, sh.w - 16, 146);
  }

  return {
    map: finalizeTexture(alb, { anisotropy }),
    emissiveMap: finalizeTexture(ectx.canvas, { anisotropy }),
    normalMap: finalizeTexture(heightToNormalCanvas(hgt, 2.2), { srgb: false, anisotropy }),
  };
}

/**
 * Crisp lean cyberpunk Chinese neon signage textures (256x96 & 96x256 for low iPhone VRAM).
 */
export function createNeonSignTextures(anisotropy = 4) {
  const specs = [
    { text: '新重慶 2089', sub: 'NEO-CHONGQING', bg: '#090e1c', fg: '#39f3ff', border: '#ff2e63', vertical: false },
    { text: '九龍夜市', sub: 'NIGHT MARKET', bg: '#1e0610', fg: '#ff4275', border: '#ffd166', vertical: false },
    { text: '龍騰科技', sub: 'DRAGON CORP', bg: '#061922', fg: '#00ffaa', border: '#00d9ff', vertical: false },
    { text: '賽博改裝', sub: 'RESPRAY · REPAIR', bg: '#051f18', fg: '#38ff9c', border: '#00e5ff', vertical: false },
    { text: '未來汽車', sub: 'FUTURE MOTORS', bg: '#150a22', fg: '#ffdf4d', border: '#ff47c2', vertical: false },
    { text: '量子銀行', sub: 'QUANTUM BANK', bg: '#061024', fg: '#5cc8ff', border: '#ffc845', vertical: false },
    { text: '天眼監控', sub: 'SKYEYE SECURITY', bg: '#1e0909', fg: '#ff5252', border: '#ff9d2e', vertical: false },
    { text: '電玩帝國', sub: 'ARCADE EMPIRE', bg: '#130824', fg: '#ff47c2', border: '#39f3ff', vertical: false },
    { text: '霓虹城', sub: 'NEON', bg: '#1b0618', fg: '#ff42b0', border: '#39f3ff', vertical: true },
    { text: '夜龍茶樓', sub: 'TEA', bg: '#1e1006', fg: '#ffc43d', border: '#ff3b5c', vertical: true },
    { text: '拉麵24時', sub: 'RAMEN', bg: '#20070c', fg: '#ff595e', border: '#ffd166', vertical: true },
    { text: '公安總局', sub: 'PD', bg: '#061026', fg: '#38b6ff', border: '#ff3b3b', vertical: true },
    { text: '數據港灣', sub: 'DATA', bg: '#061d1c', fg: '#2effc7', border: '#38d9ff', vertical: true },
    { text: '全息影院', sub: 'HOLO', bg: '#110722', fg: '#d670ff', border: '#ff4d94', vertical: true },
    { text: '出租車行', sub: 'TAXI', bg: '#201806', fg: '#ffe04d', border: '#00e5ff', vertical: true },
    { text: '醫藥義體', sub: 'MED', bg: '#07181f', fg: '#52ffea', border: '#ff4265', vertical: true },
  ];

  const horizontal = [];
  const vertical = [];

  for (const s of specs) {
    const w = s.vertical ? 96 : 256;
    const h = s.vertical ? 256 : 96;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');

    ctx.fillStyle = s.bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = s.border;
    ctx.lineWidth = s.vertical ? 5 : 6;
    ctx.shadowColor = s.border;
    ctx.shadowBlur = 10;
    ctx.strokeRect(5, 5, w - 10, h - 10);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = s.fg;
    ctx.shadowColor = s.fg;
    ctx.shadowBlur = 12;

    if (s.vertical) {
      const chars = Array.from(s.text);
      const step = (h - 62) / Math.max(chars.length, 1);
      ctx.font = '900 38px "Noto Sans SC", "PingFang SC", sans-serif';
      chars.forEach((ch, idx) => ctx.fillText(ch, w * 0.5, 36 + step * (idx + 0.5)));
      ctx.font = 'bold 14px monospace';
      ctx.fillStyle = s.border;
      ctx.shadowBlur = 6;
      ctx.fillText(s.sub, w * 0.5, h - 22);
    } else {
      ctx.font = '900 34px "Noto Sans SC", "PingFang SC", sans-serif';
      ctx.fillText(s.text, w * 0.5, h * 0.42);
      ctx.font = 'bold 14px "Segoe UI", system-ui, monospace';
      ctx.fillStyle = s.border;
      ctx.shadowBlur = 6;
      ctx.fillText(s.sub, w * 0.5, h * 0.78);
    }

    const tex = finalizeTexture(c, { anisotropy, wrap: THREE.ClampToEdgeWrapping });
    const entry = { tex, fg: s.fg, border: s.border, label: s.text };
    if (s.vertical) vertical.push(entry);
    else horizontal.push(entry);
  }

  return { horizontal, vertical };
}

/**
 * Generates authentic Chinese license plate textures (Chongqing 渝A).
 */
export function createPlateTexture(text = '渝A·88888', bgHex = '#0c4396', fgHex = '#ffffff') {
  const c = makeCanvas(128, 40);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 128, 40);
  ctx.strokeStyle = fgHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, 124, 36);
  ctx.fillStyle = fgHex;
  ctx.font = 'bold 21px "Noto Sans SC", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 21);
  return finalizeTexture(c, { anisotropy: 2, wrap: THREE.ClampToEdgeWrapping });
}

/**
 * Generates soft radial glow, smoke puff, and headlight cone sprites.
 */
export function createEffectSprites() {
  const gc = makeCanvas(128, 128);
  const gctx = gc.getContext('2d');
  const g = gctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.24, 'rgba(255,255,255,0.62)');
  g.addColorStop(0.58, 'rgba(255,255,255,0.14)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  gctx.fillStyle = g;
  gctx.fillRect(0, 0, 128, 128);

  const sc = makeCanvas(128, 128);
  const sctx = sc.getContext('2d');
  const sg = sctx.createRadialGradient(64, 64, 6, 64, 64, 58);
  sg.addColorStop(0, 'rgba(225,232,244,0.78)');
  sg.addColorStop(0.52, 'rgba(175,186,204,0.36)');
  sg.addColorStop(1, 'rgba(140,150,170,0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 128, 128);

  const lc = makeCanvas(128, 256);
  const lctx = lc.getContext('2d');
  const lg = lctx.createRadialGradient(64, 224, 4, 64, 128, 145);
  lg.addColorStop(0, 'rgba(235,248,255,0.92)');
  lg.addColorStop(0.32, 'rgba(195,232,255,0.36)');
  lg.addColorStop(0.75, 'rgba(130,198,255,0.06)');
  lg.addColorStop(1, 'rgba(100,180,255,0)');
  lctx.fillStyle = lg;
  lctx.beginPath();
  lctx.moveTo(46, 252);
  lctx.lineTo(0, 10);
  lctx.lineTo(128, 10);
  lctx.lineTo(82, 252);
  lctx.closePath();
  lctx.fill();

  // Razor-sharp ballistic star flare (4 long cardinal + 4 diagonal tapered spikes)
  const fc = makeCanvas(128, 128);
  const fctx = fc.getContext('2d');
  fctx.save();
  fctx.translate(64, 64);
  const drawSpike = (angle, len, width, alpha) => {
    fctx.save();
    fctx.rotate(angle);
    const sg2 = fctx.createLinearGradient(0, 0, len, 0);
    sg2.addColorStop(0, `rgba(255,255,245,${alpha})`);
    sg2.addColorStop(0.35, `rgba(255,235,180,${alpha * 0.65})`);
    sg2.addColorStop(1, 'rgba(255,190,90,0)');
    fctx.fillStyle = sg2;
    fctx.beginPath();
    fctx.moveTo(0, -width);
    fctx.lineTo(len, 0);
    fctx.lineTo(0, width);
    fctx.lineTo(-len * 0.12, 0);
    fctx.closePath();
    fctx.fill();
    fctx.restore();
  };
  for (let i = 0; i < 4; i++) drawSpike(i * Math.PI * 0.5, 62, 7.5, 1.0);
  for (let i = 0; i < 4; i++) drawSpike(i * Math.PI * 0.5 + Math.PI * 0.25, 42, 4.5, 0.85);
  const fgCore = fctx.createRadialGradient(0, 0, 1, 0, 0, 24);
  fgCore.addColorStop(0, 'rgba(255,255,255,1)');
  fgCore.addColorStop(0.45, 'rgba(255,242,190,0.82)');
  fgCore.addColorStop(1, 'rgba(255,190,90,0)');
  fctx.fillStyle = fgCore;
  fctx.beginPath();
  fctx.arc(0, 0, 24, 0, Math.PI * 2);
  fctx.fill();
  fctx.restore();

  // Deterministic organic arterial splatter burst (central core + 18 directional droplets/streaks)
  const spc = makeCanvas(128, 128);
  const spctx = spc.getContext('2d');
  const sRng = seededRand(8921);
  spctx.fillStyle = 'rgba(255,255,255,0.96)';
  spctx.beginPath();
  spctx.arc(64, 64, 17, 0, Math.PI * 2);
  spctx.fill();
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + (sRng() - 0.5) * 0.28;
    const dist = 16 + sRng() * 38;
    const r = 2.6 + sRng() * 6.2;
    const dx = 64 + Math.cos(a) * dist;
    const dy = 64 + Math.sin(a) * dist;
    spctx.save();
    spctx.translate(dx, dy);
    spctx.rotate(a);
    spctx.globalAlpha = 0.72 + sRng() * 0.28;
    spctx.beginPath();
    spctx.ellipse(0, 0, r * (1.2 + sRng() * 0.9), r * 0.65, 0, 0, Math.PI * 2);
    spctx.fill();
    spctx.restore();
  }
  spctx.globalAlpha = 0.9;
  for (let i = 0; i < 7; i++) {
    const a = sRng() * Math.PI * 2;
    const len = 24 + sRng() * 34;
    spctx.strokeStyle = 'rgba(255,255,255,0.85)';
    spctx.lineWidth = 2.2 + sRng() * 3.0;
    spctx.lineCap = 'round';
    spctx.beginPath();
    spctx.moveTo(64 + Math.cos(a) * 8, 64 + Math.sin(a) * 8);
    spctx.lineTo(64 + Math.cos(a) * len, 64 + Math.sin(a) * len);
    spctx.stroke();
  }

  // Tire skidmark streak (dual ribbed tread with feathered ends)
  const skc = makeCanvas(64, 64);
  const skctx = skc.getContext('2d');
  const skg = skctx.createLinearGradient(0, 0, 0, 64);
  skg.addColorStop(0, 'rgba(10,12,16,0)');
  skg.addColorStop(0.2, 'rgba(10,12,16,0.72)');
  skg.addColorStop(0.8, 'rgba(10,12,16,0.72)');
  skg.addColorStop(1, 'rgba(10,12,16,0)');
  skctx.fillStyle = skg;
  skctx.fillRect(10, 0, 17, 64);
  skctx.fillRect(37, 0, 17, 64);
  skctx.fillStyle = 'rgba(0,0,0,0.45)';
  skctx.fillRect(14, 4, 9, 56);
  skctx.fillRect(41, 4, 9, 56);

  // Charred radial explosion scorch crater
  const scc = makeCanvas(128, 128);
  const scctx = scc.getContext('2d');
  const scg = scctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  scg.addColorStop(0, 'rgba(6,6,8,0.94)');
  scg.addColorStop(0.45, 'rgba(18,15,14,0.72)');
  scg.addColorStop(0.75, 'rgba(32,26,22,0.28)');
  scg.addColorStop(1, 'rgba(0,0,0,0)');
  scctx.fillStyle = scg;
  scctx.fillRect(0, 0, 128, 128);
  const scRng = seededRand(4412);
  scctx.fillStyle = 'rgba(12,10,10,0.5)';
  for (let i = 0; i < 16; i++) {
    const a = scRng() * Math.PI * 2;
    const d = 18 + scRng() * 34;
    scctx.beginPath();
    scctx.ellipse(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 10 + scRng() * 8, 4 + scRng() * 3, a, 0, Math.PI * 2);
    scctx.fill();
  }

  // Dark glossy arterial blood pool
  const bpc = makeCanvas(128, 128);
  const bpctx = bpc.getContext('2d');
  const bpRng = seededRand(9903);
  const bpg = bpctx.createRadialGradient(64, 64, 4, 64, 64, 48);
  bpg.addColorStop(0, 'rgba(120,4,18,0.92)');
  bpg.addColorStop(0.65, 'rgba(85,2,14,0.78)');
  bpg.addColorStop(1, 'rgba(50,0,8,0)');
  bpctx.fillStyle = bpg;
  bpctx.beginPath();
  bpctx.arc(64, 64, 46, 0, Math.PI * 2);
  bpctx.fill();
  bpctx.fillStyle = 'rgba(98,3,16,0.72)';
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + bpRng() * 0.4;
    const d = 22 + bpRng() * 24;
    bpctx.beginPath();
    bpctx.ellipse(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 9 + bpRng() * 9, 6 + bpRng() * 6, a, 0, Math.PI * 2);
    bpctx.fill();
  }

  // Bullet impact crater with faint hot ember ring
  const bhc = makeCanvas(64, 64);
  const bhctx = bhc.getContext('2d');
  const bhg = bhctx.createRadialGradient(32, 32, 2, 32, 32, 24);
  bhg.addColorStop(0, 'rgba(5,5,7,0.96)');
  bhg.addColorStop(0.28, 'rgba(20,18,16,0.85)');
  bhg.addColorStop(0.45, 'rgba(255,140,60,0.42)');
  bhg.addColorStop(0.7, 'rgba(40,36,32,0.22)');
  bhg.addColorStop(1, 'rgba(0,0,0,0)');
  bhctx.fillStyle = bhg;
  bhctx.beginPath();
  bhctx.arc(32, 32, 26, 0, Math.PI * 2);
  bhctx.fill();

  return {
    glow: finalizeTexture(gc, { wrap: THREE.ClampToEdgeWrapping }),
    smoke: finalizeTexture(sc, { wrap: THREE.ClampToEdgeWrapping }),
    lightCone: finalizeTexture(lc, { wrap: THREE.ClampToEdgeWrapping }),
    starFlash: finalizeTexture(fc, { wrap: THREE.ClampToEdgeWrapping }),
    splatter: finalizeTexture(spc, { wrap: THREE.ClampToEdgeWrapping }),
    skid: finalizeTexture(skc, { wrap: THREE.ClampToEdgeWrapping }),
    scorch: finalizeTexture(scc, { wrap: THREE.ClampToEdgeWrapping }),
    bloodPool: finalizeTexture(bpc, { wrap: THREE.ClampToEdgeWrapping }),
    bulletHole: finalizeTexture(bhc, { wrap: THREE.ClampToEdgeWrapping }),
  };
}
