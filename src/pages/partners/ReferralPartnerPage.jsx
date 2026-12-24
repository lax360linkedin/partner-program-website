import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert, ExternalLink } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../../components/motion/FluidShaderCanvas';
import { EditorialHeroStage } from '../../components/motion/HeroMotionVisual';
import { MaskedTextReveal, MagneticWrap } from '../../components/motion/MotionPrimitives';
import { InteractiveParticlesCanvas } from '../../components/motion/InteractiveParticlesCanvas';
import {
  InteractiveSheenHeading,
  MagneticTiltImage,
} from '../../components/motion/InteractiveEffects';
import { SupportMatrixTabs } from '../../components/modules/SupportMatrixTabs';
import { ScenarioSliderCard } from '../../components/modules/ScenarioSliderCard';
import { EmbeddedEnquirySection } from '../../components/modules/EmbeddedEnquirySection';
import { AgreementOverviewSection } from '../../components/modules/AgreementOverviewSection';
import { ModuleHeader } from '../../components/modules/ModuleHeader';
import { OfficialServicesShowcase } from '../../components/modules/OfficialServicesShowcase';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { StatusTag } from '../../components/common/UIPrimitives';
import { partnershipModels, officialCommissionRules } from '../../data/partnershipModels';
import { siteConfig } from '../../config/siteConfig';

export default function ReferralPartnerPage() {
  const model = partnershipModels.referral;

  useDocumentMeta({
    title: 'Referral Partner Program',
    description: model.heroDescription,
    path: '/partners/referral',
  });

  return (
    <div className="bg-ivory-50 text-navy-950">
      {/* Distinctive Deep Teal + Liquid Seafoam Hero */}
      <section className="relative overflow-hidden bg-teal-950 pb-14 pt-[96px] text-ivory-50 lg:pb-16 lg:pt-[100px]">
        <FluidShaderCanvas palette="referral" />
        <InteractiveParticlesCanvas
          mode="waves"
          color="rgba(125, 211, 192, 0.45)"
          lineColor="rgba(76, 187, 165, 0.2)"
        />
        <div className="container-editorial relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Partner Programs', to: '/partners' },
              { label: 'Referral Partner' },
            ]}
            tone="dark"
          />
          <div className="mt-5 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow-label text-[#7DD3C0]">{model.label}</span>
              </div>
              <MaskedTextReveal delay={0.1}>
                <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl xl:text-[66px]">
                  <InteractiveSheenHeading tone="dark">{model.headline}</InteractiveSheenHeading>
                </h1>
              </MaskedTextReveal>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
                {model.heroDescription}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <MagneticWrap>
                  <Link to={model.ctaPrimary.to} className="btn-primary-champagne">
                    <span>{model.ctaPrimary.label}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticWrap>
                <Link to={model.ctaSecondary.to} className="btn-outline-light">
                  {model.ctaSecondary.label}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <EditorialHeroStage
                image={model.image}
                accentHex="#5FD1BA"
                eyebrowTag="Network Referral"
                metaChips={['5 Tracks', 'No Min Payout']}
                caption="Consent-Based Introductions"
              />
            </div>
          </div>
        </div>

        {/* Referral Hero Key-Spec Strip */}
        <div className="relative z-10 mt-10 border-t border-ivory-50/12 bg-teal-950/65 backdrop-blur-md">
          <div className="container-editorial grid grid-cols-2 divide-y divide-ivory-50/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { value: '5 Tracks', label: 'Incl. Student Ambassador' },
              { value: 'Zero Ops', label: 'No Office or Sales Calls Needed' },
              { value: 'Monthly', label: 'Bank / UPI Payout Cycle' },
              { value: 'No Minimum', label: 'Eligible Payout Threshold' },
            ].map((s) => (
              <div key={s.label} className="px-4 py-3.5">
                <div className="font-display text-xl font-semibold text-[#7DD3C0]">{s.value}</div>
                <div className="text-[10px] uppercase tracking-[0.13em] text-ivory-200/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview & Photo */}
      <section className="py-20 lg:py-24">
        <div className="container-editorial">
          <ModuleHeader
            moduleName="Programme Overview"
            heading={model.overviewHeading}
            description="A lightweight partnership designed for individuals, freelancers, consultants, educators, and businesses who want to turn trusted connections into eligible referral commissions."
            accentHex="#0F766E"
            className="mb-12"
          />
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MagneticTiltImage
                src={model.image.src}
                alt={model.image.alt}
                className="aspect-[16/10] w-full rounded-sm border border-teal-900/15 shadow-editorial"
                accentHex="#5FD1BA"
              />
            </div>
            <div className="space-y-4 text-base leading-relaxed text-navy-900/75 lg:col-span-6">
              {model.overviewBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Who can join */}
        <div className="container-editorial mt-16">
          <span className="eyebrow-label text-teal-800">Verified Referral Tracks (lax360.in)</span>
          <h3 className="mt-2 font-display text-3xl font-semibold text-navy-950">
            Five Referral Partner Sub-Models
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {model.subModels.map((sm) => (
              <div key={sm.code} className="rounded-sm border border-teal-800/20 bg-white p-5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-800">
                  {sm.code}
                </span>
                <div className="mt-1.5 font-display text-xl font-semibold leading-snug text-teal-950">
                  {sm.name}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/70">{sm.audience}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {model.whoCanJoin.map((role) => (
              <span
                key={role}
                className="rounded-sm border border-teal-800/20 bg-white px-4 py-2.5 text-sm font-medium text-teal-950"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        {/* Numbered 01–05 Why Refer Value Proposition */}
        <div className="container-editorial mt-16">
          <span className="eyebrow-label text-teal-800">Value Proposition</span>
          <h3 className="mt-2 font-display text-3xl font-semibold text-navy-950">
            Five Reasons Professionals Refer to LAX360
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-5">
            {[
              { n: '01', t: 'Zero Delivery Risk', d: 'LAX360 executes scoping, quotes, contracts & project delivery end to end.' },
              { n: '02', t: 'First Valid Lead', d: 'Verified first-submitted referrals protect ownership transparently.' },
              { n: '03', t: 'Multi-Division Reach', d: 'Refer software, ERP/CRM, 53 courses, SEO, ads & live AI workflows.' },
              { n: '04', t: 'No Minimum Payout', d: 'Eligible commission consolidates monthly via bank or UPI transfer.' },
              { n: '05', t: 'Flexible Schedule', d: 'Earn alongside your career, campus role, freelance work, or consultancy.' },
            ].map((item) => (
              <div key={item.n} className="border-t-2 border-teal-800 bg-white p-5 shadow-sm">
                <span className="font-mono text-xs font-semibold text-teal-800">{item.n}</span>
                <h4 className="mt-1.5 font-display text-xl font-semibold text-navy-950">{item.t}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-navy-900/70">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Referral Workflow */}
      <section className="bg-teal-950 py-20 text-ivory-50">
        <div className="container-editorial">
          <ModuleHeader
            moduleName="Working Process"
            heading="Six Simple Steps from Connection to Conversion."
            description="Introduce a genuinely interested prospect with consent — LAX360 manages consultation, discovery, quotations, and delivery end to end."
            accentHex="#5FD1BA"
            dark
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {model.workflow.map((w) => (
              <div key={w.step} className="rounded-sm border border-[#7DD3C0]/20 bg-white/[0.04] p-6">
                <span className="font-mono text-xs font-semibold text-[#7DD3C0]">{w.step}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ivory-50">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory-200/75">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsibilities & Notice */}
      <section className="py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-teal-800/20 bg-white p-8">
              <h3 className="font-display text-3xl font-semibold text-teal-950">Your Role</h3>
              <ul className="mt-5 space-y-3 text-sm text-navy-900/80">
                {model.partnerResponsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-800" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm border border-navy-950/15 bg-navy-950 p-8 text-ivory-50">
              <h3 className="font-display text-3xl font-semibold text-champagne-300">
                Handled by LAX360 Pvt Ltd
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory-200/85">
                {model.lax360Responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3C0]" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-sm border border-amber-700/25 bg-amber-50 p-5 text-sm text-amber-950">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <p>{model.noticeBanner}</p>
          </div>
        </div>
      </section>

      {/* EXACT 7 Official Referral Partner Service Categories */}
      <OfficialServicesShowcase
        mode="referral"
        id="service-opportunities"
        accentHex="#0F766E"
      />

      {/* Partner Portal Access Band */}
      <section className="bg-ivory-100 py-16">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-8 rounded-sm bg-teal-950 p-8 text-ivory-50 lg:grid-cols-12 lg:p-10">
            <div className="lg:col-span-8">
              <span className="eyebrow-label text-[#7DD3C0]">Lead Tracking &amp; Transparency</span>
              <h3 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Partner Portal Access</h3>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-ivory-200/80 sm:grid-cols-2">
                {model.portalFeatures.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3C0]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <a
                href={siteConfig.externalLinks.partnerPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-champagne w-full sm:w-auto"
              >
                <span>Partner Portal Login</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Referral Support Matrix */}
      <SupportMatrixTabs
        id="referral-support"
        eyebrow="Referral Enablement"
        title="How We Support Referral Partners."
        bgClass="bg-teal-950"
        accentHex="#5FD1BA"
        tabs={[
          {
            id: 'onboarding',
            label: 'Onboarding',
            tag: 'Getting Started',
            heading: 'Simple Orientation',
            description: 'Learn what signals to notice inside everyday conversations without technical jargon.',
            items: [
              'Clear division eligibility & service overview sheets',
              'Simple consent-based referral submission walkthrough',
              'Zero technical scoping or sales pitch burden',
              'Policy clarity on Education vs IT registration fees',
            ],
          },
          {
            id: 'sharing',
            label: 'Sharing Kit',
            tag: 'Brand Collateral',
            heading: 'Approved Creatives',
            description: 'Share authentic LAX360 materials without creating custom claims.',
            items: [
              'Approved brochures & one-page service summaries',
              'Social & WhatsApp sharing creatives (where supplied)',
              'Clear do’s & don’ts on no-guaranteed-outcome claims',
              'Official LAX360 branch contact info for warm intros',
            ],
          },
          {
            id: 'tracking',
            label: 'Lead Tracking',
            tag: 'Transparency',
            heading: 'Status & Portal Access',
            description: 'Follow your submitted referral lifecycle where portal features are enabled.',
            items: [
              'Existing login entry at partnerportal.lax360.in',
              'First valid verified lead ownership protection',
              '9 suggested Education referral statuses (New → Outcome)',
              'Notifications & reports (subject to system readiness)',
            ],
          },
          {
            id: 'payouts',
            label: 'Monthly Payouts',
            tag: 'Settlement Rules',
            heading: 'Predictable Reconciliation',
            description: 'All payouts follow verified payment receipts and signed policy terms.',
            items: [
              'Monthly consolidation & manual bank/UPI transfer',
              'No minimum payout amount threshold',
              'Early full-balance withdrawal (no partial payouts)',
              'GST, refunds & third-party expenses excluded per policy',
            ],
          },
        ]}
      />

      {/* Interactive Referral Slider Estimator + 3-Column Readiness */}
      <section className="py-20">
        <div className="container-editorial space-y-16">
          <ScenarioSliderCard mode="referral" accentHex="#0F766E" />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-sm border border-teal-800/20 bg-white p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-800">Column 01 · Eligibility</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950">Who Can Join</h3>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-navy-900/80">
                {model.eligibility.map((e) => (
                  <li key={e}>• {e}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm border border-teal-800/20 bg-white p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-800">Column 02 · Setup</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950">What You Need</h3>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-navy-900/80">
                <li>• Smartphone or laptop with internet access</li>
                <li>• Consent from contacts before submitting leads</li>
                <li>• Accurate name, phone & requirement summary</li>
                <li>• Zero commercial office or staffing required</li>
              </ul>
            </div>
            <div className="rounded-sm border border-teal-800/20 bg-white p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-800">Column 03 · Boundaries</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950">Strict Guardrails</h3>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-navy-900/80">
                <li>• Never collect advances or customer fees</li>
                <li>• Do not issue quotations or price commitments</li>
                <li>• No duplicate or unapproved self-referrals</li>
                <li>• No guaranteed income or placement claims</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Note & FAQs */}
      <section className="bg-ivory-100 py-20">
        <div className="container-editorial max-w-4xl">
          <div className="mb-14 rounded-sm border border-teal-800/20 bg-white p-8">
            <span className="eyebrow-label text-teal-800">Joining Fee &amp; Earnings Note</span>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/80">{model.investmentNote}</p>
          </div>

          <div className="mb-14">
            <span className="eyebrow-label text-teal-800">Official Policy Rules (lax360.in)</span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-navy-950">
              Commission &amp; Payout Governance
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {officialCommissionRules.map((rule) => (
                <div key={rule.title} className="rounded-sm border border-teal-800/15 bg-white p-5">
                  <h3 className="font-display text-xl font-semibold text-teal-950">{rule.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy-900/75">{rule.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <h2 className="mb-8 font-display text-4xl font-semibold text-navy-950">
            Referral Partner FAQs
          </h2>
          <FaqAccordion defaultCategory="Referral Partner" showControls={false} />
        </div>
      </section>

      {/* Referral Partner Agreement */}
      <AgreementOverviewSection model="referral" accentHex="#0F766E" />

      {/* Embedded Referral Enquiry Form */}
      <EmbeddedEnquirySection
        defaultModel="referral"
        accentHex="#5FD1BA"
        eyebrow="Referral Registration & Enquiry"
        heading="Register Your Referral Interest."
        description="Introduce contacts across Education, Digital Marketing, and IT & Software — LAX360 handles consultation, quotations, and delivery."
        ctaLabel="Submit Referral Enquiry"
      />
    </div>
  );
}
