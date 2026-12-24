import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight, Clock, CheckCircle2, Sparkles } from 'lucide-react';
import {
  activeOfficialServices,
  upcomingOfficialServices,
} from '../../data/officialServices';
import { MagneticTiltImage, CursorSpotlightSection } from '../motion/InteractiveEffects';
import { SectionReveal } from '../common/UIPrimitives';

/**
 * Editorial Showcase for the EXACT 7 official LAX360 service categories:
 *   Active (1–3): Education · Digital Marketing · IT & Software
 *   Upcoming (4–7): CAD Designing & Training · Artificial Intelligence ·
 *                   IoT, Embedded & Robotics · Blockchain & Web 3.0
 *
 * Strictly scoped to the active `mode` ('home' | 'referral' | 'authorized' | 'franchise' | 'opportunities'):
 * - Zero individual software product cards (no CRM/HR/Clinic/ERP product lists).
 * - Zero multi-model badge stacks.
 * - Zero "Product · Own Software Products" or "Franchise Concept" clutter labels.
 */
export function OfficialServicesShowcase({
  mode = 'home',
  id = 'official-services',
  accentHex = '#C49A4B',
  heading,
  subtitle,
  upcomingHeading = 'Upcoming Services — Under Development',
  upcomingSubtitle = 'Four future categories currently under internal development. Register early interest to stay informed ahead of official launch.',
  darkActiveBand = false,
}) {
  const [selectedUpcoming, setSelectedUpcoming] = useState(upcomingOfficialServices[0].id);
  const contentKey = mode === 'opportunities' ? 'home' : mode;

  const defaultCopy = {
    home: {
      eyebrow: 'Official Service Categories',
      heading: 'Seven Core Service Pathways.',
      subtitle:
        'Explore our exact service portfolio across Education, Digital Marketing, and IT & Software, alongside four upcoming divisions currently under development.',
    },
    referral: {
      eyebrow: 'Referral Partner · Service Portfolio',
      heading: 'Seven Referral Service Categories.',
      subtitle:
        'Introduce potential customers across Education, Digital Marketing, and IT & Software, and register early interest for four upcoming divisions under development.',
    },
    authorized: {
      eyebrow: 'Authorized Partner · Service Portfolio',
      heading: 'Seven Authorized Partner Categories.',
      subtitle:
        'Build business development opportunities across Education, Digital Marketing, and IT & Software, with early-interest access to four upcoming divisions.',
    },
    franchise: {
      eyebrow: 'Franchise · Service Portfolio',
      heading: 'Seven Franchise Service Categories.',
      subtitle:
        'Establish your local business across Education, Digital Marketing, and IT & Software, and register early interest for four upcoming divisions.',
    },
    opportunities: {
      eyebrow: 'Official Service Categories',
      heading: 'Seven Service Categories. One Ecosystem.',
      subtitle:
        'LAX360 organizes every partner and franchise opportunity under seven clear service categories rather than scattered software product listings.',
    },
  }[mode];

  const activeTitle = heading || defaultCopy.heading;
  const activeSubtitle = subtitle || defaultCopy.subtitle;
  const activeEyebrow = defaultCopy.eyebrow;

  return (
    <div id={id} className="scroll-mt-24">
      {/* PART A — 3 ACTIVE SERVICES (Asymmetric Magazine Editorial Layout) */}
      <section
        className={`py-20 lg:py-28 ${
          darkActiveBand ? 'bg-navy-950 text-ivory-50' : 'bg-ivory-50 text-navy-950'
        }`}
      >
        <div className="container-editorial">
          <SectionReveal className="flex flex-col justify-between gap-6 border-b border-current/12 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span
                className="eyebrow-label"
                style={{ color: accentHex }}
              >
                {activeEyebrow}
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.06] sm:text-5xl">
                {activeTitle}
              </h2>
              <p
                className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
                  darkActiveBand ? 'text-ivory-200/80' : 'text-navy-900/75'
                }`}
              >
                {activeSubtitle}
              </p>
            </div>
            <div
              className={`inline-flex shrink-0 items-center gap-2 rounded-sm border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                darkActiveBand
                  ? 'border-ivory-50/15 bg-white/[0.04] text-ivory-100'
                  : 'border-navy-950/15 bg-white text-navy-900'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-champagne-500" aria-hidden="true" />
              <span>7 Service Categories</span>
            </div>
          </SectionReveal>

          {/* Editorial Full-Bleed Alternating Features (1: Education, 2: Digital Marketing, 3: IT & Software) */}
          <div className="mt-12 space-y-10 lg:space-y-14">
            {activeOfficialServices.map((srv, idx) => {
              const copy = srv[contentKey] || srv.home;
              const reversed = idx === 1;
              return (
                <SectionReveal
                  key={srv.id}
                  delay={idx * 0.06}
                  className={`group relative overflow-hidden rounded-sm border transition-all duration-500 ${
                    darkActiveBand
                      ? 'border-ivory-50/15 bg-white/[0.03] hover:border-ivory-50/35'
                      : 'border-navy-950/12 bg-white shadow-editorial hover:border-navy-950/30'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Immersive Editorial Photograph */}
                    <div
                      className={`relative min-h-[280px] overflow-hidden lg:col-span-6 lg:min-h-[430px] ${
                        reversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <MagneticTiltImage
                        src={srv.image.src}
                        alt={srv.image.alt}
                        className="h-full w-full"
                        accentHex={srv.darkAccentHex}
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent"
                        aria-hidden="true"
                      />
                      {/* Refined Index Number */}
                      <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-navy-950/80 font-mono text-xs font-semibold text-ivory-50 backdrop-blur-md">
                          0{srv.order}
                        </span>
                      </div>
                      {/* Subtle Bottom Caption */}
                      <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                        <span className="font-display text-3xl font-semibold text-ivory-50 drop-shadow-sm sm:text-4xl lg:hidden">
                          {srv.name}
                        </span>
                      </div>
                    </div>

                    {/* Narrative Column */}
                    <div
                      className={`flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:p-12 ${
                        reversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3">
                          <span
                            className="h-px w-8"
                            style={{ backgroundColor: darkActiveBand ? srv.darkAccentHex : srv.accentHex }}
                            aria-hidden="true"
                          />
                          <span
                            className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                            style={{ color: darkActiveBand ? srv.darkAccentHex : srv.accentHex }}
                          >
                            {copy.tagline || `Service 0${srv.order}`}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-[42px]">
                          {srv.name}
                        </h3>

                        <p
                          className={`mt-4 text-sm leading-relaxed sm:text-base ${
                            darkActiveBand ? 'text-ivory-200/80' : 'text-navy-900/75'
                          }`}
                        >
                          {copy.summary}
                        </p>

                        {/* Clean Highlight List (Model-Specific when on a model page) */}
                        <ul
                          className={`mt-6 grid grid-cols-1 gap-2.5 border-y py-5 text-xs leading-relaxed sm:text-sm ${
                            darkActiveBand
                              ? 'border-ivory-50/12 text-ivory-100/85'
                              : 'border-navy-950/10 text-navy-900/80'
                          }`}
                        >
                          {(copy.keyPoints || srv.highlights).map((pt) => (
                            <li key={pt} className="flex items-start gap-2.5">
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0"
                                style={{ color: darkActiveBand ? srv.darkAccentHex : srv.accentHex }}
                                aria-hidden="true"
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        {copy.audience && (
                          <p
                            className={`mt-4 text-xs ${
                              darkActiveBand ? 'text-ivory-200/65' : 'text-navy-900/60'
                            }`}
                          >
                            <strong
                              className={darkActiveBand ? 'text-ivory-100' : 'text-navy-950'}
                            >
                              Key Audience:
                            </strong>{' '}
                            {copy.audience}
                          </p>
                        )}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                        <Link
                          to={copy.to}
                          className="inline-flex items-center gap-2.5 rounded-sm bg-navy-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-champagne-500 hover:text-navy-950"
                        >
                          <span>{copy.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>

                        {mode === 'home' && (
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy-900/45">
                            0{srv.order} / 07
                          </span>
                        )}
                        {mode !== 'home' && (
                          <a
                            href="#enquire"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:opacity-75"
                            style={{ color: darkActiveBand ? srv.darkAccentHex : srv.accentHex }}
                          >
                            <span>Enquire Now</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART B — 4 UPCOMING SERVICES (Interactive Dark Editorial Gallery) */}
      <CursorSpotlightSection
        className="bg-charcoal-950 py-20 text-ivory-50 lg:py-28"
        spotlightColor="rgba(229, 207, 160, 0.14)"
        gridColor="rgba(229, 207, 160, 0.08)"
      >
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 border-b border-ivory-50/15 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Upcoming (Not Open Yet)</span>
              </span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                {upcomingHeading}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ivory-200/75 sm:text-base">
                {upcomingSubtitle}
              </p>
            </div>
            <Link
              to={mode !== 'home' && mode !== 'opportunities' ? `/consultation?model=${mode}` : '/consultation'}
              className="btn-outline-light shrink-0"
            >
              <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>Register Your Interest</span>
            </Link>
          </div>

          {/* 4-Column Architectural Image Showcase Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {upcomingOfficialServices.map((srv) => {
              const copy = srv[contentKey] || srv.home;
              const isFocused = selectedUpcoming === srv.id;
              return (
                <motion.article
                  key={srv.id}
                  onMouseEnter={() => setSelectedUpcoming(srv.id)}
                  onFocus={() => setSelectedUpcoming(srv.id)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col justify-between overflow-hidden rounded-sm border transition-all duration-500 ${
                    isFocused
                      ? 'border-amber-300/55 bg-white/[0.06] shadow-editorial-dark'
                      : 'border-ivory-50/15 bg-white/[0.025] hover:border-amber-300/40'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={srv.image.src}
                        alt={srv.image.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/25 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="rounded-sm bg-charcoal-950/80 px-2 py-1 font-mono text-[10px] font-semibold text-ivory-200 backdrop-blur-sm">
                          0{srv.order}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-sm border border-amber-300/40 bg-charcoal-950/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-amber-300 backdrop-blur-sm">
                          <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                          Under Development
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-display text-2xl font-semibold leading-snug text-ivory-50">
                        {srv.name}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-ivory-200/75">
                        {copy.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-ivory-50/10 pt-4 text-[11px] text-ivory-100/80">
                        {srv.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: srv.darkAccentHex }}
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {srv.note && (
                        <p className="mt-3 text-[10px] leading-relaxed text-amber-200/85">
                          {srv.note}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-ivory-50/10 px-6 py-4">
                    <Link
                      to={copy.to}
                      className="inline-flex w-full items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-300 transition-colors hover:text-ivory-50"
                    >
                      <span>{copy.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </CursorSpotlightSection>
    </div>
  );
}
