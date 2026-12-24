import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { partnershipModelList } from '../../data/partnershipModels';
import { businessDivisions } from '../../data/businessDivisions';
import { catalogueItems } from '../../data/catalogueData';
import { faqItems } from '../../data/faqData';

export function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const index = [
      ...partnershipModelList.map((m) => ({
        group: 'Partnership Model',
        title: m.shortTitle,
        subtitle: m.shortDescription,
        to: m.to,
      })),
      ...businessDivisions.map((d) => ({
        group: 'Business Division',
        title: d.name,
        subtitle: d.summary,
        to: d.to,
      })),
      ...catalogueItems.map((c) => ({
        group: c.kind,
        title: c.title,
        subtitle: c.shortDesc,
        to: `/products-services/${c.slug}`,
      })),
      ...faqItems.map((f) => ({
        group: 'FAQ',
        title: f.question,
        subtitle: f.answer,
        to: `/faqs?category=${encodeURIComponent(f.category)}`,
      })),
    ];

    if (!q) return index.slice(0, 8);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Global site search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-navy-950/75 px-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl overflow-hidden rounded-sm border border-navy-950/15 bg-ivory-50 text-navy-950 shadow-editorial-dark"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-navy-950/10 px-5 py-4">
              <Search className="h-5 w-5 text-navy-900/50" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search partnership models, AI services, franchise, FAQs..."
                className="w-full bg-transparent text-sm text-navy-950 placeholder:text-navy-900/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-navy-900/60 hover:bg-navy-950/5 hover:text-navy-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-navy-900/60">
                  No results found for &ldquo;{query}&rdquo;. Try searching for Authorized, Referral, Franchise, AI, or SEO.
                </div>
              ) : (
                <ul className="divide-y divide-navy-950/5">
                  {results.map((item, i) => (
                    <li key={`${item.to}-${i}`}>
                      <Link
                        to={item.to}
                        onClick={onClose}
                        className="group flex items-center justify-between gap-4 rounded-sm px-4 py-3 transition-colors hover:bg-ivory-200/70"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                            {item.group}
                          </span>
                          <div className="truncate font-medium text-navy-950">{item.title}</div>
                          <div className="truncate text-xs text-navy-900/65">{item.subtitle}</div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-navy-950/35 group-hover:text-champagne-600" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-navy-950/10 bg-ivory-100/70 px-5 py-2.5 text-[11px] text-navy-900/60">
              <span>Press Esc to close</span>
              <span>LAX360 Partner &amp; Franchise Search</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
