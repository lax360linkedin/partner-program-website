import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldAlert,
  Calculator,
  MapPin,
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
import { PhaseRoadmap } from '../../components/modules/PhaseRoadmap';
import { LightboxGallery } from '../../components/modules/LightboxGallery';
import { EmbeddedEnquirySection } from '../../components/modules/EmbeddedEnquirySection';
import { AgreementOverviewSection } from '../../components/modules/AgreementOverviewSection';
import { ModuleHeader } from '../../components/modules/ModuleHeader';
import { OfficialServicesShowcase } from '../../components/modules/OfficialServicesShowcase';
import { assetRegistry } from '../../data/assetRegistry';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { StatusTag } from '../../components/common/UIPrimitives';
import { partnershipModels } from '../../data/partnershipModels';

export default function FranchiseOverviewPage() {
  const model = partnershipModels.franchise;

  useDocumentMeta({
    title: 'Franchise Program Overview',
    description: model.heroDescription,
    path: '/franchise',
  });

  return (
    <div className="bg-ivory-50 text-charcoal-950">
      {/* Architectural Charcoal & Molten Champagne Gold Hero */}
      <section className="relative overflow-hidden bg-charcoal-950 pb-14 pt-[96px] text-ivory-50 lg:pb-16 lg:pt-[100px]">
        <FluidShaderCanvas palette="franchise" />
        <InteractiveParticlesCanvas
          mode="dust"
          color="rgba(229, 207, 160, 0.52)"
          density={32}
        />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: 'Franchise Program' }]} tone="dark" />
          <div className="mt-5 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow-label text-champagne-300">{model.label}</span>
              </div>
              <MaskedTextReveal delay={0.1}>
                <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.04] sm:text-6xl xl:text-[64px]">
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
                accentHex="#D4B475"
                eyebrowTag="Franchise Program"
                metaChips={['3 Divisions', 'Agreed Territory']}
                caption="Local Business Establishment"
              />
            </div>
          </div>
        </div>

        {/* Franchise Hero Key-Spec Strip (Zero Unverified Numbers) */}
        <div className="relative z-10 mt-10 border-t border-ivory-50/12 bg-charcoal-950/70 backdrop-blur-md">
          <div className="container-editorial grid grid-cols-2 divide-y divide-ivory-50/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { value: '3 Divisions', label: 'Edu · Digital Marketing · IT' },
              { value: '3 Edu Tiers', label: 'Basic · Standard · Premium' },
              { value: 'Central Dev', label: 'No Local Eng. Team Needed' },
              { value: '5 Phases', label: 'Plan → Set Up → Train → Launch → Grow' },
            ].map((s) => (
              <div key={s.label} className="px-4 py-3.5">
                <div className="font-display text-xl font-semibold text-champagne-300">{s.value}</div>
                <div className="text-[10px] uppercase tracking-[0.13em] text-ivory-200/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prominent Honest Approval Disclosure */}
      <div className="border-b border-amber-700/20 bg-amber-50">
        <div className="container-editorial flex items-start gap-3 py-4 text-xs leading-relaxed text-amber-950 sm:text-sm">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <p>{model.noticeBanner}</p>
        </div>
      </div>

      {/* Overview & Architectural Photo */}
      <section className="py-20 lg:py-24">
        <div className="container-editorial">
          <ModuleHeader
            moduleName="Franchise Programme Overview"
            heading={model.overviewHeading}
            description="Own and operate a branded LAX360 business in your city across Education, Digital Marketing, or IT & Software — backed by structured onboarding, training, and ecosystem support."
            accentHex="#A67E35"
            className="mb-12"
          />
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-charcoal-700 lg:col-span-6">
              {model.overviewBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="relative lg:col-span-6">
              <MagneticTiltImage
                src={model.image.src}
                alt={model.image.alt}
                className="aspect-[16/10] w-full rounded-sm border border-charcoal-950/12 shadow-editorial"
                accentHex="#D4B475"
              />
              <span className="mt-2 block text-right text-[11px] italic text-charcoal-700/80">
                Architectural reference illustration depicting a modern LAX360 franchise workspace.
              </span>
            </div>
          </div>
        </div>

        {/* Establishment Formats */}
        <div className="container-editorial mt-16">
          <h3 className="font-display text-3xl font-semibold text-charcoal-950">
            Establishment Formats
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {model.conceptSpaces.map((sp) => (
              <div key={sp.title} className="rounded-sm border border-charcoal-950/12 bg-white p-6">
                <Building2 className="h-5 w-5 text-champagne-600" />
                <h4 className="mt-3 font-display text-2xl font-semibold text-charcoal-950">
                  {sp.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-700">{sp.description}</p>
                <span className="mt-3 block text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-800">
                  {sp.note}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Education Franchise Tiers (no unapproved prices) + Division Premises/Staffing */}
        <div className="container-editorial mt-16">
          <span className="eyebrow-label text-champagne-600">Education Franchise Formats (lax360.in)</span>
          <h3 className="mt-2 font-display text-3xl font-semibold text-charcoal-950">
            Three Package Tiers — Pricing Available on Consultation
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {model.educationPackages.map((pkg) => (
              <div key={pkg.name} className="rounded-sm border border-champagne-500/35 bg-white p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                  {pkg.subtitle}
                </span>
                <h4 className="mt-1.5 font-display text-2xl font-semibold text-charcoal-950">
                  {pkg.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-700">{pkg.note}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-14 font-display text-3xl font-semibold text-charcoal-950">
            Division-Specific Premises &amp; Staffing Guidelines
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {model.divisionSpecs.map((spec) => (
              <div key={spec.division} className="flex flex-col justify-between rounded-sm border border-charcoal-950/15 bg-white p-6">
                <div>
                  <h4 className="font-display text-2xl font-semibold text-charcoal-950">
                    {spec.division}
                  </h4>
                  <p className="mt-3 text-xs leading-relaxed text-charcoal-700">
                    <strong className="text-charcoal-950">Premises:</strong> {spec.premises}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-700">
                    <strong className="text-charcoal-950">Staffing:</strong> {spec.staffing}
                  </p>
                </div>
                <p className="mt-4 border-t border-charcoal-950/10 pt-3 text-[11px] leading-relaxed text-amber-900">
                  {spec.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXACT 7 Official Franchise Service Categories */}
      <OfficialServicesShowcase
        mode="franchise"
        id="service-opportunities"
        accentHex="#A67E35"
      />

      {/* Numbered 01–05 Why Choose LAX360 Franchise */}
      <section className="bg-ivory-100 py-16">
        <div className="container-editorial">
          <span className="eyebrow-label text-champagne-600">Why Choose LAX360</span>
          <h2 className="mt-2 font-display text-4xl font-semibold text-charcoal-950">
            Five Pillars of the Franchise Model
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-5">
            {[
              { n: '01', t: 'Lower Execution Risk', d: 'Structured brand identity, SOPs & onboarding rather than building from scratch.' },
              { n: '02', t: 'Multi-Division Choice', d: 'Choose Education (53 courses), Digital Marketing, or IT & Software Solutions.' },
              { n: '03', t: 'Centralized IT Delivery', d: 'IT franchisees do not need a full local engineering team to serve SMEs.' },
              { n: '04', t: 'Training & Launch Kit', d: 'Signage standards, brand collateral, and Education faculty training.' },
              { n: '05', t: 'Honest Commercial Terms', d: 'Zero unverified fee or profit promises — finalised strictly on consultation.' },
            ].map((p) => (
              <div key={p.n} className="border-t-2 border-champagne-500 bg-white p-5 shadow-sm">
                <span className="font-mono text-xs font-semibold text-champagne-600">{p.n}</span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-charcoal-950">{p.t}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal-700">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 6-Tab Franchise Support Matrix */}
      <SupportMatrixTabs
        id="franchise-support"
        eyebrow="Franchisee Support Matrix"
        title="Six Pillars of Franchise Enablement."
        bgClass="bg-charcoal-950"
        accentHex="#D4B475"
        tabs={[
          {
            id: 'corporate',
            label: 'Corporate & Brand',
            tag: 'Standards & Identity',
            heading: 'Brand & Operational Framework',
            items: [
              'Approved LAX360 signage & visual identity guidelines',
              'Multi-city ecosystem credibility (Salem · Bangalore · Mumbai)',
              'Formal agreement framing territory & governance',
              'Centralised compliance & ethical claim standards',
            ],
          },
          {
            id: 'academic',
            label: 'Academic & Training',
            tag: 'Education Division',
            heading: 'Curriculum & Faculty Orientation',
            items: [
              '53 certification courses across 11 categories',
              '15/30-day & long-term internships + academic projects',
              'Faculty/staff orientation & 24-document kit (Education)',
              'Non-guaranteed placement assistance guidance',
            ],
          },
          {
            id: 'marketing',
            label: 'Marketing & SEO',
            tag: 'Lead Generation',
            heading: 'Digital Visibility & Collateral',
            items: [
              'Approved posters, brochures & social/WhatsApp creatives',
              'Local SEO, profile listings & review-management playbooks',
              'Paid advertising capability (Meta, Google, LinkedIn, Snapchat)',
              'Strict rule: no guaranteed campaign result promises',
            ],
          },
          {
            id: 'launch',
            label: 'Launch',
            tag: 'Opening Readiness',
            heading: 'Guided Launch Preparation',
            items: [
              'Workspace planning & layout direction by division',
              'Brand kit, ID/certificate & stationery templates',
              'Coordinated inauguration & local launch guidance',
              'Pre-launch readiness checklist prior to go-live',
            ],
          },
          {
            id: 'technical',
            label: 'Technical & IT',
            tag: 'Centralized Delivery',
            heading: 'Engineering Without Local Dev Overhead',
            items: [
              'Centralized delivery for custom software, web & mobile apps',
              'Own product suite: CRM, HR, Clinic/Hospital, Billing & POS, ERP',
              'Live AI workflow automations (WhatsApp, email, CRM)',
              'IT & Software franchise needs BD/coordination staff, not a dev team',
            ],
          },
          {
            id: 'admin',
            label: 'Admin & CRM',
            tag: 'Operations Tools',
            heading: 'Structured Management Guidance',
            items: [
              'Staffing role profiles per chosen division',
              'Education CRM (where ready): Enquiry, Batch, Fee & Cert tracking',
              'Dedicated franchise portal tooling planned post-approval',
              'Ongoing review & ecosystem update sessions',
            ],
          },
        ]}
      />

      {/* Investment Table Framework + Interactive Franchise Slider Calculator */}
      <section className="py-20">
        <div className="container-editorial space-y-16">
          <ScenarioSliderCard mode="franchise" accentHex="#D4B475" />

          {/* 3-Column Eligibility · Infrastructure · Equipment Checklist */}
          <div>
            <span className="eyebrow-label text-champagne-600">Space, Team &amp; Readiness</span>
            <h2 className="mt-2 font-display text-4xl font-semibold text-charcoal-950">
              Eligibility, Infrastructure &amp; Equipment Matrix
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="rounded-sm border border-charcoal-950/15 bg-white p-7">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                  Column 01 · Eligibility
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold">Candidate Readiness</h3>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-charcoal-700">
                  {model.eligibility.map((e) => (
                    <li key={e}>• {e}</li>
                  ))}
                  <li>• Commitment to agreed territory &amp; brand standards</li>
                </ul>
              </div>
              <div className="rounded-sm border border-charcoal-950/15 bg-white p-7">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                  Column 02 · Rooms &amp; Zones
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold">Space &amp; Zone Guidelines</h3>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-charcoal-700">
                  <li>• <strong>Education:</strong> Reception, classrooms, computer lab, faculty room, safety compliance</li>
                  <li>• <strong>Digital Marketing:</strong> Small office, creative desk, secure client data zone</li>
                  <li>• <strong>IT &amp; Software:</strong> Reception, meeting &amp; demo area, BD workspace</li>
                  <li>• Exact sq.ft. confirmed per approved format (no unverified min)</li>
                </ul>
              </div>
              <div className="rounded-sm border border-charcoal-950/15 bg-white p-7">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                  Column 03 · Equipment
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold">Technology &amp; Setup</h3>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-charcoal-700">
                  <li>• Reliable high-speed broadband &amp; power backup</li>
                  <li>• Workstations / lab computers (qty by division)</li>
                  <li>• Smart TV / projector / demo display screen</li>
                  <li>• Licensed software, printer/scanner &amp; approved signage</li>
                  <li>• Fire &amp; electrical safety equipment (Education)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Roles Split */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-charcoal-950/15 bg-white p-8">
              <h3 className="font-display text-3xl font-semibold">Franchise Responsibilities</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal-700">
                {model.partnerResponsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm bg-charcoal-950 p-8 text-ivory-50">
              <h3 className="font-display text-3xl font-semibold text-champagne-300">
                LAX360 Support
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory-200/85">
                {model.lax360Responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Phase Launch Roadmap */}
      <section className="bg-ivory-100 py-20">
        <div className="container-editorial">
          <PhaseRoadmap
            eyebrow="8-Step Official Onboarding Mapped"
            title="Five-Phase Franchise Launch Roadmap."
            accentHex="#A67E35"
            phases={[
              { phase: 'Plan', stepsRange: 'Steps 1–3', items: ['Explore divisions & formats', 'Submit franchise enquiry', 'Initial consultation'] },
              { phase: 'Verify', stepsRange: 'Steps 4–5', items: ['Territory & premises check', 'Eligibility & profile review', 'Commercial discussion'] },
              { phase: 'Agree', stepsRange: 'Steps 6–7', items: ['Review final agreement', 'Formal management approval', 'Sign-off & authorization'] },
              { phase: 'Set Up', stepsRange: 'Pre-Launch', items: ['Office / lab & signage prep', 'IT, internet & team setup', 'Brand kit & training'] },
              { phase: 'Grow', stepsRange: 'Ongoing', items: ['Local outreach & campaigns', 'Centralized IT collaboration', 'Ongoing review & support'] },
            ]}
          />

          <div className="mt-10 flex items-start gap-3 rounded-sm border border-dashed border-charcoal-950/25 bg-white p-6">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-champagne-600" />
            <div>
              <h3 className="font-semibold text-charcoal-950">
                Franchise Network &amp; Territory Enquiries
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-charcoal-700">
                Territory availability and location details are shared directly during consultation
                for your preferred city.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Gallery + Lightbox */}
      <LightboxGallery
        eyebrow="Environment Gallery"
        title="Spaces & Division Environments."
        subtitle="Click any image to view larger. Architectural reference interiors representing LAX360 franchise workspaces and training studios."
        bgClass="bg-white"
        items={[
          { title: 'Reception & Lounge', tag: 'Franchise', image: assetRegistry.franchiseCenter, caption: 'Executive reception and consultation atmosphere.' },
          { title: 'Education Training Studio', tag: 'Education', image: assetRegistry.educationTraining, caption: 'Reference aesthetic for classrooms and computer lab environments.' },
          { title: 'IT & Demo Workspace', tag: 'IT & Software', image: assetRegistry.softwareIt, caption: 'Client consultation and solution demo desk (centralized dev delivery).' },
          { title: 'Digital Strategy Studio', tag: 'Digital Marketing', image: assetRegistry.digitalMarketing, caption: 'Creative campaign planning and client coordination room.' },
        ]}
      />

      {/* FAQs & Final CTA */}
      <section className="py-20">
        <div className="container-editorial max-w-4xl">
          <h2 className="mb-8 font-display text-4xl font-semibold text-charcoal-950">
            Franchise FAQs
          </h2>
          <FaqAccordion defaultCategory="Franchise" showControls={false} />
        </div>
      </section>

      {/* Franchise Agreement */}
      <AgreementOverviewSection model="franchise" accentHex="#A67E35" />

      <EmbeddedEnquirySection
        defaultModel="franchise"
        accentHex="#D4B475"
        eyebrow="Franchise Consultation"
        heading="Start a Franchise Consultation."
        description="Share your preferred city, chosen division (Education, Digital Marketing, or IT & Software), and background to request a consultation."
        ctaLabel="Request Franchise Consultation"
      />
    </div>
  );
}
