import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Cookie, X, Check } from 'lucide-react';

/**
 * Cookie Consent & Preferences Interface.
 * Non-essential tracking is strictly OFF by default.
 * Stores no personal form data and runs no external analytics scripts.
 */
export function CookieConsent({ forceOpen, onCloseForce }) {
  const [dismissed, setDismissed] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const showBanner = !dismissed && !prefsOpen && !forceOpen;
  const showModal = prefsOpen || forceOpen;

  const handleSave = (allowAnalytics) => {
    setAnalyticsEnabled(allowAnalytics);
    setDismissed(true);
    setPrefsOpen(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
    if (onCloseForce) onCloseForce();
  };

  return (
    <>
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="no-print fixed bottom-[74px] left-4 right-4 z-40 max-w-md rounded-sm border border-navy-950/20 bg-ivory-50 p-4 text-navy-950 shadow-editorial-dark sm:bottom-4 sm:right-auto"
          >
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-champagne-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-950">
                  Cookie Preferences
                </p>
                <p className="mt-1 text-xs leading-relaxed text-navy-900/70">
                  Optional cookies are disabled by default to protect your privacy. See our{' '}
                  <Link to="/legal/cookies" className="underline hover:text-navy-950">
                    Cookie Policy
                  </Link>
                  .
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSave(false)}
                    className="rounded-sm bg-navy-950 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-50 hover:bg-navy-800"
                  >
                    Essential Only
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrefsOpen(true)}
                    className="rounded-sm border border-navy-950/20 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-navy-950 hover:bg-navy-950/5"
                  >
                    Customize
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Cookie preference settings"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm"
            onClick={() => {
              setPrefsOpen(false);
              if (onCloseForce) onCloseForce();
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="w-full max-w-lg rounded-sm border border-navy-950/15 bg-ivory-50 p-6 text-navy-950 shadow-editorial-dark"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="eyebrow-label text-champagne-600">Privacy Controls</span>
                  <h2 className="mt-1 font-display text-3xl font-semibold">Cookie Preferences</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPrefsOpen(false);
                    if (onCloseForce) onCloseForce();
                  }}
                  aria-label="Close cookie preferences"
                  className="rounded-sm p-1.5 text-navy-900/60 hover:bg-navy-950/5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-navy-900/70">
                Manage your privacy preferences below. No external tracking scripts are enabled
                by default.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-start justify-between gap-4 rounded-sm border border-navy-950/10 bg-white p-4">
                  <div>
                    <div className="text-sm font-semibold">Essential Interface Functionality</div>
                    <p className="mt-0.5 text-xs text-navy-900/65">
                      Required for core page navigation and accessibility preferences. Always active.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-sm bg-emerald-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-900">
                    Always On
                  </span>
                </div>

                <label className="flex cursor-pointer items-start justify-between gap-4 rounded-sm border border-navy-950/10 bg-white p-4">
                  <div>
                    <div className="text-sm font-semibold">Optional Analytics (Future Phase)</div>
                    <p className="mt-0.5 text-xs text-navy-900/65">
                      Off by default. Reserved for anonymized performance insights if approved later.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-navy-950"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => handleSave(false)}
                  className="btn-outline-dark"
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  onClick={() => handleSave(analyticsEnabled)}
                  className="btn-primary-navy"
                >
                  Save Preferences
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {savedNotice && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-sm bg-navy-950 px-4 py-2.5 text-xs font-medium text-ivory-50 shadow-lg sm:bottom-6"
          >
            <Check className="h-4 w-4 text-champagne-400" />
            <span>Cookie preferences updated for this session.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
