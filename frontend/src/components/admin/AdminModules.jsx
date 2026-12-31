import React, { useState } from 'react';
import {
  Search,
  Trash2,
  Plus,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  X,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { apiClient } from '../../services/apiClient';

const formatINR = (n) => `₹${Math.round(Number(n) || 0).toLocaleString('en-IN')}`;

/* ============================================================================
 * 1. OVERVIEW & ANALYTICS
 * ========================================================================== */
export function AdminOverviewPanel({ onNavigateTab, onNavigate }) {
  const { store, backendStatus } = useSiteData();
  const go = onNavigateTab || onNavigate || (() => {});
  const totalPages = (store.pages || []).length;
  const totalSections = (store.pages || []).reduce((acc, p) => acc + p.sections.length, 0);
  const mediaCount = (store.mediaLibrary || []).length;
  const newEnquiries = store.enquiries.filter((e) => e.status === 'New').length;

  const kpis = [
    {
      label: 'Website Pages & Sections',
      value: `${totalPages} / ${totalSections}`,
      sub: 'Pages & editable sections',
      tab: 'pages',
    },
    {
      label: 'Media Library',
      value: mediaCount,
      sub: 'Page-wise & bulk-upload assets',
      tab: 'media',
    },
    {
      label: 'Partner Programs',
      value: 3,
      sub: 'Referral · Authorized · Franchise',
      tab: 'programs',
    },
    {
      label: 'Enquiries Inbox',
      value: store.enquiries.length,
      sub: `${newEnquiries} New awaiting review`,
      tab: 'enquiries',
    },
  ];

  const modelBreakdown = [
    {
      label: 'Referral Partner Enquiries',
      count: store.enquiries.filter((e) => e.model === 'referral').length,
      color: '#5FD1BA',
    },
    {
      label: 'Authorized Partner Enquiries',
      count: store.enquiries.filter((e) => e.model === 'authorized').length,
      color: '#7FA9EB',
    },
    {
      label: 'Franchise Enquiries',
      count: store.enquiries.filter((e) => e.model === 'franchise').length,
      color: '#D4B475',
    },
  ];

  const totalEnq = Math.max(1, store.enquiries.length);

  return (
    <div className="space-y-8">
      {/* Backend Connectivity Banner */}
      <div
        className={`rounded-sm border px-4 py-3 text-xs leading-relaxed ${
          backendStatus === 'connected'
            ? 'border-emerald-700/20 bg-emerald-50 text-emerald-950'
            : 'border-amber-700/20 bg-amber-50 text-amber-950'
        }`}
      >
        {backendStatus === 'connected' ? (
          <>
            <strong>Python FastAPI + SQLite Connected:</strong> Enquiries, CMS pages, programs, design settings, and uploaded media persist to the backend database.
          </>
        ) : (
          <>
            <strong>Backend Offline:</strong> Start the Python FastAPI server (`uvicorn app.main:app`) to enable database persistence and real media uploads.
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <button
            key={k.label}
            type="button"
            onClick={() => go(k.tab)}
            className="rounded-sm border border-navy-950/12 bg-white p-6 text-left shadow-sm transition-all hover:border-champagne-500 hover:shadow-editorial"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
              {k.label}
            </span>
            <div className="mt-2 font-display text-4xl font-semibold text-navy-950">
              {k.value}
            </div>
            <div className="mt-1.5 text-xs text-navy-900/65">{k.sub}</div>
          </button>
        ))}
      </div>

      {/* Quick Management & Program Shortcuts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-sm border border-navy-950/12 bg-white p-6 lg:col-span-6">
          <h3 className="font-display text-2xl font-semibold text-navy-950">
            Quick Management Shortcuts
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
            {[
              { label: 'Edit Pages & Sections', tab: 'pages' },
              { label: 'Manage Media', tab: 'media' },
              { label: 'Partner Programs', tab: 'programs' },
              { label: 'Design & Previews', tab: 'design' },
              { label: 'Website Settings', tab: 'site-settings' },
              { label: 'Calculators & Packages', tab: 'financials' },
            ].map((s) => (
              <button
                key={s.tab}
                type="button"
                onClick={() => go(s.tab)}
                className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-3 text-left font-semibold text-navy-950 transition-colors hover:border-champagne-500 hover:bg-champagne-400/15"
              >
                {s.label} →
              </button>
            ))}
          </div>
        </div>

        {/* Recently Updated Content Feed */}
        <div className="rounded-sm border border-navy-950/12 bg-white p-6 lg:col-span-6">
          <h3 className="font-display text-2xl font-semibold text-navy-950">
            Recently Updated Content
          </h3>
          <div className="mt-4 divide-y divide-navy-950/10 text-xs">
            {(store.activityLog || []).slice(0, 5).map((act) => (
              <div key={act.id} className="flex items-start justify-between gap-3 py-2.5">
                <div>
                  <span className="font-semibold text-champagne-700">{act.area}: </span>
                  <span className="text-navy-950">{act.action}</span>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-navy-900/50">{act.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Enquiries */}
        <div className="rounded-sm border border-navy-950/12 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-navy-950/10 pb-4">
            <h3 className="font-display text-2xl font-semibold text-navy-950">
              Recent Enquiries
            </h3>
            <button
              type="button"
              onClick={() => go('enquiries')}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-champagne-700 hover:text-navy-950"
            >
              Manage All →
            </button>
          </div>
          <div className="mt-4 divide-y divide-navy-950/10">
            {store.enquiries.slice(0, 5).map((enq) => (
              <div key={enq.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                <div>
                  <div className="font-semibold text-navy-950">
                    {enq.fullName}{' '}
                    <span className="ml-1.5 font-mono text-[10px] text-navy-900/50">
                      {enq.id}
                    </span>
                  </div>
                  <div className="mt-0.5 text-navy-900/65">
                    {enq.city} · <span className="capitalize">{enq.model}</span> · {enq.division}
                  </div>
                </div>
                <span className="rounded-sm bg-ivory-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-navy-950">
                  {enq.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Distribution Chart */}
        <div className="rounded-sm bg-navy-950 p-6 text-ivory-50 lg:col-span-5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-300">
            Enquiry Distribution
          </span>
          <h3 className="mt-1 font-display text-2xl font-semibold">By Partnership Model</h3>
          <div className="mt-6 space-y-4">
            {modelBreakdown.map((m) => {
              const pct = Math.round((m.count / totalEnq) * 100);
              return (
                <div key={m.label}>
                  <div className="flex justify-between text-xs">
                    <span className="text-ivory-200/80">{m.label}</span>
                    <span className="font-mono font-semibold text-ivory-50">
                      {m.count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.max(4, pct)}%`, backgroundColor: m.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. ENQUIRIES & APPLICATIONS INBOX
 * ========================================================================== */
export function EnquiriesManagerPanel() {
  const { store, updateEnquiryStatus, deleteEnquiry } = useSiteData();
  const [query, setQuery] = useState('');
  const [modelFilter, setModelFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = store.enquiries.filter((e) => {
    const mOk = modelFilter === 'all' || e.model === modelFilter;
    const q = query.trim().toLowerCase();
    const qOk =
      !q ||
      e.fullName.toLowerCase().includes(q) ||
      e.city.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q);
    return mOk && qOk;
  });

  const exportCsv = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'City', 'Model', 'Division', 'Status', 'Created'];
    const rows = filtered.map((e) =>
      [e.id, e.fullName, e.email, e.phone, e.city, e.model, e.division, e.status, e.createdAt]
        .map((c) => `"${String(c || '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lax360-enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-navy-950/12 bg-white p-4">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, city, email or ID..."
              className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 py-2 pl-9 pr-3 text-xs focus:border-champagne-500 focus:outline-none"
            />
          </div>
          <select
            value={modelFilter}
            onChange={(e) => setModelFilter(e.target.value)}
            className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 text-xs focus:border-champagne-500 focus:outline-none"
          >
            <option value="all">All Models</option>
            <option value="referral">Referral Partner</option>
            <option value="authorized">Authorized Partner</option>
            <option value="franchise">Franchise</option>
          </select>
        </div>
        <button type="button" onClick={exportCsv} className="btn-outline-dark text-[11px]">
          <Download className="h-3.5 w-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-sm border border-navy-950/12 bg-white">
        <table className="w-full min-w-[760px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-navy-950/12 bg-navy-950 text-[10px] uppercase tracking-[0.14em] text-ivory-200">
              <th className="px-4 py-3.5">ID</th>
              <th className="px-4 py-3.5">Applicant</th>
              <th className="px-4 py-3.5">City</th>
              <th className="px-4 py-3.5">Model</th>
              <th className="px-4 py-3.5">Division</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-950/10">
            {filtered.map((enq) => (
              <tr key={enq.id} className="hover:bg-ivory-50">
                <td className="px-4 py-3 font-mono text-[11px] font-semibold text-champagne-700">
                  {enq.id}
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-navy-950">{enq.fullName}</div>
                  <div className="text-[11px] text-navy-900/60">{enq.email}</div>
                </td>
                <td className="px-4 py-3 text-navy-900/80">{enq.city}</td>
                <td className="px-4 py-3 capitalize text-navy-900/80">{enq.model}</td>
                <td className="px-4 py-3 text-navy-900/80">{enq.division}</td>
                <td className="px-4 py-3">
                  <select
                    value={enq.status}
                    onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                    className="rounded-sm border border-navy-950/15 bg-ivory-50 px-2 py-1 text-[11px] font-semibold text-navy-950"
                  >
                    {['New', 'In Consultation', 'Verified', 'Approved', 'Archived'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(enq)}
                      className="rounded-sm border border-navy-950/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] hover:border-champagne-500"
                    >
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteEnquiry(enq.id)}
                      aria-label={`Delete ${enq.id}`}
                      className="rounded-sm p-1 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-navy-900/60">
                  No enquiries match the selected filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-navy-950/50 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 shadow-editorial-dark">
            <div>
              <div className="flex items-center justify-between border-b border-navy-950/10 pb-4">
                <div>
                  <span className="font-mono text-xs text-champagne-700">{selected.id}</span>
                  <h3 className="font-display text-2xl font-semibold text-navy-950">
                    {selected.fullName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-sm p-1.5 hover:bg-ivory-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <dl className="mt-5 space-y-3 text-xs">
                <div><dt className="text-navy-900/55">Email</dt><dd className="font-semibold">{selected.email}</dd></div>
                <div><dt className="text-navy-900/55">Phone</dt><dd className="font-semibold">{selected.phone}</dd></div>
                <div><dt className="text-navy-900/55">City</dt><dd className="font-semibold">{selected.city} {selected.state ? `· ${selected.state}` : ''}</dd></div>
                <div><dt className="text-navy-900/55">Model &amp; Division</dt><dd className="font-semibold capitalize">{selected.model} · {selected.division}</dd></div>
                <div><dt className="text-navy-900/55">Submitted</dt><dd className="font-mono">{selected.createdAt}</dd></div>
                <div>
                  <dt className="mb-1 text-navy-900/55">Reviewer Notes</dt>
                  <textarea
                    rows={4}
                    value={selected.notes || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelected((p) => ({ ...p, notes: val }));
                      updateEnquiryStatus(selected.id, selected.status, val);
                    }}
                    className="w-full rounded-sm border border-navy-950/20 p-2.5 text-xs focus:border-champagne-500 focus:outline-none"
                  />
                </div>
              </dl>
            </div>
            <button type="button" onClick={() => setSelected(null)} className="btn-primary-navy w-full">
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 3. SERVICE CATEGORIES MANAGER (6 MAIN CATEGORIES)
 * ========================================================================== */
export function ServicesManagerPanel() {
  const { store, updateService } = useSiteData();

  return (
    <div className="space-y-5">
      <div className="rounded-sm border border-navy-950/12 bg-white p-5 text-xs text-navy-900/75">
        Manage the <strong>{store.services.length} main service categories</strong> displayed across
        Home, Referral Partner, Authorized Partner, and Franchise pages. Changes reflect immediately
        in the showcase.
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {store.services.map((srv) => (
          <div key={srv.id} className="rounded-sm border border-navy-950/12 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-3 border-b border-navy-950/10 pb-4">
              <div>
                <span className="font-mono text-xs text-champagne-700">0{srv.order}</span>
                <h3 className="mt-0.5 font-display text-2xl font-semibold text-navy-950">
                  {srv.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateService(srv.id, {
                    isUpcoming: !srv.isUpcoming,
                    status: !srv.isUpcoming ? 'Under Development' : 'Available',
                  })
                }
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                  srv.isUpcoming
                    ? 'border-amber-600/30 bg-amber-50 text-amber-900'
                    : 'border-emerald-700/25 bg-emerald-50 text-emerald-900'
                }`}
              >
                {srv.isUpcoming ? <Clock className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                <span>{srv.isUpcoming ? 'Under Development' : 'Available'}</span>
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold text-navy-900/70">Category Title</label>
                <input
                  type="text"
                  value={srv.name}
                  onChange={(e) => updateService(srv.id, { name: e.target.value })}
                  className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 focus:border-champagne-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold text-navy-900/70">Home Summary</label>
                <textarea
                  rows={2}
                  value={srv.home?.summary || ''}
                  onChange={(e) =>
                    updateService(srv.id, { home: { ...srv.home, summary: e.target.value } })
                  }
                  className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 focus:border-champagne-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. FINANCIALS & CALCULATOR CONFIG
 * ========================================================================== */
export function FinancialsManagerPanel() {
  const { store, updateFranchisePackage, updateReferralDefaults, updateAuthorizedDefaults } =
    useSiteData();

  return (
    <div className="space-y-8">
      {/* Referral & Authorized Defaults */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-navy-950/12 bg-white p-6">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-800">
            Referral Partner Calculator Defaults
          </span>
          <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
            Commission Defaults
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
            {[
              { key: 'monthlyReferrals', label: 'Monthly Referrals' },
              { key: 'conversionRate', label: 'Conversion Rate (%)' },
              { key: 'avgBusinessValue', label: 'Avg Business Value (₹)' },
              { key: 'commissionRate', label: 'Commission Rate (%)' },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-1 block font-semibold text-navy-900/70">{f.label}</label>
                <input
                  type="number"
                  min={0}
                  value={store.referralDefaults[f.key]}
                  onChange={(e) =>
                    updateReferralDefaults({ [f.key]: Math.max(0, Number(e.target.value) || 0) })
                  }
                  className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 font-mono focus:border-champagne-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-sm border border-navy-950/12 bg-white p-6">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F4B8F]">
            Authorized Partner Calculator Defaults
          </span>
          <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
            Investment &amp; Sales Defaults
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
            {[
              { key: 'initialInvestment', label: 'Initial Investment (₹)' },
              { key: 'monthlySales', label: 'Monthly Sales' },
              { key: 'avgSaleValue', label: 'Avg Sale Value (₹)' },
              { key: 'commissionRate', label: 'Commission Rate (%)' },
              { key: 'monthlyOperatingExpenses', label: 'Operating Expenses (₹)' },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-1 block font-semibold text-navy-900/70">{f.label}</label>
                <input
                  type="number"
                  min={0}
                  value={store.authorizedDefaults[f.key]}
                  onChange={(e) =>
                    updateAuthorizedDefaults({ [f.key]: Math.max(0, Number(e.target.value) || 0) })
                  }
                  className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 font-mono focus:border-champagne-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Franchise Packages */}
      <div>
        <h3 className="font-display text-2xl font-semibold text-navy-950">
          Franchise Investment Packages (₹5L · ₹10L · ₹25L)
        </h3>
        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {store.franchisePackages.map((pkg) => (
            <div key={pkg.id} className="rounded-sm border border-navy-950/12 bg-white p-6">
              <div className="flex items-center justify-between border-b border-navy-950/10 pb-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-champagne-700">
                    {pkg.shortLabel} Package
                  </span>
                  <div className="font-display text-2xl font-semibold text-navy-950">
                    {pkg.formattedAmount}
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-navy-900/70">Default Monthly Revenue</span>
                  <span className="font-mono font-semibold">
                    {formatINR(pkg.defaultCalculatorInputs.monthlyRevenue)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-900/70">Default Operating Expenses</span>
                  <span className="font-mono font-semibold">
                    {formatINR(pkg.defaultCalculatorInputs.operatingExpenses)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-900/70">Default Royalty</span>
                  <span className="font-mono font-semibold">
                    {pkg.defaultCalculatorInputs.royaltyPct}%
                  </span>
                </div>
                <div className="pt-2">
                  <label className="mb-1 block font-semibold text-navy-900/70">
                    Tier Description
                  </label>
                  <textarea
                    rows={2}
                    value={pkg.summary}
                    onChange={(e) => updateFranchisePackage(pkg.id, { summary: e.target.value })}
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-2.5 py-1.5 focus:border-champagne-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. PARTNER DIRECTORY
 * ========================================================================== */
export function PartnersDirectoryPanel() {
  const { store, addPartner, updatePartnerStatus } = useSiteData();
  const [form, setForm] = useState({
    name: '',
    contactPerson: '',
    city: '',
    model: 'Authorized Partner',
    division: 'IT & Software',
    status: 'Active',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.city.trim()) return;
    addPartner(form);
    setForm({ ...form, name: '', contactPerson: '', city: '' });
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="grid grid-cols-1 gap-3 rounded-sm border border-navy-950/12 bg-white p-5 sm:grid-cols-6"
      >
        <input
          type="text"
          placeholder="Organization / Partner Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 text-xs sm:col-span-2"
        />
        <input
          type="text"
          placeholder="Contact Person"
          value={form.contactPerson}
          onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
          className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 text-xs"
        />
        <input
          type="text"
          placeholder="City *"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 text-xs"
        />
        <select
          value={form.model}
          onChange={(e) => setForm({ ...form, model: e.target.value })}
          className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 text-xs"
        >
          <option>Authorized Partner</option>
          <option>Referral Partner</option>
          <option>Franchise</option>
        </select>
        <button type="submit" className="btn-primary-navy text-xs">
          <Plus className="h-3.5 w-3.5" />
          <span>Add</span>
        </button>
      </form>

      <div className="overflow-x-auto rounded-sm border border-navy-950/12 bg-white">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-navy-950/12 bg-navy-950 text-[10px] uppercase tracking-[0.14em] text-ivory-200">
              <th className="px-4 py-3.5">ID</th>
              <th className="px-4 py-3.5">Partner</th>
              <th className="px-4 py-3.5">City</th>
              <th className="px-4 py-3.5">Model</th>
              <th className="px-4 py-3.5">Division</th>
              <th className="px-4 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-950/10">
            {store.partners.map((p) => (
              <tr key={p.id} className="hover:bg-ivory-50">
                <td className="px-4 py-3 font-mono text-[11px] text-champagne-700">{p.id}</td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-navy-950">{p.name}</div>
                  <div className="text-[11px] text-navy-900/60">{p.contactPerson}</div>
                </td>
                <td className="px-4 py-3">{p.city}</td>
                <td className="px-4 py-3">{p.model}</td>
                <td className="px-4 py-3">{p.division}</td>
                <td className="px-4 py-3">
                  <select
                    value={p.status}
                    onChange={(e) => updatePartnerStatus(p.id, e.target.value)}
                    className="rounded-sm border border-navy-950/15 bg-ivory-50 px-2 py-1 text-[11px] font-semibold"
                  >
                    <option>Active</option>
                    <option>Onboarding</option>
                    <option>Paused</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. FAQS & RESOURCES MANAGER
 * ========================================================================== */
export function FaqsResourcesPanel() {
  const { store, addFaq, deleteFaq, addResource, deleteResource } = useSiteData();
  const [faqForm, setFaqForm] = useState({ category: 'General', question: '', answer: '' });
  const [resForm, setResForm] = useState({
    title: '',
    category: 'Partnership',
    format: 'PDF Guide',
    status: 'Available',
    summary: '',
  });

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* FAQs */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl font-semibold text-navy-950">
          FAQs ({store.faqs.length})
        </h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!faqForm.question.trim() || !faqForm.answer.trim()) return;
            addFaq(faqForm);
            setFaqForm({ ...faqForm, question: '', answer: '' });
          }}
          className="space-y-3 rounded-sm border border-navy-950/12 bg-white p-5 text-xs"
        >
          <select
            value={faqForm.category}
            onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value })}
            className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          >
            <option>General</option>
            <option>Referral Partner</option>
            <option>Authorized Partner</option>
            <option>Franchise</option>
          </select>
          <input
            type="text"
            placeholder="Question *"
            value={faqForm.question}
            onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
            className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          />
          <textarea
            rows={2}
            placeholder="Answer *"
            value={faqForm.answer}
            onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
            className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          />
          <button type="submit" className="btn-primary-navy text-xs">
            <Plus className="h-3.5 w-3.5" /> Add FAQ
          </button>
        </form>

        <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
          {store.faqs.map((f) => (
            <div key={f.id} className="rounded-sm border border-navy-950/12 bg-white p-4 text-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-champagne-700">
                    {f.category}
                  </span>
                  <div className="mt-1 font-semibold text-navy-950">{f.question}</div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteFaq(f.id)}
                  className="p-1 text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1.5 text-navy-900/70">{f.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div className="space-y-4">
        <h3 className="font-display text-2xl font-semibold text-navy-950">
          Resources &amp; Downloads ({store.resources.length})
        </h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!resForm.title.trim()) return;
            addResource({ ...resForm, contents: ['Program overview', 'Eligibility summary'] });
            setResForm({ ...resForm, title: '', summary: '' });
          }}
          className="space-y-3 rounded-sm border border-navy-950/12 bg-white p-5 text-xs"
        >
          <input
            type="text"
            placeholder="Resource Title *"
            value={resForm.title}
            onChange={(e) => setResForm({ ...resForm, title: e.target.value })}
            className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Category"
              value={resForm.category}
              onChange={(e) => setResForm({ ...resForm, category: e.target.value })}
              className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
            />
            <input
              type="text"
              placeholder="Format (e.g. PDF)"
              value={resForm.format}
              onChange={(e) => setResForm({ ...resForm, format: e.target.value })}
              className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Short summary..."
            value={resForm.summary}
            onChange={(e) => setResForm({ ...resForm, summary: e.target.value })}
            className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          />
          <button type="submit" className="btn-primary-navy text-xs">
            <Plus className="h-3.5 w-3.5" /> Add Resource
          </button>
        </form>

        <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
          {store.resources.map((r) => (
            <div key={r.id} className="flex items-start justify-between gap-3 rounded-sm border border-navy-950/12 bg-white p-4 text-xs">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-champagne-700">
                  {r.category} · {r.format}
                </span>
                <div className="mt-1 font-semibold text-navy-950">{r.title}</div>
                <p className="mt-1 text-navy-900/70">{r.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => deleteResource(r.id)}
                className="p-1 text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. TESTIMONIALS & SITE SETTINGS
 * ========================================================================== */
export function SettingsAndStoriesPanel() {
  const {
    store,
    addTestimonial,
    toggleTestimonial,
    deleteTestimonial,
    updateContactSettings,
    resetAllDefaults,
    importConfigJson,
  } = useSiteData();
  const [tm, setTm] = useState({ author: '', city: '', model: 'Authorized Partner', quote: '' });
  const [newPasscode, setNewPasscode] = useState('');
  const [passNotice, setPassNotice] = useState('');
  const [importNotice, setImportNotice] = useState('');

  const handlePasscodeUpdate = async (e) => {
    e.preventDefault();
    if (newPasscode.trim().length < 6) {
      setPassNotice('Passcode must be at least 6 characters.');
      return;
    }
    try {
      await apiClient.updatePasscode(newPasscode.trim());
      setNewPasscode('');
      setPassNotice('Administrator passcode updated in the Python backend.');
    } catch (err) {
      setPassNotice(err.message || 'Unable to update passcode on backend.');
    }
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importConfigJson(String(reader.result || ''));
      setImportNotice(ok ? 'Configuration imported successfully.' : 'Invalid configuration JSON file.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lax360-site-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Verified Partner Stories */}
      <div className="rounded-sm border border-navy-950/12 bg-white p-6">
        <h3 className="font-display text-2xl font-semibold text-navy-950">
          Approved Partner Stories ({store.testimonials.length})
        </h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!tm.author.trim() || !tm.quote.trim()) return;
            addTestimonial(tm);
            setTm({ ...tm, author: '', city: '', quote: '' });
          }}
          className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3"
        >
          <input
            type="text"
            placeholder="Partner Name *"
            value={tm.author}
            onChange={(e) => setTm({ ...tm, author: e.target.value })}
            className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          />
          <input
            type="text"
            placeholder="City"
            value={tm.city}
            onChange={(e) => setTm({ ...tm, city: e.target.value })}
            className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          />
          <select
            value={tm.model}
            onChange={(e) => setTm({ ...tm, model: e.target.value })}
            className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          >
            <option>Authorized Partner</option>
            <option>Referral Partner</option>
            <option>Franchise</option>
          </select>
          <textarea
            rows={2}
            placeholder="Verified quote *"
            value={tm.quote}
            onChange={(e) => setTm({ ...tm, quote: e.target.value })}
            className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2 sm:col-span-3"
          />
          <button type="submit" className="btn-primary-navy sm:w-fit">
            <Plus className="h-3.5 w-3.5" /> Add Story
          </button>
        </form>

        {store.testimonials.length > 0 && (
          <div className="mt-5 space-y-3">
            {store.testimonials.map((t) => (
              <div key={t.id} className="flex items-start justify-between gap-3 rounded-sm border border-navy-950/10 bg-ivory-50 p-4 text-xs">
                <div>
                  <div className="font-semibold text-navy-950">
                    {t.author} · {t.city} ({t.model})
                  </div>
                  <p className="mt-1 text-navy-900/75">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleTestimonial(t.id)}
                    className="rounded-sm border border-navy-950/15 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase"
                  >
                    {t.approved ? (
                      <span className="inline-flex items-center gap-1 text-emerald-800"><Eye className="h-3 w-3" /> Published</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-navy-900/60"><EyeOff className="h-3 w-3" /> Hidden</span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTestimonial(t.id)}
                    className="p-1 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contact & System Actions */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-sm border border-navy-950/12 bg-white p-6">
          <h3 className="font-display text-2xl font-semibold text-navy-950">
            Contact &amp; Portal Links
          </h3>
          <div className="mt-4 space-y-3 text-xs">
            {[
              { key: 'primaryEmail', label: 'Primary Email' },
              { key: 'primaryPhone', label: 'Primary Phone' },
              { key: 'partnerPortal', label: 'Partner Portal URL' },
              { key: 'corporateWebsite', label: 'Corporate Website URL' },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-1 block font-semibold text-navy-900/70">{f.label}</label>
                <input
                  type="text"
                  value={store.contactSettings[f.key] || ''}
                  onChange={(e) => updateContactSettings({ [f.key]: e.target.value })}
                  className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-sm bg-navy-950 p-6 text-ivory-50">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-300">
              Configuration Backup
            </span>
            <h3 className="mt-1 font-display text-2xl font-semibold">
              Export or Reset Workspace
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ivory-200/75">
              Download the complete structured JSON configuration for deployment or restore all
              settings to default LAX360 values.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={exportJson} className="btn-primary-champagne">
              <Download className="h-4 w-4" />
              <span>Export Config JSON</span>
            </button>
            <label className="btn-outline-light cursor-pointer">
              <span>Import Config JSON</span>
              <input type="file" accept="application/json" onChange={handleImportFile} className="hidden" />
            </label>
            <button
              type="button"
              onClick={resetAllDefaults}
              className="btn-outline-light"
            >
              Reset to Defaults
            </button>
            <a
              href={store.contactSettings.partnerPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              <span>Partner Portal</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          {importNotice && (
            <p className="mt-3 text-xs text-champagne-300">{importNotice}</p>
          )}
        </div>
      </div>

      {/* Private Admin Security */}
      <div className="rounded-sm border border-navy-950/12 bg-white p-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
          Security &amp; Access Control
        </span>
        <h3 className="mt-1 font-display text-2xl font-semibold text-navy-950">
          Update Admin Passcode
        </h3>
        <p className="mt-1 text-xs text-navy-900/70">
          Set a custom administrator passcode (minimum 6 characters) for locking/unlocking this private console.
        </p>
        <form onSubmit={handlePasscodeUpdate} className="mt-4 flex flex-wrap items-center gap-3 text-xs">
          <input
            type="password"
            value={newPasscode}
            onChange={(e) => setNewPasscode(e.target.value)}
            placeholder="New passcode (min 6 chars)"
            className="w-full max-w-xs rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
          />
          <button type="submit" className="btn-primary-navy">
            Save Passcode
          </button>
        </form>
        {passNotice && (
          <p className="mt-2.5 text-xs font-medium text-emerald-800">{passNotice}</p>
        )}
      </div>
    </div>
  );
}
