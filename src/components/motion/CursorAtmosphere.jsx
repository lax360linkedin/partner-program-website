import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotionPreference } from '../../hooks/useEnvironment';

/**
 * Bespoke Minimalist Cursor-Following Mini Bot Companion (EVE × Leica Industrial Design).
 * - Replaces strictly the circular cursor halo; native OS cursor stays 100% visible & functional.
 * - Sits subtly offset from the cursor tip so it never obscures clicked links, text, or forms.
 * - Features velocity-based banking rotation, smooth levitation float, directional eye tracking,
 *   centered natural blinking, and context-aware reactions on links/buttons, images, and inputs.
 * - Automatically disabled on mobile, tablets, touch devices, and prefers-reduced-motion.
 */
export function CursorAtmosphere() {
  const reduced = useReducedMotionPreference();
  const [finePointer, setFinePointer] = useState(false);

  const botWrapRef = useRef(null);
  const botFloatRef = useRef(null);
  const eyeLeftRef = useRef(null);
  const eyeRightRef = useRef(null);
  const eyeHappyRef = useRef(null);
  const eyeFocusRef = useRef(null);
  const antennaDotRef = useRef(null);
  const wingLeftRef = useRef(null);
  const wingRightRef = useRef(null);
  const thrustRef = useRef(null);
  const trailCanvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced || !finePointer) return;

    const wrap = botWrapRef.current;
    const floater = botFloatRef.current;
    const canvas = trailCanvasRef.current;
    if (!wrap || !floater || !canvas) return;
    const ctx = canvas.getContext('2d');

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const mouse = { x: -200, y: -200, active: false };
    const bot = {
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      rot: 0,
      scale: 1,
      mode: 'idle', // 'idle' | 'interactive' | 'media' | 'input'
      eyeX: 0,
      eyeY: 0,
    };

    const trail = [];
    let nextBlink = performance.now() + 2500 + Math.random() * 2200;
    let blinkUntil = 0;

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      const t = e.target;
      if (t) {
        if (t.closest('input, textarea, select')) {
          bot.mode = 'input';
        } else if (t.closest('a, button, [role="button"], label')) {
          bot.mode = 'interactive';
        } else if (t.closest('img, picture, figure')) {
          bot.mode = 'media';
        } else {
          bot.mode = 'idle';
        }
      }
    };

    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    let raf = 0;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start) * 0.001;

      // Subtle bottom-right offset so the bot accompanies without covering the cursor tip
      const targetX = mouse.x + 28;
      const targetY = mouse.y + 24;

      if (bot.x < -100 && mouse.active) {
        bot.x = targetX;
        bot.y = targetY;
      }

      const dx = targetX - bot.x;
      const dy = targetY - bot.y;

      // Smooth spring follow physics
      bot.vx += (dx * 0.11 - bot.vx) * 0.24;
      bot.vy += (dy * 0.11 - bot.vy) * 0.24;
      bot.x += bot.vx;
      bot.y += bot.vy;

      // Natural aerodynamic banking tilt based on velocity + context lean
      const modeLean = bot.mode === 'media' ? -10 : bot.mode === 'interactive' ? 6 : 0;
      const targetRot = Math.max(-18, Math.min(18, bot.vx * 1.45 + modeLean));
      bot.rot += (targetRot - bot.rot) * 0.12;

      const targetScale =
        bot.mode === 'interactive' ? 1.12 : bot.mode === 'media' ? 1.07 : bot.mode === 'input' ? 0.94 : 1.0;
      bot.scale += (targetScale - bot.scale) * 0.14;

      // Gentle levitation float bob
      const bobAmp = bot.mode === 'interactive' ? 4.2 : 2.8;
      const bobSpeed = bot.mode === 'interactive' ? 4.4 : 2.5;
      const bobY = Math.sin(t * bobSpeed) * bobAmp;

      // Directional eye gaze tracking toward cursor
      const gazeDx = mouse.x - bot.x;
      const gazeDy = mouse.y - bot.y;
      const gazeLen = Math.max(1, Math.hypot(gazeDx, gazeDy));
      const targetEyeX = (gazeDx / gazeLen) * 2.2;
      const targetEyeY = (gazeDy / gazeLen) * 1.3;
      bot.eyeX += (targetEyeX - bot.eyeX) * 0.18;
      bot.eyeY += (targetEyeY - bot.eyeY) * 0.18;

      // Natural randomized blink timing
      if (now >= nextBlink) {
        blinkUntil = now + 140;
        nextBlink = now + 2800 + Math.random() * 2800;
      }
      const isBlinking = now < blinkUntil;

      wrap.style.opacity = mouse.active ? '1' : '0';
      wrap.style.transform = `translate3d(${bot.x}px, ${bot.y}px, 0) translate(-50%, -50%)`;
      floater.style.transform = `translate3d(0, ${bobY}px, 0) rotate(${bot.rot}deg) scale(${bot.scale})`;

      const showHappy = bot.mode === 'interactive';
      const showFocus = bot.mode === 'input';
      const showNormal = !showHappy && !showFocus;

      if (eyeLeftRef.current && eyeRightRef.current) {
        const eyeScaleY = isBlinking ? 0.12 : bot.mode === 'media' ? 1.26 : 1;
        eyeLeftRef.current.style.opacity = showNormal ? '1' : '0';
        eyeRightRef.current.style.opacity = showNormal ? '1' : '0';
        eyeLeftRef.current.setAttribute(
          'transform',
          `translate(${(19.5 + bot.eyeX).toFixed(2)}, ${(22.5 + bot.eyeY).toFixed(2)}) scale(1, ${eyeScaleY.toFixed(2)}) translate(-19.5, -22.5)`
        );
        eyeRightRef.current.setAttribute(
          'transform',
          `translate(${(28.5 + bot.eyeX).toFixed(2)}, ${(22.5 + bot.eyeY).toFixed(2)}) scale(1, ${eyeScaleY.toFixed(2)}) translate(-28.5, -22.5)`
        );
        const eyeColor = bot.mode === 'media' ? '#7FE2CE' : '#EED49B';
        eyeLeftRef.current.setAttribute('fill', eyeColor);
        eyeRightRef.current.setAttribute('fill', eyeColor);
      }

      if (eyeHappyRef.current) {
        eyeHappyRef.current.style.opacity = showHappy && !isBlinking ? '1' : '0';
        eyeHappyRef.current.setAttribute(
          'transform',
          `translate(${(bot.eyeX * 0.5).toFixed(2)}, ${(bot.eyeY * 0.4).toFixed(2)})`
        );
      }

      if (eyeFocusRef.current) {
        eyeFocusRef.current.style.opacity = showFocus ? '1' : '0';
      }

      if (antennaDotRef.current) {
        const pulse = 0.72 + Math.sin(t * (showHappy ? 8 : 3.2)) * 0.28;
        antennaDotRef.current.setAttribute('opacity', String(pulse));
        antennaDotRef.current.setAttribute(
          'fill',
          showHappy ? '#63E2C6' : bot.mode === 'media' ? '#8CB4F0' : '#D4B475'
        );
      }

      if (wingLeftRef.current && wingRightRef.current) {
        const finY = Math.sin(t * 3.1 + 0.6) * 0.9;
        wingLeftRef.current.setAttribute('transform', `translate(0, ${finY.toFixed(2)})`);
        wingRightRef.current.setAttribute('transform', `translate(0, ${(-finY).toFixed(2)})`);
      }

      if (thrustRef.current) {
        const thScale = 0.85 + Math.sin(t * 6.5) * 0.15 + Math.min(0.3, Math.hypot(bot.vx, bot.vy) * 0.02);
        thrustRef.current.setAttribute(
          'transform',
          `translate(24, 41) scale(${thScale.toFixed(2)}, 1) translate(-24, -41)`
        );
        thrustRef.current.setAttribute('opacity', String(showHappy ? 0.85 : 0.52));
      }

      // Delicate fading silk ribbon trail underneath the thruster
      if (mouse.active && Math.hypot(bot.vx, bot.vy) > 0.6) {
        trail.push({ x: bot.x, y: bot.y + 16 + bobY, life: 1 });
        if (trail.length > 13) trail.shift();
      }
      ctx.clearRect(0, 0, w, h);
      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          curr.life -= 0.085;
          if (curr.life <= 0) continue;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(212, 180, 117, ${Math.max(0, curr.life * 0.25)})`;
          ctx.lineWidth = Math.max(0.6, curr.life * 2.2);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [reduced, finePointer]);

  if (reduced || !finePointer) return null;

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-[95]" aria-hidden="true">
      <canvas ref={trailCanvasRef} className="absolute inset-0 h-full w-full" />

      {/* Compact Bespoke Floating Mini Bot (~40x46px) */}
      <div
        ref={botWrapRef}
        className="absolute left-0 top-0 transition-opacity duration-200 will-change-transform"
        style={{ opacity: 0 }}
      >
        <div
          ref={botFloatRef}
          className="drop-shadow-[0_8px_16px_rgba(7,13,27,0.42)] will-change-transform"
        >
          <svg
            width="40"
            height="46"
            viewBox="0 0 48 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="laxBotShell" x1="10" y1="8" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#EFE9DC" />
                <stop offset="100%" stopColor="#C9BEA7" />
              </linearGradient>
              <linearGradient id="laxBotVisor" x1="13" y1="15" x2="35" y2="29" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#14223F" />
                <stop offset="100%" stopColor="#070D1B" />
              </linearGradient>
              <linearGradient id="laxBotGold" x1="10" y1="20" x2="38" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EBD6A3" />
                <stop offset="50%" stopColor="#C49A4E" />
                <stop offset="100%" stopColor="#F0DCAD" />
              </linearGradient>
              <radialGradient id="laxBotThrust" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F0D8A0" stopOpacity="0.85" />
                <stop offset="60%" stopColor="#C49A4E" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#C49A4E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Underside hover thruster glow */}
            <ellipse ref={thrustRef} cx="24" cy="41" rx="10" ry="3.6" fill="url(#laxBotThrust)" />

            {/* Sleek top micro-antenna */}
            <line x1="24" y1="11" x2="24" y2="5.5" stroke="url(#laxBotGold)" strokeWidth="1.5" strokeLinecap="round" />
            <circle ref={antennaDotRef} cx="24" cy="4.4" r="2.1" fill="#D4B475" />

            {/* Articulated floating side ear-fins */}
            <rect ref={wingLeftRef} x="5.5" y="19" width="3.6" height="9.5" rx="1.8" fill="url(#laxBotGold)" />
            <rect ref={wingRightRef} x="38.9" y="19" width="3.6" height="9.5" rx="1.8" fill="url(#laxBotGold)" />

            {/* Aerodynamic pearl-ivory main chassis */}
            <path
              d="M24 10.5C33.4 10.5 38.8 15.6 38.8 23.4C38.8 31.1 33.8 36.8 24 36.8C14.2 36.8 9.2 31.1 9.2 23.4C9.2 15.6 14.6 10.5 24 10.5Z"
              fill="url(#laxBotShell)"
              stroke="url(#laxBotGold)"
              strokeWidth="1.25"
            />

            {/* Subtle champagne chin collar */}
            <path
              d="M15.8 33.6C18.2 35.1 21 35.8 24 35.8C27 35.8 29.8 35.1 32.2 33.6"
              stroke="#C49A4E"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Deep obsidian curved glass visor */}
            <rect
              x="12.5"
              y="16.2"
              width="23"
              height="12.6"
              rx="6.3"
              fill="url(#laxBotVisor)"
              stroke="#2C3E66"
              strokeWidth="0.7"
            />

            {/* Glass visor diagonal specular glint */}
            <path
              d="M16.5 18.2H22.5L19.5 26.8H16.2C14.9 25.1 14.7 20.4 16.5 18.2Z"
              fill="#FFFFFF"
              opacity="0.09"
            />

            {/* Normal & Media expressive directional eyes (centered SVG transform math) */}
            <g ref={eyeLeftRef}>
              <rect x="17.8" y="20.1" width="3.4" height="4.8" rx="1.7" />
            </g>
            <g ref={eyeRightRef}>
              <rect x="26.8" y="20.1" width="3.4" height="4.8" rx="1.7" />
            </g>

            {/* Interactive link/button happy crescent eyes */}
            <g ref={eyeHappyRef} style={{ opacity: 0, transition: 'opacity 140ms ease' }}>
              <path d="M16.9 23.4C17.8 20.9 21.0 20.9 21.9 23.4" stroke="#63E2C6" strokeWidth="2.1" strokeLinecap="round" />
              <path d="M26.1 23.4C27.0 20.9 30.2 20.9 31.1 23.4" stroke="#63E2C6" strokeWidth="2.1" strokeLinecap="round" />
            </g>

            {/* Input / text focused amber visor bars */}
            <g ref={eyeFocusRef} style={{ opacity: 0, transition: 'opacity 140ms ease' }}>
              <rect x="16.8" y="21.7" width="5.2" height="1.8" rx="0.9" fill="#E5CFA0" />
              <rect x="26" y="21.7" width="5.2" height="1.8" rx="0.9" fill="#E5CFA0" />
            </g>

            {/* Detached levitating champagne stabilizer bar */}
            <path
              d="M19.5 38.4H28.5"
              stroke="url(#laxBotGold)"
              strokeWidth="2.1"
              strokeLinecap="round"
              opacity="0.88"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
