import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

/**
 * Editorial Visual Showcase Gallery + Keyboard-Accessible Lightbox Modal.
 * Adapted from the reference showcase gallery pattern using exclusively original LAX360 imagery
 * (zero fake awards, political photos, or unverified partner claims).
 */
export function LightboxGallery({
  eyebrow = 'Visual Showcase',
  title = 'Inside the LAX360 Ecosystem.',
  subtitle = '',
  items = [],
  bgClass = 'bg-ivory-100',
}) {
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, items.length]);

  const current = activeIdx !== null ? items[activeIdx] : null;

  return (
    <section className={`${bgClass} py-20 lg:py-24`}>
      <div className="container-editorial">
        <div className="max-w-2xl">
          <span className="eyebrow-label text-champagne-600">{eyebrow}</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-navy-950 sm:text-5xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm leading-relaxed text-navy-900/75">{subtitle}</p>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-navy-950/12 bg-white text-left transition-all duration-300 hover:border-champagne-500 hover:shadow-editorial"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy-950/0 transition-colors duration-300 group-hover:bg-navy-950/35" />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-navy-950/75 text-ivory-50 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4">
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                  {item.tag}
                </span>
                <div className="mt-1 font-display text-xl font-semibold text-navy-950">
                  {item.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Photo Viewer Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-[98] flex items-center justify-center bg-navy-950/92 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-ivory-50/15 bg-navy-950 text-ivory-50 shadow-editorial-dark"
            >
              <div className="flex items-center justify-between border-b border-ivory-50/10 px-5 py-3">
                <div className="text-xs font-medium text-ivory-200/80">
                  <span className="font-mono text-champagne-300">
                    {activeIdx + 1} / {items.length}
                  </span>{' '}
                  · {current.title}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="Close lightbox"
                  className="rounded-sm p-1.5 text-ivory-200/75 hover:bg-white/10 hover:text-ivory-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-black">
                <img
                  src={current.image.src}
                  alt={current.image.alt}
                  className="h-full w-full object-cover"
                />
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((activeIdx - 1 + items.length) % items.length)}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-sm border border-ivory-50/20 bg-navy-950/75 p-2.5 text-ivory-50 backdrop-blur-sm hover:bg-navy-900"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIdx((activeIdx + 1) % items.length)}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm border border-ivory-50/20 bg-navy-950/75 p-2.5 text-ivory-50 backdrop-blur-sm hover:bg-navy-900"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-4 text-xs leading-relaxed text-ivory-200/80">
                <span className="font-semibold uppercase tracking-[0.14em] text-champagne-300">
                  {current.tag}
                </span>
                <p className="mt-1">{current.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
