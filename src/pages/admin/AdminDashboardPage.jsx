import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  Layers,
  Calculator,
  Users,
  BookOpen,
  Settings,
  ArrowUpRight,
  Menu,
  X,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  ShieldCheck,
} from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { siteConfig } from '../../config/siteConfig';
import { useSiteData } from '../../context/SiteDataContext';
import {
  AdminOverviewPanel,
  EnquiriesManagerPanel,
  ServicesManagerPanel,
  FinancialsManagerPanel,
  PartnersDirectoryPanel,
  FaqsResourcesPanel,
  SettingsAndStoriesPanel,
} from '../../components/admin/AdminModules';

const SESSION_KEY = 'lax360_admin_auth_v1';
const PASSCODE_STORAGE_KEY = 'lax360_admin_passcode_v1';

const DEFAULT_ADMIN_EMAIL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_ADMIN_EMAIL) || 'admin@lax360.in';
const ENV_ADMIN_PASSCODE =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_ADMIN_PASSCODE) || 'LAX360@Admin2026';

function getActivePasscode() {
  try {
    return localStorage.getItem(PASSCODE_STORAGE_KEY) || ENV_ADMIN_PASSCODE;
  } catch {
    return ENV_ADMIN_PASSCODE;
  }
}

const NAV_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries Inbox', icon: Inbox },
  { id: 'services', label: 'Service Categories', icon: Layers },
  { id: 'financials', label: 'Financials & Calculators', icon: Calculator },
  { id: 'partners', label: 'Partner Directory', icon: Users },
  { id: 'content', label: 'FAQs & Resources', icon: BookOpen },
  { id: 'settings', label: 'Stories & Settings', icon: Settings },
];

export default function AdminDashboardPage() {
  const { store } = useSiteData();
  const [authenticated, setAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [email, setEmail] = useState(DEFAULT_ADMIN_EMAIL);
  const [passcode, setPasscode] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenu, setMobileMenu] = useState(false);

  const currentTab = NAV_TABS.find((t) => t.id === activeTab) || NAV_TABS[0];
  const newEnquiriesCount = store.enquiries.filter((e) => e.status === 'New').length;

  useDocumentMeta({
    title: authenticated ? `Admin Console · ${currentTab.label}` : 'Private Admin Sign-In',
    description: 'Private LAX360 Partner & Franchise Administrative Console.',
    path: '/admin',
  });

  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    const created = !meta;
    if (created) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
    }
    const prev = meta.getAttribute('content');
    meta.setAttribute('content', 'noindex, nofollow');
    return () => {
      if (created) {
        meta.remove();
      } else if (prev !== null) {
        meta.setAttribute('content', prev);
      } else {
        meta.removeAttribute('content');
      }
    };
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const expectedPass = getActivePasscode();
    if (
      email.trim().toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase() &&
      passcode === expectedPass
    ) {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage restrictions
      }
      setAuthError('');
      setPasscode('');
      setAuthenticated(true);
    } else {
      setAuthError('Invalid administrator email or passcode.');
    }
  };

  const handleLock = () => {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setAuthenticated(false);
    setPasscode('');
    setAuthError('');
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4 py-12 text-ivory-50">
        <div className="w-full max-w-md rounded-sm border border-ivory-50/15 bg-white/[0.04] p-8 shadow-editorial-dark backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-ivory-50/12 pb-5">
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="font-display text-lg font-bold tracking-[0.06em]">LAX360</div>
                <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-champagne-300">
                  Private Admin Console
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-sm border border-champagne-400/30 bg-champagne-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-champagne-300">
              <Lock className="h-3 w-3" /> Restricted
            </span>
          </div>

          <h1 className="mt-6 font-display text-3xl font-semibold text-ivory-50">
            Administrator Sign-In
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-ivory-200/70">
            Authorized personnel only. Sign in to manage enquiries, service categories, calculator
            defaults, partner directory, FAQs, and site configuration.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-sm border border-ivory-50/20 bg-white/[0.06] px-3.5 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-champagne-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-passcode"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80"
              >
                Passcode
              </label>
              <div className="relative">
                <input
                  id="admin-passcode"
                  type={showPass ? 'text' : 'password'}
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter admin passcode"
                  className="w-full rounded-sm border border-ivory-50/20 bg-white/[0.06] px-3.5 py-2.5 pr-10 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-champagne-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory-200/60 hover:text-ivory-50"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="rounded-sm border border-rose-400/40 bg-rose-500/15 px-3 py-2 text-xs text-rose-200">
                {authError}
              </div>
            )}

            <button type="submit" className="btn-primary-champagne w-full justify-center py-3">
              <ShieldCheck className="h-4 w-4" />
              <span>Unlock Admin Console</span>
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-ivory-50/10 pt-4 text-[11px] text-ivory-200/60">
            <Link to="/" className="hover:text-champagne-300">
              ← Return to Public Site
            </Link>
            <span>noindex · Private Route</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory-50 text-navy-950 lg:grid lg:grid-cols-12">
      {/* Desktop Sidebar */}
      <aside className="hidden flex-col justify-between bg-navy-950 p-6 text-ivory-50 lg:col-span-3 lg:flex xl:col-span-2">
        <div>
          <Link to="/" className="flex items-center gap-3 border-b border-ivory-50/12 pb-5">
            <img
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              className="h-10 w-10 object-contain"
            />
            <div>
              <div className="font-display text-lg font-bold tracking-[0.06em]">LAX360</div>
              <div className="text-[9px] font-semibold uppercase tracking-[0.18em] text-champagne-300">
                Private Admin
              </div>
            </div>
          </Link>

          <nav aria-label="Admin sections" className="mt-6 space-y-1">
            {NAV_TABS.map((t) => {
              const Icon = t.icon;
              const active = t.id === activeTab;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-sm px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-champagne-400 text-navy-950'
                      : 'text-ivory-200/80 hover:bg-white/[0.06] hover:text-ivory-50'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.label}</span>
                  </span>
                  {t.id === 'enquiries' && newEnquiriesCount > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-navy-950 text-champagne-300' : 'bg-champagne-400 text-navy-950'
                      }`}
                    >
                      {newEnquiriesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 space-y-2">
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex w-full items-center justify-between rounded-sm border border-rose-400/25 bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
          >
            <span>Lock Console</span>
            <LogOut className="h-3.5 w-3.5" />
          </button>
          <Link
            to="/"
            className="inline-flex w-full items-center justify-between rounded-sm border border-ivory-50/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-champagne-300 hover:bg-white/[0.08]"
          >
            <span>View Public Website</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex flex-col lg:col-span-9 xl:col-span-10">
        {/* Top Admin Header Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-navy-950/12 bg-white px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle admin navigation"
              className="rounded-sm border border-navy-950/15 p-2 lg:hidden"
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                LAX360 Private Management Workspace
              </span>
              <h1 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                {currentTab.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-950 hover:border-rose-600 hover:text-rose-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
            <Link to="/" className="btn-outline-dark text-[11px]">
              <span>Public Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenu && (
          <nav className="border-b border-navy-950/12 bg-navy-950 p-4 text-ivory-50 lg:hidden">
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {NAV_TABS.map((t) => {
                const Icon = t.icon;
                const active = t.id === activeTab;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(t.id);
                      setMobileMenu(false);
                    }}
                    className={`flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-left text-xs font-semibold ${
                      active ? 'bg-champagne-400 text-navy-950' : 'text-ivory-200 hover:bg-white/[0.06]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Workspace Body */}
        <main className="flex-1 p-5 sm:p-8">
          {activeTab === 'overview' && <AdminOverviewPanel onNavigate={setActiveTab} />}
          {activeTab === 'enquiries' && <EnquiriesManagerPanel />}
          {activeTab === 'services' && <ServicesManagerPanel />}
          {activeTab === 'financials' && <FinancialsManagerPanel />}
          {activeTab === 'partners' && <PartnersDirectoryPanel />}
          {activeTab === 'content' && <FaqsResourcesPanel />}
          {activeTab === 'settings' && <SettingsAndStoriesPanel />}
        </main>
      </div>
    </div>
  );
}
