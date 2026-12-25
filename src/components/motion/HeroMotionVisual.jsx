import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { assetRegistry } from '../../data/assetRegistry';

const HOME_ORBITS = [
  { label: 'Referral Partner', sub: 'Network', to: '/partners/referral', x: 64, y: 8, color: '#5FD1BA' },
  { label: 'Authorized Partner', sub: 'Collaboration', to: '/partners/authorized', x: 6, y: 14, color: '#7FA9EB' },
  { label: 'IT & Software', sub: 'Web · Apps · Custom', to: '/opportunities/software-it', x: 70, y: 42, color: '#5CA0F2' },
  { label: 'Franchise', sub: 'Establishment', to: '/franchise', x: 68, y: 78, color: '#D4B475' },
  { label: 'Education', sub: 'Courses & Training', to: '/opportunities/education-training', x: 2, y: 68, color: '#5BB696' },
  { label: 'Digital Marketing', sub: 'Brand Growth', to: '/opportunities/digital-marketing', x: 32, y: 90, color: '#E0824E' },
];

/**
 * Home Page: Frameless Awwwards-Style Kinetic Portal Composition.
 * Replaces boxy mini-3D tables with layered breathing orbital rings, organic aperture
 * photography mask, subtle parallax depth, and floating interactive pathway links.
 */
export function HomeEditorialHeroVisual({ onHoverLabel }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [activeImg, setActiveImg] = useState(assetRegistry.franchiseCenter);

  const imgFor = (label) => {
    if (label === 'Authorized Partner') return assetRegistry.authorizedPartner;
    if (label === 'Referral Partner') return assetRegistry.referralPartner;
    if (label === 'IT & Software') return assetRegistry.softwareIt;
    if (label === 'Education') return assetRegistry.educationTraining;
    if (label === 'Digital Marketing') return assetRegistry.digitalMarketing;
    return assetRegistry.franchiseCenter;
  };

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ x: nx * 18, y: ny * 14 });
      }}
      onMouseLeave={() => {
        setTilt({ x: 0, y: 0 });
        setActiveImg(assetRegistry.franchiseCenter);
        if (onHoverLabel) onHoverLabel(null);
      }}
      className="relative mx-auto flex h-[370px] w-full max-w-[540px] items-center justify-center sm:h-[430px] lg:h-[460px]"
    >
      {/* Slowly rotating ultra-fine architectural compass arcs */}
      <svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 h-full w-full animate-slow-spin opacity-55"
        aria-hidden="true"
      >
        <circle cx="250" cy="250" r="228" fill="none" stroke="rgba(212,180,117,0.22)" strokeWidth="1" strokeDasharray="3 9" />
        <circle cx="250" cy="250" r="186" fill="none" stroke="rgba(252,251,248,0.16)" strokeWidth="1" />
        <path d="M250 18 L250 42 M250 458 L250 482 M18 250 L42 250 M458 250 L482 250" stroke="rgba(212,180,117,0.65)" strokeWidth="1.5" />
      </svg>

      {/* Reverse subtle inner ring */}
      <svg
        viewBox="0 0 500 500"
        className="pointer-events-none absolute inset-0 h-full w-full animate-slow-spin-reverse opacity-45"
        aria-hidden="true"
      >
        <ellipse cx="250" cy="250" rx="206" ry="156" fill="none" stroke="rgba(140,180,240,0.26)" strokeWidth="1" transform="rotate(-18 250 250)" />
        <circle cx="456" cy="250" r="4" fill="#D4B475" />
        <circle cx="44" cy="250" r="3" fill="#7FA9EB" />
      </svg>

      {/* Central Organic Masked Editorial Photography Window */}
      <motion.div
        animate={{ x: tilt.x * 0.65, y: tilt.y * 0.65 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className="relative h-[250px] w-[250px] overflow-hidden rounded-full border border-champagne-300/45 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.75)] sm:h-[296px] sm:w-[296px] lg:h-[316px] lg:w-[316px]"
      >
        <motion.img
          key={activeImg.src}
          src={activeImg.src}
          alt={activeImg.alt}
          initial={{ scale: 1.12, opacity: 0.45 }}
          animate={{ scale: 1.03, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy-950/60 via-transparent to-champagne-300/15" />
        <div className="pointer-events-none absolute bottom-6 inset-x-0 text-center">
          <span className="rounded-full border border-ivory-50/25 bg-navy-950/70 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-champagne-300 backdrop-blur-md">
            LAX360 Ecosystem
          </span>
        </div>
      </motion.div>

      {/* Floating Glass Pathway Nodes (Interactive Parallax) */}
      {HOME_ORBITS.map((node, i) => (
        <motion.div
          key={node.to}
          animate={{
            x: tilt.x * (0.28 + i * 0.08),
            y: tilt.y * (0.28 + i * 0.08) + Math.sin(i * 1.4) * 3,
          }}
          transition={{ type: 'spring', stiffness: 130, damping: 18 }}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          className="absolute z-20 hidden sm:block"
        >
          <Link
            to={node.to}
            onMouseEnter={() => {
              setActiveImg(imgFor(node.label));
              if (onHoverLabel) onHoverLabel(`${node.label} · ${node.sub}`);
            }}
            className="group flex items-center gap-2 rounded-full border border-ivory-50/22 bg-navy-950/78 px-3.5 py-2 text-ivory-50 shadow-editorial-dark backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-champagne-300/80 hover:bg-navy-900"
          >
            <span
              className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
              style={{ backgroundColor: node.color }}
              aria-hidden="true"
            />
            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em]">
              {node.label}
            </span>
            <ArrowUpRight className="h-3 w-3 text-champagne-300 opacity-65 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Living Editorial Photo Stage for Authorized, Referral, Franchise & Division Hero sections.
 * Smooth curtain unmask, subtle breathing ambient light sheen, pointer parallax depth,
 * and floating kinetic hairline telemetry tags (zero bulky wireframe/boxy 3D models!).
 */
export function EditorialHeroStage({
  image,
  accentHex = '#D4B475',
  eyebrowTag = 'Active Pathway',
  metaChips = [],
  caption = '',
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ rx: ny * -5.5, ry: nx * 6.5 });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ perspective: 1200 }}
    >
      {/* Subtle drifting chromatic halo behind image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-sm opacity-45 blur-2xl animate-pulse-slow"
        style={{ background: `radial-gradient(circle at 60% 40%, ${accentHex}66, transparent 68%)` }}
      />

      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
        animate={{
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          rotateX: tilt.rx,
          rotateY: tilt.ry,
        }}
        transition={{
          clipPath: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.7 },
          rotateX: { type: 'spring', stiffness: 140, damping: 20 },
          rotateY: { type: 'spring', stiffness: 140, damping: 20 },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative aspect-[16/11] w-full overflow-hidden rounded-sm border border-ivory-50/18 bg-black/25 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.7)]"
      >
        <motion.img
          src={image.src}
          alt={image.alt}
          initial={{ scale: 1.14 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover"
        />
        {/* Luxury diagonal glass light sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-light-sweep bg-gradient-to-tr from-transparent via-white/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
        />

        {/* Top hairline eyebrow badge */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-ivory-50/20 bg-black/45 px-3 py-1 backdrop-blur-md">
          <span
            className="h-1.5 w-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: accentHex }}
          />
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ivory-50/90">
            {eyebrowTag}
          </span>
        </div>

        {/* Bottom floating meta chips + caption */}
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {metaChips.map((chip) => (
              <span
                key={chip}
                className="rounded-sm border border-ivory-50/18 bg-black/50 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-ivory-50/90 backdrop-blur-md"
              >
                {chip}
              </span>
            ))}
          </div>
          {caption && (
            <span className="text-[9.5px] font-medium uppercase tracking-[0.14em] text-ivory-200/80">
              {caption}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
