import React from 'react';
import { motion } from 'motion/react';
import { useReducedMotionPreference } from '../../hooks/useEnvironment';

export function SectionReveal({ children, className = '', delay = 0, y = 24 }) {
  const reduced = useReducedMotionPreference();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const modelLabelMap = {
  authorized: {
    label: 'Authorized Partner',
    light: 'border-navy-900/15 bg-navy-900/5 text-navy-900',
    dark: 'border-blue-300/30 bg-blue-400/10 text-blue-200',
  },
  referral: {
    label: 'Referral Partner',
    light: 'border-teal-800/20 bg-teal-900/5 text-teal-900',
    dark: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200',
  },
  franchise: {
    label: 'Franchise',
    light: 'border-champagne-600/30 bg-champagne-400/15 text-charcoal-900',
    dark: 'border-champagne-300/35 bg-champagne-400/15 text-champagne-300',
  },
};

export function ModelBadges({ models = [], tone = 'light', className = '' }) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {models.map((m) => {
        const cfg = modelLabelMap[m];
        if (!cfg) return null;
        return (
          <span
            key={m}
            className={`inline-flex items-center rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
              tone === 'dark' ? cfg.dark : cfg.light
            }`}
          >
            {cfg.label}
          </span>
        );
      })}
    </div>
  );
}

export function StatusTag({ status, tone = 'light' }) {
  if (!status || status.toLowerCase() === 'active') return null;
  const isUpcoming = status.toLowerCase().includes('upcoming') || status.toLowerCase().includes('pending') || status.toLowerCase().includes('development');

  const classes = isUpcoming
    ? tone === 'dark'
      ? 'border-amber-300/30 bg-amber-400/10 text-amber-200'
      : 'border-amber-700/25 bg-amber-50 text-amber-900'
    : tone === 'dark'
    ? 'border-ivory-50/20 bg-white/5 text-ivory-100'
    : 'border-navy-950/15 bg-ivory-200/60 text-navy-900';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${classes}`}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${isUpcoming ? 'bg-amber-500' : 'bg-champagne-500'}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
