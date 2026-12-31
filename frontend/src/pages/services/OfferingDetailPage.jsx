import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { ModelBadges, StatusTag } from '../../components/common/UIPrimitives';
import { catalogueBySlug, catalogueItems } from '../../data/catalogueData';
import { divisionBySlug } from '../../data/businessDivisions';

export default function OfferingDetailPage() {
  const { slug } = useParams();
  const item = catalogueBySlug[slug];
  const division = item ? divisionBySlug[item.divisionId] : null;
  const related = item
    ? catalogueItems.filter((c) => c.divisionId === item.divisionId && c.id !== item.id).slice(0, 3)
    : [];

  useDocumentMeta({
    title: item ? item.title : 'Offering Not Found',
    description: item ? item.shortDesc : 'Requested product or service was not found.',
    path: `/products-services/${slug}`,
  });

  if (!item) {
    return (
      <div className="container-editorial py-40 text-center">
        <h1 className="font-display text-4xl font-semibold text-navy-950">Offering Not Found</h1>
        <p className="mt-3 text-sm text-navy-900/70">
          The requested product or service record could not be located in the catalogue.
        </p>
        <Link to="/products-services" className="btn-primary-navy mt-8">
          <ArrowLeft className="h-4 w-4" /> Back to Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-ivory-50 text-navy-950">
      <section className={`relative overflow-hidden ${division?.surfaceBg || 'bg-navy-950'} pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]`}>
        <div className="container-editorial">
          <Breadcrumbs
            items={[
              { label: 'Products & Services', to: '/products-services' },
              { label: item.title },
            ]}
            tone="dark"
          />
          <div className="mt-5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow-label text-champagne-300">
                {item.kind} · {item.category}
              </span>
              <StatusTag status={item.availability} tone="dark" />
            </div>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
              {item.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ivory-200/85 sm:text-lg">
              {item.shortDesc}
            </p>
            <ModelBadges models={item.applicableModels} tone="dark" className="mt-6" />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-editorial grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <h2 className="font-display text-3xl font-semibold text-navy-950">
                What This {item.kind} Delivers
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy-900/75">{item.overview}</p>
            </div>

            <div>
              <h2 className="font-display text-3xl font-semibold text-navy-950">
                Business Problems It Solves
              </h2>
              <ul className="mt-4 space-y-2.5">
                {item.problemsSolved.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-navy-900/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-sm border border-navy-950/12 bg-white p-6">
                <h3 className="font-display text-2xl font-semibold text-navy-950">
                  Partner Responsibilities
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-900/75">{item.partnerDuties}</p>
              </div>
              <div className="rounded-sm bg-navy-950 p-6 text-ivory-50">
                <h3 className="font-display text-2xl font-semibold text-champagne-300">
                  LAX360 Responsibilities
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory-200/85">{item.lax360Duties}</p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-3xl font-semibold text-navy-950">
                Typical Service Delivery Process
              </h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {item.deliveryProcess.map((stage, i) => (
                  <div
                    key={stage}
                    className="flex items-center gap-2 rounded-sm border border-navy-950/12 bg-white px-4 py-3 text-sm font-medium"
                  >
                    <span className="font-mono text-xs text-champagne-600">0{i + 1}</span>
                    <span>{stage}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-navy-950/12 bg-white p-6">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                Target Customers
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-navy-900/80">
                {item.targetCustomers.map((tc) => (
                  <li key={tc}>• {tc}</li>
                ))}
              </ul>

              <h3 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                Applicable Industries
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.industries.map((ind) => (
                  <span key={ind} className="rounded-sm bg-ivory-200/70 px-2.5 py-1 text-xs font-medium text-navy-900">
                    {ind}
                  </span>
                ))}
              </div>

              <h3 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                Earning Model Note
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-navy-900/75">{item.earningNote}</p>

              <div className="mt-6 flex flex-col gap-2.5">
                <Link to="/apply" className="btn-primary-champagne w-full">
                  Partner for This Offering
                </Link>
                <Link to="/consultation" className="btn-outline-dark w-full">
                  Book Consultation
                </Link>
                <Link to="/resources" className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-navy-900/75 hover:text-navy-950">
                  <FileText className="h-3.5 w-3.5" /> Available Briefings
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Opportunities */}
        {related.length > 0 && (
          <div className="container-editorial mt-20 border-t border-navy-950/12 pt-14">
            <h2 className="font-display text-3xl font-semibold text-navy-950">
              Related Opportunities in {division?.shortName}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/products-services/${r.slug}`}
                  className="rounded-sm border border-navy-950/12 bg-white p-6 transition-colors hover:border-champagne-500"
                >
                  <div className="font-display text-2xl font-semibold text-navy-950">{r.title}</div>
                  <p className="mt-2 text-xs leading-relaxed text-navy-900/70">{r.shortDesc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-champagne-600">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
