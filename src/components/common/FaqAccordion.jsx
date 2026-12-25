import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus, Search } from 'lucide-react';
import { faqCategories } from '../../data/faqData';
import { useSiteData } from '../../context/SiteDataContext';

export function FaqAccordion({ defaultCategory = 'All', showControls = true, limit = null }) {
  const { store } = useSiteData();
  const [category, setCategory] = useState(defaultCategory);
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = store.faqs.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
    if (limit) list = list.slice(0, limit);
    return list;
  }, [store.faqs, category, search, limit]);

  return (
    <div>
      {showControls && (
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/45" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search frequently asked questions..."
              aria-label="Search FAQs"
              className="w-full rounded-sm border border-navy-950/15 bg-white py-2.5 pl-10 pr-4 text-sm text-navy-950 placeholder:text-navy-900/45 focus:border-champagne-500 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-sm border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  category === cat
                    ? 'border-navy-950 bg-navy-950 text-ivory-50'
                    : 'border-navy-950/15 bg-white text-navy-900/75 hover:border-navy-950/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="rounded-sm border border-navy-950/10 bg-white p-6 text-sm text-navy-900/65">
          No questions match your current filter.
        </p>
      ) : (
        <div className="divide-y divide-navy-950/12 border-y border-navy-950/12">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-champagne-600"
                >
                  <div>
                    <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                      {item.category}
                    </span>
                    <span className="font-display text-2xl font-medium leading-snug text-navy-950">
                      {item.question}
                    </span>
                  </div>
                  <span className="mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-navy-950/15 text-navy-950">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-6 pr-12 text-sm leading-relaxed text-navy-900/75">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
