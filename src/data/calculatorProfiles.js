/**
 * Service-wise commercial & operational profiles mapped strictly to the
 * EXACT 7 official service categories from https://lax360.in/.
 * Zero invented official fees, commission rates, or royalty percentages.
 */
export const serviceCalculatorProfiles = [
  {
    id: 'education',
    name: 'Education',
    isUpcoming: false,
    shortNote: '53 certification courses, internships, academic projects, workshops & corporate training.',
    referral: {
      commissionNote:
        'Commission depends on the approved course, cohort, or institutional enrolment under the signed Education Referral policy.',
      joiningNote:
        'Registration fee applicability for Education Referral Partners is confirmed in the approved partnership policy.',
      processNote:
        'Introduce learners, colleges, or corporate L&D teams → LAX360 handles counselling, batch placement & training.',
      typicalBuyer: 'Students, fresh graduates, colleges, training networks & corporate HR teams',
    },
    authorized: {
      earningNote:
        'Revenue-sharing or commission terms apply per approved cohort, MOU, or institutional partnership agreement (Models A–E).',
      setupNote:
        'Outreach tracks (Models A, C, D, E) require no classrooms; Authorized Training Partners (Model B) use existing approved classrooms.',
      supportNote:
        'Approved syllabi across 53 courses, faculty orientation, campus presentation decks & Education CRM access (where enabled).',
      typicalBuyer: 'Colleges, universities, polytechnics, institutes & corporate L&D departments',
    },
    franchise: {
      setupRequirements: [
        'Reception & admission counselling desk',
        'Dedicated classrooms & practical computer lab',
        'Smart TV / projector, student desks & faculty room',
        'Fire & electrical safety compliance + licensed software',
      ],
      staffingSummary: 'Qualified faculty and admission/counselling staff.',
      revenueStreams: 'Certification course batches, internships, academic projects, workshops & corporate training.',
      complianceNote:
        'Company-issued authorization — does not imply government or university accreditation. Placement assistance does not guarantee employment.',
    },
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    isUpcoming: false,
    shortNote: 'Social media management, SEO, local search, creatives/reels & multi-channel paid ads.',
    referral: {
      commissionNote:
        'Eligible commission is based on approved retainer or campaign fees. GST and third-party ad spend paid to platforms are excluded.',
      joiningNote:
        'Registration and applicable policy terms are confirmed during onboarding.',
      processNote:
        'Introduce businesses seeking online growth → LAX360 handles brand audit, proposal, creative execution & reporting.',
      typicalBuyer: 'Retail showrooms, clinics, coaching centres, real estate & hospitality brands',
    },
    authorized: {
      earningNote:
        'Deal-level commission per approved retainer or project agreement, excluding GST and third-party advertising spend.',
      setupNote:
        'No agency office, graphic designers, or paid ad-software subscriptions required.',
      supportNote:
        'Digital audit coordination, approved capability decks, creative production & ongoing performance reporting by LAX360.',
      typicalBuyer: 'Growing local brands, multi-branch clinics, education institutes & SMEs',
    },
    franchise: {
      setupRequirements: [
        'Lean office workspace & client consultation area',
        'Workstations with high-speed broadband',
        'Marketing, design, ad & analytics subscriptions',
        'Secure client data storage & approved signage',
      ],
      staffingSummary: 'Office manager, marketing specialists, designer/content creator & client coordinator.',
      revenueStreams: 'Monthly social media retainers, SEO, creative/video packages & campaign management fees.',
      complianceNote:
        'Campaign results, search rankings, or ad returns are never guaranteed and must not be promised to clients.',
    },
  },
  {
    id: 'it-software',
    name: 'IT & Software',
    isUpcoming: false,
    shortNote: 'Custom software, 10 website types, mobile apps, ERP/CRM, APIs & live workflow automations.',
    referral: {
      commissionNote:
        'Commission applies to approved software, web, app, or integration deals. Milestone payments count proportionally to received client payments.',
      joiningNote:
        'Registration is free with no joining fee under the general/IT referral model.',
      processNote:
        'Connect businesses facing manual billing, outdated sites, or operational bottlenecks → LAX360 handles technical discovery, quotes & delivery.',
      typicalBuyer: 'SMEs, clinics, hospitals, retailers, manufacturers & startups',
    },
    authorized: {
      earningNote:
        'Deal-based commission per approved product, service, and agreement. Monthly bank/UPI payout with no minimum threshold.',
      setupNote:
        'Standard meeting and communication setup — no independent IT delivery centre or developer payroll needed.',
      supportNote:
        'Joint pre-sales scoping, live product demos, official quotations, centralized engineering & partner workspace access (where enabled).',
      typicalBuyer: 'Mid-sized SMEs, clinics, factories, distributors & funded startups',
    },
    franchise: {
      setupRequirements: [
        'Professional office with reception & meeting lounge',
        'Solution demo display screen & high-speed internet',
        'Workstations for BD/coordination & data security setup',
        'Approved LAX360 signage & brand identity fit-out',
      ],
      staffingSummary: 'Business development & client coordination staff — no full local engineering team required under centralized delivery.',
      revenueStreams: 'Custom software projects, websites, mobile apps, ERP/CRM implementations, APIs & maintenance retainers.',
      complianceNote:
        'Centralized delivery SLA, territory scope, and commercial terms are confirmed inside the signed Franchise Agreement.',
    },
  },
  {
    id: 'cad-training',
    name: 'CAD Designing & Training',
    isUpcoming: true,
    shortNote: 'Upcoming standalone division for mechanical/civil CAD, 2D/3D drafting & engineering training.',
    referral: {
      commissionNote: 'Under development — commercial referral terms will be published upon official launch.',
      joiningNote: 'Register early interest to receive launch updates.',
      processNote: 'Separate from CADPOINT authorized programmes currently available under Education.',
      typicalBuyer: 'Mechanical/civil firms, architects & engineering colleges',
    },
    authorized: {
      earningNote: 'Under development — authorized partner terms will be shared ahead of launch.',
      setupNote: 'Early-interest registration open for engineering consultants and institutions.',
      supportNote: 'Launch briefings will be sent to registered partners prior to opening.',
      typicalBuyer: 'Engineering design studios, manufacturers & technical institutes',
    },
    franchise: {
      setupRequirements: [
        'Drafting & CAD lab requirements finalized ahead of launch',
        'Licensed CAD software planning',
        'Engineering instructor & counselling profiles',
      ],
      staffingSummary: 'To be confirmed upon official division launch.',
      revenueStreams: 'Future design services & professional engineering training cohorts.',
      complianceNote: 'Under development — use this calculator solely for early planning.',
    },
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    isUpcoming: true,
    shortNote: 'Upcoming standalone AI division for AI bots, AI employees, voice assistants & multi-agent systems.',
    referral: {
      commissionNote: 'Under development — live AI workflow automations are available today under IT & Software.',
      joiningNote: 'Register early interest for standalone AI announcements.',
      processNote: 'Share upcoming enterprise AI enquiries while directing live automation needs to IT & Software.',
      typicalBuyer: 'SMEs, customer support desks & operations teams',
    },
    authorized: {
      earningNote: 'Under development — standalone AI commission schedules will open upon launch.',
      setupNote: 'Consultative partners can already collaborate on live workflow integrations via IT & Software.',
      supportNote: 'Roadmap updates provided ahead of commercial availability.',
      typicalBuyer: 'Operations leaders, real estate, healthcare & B2B service firms',
    },
    franchise: {
      setupRequirements: [
        'Standalone AI franchise specifications finalized prior to launch',
        'Consultation & demo lounge concept',
        'Centralized AI engineering collaboration model',
      ],
      staffingSummary: 'To be confirmed upon official division launch.',
      revenueStreams: 'Future standalone AI bots, voice, reception & enterprise intelligence solutions.',
      complianceNote: 'Under development — standalone AI franchise is not open for signing yet.',
    },
  },
  {
    id: 'iot-robotics',
    name: 'IoT, Embedded & Robotics',
    isUpcoming: true,
    shortNote: 'Upcoming division for connected hardware, sensors, embedded systems & industrial automation.',
    referral: {
      commissionNote: 'Under development — referral terms will be published at launch.',
      joiningNote: 'Register early interest for industrial & hardware opportunities.',
      processNote: 'Keep track of manufacturing, logistics, and smart-device contacts ahead of launch.',
      typicalBuyer: 'Factories, logistics operators & hardware startups',
    },
    authorized: {
      earningNote: 'Under development — authorized terms shared closer to launch.',
      setupNote: 'Early registration available for industrial & embedded consultants.',
      supportNote: 'Technical roadmap briefings prior to commercial rollout.',
      typicalBuyer: 'Industrial plants, smart-device makers & monitoring teams',
    },
    franchise: {
      setupRequirements: [
        'Hardware prototyping & demo zone requirements finalized prior to launch',
        'Safety & lab power planning',
        'Technical coordinator profiles',
      ],
      staffingSummary: 'To be confirmed upon official division launch.',
      revenueStreams: 'Future IoT telemetry, embedded development & industrial automation engagements.',
      complianceNote: 'Under development — use this calculator solely for early planning.',
    },
  },
  {
    id: 'blockchain-web3',
    name: 'Blockchain & Web 3.0',
    isUpcoming: true,
    shortNote: 'Upcoming division for distributed ledgers, smart contracts, DApps & digital identity.',
    referral: {
      commissionNote: 'Under development — commercial referral terms announced at launch.',
      joiningNote: 'Register early interest for future enterprise ledger introductions.',
      processNote: 'Suitable for networks engaging enterprise technology and supply-chain teams.',
      typicalBuyer: 'Enterprises, digital platforms & supply-chain organizations',
    },
    authorized: {
      earningNote: 'Under development — authorized partner structures released at launch.',
      setupNote: 'Early-interest registration open for enterprise consultants.',
      supportNote: 'Priority announcements ahead of official launch.',
      typicalBuyer: 'Enterprise IT leaders & verifiable-record platform builders',
    },
    franchise: {
      setupRequirements: [
        'Enterprise consultation & briefing space finalized at launch',
        'Centralized specialist delivery structure',
      ],
      staffingSummary: 'To be confirmed upon official division launch.',
      revenueStreams: 'Future enterprise blockchain, smart contract & Web 3.0 solutions.',
      complianceNote: 'Under development — use this calculator solely for early planning.',
    },
  },
];

/**
 * Centralized Referral Partner financial & informational configuration.
 * Provisional mathematical defaults for planning only — not officially confirmed rates.
 */
export const referralCalculatorConfig = {
  sectionName: 'Commission & Earnings',
  mainHeading: 'Turn Your Connections Into Earnings.',
  description:
    'Transform your professional network and business connections into earning opportunities by referring potential customers to LAX360.',
  defaultInputs: {
    monthlyReferrals: 10,
    conversionRate: 30,
    avgBusinessValue: 50000,
    commissionRate: 10,
  },
  opportunities: [
    {
      title: 'How the Referral Commission Model Works',
      detail:
        'Introduce genuinely interested contacts from your personal or professional network. Eligible commissions apply when a referred lead converts into a verified, paid engagement.',
    },
    {
      title: 'Flexible Working Opportunities',
      detail:
        'Participate alongside your existing job, consultancy, campus role, or business — with zero office premises, inventory, or full-time operational commitments.',
    },
    {
      title: 'Referral & Lead Registration Process',
      detail:
        'Obtain prospect consent, submit accurate lead details through approved LAX360 channels, and preserve first-valid lead ownership under official policy.',
    },
    {
      title: 'Sales & Technical Support from LAX360',
      detail:
        'LAX360 handles all customer consultations, requirement discovery, official quotations, sales conversion, technical implementation, and end-to-end service delivery.',
    },
    {
      title: 'Eligibility, Calculation & Settlement',
      detail:
        'Commission depends on verified conversion, eligible received payments (excluding GST, refunds, discounts, and third-party expenses), and monthly bank/UPI settlement after approval.',
    },
    {
      title: 'Referral Partner Roles & Responsibilities',
      detail:
        'Focus strictly on ethical, consent-based introductions without issuing quotations, collecting client payments, or making unapproved outcome promises.',
    },
  ],
};

/**
 * Centralized Authorized Partner financial & informational configuration.
 * Provisional mathematical defaults for planning only — not officially confirmed terms.
 */
export const authorizedCalculatorConfig = {
  sectionName: 'Business Investment & Earnings',
  mainHeading: 'Invest in Your Growth. Unlock Your Earning Potential.',
  description:
    'Build your business opportunities with LAX360 through customer acquisition, sales coordination, business development, and professional technology solutions.',
  investmentParticulars: [
    { label: 'Partner registration', amount: 15000, value: '₹15,000' },
    { label: 'Training and onboarding', amount: 10000, value: '₹10,000' },
    { label: 'Marketing and branding setup', amount: 15000, value: '₹15,000' },
    { label: 'Business tools and resources', amount: 10000, value: '₹10,000' },
  ],
  totalEstimatedInvestment: 50000,
  defaultInputs: {
    initialInvestment: 50000,
    monthlySales: 5,
    avgSaleValue: 100000,
    commissionRate: 20,
    monthlyOperatingExpenses: 15000,
  },
  benefits: [
    {
      title: 'Business Development & Sales Opportunities',
      detail:
        'Represent eligible LAX360 technology, education, and digital marketing solutions across regional SMEs, institutions, and enterprise buyers.',
    },
    {
      title: 'Customer Acquisition & Coordination',
      detail:
        'Prospect decision-makers, qualify business requirements, and coordinate discovery calls and product demonstrations alongside LAX360 specialists.',
    },
    {
      title: 'Sales, Technical & Marketing Support',
      detail:
        'Backed by LAX360 pre-sales architects, official quotations, centralized delivery teams, brand kits, and marketing collateral.',
    },
    {
      title: 'Training, Onboarding & Portal Access',
      detail:
        'Structured product orientation, sales playbooks, and Partner Portal access (where enabled) to track registered leads, deals, and monthly payouts.',
    },
  ],
};

/**
 * Configurable Franchise Packages & Provisional Estimates.
 * NOTE: All rupee breakdowns and default ROI inputs below are PROVISIONAL planning
 * estimates and are NOT officially confirmed commercial terms. Update these values
 * when official package pricing is finalized.
 */
export const franchisePackages = [
  {
    id: 'pkg-5l',
    shortLabel: '₹5L',
    amount: 500000,
    formattedAmount: '₹5,00,000',
    tierName: 'Starter Franchise Package',
    summary:
      'Designed for focused territory entry with lean premises and core local operations.',
    packageItems: [
      { label: 'Franchise fee (Provisional)', amount: 150000, value: '₹1,50,000' },
      { label: 'Infrastructure & interior setup (Est.)', amount: 125000, value: '₹1,25,000' },
      { label: 'Technology & equipment (Est.)', amount: 100000, value: '₹1,00,000' },
      { label: 'Software & business tools (Est.)', amount: 40000, value: '₹40,000' },
      { label: 'Branding & launch marketing (Est.)', amount: 50000, value: '₹50,000' },
      { label: 'Training & onboarding (Est.)', amount: 35000, value: '₹35,000' },
      { label: 'LAX360 support & inclusions', amount: 0, value: 'Included' },
    ],
    additionalItems: [
      { label: 'Staffing requirements', value: 'Est. 2–3 local staff' },
      { label: 'Working capital buffer (Suggested)', value: '₹50,000' },
      { label: 'Monthly operating expenses (Est.)', value: '₹95,000 / month' },
      { label: 'Applicable royalty (Provisional)', value: '8% of monthly revenue' },
    ],
    defaultCalculatorInputs: {
      monthlyRevenue: 160000,
      operatingExpenses: 95000,
      royaltyPct: 8,
      additionalCapital: 50000,
    },
  },
  {
    id: 'pkg-10l',
    shortLabel: '₹10L',
    amount: 1000000,
    formattedAmount: '₹10,00,000',
    tierName: 'Professional Franchise Package',
    summary:
      'Balanced commercial establishment format for multi-programme training or regional service delivery.',
    packageItems: [
      { label: 'Franchise fee (Provisional)', amount: 250000, value: '₹2,50,000' },
      { label: 'Infrastructure & interior setup (Est.)', amount: 300000, value: '₹3,00,000' },
      { label: 'Technology & equipment (Est.)', amount: 225000, value: '₹2,25,000' },
      { label: 'Software & business tools (Est.)', amount: 75000, value: '₹75,000' },
      { label: 'Branding & launch marketing (Est.)', amount: 90000, value: '₹90,000' },
      { label: 'Training & onboarding (Est.)', amount: 60000, value: '₹60,000' },
      { label: 'LAX360 support & inclusions', amount: 0, value: 'Included' },
    ],
    additionalItems: [
      { label: 'Staffing requirements', value: 'Est. 4–6 local staff' },
      { label: 'Working capital buffer (Suggested)', value: '₹1,00,000' },
      { label: 'Monthly operating expenses (Est.)', value: '₹1,90,000 / month' },
      { label: 'Applicable royalty (Provisional)', value: '8% of monthly revenue' },
    ],
    defaultCalculatorInputs: {
      monthlyRevenue: 325000,
      operatingExpenses: 190000,
      royaltyPct: 8,
      additionalCapital: 100000,
    },
  },
  {
    id: 'pkg-25l',
    shortLabel: '₹25L',
    amount: 2500000,
    formattedAmount: '₹25,00,000',
    tierName: 'Flagship Franchise Package',
    summary:
      'Comprehensive regional hub format suited for larger centres, multi-division operations, and expanded local capacity.',
    packageItems: [
      { label: 'Franchise fee (Provisional)', amount: 500000, value: '₹5,00,000' },
      { label: 'Infrastructure & interior setup (Est.)', amount: 850000, value: '₹8,50,000' },
      { label: 'Technology & equipment (Est.)', amount: 600000, value: '₹6,00,000' },
      { label: 'Software & business tools (Est.)', amount: 175000, value: '₹1,75,000' },
      { label: 'Branding & launch marketing (Est.)', amount: 225000, value: '₹2,25,000' },
      { label: 'Training & onboarding (Est.)', amount: 150000, value: '₹1,50,000' },
      { label: 'LAX360 support & inclusions', amount: 0, value: 'Included' },
    ],
    additionalItems: [
      { label: 'Staffing requirements', value: 'Est. 8–12 local staff' },
      { label: 'Working capital buffer (Suggested)', value: '₹2,50,000' },
      { label: 'Monthly operating expenses (Est.)', value: '₹4,25,000 / month' },
      { label: 'Applicable royalty (Provisional)', value: '8% of monthly revenue' },
    ],
    defaultCalculatorInputs: {
      monthlyRevenue: 750000,
      operatingExpenses: 425000,
      royaltyPct: 8,
      additionalCapital: 250000,
    },
  },
];

export const serviceRevenueModels = {
  education: {
    formulaLabel: 'Student admissions × Average course fee',
    volumeLabel: 'Monthly Student Admissions',
    volumeMax: 150,
    volumeStep: 1,
    unitLabel: 'Average Course Fee (₹)',
    unitMax: 100000,
    unitStep: 1000,
  },
  'digital-marketing': {
    formulaLabel: 'Number of clients × Average monthly service fee',
    volumeLabel: 'Active Monthly Retainer Clients',
    volumeMax: 80,
    volumeStep: 1,
    unitLabel: 'Average Monthly Service Fee (₹)',
    unitMax: 150000,
    unitStep: 2500,
  },
  'it-software': {
    formulaLabel: 'Number of projects × Average project value',
    volumeLabel: 'Monthly Software / IT Projects',
    volumeMax: 30,
    volumeStep: 1,
    unitLabel: 'Average Project Value (₹)',
    unitMax: 500000,
    unitStep: 10000,
  },
  'cad-training': {
    formulaLabel: 'Trainees / design projects × Average fee or project value',
    volumeLabel: 'Monthly Trainees / Design Projects',
    volumeMax: 100,
    volumeStep: 1,
    unitLabel: 'Average Fee / Project Value (₹)',
    unitMax: 150000,
    unitStep: 2500,
  },
  'artificial-intelligence': {
    formulaLabel: 'Number of projects × Average project value',
    volumeLabel: 'Monthly AI Solution Projects',
    volumeMax: 30,
    volumeStep: 1,
    unitLabel: 'Average Project Value (₹)',
    unitMax: 500000,
    unitStep: 10000,
  },
  'iot-robotics': {
    formulaLabel: 'Number of deployments × Average solution value',
    volumeLabel: 'Monthly IoT / Robotics Deployments',
    volumeMax: 25,
    volumeStep: 1,
    unitLabel: 'Average Solution Value (₹)',
    unitMax: 600000,
    unitStep: 10000,
  },
  'blockchain-web3': {
    formulaLabel: 'Number of engagements × Average project value',
    volumeLabel: 'Monthly Blockchain / Web 3.0 Projects',
    volumeMax: 20,
    volumeStep: 1,
    unitLabel: 'Average Project Value (₹)',
    unitMax: 750000,
    unitStep: 10000,
  },
};

export const getServiceProfile = (id) =>
  serviceCalculatorProfiles.find((s) => s.id === id) || serviceCalculatorProfiles[0];

export const agreementSummaries = {
  referral: {
    moduleName: 'Referral Partner Agreement',
    heading: 'Clear Terms That Protect Every Introduction.',
    description:
      'Every LAX360 Referral Partner relationship is governed by a straightforward written policy covering lead ownership, exclusions, confidentiality, and payout reconciliation.',
    clauses: [
      { title: 'First Valid Lead Ownership', detail: 'The first verified consent-based referral retains ownership. Duplicate or previously registered leads do not qualify.' },
      { title: 'Exclusions & Net Value', detail: 'GST, refunds, discounts, cancelled deals, and separately billed third-party expenses are excluded from commission calculations.' },
      { title: 'No Payment Collection', detail: 'Referral Partners never collect client fees, advances, or deposits — all payments go directly to LAX360 Pvt Ltd.' },
      { title: 'Monthly Settlement', detail: 'Eligible commissions consolidate monthly via bank or UPI transfer after approval with no minimum payout threshold and applicable TDS.' },
    ],
    footnote: 'Final commercial terms, rates, and applicable division rules are confirmed inside your executed Referral Partner Agreement.',
  },
  authorized: {
    moduleName: 'Authorized Partner Agreement',
    heading: 'Structured Governance for Shared Business Growth.',
    description:
      'Authorized Partners operate under a formal agreement that establishes brand-use rights, pre-sales coordination responsibilities, direct billing safety, and dispute resolution.',
    clauses: [
      { title: 'Non-Franchise Role Scope', detail: 'Authorized Partners focus on business development and sales coordination without running an independent delivery centre (except Education Model B classrooms).' },
      { title: 'Direct Billing & Payment Safety', detail: 'All official quotations, contracts, and customer payments flow solely through LAX360 unless prior written authorization is issued.' },
      { title: 'Notice & Termination', detail: 'Either party may terminate upon 15 days’ prior written notice (subject to the signed agreement), with eligible settled balances reconciled per policy.' },
      { title: 'Jurisdiction & Brand Ethics', detail: 'No misleading guarantees or unapproved accreditation claims. Legal disputes fall under competent courts in Chennai, Tamil Nadu.' },
    ],
    footnote: 'Exact commission schedules and division-specific clauses are provided directly upon consultation and verification.',
  },
  franchise: {
    moduleName: 'Franchise Agreement',
    heading: 'A Formal Framework for Long-Term Ownership.',
    description:
      'Every LAX360 Franchise operates under an executed Franchise Agreement defining your agreed territory, approved service divisions, brand standards, training, and ongoing collaboration.',
    clauses: [
      { title: 'Agreed Territory & Scope', detail: 'Establishes the geographic territory, approved service division(s), and local operating responsibilities clearly in writing.' },
      { title: 'Brand & Quality Standards', detail: 'Governs approved signage, visual identity, workspace quality, safety compliance (for Education), and ethical customer communication.' },
      { title: 'Commercial & Fee Terms', detail: 'Defines franchise fees, recurring fees or royalty (where applicable), renewal terms, and centralized IT delivery SLA where relevant.' },
      { title: 'No Guaranteed Earnings', detail: 'Local business revenue depends on execution, market demand, and operating discipline; earnings, admissions, and campaign outcomes are not guaranteed.' },
    ],
    footnote: 'Review full draft terms during your formal consultation prior to signing any agreement or making any financial commitment.',
  },
};
