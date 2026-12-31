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
  FileEdit,
  Image as ImageIcon,
  Palette,
  Sliders,
  Briefcase,
} from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { siteConfig } from '../../config/siteConfig';
import { useSiteData } from '../../context/SiteDataContext';
import { apiClient, getAdminToken, setAdminToken } from '../../services/apiClient';
import {
  AdminOverviewPanel,
  EnquiriesManagerPanel,
  FinancialsManagerPanel,
  PartnersDirectoryPanel,
  FaqsResourcesPanel,
  SettingsAndStoriesPanel,
} from '../../components/admin/AdminModules';
import {
  PageContentManagerPanel,
  MediaManagerPanel,
  ProgramsManagerPanel,
  DesignManagerPanel,
  SiteSettingsPanel,
} from '../../components/admin/AdminCmsPanels';

const DEFAULT_ADMIN_EMAIL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_ADMIN_EMAIL) || 'admin@lax360.in';

const NAV_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'pages', label: 'Pages & Sections', icon: FileEdit },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'programs', label: 'Partner Programs', icon: Briefcase },
  { id: 'design', label: 'Design & Layout', icon: Palette },
  { id: 'site-settings', label: 'Website Settings', icon: Sliders },
  { id: 'enquiries', label: 'Enquiries Inbox', icon: Inbox },
  { id: 'financials', label: 'Financials & Calculators', icon: Calculator },
  { id: 'partners', label: 'Partner Directory', icon: Users },
  { id: 'content', label: 'FAQs & Resources', icon: BookOpen },
  { id: 'settings', label: 'Stories & Security', icon: Settings },
];

export default function AdminDashboardPage() {
  const { store, backendStatus, syncAdminBootstrap } = useSiteData();
  const [authenticated, setAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(() => Boolean(getAdminToken()));
  const [email, setEmail] = useState(DEFAULT_ADMIN_EMAIL);
  const [passcode, setPasscode] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    apiClient
      .getMe()
      .then((res) => {
        setAdminUser(res.user);
        setAuthenticated(true);
        syncAdminBootstrap();
      })
      .catch(() => {
        setAdminToken('');
        setAuthenticated(false);
      })
      .finally(() => setCheckingAuth(false));
  }, []);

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

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSubmittingAuth(true);
    try {
      const res = await apiClient.login(email.trim(), passcode);
      setAdminToken(res.token);
      setAdminUser(res.user);
      setPasscode('');
      setAuthenticated(true);
      await syncAdminBootstrap();
    } catch (err) {
      setAuthError(err.message || 'Invalid administrator email or passcode.');
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleLock = async () => {
    try {
      await apiClient.logout();
    } catch {
      // ignore if already expired
    }
    setAdminToken('');
    setAdminUser(null);
    setAuthenticated(false);
    setPasscode('');
    setAuthError('');
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-300">
        Verifying Admin Session...
      </div>
    );
  }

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

            <button type="submit" disabled={submittingAuth} className="btn-primary-champagne w-full justify-center py-3 disabled:opacity-60">
              <ShieldCheck className="h-4 w-4" />
              <span>{submittingAuth ? 'Signing In...' : 'Unlock Admin Console'}</span>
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
    <div className="flex h-screen overflow-hidden bg-ivory-50 text-navy-950">
      {/* Fixed Desktop Sidebar */}
      <aside className="hidden h-full w-64 shrink-0 flex-col justify-between overflow-y-auto bg-navy-950 p-6 text-ivory-50 lg:flex xl:w-72">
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
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Fixed Top Admin Header Bar */}
        <header className="z-30 flex shrink-0 items-center justify-between gap-4 border-b border-navy-950/12 bg-white px-5 py-4 sm:px-8">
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
                LAX360 Private Workspace · {backendStatus === 'connected' ? 'Python API Connected' : 'API Offline'} {adminUser ? `· ${adminUser.role}` : ''}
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
          <nav className="max-h-[60vh] shrink-0 overflow-y-auto border-b border-navy-950/12 bg-navy-950 p-4 text-ivory-50 lg:hidden">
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

        {/* Independently Scrollable Workspace Body */}
        <main className="flex-1 overflow-y-auto p-5 sm:p-8">
          {activeTab === 'overview' && <AdminOverviewPanel onNavigateTab={setActiveTab} />}
          {activeTab === 'pages' && <PageContentManagerPanel />}
          {activeTab === 'media' && <MediaManagerPanel />}
          {activeTab === 'programs' && <ProgramsManagerPanel />}
          {activeTab === 'design' && <DesignManagerPanel />}
          {activeTab === 'site-settings' && <SiteSettingsPanel />}
          {activeTab === 'enquiries' && <EnquiriesManagerPanel />}
          {activeTab === 'financials' && <FinancialsManagerPanel />}
          {activeTab === 'partners' && <PartnersDirectoryPanel />}
          {activeTab === 'content' && <FaqsResourcesPanel />}
          {activeTab === 'settings' && <SettingsAndStoriesPanel />}
        </main>
      </div>
    </div>
  );
}
