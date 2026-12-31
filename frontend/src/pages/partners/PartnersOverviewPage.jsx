import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../../components/motion/FluidShaderCanvas';
import { StatusTag } from '../../components/common/UIPrimitives';
import { ComparisonMatrix } from '../../components/comparison/ComparisonMatrix';
import { partnershipModelList } from '../../data/partnershipModels';

export default function PartnersOverviewPage() {
  useDocumentMeta({
    title: 'Partnership Models Overview',
    description:
      'Compare Authorized Partner, Referral Partner, and Franchise pathways within the LAX360 Partner & Franchise Program.',
    path: '/partners',
  });

  return (
    <div>
      <section className="relative overflow-hidden bg-navy-950 pb-14 pt-[96px] text-ivory-50 lg:pb-16 lg:pt-[100px]">
        <FluidShaderCanvas palette="home" className="opacity-85" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: 'Partnership Models' }]} tone="dark" />
          <div className="mt-5 max-w-3xl">
            <span className="eyebrow-label text-champagne-300">Explore by Partnership Model</span>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
              Three Distinct Pathways into LAX360.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ivory-200/80 sm:text-lg">
              Whether you prefer lightweight network introductions, active sales collaboration, or
              establishing a dedicated commercial presence, explore the model that aligns with your
              ambition.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/partners/compare#finder" className="btn-primary-champagne">
                <Compass className="h-4 w-4" />
                <span>Partnership Model Finder</span>
              </Link>
              <Link to="/consultation" className="btn-outline-light">
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-editorial space-y-10">
          {partnershipModelList.map((m, i) => (
            <div
              key={m.id}
              className="grid grid-cols-1 overflow-hidden rounded-sm border border-navy-950/12 bg-white shadow-editorial lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <img
                  src={m.image.src}
                  alt={m.image.alt}
                  className="h-full min-h-[280px] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:p-12">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-champagne-600">
                      0{i + 1}
                    </span>
                    <StatusTag status={m.availability} />
                  </div>
                  <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950">
                    {m.shortTitle}
                  </h2>
                  <p className="mt-1 font-display text-xl italic text-navy-900/75">{m.headline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-navy-900/75">
                    {m.heroDescription}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-navy-950/10 pt-6">
                  <Link to={m.to} className="btn-primary-navy">
                    <span>Open {m.shortTitle} Page</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link to={m.ctaPrimary.to} className="link-underline text-xs font-semibold uppercase tracking-[0.14em] text-navy-950">
                    {m.ctaPrimary.label}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-editorial">
          <h2 className="mb-8 font-display text-4xl font-semibold text-navy-950">
            At-a-Glance Comparison
          </h2>
          <ComparisonMatrix />
        </div>
      </section>
    </div>
  );
}
