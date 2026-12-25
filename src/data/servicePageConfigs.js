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
        'Refer students, graduates, colleges, and corporate L&D teams for LAX360’s certification courses, internships, and workshops — while LAX360 handles counselling and delivery.',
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
        { title: 'Courses & Practical Internships', detail: 'Refer learners across Full Stack with AI, Cloud, DevOps, Data Science, Cyber Security & internships.' },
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
        { title: 'Full-Stack IT Services', detail: 'Covers mobile apps, custom software, web applications, all website types (static, dynamic, e-commerce, 3D) & custom products.' },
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
        { label: 'Authorized Partner fee', amount: 50000, value: '₹50,000' },
        { label: 'Academic & syllabus onboarding', amount: 0, value: 'Included' },
        { label: 'Campus & brand collateral kit', amount: 0, value: 'Included' },
        { label: 'Counselling & portal tools', amount: 0, value: 'Included' },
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
        { title: 'Certification Courses + Internships', detail: 'Promote industry-aligned Full Stack with AI, Cloud, DevOps, Data Science, and workshops.' },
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
        { label: 'Authorized Partner fee', amount: 50000, value: '₹50,000' },
        { label: 'Sales & audit training', amount: 0, value: 'Included' },
        { label: 'Agency pitch & brand kit', amount: 0, value: 'Included' },
        { label: 'CRM & proposal tools', amount: 0, value: 'Included' },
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
        { label: 'Authorized Partner fee', amount: 50000, value: '₹50,000' },
        { label: 'Product & pre-sales training', amount: 0, value: 'Included' },
        { label: 'Demo & marketing collateral', amount: 0, value: 'Included' },
        { label: 'Partner portal & sales tools', amount: 0, value: 'Included' },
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
        { title: 'Custom Software & Web/Mobile Apps', detail: 'Pair static, dynamic, e-commerce & 3D websites with custom software, web apps & workflow automations.' },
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
        'Establish a dedicated LAX360 Education & Skill Development Centre delivering certification courses, internships, and academic projects in your territory.',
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
            { label: 'Franchise fee', value: '₹5,00,000' },
            { label: 'Curriculum & Education CRM', value: 'Included' },
            { label: '24-document launch & branding kit', value: 'Included' },
            { label: 'Faculty orientation & onboarding', value: 'Included' },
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
            { label: 'Franchise fee', value: '₹5,00,000' },
            { label: 'Technology & equipment', value: '₹5,00,000' },
            { label: 'Infrastructure & interior setup', value: 'Included' },
            { label: 'Curriculum & Education CRM', value: 'Included' },
            { label: 'Launch marketing & signage', value: 'Included' },
            { label: 'Faculty & staff training', value: 'Included' },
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
            { label: 'Franchise fee', value: '₹10,00,000' },
            { label: 'Infrastructure & interior setup (Est.)', value: '₹10,00,000' },
            { label: 'Technology & equipment', value: '₹5,00,000' },
            { label: 'Enterprise LMS & Education CRM', value: 'Included' },
            { label: 'Regional launch & branding', value: 'Included' },
            { label: 'Comprehensive faculty training', value: 'Included' },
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
            { label: 'Franchise fee', value: '₹5,00,000' },
            { label: 'Analytics & design tools', value: 'Included' },
            { label: 'Signage & launch outreach', value: 'Included' },
            { label: 'SOP & campaign onboarding', value: 'Included' },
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
            { label: 'Franchise fee', value: '₹5,00,000' },
            { label: 'Technology & equipment', value: '₹5,00,000' },
            { label: 'Infrastructure & interior setup', value: 'Included' },
            { label: 'SEO, ad & CRM tool stack', value: 'Included' },
            { label: 'Regional branding & campaigns', value: 'Included' },
            { label: 'Team & reporting onboarding', value: 'Included' },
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
            { label: 'Franchise fee', value: '₹10,00,000' },
            { label: 'Infrastructure & interior setup (Est.)', value: '₹10,00,000' },
            { label: 'Technology & equipment', value: '₹5,00,000' },
            { label: 'Enterprise analytics & tools', value: 'Included' },
            { label: 'Launch campaigns & signage', value: 'Included' },
            { label: 'Leadership & team training', value: 'Included' },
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
            { label: 'Franchise fee', value: '₹5,00,000' },
            { label: 'Sales & CRM software stack', value: 'Included' },
            { label: 'Branding & B2B launch kit', value: 'Included' },
            { label: 'Product & pre-sales onboarding', value: 'Included' },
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
            { label: 'Franchise fee', value: '₹5,00,000' },
            { label: 'Technology & equipment', value: '₹5,00,000' },
            { label: 'Infrastructure & interior setup', value: 'Included' },
            { label: 'Product demo & CRM suite', value: 'Included' },
            { label: 'Regional branding & B2B events', value: 'Included' },
            { label: 'BD & account onboarding', value: 'Included' },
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
            { label: 'Franchise fee', value: '₹10,00,000' },
            { label: 'Infrastructure & interior setup (Est.)', value: '₹10,00,000' },
            { label: 'Technology & equipment', value: '₹5,00,000' },
            { label: 'Full product & sandbox access', value: 'Included' },
            { label: 'Regional marketing & expos', value: 'Included' },
            { label: 'Executive & BD training', value: 'Included' },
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
      label: 'Courses',
      tag: 'Verified Syllabus',
      heading: 'Structured Course & Internship Library',
      description: 'Industry-oriented learning tracks spanning programming, Full Stack with AI, Cloud, DevOps, Cyber Security, and CADPOINT.',
      items: [
        'Certification courses across technical & digital domains',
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
        'Custom software, web apps, mobile apps & custom digital products',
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
      { value: 'Multiple Tracks', label: 'Incl. Student Ambassador' },
      { value: 'Courses', label: 'Certification Programmes' },
      { value: 'Zero Ops', label: 'LAX360 Handles Counselling' },
      { value: 'Monthly', label: 'Bank / UPI Settlement' },
    ],
    'digital-marketing': [
      { value: 'Core Pillars', label: 'SEO · Social · Ads · Video' },
      { value: 'Zero Design', label: 'LAX360 Executes Campaigns' },
      { value: 'First Lead', label: 'Protected Ownership Rules' },
      { value: 'Monthly', label: 'Bank / UPI Settlement' },
    ],
    'software-it': [
      { value: 'IT Services', label: 'Web · Apps · ERP · Workflows' },
      { value: 'Custom Solutions', label: 'Web · Mobile · 3D · Software' },
      { value: 'Zero Coding', label: 'Central Technical Scoping' },
      { value: 'Free Reg.', label: 'General / IT Referral Policy' },
    ],
  },
  authorized: {
    'education-training': [
      { value: 'Models A–E', label: '5 Authorized Tracks' },
      { value: 'Courses', label: 'Plus Internships & FDPs' },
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
      { value: 'Full Portfolio', label: 'IT Services & Own Apps' },
      { value: 'Live Demos', label: 'Pre-Sales Architect Support' },
      { value: 'Free Reg.', label: 'General / IT Partner Policy' },
    ],
  },
  franchise: {
    'education-training': [
      { value: '₹5L · ₹10L · ₹25L', label: '3 Franchise Packages' },
      { value: 'Courses', label: 'Plus Internships & Projects' },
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
      { value: 'Full Portfolio', label: 'IT Services & Own Apps' },
      { value: '5 Phases', label: 'Plan → Set Up → Grow' },
    ],
  },
};
