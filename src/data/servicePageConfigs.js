/**
 * Centralized Service x Model Configurations for all 9 active service-based
 * partnership landing pages:
 *   Models: referral | authorized | franchise
 *   Services: education-training | digital-marketing | software-it
 *
 * All rupee amounts, commission rates, and royalty percentages are PROVISIONAL
 * planning estimates for demonstration and planning only — not officially
 * confirmed commercial terms.
 */

export const servicePageFinancials = {
  referral: {
    'education-training': {
      moduleName: 'Education Commission & Earnings',
      heading: 'Turn Student & Campus Connections Into Earnings.',
      description:
        'Refer students, graduates, colleges, and corporate L&D teams for LAX360’s 53 certification courses, internships, and workshops — while LAX360 handles counselling and delivery.',
      volumeLabel: 'Monthly Student / Institutional Referrals',
      volumeMax: 150,
      avgValueLabel: 'Average Eligible Course / Cohort Fee',
      avgValueMax: 250000,
      defaultInputs: {
        monthlyReferrals: 15,
        conversionRate: 30,
        avgBusinessValue: 25000,
        commissionRate: 10,
      },
      leftHighlights: [
        { title: '5 Official Education Referral Tracks', detail: 'Individual, College, Education Consultant, Business Referral & Student Ambassador.' },
        { title: 'Zero Teaching or Batch Operations', detail: 'LAX360 manages academic counselling, batch scheduling, fee collection & certification.' },
        { title: '53 Courses & Practical Internships', detail: 'Refer learners across Full Stack with AI, Cloud, DevOps, Data Science, Cyber Security & internships.' },
        { title: 'Policy-Governed Monthly Settlement', detail: 'Eligible commission reconciles monthly via bank or UPI after verified fee receipt.' },
      ],
    },
    'digital-marketing': {
      moduleName: 'Digital Marketing Commission & Earnings',
      heading: 'Connect Growing Brands. Earn on Verified Retainers.',
      description:
        'Introduce clinics, retail showrooms, coaching centres, and real estate brands seeking SEO, social media, creatives, or paid advertising — LAX360 handles execution end to end.',
      volumeLabel: 'Monthly Brand Referrals',
      volumeMax: 100,
      avgValueLabel: 'Average Eligible Retainer / Campaign Value',
      avgValueMax: 300000,
      defaultInputs: {
        monthlyReferrals: 8,
        conversionRate: 25,
        avgBusinessValue: 35000,
        commissionRate: 10,
      },
      leftHighlights: [
        { title: 'High Cross-Industry Relevance', detail: 'Spot newly launched stores, clinics, or institutes needing immediate search and social visibility.' },
        { title: 'Zero Creative or Ad Management', detail: 'LAX360 runs brand audits, proposals, reels/graphic production, SEO, and paid media.' },
        { title: 'Clear Commission Exclusions', detail: 'Commission applies to eligible agency service fees; GST and platform ad spend are excluded.' },
        { title: 'Monthly Bank / UPI Payout', detail: 'First-valid verified referral ownership with monthly reconciliation after approval.' },
      ],
    },
    'software-it': {
      moduleName: 'IT & Software Commission & Earnings',
      heading: 'Refer Technology Needs. Let LAX360 Deliver.',
      description:
        'Introduce SMEs, clinics, factories, and founders needing websites, mobile apps, custom software, ERP/CRM, or live workflow automations — zero coding required.',
      volumeLabel: 'Monthly Business Referrals',
      volumeMax: 80,
      avgValueLabel: 'Average Eligible Project Value',
      avgValueMax: 1000000,
      defaultInputs: {
        monthlyReferrals: 6,
        conversionRate: 25,
        avgBusinessValue: 120000,
        commissionRate: 10,
      },
      leftHighlights: [
        { title: '40 IT Services + 11 Owned Products', detail: 'Covers websites, mobile apps, custom software, ERP/CRM, Clinic/POS & workflow automations.' },
        { title: 'Zero Technical Scoping Required', detail: 'LAX360 solution architects lead discovery calls, live product demos, and official quotes.' },
        { title: 'Milestone Proportional Credit', detail: 'For milestone-based IT contracts, commission counts in proportion to verified payments received.' },
        { title: 'First Valid Lead Protection', detail: 'Verified introductions are protected under official ownership and monthly payout rules.' },
      ],
    },
  },

  authorized: {
    'education-training': {
      moduleName: 'Education Investment & Earnings',
      heading: 'Build Institutional & Training Partnerships.',
      description:
        'Represent LAX360 Education across Models A–E — partnering with colleges, institutes, and corporate L&D teams to coordinate cohorts, workshops, and certification programmes.',
      investmentParticulars: [
        { label: 'Partner registration', amount: 15000, value: '₹15,000' },
        { label: 'Academic & syllabus onboarding', amount: 10000, value: '₹10,000' },
        { label: 'Campus & brand collateral kit', amount: 15000, value: '₹15,000' },
        { label: 'Counselling & portal tools', amount: 10000, value: '₹10,000' },
      ],
      totalEstimatedInvestment: 50000,
      salesLabel: 'Monthly Enrolments / Institutional Deals',
      avgSaleLabel: 'Average Eligible Enrolment / Deal Value',
      defaultInputs: {
        initialInvestment: 50000,
        monthlySales: 10,
        avgSaleValue: 45000,
        commissionRate: 20,
        monthlyOperatingExpenses: 15000,
      },
      benefits: [
        { title: 'Five Specialized Tracks (Models A–E)', detail: 'Aligned for colleges, training institutes, corporate trainers, and education business partners.' },
        { title: '53 Certification Courses + Internships', detail: 'Promote industry-aligned Full Stack with AI, Cloud, DevOps, Data Science, and workshops.' },
        { title: 'Faculty Orientation & Marketing Kit', detail: 'Access approved syllabi, campus decks, brochures, and Education CRM tools (where enabled).' },
        { title: 'Ethical Governance Standards', detail: 'Strict boundary against unapproved accreditation or guaranteed job-placement claims.' },
      ],
    },
    'digital-marketing': {
      moduleName: 'Digital Marketing Investment & Earnings',
      heading: 'Lead Client Growth Without Running an Agency.',
      description:
        'Act as a regional growth advisor coordinating audits and retainers while LAX360’s SEO, social, creative, video, and performance-media teams handle execution.',
      investmentParticulars: [
        { label: 'Partner registration', amount: 15000, value: '₹15,000' },
        { label: 'Sales & audit training', amount: 10000, value: '₹10,000' },
        { label: 'Agency pitch & brand kit', amount: 15000, value: '₹15,000' },
        { label: 'CRM & proposal tools', amount: 10000, value: '₹10,000' },
      ],
      totalEstimatedInvestment: 50000,
      salesLabel: 'Successful Monthly Client Retainers',
      avgSaleLabel: 'Average Eligible Retainer Value',
      defaultInputs: {
        initialInvestment: 50000,
        monthlySales: 6,
        avgSaleValue: 40000,
        commissionRate: 20,
        monthlyOperatingExpenses: 12000,
      },
      benefits: [
        { title: 'No In-House Designers or Media Buyers', detail: 'LAX360 executes SEO, Meta/Google/LinkedIn ads, reels, and monthly client reporting.' },
        { title: 'Recurring Relationship Potential', detail: 'Monthly digital retainers naturally open doors to website upgrades and CRM automations.' },
        { title: 'Joint Strategy & Audit Calls', detail: 'Collaborate with LAX360 strategists to present realistic, non-guaranteed growth roadmaps.' },
        { title: 'Transparent Commission Base', detail: 'Calculated on eligible agency service fees, excluding GST and direct platform ad spend.' },
      ],
    },
    'software-it': {
      moduleName: 'IT & Software Investment & Earnings',
      heading: 'Scale B2B Technology Sales With Central Delivery.',
      description:
        'Prospect SMEs, clinics, factories, and startups; co-host live demos; and close custom software, ERP/CRM, web, and mobile app deals backed by LAX360 engineers.',
      investmentParticulars: [
        { label: 'Partner registration', amount: 15000, value: '₹15,000' },
        { label: 'Product & pre-sales training', amount: 10000, value: '₹10,000' },
        { label: 'Demo & marketing collateral', amount: 15000, value: '₹15,000' },
        { label: 'Partner portal & sales tools', amount: 10000, value: '₹10,000' },
      ],
      totalEstimatedInvestment: 50000,
      salesLabel: 'Successful Monthly IT / Software Deals',
      avgSaleLabel: 'Average Eligible Deal Value',
      defaultInputs: {
        initialInvestment: 50000,
        monthlySales: 4,
        avgSaleValue: 150000,
        commissionRate: 20,
        monthlyOperatingExpenses: 18000,
      },
      benefits: [
        { title: 'Zero Local Developer Payroll', detail: 'No independent IT delivery centre required — LAX360 handles architecture, coding, QA & SLA.' },
        { title: '11 Owned Apps + 40 IT Services', detail: 'Pair Smart Billing, Clinic, CRM, HR, and Inventory apps with custom web/mobile builds.' },
        { title: 'Pre-Sales Architects & Official Quotes', detail: 'LAX360 prepares official proposals, contracts, and manages direct customer invoicing.' },
        { title: 'Protected Lead Ownership', detail: 'First-valid verified lead rules and monthly bank/UPI settlements protect your pipeline.' },
      ],
    },
  },

  franchise: {
    'education-training': {
      moduleName: 'Education Franchise Investment & ROI',
      heading: 'Choose Your Centre Package. Plan Your Academic Growth.',
      description:
        'Establish a dedicated LAX360 Education & Skill Development Centre delivering 53 certification courses, internships, and academic projects in your territory.',
      formulaLabel: 'Monthly Student Admissions × Average Course Fee',
      volumeLabel: 'Monthly Student Admissions',
      volumeMax: 150,
      volumeStep: 1,
      unitLabel: 'Average Course Fee',
      unitMax: 100000,
      unitStep: 1000,
      packages: [
        {
          id: 'pkg-5l',
          shortLabel: '₹5L',
          amount: 500000,
          formattedAmount: '₹5,00,000',
          tierName: 'Basic Education Centre',
          summary: 'Starter classroom & computer lab setup for focused local certification batches.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹1,50,000' },
            { label: 'Classrooms & interior fit-out (Est.)', value: '₹1,25,000' },
            { label: 'Lab computers & display (Est.)', value: '₹1,00,000' },
            { label: 'Curriculum & Education CRM (Est.)', value: '₹40,000' },
            { label: '24-document launch & branding kit', value: '₹50,000' },
            { label: 'Faculty orientation & onboarding', value: '₹35,000' },
          ],
          defaultInputs: { volume: 12, unitValue: 15000, operatingExpenses: 105000, royaltyPct: 8, additionalCapital: 50000 },
        },
        {
          id: 'pkg-10l',
          shortLabel: '₹10L',
          amount: 1000000,
          formattedAmount: '₹10,00,000',
          tierName: 'Standard Education Centre',
          summary: 'Professional multi-classroom institute supporting concurrent batches, internships & college workshops.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹2,50,000' },
            { label: 'Classrooms & reception fit-out (Est.)', value: '₹3,00,000' },
            { label: 'Computer lab & Smart TVs (Est.)', value: '₹2,25,000' },
            { label: 'Curriculum & Education CRM (Est.)', value: '₹75,000' },
            { label: 'Launch marketing & signage (Est.)', value: '₹90,000' },
            { label: 'Faculty & staff training (Est.)', value: '₹60,000' },
          ],
          defaultInputs: { volume: 22, unitValue: 16000, operatingExpenses: 200000, royaltyPct: 8, additionalCapital: 100000 },
        },
        {
          id: 'pkg-25l',
          shortLabel: '₹25L',
          amount: 2500000,
          formattedAmount: '₹25,00,000',
          tierName: 'Premium Education Hub',
          summary: 'Flagship regional training campus with expanded labs, seminar space & institutional outreach capacity.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹5,00,000' },
            { label: 'Multi-lab & seminar interior (Est.)', value: '₹8,50,000' },
            { label: 'Full workstation labs & AV (Est.)', value: '₹6,00,000' },
            { label: 'Enterprise LMS & Education CRM (Est.)', value: '₹1,75,000' },
            { label: 'Regional launch & branding (Est.)', value: '₹2,25,000' },
            { label: 'Comprehensive faculty training (Est.)', value: '₹1,50,000' },
          ],
          defaultInputs: { volume: 45, unitValue: 18000, operatingExpenses: 440000, royaltyPct: 8, additionalCapital: 250000 },
        },
      ],
    },

    'digital-marketing': {
      moduleName: 'Digital Marketing Franchise Investment & ROI',
      heading: 'Choose Your Agency Package. Build Recurring Retainers.',
      description:
        'Establish a branded local LAX360 Digital Marketing studio delivering SEO, social media management, creative production, and paid advertising for regional businesses.',
      formulaLabel: 'Active Monthly Clients × Average Monthly Retainer',
      volumeLabel: 'Active Monthly Retainer Clients',
      volumeMax: 80,
      volumeStep: 1,
      unitLabel: 'Average Monthly Retainer',
      unitMax: 150000,
      unitStep: 2500,
      packages: [
        {
          id: 'pkg-5l',
          shortLabel: '₹5L',
          amount: 500000,
          formattedAmount: '₹5,00,000',
          tierName: 'Starter Digital Studio',
          summary: 'Lean creative & client-coordination studio focused on local SME social & SEO retainers.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹1,50,000' },
            { label: 'Studio desk & meeting fit-out (Est.)', value: '₹1,25,000' },
            { label: 'Workstations & creative gear (Est.)', value: '₹1,00,000' },
            { label: 'Analytics & design tools (Est.)', value: '₹40,000' },
            { label: 'Signage & launch outreach (Est.)', value: '₹50,000' },
            { label: 'SOP & campaign onboarding (Est.)', value: '₹35,000' },
          ],
          defaultInputs: { volume: 8, unitValue: 22000, operatingExpenses: 100000, royaltyPct: 8, additionalCapital: 50000 },
        },
        {
          id: 'pkg-10l',
          shortLabel: '₹10L',
          amount: 1000000,
          formattedAmount: '₹10,00,000',
          tierName: 'Professional Agency Office',
          summary: 'Dedicated agency workspace with production desk, performance-media team & client lounge.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹2,50,000' },
            { label: 'Agency interior & lounge (Est.)', value: '₹3,00,000' },
            { label: 'Editing workstations & AV (Est.)', value: '₹2,25,000' },
            { label: 'SEO, ad & CRM tool stack (Est.)', value: '₹75,000' },
            { label: 'Regional branding & campaigns (Est.)', value: '₹90,000' },
            { label: 'Team & reporting onboarding (Est.)', value: '₹60,000' },
          ],
          defaultInputs: { volume: 15, unitValue: 25000, operatingExpenses: 210000, royaltyPct: 8, additionalCapital: 100000 },
        },
        {
          id: 'pkg-25l',
          shortLabel: '₹25L',
          amount: 2500000,
          formattedAmount: '₹25,00,000',
          tierName: 'Flagship Growth Hub',
          summary: 'Full-scale regional creative, video/reels & performance-marketing hub serving mid-market brands.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹5,00,000' },
            { label: 'Studio, shoot & boardroom fit-out', value: '₹8,50,000' },
            { label: 'Production rigs & workstations (Est.)', value: '₹6,00,000' },
            { label: 'Enterprise analytics & tools (Est.)', value: '₹1,75,000' },
            { label: 'Launch campaigns & signage (Est.)', value: '₹2,25,000' },
            { label: 'Leadership & team training (Est.)', value: '₹1,50,000' },
          ],
          defaultInputs: { volume: 28, unitValue: 30000, operatingExpenses: 460000, royaltyPct: 8, additionalCapital: 250000 },
        },
      ],
    },

    'software-it': {
      moduleName: 'IT & Software Franchise Investment & ROI',
      heading: 'Choose Your IT Hub Package. Leverage Central Delivery.',
      description:
        'Operate a local LAX360 IT & Software consultation office serving regional businesses face to face — backed by centralized engineering delivery without hiring a local dev team.',
      formulaLabel: 'Monthly Client Projects × Average Project Value',
      volumeLabel: 'Monthly Software / IT Projects',
      volumeMax: 30,
      volumeStep: 1,
      unitLabel: 'Average Project Value',
      unitMax: 500000,
      unitStep: 10000,
      packages: [
        {
          id: 'pkg-5l',
          shortLabel: '₹5L',
          amount: 500000,
          formattedAmount: '₹5,00,000',
          tierName: 'Starter IT Consultation Office',
          summary: 'Focused B2B consultation & product-demo desk backed by centralized LAX360 engineering.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹1,50,000' },
            { label: 'Reception & demo room fit-out (Est.)', value: '₹1,25,000' },
            { label: 'Workstations & demo display (Est.)', value: '₹1,00,000' },
            { label: 'Sales & CRM software stack (Est.)', value: '₹40,000' },
            { label: 'Branding & B2B launch kit (Est.)', value: '₹50,000' },
            { label: 'Product & pre-sales onboarding (Est.)', value: '₹35,000' },
          ],
          defaultInputs: { volume: 2, unitValue: 90000, operatingExpenses: 105000, royaltyPct: 8, additionalCapital: 50000 },
        },
        {
          id: 'pkg-10l',
          shortLabel: '₹10L',
          amount: 1000000,
          formattedAmount: '₹10,00,000',
          tierName: 'Professional IT Business Hub',
          summary: 'Executive B2B consultation centre with dedicated solution-demo lounge and BD team.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹2,50,000' },
            { label: 'Executive office & demo lounge (Est.)', value: '₹3,00,000' },
            { label: 'Systems, displays & network (Est.)', value: '₹2,25,000' },
            { label: 'Product demo & CRM suite (Est.)', value: '₹75,000' },
            { label: 'Regional branding & B2B events (Est.)', value: '₹90,000' },
            { label: 'BD & account onboarding (Est.)', value: '₹60,000' },
          ],
          defaultInputs: { volume: 3, unitValue: 120000, operatingExpenses: 215000, royaltyPct: 8, additionalCapital: 100000 },
        },
        {
          id: 'pkg-25l',
          shortLabel: '₹25L',
          amount: 2500000,
          formattedAmount: '₹25,00,000',
          tierName: 'Flagship Technology Centre',
          summary: 'Premier regional IT & enterprise solutions centre serving healthcare, manufacturing & multi-branch clients.',
          packageItems: [
            { label: 'Franchise fee (Provisional)', value: '₹5,00,000' },
            { label: 'Flagship office & boardroom fit-out', value: '₹8,50,000' },
            { label: 'Enterprise demo & AV systems (Est.)', value: '₹6,00,000' },
            { label: 'Full product & sandbox access (Est.)', value: '₹1,75,000' },
            { label: 'Regional marketing & expos (Est.)', value: '₹2,25,000' },
            { label: 'Executive & BD training (Est.)', value: '₹1,50,000' },
          ],
          defaultInputs: { volume: 6, unitValue: 140000, operatingExpenses: 470000, royaltyPct: 8, additionalCapital: 250000 },
        },
      ],
    },
  },
};

export const serviceSupportTabs = {
  'education-training': [
    {
      id: 'curriculum',
      label: '53 Courses',
      tag: 'Verified Syllabus',
      heading: 'Structured Course & Internship Library',
      description: 'Industry-oriented learning tracks spanning programming, Full Stack with AI, Cloud, DevOps, Cyber Security, and CADPOINT.',
      items: [
        '53 certification courses across 11 technical & digital categories',
        '15-day, 30-day & long-term structured internships',
        'Final-year mini & major academic project guidance',
        'Campus workshops, seminars, FDPs & corporate training',
      ],
    },
    {
      id: 'academic',
      label: 'Academic Support',
      tag: 'Delivery & Orientation',
      heading: 'Faculty & Institutional Enablement',
      description: 'Guidance so partners and franchisees deliver consistent academic quality.',
      items: [
        'Faculty and staff orientation sessions',
        'Sample course outlines and batch planning guides',
        '24-document Education launch & operations kit (Franchise)',
        'Non-guaranteed placement assistance guidance',
      ],
    },
    {
      id: 'marketing',
      label: 'Campus & Local Kit',
      tag: 'Approved Collateral',
      heading: 'Student & Institutional Outreach',
      description: 'Compliant promotional resources without unapproved accreditation claims.',
      items: [
        'Approved course brochures, posters & social creatives',
        'Campus presentation & MOU briefing templates',
        'Local SEO & digital lead-generation guidance',
        'Strict ethical rules: no guaranteed job or degree claims',
      ],
    },
    {
      id: 'crm',
      label: 'Education CRM',
      tag: 'Where Enabled',
      heading: 'Tracking & Administration',
      description: 'Structured student lifecycle tools where system readiness is enabled.',
      items: [
        'Enquiry, batch, attendance & fee tracking (where enabled)',
        '9-stage Education referral status visibility',
        'Completion records & certificate templates',
        'Monthly reconciliation & settlement clarity',
      ],
    },
  ],
  'digital-marketing': [
    {
      id: 'delivery',
      label: 'Campaign Execution',
      tag: 'Full-Stack Team',
      heading: 'SEO, Social, Creative & Paid Media',
      description: 'Consistent digital visibility backed by LAX360’s multi-channel specialists.',
      items: [
        'Social media management (FB, IG, LinkedIn, Quora, Reddit)',
        'SEO, local SEO, directory listings & review management',
        'Graphic posters, video marketing, reels & content publishing',
        'Paid advertising across Meta, Google Search/PMax, LinkedIn & Snapchat',
      ],
    },
    {
      id: 'sales',
      label: 'Audits & Proposals',
      tag: 'Pre-Sales Support',
      heading: 'Discovery & Client Onboarding',
      description: 'Turn local business conversations into structured monthly retainers.',
      items: [
        'Digital presence audit checklists for local prospects',
        'Joint strategy discovery calls with LAX360 specialists',
        'Transparent scope proposals without guaranteed-ROI claims',
        'Cross-sell alignment with Website & WhatsApp Automation services',
      ],
    },
    {
      id: 'collateral',
      label: 'Brand & Reporting',
      tag: 'Client Trust',
      heading: 'Approved Collateral & Analytics',
      description: 'Clear reporting builds long-term client retention.',
      items: [
        'Approved Digital Marketing capability decks & brochures',
        'Structured monthly analytics and campaign reporting',
        'Brand identity guidelines & launch signage standards (Franchise)',
        'Direct company billing & transparent ad-spend separation',
      ],
    },
  ],
  'software-it': [
    {
      id: 'engineering',
      label: 'Central Engineering',
      tag: 'Zero Local Dev Team',
      heading: 'Full-Stack Architecture & Delivery',
      description: 'Serve SMEs, clinics, and enterprises while LAX360 engineers execute every build.',
      items: [
        'Custom software, 10 website types & Android/iOS mobile apps',
        '11 owned apps: CRM, HR, Clinic/Hospital, Smart Billing & POS, ERP',
        'Headless SaaS, 12 backend APIs & third-party integrations',
        'Live AI workflow automations (n8n, WhatsApp, email, CRM)',
      ],
    },
    {
      id: 'presales',
      label: 'Demos & Scoping',
      tag: 'Sales Collaboration',
      heading: 'Joint Discovery & Live Product Demos',
      description: 'Never navigate complex technical scoping alone.',
      items: [
        'Live guided product demos coordinated by LAX360 specialists',
        'Requirement discovery & feasibility assessments',
        'Official quotations, special pricing approvals & contracting',
        'Post-launch SLA maintenance & ongoing support',
      ],
    },
    {
      id: 'portal',
      label: 'Portal & Payouts',
      tag: 'Governance',
      heading: 'Lead Protection & Monthly Settlement',
      description: 'Fair, verifiable rules protecting every partner opportunity.',
      items: [
        'First-valid verified lead ownership protection',
        'IT Partner Portal workspaces (where enabled)',
        'Proportional commission credit on milestone client payments',
        'Monthly bank/UPI payouts with no minimum threshold',
      ],
    },
  ],
};

export const serviceHeroSpecs = {
  referral: {
    'education-training': [
      { value: '5 Tracks', label: 'Incl. Student Ambassador' },
      { value: '53 Courses', label: '11 Certification Categories' },
      { value: 'Zero Ops', label: 'LAX360 Handles Counselling' },
      { value: 'Monthly', label: 'Bank / UPI Settlement' },
    ],
    'digital-marketing': [
      { value: '5 Pillars', label: 'SEO · Social · Ads · Video' },
      { value: 'Zero Design', label: 'LAX360 Executes Campaigns' },
      { value: 'First Lead', label: 'Protected Ownership Rules' },
      { value: 'Monthly', label: 'Bank / UPI Settlement' },
    ],
    'software-it': [
      { value: '40 Services', label: 'Web · Apps · ERP · Workflows' },
      { value: '11 Products', label: 'CRM · HR · Clinic · POS' },
      { value: 'Zero Coding', label: 'Central Technical Scoping' },
      { value: 'Free Reg.', label: 'General / IT Referral Policy' },
    ],
  },
  authorized: {
    'education-training': [
      { value: 'Models A–E', label: '5 Authorized Tracks' },
      { value: '53 Courses', label: 'Plus Internships & FDPs' },
      { value: 'CRM Ready', label: 'Where System Enabled' },
      { value: 'No Min Payout', label: 'Monthly Bank / UPI' },
    ],
    'digital-marketing': [
      { value: 'Full Stack', label: 'SEO · Social · Paid Media' },
      { value: 'Central Team', label: 'No In-House Designers Needed' },
      { value: 'Recurring', label: 'Monthly Retainer Potential' },
      { value: 'First Lead', label: 'Protected Ownership Rules' },
    ],
    'software-it': [
      { value: 'No Dev Centre', label: 'Centralized Engineering' },
      { value: '51 Offerings', label: '40 Services + 11 Own Apps' },
      { value: 'Live Demos', label: 'Pre-Sales Architect Support' },
      { value: 'Free Reg.', label: 'General / IT Partner Policy' },
    ],
  },
  franchise: {
    'education-training': [
      { value: '₹5L · ₹10L · ₹25L', label: '3 Franchise Packages' },
      { value: '53 Courses', label: 'Plus Internships & Projects' },
      { value: '24-Doc Kit', label: 'Branding & Faculty Training' },
      { value: '5 Phases', label: 'Plan → Set Up → Grow' },
    ],
    'digital-marketing': [
      { value: '₹5L · ₹10L · ₹25L', label: '3 Franchise Packages' },
      { value: 'Lean Studio', label: 'Manager · Designer · Coord.' },
      { value: 'Multi-Channel', label: 'SEO · Social · Ads · Video' },
      { value: '5 Phases', label: 'Plan → Set Up → Grow' },
    ],
    'software-it': [
      { value: '₹5L · ₹10L · ₹25L', label: '3 Franchise Packages' },
      { value: 'Central Dev', label: 'No Local Eng. Team Needed' },
      { value: '51 Offerings', label: '40 Services + 11 Own Apps' },
      { value: '5 Phases', label: 'Plan → Set Up → Grow' },
    ],
  },
};
