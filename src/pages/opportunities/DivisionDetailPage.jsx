import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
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
import { ModelBadges, StatusTag } from '../../components/common/UIPrimitives';
import {
  divisionBySlug,
  websiteTypes,
  softwareServiceGroups,
  ownedSoftwareProducts,
  educationCourseCategories,
  digitalMarketingCoreServices,
  technologyPartnersNote,
} from '../../data/businessDivisions';
import { catalogueItems } from '../../data/catalogueData';

export default function DivisionDetailPage({ slug }) {
  const division = divisionBySlug[slug];
  const offerings = catalogueItems.filter((c) => c.divisionId === slug);

  useDocumentMeta({
    title: `${division.name} Opportunities`,
    description: division.summary,
    path: division.to,
  });

  return (
    <div className="bg-ivory-50 text-navy-950">
      {/* Division-Specific Thematic Hero with Bespoke Fluid GLSL Shader + Interactive Canvas */}
      <section className={`relative overflow-hidden ${division.surfaceBg} pb-14 pt-[96px] text-ivory-50 lg:pb-16 lg:pt-[100px]`}>
        <FluidShaderCanvas palette={division.id} />
        <InteractiveParticlesCanvas
          mode={
            division.id === 'software-it'
              ? 'constellation'
              : division.id === 'education-training'
              ? 'dust'
              : 'waves'
          }
          color={`${division.accentHex}88`}
          lineColor={`${division.accentHex}30`}
          density={28}
        />
        <div className="container-editorial relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Business Opportunities', to: '/opportunities' },
              { label: division.name },
            ]}
            tone="dark"
          />

          <div className="mt-5 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow-label" style={{ color: division.accentHex }}>
                  {division.eyebrow}
                </span>
                <StatusTag status={division.status} tone="dark" />
              </div>
              <MaskedTextReveal delay={0.1}>
                <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] sm:text-6xl">
                  <InteractiveSheenHeading tone="dark">{division.headline}</InteractiveSheenHeading>
                </h1>
              </MaskedTextReveal>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
                {division.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticWrap>
                  <Link to="/apply" className="btn-primary-champagne">
                    <span>Explore Partnership</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticWrap>
                <Link to="/consultation" className="btn-outline-light">
                  Book Division Consultation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialHeroStage
                image={division.image}
                accentHex={division.accentHex}
                eyebrowTag={division.shortName}
                metaChips={
                  division.id === 'education-training'
                    ? ['53 Courses', '11 Categories']
                    : division.id === 'software-it'
                    ? ['54 Solutions', '10 Web Types']
                    : division.id === 'ai-automation'
                    ? ['Workflows Available', 'Standalone Planned']
                    : ['SEO & Local', 'Multi-Channel Ads']
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Context + Photography */}
      <section className="py-20">
        <div className="container-editorial grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <MagneticTiltImage
              src={division.image.src}
              alt={division.image.alt}
              className="aspect-[16/10] w-full rounded-sm border border-navy-950/12 shadow-editorial"
              accentHex={division.accentHex}
            />
          </div>
          <div className="lg:col-span-6">
            <span className="eyebrow-label text-champagne-600">Business Value &amp; Fit</span>
            <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950">
              Why {division.shortName} Creates Strong Partner Momentum.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-900/75">
              {division.description}
            </p>
            <p className="mt-4 rounded-sm border border-navy-950/10 bg-white p-4 text-sm font-medium text-navy-900">
              {division.partnerValue}
            </p>
            <ModelBadges models={division.applicableModels} className="mt-6" />

            {division.complianceNote && (
              <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-amber-700/25 bg-amber-50 p-4 text-xs text-amber-950">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>{division.complianceNote}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Configurable Service Offerings */}
      <section className="bg-ivory-100 py-20">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-label text-champagne-600">Configurable Catalogue</span>
              <h2 className="mt-2 font-display text-4xl font-semibold text-navy-950">
                Offerings Inside {division.name}
              </h2>
            </div>
            <Link to="/products-services" className="link-underline text-xs font-semibold uppercase tracking-[0.14em] text-navy-950">
              Browse Full Catalogue <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {offerings.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-navy-950/12 bg-white p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                      {item.kind} · {item.category}
                    </span>
                    <StatusTag status={item.availability.includes('Configurable') ? 'Configurable' : item.availability} />
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-navy-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-900/75">{item.overview}</p>

                  <div className="mt-5 space-y-2 border-t border-navy-950/10 pt-4">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900/55">
                      Key Problems Addressed
                    </div>
                    {item.problemsSolved.map((p) => (
                      <div key={p} className="flex items-start gap-2 text-xs text-navy-900/80">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne-600" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy-950/10 pt-5">
                  <ModelBadges models={item.applicableModels} />
                  <Link
                    to={`/products-services/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 hover:text-champagne-600"
                  >
                    Full Detail <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                to={`/partners/referral/${division.slug}`}
                className="rounded-sm border border-teal-800/30 bg-teal-900/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-950 hover:bg-teal-900/15"
              >
                Referral Partner Track →
              </Link>
              <Link
                to={`/partners/authorized/${division.slug}`}
                className="rounded-sm border border-navy-900/25 bg-navy-900/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-950 hover:bg-navy-900/15"
              >
                Authorized Partner Track →
              </Link>
              <Link
                to={`/franchise/${division.slug}`}
                className="rounded-sm border border-champagne-600/40 bg-champagne-400/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal-950 hover:bg-champagne-400/30"
              >
                Franchise Track →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Division-Specific Verified Catalogues from lax360.in */}
      {slug === 'software-it' && (
        <section className="py-16">
          <div className="container-editorial space-y-12">
            <div>
              <span className="eyebrow-label text-champagne-600">Complete Official Catalogue</span>
              <h2 className="mt-2 font-display text-4xl font-semibold text-navy-950">
                40 Software &amp; IT Services Across 7 Groups
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {softwareServiceGroups.map((g) => (
                  <div key={g.group} className="rounded-sm border border-navy-950/12 bg-white p-6">
                    <div className="flex items-center justify-between border-b border-navy-950/10 pb-2.5">
                      <h3 className="font-display text-xl font-semibold text-navy-950">{g.group}</h3>
                      <span className="font-mono text-xs font-semibold text-champagne-600">{g.count}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs text-navy-900/80">
                      {g.items.map((it) => (
                        <li key={it}>• {it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow-label text-champagne-600">Proprietary Portfolio</span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-navy-950">
                11 Owned LAX360 Software Products
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {ownedSoftwareProducts.map((p) => (
                  <div key={p.name} className="rounded-sm border border-navy-950/12 bg-white p-5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-champagne-600">
                      {p.category}
                    </span>
                    <div className="mt-1 font-display text-xl font-semibold text-navy-950">{p.name}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-navy-900/70">{p.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow-label text-champagne-600">Official Capabilities</span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-navy-950">
                10 Website Development Types Available
              </h2>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {websiteTypes.map((wt) => (
                  <span
                    key={wt}
                    className="rounded-sm border border-navy-950/15 bg-white px-3.5 py-2 text-xs font-medium text-navy-900"
                  >
                    {wt}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-navy-950/12 bg-white p-7">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                Technology Integration Ecosystem
              </span>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {technologyPartnersNote.items.map((tp) => (
                  <div key={tp.name} className="rounded-sm border border-navy-950/10 bg-ivory-50 p-4">
                    <div className="font-display text-xl font-semibold text-navy-950">{tp.name}</div>
                    <p className="mt-1 text-xs text-navy-900/70">{tp.role}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-amber-900">
                {technologyPartnersNote.disclaimer}
              </p>
            </div>
          </div>
        </section>
      )}

      {slug === 'digital-marketing' && (
        <section className="py-16">
          <div className="container-editorial">
            <span className="eyebrow-label text-burgundy-900">Official Core Services</span>
            <h2 className="mt-2 font-display text-4xl font-semibold text-navy-950">
              5 Core Digital Marketing Pillars
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {digitalMarketingCoreServices.map((dm) => (
                <div key={dm.title} className="rounded-sm border border-navy-950/12 bg-white p-6">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                    {dm.group}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-navy-950">
                    {dm.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy-900/75">{dm.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {slug === 'education-training' && (
        <section className="py-16">
          <div className="container-editorial">
            <span className="eyebrow-label text-emerald-900">Verified Official Syllabus (lax360.in)</span>
            <h2 className="mt-2 font-display text-4xl font-semibold text-navy-950">
              53 Certification Courses Across 11 Categories
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-navy-900/70">
              Authorization is a company-issued partnership and does not imply government, university,
              or statutory accreditation. Placement assistance does not guarantee employment.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {educationCourseCategories.map((group) => (
                <div key={group.category} className="rounded-sm border border-navy-950/12 bg-white p-6">
                  <div className="flex items-center justify-between gap-2 border-b border-navy-950/10 pb-3">
                    <h3 className="font-display text-2xl font-semibold text-navy-950">
                      {group.category}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-emerald-800">
                      {group.courses.length}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-navy-900/80">
                    {group.courses.map((course) => (
                      <li key={course} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" aria-hidden="true" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
