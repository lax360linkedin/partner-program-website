import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../components/motion/FluidShaderCanvas';
import {
  ReferralEarningsCalculator,
  AuthorizedBusinessCalculator,
  FranchiseRoiCalculator,
} from '../components/calculators/BusinessCalculators';
import { AgreementOverviewSection } from '../components/modules/AgreementOverviewSection';
import { EmbeddedEnquirySection } from '../components/modules/EmbeddedEnquirySection';

export default function InvestmentEarningsPage() {
  useDocumentMeta({
    title: 'Investment, Earnings & ROI Calculators',
    description:
      'Use separate business-planning calculators for Referral Partner commissions, Authorized Partner earnings, and Franchise investment & ROI across all seven LAX360 service categories.',
    path: '/investment-earnings',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const [tab, setTab] = useState(
    ['referral', 'authorized', 'franchise'].includes(initialTab) ? initialTab : 'referral'
  );

  useEffect(() => {
    const t = searchParams.get('tab');
    if (['referral', 'authorized', 'franchise'].includes(t)) setTab(t);
  }, [searchParams]);

  const handleSelect = (id) => {
    setTab(id);
    setSearchParams({ tab: id }, { replace: true });
  };

  return (
    <div className="bg-ivory-50 text-navy-950">
      <section className="relative overflow-hidden bg-charcoal-950 pb-14 pt-[96px] text-ivory-50 lg:pt-[100px]">
        <FluidShaderCanvas palette="franchise" className="opacity-80" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: 'Investment & Earnings' }]} tone="dark" />
          <div className="mt-5 max-w-3xl">
            <span className="eyebrow-label text-champagne-300">Business Planning Suite</span>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
              Investment, Earnings &amp; ROI Calculators.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ivory-200/80">
              Select your preferred partnership pathway below to explore tailored cost components,
              earning opportunities, service-wise considerations, and interactive financial planning
              tools.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/partners/compare#finder" className="btn-outline-light">
                Not sure which model fits? Open Model Finder
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-amber-700/20 bg-amber-50">
        <div className="container-editorial flex items-start gap-3 py-3.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <p>
            All calculators generate estimates strictly from the values you enter. Official
            investment requirements, commission schedules, and agreement terms are shared during
            your consultation with LAX360 Pvt Ltd.
          </p>
        </div>
      </div>

      <section className="py-16 lg:py-20">
        <div className="container-editorial">
          {/* Model Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Choose calculator by partnership model"
            className="mb-12 flex flex-wrap gap-2 border-b border-navy-950/12 pb-6"
          >
            {[
              { id: 'referral', label: 'Referral Partner' },
              { id: 'authorized', label: 'Authorized Partner' },
              { id: 'franchise', label: 'Franchise' },
            ].map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => handleSelect(t.id)}
                className={`rounded-sm border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  tab === t.id
                    ? 'border-navy-950 bg-navy-950 text-ivory-50'
                    : 'border-navy-950/15 bg-white text-navy-900/75 hover:border-navy-950/40'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'referral' && <ReferralEarningsCalculator />}
          {tab === 'authorized' && <AuthorizedBusinessCalculator />}
          {tab === 'franchise' && <FranchiseRoiCalculator />}
        </div>
      </section>

      <AgreementOverviewSection
        model={tab}
        accentHex={tab === 'referral' ? '#0F766E' : tab === 'authorized' ? '#1F4B8F' : '#A67E35'}
      />

      <EmbeddedEnquirySection
        defaultModel={tab}
        eyebrow="Commercial Consultation"
        heading="Request Official Commercial Details."
        description="Speak directly with our team to receive approved investment structures, commission policies, and agreement terms for your chosen service category."
        ctaLabel="Request Consultation"
      />
    </div>
  );
}
