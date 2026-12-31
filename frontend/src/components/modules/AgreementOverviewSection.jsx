import React from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, ShieldCheck, ArrowRight } from 'lucide-react';
import { ModuleHeader } from './ModuleHeader';
import { agreementSummaries } from '../../data/calculatorProfiles';

/**
 * Dedicated Agreement Overview Module customized for
 * Referral Partner Agreement, Authorized Partner Agreement, or Franchise Agreement.
 */
export function AgreementOverviewSection({
  model = 'referral',
  accentHex = '#0F766E',
  dark = false,
}) {
  const data = agreementSummaries[model] || agreementSummaries.referral;

  return (
    <section
      id="agreement"
      className={`scroll-mt-24 py-20 lg:py-24 ${
        dark ? 'bg-navy-950 text-ivory-50' : 'bg-white text-navy-950'
      }`}
    >
      <div className="container-editorial">
        <ModuleHeader
          moduleName={data.moduleName}
          heading={data.heading}
          description={data.description}
          accentHex={accentHex}
          dark={dark}
          aside={
            <a
              href="#enquire"
              className={dark ? 'btn-primary-champagne' : 'btn-primary-navy'}
            >
              <span>Request Terms Walkthrough</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {data.clauses.map((clause, i) => (
            <div
              key={clause.title}
              className={`flex flex-col rounded-sm border p-6 transition-colors ${
                dark
                  ? 'border-ivory-50/15 bg-white/[0.04] hover:border-ivory-50/30'
                  : 'border-navy-950/12 bg-ivory-50/60 hover:border-navy-950/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold" style={{ color: accentHex }}>
                  0{i + 1}
                </span>
                <FileCheck2 className="h-4 w-4" style={{ color: accentHex }} aria-hidden="true" />
              </div>
              <h3
                className={`mt-4 font-display text-2xl font-semibold leading-snug ${
                  dark ? 'text-ivory-50' : 'text-navy-950'
                }`}
              >
                {clause.title}
              </h3>
              <p
                className={`mt-2.5 text-xs leading-relaxed sm:text-[13px] ${
                  dark ? 'text-ivory-200/75' : 'text-navy-900/75'
                }`}
              >
                {clause.detail}
              </p>
            </div>
          ))}
        </div>

        <div
          className={`mt-8 flex flex-wrap items-center justify-between gap-4 rounded-sm border p-5 text-xs leading-relaxed ${
            dark
              ? 'border-ivory-50/12 bg-white/[0.03] text-ivory-200/75'
              : 'border-navy-950/12 bg-ivory-100/70 text-navy-900/75'
          }`}
        >
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentHex }} aria-hidden="true" />
            <span>{data.footnote}</span>
          </div>
          <Link
            to="/legal/terms"
            className={`shrink-0 font-semibold uppercase tracking-[0.12em] underline underline-offset-4 ${
              dark ? 'text-champagne-300' : 'text-navy-950'
            }`}
          >
            View General Terms
          </Link>
        </div>
      </div>
    </section>
  );
}
