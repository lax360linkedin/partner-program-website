import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useReducedMotionPreference } from '../../hooks/useEnvironment';

/**
 * Ultra-thin shimmering scroll progress rail pinned cleanly along the top edge.
 */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const reduced = useReducedMotionPreference();
  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="no-print fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-champagne-500 via-champagne-300 to-brand-royal"
      style={{ scaleX }}
    />
  );
}

/**
 * Smooth editorial clip-mask headline reveal — glides up cleanly out of a hidden baseline.
 */
export function MaskedTextReveal({ children, delay = 0, className = '' }) {
  const reduced = useReducedMotionPreference();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0.001 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked vertical parallax window for editorial photography.
 * Creates tactile, heavy magazine depth as visitors scroll.
 */
export function ParallaxImage({ src, alt, className = '', imgClassName = '', offset = 28 }) {
  const ref = useRef(null);
  const reduced = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={reduced ? undefined : { y, scale: 1.09 }}
        initial={reduced ? undefined : { opacity: 0.75 }}
        whileInView={reduced ? undefined : { opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Subtle magnetic cursor pull for hero CTAs (gentle, refined, accessible).
 */
export function MagneticWrap({ children, strength = 0.18, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotionPreference();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        setPos({ x: (e.clientX - cx) * strength, y: (e.clientY - cy) * strength });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={pos}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive pointer-following warm radial light sheen card (Linear / Stripe aesthetic).
 */
export function SpotlightCard({ children, className = '', glowColor = 'rgba(212, 180, 117, 0.14)' }) {
  const ref = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setSpot({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
          active: true,
        });
      }}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Infinite silky-smooth editorial horizontal marquee ribbon (pauses gracefully on hover).
 */
export function KineticMarquee({ items = [], dark = true }) {
  const duplicated = [...items, ...items];
  return (
    <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex shrink-0 animate-marquee gap-4 pr-4 hover:[animation-play-state:paused]">
        {duplicated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className={`shrink-0 rounded-sm border px-5 py-2.5 text-sm font-medium tracking-[0.02em] transition-colors ${
              dark
                ? 'border-ivory-50/18 bg-white/[0.04] text-ivory-100 hover:border-champagne-400/55 hover:text-champagne-300'
                : 'border-navy-950/12 bg-white text-navy-950 hover:border-champagne-500'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Seamless subtle cross-fade + vertical settle transition between pages.
 */
export function PageTransition({ children, routeKey }) {
  const reduced = useReducedMotionPreference();
  if (reduced) return <>{children}</>;

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
