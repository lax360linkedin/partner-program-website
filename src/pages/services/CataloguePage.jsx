import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowUpRight, FileText } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../../components/motion/FluidShaderCanvas';
import { SpotlightCard } from '../../components/motion/MotionPrimitives';
import { ModelBadges, StatusTag } from '../../components/common/UIPrimitives';
import { catalogueItems, catalogueCategories } from '../../data/catalogueData';

export default function CataloguePage() {
  useDocumentMeta({
    title: 'Products & Services Catalogue',
    description:
      'Browse own software products, approved third-party solutions, IT services, AI & automation, education programmes, and digital marketing offerings.',
    path: '/products-services',
  });

  const [category, setCategory] = useState('All');
  const [model, setModel] = useState('all');
  const [kind, setKind] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogueItems.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const modelMatch = model === 'all' || item.applicableModels.includes(model);
      const kindMatch = kind === 'all' || item.kind === kind;
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.industries.some((i) => i.toLowerCase().includes(q));
      return catMatch && modelMatch && kindMatch && qMatch;
    });
  }, [category, model, kind, query]);

  return (
    <div className="bg-ivory-50 text-navy-950">
      <section className="relative overflow-hidden bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <FluidShaderCanvas palette="home" className="opacity-80" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: 'Products & Services Catalogue' }]} tone="dark" />
          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-label text-champagne-300">Structured Offering Index</span>
              <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
                Products &amp; Services Catalogue.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-ivory-200/80 sm:text-base">
                No fabricated dashboards or mock software screenshots — just transparent business
                descriptions, target sectors, responsibilities, and applicable partnership models.
              </p>
            </div>
            <Link to="/resources" className="btn-outline-light shrink-0">
              <FileText className="h-4 w-4" />
              <span>Catalogue Briefs</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-editorial">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {catalogueCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-sm border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  category === cat
                    ? 'border-navy-950 bg-navy-950 text-ivory-50'
                    : 'border-navy-950/15 bg-white text-navy-900/75 hover:border-navy-950/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Secondary Filters */}
          <div className="mt-5 grid grid-cols-1 gap-3 rounded-sm border border-navy-950/12 bg-white p-4 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, services, or industries..."
                aria-label="Search catalogue"
                className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 py-2.5 pl-9 pr-3 text-sm focus:border-champagne-500 focus:outline-none"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={kind}
                onChange={(e) => setKind(e.target.value)}
                aria-label="Filter by offering type"
                className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2.5 text-sm focus:border-champagne-500 focus:outline-none"
              >
                <option value="all">All Types</option>
                <option value="Product">Products</option>
                <option value="Service">Services</option>
                <option value="Programme">Programmes</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                aria-label="Filter by partnership model"
                className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2.5 text-sm focus:border-champagne-500 focus:outline-none"
              >
                <option value="all">All Partner Models</option>
                <option value="authorized">Authorized Partner</option>
                <option value="referral">Referral Partner</option>
                <option value="franchise">Franchise</option>
              </select>
            </div>
          </div>

          <p className="mt-4 text-xs text-navy-900/60">
            Showing {filtered.length} result{filtered.length === 1 ? '' : 's'}
          </p>

          {/* Editorial Catalogue Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <SpotlightCard
                key={item.id}
                className="rounded-sm border border-navy-950/12 bg-white transition-all duration-200 hover:border-champagne-500 hover:shadow-editorial"
              >
                <Link
                  to={`/products-services/${item.slug}`}
                  className="group flex h-full flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                        {item.kind} · {item.category}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-navy-950/35 group-hover:text-champagne-600" />
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-navy-950 group-hover:text-champagne-600">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-navy-900/75">
                      {item.shortDesc}
                    </p>
                  </div>
                  <div className="mt-6 space-y-3 border-t border-navy-950/10 pt-4">
                    <StatusTag status={item.availability.includes('Configurable') ? 'Configurable' : item.availability} />
                    <ModelBadges models={item.applicableModels} />
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
