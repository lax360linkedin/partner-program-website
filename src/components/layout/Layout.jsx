import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../navigation/Header';
import { Footer } from './Footer';
import { CookieConsent } from './CookieConsent';
import { AIPartnershipAssistant } from '../assistant/AIPartnershipAssistant';
import { ScrollProgressRail, PageTransition } from '../motion/MotionPrimitives';
import { CursorAtmosphere } from '../motion/CursorAtmosphere';

export function Layout({ children }) {
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  if (pathname.startsWith('/admin')) {
    return (
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-ivory-50 text-navy-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-sm focus:bg-champagne-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-navy-950"
      >
        Skip to main content
      </a>

      <ScrollProgressRail />
      <CursorAtmosphere />
      <Header />

      <main id="main-content" className="flex-1">
        <PageTransition routeKey={pathname}>{children}</PageTransition>
      </main>

      <Footer onOpenCookies={() => setCookieModalOpen(true)} />
      <CookieConsent
        forceOpen={cookieModalOpen}
        onCloseForce={() => setCookieModalOpen(false)}
      />
      <AIPartnershipAssistant />
    </div>
  );
}
