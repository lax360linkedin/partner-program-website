import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useSiteData } from '../../context/SiteDataContext';

export function Footer({ onOpenCookies }) {
  const { store } = useSiteData();
  const siteSettings = store.siteSettings || {};
  const year = siteConfig.copyrightYear || new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-ivory-100">
      {/* Subtle Demo Disclosure Band */}
      {siteConfig.demoBanner.enabled && (
        <div className="border-b border-ivory-50/10 bg-navy-900/80">
          <div className="container-editorial flex flex-col gap-2 py-3.5 text-xs text-ivory-200/80 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 font-medium text-champagne-300">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{siteConfig.demoBanner.shortText}</span>
            </div>
            <p className="max-w-3xl text-[11px] leading-relaxed text-ivory-200/70">
              {siteConfig.demoBanner.fullText}
            </p>
          </div>
        </div>
      )}

      <div className="container-editorial py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <img
                src={
                  siteSettings.logoSrc && !siteSettings.logoSrc.startsWith('/assets/')
                    ? siteSettings.logoSrc
                    : siteConfig.logo.src
                }
                alt={siteSettings.logoAlt || siteConfig.logo.alt}
                onError={(e) => {
                  if (e.currentTarget.src !== siteConfig.logo.src) {
                    e.currentTarget.src = siteConfig.logo.src;
                  }
                }}
                className="h-14 w-14 shrink-0 object-contain"
              />
              <div>
                <div className="font-display text-2xl font-bold tracking-[0.06em] text-ivory-50">
                  LAX360 PVT LTD
                </div>
                <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-300">
                  Design ★ Develop ★ Service
                </div>
              </div>
            </Link>
            <p className="mt-5 font-display text-2xl font-medium text-ivory-50">
              {siteSettings.brandName || siteConfig.siteTitle}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory-200/70">
              Operated by {siteSettings.legalName || siteConfig.legalName}.{' '}
              {siteSettings.footerDescription ||
                'A dedicated public opportunity platform connecting entrepreneurs, professionals, investors, and organizations across technology, AI, education, and digital business services.'}
            </p>

            <div className="mt-6 space-y-2 border-t border-ivory-50/10 pt-5 text-xs text-ivory-200/75">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a href={`mailto:${siteConfig.contact.primaryEmail}`} className="hover:text-champagne-300">
                  {siteConfig.contact.primaryEmail}
                </a>
                <a href={`tel:+919566679928`} className="hover:text-champagne-300">
                  {siteConfig.contact.primaryPhone}
                </a>
              </div>
              <p className="text-[11px] text-ivory-200/60">
                Branches: Salem (9:30 AM – 7:00 PM) · Bangalore · Mumbai
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-[11px] font-medium uppercase tracking-[0.12em]">
                <a
                  href={siteConfig.externalLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-champagne-300 hover:text-ivory-50"
                >
                  WhatsApp
                </a>
                <a
                  href={siteConfig.externalLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory-200/70 hover:text-ivory-50"
                >
                  Instagram
                </a>
                <a
                  href={siteConfig.externalLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory-200/70 hover:text-ivory-50"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {siteConfig.footer.columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-300">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.to}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-ivory-200/75 transition-colors hover:text-ivory-50"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={link.to}
                          className="text-sm text-ivory-200/75 transition-colors hover:text-ivory-50"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-ivory-50/10 pt-7 text-xs text-ivory-200/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved. Official partnership,
            franchise, and commercial terms are governed by executed agreements.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {siteConfig.footer.legalLinks.map((l) => (
              <Link key={l.to} to={l.to} className="transition-colors hover:text-ivory-50">
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={onOpenCookies}
              className="transition-colors hover:text-ivory-50"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
