import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { CursorSpotlightSection } from '../motion/InteractiveEffects';

/**
 * Accessible horizontal tabbed Support Matrix inspired by high-converting franchise portals.
 * Uses smooth sliding layoutId active indicator & AnimatePresence cross-fade panels.
 */
export function SupportMatrixTabs({
  id = 'support-matrix',
  eyebrow = 'Support Framework',
  title = 'Comprehensive Support at Every Stage.',
  subtitle = '',
  tabs = [],
  accentHex = '#D4B475',
  bgClass = 'bg-navy-950',
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = tabs[activeIdx] || tabs[0];
  if (!current) return null;

  return (
    <CursorSpotlightSection
      id={id}
      className={`${bgClass} py-20 text-ivory-50 lg:py-24`}
      spotlightColor={`${accentHex}24`}
      gridColor={`${accentHex}1F`}
    >
      <div className="container-editorial">
        <div className="max-w-3xl">
          <span className="eyebrow-label" style={{ color: accentHex }}>
            {eyebrow}
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-sm leading-relaxed text-ivory-200/75 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {/* Accessible Horizontal Tablist */}
        <div
          role="tablist"
          aria-label={title}
          className="mt-10 flex flex-wrap gap-2 border-b border-ivory-50/15 pb-4"
        >
          {tabs.map((tab, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                id={`tab-${id}-${tab.id}`}
                aria-selected={active}
                aria-controls={`panel-${id}-${tab.id}`}
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  active ? 'text-navy-950' : 'text-ivory-200/80 hover:text-ivory-50'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`pill-${id}`}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-sm"
                    style={{ backgroundColor: accentHex }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tabpanel */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              role="tabpanel"
              id={`panel-${id}-${current.id}`}
              aria-labelledby={`tab-${id}-${current.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 rounded-sm border border-ivory-50/15 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: accentHex }}
                >
                  {current.tag || 'Support Pillar'}
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold text-ivory-50">
                  {current.heading || current.label}
                </h3>
                {current.description && (
                  <p className="mt-3 text-sm leading-relaxed text-ivory-200/75">
                    {current.description}
                  </p>
                )}
              </div>

              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-8">
                {current.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-sm border border-ivory-50/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-ivory-100/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: accentHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </CursorSpotlightSection>
  );
}
