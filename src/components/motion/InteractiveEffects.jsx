import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotionPreference } from '../../hooks/useEnvironment';

/**
 * Interactive Grid Spotlight + Click Ripple Band.
 * Reveals a subtle architectural grid & warm spotlight under the cursor,
 * and emits an expanding liquid ring when clicked on open surface space.
 */
export function CursorSpotlightSection({
  children,
  className = '',
  spotlightColor = 'rgba(212, 180, 117, 0.16)',
  gridColor = 'rgba(212, 180, 117, 0.18)',
  enableRipples = true,
  id,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotionPreference();
  const [pos, setPos] = useState({ x: 50, y: 50, px: 0, py: 0, active: false });
  const [ripples, setRipples] = useState([]);

  const handleMove = (e) => {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      px: e.clientX - rect.left,
      py: e.clientY - rect.top,
      active: true,
    });
  };

  const handleClick = (e) => {
    if (reduced || !enableRipples) return;
    // Do not distract on interactive controls
    if (e.target.closest('a, button, input, select, textarea, label')) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const idKey = Date.now() + Math.random();
    setRipples((prev) => [
      ...prev.slice(-3),
      { id: idKey, x: e.clientX - rect.left, y: e.clientY - rect.top },
    ]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== idKey));
    }, 950);
  };

  return (
    <section
      id={id}
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      onClick={handleClick}
      className={`relative overflow-hidden ${className}`}
    >
      {!reduced && (
        <>
          {/* Cursor-following warm ambient spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: pos.active ? 1 : 0,
              background: `radial-gradient(520px circle at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 68%)`,
            }}
          />
          {/* Cursor-revealed precision architectural grid mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: pos.active ? 1 : 0,
              backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
              backgroundSize: '48px 48px',
              WebkitMaskImage: `radial-gradient(280px circle at ${pos.px}px ${pos.py}px, black, transparent 78%)`,
              maskImage: `radial-gradient(280px circle at ${pos.px}px ${pos.py}px, black, transparent 78%)`,
            }}
          />
          {/* Expanding liquid ripple waves on click */}
          <AnimatePresence>
            {ripples.map((r) => (
              <motion.span
                key={r.id}
                aria-hidden="true"
                initial={{ width: 12, height: 12, opacity: 0.55 }}
                animate={{ width: 320, height: 320, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ left: r.x, top: r.y, borderColor: gridColor }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border"
              />
            ))}
          </AnimatePresence>
        </>
      )}

      <div className="relative z-10">{children}</div>
    </section>
  );
}

/**
 * Interactive Typography: subtle metallic sheen gradient sweep following cursor position,
 * plus ultra-gentle horizontal breathing micro-shift (readability stays 100% crisp!).
 */
export function InteractiveSheenHeading({ children, className = '', tone = 'dark' }) {
  const ref = useRef(null);
  const reduced = useReducedMotionPreference();
  const [shift, setShift] = useState({ x: 50, tx: 0, ty: 0, active: false });

  if (reduced) {
    return <span className={className}>{children}</span>;
  }

  const baseHex = tone === 'dark' ? '#FCFBF8' : '#070D1B';
  const glintHex = tone === 'dark' ? '#E5CFA0' : '#A67E35';

  return (
    <motion.span
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const pct = ((e.clientX - r.left) / r.width) * 100;
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setShift({ x: pct, tx: nx * 5, ty: ny * 2.5, active: true });
      }}
      onPointerLeave={() => setShift((p) => ({ ...p, tx: 0, ty: 0, active: false }))}
      animate={{ x: shift.tx, y: shift.ty }}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      style={
        shift.active
          ? {
              backgroundImage: `linear-gradient(105deg, ${baseHex} 0%, ${baseHex} ${Math.max(0, shift.x - 18)}%, ${glintHex} ${shift.x}%, ${baseHex} ${Math.min(100, shift.x + 18)}%, ${baseHex} 100%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }
          : {
              backgroundImage: 'none',
              color: baseHex,
            }
      }
      className={`inline-block transition-colors duration-200 ${className}`}
    >
      {children}
    </motion.span>
  );
}

/**
 * Interactive Multi-Layer Depth & Tilt Image Frame.
 * Subtle spring 3D tilt, opposite interior depth shift, zoom breathing, and moving glass glint.
 */
export function MagneticTiltImage({ src, alt, className = '', imgClassName = '', accentHex = '#D4B475' }) {
  const ref = useRef(null);
  const reduced = useReducedMotionPreference();
  const [state, setState] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  if (reduced) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClassName}`} />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={{ perspective: 1100 }}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setState({
          rx: ny * -6,
          ry: nx * 7,
          gx: ((e.clientX - r.left) / r.width) * 100,
          gy: ((e.clientY - r.top) / r.height) * 100,
          active: true,
        });
      }}
      onPointerLeave={() => setState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      className={`relative ${className}`}
    >
      <motion.div
        animate={{ rotateX: state.rx, rotateY: state.ry }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
        className="relative h-full w-full overflow-hidden rounded-sm will-change-transform"
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          animate={{
            scale: state.active ? 1.075 : 1.0,
            x: state.active ? state.ry * -1.4 : 0,
            y: state.active ? state.rx * 1.4 : 0,
          }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
        />
        {/* Moving cursor-following glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${state.gx}% ${state.gy}%, ${accentHex}2A, transparent 65%)`,
          }}
        />
      </motion.div>
    </div>
  );
}
