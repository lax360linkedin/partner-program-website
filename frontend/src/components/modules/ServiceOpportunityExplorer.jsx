import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { getOpportunitiesByModel } from '../../data/divisionOpportunities';
import { divisionBySlug } from '../../data/businessDivisions';

/**
 * Interactive Service-Wise Partnership Opportunity Explorer.
 * Embedded inside Referral Partner, Authorized Partner, and Franchise pages —
 * letting visitors inspect tailored business details per division AND open the full 19-point deep-dive page.
 */
export function ServiceOpportunityExplorer({
  model = 'referral',
  accentHex = '#5FD1BA',
  heading = 'Service-Wise Business Opportunities.',
  subtitle = 'Select any business division below to review tailored offerings, responsibilities, target customers, and commercial approach for this partnership model.',
}) {
  const opps = getOpportunitiesByModel(model);
  const [activeIdx, setActiveIdx] = useState(0);
  const opp = opps[activeIdx] || opps[0];
  const div = divisionBySlug[opp.division];

  return (
    <section id="service-opportunities" className="scroll-mt-24 bg-ivory-100 py-20 lg:py-24">
      <div className="container-editorial">
        <div className="max-w-3xl">
          <span className="eyebrow-label" style={{ color: accentHex }}>
            Explore by Business Division
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75 sm:text-base">{subtitle}</p>
        </div>

        {/* Division Selector Tabs */}
        <div
          role="tablist"
          aria-label={heading}
          className="mt-9 flex flex-wrap gap-2 border-b border-navy-950/12 pb-4"
        >
          {opps.map((o, idx) => {
            const active = idx === activeIdx;
            const d = divisionBySlug[o.division];
            return (
              <button
                key={o.key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-sm border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'border-navy-950 text-ivory-50'
                    : 'border-navy-950/15 bg-white text-navy-900/80 hover:border-navy-950/40'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`opp-tab-${model}`}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-sm bg-navy-950"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: d?.accentHex || accentHex }}
                    aria-hidden="true"
                  />
                  {d?.shortName || o.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Detailed Opportunity View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={opp.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 overflow-hidden rounded-sm border border-navy-950/12 bg-white shadow-editorial"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Narrative Column */}
              <div className="p-7 sm:p-10 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: accentHex }}
                  >
                    {opp.eyebrow}
                  </span>
                  <span className="rounded-sm bg-ivory-200 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-navy-900">
                    {opp.availability}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
                  {opp.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                  {opp.overview}
                </p>

                <div className="mt-6">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900/55">
                    Included Products &amp; Services
                  </div>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-navy-900/80 sm:text-sm">
                    {opp.offerings.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Layers className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentHex }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-5 border-t border-navy-950/10 pt-6 sm:grid-cols-2">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-950">
                      Your Responsibilities
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-navy-900/75">
                      {opp.partnerResponsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accentHex }} />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-950">
                      LAX360 Responsibilities
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-navy-900/75">
                      {opp.lax360Responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-900/60" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to={opp.path} className="btn-primary-navy">
                    <span>Read Full Opportunity Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href="#enquire" className="btn-outline-dark">
                    Enquire About This Division
                  </a>
                </div>
              </div>

              {/* Right Image + Quick Facts Column */}
              <div className="flex flex-col justify-between bg-navy-950 text-ivory-50 lg:col-span-5">
                {div?.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={div.image.src}
                      alt={div.image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between space-y-5 p-7">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-300">
                      Target Customers
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {opp.targetCustomers.map((tc) => (
                        <span
                          key={tc}
                          className="rounded-sm border border-ivory-50/15 bg-white/[0.05] px-2.5 py-1 text-[11px] text-ivory-100"
                        >
                          {tc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-ivory-50/12 pt-4">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-300">
                      Market Context
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory-200/80">
                      {opp.marketOpportunity}
                    </p>
                  </div>

                  <div className="border-t border-ivory-50/12 pt-4">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-300">
                      Commercial Note
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory-200/75">
                      {opp.earningOpportunity}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
