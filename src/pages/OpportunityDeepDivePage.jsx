import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../components/motion/FluidShaderCanvas';
import { EditorialHeroStage } from '../components/motion/HeroMotionVisual';
import { InteractiveSheenHeading, MagneticTiltImage } from '../components/motion/InteractiveEffects';
import { ModuleHeader } from '../components/modules/ModuleHeader';
import { SupportMatrixTabs } from '../components/modules/SupportMatrixTabs';
import { PhaseRoadmap } from '../components/modules/PhaseRoadmap';
import { AgreementOverviewSection } from '../components/modules/AgreementOverviewSection';
import { EmbeddedEnquirySection } from '../components/modules/EmbeddedEnquirySection';
import {
  ServiceReferralCalculator,
  ServiceAuthorizedCalculator,
  ServiceFranchiseCalculator,
} from '../components/calculators/ServiceCalculators';
import { getOpportunity, getOpportunitiesByModel } from '../data/divisionOpportunities';
import {
  divisionBySlug,
  softwareServiceGroups,
  ownedSoftwareProducts,
  websiteTypes,
  educationCourseCategories,
  digitalMarketingCoreServices,
  technologyPartnersNote,
} from '../data/businessDivisions';
import { serviceSupportTabs, serviceHeroSpecs } from '../data/servicePageConfigs';

export default function OpportunityDeepDivePage({ modelProp }) {
  const { division } = useParams();
  const model = modelProp;
  const opp = getOpportunity(model, division);
  const div = divisionBySlug[division];
  const siblings = getOpportunitiesByModel(model).filter((o) => o.division !== division);

  useDocumentMeta({
    title: opp ? opp.title : 'Opportunity Not Found',
    description: opp ? opp.overview : 'Requested business opportunity was not found.',
    path: opp ? opp.path : '/',
  });

  if (!opp || !div) {
    return (
      <div className="container-editorial pb-24 pt-[124px] text-center">
        <h1 className="font-display text-4xl font-semibold text-navy-950">Opportunity Not Found</h1>
        <Link to="/" className="btn-primary-navy mt-8">
          <ArrowLeft className="h-4 w-4" /> Return Home
        </Link>
      </div>
    );
  }

  const modelLabel =
    model === 'referral'
      ? 'Referral Partner'
      : model === 'authorized'
      ? 'Authorized Partner'
      : 'Franchise';
  const modelBack =
    model === 'referral'
      ? '/partners/referral'
      : model === 'authorized'
      ? '/partners/authorized'
      : '/franchise';

  const heroSpecs = serviceHeroSpecs[model]?.[division] || [];
  const supportTabs = serviceSupportTabs[division] || [];

  const sectionLinks = [
    { id: 'overview', label: 'Overview' },
    { id: 'workflow', label: 'Working Process' },
    { id: 'responsibilities', label: 'Responsibilities' },
    { id: 'service-calculator', label: model === 'franchise' ? 'Packages & ROI' : 'Investment & Earnings' },
    { id: 'service-support', label: 'Support' },
    { id: 'agreement', label: 'Agreement' },
    { id: 'faqs', label: 'FAQs' },
  ];

  const roadmapPhases =
    model === 'referral'
      ? [
          { phase: 'Register', stepsRange: 'Step 01', items: ['Submit referral interest', 'Confirm policy terms', 'Receive sharing kit'] },
          { phase: 'Identify', stepsRange: 'Step 02', items: [`Spot ${div.shortName} needs`, 'Obtain prospect consent', 'Note key requirement'] },
          { phase: 'Refer', stepsRange: 'Step 03', items: ['Log lead accurately', 'Lock first-valid ownership', 'Track status updates'] },
          { phase: 'Deliver', stepsRange: 'Step 04', items: ['LAX360 runs discovery', 'Quotes & direct billing', 'Full delivery by LAX360'] },
          { phase: 'Settle', stepsRange: 'Step 05', items: ['Verify client payment', 'Monthly consolidation', 'Bank / UPI payout'] },
        ]
      : model === 'authorized'
      ? [
          { phase: 'Apply', stepsRange: 'Steps 1–2', items: ['Submit partner enquiry', 'Select service focus', 'Initial consultation'] },
          { phase: 'Verify', stepsRange: 'Steps 3–4', items: ['Profile & eligibility check', 'Review partner terms', 'Management approval'] },
          { phase: 'Onboard', stepsRange: 'Steps 5–6', items: ['Access brand & sales kit', 'Product / demo briefing', 'Portal setup (if enabled)'] },
          { phase: 'Develop', stepsRange: 'Ongoing', items: [`Prospect ${div.shortName} clients`, 'Joint discovery & demos', 'LAX360 quotes & delivery'] },
          { phase: 'Earn', stepsRange: 'Monthly', items: ['Track deal progress', 'Verified payment receipt', 'Monthly bank / UPI payout'] },
        ]
      : [
          { phase: 'Plan', stepsRange: 'Phase 01', items: [`Choose ${div.shortName} package`, 'Assess local city demand', 'Initial consultation'] },
          { phase: 'Verify', stepsRange: 'Phase 02', items: ['Territory & premises check', 'Eligibility & readiness', 'Commercial walkthrough'] },
          { phase: 'Agree', stepsRange: 'Phase 03', items: ['Review Franchise Agreement', 'Management approval', 'Sign-off & authorization'] },
          { phase: 'Set Up', stepsRange: 'Phase 04', items: ['Fit-out, signage & systems', 'Team / faculty onboarding', 'Launch marketing prep'] },
          { phase: 'Grow', stepsRange: 'Phase 05', items: ['Local outreach & sales', 'Central delivery / academic support', 'Ongoing review'] },
        ];

  return (
    <div className="bg-ivory-50 text-navy-950">
      {/* 1. Thematic Fluid Hero + Key-Spec Strip */}
      <section className={`relative overflow-hidden ${div.surfaceBg} pt-[96px] text-ivory-50 lg:pt-[100px]`}>
        <FluidShaderCanvas palette={div.id} />
        <div className="container-editorial relative z-10 pb-12">
          <Breadcrumbs
            items={[
              { label: modelLabel, to: modelBack },
              { label: div.shortName },
            ]}
            tone="dark"
          />
          <div className="mt-5 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow-label" style={{ color: div.accentHex }}>
                {opp.eyebrow}
              </span>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.06] sm:text-5xl xl:text-[58px]">
                <InteractiveSheenHeading tone="dark">{opp.title}</InteractiveSheenHeading>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/85">
                {opp.overview}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#service-calculator" className="btn-primary-champagne">
                  <span>{model === 'franchise' ? 'Explore Packages & ROI' : 'Estimate Earnings'}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#enquire" className="btn-outline-light">
                  Book Consultation
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <EditorialHeroStage
                image={div.image}
                accentHex={div.accentHex}
                eyebrowTag={modelLabel}
                metaChips={[div.shortName]}
              />
            </div>
          </div>
        </div>

        {heroSpecs.length > 0 && (
          <div className="relative z-10 border-t border-ivory-50/12 bg-black/35 backdrop-blur-md">
            <div className="container-editorial grid grid-cols-2 divide-y divide-ivory-50/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {heroSpecs.map((s) => (
                <div key={s.label} className="px-4 py-3.5">
                  <div className="font-display text-xl font-semibold" style={{ color: div.accentHex }}>
                    {s.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.13em] text-ivory-200/70">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 2. Sticky Page Navigation */}
      <nav
        aria-label="Service opportunity sections"
        className="sticky top-[76px] z-30 border-b border-navy-950/12 bg-ivory-50 shadow-sm"
      >
        <div className="container-editorial flex gap-6 overflow-x-auto py-3.5 text-xs font-semibold uppercase tracking-[0.12em]">
          {sectionLinks.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 text-navy-900/70 transition-colors hover:text-navy-950"
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 3. Opportunity Overview + Visual */}
      <section id="overview" className="scroll-mt-32 py-16 lg:py-20">
        <div className="container-editorial">
          <ModuleHeader
            moduleName={`${modelLabel} · ${div.shortName}`}
            heading={`Your ${div.shortName} ${modelLabel} Opportunity.`}
            description={opp.marketOpportunity}
            accentHex={div.accentHex}
            className="mb-12"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <MagneticTiltImage
                src={div.image.src}
                alt={div.image.alt}
                className="aspect-[16/10] w-full rounded-sm border border-navy-950/12 shadow-editorial"
                accentHex={div.accentHex}
              />
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              {[
                { tag: 'What It Involves', body: opp.whatItInvolves },
                { tag: 'Business Development', body: opp.businessDevelopment },
                { tag: 'Customer Acquisition', body: opp.customerAcquisition },
                { tag: 'Earning & Commercials', body: opp.earningOpportunity },
              ].map((block) => (
                <div key={block.tag} className="rounded-sm border border-navy-950/12 bg-white p-6">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                    {block.tag}
                  </span>
                  <p className="mt-2.5 text-xs leading-relaxed text-navy-900/80">{block.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Working Process */}
      <section id="workflow" className="scroll-mt-32 bg-ivory-100 py-16 lg:py-20">
        <div className="container-editorial">
          <ModuleHeader
            moduleName="Working Process"
            heading="From Opportunity Identification to Outcome."
            description={opp.salesDeliveryProcess}
            accentHex={div.accentHex}
            className="mb-10"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {opp.howItWorks.map((step, i) => (
              <div key={step} className="border-t-2 border-champagne-500 bg-white p-5 shadow-sm">
                <span className="font-mono text-xs font-semibold text-champagne-600">0{i + 1}</span>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/80">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Responsibilities + Readiness Matrix */}
      <section id="responsibilities" className="scroll-mt-32 py-16 lg:py-20">
        <div className="container-editorial space-y-12">
          <ModuleHeader
            moduleName="Roles & Readiness"
            heading="Clear Responsibilities & Eligibility."
            description="Understand exactly what you manage and what LAX360 Pvt Ltd executes on your behalf."
            accentHex={div.accentHex}
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-navy-950/12 bg-white p-8">
              <h3 className="font-display text-3xl font-semibold text-navy-950">
                {modelLabel} Responsibilities
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-navy-900/80">
                {opp.partnerResponsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm bg-navy-950 p-8 text-ivory-50">
              <h3 className="font-display text-3xl font-semibold text-champagne-300">
                LAX360 Pvt Ltd Responsibilities
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory-200/85">
                {opp.lax360Responsibilities.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-400" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { tag: 'Eligibility & Requirements', body: opp.eligibility },
              { tag: 'Investment & Fee Policy', body: opp.investmentRequirement },
              { tag: 'Training & Marketing Support', body: `${opp.trainingSupport} ${opp.techMarketingSupport}` },
            ].map((card) => (
              <div key={card.tag} className="rounded-sm border border-navy-950/12 bg-white p-6">
                <h4 className="font-display text-2xl font-semibold text-navy-950">{card.tag}</h4>
                <p className="mt-2.5 text-xs leading-relaxed text-navy-900/75">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="rounded-sm border border-navy-950/12 bg-white p-7">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                  Target Customers
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {opp.targetCustomers.map((c) => (
                    <span key={c} className="rounded-sm bg-ivory-100 px-3 py-1.5 text-xs font-medium text-navy-950">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                  Applicable Industries
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {opp.industries.map((ind) => (
                    <span key={ind} className="rounded-sm border border-navy-950/12 px-3 py-1.5 text-xs font-medium text-navy-900">
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dedicated Service-Wise Interactive Calculator */}
      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="container-editorial">
          {model === 'referral' && <ServiceReferralCalculator division={division} />}
          {model === 'authorized' && <ServiceAuthorizedCalculator division={division} />}
          {model === 'franchise' && <ServiceFranchiseCalculator division={division} />}
        </div>
      </section>

      {/* 7. Service-Specific Support Matrix */}
      {supportTabs.length > 0 && (
        <SupportMatrixTabs
          id="service-support"
          eyebrow={`${div.shortName} Enablement`}
          title={`How LAX360 Supports Your ${div.shortName} Growth.`}
          bgClass={div.surfaceBg}
          accentHex={div.accentHex}
          tabs={supportTabs}
        />
      )}

      {/* 8. 5-Phase Onboarding & Launch Roadmap */}
      <section className="bg-ivory-50 py-16 lg:py-20">
        <div className="container-editorial">
          <PhaseRoadmap
            eyebrow={`${modelLabel} Journey`}
            title={`Five-Phase ${div.shortName} Onboarding Roadmap.`}
            accentHex={div.accentHex}
            phases={roadmapPhases}
          />
        </div>
      </section>

      {/* 9. Complete Official Service Portfolio */}
      <section className="bg-ivory-100 py-16 lg:py-20">
        <div className="container-editorial space-y-10">
          {division === 'software-it' && (
            <>
              <ModuleHeader
                moduleName="Official IT Portfolio"
                heading="40 Software & IT Services + 11 Owned Products"
                description="Every service and proprietary application below is backed by LAX360’s centralized engineering and delivery teams."
                accentHex={div.accentHex}
              />
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {softwareServiceGroups.map((g) => (
                  <div key={g.group} className="rounded-sm border border-navy-950/12 bg-white p-6">
                    <div className="flex items-center justify-between border-b border-navy-950/10 pb-2.5">
                      <h3 className="font-display text-xl font-semibold text-navy-950">{g.group}</h3>
                      <span className="font-mono text-xs text-champagne-600">{g.count}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs text-navy-900/80">
                      {g.items.map((it) => (
                        <li key={it}>• {it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="rounded-sm border border-navy-950/12 bg-white p-7">
                <h3 className="font-display text-2xl font-semibold text-navy-950">11 Owned LAX360 Products</h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {ownedSoftwareProducts.map((p) => (
                    <div key={p.name} className="rounded-sm bg-ivory-50 p-3.5 text-xs">
                      <div className="font-semibold text-navy-950">{p.name}</div>
                      <p className="mt-1 text-navy-900/70">{p.summary}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {websiteTypes.map((wt) => (
                    <span key={wt} className="rounded-sm border border-navy-950/12 px-2.5 py-1 text-[11px] font-medium">
                      {wt}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-amber-900">{technologyPartnersNote.disclaimer}</p>
              </div>
            </>
          )}

          {division === 'education-training' && (
            <>
              <ModuleHeader
                moduleName="Official Education Syllabus"
                heading="53 Certification Courses Across 11 Categories"
                description="Comprehensive technical and digital curriculum paired with internships, academic projects, workshops, and corporate training."
                accentHex={div.accentHex}
              />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {educationCourseCategories.map((g) => (
                  <div key={g.category} className="rounded-sm border border-navy-950/12 bg-white p-5">
                    <h3 className="font-display text-xl font-semibold text-navy-950">{g.category}</h3>
                    <ul className="mt-2.5 space-y-1 text-xs text-navy-900/80">
                      {g.courses.map((c) => <li key={c}>• {c}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}

          {division === 'digital-marketing' && (
            <>
              <ModuleHeader
                moduleName="Official Marketing Capabilities"
                heading="Five Core Digital Marketing Pillars"
                description="Multi-channel visibility, creative production, SEO, and paid advertising delivered with transparent reporting."
                accentHex={div.accentHex}
              />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {digitalMarketingCoreServices.map((dm) => (
                  <div key={dm.title} className="rounded-sm border border-navy-950/12 bg-white p-6">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">{dm.group}</span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">{dm.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-navy-900/75">{dm.detail}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 10. Dedicated Agreement Overview */}
      <AgreementOverviewSection
        model={model}
        accentHex={model === 'referral' ? '#0F766E' : model === 'authorized' ? '#1F4B8F' : '#A67E35'}
      />

      {/* 11. Service x Model FAQs & Sibling Opportunities */}
      <section id="faqs" className="scroll-mt-32 bg-ivory-100 py-16 lg:py-20">
        <div className="container-editorial space-y-14">
          {opp.faqs && opp.faqs.length > 0 && (
            <div className="max-w-3xl">
              <ModuleHeader
                moduleName="Common Questions"
                heading={`${div.shortName} ${modelLabel} FAQs.`}
                accentHex={div.accentHex}
                className="mb-8"
              />
              <div className="divide-y divide-navy-950/10 rounded-sm border border-navy-950/12 bg-white">
                {opp.faqs.map((f) => (
                  <div key={f.q} className="p-6">
                    <h3 className="font-display text-xl font-semibold text-navy-950">{f.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-900/75">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-navy-950/12 pt-12">
            <h2 className="font-display text-3xl font-semibold text-navy-950">
              Other {modelLabel} Opportunities
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {siblings.map((s) => (
                <Link
                  key={s.key}
                  to={s.path}
                  className="group rounded-sm border border-navy-950/12 bg-white p-6 transition-colors hover:border-champagne-500"
                >
                  <Layers className="h-4 w-4 text-champagne-600" />
                  <h3 className="mt-2 font-display text-2xl font-semibold text-navy-950 group-hover:text-champagne-600">
                    {s.shortTitle}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-navy-900/70">{s.overview}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. Embedded Consultation & Enquiry */}
      <EmbeddedEnquirySection
        defaultModel={model}
        accentHex={div.accentHex}
        eyebrow={`${modelLabel} · ${div.shortName}`}
        heading={`Enquire About ${opp.shortTitle}.`}
        description="Submit your interest for a focused consultation covering eligibility, official terms, and onboarding."
        ctaLabel="Request Consultation"
      />
    </div>
  );
}
