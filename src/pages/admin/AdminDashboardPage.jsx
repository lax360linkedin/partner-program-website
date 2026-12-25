import React, { useState } from 'react';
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
} from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { siteConfig } from '../../config/siteConfig';
import {
  AdminOverviewPanel,
  EnquiriesManagerPanel,
  ServicesManagerPanel,
  FinancialsManagerPanel,
  PartnersDirectoryPanel,
  FaqsResourcesPanel,
  SettingsAndStoriesPanel,
} from '../../components/admin/AdminModules';

const NAV_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries Inbox', icon: Inbox },
  { id: 'services', label: 'Service Categories (6)', icon: Layers },
  { id: 'financials', label: 'Financials & Calculators', icon: Calculator },
  { id: 'partners', label: 'Partner Directory', icon: Users },
  { id: 'content', label: 'FAQs & Resources', icon: BookOpen },
  { id: 'settings', label: 'Stories & Settings', icon: Settings },
];

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenu, setMobileMenu] = useState(false);

  const currentTab = NAV_TABS.find((t) => t.id === activeTab) || NAV_TABS[0];

  useDocumentMeta({
    title: `Admin Console · ${currentTab.label}`,
    description: 'LAX360 Partner & Franchise Program Administrative Console.',
    path: '/admin',
  });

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
                Admin Console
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
                  className={`flex w-full items-center gap-3 rounded-sm px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-champagne-400 text-navy-950'
                      : 'text-ivory-200/80 hover:bg-white/[0.06] hover:text-ivory-50'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-between rounded-sm border border-ivory-50/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-champagne-300 hover:bg-white/[0.08]"
        >
          <span>View Public Website</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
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
                LAX360 Management Workspace
              </span>
              <h1 className="font-display text-2xl font-semibold text-navy-950 sm:text-3xl">
                {currentTab.label}
              </h1>
            </div>
          </div>

          <Link to="/" className="btn-outline-dark text-[11px]">
            <span>Public Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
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
                    className={`flex items-center gap-2.5 rounded-sm px-3 py-2 text-left text-xs font-semibold ${
                      active ? 'bg-champagne-400 text-navy-950' : 'text-ivory-200 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Active Panel */}
        <main className="flex-1 p-5 sm:p-8">
          {activeTab === 'overview' && <AdminOverviewPanel onNavigateTab={setActiveTab} />}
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
