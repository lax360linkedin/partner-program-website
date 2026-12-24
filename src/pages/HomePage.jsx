import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  ShieldCheck,
  TrendingUp,
  Users,
  Headphones,
  BookOpen,
  FileText,
  Sparkles,
  Search,
  Clock,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { FluidShaderCanvas } from '../components/motion/FluidShaderCanvas';
import { HomeEditorialHeroVisual } from '../components/motion/HeroMotionVisual';
import {
  MaskedTextReveal,
  ParallaxImage,
  MagneticWrap,
  SpotlightCard,
  KineticMarquee,
} from '../components/motion/MotionPrimitives';
import { InteractiveParticlesCanvas } from '../components/motion/InteractiveParticlesCanvas';
import {
  CursorSpotlightSection,
  InteractiveSheenHeading,
  MagneticTiltImage,
} from '../components/motion/InteractiveEffects';
import { SupportMatrixTabs } from '../components/modules/SupportMatrixTabs';
import { LightboxGallery } from '../components/modules/LightboxGallery';
import { EmbeddedEnquirySection } from '../components/modules/EmbeddedEnquirySection';
import { OfficialServicesShowcase } from '../components/modules/OfficialServicesShowcase';
import { SectionReveal, StatusTag } from '../components/common/UIPrimitives';
import { ComparisonMatrix } from '../components/comparison/ComparisonMatrix';
import { FaqAccordion } from '../components/common/FaqAccordion';
import {
  partnershipModelList,
  onboardingJourney,
  whoCanJoinCategories,
  ecosystemPillars,
} from '../data/partnershipModels';
import { resourcesList } from '../data/resourcesData';
import { assetRegistry } from '../data/assetRegistry';
import { siteConfig } from '../config/siteConfig';

export default function HomePage() {
  useDocumentMeta({
    title: 'One Ecosystem. Multiple Opportunities.',
    description:
      'Discover Authorized Partner, Referral Partner, and Franchise opportunities across Software & IT, AI & Automation, Education & Training, and Digital Marketing with LAX360 Pvt Ltd.',
    path: '/',
  });

  const heroRef = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <div className="bg-ivory-50 text-navy-950">
      {/* 10.1 CINEMATIC HERO SECTION — Custom GLSL Liquid Silk Shader + Kinetic Editorial Portal */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-navy-950 pt-[76px] text-ivory-50"
      >
        <FluidShaderCanvas palette="home" />
        <InteractiveParticlesCanvas
          mode="constellation"
          color="rgba(229, 207, 160, 0.52)"
          lineColor="rgba(212, 180, 117, 0.14)"
          density={28}
        />
        <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />

        <div className="container-editorial relative z-10 grid grid-cols-1 items-start gap-8 pb-10 pt-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-12 lg:pt-6">
          {/* Editorial Copy Column with Masked Typography Choreography */}
          <div className="lg:col-span-6 lg:pt-2">
            <MaskedTextReveal delay={0.05}>
              <span className="eyebrow-label text-champagne-300">
                LAX360 Partner &amp; Franchise Program
              </span>
            </MaskedTextReveal>
            <h1 className="mt-3.5 font-display text-5xl font-semibold leading-[1.03] tracking-[-0.01em] text-ivory-50 sm:text-6xl lg:text-[58px] xl:text-[62px]">
              <MaskedTextReveal delay={0.14}>
                <InteractiveSheenHeading tone="dark">One Ecosystem.</InteractiveSheenHeading>
              </MaskedTextReveal>
              <MaskedTextReveal delay={0.24}>
                <span className="italic text-champagne-300">Multiple Opportunities.</span>
              </MaskedTextReveal>
              <MaskedTextReveal delay={0.34}>Limitless Ambition.</MaskedTextReveal>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-200/85 sm:text-base"
            >
              Discover a new way to build, collaborate and grow through LAX360&rsquo;s technology,
              artificial intelligence, education and digital business ecosystem. Explore partnership
              and franchise opportunities designed for different entrepreneurial ambitions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <MagneticWrap>
                <Link to="/opportunities" className="btn-primary-champagne">
                  <span>Explore Business Opportunities</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </MagneticWrap>
              <MagneticWrap strength={0.14}>
                <Link to="/partners/compare" className="btn-outline-light">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Find Your Partnership Model</span>
                </Link>
              </MagneticWrap>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.64 }}
              className="mt-4 flex flex-wrap items-center gap-6 text-xs text-ivory-200/75"
            >
              <Link to="/consultation" className="link-underline font-semibold uppercase tracking-[0.14em] text-champagne-300">
                Book a Consultation
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.externalLinks.partnerPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline uppercase tracking-[0.12em] text-ivory-200/75"
              >
                Existing Partner Login
              </a>
            </motion.div>
          </div>

          {/* Frameless Kinetic Editorial Portal Composition */}
          <div className="lg:col-span-6">
            <HomeEditorialHeroVisual onHoverLabel={(lbl) => setSelectedNode(lbl)} />

            <div className="mt-2 flex items-center justify-center gap-2 text-[11px] text-ivory-200/75 lg:justify-start">
              <span className="h-1.5 w-1.5 rounded-full bg-champagne-400" aria-hidden="true" />
              <span>
                {selectedNode
                  ? `Exploring: ${selectedNode}`
                  : 'Hover any orbital pathway to preview · Click to navigate'}
              </span>
            </div>

            {/* Equivalent Accessible HTML Navigation Rail */}
            <nav
              aria-label="Direct ecosystem pathways"
              className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {[
                { label: 'Referral Partner', to: '/partners/referral' },
                { label: 'Authorized Partner', to: '/partners/authorized' },
                { label: 'Franchise', to: '/franchise' },
                { label: 'Education', to: '/opportunities/education-training' },
                { label: 'Digital Marketing', to: '/opportunities/digital-marketing' },
                { label: 'IT & Software', to: '/opportunities/software-it' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-sm border border-ivory-50/15 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ivory-100/85 backdrop-blur-sm transition-colors hover:border-champagne-400/60 hover:text-champagne-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Hero Key-Spec Trust Strip (verified lax360.in facts only) */}
        <div className="relative z-10 border-t border-ivory-50/12 bg-navy-950/65 backdrop-blur-md">
          <div className="container-editorial grid grid-cols-2 divide-y divide-ivory-50/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { value: '3 Models', label: 'Referral · Authorized · Franchise' },
              { value: '7 Services', label: 'Core & Upcoming Categories' },
              { value: '53 Courses', label: 'Across 11 Certification Categories' },
              { value: '3 Branches', label: 'Salem · Bangalore · Mumbai' },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-3.5 text-center sm:text-left">
                <div className="font-display text-xl font-semibold text-champagne-300 sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ivory-200/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10.2 EXPLORE PARTNERSHIP MODELS — Large Editorial Panels */}
      <section className="py-20 lg:py-28">
        <div className="container-editorial">
          <SectionReveal className="flex flex-col justify-between gap-6 border-b border-navy-950/12 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-label text-champagne-600">Partnership Pathways</span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">
                Three Paths. One Powerful Business Ecosystem.
              </h2>
            </div>
            <Link
              to="/partners/compare"
              className="link-underline shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950"
            >
              Compare All Three Models
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </SectionReveal>

          <div className="mt-12 space-y-8">
            {partnershipModelList.map((model, index) => {
              const reversed = index === 1;
              return (
                <SectionReveal
                  key={model.id}
                  delay={index * 0.06}
                  className="group grid grid-cols-1 overflow-hidden rounded-sm border border-navy-950/12 bg-white shadow-editorial lg:grid-cols-12"
                >
                  <div
                    className={`relative min-h-[290px] overflow-hidden lg:col-span-7 lg:min-h-[420px] ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <ParallaxImage
                      src={model.image.src}
                      alt={model.image.alt}
                      className="h-full w-full"
                      offset={24}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:p-12 ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                        Pathway 0{index + 1} · {model.shortTitle}
                      </span>
                      <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy-950 sm:text-4xl">
                        {model.headline}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-navy-900/75 sm:text-base">
                        {model.shortDescription}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-navy-950/10 pt-6">
                      <Link
                        to={model.to}
                        className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 transition-colors hover:text-champagne-600"
                      >
                        <span>
                          Explore{' '}
                          {model.id === 'franchise'
                            ? 'Franchise Opportunities'
                            : `${model.shortTitle}ship`}
                        </span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10.3 & 10.4 EXACT 7 OFFICIAL SERVICE CATEGORIES (3 Active + 4 Under Development) */}
      <OfficialServicesShowcase
        mode="home"
        id="official-services"
        accentHex="#C49A4B"
      />

      {/* 10.5 PARTNERSHIP COMPARISON */}
      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="container-editorial">
          <SectionReveal className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-label text-champagne-600">Side-by-Side Comparison</span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">
                Choose the Right Way to Partner.
              </h2>
            </div>
            <Link to="/partners/compare#finder" className="btn-primary-navy shrink-0">
              Launch Model Finder
              <Compass className="h-4 w-4" />
            </Link>
          </SectionReveal>

          <ComparisonMatrix compact />
        </div>
      </section>

      {/* 10.6 WHY PARTNER WITH LAX360 */}
      <section className="py-20 lg:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <span className="eyebrow-label text-champagne-600">Why LAX360</span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">
                More Than a Partnership. A Business Ecosystem.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-navy-900/75">
                Instead of limiting you to a single narrow offering, LAX360 brings structured
                pathways, multi-division capabilities, and clear role boundaries together under one
                long-term platform.
              </p>
              <div className="mt-8 overflow-hidden rounded-sm border border-navy-950/10">
                <MagneticTiltImage
                  src={assetRegistry.consultationLounge.src}
                  alt={assetRegistry.consultationLounge.alt}
                  className="aspect-[16/10] w-full"
                  accentHex="#D4B475"
                />
              </div>
            </SectionReveal>

            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
              {ecosystemPillars.map((pillar, i) => (
                <SectionReveal
                  key={pillar.title}
                  delay={i * 0.04}
                  className="border-t border-navy-950/15 pt-5"
                >
                  <span className="font-mono text-[11px] font-medium text-champagne-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-navy-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-900/70">
                    {pillar.description}
                  </p>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10.7 WHO CAN JOIN US */}
      <CursorSpotlightSection className="bg-navy-950 py-20 text-ivory-50 lg:py-24">
        <div className="container-editorial">
          <SectionReveal className="max-w-3xl">
            <span className="eyebrow-label text-champagne-300">Open to Diverse Profiles</span>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              <InteractiveSheenHeading tone="dark">
                Who Can Join the LAX360 Ecosystem?
              </InteractiveSheenHeading>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory-200/75 sm:text-base">
              Final eligibility depends on the selected partnership model and mutual consultation.
            </p>
          </SectionReveal>

          <div className="mt-10">
            <KineticMarquee items={whoCanJoinCategories} dark />
          </div>
        </div>
      </CursorSpotlightSection>

      {/* 10.8 INVESTMENT & EARNINGS OVERVIEW */}
      <section className="py-20 lg:py-28">
        <div className="container-editorial">
          <SectionReveal className="flex flex-col justify-between gap-6 border-b border-navy-950/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-label text-champagne-600">Transparent Commercial Approach</span>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-navy-950 sm:text-5xl">
                Investment &amp; Earnings Opportunities.
              </h2>
            </div>
            <Link to="/investment-earnings" className="btn-outline-dark shrink-0">
              Open Business Calculators
              <TrendingUp className="h-4 w-4" />
            </Link>
          </SectionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                title: 'Authorized Partner',
                eyebrow: 'Sales & Collaboration Model',
                desc: 'Agreement-governed commission opportunities tied to eligible successful business conversions. Commercial schedules are shared directly during formal consultation.',
                to: '/investment-earnings?tab=authorized',
              },
              {
                title: 'Referral Partner',
                eyebrow: 'Introduction Model',
                desc: 'Eligible commissions on approved successful conversions introduced through your network. No unverified fee claims or guaranteed income promises.',
                to: '/investment-earnings?tab=referral',
              },
              {
                title: 'Franchise',
                eyebrow: 'Business Establishment Model',
                desc: 'Investment components and business revenue models vary by city, format, and approved services. Explore our Franchise Investment & ROI Calculator with your own estimates.',
                to: '/investment-earnings?tab=franchise',
              },
            ].map((item) => (
              <SpotlightCard
                key={item.title}
                className="flex flex-col justify-between rounded-sm border border-navy-950/12 bg-white p-8 transition-shadow duration-300 hover:border-champagne-500/50 hover:shadow-editorial"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                    {item.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-navy-950">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-navy-900/75">{item.desc}</p>
                </div>
                <Link
                  to={item.to}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 hover:text-champagne-600"
                >
                  Explore Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 10.9 HOW TO JOIN LAX360 */}
      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="container-editorial">
          <SectionReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="eyebrow-label text-champagne-600">Onboarding Journey</span>
              <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
                How to Join LAX360.
              </h2>
            </div>
            <Link to="/how-it-works" className="link-underline text-xs font-semibold uppercase tracking-[0.16em] text-navy-950">
              Full Process Details <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </SectionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {onboardingJourney.map((s) => (
              <div key={s.step} className="relative border-t-2 border-champagne-500 pt-5">
                <span className="font-mono text-xs font-semibold text-champagne-600">
                  0{s.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-navy-950">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/70">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Ecosystem Support Matrix */}
      <SupportMatrixTabs
        id="home-support"
        eyebrow="Partner & Franchise Support"
        title="Structured Enablement Across Every Division."
        subtitle="Explore how LAX360 supports eligible partners and evaluated franchisees across corporate alignment, technology delivery, training, marketing, and governance."
        bgClass="bg-navy-950"
        accentHex="#D4B475"
        tabs={[
          {
            id: 'corporate',
            label: 'Corporate & Brand',
            tag: 'Brand Governance',
            heading: 'Official Identity & Standards',
            description: 'Consistent LAX360 brand trust backed by our Salem, Bangalore, and Mumbai presence.',
            items: [
              'Official LAX360 logo, visual identity & usage guidelines',
              'Multi-city corporate credibility (Salem · Bangalore · Mumbai)',
              'Structured agreements & transparent compliance rules',
              'Authorized partner ID / certificate templates (where applicable)',
            ],
          },
          {
            id: 'tech',
            label: 'Technical & IT',
            tag: 'Centralized Delivery',
            heading: 'Software, Web & ERP Collaboration',
            description: 'Partners focus on opportunities while LAX360 executes approved technical delivery.',
            items: [
              'Custom software, 10 website types & Android/iOS mobile apps',
              'Own products: CRM, HR, Clinic/Hospital, Smart Billing & POS, ERP',
              'Headless SaaS, API & third-party integration scoping',
              'No full local dev team required under IT centralized delivery',
            ],
          },
          {
            id: 'ai',
            label: 'AI Workflows',
            tag: 'Live Today vs Planned',
            heading: 'Pragmatic Automation Support',
            description: 'Clear distinction between available workflow integrations and planned standalone AI offerings.',
            items: [
              'Live: WhatsApp, email & CRM workflow automations via webhooks',
              'Live: AI classifying, drafting & routing inside business tools',
              'Planned: Standalone AI Bots, Agents, Voice & Multi-Agent division',
              'Technical discovery support before client proposals',
            ],
          },
          {
            id: 'edu',
            label: 'Education & Training',
            tag: '53 Courses · 11 Categories',
            heading: 'Academic & Institutional Enablement',
            description: 'Structured learning tracks without unapproved government/university accreditation claims.',
            items: [
              '53 certification courses incl. Full Stack with AI & Cloud/DevOps',
              '15-day, 30-day & long-term internships + academic projects',
              'Faculty/staff orientation & sample programme outlines',
              'Education CRM tools (where enabled & system ready)',
            ],
          },
          {
            id: 'marketing',
            label: 'Marketing & SEO',
            tag: 'Growth Resources',
            heading: 'Approved Campaigns & Collateral',
            description: 'Practical visibility kits without guaranteed campaign outcome promises.',
            items: [
              'Approved brochures, posters & social/WhatsApp creatives',
              'SEO, local SEO, directory listings & review management',
              'Meta, Google Search/PMax, LinkedIn & Snapchat ad capabilities',
              'Video/reels, content marketing & transparent analytics reporting',
            ],
          },
          {
            id: 'governance',
            label: 'Payouts & Portal',
            tag: 'Fairness & Tracking',
            heading: 'Transparent Commercial Policies',
            description: 'Verified policies sourced directly from official lax360.in documentation.',
            items: [
              'First valid verified lead keeps ownership under approved rules',
              'Monthly bank/UPI consolidation with no minimum payout threshold',
              'Direct company payment collection protecting partner trust',
              'Existing partner login via partnerportal.lax360.in (where enabled)',
            ],
          },
        ]}
      />

      {/* Visual Showcase Gallery + Lightbox Modal */}
      <LightboxGallery
        eyebrow="Ecosystem Gallery"
        title="Explore Our Spaces & Divisions."
        subtitle="Click any photograph to open the full viewer (keyboard ← → and Esc supported). All visuals are original editorial/conceptual assets — not unverified branch claims."
        items={[
          { title: 'Authorized Boardroom', tag: 'Authorized Partner', image: assetRegistry.authorizedPartner, caption: 'Editorial visual representing executive sales coordination and pre-sales collaboration.' },
          { title: 'Networking Atrium', tag: 'Referral Partner', image: assetRegistry.referralPartner, caption: 'Editorial visual representing lightweight, consent-based network referrals.' },
          { title: 'Franchise Centre', tag: 'Franchise', image: assetRegistry.franchiseCenter, caption: 'Architectural visualization showcasing the LAX360 franchise environment.' },
          { title: 'Education Studio', tag: 'Education', image: assetRegistry.educationTraining, caption: 'Editorial visual for 53 certification courses, internships, workshops & corporate training.' },
          { title: 'Creative Agency Desk', tag: 'Digital Marketing', image: assetRegistry.digitalMarketing, caption: 'SEO, social media management, paid advertising, branding & video/reels production.' },
          { title: 'IT & Software Studio', tag: 'IT & Software', image: assetRegistry.softwareIt, caption: 'Centralized engineering covering custom software, web & mobile apps, ERP/CRM & workflow integrations.' },
          { title: 'CAD Design Studio', tag: 'CAD Designing & Training', image: assetRegistry.cadDesign, caption: 'Upcoming CAD engineering, drafting, and training division (under development).' },
          { title: 'Consultation Lounge', tag: 'Advisory & Onboarding', image: assetRegistry.consultationLounge, caption: 'Executive consultation step before verification, agreement review, and onboarding.' },
        ]}
      />

      {/* 10.10 NETWORK + 10.12 HONEST TESTIMONIALS PLACEHOLDER */}
      <section className="py-16 lg:py-20">
        <div className="container-editorial grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-sm border border-navy-950/12 bg-white p-7">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
              Business Network &amp; Recognition
            </span>
            <div className="mt-4 inline-flex items-center gap-3">
              <img
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                className="h-12 w-12 object-contain"
              />
              <span className="font-display text-xl font-bold tracking-[0.05em] text-navy-950">
                LAX360 PVT LTD
              </span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-navy-900/70">
              Only officially approved corporate logos, affiliations, certifications, and
              recognitions will be published here following administrative sign-off. No unverified
              third-party badges are displayed.
            </p>
            <Link to="/network" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-950 hover:text-champagne-600">
              View Network Section <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-sm border border-dashed border-navy-950/25 bg-ivory-100/70 p-7">
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-900/65">
              <ShieldCheck className="h-4 w-4 text-champagne-600" />
              <span>Success Stories &amp; Testimonials · Preview Slot</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-navy-900/75">
              Verified partner case studies and approved quotes will appear in this editorial
              module once published by LAX360 Pvt Ltd. No fabricated names, photos, or revenue
              claims are used.
            </p>
            <Link to="/success-stories" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-950 hover:text-champagne-600">
              View Preview Layout <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10.14 RESOURCES & DOWNLOADS PREVIEW */}
      <section className="py-20 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 border-b border-navy-950/12 pb-8 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-label text-champagne-600">Resources &amp; Downloads</span>
              <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950">
                Brochures, Guides &amp; Briefings.
              </h2>
            </div>
            <Link to="/resources" className="link-underline text-xs font-semibold uppercase tracking-[0.16em] text-navy-950">
              All Resources <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {resourcesList.slice(0, 3).map((res) => (
              <Link
                key={res.id}
                to="/resources"
                className="group rounded-sm border border-navy-950/12 bg-white p-6 transition-colors hover:border-champagne-500"
              >
                <FileText className="h-5 w-5 text-champagne-600" aria-hidden="true" />
                <div className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900/55">
                  {res.format}
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-navy-950 group-hover:text-champagne-600">
                  {res.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/70">{res.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10.15 FAQ PREVIEW */}
      <section className="bg-ivory-100 py-20 lg:py-24">
        <div className="container-editorial max-w-4xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-label text-champagne-600">Common Questions</span>
              <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950">
                Frequently Asked Questions.
              </h2>
            </div>
            <Link to="/faqs" className="link-underline text-xs font-semibold uppercase tracking-[0.16em] text-navy-950">
              View All FAQs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <FaqAccordion showControls={false} limit={6} />
        </div>
      </section>

      {/* Embedded Direct Consultation & Enquiry Section */}
      <EmbeddedEnquirySection
        defaultModel="authorized"
        eyebrow="Direct Enquiry"
        heading="Your Next Business Opportunity Starts Here."
        description="Book an exploratory consultation to discuss Referral Partner, Authorized Partner, or Franchise evaluation across Software & IT, AI Workflows, Education & Training, and Digital Marketing."
      />
    </div>
  );
}
