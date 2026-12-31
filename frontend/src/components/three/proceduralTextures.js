import * as THREE from 'three';

function makeCanvas(w = 512, h = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

/**
 * Architectural circular stone dial with brushed brass meridian & radial tick inlays.
 */
export function createOrreryDialTexture() {
  const { canvas, ctx } = makeCanvas(1024, 1024);
  const cx = 512;
  const cy = 512;

  // Deep slate stone radial base
  const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
  grad.addColorStop(0, '#1B253A');
  grad.addColorStop(0.55, '#111827');
  grad.addColorStop(1, '#090E1A');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Fine stone grain
  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    const a = Math.random() * 0.04;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Concentric brass rings
  ctx.strokeStyle = 'rgba(212, 180, 117, 0.42)';
  [120, 240, 365, 455].forEach((r, idx) => {
    ctx.lineWidth = idx === 1 || idx === 2 ? 2.5 : 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Compass radial tick marks
  ctx.strokeStyle = 'rgba(229, 207, 160, 0.3)';
  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * Math.PI * 2;
    const major = i % 6 === 0;
    const r0 = major ? 425 : 440;
    const r1 = 455;
    ctx.lineWidth = major ? 2.2 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r0, cy + Math.sin(angle) * r0);
    ctx.lineTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.stroke();
  }

  // Crosshair cardinal axes
  ctx.strokeStyle = 'rgba(212, 180, 117, 0.16)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, 57);
  ctx.lineTo(cx, 967);
  ctx.moveTo(57, cy);
  ctx.lineTo(967, cy);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Warm oak architectural wood grain texture.
 */
export function createOakWoodTexture(base = '#C7A97F', vein = '#9F7E52') {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const alpha = 0.06 + Math.sin(y * 0.09) * 0.04 + Math.random() * 0.05;
    ctx.fillStyle = vein;
    ctx.globalAlpha = Math.max(0.02, alpha);
    ctx.fillRect(0, y, 512, 1.5);
  }
  ctx.globalAlpha = 1;

  // Subtle plank seams
  ctx.strokeStyle = 'rgba(60, 42, 22, 0.18)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Precision dark PCB / architectural bus-trace baseplate texture for Software & AI scenes.
 */
export function createTechBusTexture(bg = '#0A1629', trace = '#4C8EE6') {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle grid
  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Ordered parallel data traces
  ctx.strokeStyle = trace;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    const y = 36 + i * 32;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(140 + (i % 4) * 28, y);
    ctx.lineTo(172 + (i % 4) * 28, y + (i % 2 === 0 ? 16 : -16));
    ctx.lineTo(512, y + (i % 2 === 0 ? 16 : -16));
    ctx.stroke();

    ctx.fillStyle = trace;
    ctx.beginPath();
    ctx.arc(140 + (i % 4) * 28, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Architectural editorial swatch board pattern (abstract color blocks & ruled hairlines — zero gibberish text).
 */
export function createEditorialBoardTexture(primary = '#7D2338', secondary = '#E0824E', bg = '#F5EFE6') {
  const { canvas, ctx } = makeCanvas(512, 384);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 384);

  // Subtle paper border
  ctx.strokeStyle = 'rgba(30,20,18,0.12)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 348);

  // Abstract layout composition
  ctx.fillStyle = primary;
  ctx.fillRect(42, 46, 200, 175);
  ctx.fillStyle = secondary;
  ctx.fillRect(262, 46, 208, 92);
  ctx.fillStyle = '#D4B475';
  ctx.fillRect(262, 154, 100, 67);
  ctx.fillStyle = '#2A181F';
  ctx.fillRect(374, 154, 96, 67);

  // Clean horizontal ruled placeholder bars
  ctx.fillStyle = 'rgba(42,24,31,0.18)';
  ctx.fillRect(42, 250, 180, 12);
  ctx.fillRect(42, 274, 428, 6);
  ctx.fillRect(42, 290, 380, 6);
  ctx.fillRect(42, 306, 310, 6);
  ctx.fillRect(42, 330, 120, 8);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Subtle brushed water / stone micro-roughness texture.
 */
export function createRippleRoughnessTexture() {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = '#383838';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 160; i++) {
    const cx = Math.random() * 512;
    const cy = Math.random() * 512;
    const r = 18 + Math.random() * 56;
    const g = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r);
    g.addColorStop(0, 'rgba(130,130,130,0)');
    g.addColorStop(0.5, 'rgba(155,155,155,0.16)');
    g.addColorStop(1, 'rgba(130,130,130,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}
