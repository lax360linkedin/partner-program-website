import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  ExternalLink,
  FileText,
  Layers,
} from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../../components/motion/FluidShaderCanvas';
import { EditorialHeroStage } from '../../components/motion/HeroMotionVisual';
import { MaskedTextReveal, MagneticWrap, SpotlightCard } from '../../components/motion/MotionPrimitives';
import { InteractiveParticlesCanvas } from '../../components/motion/InteractiveParticlesCanvas';
import {
  CursorSpotlightSection,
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
import { partnershipModels, onboardingJourney, officialCommissionRules } from '../../data/partnershipModels';
import { resourcesList } from '../../data/resourcesData';
import { siteConfig } from '../../config/siteConfig';

const sectionsNav = [
  { id: 'overview', label: 'Overview' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'roles', label: 'Roles & Governance' },
  { id: 'workflow', label: 'Process' },
  { id: 'investment', label: 'Investment & Earnings' },
  { id: 'support', label: 'Support & Portal' },
  { id: 'agreement', label: 'Agreement' },
  { id: 'faqs', label: 'FAQs' },
];

export default function AuthorizedPartnerPage() {
  const model = partnershipModels.authorized;

  useDocumentMeta({
    title: 'Authorized Partner Program',
    description: model.heroDescription,
    path: '/partners/authorized',
  });

  return (
    <div className="bg-ivory-50 text-navy-950">
      {/* Distinctive Deep Navy + Luminous Fluid Blue Hero */}
      <section className="relative overflow-hidden bg-[#081226] pb-14 pt-[96px] text-ivory-50 lg:pb-16 lg:pt-[100px]">
        <FluidShaderCanvas palette="authorized" />
        <InteractiveParticlesCanvas
          mode="constellation"
          color="rgba(140, 180, 240, 0.52)"
          lineColor="rgba(140, 180, 240, 0.16)"
          density={28}
        />
        <div className="container-editorial relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Partner Programs', to: '/partners' },
              { label: 'Authorized Partner' },
            ]}
            tone="dark"
          />
          <div className="mt-5 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow-label text-[#8CB4F0]">{model.label}</span>
              </div>
              <MaskedTextReveal delay={0.1}>
                <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl xl:text-[64px]">
                  <InteractiveSheenHeading tone="dark">{model.headline}</InteractiveSheenHeading>
                </h1>
              </MaskedTextReveal>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-200/80 sm:text-lg">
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
                <Link to={model.ctaTertiary.to} className="btn-outline-light">
                  {model.ctaTertiary.label}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialHeroStage
                image={model.image}
                accentHex="#7FA9EB"
                eyebrowTag="Authorized Collaboration"
                metaChips={['No Delivery Centre', 'Monthly Payout']}
                caption="Sales & Pre-Sales Alignment"
              />
            </div>
          </div>
        </div>

        {/* Authorized Partner Hero Key-Spec Strip */}
        <div className="relative z-10 mt-10 border-t border-ivory-50/12 bg-[#060E1F]/70 backdrop-blur-md">
          <div className="container-editorial grid grid-cols-2 divide-y divide-ivory-50/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { value: '5 Edu Tracks', label: 'Models A–E (lax360.in)' },
              { value: 'Central Tech', label: 'No Independent Delivery Centre' },
              { value: 'First Lead', label: 'Protected Ownership Rules' },
              { value: 'No Minimum', label: 'Monthly Bank / UPI Payout' },
            ].map((s) => (
              <div key={s.label} className="px-4 py-3.5">
                <div className="font-display text-xl font-semibold text-[#8CB4F0]">{s.value}</div>
                <div className="text-[10px] uppercase tracking-[0.13em] text-ivory-200/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Page Navigation */}
      <nav
        aria-label="Authorized Partner sections"
        className="sticky top-[76px] z-30 border-b border-navy-950/12 bg-ivory-50 shadow-sm"
      >
        <div className="container-editorial flex gap-6 overflow-x-auto py-3.5 text-xs font-semibold uppercase tracking-[0.12em]">
          {sectionsNav.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 text-navy-900/70 transition-colors hover:text-[#1F4B8F]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Overview & Photo */}
      <section id="overview" className="scroll-mt-32 py-20 lg:py-24">
        <div className="container-editorial">
          <ModuleHeader
            moduleName="Programme Overview"
            heading={model.overviewHeading}
            description="A business development partnership built for entrepreneurs, sales professionals, consultants, and agencies seeking growth alongside LAX360’s centralized delivery teams."
            accentHex="#1F4B8F"
            className="mb-12"
          />
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-navy-900/75 lg:col-span-6">
              {model.overviewBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="lg:col-span-6">
              <MagneticTiltImage
                src={model.image.src}
                alt={model.image.alt}
                className="aspect-[16/10] w-full rounded-sm border border-navy-950/10 shadow-editorial"
                accentHex="#7FA9EB"
              />
            </div>
          </div>
        </div>

        {/* Why Become an Authorized Partner */}
        <div className="container-editorial mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {model.whyJoin.map((w, idx) => (
            <div key={w.title} className="border-t-2 border-[#1F4B8F] bg-white p-6 shadow-sm">
              <span className="font-mono text-xs text-[#1F4B8F]">0{idx + 1}</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/70">{w.description}</p>
            </div>
          ))}
        </div>

        {/* Verified Education Sub-Models (lax360.in/authorized-partner/education) */}
        <div className="container-editorial mt-16">
          <span className="eyebrow-label text-[#1F4B8F]">Education Division Sub-Models (lax360.in)</span>
          <h3 className="mt-2 font-display text-3xl font-semibold text-navy-950">
            Five Authorized Education Partnership Tracks
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {model.subModels.map((sm) => (
              <div key={sm.code} className="rounded-sm border border-[#1F4B8F]/20 bg-white p-5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1F4B8F]">
                  {sm.code}
                </span>
                <div className="mt-1.5 font-display text-xl font-semibold leading-snug text-navy-950">
                  {sm.name}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/70">{sm.audience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXACT 7 Official Authorized Partner Service Categories */}
      <OfficialServicesShowcase
        mode="authorized"
        id="opportunities"
        accentHex="#1F4B8F"
      />

      {/* Roles & Responsibilities Split */}
      <section id="roles" className="scroll-mt-32 py-20 lg:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <span className="eyebrow-label text-[#1F4B8F]">Clear Role Boundaries</span>
            <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
              Roles, Responsibilities &amp; Governance.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-[#1F4B8F]/25 bg-white p-8">
              <h3 className="font-display text-3xl font-semibold text-[#081226]">
                Handled by Authorized Partner
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-navy-900/80">
                {model.partnerResponsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4B8F]" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-navy-950/15 bg-navy-950 p-8 text-ivory-50">
              <h3 className="font-display text-3xl font-semibold text-champagne-300">
                Handled by LAX360 Pvt Ltd
              </h3>
              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-ivory-200/85">
                {model.lax360Responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" />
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

          {/* Target Customers & Benefits */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-3xl font-semibold text-navy-950">
                Target Customers &amp; Industries
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {model.targetCustomers.map((c) => (
                  <span key={c} className="rounded-sm border border-navy-950/15 bg-white px-3.5 py-2 text-xs font-medium text-navy-900">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-3xl font-semibold text-navy-950">
                Key Partner Benefits
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-navy-900/80">
                {model.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4B8F]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="scroll-mt-32 bg-ivory-100 py-20">
        <div className="container-editorial">
          <span className="eyebrow-label text-[#1F4B8F]">Business Working Process</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950">
            From Opportunity Identification to Eligible Settlement.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {model.workflow.map((w) => (
              <div key={w.step} className="rounded-sm border border-navy-950/10 bg-white p-6">
                <span className="font-mono text-xs font-semibold text-[#1F4B8F]">{w.step}</span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/70">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Slider Estimator & 3-Column Readiness */}
      <section id="investment" className="scroll-mt-32 py-20">
        <div className="container-editorial space-y-14">
          <ScenarioSliderCard mode="authorized" accentHex="#1F4B8F" />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-sm border border-[#1F4B8F]/20 bg-white p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F4B8F]">Column 01 · Eligibility</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950">Who Should Apply</h3>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-navy-900/80">
                {model.eligibility.map((e) => (
                  <li key={e}>• {e}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm border border-[#1F4B8F]/20 bg-white p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F4B8F]">Column 02 · Setup</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950">Workspace &amp; Tools</h3>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-navy-900/80">
                <li>• Standard communication &amp; meeting setup</li>
                <li>• No independent IT delivery centre required</li>
                <li>• Education Training Centres: approved classrooms only</li>
                <li>• Official brand &amp; sales presentation kit</li>
              </ul>
            </div>
            <div className="rounded-sm border border-[#1F4B8F]/20 bg-white p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F4B8F]">Column 03 · Governance</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950">Strict Guardrails</h3>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-navy-900/80">
                <li>• No collecting customer advances/fees without written approval</li>
                <li>• Official quotes &amp; billing issued solely by LAX360</li>
                <li>• 15 days’ written termination notice (final agreement applies)</li>
                <li>• Disputes subject to Chennai, Tamil Nadu courts</li>
              </ul>
            </div>
          </div>

          <div className="rounded-sm border border-navy-950/12 bg-white p-7">
            <span className="eyebrow-label text-[#1F4B8F]">Commercial Disclosure</span>
            <p className="mt-2 text-sm leading-relaxed text-navy-900/75">{model.investmentNote}</p>
          </div>
        </div>
      </section>

      {/* Interactive 5-Tab Authorized Support Matrix */}
      <SupportMatrixTabs
        id="authorized-support"
        eyebrow="LAX360 Support System"
        title="Enablement, Pre-Sales & Governance."
        bgClass="bg-[#081226]"
        accentHex="#8CB4F0"
        tabs={[
          {
            id: 'presales',
            label: 'Pre-Sales & Demos',
            tag: 'Sales Coordination',
            heading: 'Joint Discovery & Demos',
            description: 'Coordinate meetings while LAX360 specialists handle architecture and scoping.',
            items: [
              'Live product demos (CRM, HR, Clinic/Hospital, Billing & POS, ERP)',
              'Technical discovery & feasibility discussions',
              'Official quotation & special pricing requests',
              'Structured deal coordination workflows',
            ],
          },
          {
            id: 'marketing',
            label: 'Marketing Kit',
            tag: 'Brand Collateral',
            heading: 'Approved Sales Assets',
            description: 'Promote eligible solutions using consistent official materials.',
            items: [
              'Official logo files, brochures & pitch posters',
              'Social media & WhatsApp creatives (where supplied)',
              'Authorized partner ID card & certificate templates',
              'Clear guidelines on compliant messaging',
            ],
          },
          {
            id: 'tech',
            label: 'Centralized Tech',
            tag: 'Delivery Backbone',
            heading: 'End-to-End Execution',
            description: 'Your clients receive full engineering quality without building an in-house team.',
            items: [
              'Custom software, 10 web types & Android/iOS apps',
              'Headless SaaS, APIs & third-party integrations',
              'AI workflow automations (WhatsApp, email, CRM)',
              'Post-launch SLA maintenance & customer support',
            ],
          },
          {
            id: 'education',
            label: 'Education & Admin',
            tag: 'Models A–E',
            heading: 'Institutional & Training Support',
            description: 'Aligned for colleges, training institutes, and corporate training partners.',
            items: [
              '53 certification courses across 11 categories',
              'Internships (15/30-day, long-term) & academic projects',
              'Staff/faculty orientation & completion records',
              'Non-guaranteed placement assistance guidance',
            ],
          },
          {
            id: 'portal',
            label: 'Portal & Governance',
            tag: 'Subject to Readiness',
            heading: 'Tracking & Payout Clarity',
            description: 'Existing portal entry at partnerportal.lax360.in.',
            items: [
              'IT Authorized Portal: Leads, Customer & Follow-up workspaces',
              'Proposed deals, demo requests & payout history',
              'First valid lead ownership & monthly bank/UPI payouts',
              'No minimum payout · full-balance early withdrawal',
            ],
          },
        ]}
      />

      {/* Onboarding & Resources */}
      <section className="py-20">
        <div className="container-editorial">
          <h2 className="font-display text-4xl font-semibold text-navy-950">
            Joining &amp; Onboarding Journey
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {onboardingJourney.map((step) => (
              <div key={step.step} className="border-t-2 border-[#1F4B8F] pt-4">
                <span className="font-mono text-xs text-[#1F4B8F]">0{step.step}</span>
                <div className="mt-1 font-display text-lg font-semibold">{step.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-navy-900/70">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <span className="eyebrow-label text-[#1F4B8F]">Official Policy Rules (lax360.in)</span>
            <h3 className="mt-2 font-display text-3xl font-semibold text-navy-950">
              Commission &amp; Settlement Governance
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {officialCommissionRules.map((rule) => (
                <div key={rule.title} className="rounded-sm border border-navy-950/10 bg-white p-6">
                  <h4 className="font-display text-xl font-semibold text-navy-950">{rule.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-navy-900/75">{rule.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 rounded-sm border border-navy-950/12 bg-white p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-[#1F4B8F]" />
              <div>
                <div className="font-semibold text-navy-950">{resourcesList[1].title}</div>
                <div className="text-xs text-navy-900/65">{resourcesList[1].status}</div>
              </div>
            </div>
            <Link to="/resources" className="btn-outline-dark">
              View All Resources
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs & CTA */}
      <section id="faqs" className="scroll-mt-32 bg-ivory-100 py-20">
        <div className="container-editorial max-w-4xl">
          <h2 className="mb-8 font-display text-4xl font-semibold text-navy-950">
            Authorized Partner FAQs
          </h2>
          <FaqAccordion defaultCategory="Authorized Partner" showControls={false} />
        </div>
      </section>

      {/* Authorized Partner Agreement */}
      <AgreementOverviewSection model="authorized" accentHex="#1F4B8F" />

      <EmbeddedEnquirySection
        defaultModel="authorized"
        accentHex="#8CB4F0"
        eyebrow="Authorized Partner Enquiry"
        heading="Ready to Build with LAX360?"
        description="Coordinate business development, demos, and sales alongside LAX360 across Education, Digital Marketing, and IT & Software."
        ctaLabel="Request Authorized Consultation"
      />
    </div>
  );
}
