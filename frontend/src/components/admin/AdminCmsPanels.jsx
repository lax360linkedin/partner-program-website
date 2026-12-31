import React, { useState, useMemo } from 'react';
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Monitor,
  Tablet,
  Smartphone,
  Upload,
  Image as ImageIcon,
  Search,
  Layers,
  CheckCircle2,
  Clock,
  Sparkles,
  Info,
  X,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';

function FrontendSyncNotice({ text }) {
  const { backendStatus } = useSiteData();
  const isLive = backendStatus === 'connected';
  return (
    <div
      className={`flex items-start gap-2.5 rounded-sm border px-4 py-3 text-xs leading-relaxed ${
        isLive
          ? 'border-emerald-700/20 bg-emerald-50 text-emerald-950'
          : 'border-amber-700/20 bg-amber-50 text-amber-950'
      }`}
    >
      <Info className={`mt-0.5 h-4 w-4 shrink-0 ${isLive ? 'text-emerald-700' : 'text-amber-700'}`} />
      <span>
        <strong>{isLive ? 'Python Backend Connected:' : 'Backend Offline:'}</strong>{' '}
        {isLive
          ? 'All changes are persisted to the SQLite database & server storage.'
          : `${text} Start the Python FastAPI server to sync permanently.`}
      </span>
    </div>
  );
}

/* ============================================================================
 * 1. COMPLETE PAGE & SECTION CONTENT MANAGER (WITH LIVE DEVICE PREVIEW)
 * ========================================================================== */
export function PageContentManagerPanel() {
  const {
    store,
    addPageSection,
    updatePageSection,
    deletePageSection,
    reorderPageSection,
  } = useSiteData();

  const pages = store.pages || [];
  const [selectedPageId, setSelectedPageId] = useState(pages[0]?.id || 'home');
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [search, setSearch] = useState('');
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [showPreview, setShowPreview] = useState(true);

  const activePage = pages.find((p) => p.id === selectedPageId) || pages[0];
  const filteredSections = useMemo(() => {
    if (!activePage) return [];
    const q = search.trim().toLowerCase();
    return activePage.sections.filter(
      (s) =>
        !q ||
        s.heading.toLowerCase().includes(q) ||
        s.eyebrow.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }, [activePage, search]);

  const activeSection =
    filteredSections.find((s) => s.id === selectedSectionId) || filteredSections[0] || null;

  const mediaMap = useMemo(() => {
    const map = {};
    (store.mediaLibrary || []).forEach((m) => {
      map[m.key] = m;
    });
    return map;
  }, [store.mediaLibrary]);

  if (!activePage) return null;

  return (
    <div className="space-y-6">
      <FrontendSyncNotice text="Page & section edits are stored locally in this browser session. Permanent cross-user publishing requires connecting a backend CMS API." />

      {/* Page Selector & Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-navy-950/12 bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {pages.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedPageId(p.id);
                setSelectedSectionId(p.sections[0]?.id || null);
              }}
              className={`rounded-sm border px-3 py-2 text-xs font-semibold transition-colors ${
                activePage.id === p.id
                  ? 'border-navy-950 bg-navy-950 text-ivory-50'
                  : 'border-navy-950/15 bg-ivory-50 text-navy-900 hover:border-navy-950/40'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-navy-900/45" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter sections..."
              className="rounded-sm border border-navy-950/15 bg-ivory-50 py-1.5 pl-8 pr-3 text-xs"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="btn-outline-dark text-[11px]"
          >
            {showPreview ? 'Hide Preview' : 'Show Live Preview'}
          </button>
          <button
            type="button"
            onClick={() => addPageSection(activePage.id, {})}
            className="btn-primary-navy text-[11px]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Section</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Ordered Section List */}
        <div className="space-y-2.5 xl:col-span-4">
          {filteredSections.map((sec, idx) => {
            const isSelected = activeSection?.id === sec.id;
            return (
              <div
                key={sec.id}
                onClick={() => setSelectedSectionId(sec.id)}
                className={`cursor-pointer rounded-sm border p-4 transition-all ${
                  isSelected
                    ? 'border-navy-950 bg-white shadow-sm'
                    : 'border-navy-950/12 bg-white/70 hover:border-navy-950/35'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-champagne-600">
                      {sec.eyebrow || 'Section'}
                    </span>
                    <div className="mt-0.5 font-display text-lg font-semibold text-navy-950">
                      {sec.heading}
                    </div>
                  </div>
                  <span
                    className={`rounded-sm px-2 py-0.5 text-[9px] font-semibold uppercase ${
                      sec.visible ? 'bg-emerald-100 text-emerald-900' : 'bg-navy-950/10 text-navy-900/60'
                    }`}
                  >
                    {sec.visible ? 'Visible' : 'Hidden'}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-navy-950/10 pt-2.5">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        reorderPageSection(activePage.id, sec.id, 'up');
                      }}
                      title="Move section up"
                      className="rounded-sm border border-navy-950/15 p-1 text-navy-900/70 hover:bg-ivory-100 disabled:opacity-35"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === filteredSections.length - 1}
                      onClick={(e) => {
                        e.stopPropagation();
                        reorderPageSection(activePage.id, sec.id, 'down');
                      }}
                      title="Move section down"
                      className="rounded-sm border border-navy-950/15 p-1 text-navy-900/70 hover:bg-ivory-100 disabled:opacity-35"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        updatePageSection(activePage.id, sec.id, { visible: !sec.visible });
                      }}
                      className="inline-flex items-center gap-1 rounded-sm border border-navy-950/15 px-2 py-1 text-[10px] font-semibold uppercase"
                    >
                      {sec.visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                      <span>{sec.visible ? 'Disable' : 'Enable'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePageSection(activePage.id, sec.id);
                      }}
                      title="Delete section"
                      className="rounded-sm border border-rose-300 bg-rose-50 p-1 text-rose-700 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Section Editor + Live Responsive Preview */}
        <div className="space-y-6 xl:col-span-8">
          {activeSection ? (
            <div className="rounded-sm border border-navy-950/12 bg-white p-6">
              <div className="flex items-center justify-between border-b border-navy-950/10 pb-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-600">
                    Editing Section · {activePage.route}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-navy-950">
                    {activeSection.heading}
                  </h3>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold text-navy-900">Eyebrow Label</label>
                  <input
                    type="text"
                    value={activeSection.eyebrow}
                    onChange={(e) =>
                      updatePageSection(activePage.id, activeSection.id, { eyebrow: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-navy-900">Section Heading</label>
                  <input
                    type="text"
                    value={activeSection.heading}
                    onChange={(e) =>
                      updatePageSection(activePage.id, activeSection.id, { heading: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-semibold text-navy-900">Description</label>
                  <textarea
                    rows={3}
                    value={activeSection.description}
                    onChange={(e) =>
                      updatePageSection(activePage.id, activeSection.id, { description: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-navy-900">Button Label</label>
                  <input
                    type="text"
                    value={activeSection.ctaLabel}
                    onChange={(e) =>
                      updatePageSection(activePage.id, activeSection.id, { ctaLabel: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-navy-900">Button Link</label>
                  <input
                    type="text"
                    value={activeSection.ctaTo}
                    onChange={(e) =>
                      updatePageSection(activePage.id, activeSection.id, { ctaTo: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-navy-900">Background Theme</label>
                  <select
                    value={activeSection.bgStyle}
                    onChange={(e) =>
                      updatePageSection(activePage.id, activeSection.id, { bgStyle: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  >
                    <option value="navy-950">Midnight Navy (Dark)</option>
                    <option value="teal-950">Deep Teal (Dark)</option>
                    <option value="charcoal-950">Architectural Charcoal (Dark)</option>
                    <option value="ivory-50">Warm Ivory (Light)</option>
                    <option value="white">Pearl White (Light)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-navy-900">Content Alignment</label>
                  <select
                    value={activeSection.alignment}
                    onChange={(e) =>
                      updatePageSection(activePage.id, activeSection.id, { alignment: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  >
                    <option value="left">Left Aligned</option>
                    <option value="center">Center Aligned</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-semibold text-navy-900">Section Image</label>
                  <select
                    value={activeSection.imageKey || ''}
                    onChange={(e) =>
                      updatePageSection(activePage.id, activeSection.id, { imageKey: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  >
                    {(store.mediaLibrary || []).map((m) => (
                      <option key={m.id} value={m.key}>
                        {m.title} ({m.pageTag})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-sm border border-navy-950/12 bg-white p-8 text-center text-sm text-navy-900/60">
              Select or add a section to edit its content.
            </div>
          )}

          {/* Live Multi-Device Preview */}
          {showPreview && activeSection && (
            <div className="rounded-sm border border-navy-950/12 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-950/10 pb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-950">
                  Live Section Preview
                </span>
                <div className="flex items-center gap-1.5">
                  {[
                    { id: 'desktop', icon: Monitor, label: 'Desktop' },
                    { id: 'tablet', icon: Tablet, label: 'Tablet' },
                    { id: 'mobile', icon: Smartphone, label: 'Mobile' },
                  ].map((d) => {
                    const Icon = d.icon;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setPreviewDevice(d.id)}
                        className={`inline-flex items-center gap-1 rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase ${
                          previewDevice === d.id
                            ? 'border-navy-950 bg-navy-950 text-ivory-50'
                            : 'border-navy-950/15 bg-ivory-50 text-navy-900/75'
                        }`}
                      >
                        <Icon className="h-3 w-3" />
                        <span>{d.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex justify-center bg-ivory-100 p-4">
                <div
                  className={`w-full overflow-hidden rounded-sm border border-navy-950/15 transition-all ${
                    previewDevice === 'mobile'
                      ? 'max-w-[360px]'
                      : previewDevice === 'tablet'
                      ? 'max-w-[640px]'
                      : 'max-w-full'
                  } ${
                    ['navy-950', 'teal-950', 'charcoal-950'].includes(activeSection.bgStyle)
                      ? 'bg-navy-950 text-ivory-50'
                      : 'bg-ivory-50 text-navy-950'
                  }`}
                >
                  <div
                    className={`grid grid-cols-1 items-center gap-6 p-6 ${
                      previewDevice === 'desktop' ? 'md:grid-cols-12' : ''
                    } ${activeSection.alignment === 'center' ? 'text-center' : 'text-left'}`}
                  >
                    <div className={previewDevice === 'desktop' ? 'md:col-span-7' : ''}>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-400">
                        {activeSection.eyebrow}
                      </span>
                      <h4 className="mt-2 font-display text-2xl font-semibold leading-tight">
                        {activeSection.heading}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed opacity-80">
                        {activeSection.description}
                      </p>
                      {activeSection.ctaLabel && (
                        <span className="mt-4 inline-block rounded-sm bg-champagne-400 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-950">
                          {activeSection.ctaLabel}
                        </span>
                      )}
                    </div>
                    {mediaMap[activeSection.imageKey]?.src && (
                      <div className={previewDevice === 'desktop' ? 'md:col-span-5' : ''}>
                        <img
                          src={mediaMap[activeSection.imageKey].src}
                          alt={mediaMap[activeSection.imageKey].alt}
                          className="aspect-[16/10] w-full rounded-sm object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. ADVANCED PAGE-WISE IMAGE & MEDIA MANAGER (WITH BULK UPLOAD)
 * ========================================================================== */
export function MediaManagerPanel() {
  const { store, addMediaItems, uploadMediaToBackend, replaceMediaItem, deleteMediaItem } = useSiteData();
  const [pageFilter, setPageFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [previewItem, setPreviewItem] = useState(null);
  const [uploadPageTag, setUploadPageTag] = useState('Service Categories');

  const pageTags = ['All', 'Global Branding', 'Home & Consultation', 'Referral Partner', 'Authorized Partner', 'Franchise', 'Service Categories'];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (store.mediaLibrary || []).filter((m) => {
      const tagMatch = pageFilter === 'All' || m.pageTag === pageFilter;
      const textMatch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.sectionTag.toLowerCase().includes(q) ||
        m.alt.toLowerCase().includes(q);
      return tagMatch && textMatch;
    });
  }, [store.mediaLibrary, pageFilter, search]);

  const handleBulkUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const uploaded = await uploadMediaToBackend(files, uploadPageTag, 'Uploaded Asset');
    if (uploaded) {
      e.target.value = '';
      return;
    }

    Promise.all(
      files.map(
        (file, idx) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
              resolve({
                id: `MED-${Date.now()}-${idx}`,
                key: `custom-${Date.now()}-${idx}`,
                title: file.name.replace(/\.[^.]+$/, ''),
                pageTag: uploadPageTag,
                sectionTag: 'Custom uploaded asset',
                src: String(reader.result || ''),
                alt: file.name.replace(/\.[^.]+$/, ''),
                aspectRatio: '16:10',
                sourceType: 'Browser-uploaded image (local session)',
              });
            };
            reader.readAsDataURL(file);
          })
      )
    ).then((items) => {
      addMediaItems(items);
    });
    e.target.value = '';
  };

  const handleSingleReplace = (id, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      replaceMediaItem(id, {
        src: String(reader.result || ''),
        sourceType: 'Replaced in browser session',
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <FrontendSyncNotice text="Uploaded or replaced images are stored locally in this browser. Permanent cloud media storage requires connecting an upload backend (e.g. S3 or Cloudinary)." />

      {/* Bulk Upload & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-navy-950/12 bg-white p-5">
        <div className="flex flex-wrap items-center gap-2">
          {pageTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setPageFilter(tag)}
              className={`rounded-sm border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] ${
                pageFilter === tag
                  ? 'border-navy-950 bg-navy-950 text-ivory-50'
                  : 'border-navy-950/15 bg-ivory-50 text-navy-900/75'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-navy-900/45" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search images..."
              className="rounded-sm border border-navy-950/15 bg-ivory-50 py-1.5 pl-8 pr-3 text-xs"
            />
          </div>

          <select
            value={uploadPageTag}
            onChange={(e) => setUploadPageTag(e.target.value)}
            aria-label="Target page for bulk upload"
            className="rounded-sm border border-navy-950/15 bg-ivory-50 px-2.5 py-1.5 text-xs"
          >
            {pageTags.filter((t) => t !== 'All').map((t) => (
              <option key={t} value={t}>
                Target: {t}
              </option>
            ))}
          </select>

          <label className="btn-primary-navy cursor-pointer text-[11px]">
            <Upload className="h-3.5 w-3.5" />
            <span>Bulk Upload Images</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleBulkUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-sm border border-navy-950/12 bg-white"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-950">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-2.5 top-2.5 rounded-sm bg-navy-950/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-champagne-300">
                  {item.pageTag}
                </span>
                <span className="absolute right-2.5 top-2.5 rounded-sm bg-navy-950/80 px-2 py-0.5 font-mono text-[10px] text-ivory-100">
                  {item.aspectRatio}
                </span>
              </div>

              <div className="p-4 space-y-2.5 text-xs">
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => replaceMediaItem(item.id, { title: e.target.value })}
                  className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-2.5 py-1.5 font-semibold text-navy-950"
                />
                <input
                  type="text"
                  value={item.alt}
                  onChange={(e) => replaceMediaItem(item.id, { alt: e.target.value })}
                  placeholder="Image description / alt text"
                  className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-2.5 py-1.5 text-[11px] text-navy-900/80"
                />
                <div className="text-[11px] text-navy-900/60">
                  Usage: <span className="font-medium text-navy-900">{item.sectionTag}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-navy-950/10 bg-ivory-50 px-4 py-2.5">
              <button
                type="button"
                onClick={() => setPreviewItem(item)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-navy-950 hover:text-champagne-600"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Preview</span>
              </button>

              <div className="flex items-center gap-2">
                <label className="cursor-pointer rounded-sm border border-navy-950/15 bg-white px-2.5 py-1 text-[10px] font-semibold uppercase hover:border-navy-950">
                  Replace
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSingleReplace(item.id, e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => deleteMediaItem(item.id)}
                  title="Delete image"
                  className="rounded-sm border border-rose-300 bg-rose-50 p-1 text-rose-700 hover:bg-rose-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Lightbox */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-sm border border-ivory-50/15 bg-navy-950 text-ivory-50">
            <div className="flex items-center justify-between border-b border-ivory-50/10 px-5 py-3">
              <span className="font-display text-lg font-semibold">{previewItem.title}</span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="rounded-sm p-1 text-ivory-200 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={previewItem.src}
              alt={previewItem.alt}
              className="max-h-[70vh] w-full object-contain bg-black"
            />
            <div className="px-5 py-3 text-xs text-ivory-200/75">
              {previewItem.pageTag} · {previewItem.sectionTag}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 3. PARTNER PROGRAM & SERVICE-BASED PROGRAM MANAGER
 * ========================================================================== */
export function ProgramsManagerPanel() {
  const { store, updateProgram, updateService } = useSiteData();
  const [selectedModel, setSelectedModel] = useState('referral');
  const [newBenefit, setNewBenefit] = useState('');
  const [newElig, setNewElig] = useState('');

  const programs = store.programs || {};
  const activeProg = programs[selectedModel] || programs.referral;

  return (
    <div className="space-y-8">
      <FrontendSyncNotice text="Program content and service category edits apply immediately in this browser and can be exported as JSON configuration." />

      {/* Program Switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'referral', label: 'Referral Partner Program' },
          { id: 'authorized', label: 'Authorized Partner Program' },
          { id: 'franchise', label: 'Franchise Partner Program' },
          { id: 'services', label: 'Service-Based Programs' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedModel(tab.id)}
            className={`rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] ${
              selectedModel === tab.id
                ? 'border-navy-950 bg-navy-950 text-ivory-50'
                : 'border-navy-950/15 bg-white text-navy-900/75'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {selectedModel === 'services' ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {store.services.map((srv) => (
            <div
              key={srv.id}
              className="rounded-sm border border-navy-950/12 bg-white p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase text-champagne-600">
                    Service 0{srv.order}
                  </span>
                  <input
                    type="text"
                    value={srv.name}
                    onChange={(e) => updateService(srv.id, { name: e.target.value })}
                    className="mt-1 block w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-1.5 font-display text-2xl font-semibold text-navy-950"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateService(srv.id, {
                      isUpcoming: !srv.isUpcoming,
                      status: !srv.isUpcoming ? 'Under Development' : 'Available',
                    })
                  }
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-3 py-1.5 text-[10px] font-semibold uppercase ${
                    srv.isUpcoming
                      ? 'border-amber-700/30 bg-amber-50 text-amber-900'
                      : 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
                  }`}
                >
                  {srv.isUpcoming ? <Clock className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                  <span>{srv.isUpcoming ? 'Under Development' : 'Active'}</span>
                </button>
              </div>

              <div className="text-xs">
                <label className="mb-1 block font-semibold text-navy-900">Summary</label>
                <textarea
                  rows={2}
                  value={srv.home?.summary || ''}
                  onChange={(e) =>
                    updateService(srv.id, {
                      home: { ...srv.home, summary: e.target.value },
                    })
                  }
                  className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        activeProg && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Core Program Fields */}
            <div className="rounded-sm border border-navy-950/12 bg-white p-6 space-y-4 lg:col-span-7">
              <h3 className="font-display text-2xl font-semibold text-navy-950">
                {activeProg.name}
              </h3>

              <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">Hero Eyebrow Label</label>
                  <input
                    type="text"
                    value={activeProg.heroLabel}
                    onChange={(e) => updateProgram(selectedModel, { heroLabel: e.target.value })}
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Accent Color</label>
                  <input
                    type="color"
                    value={activeProg.accentHex}
                    onChange={(e) => updateProgram(selectedModel, { accentHex: e.target.value })}
                    className="h-9 w-full cursor-pointer rounded-sm border border-navy-950/15 bg-ivory-50 p-1"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-semibold">Hero Headline</label>
                  <input
                    type="text"
                    value={activeProg.heroHeadline}
                    onChange={(e) => updateProgram(selectedModel, { heroHeadline: e.target.value })}
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-semibold">Program Description</label>
                  <textarea
                    rows={3}
                    value={activeProg.heroDescription}
                    onChange={(e) =>
                      updateProgram(selectedModel, { heroDescription: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Primary CTA Button Label</label>
                  <input
                    type="text"
                    value={activeProg.ctaPrimaryLabel}
                    onChange={(e) =>
                      updateProgram(selectedModel, { ctaPrimaryLabel: e.target.value })
                    }
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Primary CTA Route</label>
                  <input
                    type="text"
                    value={activeProg.ctaPrimaryTo}
                    onChange={(e) => updateProgram(selectedModel, { ctaPrimaryTo: e.target.value })}
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block font-semibold">Program Hero Image</label>
                  <select
                    value={activeProg.heroImageKey}
                    onChange={(e) => updateProgram(selectedModel, { heroImageKey: e.target.value })}
                    className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
                  >
                    {(store.mediaLibrary || []).map((m) => (
                      <option key={m.id} value={m.key}>
                        {m.title} ({m.pageTag})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Benefits & Eligibility Lists */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-sm border border-navy-950/12 bg-white p-6">
                <h4 className="font-display text-xl font-semibold text-navy-950">
                  Program Benefits
                </h4>
                <ul className="mt-3 space-y-2 text-xs">
                  {activeProg.benefits.map((b, i) => (
                    <li key={i} className="flex items-start justify-between gap-2 rounded-sm bg-ivory-50 p-2.5">
                      <span>{b}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateProgram(selectedModel, {
                            benefits: activeProg.benefits.filter((_, idx) => idx !== i),
                          })
                        }
                        className="text-rose-700 hover:text-rose-900"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={newBenefit}
                    onChange={(e) => setNewBenefit(e.target.value)}
                    placeholder="Add program benefit..."
                    className="flex-1 rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newBenefit.trim()) return;
                      updateProgram(selectedModel, {
                        benefits: [...activeProg.benefits, newBenefit.trim()],
                      });
                      setNewBenefit('');
                    }}
                    className="btn-primary-navy text-[11px]"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="rounded-sm border border-navy-950/12 bg-white p-6">
                <h4 className="font-display text-xl font-semibold text-navy-950">
                  Eligibility Criteria
                </h4>
                <ul className="mt-3 space-y-2 text-xs">
                  {activeProg.eligibility.map((el, i) => (
                    <li key={i} className="flex items-start justify-between gap-2 rounded-sm bg-ivory-50 p-2.5">
                      <span>{el}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateProgram(selectedModel, {
                            eligibility: activeProg.eligibility.filter((_, idx) => idx !== i),
                          })
                        }
                        className="text-rose-700 hover:text-rose-900"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={newElig}
                    onChange={(e) => setNewElig(e.target.value)}
                    placeholder="Add eligibility rule..."
                    className="flex-1 rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newElig.trim()) return;
                      updateProgram(selectedModel, {
                        eligibility: [...activeProg.eligibility, newElig.trim()],
                      });
                      setNewElig('');
                    }}
                    className="btn-primary-navy text-[11px]"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

/* ============================================================================
 * 4. ADVANCED DESIGN & APPEARANCE MANAGER (DESKTOP / TABLET / MOBILE PREVIEW)
 * ========================================================================== */
export function DesignManagerPanel() {
  const { store, updateDesignSettings } = useSiteData();
  const [device, setDevice] = useState('desktop');
  const design = store.designSettings || {};

  const spacingCls =
    design.sectionSpacing === 'compact'
      ? 'py-6'
      : design.sectionSpacing === 'spacious'
      ? 'py-12'
      : 'py-9';

  const radiusCls =
    design.cardRadius === 'none'
      ? 'rounded-none'
      : design.cardRadius === 'lg'
      ? 'rounded-lg'
      : 'rounded-sm';

  return (
    <div className="space-y-6">
      <FrontendSyncNotice text="Design & layout preferences apply live to the preview and supported global banners in this browser." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="rounded-sm border border-navy-950/12 bg-white p-6 space-y-4 text-xs lg:col-span-5">
          <h3 className="font-display text-2xl font-semibold text-navy-950">
            Visual &amp; Layout Controls
          </h3>

          <div>
            <label className="mb-1 block font-semibold">Section Vertical Spacing</label>
            <select
              value={design.sectionSpacing || 'balanced'}
              onChange={(e) => updateDesignSettings({ sectionSpacing: e.target.value })}
              className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
            >
              <option value="compact">Compact</option>
              <option value="balanced">Balanced (Default)</option>
              <option value="spacious">Spacious</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block font-semibold">Header Appearance</label>
            <select
              value={design.headerStyle || 'frosted'}
              onChange={(e) => updateDesignSettings({ headerStyle: e.target.value })}
              className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
            >
              <option value="frosted">Frosted Glass</option>
              <option value="solid">Solid Ivory / Navy</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block font-semibold">Card Corner Style</label>
            <select
              value={design.cardRadius || 'sm'}
              onChange={(e) => updateDesignSettings({ cardRadius: e.target.value })}
              className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
            >
              <option value="none">Architectural Sharp</option>
              <option value="sm">Subtle Editorial (Default)</option>
              <option value="lg">Soft Rounded</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block font-semibold">Primary Accent Color</label>
            <input
              type="color"
              value={design.primaryAccent || '#C49A4B'}
              onChange={(e) => updateDesignSettings({ primaryAccent: e.target.value })}
              className="h-10 w-full cursor-pointer rounded-sm border border-navy-950/15 bg-ivory-50 p-1"
            />
          </div>

          <div className="border-t border-navy-950/10 pt-4">
            <label className="flex items-center gap-2 font-semibold text-navy-950">
              <input
                type="checkbox"
                checked={Boolean(design.customBannerEnabled)}
                onChange={(e) => updateDesignSettings({ customBannerEnabled: e.target.checked })}
              />
              <span>Show Global Announcement Banner</span>
            </label>
            <input
              type="text"
              value={design.customBannerText || ''}
              onChange={(e) => updateDesignSettings({ customBannerText: e.target.value })}
              placeholder="Announcement banner text..."
              className="mt-2 w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
            />
          </div>
        </div>

        {/* Responsive Preview Frame */}
        <div className="rounded-sm border border-navy-950/12 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-950/10 pb-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-950">
              Responsive Appearance Preview
            </span>
            <div className="flex items-center gap-1.5">
              {[
                { id: 'desktop', icon: Monitor, label: 'Desktop' },
                { id: 'tablet', icon: Tablet, label: 'Tablet' },
                { id: 'mobile', icon: Smartphone, label: 'Mobile' },
              ].map((d) => {
                const Icon = d.icon;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDevice(d.id)}
                    className={`inline-flex items-center gap-1 rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase ${
                      device === d.id
                        ? 'border-navy-950 bg-navy-950 text-ivory-50'
                        : 'border-navy-950/15 bg-ivory-50 text-navy-900/75'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{d.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex justify-center bg-ivory-100 p-4">
            <div
              className={`w-full overflow-hidden border border-navy-950/15 bg-ivory-50 transition-all ${radiusCls} ${
                device === 'mobile'
                  ? 'max-w-[340px]'
                  : device === 'tablet'
                  ? 'max-w-[560px]'
                  : 'max-w-full'
              }`}
            >
              {design.customBannerEnabled && (
                <div
                  className="px-4 py-1.5 text-center text-[11px] font-semibold text-navy-950"
                  style={{ backgroundColor: design.primaryAccent || '#C49A4B' }}
                >
                  {design.customBannerText}
                </div>
              )}
              <div className="flex items-center justify-between border-b border-navy-950/10 bg-white px-4 py-3 text-xs">
                <span className="font-display font-bold">LAX360</span>
                <span className="text-[10px] uppercase text-navy-900/60">
                  {design.headerStyle === 'solid' ? 'Solid Header' : 'Frosted Header'}
                </span>
              </div>
              <div className={`bg-navy-950 px-5 text-ivory-50 ${spacingCls}`}>
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.15em]"
                  style={{ color: design.primaryAccent || '#C49A4B' }}
                >
                  LAX360 Partner Program
                </span>
                <h4 className="mt-1 font-display text-xl font-semibold">
                  One Ecosystem. Multiple Opportunities.
                </h4>
                <div className={`mt-4 border border-ivory-50/15 bg-white/[0.05] p-3 text-[11px] ${radiusCls}`}>
                  Preview Card ({design.cardRadius || 'sm'} corners · {design.sectionSpacing || 'balanced'} spacing)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. CENTRALIZED WEBSITE SETTINGS (NON-SEO: BRAND, NAV, FOOTER, CONTACT, FORMS)
 * ========================================================================== */
export function SiteSettingsPanel() {
  const { store, updateSiteSettings, updateContactSettings } = useSiteData();
  const settings = store.siteSettings || {};
  const navLinks = settings.navLinks || [];

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateSiteSettings({ logoSrc: String(reader.result || '') });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <FrontendSyncNotice text="Changes to branding, navigation labels, footer text, contact details, and form headings reflect live across the site in this browser." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Branding & Logo */}
        <div className="rounded-sm border border-navy-950/12 bg-white p-6 space-y-4 text-xs">
          <h3 className="font-display text-2xl font-semibold text-navy-950">
            Logo &amp; Brand Identity
          </h3>
          <div className="flex items-center gap-4">
            <img
              src={settings.logoSrc}
              alt={settings.logoAlt}
              className="h-14 w-14 rounded-sm border border-navy-950/15 bg-ivory-50 object-contain p-1"
            />
            <label className="btn-outline-dark cursor-pointer text-[11px]">
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Change Logo</span>
              <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
            </label>
          </div>
          <div>
            <label className="mb-1 block font-semibold">Website Title</label>
            <input
              type="text"
              value={settings.brandName || ''}
              onChange={(e) => updateSiteSettings({ brandName: e.target.value })}
              className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold">Footer Description</label>
            <textarea
              rows={3}
              value={settings.footerDescription || ''}
              onChange={(e) => updateSiteSettings({ footerDescription: e.target.value })}
              className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
            />
          </div>
        </div>

        {/* Navigation & Reusable CTAs */}
        <div className="rounded-sm border border-navy-950/12 bg-white p-6 space-y-4 text-xs">
          <h3 className="font-display text-2xl font-semibold text-navy-950">
            Header Navigation &amp; Common Buttons
          </h3>
          <div className="space-y-2.5">
            {navLinks.map((link, idx) => (
              <div key={link.to || idx} className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) => {
                    const next = navLinks.map((n, i) =>
                      i === idx ? { ...n, label: e.target.value } : n
                    );
                    updateSiteSettings({ navLinks: next });
                  }}
                  className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-1.5 font-medium"
                />
                <input
                  type="text"
                  value={link.to}
                  onChange={(e) => {
                    const next = navLinks.map((n, i) =>
                      i === idx ? { ...n, to: e.target.value } : n
                    );
                    updateSiteSettings({ navLinks: next });
                  }}
                  className="rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-1.5 font-mono text-[11px]"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-navy-950/10 pt-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-semibold">Header Primary Button</label>
              <input
                type="text"
                value={settings.primaryCtaLabel || ''}
                onChange={(e) => updateSiteSettings({ primaryCtaLabel: e.target.value })}
                className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold">Enquiry Form Heading</label>
              <input
                type="text"
                value={settings.enquiryFormHeading || ''}
                onChange={(e) => updateSiteSettings({ enquiryFormHeading: e.target.value })}
                className="w-full rounded-sm border border-navy-950/15 bg-ivory-50 px-3 py-2"
              />
            </div>
          </div>
        </div>

        {/* Contact & Social Links */}
        <div className="rounded-sm border border-navy-950/12 bg-white p-6 space-y-3 text-xs lg:col-span-2">
          <h3 className="font-display text-2xl font-semibold text-navy-950">
            Contact, Portal &amp; Social Links
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { key: 'primaryEmail', label: 'Primary Email' },
              { key: 'primaryPhone', label: 'Primary Phone' },
              { key: 'whatsapp', label: 'WhatsApp URL' },
              { key: 'partnerPortal', label: 'Partner Portal URL' },
              { key: 'corporateWebsite', label: 'Corporate Site URL' },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-1 block font-semibold">{f.label}</label>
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
      </div>
    </div>
  );
}
