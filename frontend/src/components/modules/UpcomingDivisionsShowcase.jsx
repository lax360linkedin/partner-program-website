import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, ChevronDown, ArrowRight } from 'lucide-react';
import { upcomingDivisions } from '../../data/businessDivisions';
import { InteractiveParticlesCanvas } from '../motion/InteractiveParticlesCanvas';

/**
 * Rich Upcoming Business Opportunities Showcase.
 * Displays all 4 planned divisions & all 38 upcoming services with honest statuses:
 * Coming Soon · Under Development · Register Your Interest.
 */
export function UpcomingDivisionsShowcase({ id = 'upcoming', modelHint = '' }) {
  const [expanded, setExpanded] = useState(upcomingDivisions[0].id);

  return (
    <section id={id} className="relative scroll-mt-24 overflow-hidden bg-charcoal-950 py-20 text-ivory-50 lg:py-24">
      <InteractiveParticlesCanvas mode="dust" color="rgba(229, 207, 160, 0.4)" density={24} />
      <div className="container-editorial relative z-10">
        <div className="flex flex-col justify-between gap-6 border-b border-ivory-50/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="eyebrow-label text-amber-300">Future Roadmap · Coming Soon</span>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              Upcoming Business Divisions.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-200/75 sm:text-base">
              Three expanding divisions currently under internal development (38 planned services).
              These offerings are not yet open for commercial orders — register early interest to
              stay informed ahead of official launch.
            </p>
          </div>
          <Link
            to={modelHint ? `/consultation?model=${modelHint}` : '/consultation'}
            className="btn-outline-light shrink-0"
          >
            <span>Register Your Interest</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {upcomingDivisions.map((up) => {
            const isOpen = expanded === up.id;
            return (
              <div
                key={up.id}
                className="flex flex-col justify-between rounded-sm border border-ivory-50/15 bg-white/[0.04] p-7 backdrop-blur-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-amber-300">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {up.status}
                    </span>
                    <span className="rounded-sm border border-ivory-50/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-ivory-200/80">
                      {up.serviceCount} Planned Services
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-semibold text-ivory-50">
                    {up.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory-200/75">
                    {up.description}
                  </p>

                  <div className="mt-4 space-y-1.5 text-xs text-ivory-200/70">
                    <p>
                      <strong className="text-ivory-100">Target Customers:</strong> {up.targetCustomers}
                    </p>
                    <p>
                      <strong className="text-ivory-100">Future Partnerships:</strong> {up.futurePartnership}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : up.id)}
                    aria-expanded={isOpen}
                    className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne-300 hover:text-ivory-50"
                  >
                    <span>{isOpen ? 'Hide Planned Services' : `View All ${up.serviceCount} Planned Services`}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 grid grid-cols-1 gap-1.5 overflow-hidden border-t border-ivory-50/10 pt-3 text-xs text-ivory-100/85 sm:grid-cols-2"
                      >
                        {up.services.map((srv) => (
                          <li key={srv} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/80" aria-hidden="true" />
                            <span>{srv}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-6 border-t border-ivory-50/10 pt-4">
                  <Link
                    to={modelHint ? `/consultation?model=${modelHint}` : '/consultation'}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-300 hover:text-ivory-50"
                  >
                    <span>{up.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
