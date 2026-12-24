import React, { useEffect, useRef } from 'react';
import { useReducedMotionPreference } from '../../hooks/useEnvironment';

/**
 * Interactive cursor-reactive 2D Canvas visual fields with 3 distinct artistic styles:
 * - 'constellation': delicate magnetic micro-nodes & hairline filaments connecting softly near cursor
 * - 'waves': smooth silky horizontal wave ribbons bending organically around cursor Y position
 * - 'dust': warm champagne atmospheric motes swirled delicately by cursor velocity
 *
 * Graceful ambient-only motion on touch screens & zero animation when prefers-reduced-motion is on.
 */
export function InteractiveParticlesCanvas({
  mode = 'constellation',
  color = 'rgba(212, 180, 117, 0.55)',
  lineColor = 'rgba(212, 180, 117, 0.16)',
  density = 36,
  className = '',
}) {
  const canvasRef = useRef(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    if (!parent) return;

    let w = 0;
    let h = 0;
    const pointer = { x: -999, y: -999, vx: 0, vy: 0, active: false };
    let nodes = [];

    const initNodes = () => {
      nodes = Array.from({ length: density }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = parent.clientWidth;
      h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) initNodes();
    };

    const onMove = (e) => {
      const rect = parent.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (pointer.active) {
        pointer.vx = Math.max(-18, Math.min(18, nx - pointer.x));
        pointer.vy = Math.max(-18, Math.min(18, ny - pointer.y));
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = nx >= 0 && nx <= rect.width && ny >= 0 && ny <= rect.height;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    parent.addEventListener('pointermove', onMove, { passive: true });
    parent.addEventListener('pointerleave', onLeave);

    let raf = 0;
    const t0 = performance.now();

    const draw = (now) => {
      const t = (now - t0) * 0.001;
      ctx.clearRect(0, 0, w, h);

      if (mode === 'waves') {
        // Silky interactive wave ribbons bending smoothly around cursor
        const ribbonCount = 5;
        for (let r = 0; r < ribbonCount; r++) {
          ctx.beginPath();
          const baseY = (h / (ribbonCount + 1)) * (r + 1);
          for (let x = 0; x <= w; x += 24) {
            let bend = 0;
            if (pointer.active) {
              const dx = x - pointer.x;
              const influence = Math.exp(-(dx * dx) / 42000);
              bend = (pointer.y - baseY) * influence * 0.22;
            }
            const y =
              baseY +
              Math.sin(x * 0.008 + t * (0.45 + r * 0.08) + r) * (14 + r * 3) +
              bend;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = r === 2 ? color : lineColor;
          ctx.lineWidth = r === 2 ? 1.4 : 0.9;
          ctx.stroke();
        }
      } else {
        // Constellation or warm swirled Dust mode
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            const radius = mode === 'dust' ? 170 : 140;
            if (dist < radius && dist > 1) {
              const force = (1 - dist / radius) * (mode === 'dust' ? 0.55 : 0.9);
              if (mode === 'dust') {
                // Gently swirl with cursor velocity
                n.vx += (pointer.vx * 0.015 + (-dy / dist) * force * 0.14);
                n.vy += (pointer.vy * 0.015 + (dx / dist) * force * 0.14);
              } else {
                // Graceful soft repulsion
                n.vx += (dx / dist) * force * 0.18;
                n.vy += (dy / dist) * force * 0.18;
              }
            }
          }

          n.x += n.vx;
          n.y += n.vy;
          n.vx *= 0.985;
          n.vy *= 0.985;

          // Keep gentle ambient motion alive
          n.x += Math.sin(t * 0.35 + n.phase) * 0.12;
          n.y += Math.cos(t * 0.3 + n.phase) * 0.12;

          if (n.x < -10) n.x = w + 10;
          if (n.x > w + 10) n.x = -10;
          if (n.y < -10) n.y = h + 10;
          if (n.y > h + 10) n.y = -10;

          // Draw node
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.globalAlpha = n.alpha * (mode === 'dust' ? 0.55 + Math.sin(t * 1.6 + n.phase) * 0.25 : 0.8);
          ctx.fill();

          if (mode === 'constellation') {
            // Link neighboring nodes
            for (let j = i + 1; j < nodes.length; j++) {
              const m = nodes[j];
              const d = Math.hypot(n.x - m.x, n.y - m.y);
              if (d < 115) {
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(m.x, m.y);
                ctx.strokeStyle = lineColor;
                ctx.globalAlpha = (1 - d / 115) * 0.7;
                ctx.lineWidth = 0.8;
                ctx.stroke();
              }
            }
            // Delicate magnetic filament to cursor itself
            if (pointer.active) {
              const dc = Math.hypot(n.x - pointer.x, n.y - pointer.y);
              if (dc < 145) {
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(pointer.x, pointer.y);
                ctx.strokeStyle = color;
                ctx.globalAlpha = (1 - dc / 145) * 0.32;
                ctx.lineWidth = 0.9;
                ctx.stroke();
              }
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      pointer.vx *= 0.85;
      pointer.vy *= 0.85;
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      parent.removeEventListener('pointermove', onMove);
      parent.removeEventListener('pointerleave', onLeave);
    };
  }, [mode, color, lineColor, density, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
