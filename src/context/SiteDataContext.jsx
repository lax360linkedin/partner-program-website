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

const STORAGE_KEY = 'lax360_admin_store_v4';

const defaultEnquiries = [
  {
    id: 'ENQ-1041',
    fullName: 'Karthik Subramanian',
    email: 'karthik.s@example.in',
    phone: '+91 98422 11204',
    city: 'Salem',
    state: 'Tamil Nadu',
    model: 'franchise',
    division: 'education-training',
    status: 'In Consultation',
    notes: 'Interested in ₹10L Standard Education Centre format.',
    createdAt: '2026-12-22 10:45',
  },
  {
    id: 'ENQ-1042',
    fullName: 'Priya Nair',
    email: 'priya.nair@example.in',
    phone: '+91 99001 44582',
    city: 'Bengaluru',
    state: 'Karnataka',
    model: 'authorized',
    division: 'software-it',
    status: 'Verified',
    notes: 'B2B software consultant serving manufacturing SMEs.',
    createdAt: '2026-12-23 15:20',
  },
  {
    id: 'ENQ-1043',
    fullName: 'Arjun Deshmukh',
    email: 'arjun.d@example.in',
    phone: '+91 98204 77319',
    city: 'Mumbai',
    state: 'Maharashtra',
    model: 'referral',
    division: 'digital-marketing',
    status: 'New',
    notes: 'Has clinic and retail showroom contacts in Andheri East.',
    createdAt: '2026-12-24 11:10',
  },
];

const defaultPartnersDirectory = [
  {
    id: 'PRT-201',
    name: 'Vanguard EduConnect',
    contactPerson: 'Senthil Kumar',
    city: 'Coimbatore',
    model: 'Authorized Partner',
    division: 'Education',
    status: 'Active',
    joinedDate: '2026-10-14',
  },
  {
    id: 'PRT-202',
    name: 'Apex B2B Advisory',
    contactPerson: 'Meera Krishnan',
    city: 'Bengaluru',
    model: 'Authorized Partner',
    division: 'IT & Software',
    status: 'Active',
    joinedDate: '2026-11-02',
  },
  {
    id: 'PRT-203',
    name: 'Campus Ambassador Desk',
    contactPerson: 'Rohan Kulkarni',
    city: 'Pune',
    model: 'Referral Partner',
    division: 'Education',
    status: 'Onboarding',
    joinedDate: '2026-12-18',
  },
];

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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }, [store]);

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
    }));
    return newRow;
  };

  const updateEnquiryStatus = (id, status, notes) => {
    setStore((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) =>
        e.id === id ? { ...e, status, ...(notes !== undefined ? { notes } : {}) } : e
      ),
    }));
  };

  const deleteEnquiry = (id) => {
    setStore((prev) => ({
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== id),
    }));
  };

  const updateService = (id, patch) => {
    setStore((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const updateFranchisePackage = (pkgId, patch) => {
    setStore((prev) => ({
      ...prev,
      franchisePackages: prev.franchisePackages.map((p) =>
        p.id === pkgId ? { ...p, ...patch } : p
      ),
    }));
  };

  const updateReferralDefaults = (patch) => {
    setStore((prev) => ({
      ...prev,
      referralDefaults: { ...prev.referralDefaults, ...patch },
    }));
  };

  const updateAuthorizedDefaults = (patch) => {
    setStore((prev) => ({
      ...prev,
      authorizedDefaults: { ...prev.authorizedDefaults, ...patch },
    }));
  };

  const addFaq = (faq) => {
    setStore((prev) => ({
      ...prev,
      faqs: [{ id: `faq-${Date.now()}`, ...faq }, ...prev.faqs],
    }));
  };

  const updateFaq = (id, patch) => {
    setStore((prev) => ({
      ...prev,
      faqs: prev.faqs.map((f) => (f.id === id ? { ...f, ...patch } : f)),
    }));
  };

  const deleteFaq = (id) => {
    setStore((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((f) => f.id !== id),
    }));
  };

  const addResource = (res) => {
    setStore((prev) => ({
      ...prev,
      resources: [{ id: `res-${Date.now()}`, ...res }, ...prev.resources],
    }));
  };

  const deleteResource = (id) => {
    setStore((prev) => ({
      ...prev,
      resources: prev.resources.filter((r) => r.id !== id),
    }));
  };

  const addPartner = (partner) => {
    setStore((prev) => ({
      ...prev,
      partners: [
        {
          id: `PRT-${Math.floor(210 + Math.random() * 780)}`,
          joinedDate: new Date().toISOString().slice(0, 10),
          ...partner,
        },
        ...prev.partners,
      ],
    }));
  };

  const updatePartnerStatus = (id, status) => {
    setStore((prev) => ({
      ...prev,
      partners: prev.partners.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
  };

  const addTestimonial = (item) => {
    setStore((prev) => ({
      ...prev,
      testimonials: [{ id: `tm-${Date.now()}`, approved: true, ...item }, ...prev.testimonials],
    }));
  };

  const toggleTestimonial = (id) => {
    setStore((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) =>
        t.id === id ? { ...t, approved: !t.approved } : t
      ),
    }));
  };

  const deleteTestimonial = (id) => {
    setStore((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
  };

  const updateContactSettings = (patch) => {
    setStore((prev) => ({
      ...prev,
      contactSettings: { ...prev.contactSettings, ...patch },
    }));
  };

  const resetAllDefaults = () => {
    const fresh = buildInitialState();
    setStore(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const importConfigJson = (jsonObj) => {
    setStore((prev) => ({ ...prev, ...jsonObj }));
  };

  return (
    <SiteDataContext.Provider
      value={{
        store,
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
