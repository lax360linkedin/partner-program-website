import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Search, ExternalLink, ArrowUpRight, Calendar } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { SearchModal } from './SearchModal';
import { useSiteData } from '../../context/SiteDataContext';

/**
 * Minimal, luxury global header displaying strictly the four primary navigation links:
 * Home · Referral Partner · Authorized Partner · Franchise
 * with an animated sliding champagne-gold active indicator (layoutId).
 * No dropdown/mega menus in the header; all other routes remain intact & linked via Footer/Search.
 */
export function Header() {
  const { store } = useSiteData();
  const siteSettings = store.siteSettings || {};
  const primaryNav =
    siteSettings.navLinks && siteSettings.navLinks.length > 0
      ? siteSettings.navLinks
      : siteConfig.navigation.primary;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const solidHeader = scrolled || mobileOpen;

  const isNavActive = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-[60] transition-shadow duration-200 ${
          solidHeader
            ? 'border-b border-navy-950/12 bg-ivory-50 text-navy-950 shadow-sm'
            : 'border-b border-ivory-50/10 bg-navy-950/35 text-ivory-50 backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Official LAX360 Shield Emblem */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 focus-visible:outline-champagne-500"
            aria-label="LAX360 Partner & Franchise Program — Home"
          >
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
              className="h-10 w-10 shrink-0 object-contain drop-shadow-sm xl:h-11 xl:w-11"
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-display text-xl font-bold tracking-[0.06em] ${
                  solidHeader ? 'text-navy-950' : 'text-ivory-50'
                }`}
              >
                LAX360
              </span>
              <span
                className={`mt-0.5 hidden whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.2em] lg:block ${
                  solidHeader ? 'text-brand-crimson' : 'text-champagne-300'
                }`}
              >
                Partner &amp; Franchise
              </span>
            </div>
          </Link>

          {/* Desktop & Laptop Primary Navigation — Strictly 4 Links */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 md:flex lg:gap-2 xl:gap-5"
          >
            {primaryNav.map((item) => {
              const active = isNavActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap px-2 py-2 text-[12px] font-medium tracking-[0.01em] lg:px-3 lg:text-[13px] ${
                    active
                      ? solidHeader
                        ? 'text-navy-950 font-semibold'
                        : 'text-champagne-300 font-semibold'
                      : solidHeader
                      ? 'text-navy-900/85 hover:text-navy-950'
                      : 'text-ivory-50/90 hover:text-ivory-50'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="header-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full ${
                        solidHeader ? 'bg-champagne-600' : 'bg-champagne-300'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Actions (preserved functionality) */}
          <div className="hidden shrink-0 items-center gap-2 md:flex lg:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search opportunities, services, and FAQs"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-sm border transition-colors ${
                solidHeader
                  ? 'border-navy-950/15 text-navy-900 hover:border-navy-950/35 hover:bg-navy-950/5'
                  : 'border-ivory-50/25 text-ivory-50 hover:border-ivory-50/50 hover:bg-white/10'
              }`}
            >
              <Search className="h-4 w-4" />
            </button>

            <a
              href={siteConfig.externalLinks.partnerPortal}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-1 whitespace-nowrap rounded-sm px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] lg:inline-flex ${
                solidHeader
                  ? 'text-navy-950 hover:text-champagne-600'
                  : 'text-ivory-100 hover:text-champagne-300'
              }`}
            >
              <span className="xl:hidden">Login</span>
              <span className="hidden xl:inline">Partner Login</span>
              <ExternalLink className="h-3 w-3 shrink-0 opacity-75" aria-hidden="true" />
            </a>

            <Link
              to="/consultation"
              className={`hidden items-center gap-1.5 whitespace-nowrap rounded-sm border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] min-[1360px]:inline-flex ${
                solidHeader
                  ? 'border-navy-950/30 text-navy-950 hover:bg-navy-950/5'
                  : 'border-ivory-50/40 text-ivory-50 hover:bg-white/10'
              }`}
            >
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Book Consultation</span>
            </Link>

            <Link
              to="/apply"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm bg-champagne-400 px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-navy-950 transition-colors hover:bg-champagne-300 lg:px-3.5 lg:text-[11px]"
            >
              <span className="xl:hidden">Apply</span>
              <span className="hidden xl:inline">Become a Partner</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Controls (< 768px) */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border ${
                solidHeader ? 'border-navy-950/15 text-navy-950' : 'border-ivory-50/25 text-ivory-50'
              }`}
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border ${
                solidHeader ? 'border-navy-950/15 text-navy-950' : 'border-ivory-50/25 text-ivory-50'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation (< 768px) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-navy-950/10 bg-ivory-50 text-navy-950 md:hidden"
            >
              <div className="mx-auto w-full px-5 py-5">
                <nav aria-label="Mobile navigation" className="divide-y divide-navy-950/10">
                  {primaryNav.map((item) => {
                    const active = isNavActive(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        className={`flex items-center justify-between py-4 text-sm font-semibold transition-colors ${
                          active ? 'text-champagne-600' : 'text-navy-950 hover:text-champagne-600'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-champagne-600" aria-hidden="true" />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-5 flex flex-col gap-3 border-t border-navy-950/10 pt-5">
                  <Link to="/apply" className="btn-primary-champagne w-full">
                    Become a Partner / Franchise
                  </Link>
                  <Link to="/consultation" className="btn-outline-dark w-full">
                    Book Consultation
                  </Link>
                  <a
                    href={siteConfig.externalLinks.partnerPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900/80"
                  >
                    Partner Login (External Portal)
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
