import React, { createContext, useContext, useState, useEffect } from 'react';
import { officialServices as defaultServices } from '../data/officialServices';
import {
  franchisePackages as defaultFranchisePackages,
  referralCalculatorConfig as defaultReferralConfig,
  authorizedCalculatorConfig as defaultAuthorizedConfig,
} from '../data/calculatorProfiles';
import { faqItems as defaultFaqs } from '../data/faqData';
import { resourcesList as defaultResources } from '../data/resourcesData';
import { siteConfig as defaultSiteConfig } from '../config/siteConfig';
import { assetRegistry } from '../data/assetRegistry';
import { partnershipModels } from '../data/partnershipModels';
import { apiClient, getAdminToken } from '../services/apiClient';

const STORAGE_KEY = 'lax360_admin_store_v7';

const defaultEnquiries = [];

const defaultPartnersDirectory = [
  {
    id: 'PRT-201',
    name: 'Vanguard EduConnect',
    contactPerson: 'Senthil Kumar',
    city: 'Coimbatore',
    model: 'Authorized Partner',
    division: 'Education',
    status: 'Active',
    joinedDate: '2026-11-12',
  },
  {
    id: 'PRT-202',
    name: 'Apex Digital Studio',
    contactPerson: 'Meenakshi Iyer',
    city: 'Chennai',
    model: 'Franchise',
    division: 'Digital Marketing',
    status: 'Active',
    joinedDate: '2026-12-01',
  },
  {
    id: 'PRT-203',
    name: 'Rohan Kulkarni',
    contactPerson: 'Rohan Kulkarni',
    city: 'Pune',
    model: 'Referral Partner',
    division: 'Education',
    status: 'Onboarding',
    joinedDate: '2026-12-18',
  },
];

const defaultPages = [
  {
    id: 'home',
    name: 'Home Page',
    route: '/',
    sections: [
      {
        id: 'home-hero',
        eyebrow: 'LAX360 PARTNER & FRANCHISE PROGRAM',
        heading: 'One Ecosystem. Multiple Opportunities. Limitless Ambition.',
        description:
          'Discover a structured way to collaborate and grow across Education, Digital Marketing, IT & Software, and upcoming technology divisions.',
        ctaLabel: 'Explore Opportunities',
        ctaTo: '/opportunities',
        bgStyle: 'navy-950',
        alignment: 'left',
        visible: true,
        imageKey: 'franchiseCenter',
      },
      {
        id: 'home-models',
        eyebrow: 'Three Paths',
        heading: 'Three Paths. One Powerful Business Ecosystem.',
        description:
          'Compare Referral Partner, Authorized Partner, and Franchise pathways side by side.',
        ctaLabel: 'Compare Models',
        ctaTo: '/partners/compare',
        bgStyle: 'ivory-50',
        alignment: 'left',
        visible: true,
        imageKey: 'authorizedPartner',
      },
      {
        id: 'home-services',
        eyebrow: 'Official Service Categories',
        heading: 'Core Service Pathways.',
        description:
          'Explore Education, Digital Marketing, and IT & Software alongside upcoming categories.',
        ctaLabel: 'View All Services',
        ctaTo: '/opportunities',
        bgStyle: 'ivory-50',
        alignment: 'left',
        visible: true,
        imageKey: 'softwareIt',
      },
      {
        id: 'home-cta',
        eyebrow: 'Next Step',
        heading: 'Your Next Business Opportunity Starts Here.',
        description:
          'Book a consultation or submit your partner interest to speak with our partnerships desk.',
        ctaLabel: 'Book Consultation',
        ctaTo: '/consultation',
        bgStyle: 'navy-950',
        alignment: 'center',
        visible: true,
        imageKey: 'consultationLounge',
      },
    ],
  },
  {
    id: 'referral',
    name: 'Referral Partner Page',
    route: '/partners/referral',
    sections: [
      {
        id: 'ref-hero',
        eyebrow: 'LAX360 REFERRAL PARTNER PROGRAM',
        heading: 'Connect. Refer. Earn.',
        description:
          'Use your personal and professional network to introduce potential clients while LAX360 manages consultation, quotes, and delivery.',
        ctaLabel: 'Become a Referral Partner',
        ctaTo: '/apply?model=referral',
        bgStyle: 'teal-950',
        alignment: 'left',
        visible: true,
        imageKey: 'referralPartner',
      },
      {
        id: 'ref-calculator',
        eyebrow: 'Commission & Earnings',
        heading: 'Turn Your Connections Into Earnings.',
        description:
          'Plan your potential referral commissions based on monthly referrals, conversion rate, and average eligible value.',
        ctaLabel: 'Apply as Referral Partner',
        ctaTo: '/apply?model=referral',
        bgStyle: 'ivory-50',
        alignment: 'left',
        visible: true,
        imageKey: 'referralPartner',
      },
    ],
  },
  {
    id: 'authorized',
    name: 'Authorized Partner Page',
    route: '/partners/authorized',
    sections: [
      {
        id: 'auth-hero',
        eyebrow: 'LAX360 AUTHORIZED PARTNER PROGRAM',
        heading: 'Build Your Business. Grow with LAX360.',
        description:
          'Lead regional business development and sales coordination backed by LAX360 pre-sales architects and centralized engineering.',
        ctaLabel: 'Become an Authorized Partner',
        ctaTo: '/apply?model=authorized',
        bgStyle: 'navy-950',
        alignment: 'left',
        visible: true,
        imageKey: 'authorizedPartner',
      },
      {
        id: 'auth-calculator',
        eyebrow: 'Business Investment & Earnings',
        heading: 'Invest in Your Growth. Unlock Your Earning Potential.',
        description:
          'Review the ₹50,000 Authorized Partner fee (training, branding & tools included) and model your monthly net earnings.',
        ctaLabel: 'Apply as Authorized Partner',
        ctaTo: '/apply?model=authorized',
        bgStyle: 'ivory-50',
        alignment: 'left',
        visible: true,
        imageKey: 'authorizedPartner',
      },
    ],
  },
  {
    id: 'franchise',
    name: 'Franchise Page',
    route: '/franchise',
    sections: [
      {
        id: 'fran-hero',
        eyebrow: 'LAX360 FRANCHISE PROGRAM',
        heading: 'Own Your Business. Build Your Future.',
        description:
          'Establish an approved local LAX360 centre across Education, Digital Marketing, or IT & Software under ₹5L, ₹10L, or ₹25L packages.',
        ctaLabel: 'Apply for Franchise',
        ctaTo: '/apply?model=franchise',
        bgStyle: 'charcoal-950',
        alignment: 'left',
        visible: true,
        imageKey: 'franchiseCenter',
      },
      {
        id: 'fran-roi',
        eyebrow: 'Franchise Investment & ROI',
        heading: 'Choose Your Investment. Build Your Business Future.',
        description:
          'Compare the ₹5,00,000, ₹10,00,000, and ₹25,00,000 franchise packages and estimate your break-even timeline.',
        ctaLabel: 'Book Franchise Consultation',
        ctaTo: '/consultation?model=franchise',
        bgStyle: 'ivory-50',
        alignment: 'left',
        visible: true,
        imageKey: 'franchiseCenter',
      },
    ],
  },
  {
    id: 'opportunities',
    name: 'Service Opportunities Pages',
    route: '/opportunities',
    sections: [
      {
        id: 'opp-overview',
        eyebrow: 'Official Service Categories',
        heading: 'Core Service Categories. One Ecosystem.',
        description:
          'Explore Education, Digital Marketing, and IT & Software alongside upcoming categories under development.',
        ctaLabel: 'Book Consultation',
        ctaTo: '/consultation',
        bgStyle: 'ivory-50',
        alignment: 'left',
        visible: true,
        imageKey: 'digitalMarketing',
      },
    ],
  },
  {
    id: 'apply',
    name: 'Apply, Consultation & Contact',
    route: '/apply',
    sections: [
      {
        id: 'apply-hero',
        eyebrow: 'Application & Interest Form',
        heading: 'Start Your LAX360 Partnership Journey.',
        description:
          'Submit your profile, preferred partnership model, and business interests to connect with the LAX360 partnership desk.',
        ctaLabel: 'Submit Application',
        ctaTo: '/apply',
        bgStyle: 'navy-950',
        alignment: 'left',
        visible: true,
        imageKey: 'consultationLounge',
      },
    ],
  },
];

const defaultMediaLibrary = Object.entries(assetRegistry).map(([key, item], index) => ({
  id: `MED-${101 + index}`,
  key,
  title: key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (c) => c.toUpperCase()),
  pageTag:
    key === 'logo'
      ? 'Global Branding'
      : key.includes('authorized')
      ? 'Authorized Partner'
      : key.includes('referral')
      ? 'Referral Partner'
      : key.includes('franchise')
      ? 'Franchise'
      : key === 'consultationLounge'
      ? 'Home & Consultation'
      : 'Service Categories',
  sectionTag: item.usage,
  src: item.src,
  alt: item.alt,
  aspectRatio: key === 'logo' ? '1:1' : '16:10',
  sourceType: item.sourceType,
}));

const defaultPrograms = {
  referral: {
    id: 'referral',
    name: 'Referral Partner Program',
    heroLabel: partnershipModels.referral.label,
    heroHeadline: partnershipModels.referral.heroHeadline,
    heroDescription: partnershipModels.referral.heroDescription,
    ctaPrimaryLabel: partnershipModels.referral.ctaPrimary.label,
    ctaPrimaryTo: partnershipModels.referral.ctaPrimary.to,
    benefits: [...partnershipModels.referral.benefits],
    eligibility: [...partnershipModels.referral.eligibility],
    heroImageKey: 'referralPartner',
    accentHex: '#0F766E',
  },
  authorized: {
    id: 'authorized',
    name: 'Authorized Partner Program',
    heroLabel: partnershipModels.authorized.label,
    heroHeadline: partnershipModels.authorized.heroHeadline,
    heroDescription: partnershipModels.authorized.heroDescription,
    ctaPrimaryLabel: partnershipModels.authorized.ctaPrimary.label,
    ctaPrimaryTo: partnershipModels.authorized.ctaPrimary.to,
    benefits: [...partnershipModels.authorized.benefits],
    eligibility: [...partnershipModels.authorized.eligibility],
    heroImageKey: 'authorizedPartner',
    accentHex: '#1F4B8F',
  },
  franchise: {
    id: 'franchise',
    name: 'Franchise Partner Program',
    heroLabel: partnershipModels.franchise.label,
    heroHeadline: partnershipModels.franchise.heroHeadline,
    heroDescription: partnershipModels.franchise.heroDescription,
    ctaPrimaryLabel: partnershipModels.franchise.ctaPrimary.label,
    ctaPrimaryTo: partnershipModels.franchise.ctaPrimary.to,
    benefits: [...partnershipModels.franchise.benefits],
    eligibility: [...partnershipModels.franchise.eligibility],
    heroImageKey: 'franchiseCenter',
    accentHex: '#C49A4B',
  },
};

const defaultDesignSettings = {
  sectionSpacing: 'balanced',
  headerStyle: 'frosted',
  cardRadius: 'sm',
  primaryAccent: '#C49A4B',
  heroAlignment: 'left',
  customBannerEnabled: false,
  customBannerText: 'Applications open for Referral Partner, Authorized Partner & Franchise territories.',
};

const defaultSiteSettings = {
  brandName: defaultSiteConfig.siteTitle,
  legalName: defaultSiteConfig.legalName,
  logoSrc: assetRegistry.logo.src,
  logoAlt: assetRegistry.logo.alt,
  navLinks: defaultSiteConfig.navigation.primary.map((n) => ({ ...n })),
  footerDescription:
    'A dedicated public opportunity platform connecting entrepreneurs, professionals, investors, and organizations across technology, AI, education, and digital growth.',
  socialLinks: {
    linkedin: 'https://www.linkedin.com',
    instagram: 'https://www.instagram.com',
    youtube: 'https://www.youtube.com',
  },
  primaryCtaLabel: 'Apply',
  consultationCtaLabel: 'Book Consultation',
  enquiryFormHeading: 'Start a Conversation with LAX360.',
};

const buildInitialState = () => ({
  services: defaultServices,
  franchisePackages: defaultFranchisePackages,
  referralDefaults: defaultReferralConfig.defaultInputs,
  authorizedDefaults: defaultAuthorizedConfig.defaultInputs,
  authorizedParticulars: defaultAuthorizedConfig.investmentParticulars,
  faqs: defaultFaqs,
  resources: defaultResources,
  enquiries: defaultEnquiries,
  partners: defaultPartnersDirectory,
  testimonials: [],
  pages: defaultPages,
  mediaLibrary: defaultMediaLibrary,
  programs: defaultPrograms,
  designSettings: defaultDesignSettings,
  siteSettings: defaultSiteSettings,
  activityLog: [
    {
      id: 'ACT-1',
      area: 'System Initialization',
      action: 'Loaded baseline Partner Program pages, services, packages & media registry',
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
    },
  ],
  contactSettings: {
    primaryEmail: defaultSiteConfig.contact.primaryEmail,
    hrEmail: defaultSiteConfig.contact.hrEmail,
    primaryPhone: defaultSiteConfig.contact.primaryPhone,
    whatsapp: defaultSiteConfig.externalLinks.whatsapp,
    partnerPortal: defaultSiteConfig.externalLinks.partnerPortal,
    corporateWebsite: defaultSiteConfig.externalLinks.corporateWebsite,
  },
});

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [store, setStore] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...buildInitialState(), ...parsed };
      }
    } catch {
      // Fallback safely to defaults if storage unavailable
    }
    return buildInitialState();
  });

  const [backendStatus, setBackendStatus] = useState('connecting');
  const [adminUsers, setAdminUsers] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }, [store]);

  useEffect(() => {
    let active = true;
    apiClient
      .getPublicConfig()
      .then((res) => {
        if (!active) return;
        const dbStore = res?.store || {};
        const uploaded = res?.uploadedMedia || [];
        setStore((prev) => {
          const merged = { ...prev, ...dbStore };
          if (merged.siteSettings?.logoSrc?.startsWith('/assets/')) {
            merged.siteSettings = { ...merged.siteSettings, logoSrc: assetRegistry.logo.src };
          }
          if (uploaded.length > 0) {
            const existingIds = new Set((merged.mediaLibrary || []).map((m) => m.id));
            const newMedia = uploaded.filter((u) => !existingIds.has(u.id));
            merged.mediaLibrary = [...newMedia, ...(merged.mediaLibrary || [])];
          }
          return merged;
        });
        setBackendStatus('connected');
      })
      .catch(() => {
        if (active) setBackendStatus('offline');
      });
    return () => {
      active = false;
    };
  }, []);

  const persistSection = (sectionKey, value) => {
    if (!getAdminToken()) return;
    apiClient.saveStoreSection(sectionKey, value).catch(() => {
      // Keep local state responsive if network hiccups
    });
  };

  const syncAdminBootstrap = async () => {
    if (!getAdminToken()) return;
    try {
      const data = await apiClient.getAdminBootstrap();
      setStore((prev) => {
        const merged = { ...prev, ...(data.store || {}) };
        if (Array.isArray(data.enquiries)) merged.enquiries = data.enquiries;
        if (Array.isArray(data.activityLog) && data.activityLog.length > 0) {
          merged.activityLog = data.activityLog;
        }
        if (Array.isArray(data.uploadedMedia) && data.uploadedMedia.length > 0) {
          const existingIds = new Set((merged.mediaLibrary || []).map((m) => m.id));
          const newMedia = data.uploadedMedia.filter((u) => !existingIds.has(u.id));
          merged.mediaLibrary = [...newMedia, ...(merged.mediaLibrary || [])];
        }
        return merged;
      });
      if (Array.isArray(data.adminUsers)) setAdminUsers(data.adminUsers);
      setBackendStatus('connected');
    } catch {
      // ignore if token invalid
    }
  };

  const logActivity = (prev, area, action) => [
    {
      id: `ACT-${Date.now().toString().slice(-5)}`,
      area,
      action,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
    },
    ...(prev.activityLog || []).slice(0, 19),
  ];

  const addEnquiry = (entry) => {
    const newRow = {
      id: `ENQ-${Math.floor(1050 + Math.random() * 8900)}`,
      status: 'New',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      ...entry,
    };
    setStore((prev) => ({
      ...prev,
      enquiries: [newRow, ...prev.enquiries],
      activityLog: logActivity(prev, 'Enquiries', `New enquiry received from ${newRow.fullName || 'Visitor'}`),
    }));
    apiClient
      .submitEnquiry({
        fullName: entry.fullName || '',
        email: entry.email || '',
        phone: entry.phone || '',
        city: entry.city || '',
        state: entry.state || '',
        model: entry.model || 'authorized',
        division: entry.division || 'software-it',
        occupation: entry.occupation || '',
        organizationName: entry.organizationName || '',
        source: entry.source || 'Website',
        notes: entry.notes || '',
      })
      .then((res) => {
        if (res?.enquiry) {
          setStore((prev) => ({
            ...prev,
            enquiries: [res.enquiry, ...prev.enquiries.filter((e) => e.id !== newRow.id)],
          }));
        }
      })
      .catch(() => {
        // Offline fallback retained
      });
    return newRow;
  };

  const updateEnquiryStatus = (id, status, notes) => {
    setStore((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) =>
        e.id === id ? { ...e, status, ...(notes !== undefined ? { notes } : {}) } : e
      ),
      activityLog: logActivity(prev, 'Enquiries', `Updated ${id} status to ${status}`),
    }));
    if (getAdminToken()) {
      apiClient.patchEnquiry(id, { status, ...(notes !== undefined ? { notes } : {}) }).catch(() => {});
    }
  };

  const deleteEnquiry = (id) => {
    setStore((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== id),
      activityLog: logActivity(prev, 'Enquiries', `Removed enquiry ${id}`),
    }));
    if (getAdminToken()) {
      apiClient.deleteEnquiry(id).catch(() => {});
    }
  };

  const updateService = (id, patch) => {
    setStore((prev) => {
      const next = prev.services.map((s) => (s.id === id ? { ...s, ...patch } : s));
      persistSection('services', next);
      return {
        ...prev,
        services: next,
        activityLog: logActivity(prev, 'Services', `Updated service category: ${id}`),
      };
    });
  };

  const updateFranchisePackage = (id, patch) => {
    setStore((prev) => {
      const next = prev.franchisePackages.map((p) => (p.id === id ? { ...p, ...patch } : p));
      persistSection('franchisePackages', next);
      return {
        ...prev,
        franchisePackages: next,
        activityLog: logActivity(prev, 'Financials', `Updated franchise package ${id}`),
      };
    });
  };

  const updateReferralDefaults = (patch) => {
    setStore((prev) => {
      const next = { ...prev.referralDefaults, ...patch };
      persistSection('referralDefaults', next);
      return {
        ...prev,
        referralDefaults: next,
        activityLog: logActivity(prev, 'Financials', 'Updated Referral Partner calculator defaults'),
      };
    });
  };

  const updateAuthorizedDefaults = (patch) => {
    setStore((prev) => {
      const next = { ...prev.authorizedDefaults, ...patch };
      persistSection('authorizedDefaults', next);
      return {
        ...prev,
        authorizedDefaults: next,
        activityLog: logActivity(prev, 'Financials', 'Updated Authorized Partner calculator defaults'),
      };
    });
  };

  const addFaq = (faq) => {
    const newFaq = { id: `faq-${Date.now()}`, ...faq };
    setStore((prev) => {
      const next = [newFaq, ...prev.faqs];
      persistSection('faqs', next);
      return {
        ...prev,
        faqs: next,
        activityLog: logActivity(prev, 'FAQs', `Added FAQ: ${faq.question?.slice(0, 40)}`),
      };
    });
  };

  const updateFaq = (id, patch) => {
    setStore((prev) => {
      const next = prev.faqs.map((f) => (f.id === id ? { ...f, ...patch } : f));
      persistSection('faqs', next);
      return {
        ...prev,
        faqs: next,
        activityLog: logActivity(prev, 'FAQs', `Updated FAQ ${id}`),
      };
    });
  };

  const deleteFaq = (id) => {
    setStore((prev) => {
      const next = prev.faqs.filter((f) => f.id !== id);
      persistSection('faqs', next);
      return {
        ...prev,
        faqs: next,
        activityLog: logActivity(prev, 'FAQs', `Deleted FAQ ${id}`),
      };
    });
  };

  const addResource = (res) => {
    const newRes = { id: `res-${Date.now()}`, status: 'Available', ...res };
    setStore((prev) => {
      const next = [newRes, ...prev.resources];
      persistSection('resources', next);
      return {
        ...prev,
        resources: next,
        activityLog: logActivity(prev, 'Resources', `Added resource: ${res.title}`),
      };
    });
  };

  const deleteResource = (id) => {
    setStore((prev) => {
      const next = prev.resources.filter((r) => r.id !== id);
      persistSection('resources', next);
      return {
        ...prev,
        resources: next,
        activityLog: logActivity(prev, 'Resources', `Deleted resource ${id}`),
      };
    });
  };

  const addPartner = (partner) => {
    const newPartner = {
      id: `PRT-${Math.floor(210 + Math.random() * 780)}`,
      joinedDate: new Date().toISOString().slice(0, 10),
      status: 'Active',
      ...partner,
    };
    setStore((prev) => {
      const next = [newPartner, ...prev.partners];
      persistSection('partners', next);
      return {
        ...prev,
        partners: next,
        activityLog: logActivity(prev, 'Partner Directory', `Added partner: ${partner.name}`),
      };
    });
  };

  const updatePartnerStatus = (id, status) => {
    setStore((prev) => {
      const next = prev.partners.map((p) => (p.id === id ? { ...p, status } : p));
      persistSection('partners', next);
      return {
        ...prev,
        partners: next,
        activityLog: logActivity(prev, 'Partner Directory', `Updated ${id} status to ${status}`),
      };
    });
  };

  const addTestimonial = (item) => {
    const row = { id: `tm-${Date.now()}`, approved: true, ...item };
    setStore((prev) => {
      const next = [row, ...prev.testimonials];
      persistSection('testimonials', next);
      return {
        ...prev,
        testimonials: next,
        activityLog: logActivity(prev, 'Partner Stories', `Added story from ${item.author}`),
      };
    });
  };

  const toggleTestimonial = (id) => {
    setStore((prev) => {
      const next = prev.testimonials.map((t) => (t.id === id ? { ...t, approved: !t.approved } : t));
      persistSection('testimonials', next);
      return { ...prev, testimonials: next };
    });
  };

  const deleteTestimonial = (id) => {
    setStore((prev) => {
      const next = prev.testimonials.filter((t) => t.id !== id);
      persistSection('testimonials', next);
      return { ...prev, testimonials: next };
    });
  };

  const updateContactSettings = (patch) => {
    setStore((prev) => {
      const next = { ...prev.contactSettings, ...patch };
      persistSection('contactSettings', next);
      return {
        ...prev,
        contactSettings: next,
        activityLog: logActivity(prev, 'Settings', 'Updated contact & portal links'),
      };
    });
  };

  const addPageSection = (pageId, section) => {
    const newSec = {
      id: `sec-${Date.now()}`,
      eyebrow: 'New Section',
      heading: 'Section Heading',
      description: 'Add concise description text here.',
      ctaLabel: 'Learn More',
      ctaTo: '/consultation',
      bgStyle: 'ivory-50',
      alignment: 'left',
      visible: true,
      imageKey: 'consultationLounge',
      ...section,
    };
    setStore((prev) => {
      const next = prev.pages.map((p) =>
        p.id === pageId ? { ...p, sections: [...p.sections, newSec] } : p
      );
      persistSection('pages', next);
      return {
        ...prev,
        pages: next,
        activityLog: logActivity(prev, 'Pages & Sections', `Added section to ${pageId}`),
      };
    });
  };

  const updatePageSection = (pageId, sectionId, patch) => {
    setStore((prev) => {
      const next = prev.pages.map((p) =>
        p.id === pageId
          ? {
              ...p,
              sections: p.sections.map((s) => (s.id === sectionId ? { ...s, ...patch } : s)),
            }
          : p
      );
      persistSection('pages', next);
      return {
        ...prev,
        pages: next,
        activityLog: logActivity(prev, 'Pages & Sections', `Edited section in ${pageId}`),
      };
    });
  };

  const deletePageSection = (pageId, sectionId) => {
    setStore((prev) => {
      const next = prev.pages.map((p) =>
        p.id === pageId ? { ...p, sections: p.sections.filter((s) => s.id !== sectionId) } : p
      );
      persistSection('pages', next);
      return {
        ...prev,
        pages: next,
        activityLog: logActivity(prev, 'Pages & Sections', `Removed section from ${pageId}`),
      };
    });
  };

  const reorderPageSection = (pageId, sectionId, direction) => {
    setStore((prev) => {
      const next = prev.pages.map((p) => {
        if (p.id !== pageId) return p;
        const idx = p.sections.findIndex((s) => s.id === sectionId);
        if (idx === -1) return p;
        const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (targetIdx < 0 || targetIdx >= p.sections.length) return p;
        const reordered = [...p.sections];
        const [moved] = reordered.splice(idx, 1);
        reordered.splice(targetIdx, 0, moved);
        return { ...p, sections: reordered };
      });
      persistSection('pages', next);
      return {
        ...prev,
        pages: next,
        activityLog: logActivity(prev, 'Pages & Sections', `Reordered section in ${pageId}`),
      };
    });
  };

  const addMediaItems = (items) => {
    setStore((prev) => ({
      ...prev,
      mediaLibrary: [...items, ...(prev.mediaLibrary || [])],
      activityLog: logActivity(prev, 'Media Library', `Added ${items.length} media item(s)`),
    }));
  };

  const replaceMediaItem = (id, patch) => {
    setStore((prev) => ({
      ...prev,
      mediaLibrary: (prev.mediaLibrary || []).map((m) => (m.id === id ? { ...m, ...patch } : m)),
      activityLog: logActivity(prev, 'Media Library', `Updated media item ${id}`),
    }));
  };

  const deleteMediaItem = (id) => {
    setStore((prev) => ({
      ...prev,
      mediaLibrary: (prev.mediaLibrary || []).filter((m) => m.id !== id),
      activityLog: logActivity(prev, 'Media Library', `Deleted media item ${id}`),
    }));
    if (getAdminToken()) {
      apiClient.deleteMediaFile(id).catch(() => {});
    }
  };

  const updateProgram = (modelKey, patch) => {
    setStore((prev) => {
      const next = {
        ...prev.programs,
        [modelKey]: { ...prev.programs[modelKey], ...patch },
      };
      persistSection('programs', next);
      return {
        ...prev,
        programs: next,
        activityLog: logActivity(prev, 'Partner Programs', `Updated ${modelKey} program content`),
      };
    });
  };

  const updateDesignSettings = (patch) => {
    setStore((prev) => {
      const next = { ...prev.designSettings, ...patch };
      persistSection('designSettings', next);
      return {
        ...prev,
        designSettings: next,
        activityLog: logActivity(prev, 'Design & Layout', 'Updated appearance & layout settings'),
      };
    });
  };

  const updateSiteSettings = (patch) => {
    setStore((prev) => {
      const next = { ...prev.siteSettings, ...patch };
      persistSection('siteSettings', next);
      return {
        ...prev,
        siteSettings: next,
        activityLog: logActivity(prev, 'Website Settings', 'Updated centralized website settings'),
      };
    });
  };

  const uploadMediaToBackend = async (files, pageTag, sectionTag) => {
    if (getAdminToken()) {
      try {
        const res = await apiClient.uploadMediaFiles(files, pageTag, sectionTag);
        if (Array.isArray(res?.uploaded) && res.uploaded.length > 0) {
          addMediaItems(res.uploaded);
          return res.uploaded;
        }
      } catch {
        // Fallback below if offline
      }
    }
    return null;
  };

  const resetAllDefaults = () => {
    const fresh = buildInitialState();
    setStore(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    if (getAdminToken()) {
      apiClient.resetStoreDb().catch(() => {});
    }
  };

  const importConfigJson = (rawOrObj) => {
    try {
      const parsed = typeof rawOrObj === 'string' ? JSON.parse(rawOrObj) : rawOrObj;
      if (!parsed || typeof parsed !== 'object') return false;
      setStore((prev) => ({ ...prev, ...parsed }));
      if (getAdminToken()) {
        apiClient.importStoreBulk(parsed).catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  };

  return (
    <SiteDataContext.Provider
      value={{
        store,
        backendStatus,
        adminUsers,
        syncAdminBootstrap,
        uploadMediaToBackend,
        addEnquiry,
        updateEnquiryStatus,
        deleteEnquiry,
        updateService,
        updateFranchisePackage,
        updateReferralDefaults,
        updateAuthorizedDefaults,
        addFaq,
        updateFaq,
        deleteFaq,
        addResource,
        deleteResource,
        addPartner,
        updatePartnerStatus,
        addTestimonial,
        toggleTestimonial,
        deleteTestimonial,
        updateContactSettings,
        addPageSection,
        updatePageSection,
        deletePageSection,
        reorderPageSection,
        addMediaItems,
        replaceMediaItem,
        deleteMediaItem,
        updateProgram,
        updateDesignSettings,
        updateSiteSettings,
        resetAllDefaults,
        importConfigJson,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
