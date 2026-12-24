import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, ShieldCheck, ArrowRight, Clock } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { onboardingJourney, partnershipModelList, whoCanJoinCategories } from '../data/partnershipModels';
import { resourcesList, resourceCategories } from '../data/resourcesData';
import { siteConfig } from '../config/siteConfig';

export function EligibilityPage() {
  useDocumentMeta({
    title: 'Eligibility & Requirements',
    description: 'Review eligibility profiles and baseline requirements for Authorized Partner, Referral Partner, and Franchise evaluation.',
    path: '/eligibility',
  });
  return (
    <div className="bg-ivory-50">
      <section className="bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Eligibility & Requirements' }]} tone="dark" />
          <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">
            Eligibility &amp; Requirements.
          </h1>
          <p className="mt-4 max-w-2xl text-ivory-200/80">
            Baseline expectations vary across Authorized Partner, Referral Partner, and Franchise
            evaluation. Final eligibility is confirmed by LAX360 Pvt Ltd.
          </p>
        </div>
      </section>
      <section className="container-editorial py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {partnershipModelList.map((m) => (
            <div key={m.id} className="rounded-sm border border-navy-950/12 bg-white p-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">{m.availability}</span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-navy-950">{m.shortTitle}</h2>
              <ul className="mt-5 space-y-2.5 text-sm text-navy-900/80">
                {m.eligibility.map((e) => (
                  <li key={e} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
              <Link to={m.to} className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 hover:text-champagne-600">
                Full Model Page <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-2.5">
          {whoCanJoinCategories.map((c) => (
            <span key={c} className="rounded-sm border border-navy-950/15 bg-white px-3.5 py-2 text-xs font-medium">{c}</span>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SupportPage() {
  useDocumentMeta({
    title: 'Partner & Franchise Support',
    description: 'Explore sales, technical, marketing, training, and operational guidance across the LAX360 ecosystem.',
    path: '/support',
  });
  return (
    <div className="bg-ivory-50">
      <section className="bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Partner & Franchise Support' }]} tone="dark" />
          <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">
            Partner &amp; Franchise Support.
          </h1>
          <p className="mt-4 max-w-2xl text-ivory-200/80">
            Structured enablement aligned to each partnership model — protecting partner credibility
            and delivery consistency.
          </p>
        </div>
      </section>
      <section className="container-editorial grid grid-cols-1 gap-8 py-16 lg:grid-cols-3">
        {partnershipModelList.map((m) => (
          <div key={m.id} className="rounded-sm border border-navy-950/12 bg-white p-8">
            <h2 className="font-display text-3xl font-semibold text-navy-950">{m.shortTitle}</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-navy-900/80">
              {m.supportItems.map((s) => (
                <li key={s} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}

export function HowItWorksPage() {
  useDocumentMeta({
    title: 'How It Works — Onboarding Journey',
    description: 'Seven transparent steps from exploring business opportunities to starting your journey with LAX360.',
    path: '/how-it-works',
  });
  return (
    <div className="bg-ivory-50">
      <section className="bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'How It Works' }]} tone="dark" />
          <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">
            How to Join LAX360.
          </h1>
          <p className="mt-4 max-w-2xl text-ivory-200/80">
            A calm, transparent eight-step onboarding journey aligned with lax360.in for clear mutual expectations.
          </p>
        </div>
      </section>
      <section className="container-editorial py-16">
        <div className="divide-y divide-navy-950/12 border-y border-navy-950/12">
          {onboardingJourney.map((s) => (
            <div key={s.step} className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center">
              <div className="font-mono text-2xl font-semibold text-champagne-600 md:col-span-2">
                0{s.step}
              </div>
              <div className="font-display text-3xl font-semibold text-navy-950 md:col-span-4">
                {s.title}
              </div>
              <p className="text-sm leading-relaxed text-navy-900/75 md:col-span-6">{s.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/apply" className="btn-primary-champagne">Submit Interest (Demo Form)</Link>
          <Link to="/consultation" className="btn-outline-dark">Book Consultation</Link>
        </div>
      </section>
    </div>
  );
}

export function NetworkPage() {
  useDocumentMeta({
    title: 'Business Network & Recognition',
    description: 'Official LAX360 brand presentation and transparent policy regarding approved affiliations and recognition.',
    path: '/network',
  });
  return (
    <div className="bg-ivory-50">
      <section className="bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Business Network & Recognition' }]} tone="dark" />
          <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">
            Business Network &amp; Recognition.
          </h1>
        </div>
      </section>
      <section className="container-editorial max-w-4xl py-16">
        <div className="rounded-sm border border-navy-950/12 bg-white p-10 text-center">
          <div className="inline-flex flex-col items-center gap-2">
            <img src={siteConfig.logo.src} alt={siteConfig.logo.alt} className="h-20 w-20 object-contain" />
            <span className="font-display text-2xl font-bold tracking-[0.06em] text-navy-950">
              LAX360 PVT LTD
            </span>
          </div>
          <h2 className="mt-6 font-display text-3xl font-semibold text-navy-950">
            Verified Entities Only
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-navy-900/75">
            In keeping with strict authenticity standards, this frontend displays only the official
            LAX360 Pvt Ltd identity. Third-party partner logos, affiliations, awards, or
            certifications will be published here strictly after formal approval.
          </p>
        </div>
      </section>
    </div>
  );
}

export function SuccessStoriesPage() {
  useDocumentMeta({
    title: 'Success Stories & Testimonials',
    description: 'Editorial preview slot reserved for officially verified LAX360 partner and franchise stories.',
    path: '/success-stories',
  });
  return (
    <div className="bg-ivory-50">
      <section className="bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Success Stories & Testimonials' }]} tone="dark" />
          <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">
            Success Stories &amp; Testimonials.
          </h1>
        </div>
      </section>
      <section className="container-editorial max-w-4xl py-16">
        <div className="rounded-sm border border-dashed border-navy-950/25 bg-white p-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-600">
            <ShieldCheck className="h-4 w-4" />
            <span>Development Preview Placeholder — No Fabricated Testimonials</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy-950">
            Reserved for Verified Partner Stories
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-navy-900/75">
            Authentic partner stories, case studies, approved photography, and verified quotes will
            be populated through the future Admin Panel once supplied and cleared by LAX360 Pvt Ltd.
            No invented customer names, photographs, or revenue claims appear here.
          </p>
        </div>
      </section>
    </div>
  );
}

export function ResourcesPage() {
  const [cat, setCat] = useState('All');
  const [selectedNotice, setSelectedNotice] = useState(null);

  useDocumentMeta({
    title: 'Resources & Downloads',
    description: 'Preview structured brochures, division guides, franchise overviews, and onboarding checklists.',
    path: '/resources',
  });

  const filtered = resourcesList.filter((r) => cat === 'All' || r.category === cat);

  return (
    <div className="bg-ivory-50">
      <section className="bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Resources & Downloads' }]} tone="dark" />
          <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">
            Resources &amp; Downloads.
          </h1>
          <p className="mt-4 max-w-2xl text-ivory-200/80">
            Structured index prepared for official downloadable brochures, guides, and PDFs once
            uploaded by LAX360 administration.
          </p>
        </div>
      </section>
      <section className="container-editorial py-16">
        <div className="flex flex-wrap gap-2">
          {resourceCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-sm border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                cat === c ? 'border-navy-950 bg-navy-950 text-ivory-50' : 'border-navy-950/15 bg-white text-navy-900/75'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {selectedNotice && (
          <div className="mt-6 flex items-center justify-between gap-4 rounded-sm border border-amber-700/25 bg-amber-50 p-4 text-xs text-amber-950">
            <span>
              <strong>{selectedNotice}:</strong> Official downloadable PDF file is pending upload by
              LAX360 administration. Contact our partnerships desk for the latest edition.
            </span>
            <button type="button" onClick={() => setSelectedNotice(null)} className="font-semibold underline">
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <div key={res.id} className="flex flex-col justify-between rounded-sm border border-navy-950/12 bg-white p-7">
              <div>
                <div className="flex items-center justify-between">
                  <FileText className="h-5 w-5 text-champagne-600" />
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-800">
                    <Clock className="h-3 w-3" /> Pending File
                  </span>
                </div>
                <div className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900/55">
                  {res.category}
                </div>
                <h2 className="mt-1 font-display text-2xl font-semibold text-navy-950">{res.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-navy-900/75">{res.summary}</p>
                <ul className="mt-4 space-y-1 text-xs text-navy-900/65">
                  {res.contents.map((c) => <li key={c}>• {c}</li>)}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(res.title)}
                className="btn-outline-dark mt-6 w-full"
              >
                Preview Status
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function FaqsPage() {
  useDocumentMeta({
    title: 'Frequently Asked Questions',
    description: 'Searchable, categorized answers about LAX360 Authorized Partner, Referral Partner, Franchise, and onboarding.',
    path: '/faqs',
  });
  return (
    <div className="bg-ivory-50">
      <section className="bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: 'Frequently Asked Questions' }]} tone="dark" />
          <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">
            Frequently Asked Questions.
          </h1>
        </div>
      </section>
      <section className="container-editorial max-w-4xl py-16">
        <FaqAccordion />
      </section>
    </div>
  );
}

export function LegalPage({ type = 'privacy' }) {
  const copy = {
    privacy: {
      title: 'Privacy Policy (Draft Interface)',
      path: '/legal/privacy',
      body: [
        'This draft privacy policy template prepares the public-facing interface for LAX360 Pvt Ltd’s Partner & Franchise Program.',
        'In this preview interface, no personal form information is transmitted to servers, stored locally in your browser, or shared with third parties.',
        'Presence of this interface does not by itself constitute legal compliance or DPDP Act certification. Final approved legal wording must be supplied and reviewed by LAX360 legal counsel before live production launch.',
      ],
    },
    terms: {
      title: 'Terms & Conditions (Draft Interface)',
      path: '/legal/terms',
      body: [
        'These draft terms frame the public information nature of the LAX360 Partner & Franchise Program website.',
        'Descriptions of Authorized Partner, Referral Partner, Franchise opportunities, products, and services are for informational exploration only and do not form binding commercial offers, guaranteed earnings commitments, or territory exclusivities.',
        'Official rights, commissions, fees, and obligations are governed strictly by executed written agreements between the participant and LAX360 Pvt Ltd.',
      ],
    },
    cookies: {
      title: 'Cookie Policy (Draft Interface)',
      path: '/legal/cookies',
      body: [
        'This frontend build intentionally disables non-essential analytics and marketing cookies by default.',
        'Only essential browser rendering functionality is active during this demonstration phase. Any future analytics integrations must receive explicit opt-in consent and legal policy review prior to activation.',
      ],
    },
  };
  const info = copy[type] || copy.privacy;
  useDocumentMeta({ title: info.title, description: info.body[0], path: info.path });

  return (
    <div className="bg-ivory-50">
      <section className="bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <div className="container-editorial">
          <Breadcrumbs items={[{ label: info.title }]} tone="dark" />
          <h1 className="mt-5 font-display text-5xl font-semibold sm:text-6xl">{info.title}</h1>
        </div>
      </section>
      <section className="container-editorial max-w-3xl py-16">
        <div className="space-y-5 rounded-sm border border-navy-950/12 bg-white p-8 text-sm leading-relaxed text-navy-900/80 sm:p-10">
          <div className="inline-block rounded-sm bg-amber-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-950">
            Draft Legal Content — Requires Official Legal Approval
          </div>
          {info.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
