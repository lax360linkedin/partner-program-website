import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Megaphone,
  Code2,
  Compass,
  Clock,
  ChevronRight,
  LayoutGrid,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

const ICON_MAP = {
  education: GraduationCap,
  'digital-marketing': Megaphone,
  'it-software': Code2,
};

const MODEL_META = [
  { id: 'referral', label: 'Referral Partner', base: '/partners/referral', accent: '#0F766E' },
  { id: 'authorized', label: 'Authorized Partner', base: '/partners/authorized', accent: '#1F4B8F' },
  { id: 'franchise', label: 'Franchise', base: '/franchise', accent: '#C49A4B' },
];

/**
 * Mirrors the lax360.in Partner With Us layout:
 * - Top Partnership Type Switcher bar (preserves current service slug when switching models)
 * - Compact Sticky Left "Business Divisions" sidebar showing active & upcoming services
 * - Right main content column preserving all existing sections without clipping
 */
export function PartnerDivisionsLayout({
  model = 'authorized',
  activeDivision = null,
  accentHex = '#1F4B8F',
  children,
}) {
  const { store } = useSiteData();
  const activeServices = (store.services || []).filter((s) => !s.isUpcoming);
  const upcomingServices = (store.services || []).filter((s) => s.isUpcoming);

  const currentModelMeta = MODEL_META.find((m) => m.id === model) || MODEL_META[1];
  const divSlugForModel = (slug) => `${currentModelMeta.base}/${slug}`;

  return (
    <div className="overflow-x-clip bg-ivory-50">
      {/* Partnership Type Switcher Strip */}
      <nav
        aria-label="Partnership types"
        className="border-b border-navy-950/10 bg-white/80 backdrop-blur-sm"
      >
        <div className="container-editorial flex flex-wrap items-center justify-between gap-3 py-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900/55">
            Switch Partnership Model
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {MODEL_META.map((m) => {
              const isCurrent = m.id === model;
              const target = activeDivision ? `${m.base}/${activeDivision}` : m.base;
              return (
                <Link
                  key={m.id}
                  to={target}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`rounded-full border px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] transition-all ${
                    isCurrent
                      ? 'border-navy-950 bg-navy-950 text-ivory-50 shadow-sm'
                      : 'border-navy-950/15 bg-ivory-50 text-navy-900/80 hover:border-navy-950/40 hover:text-navy-950'
                  }`}
                >
                  {m.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Compact Fixed Left Sidebar + Independently Scrollable Main Content */}
      <div className="container-editorial py-6 lg:py-8">
        <div className="flex flex-col gap-6 lg:h-[calc(100vh-140px)] lg:flex-row lg:items-stretch lg:gap-8 lg:overflow-hidden">
          {/* Fixed / Independently Scrollable Left Sidebar */}
          <aside className="w-full shrink-0 lg:h-full lg:w-[215px] lg:overflow-y-auto lg:pr-1 xl:w-[230px]">
            <nav
              aria-label="Business divisions"
              className="pb-4"
            >
              {/* Eyebrow */}
              <div className="mb-2.5 hidden items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-navy-900/55 lg:flex">
                <span className="h-px w-4 bg-navy-950/25" aria-hidden="true" />
                <span>Business Divisions</span>
              </div>

              {/* Mobile Horizontal Scrollable Pill Strip */}
              <div className="flex gap-2 overflow-x-auto pb-2 lg:hidden">
                <Link
                  to={currentModelMeta.base}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold ${
                    !activeDivision
                      ? 'border-navy-950 bg-navy-950 text-ivory-50'
                      : 'border-navy-950/15 bg-white text-navy-900/80'
                  }`}
                >
                  <LayoutGrid className="h-3 w-3" />
                  <span>Overview</span>
                </Link>
                {activeServices.map((srv) => {
                  const isActive = activeDivision === srv.slug;
                  return (
                    <Link
                      key={srv.id}
                      to={divSlugForModel(srv.slug)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold ${
                        isActive
                          ? 'border-navy-950 bg-navy-950 text-ivory-50'
                          : 'border-navy-950/15 bg-white text-navy-900/80'
                      }`}
                    >
                      <span>{srv.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Desktop Compact Vertical Sidebar List */}
              <div className="hidden lg:block">
                <ul className="space-y-1 border-l border-navy-950/12">
                  <li>
                    <Link
                      to={currentModelMeta.base}
                      aria-current={!activeDivision ? 'page' : undefined}
                      className={`group flex min-h-[38px] items-center justify-between gap-2 border-l-[3px] px-2.5 py-1.5 text-[11.5px] font-semibold transition-all ${
                        !activeDivision
                          ? 'bg-gradient-to-r from-navy-950/10 to-transparent text-navy-950'
                          : 'border-transparent text-navy-900/70 hover:translate-x-0.5 hover:bg-white hover:text-navy-950'
                      }`}
                      style={!activeDivision ? { borderLeftColor: accentHex } : undefined}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded ${
                            !activeDivision ? 'text-white' : 'bg-navy-950/8 text-navy-900/70'
                          }`}
                          style={!activeDivision ? { backgroundColor: accentHex } : undefined}
                        >
                          <LayoutGrid className="h-3.5 w-3.5" />
                        </span>
                        <span className="truncate">Program Overview</span>
                      </span>
                      {!activeDivision && <ChevronRight className="h-3 w-3 shrink-0" />}
                    </Link>
                  </li>

                  {activeServices.map((srv) => {
                    const Icon = ICON_MAP[srv.id] || Compass;
                    const isActive = activeDivision === srv.slug;
                    return (
                      <li key={srv.id}>
                        <Link
                          to={divSlugForModel(srv.slug)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`group flex min-h-[38px] items-center justify-between gap-2 border-l-[3px] px-2.5 py-1.5 text-[11.5px] font-semibold transition-all ${
                            isActive
                              ? 'bg-gradient-to-r from-navy-950/10 to-transparent text-navy-950'
                              : 'border-transparent text-navy-900/70 hover:translate-x-0.5 hover:bg-white hover:text-navy-950'
                          }`}
                          style={isActive ? { borderLeftColor: accentHex } : undefined}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded ${
                                isActive ? 'text-white' : 'bg-navy-950/8 text-navy-900/70'
                              }`}
                              style={isActive ? { backgroundColor: accentHex } : undefined}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="truncate">{srv.name}</span>
                          </span>
                          {isActive && <ChevronRight className="h-3 w-3 shrink-0" />}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                {/* Upcoming (Not Open Yet) */}
                {upcomingServices.length > 0 && (
                  <div className="mt-5 border-t border-navy-950/12 pt-4">
                    <div className="mb-2 flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-navy-900/55">
                      <Clock className="h-3 w-3 shrink-0 text-amber-700" />
                      <span>Upcoming</span>
                    </div>
                    <ul className="space-y-1">
                      {upcomingServices.map((srv) => (
                        <li key={srv.id}>
                          <Link
                            to={`/consultation?model=${model}`}
                            className="flex items-start justify-between gap-1.5 rounded-sm px-2 py-1.5 text-[10.5px] font-medium text-navy-900/75 transition-colors hover:bg-white hover:text-navy-950"
                          >
                            <span className="leading-snug">{srv.name}</span>
                            <span className="mt-0.5 shrink-0 rounded-sm bg-amber-100 px-1 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.06em] text-amber-900">
                              Soon
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </nav>
          </aside>

          {/* Right Main Content Column — Independently Scrollable Without Clipping */}
          <div className="min-w-0 flex-1 lg:h-full lg:overflow-y-auto lg:overflow-x-hidden lg:pr-2 [&_.container-editorial]:!max-w-none [&_.container-editorial]:!px-4 sm:[&_.container-editorial]:!px-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
