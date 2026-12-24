import { assetRegistry } from './assetRegistry';

export const officialCommissionRules = [
  {
    title: 'First Valid Lead Ownership',
    detail: 'The first valid lead submitted and verified keeps its ownership under approved rules. Duplicate or previously registered leads may not qualify, and self-referrals are excluded unless expressly approved.',
  },
  {
    title: 'Deal-Based Commission & Exclusions',
    detail: 'Rates depend on the approved product, service, deal, and partner agreement. GST, refunds, cancelled transactions, discounts, and separately charged third-party expenses are excluded unless agreed otherwise in writing.',
  },
  {
    title: 'Instalments & Third-Party SaaS',
    detail: 'For milestone or instalment payments on LAX360 offerings, commission counts in proportion to payments received. Third-party SaaS earnings depend strictly on the vendor’s verified commission and arrangement.',
  },
  {
    title: 'Monthly Settlement · No Minimum Payout',
    detail: 'Eligible commission is consolidated and settled monthly by bank or UPI transfer after LAX360 management approval, with applicable TDS and statutory deductions. There is no minimum payout threshold.',
  },
  {
    title: 'Early Full-Balance Withdrawal',
    detail: 'Partners may request early withdrawal of their entire available eligible balance; partial payouts are not made. (Education referral policy proposes settlement within 15 working days of monthly reconciliation, subject to final agreement.)',
  },
  {
    title: 'Refund Adjustments & Disputes',
    detail: 'Commission is adjusted when a customer receives a refund. Disputed amounts are placed on hold; if a dispute arises after approval but prior to payout, settlement is cancelled and recalculated.',
  },
];

export const partnershipModels = {
  authorized: {
    id: 'authorized',
    slug: 'authorized',
    to: '/partners/authorized',
    themeKey: 'authorized',
    label: 'LAX360 AUTHORIZED PARTNER PROGRAM',
    shortTitle: 'Authorized Partner',
    headline: 'Build Your Business. Grow with LAX360.',
    overviewHeading: 'Your Business. Our Technology. Shared Growth.',
    shortDescription:
      'Support business development, lead generation, customer communication, and sales coordination alongside LAX360 teams — without running an independent delivery centre.',
    heroDescription:
      'Authorized Partners help LAX360 with business development, lead generation, customer communication, and sales coordination across eligible IT, Education, and Digital Marketing services. Commission depends on the approved product, service, deal, and partner agreement.',
    overviewBody: [
      'The LAX360 Authorized Partner Program is designed for entrepreneurs, professionals, business owners, institutes, and organizations seeking to develop business opportunities across multiple industries.',
      'Authorized Partners are not franchise owners and do not operate an independent delivery centre (except Education Authorized Training Partners delivering approved classes in-house).',
      'Official lax360.in overview pages state registration is free under the approved partner model; final commercial terms, commission rates, and any division-specific policy conditions are confirmed in your signed Partner Agreement.',
    ],
    ctaPrimary: { label: 'Become an Authorized Partner', to: '/apply?model=authorized' },
    ctaSecondary: { label: 'Explore Opportunities', to: '/opportunities?model=authorized' },
    ctaTertiary: { label: 'Book Consultation', to: '/consultation?model=authorized' },
    image: assetRegistry.authorizedPartner,
    availability: '',
    whyJoin: [
      {
        title: 'Multi-Division Portfolio',
        description:
          'Represent eligible offerings across Software & IT, Education & Training, Digital Marketing, and available AI Workflow Automations under one structured ecosystem.',
      },
      {
        title: 'Sales & Pre-Sales Collaboration',
        description:
          'Coordinate customer discovery calls, demo requests, and proposal alignment alongside LAX360 solution specialists.',
      },
      {
        title: 'Centralized Technical Delivery',
        description:
          'Focus on client relationships and opportunity development while LAX360 handles technical delivery, quality assurance, and official contracting.',
      },
      {
        title: 'Transparent Policy Rules',
        description:
          'First valid lead ownership, monthly consolidation, no minimum payout, and clearly defined exclusions protect partner fairness.',
      },
    ],
    subModels: [
      { code: 'Model A', name: 'Academic Institutional Partnership', audience: 'Schools, colleges, universities & polytechnic institutions' },
      { code: 'Model B', name: 'Authorized Training Partner', audience: 'Existing training institutes & educational centres' },
      { code: 'Model C', name: 'Corporate Training Partner', audience: 'Companies & professional organizations' },
      { code: 'Model D', name: 'Technology & Industry Partner', audience: 'Software companies, tech providers & industry professionals' },
      { code: 'Model E', name: 'Authorized Education Business Partner', audience: 'Eligible organizations promoting education programmes & admissions' },
    ],
    partnerResponsibilities: [
      'Identify prospective businesses, institutions, and organizations requiring eligible solutions.',
      'Register valid leads early to establish first valid lead ownership under approved rules.',
      'Promote approved LAX360 products and services using official brand & marketing kits.',
      'Coordinate introductions, demos, follow-ups, and active sales communication.',
      'Never collect project advances, milestone payments, or customer fees into personal or unauthorized accounts without prior written company authorization.',
    ],
    lax360Responsibilities: [
      'Technical discovery, architecture review, solution scoping, and product demonstrations.',
      'Official quotation preparation, special pricing approval, and commercial contracting.',
      'Direct payment collection, verification, billing, and statutory invoicing.',
      'End-to-end project execution, delivery quality, and technical support.',
      'Marketing kit enablement, product orientation, and approved monthly commission settlement.',
    ],
    noticeBanner:
      'Important Governance Rule (lax360.in): Authorized Partners shall NOT collect project advances, milestone payments, service fees, or any other customer payments on behalf of LAX360 unless prior written authorization is provided. Either party may terminate on 15 days’ prior written notice (subject to final agreement); disputes fall under competent courts in Chennai, Tamil Nadu.',
    targetCustomers: [
      'Small & Medium Enterprises (SMEs)',
      'Growing Startups & Founders',
      'Manufacturing, Clinics & Hospitals',
      'Retail, Trading & Distribution Firms',
      'Schools, Colleges & Universities',
      'Corporate L&D & Enterprise Teams',
    ],
    benefits: [
      'Business consultation, onboarding guidance, and product/service knowledge briefings.',
      'Marketing & branding kit (logo files, brochures, posters, social/WhatsApp creatives, ID & certificate templates).',
      'Coordinated technical discovery and demo support for qualified leads.',
      'Portal access (where available / subject to system readiness) for leads, demos & payouts.',
      'First valid lead ownership and monthly bank/UPI settlement with no minimum payout.',
      'Zero office/premises mandate (except Education Training Partners operating approved classrooms).',
    ],
    investmentNote:
      'Registration is listed as free on official lax360.in overview and IT Authorized Partner pages. Exact commission percentages, settlement schedules, and commercial terms are never published publicly — they depend on the approved product, service, deal, and signed Partner Agreement.',
    workflow: [
      { step: '01', title: 'Identify Opportunity', detail: 'Spot businesses or institutions with active IT, education, digital marketing, or automation needs.' },
      { step: '02', title: 'Register Valid Lead', detail: 'Submit lead details through approved channels to preserve first valid lead ownership.' },
      { step: '03', title: 'Joint Discovery & Demo', detail: 'Coordinate discovery discussions and demos with LAX360 technical specialists.' },
      { step: '04', title: 'Official Proposal', detail: 'LAX360 prepares approved scope, commercial quotation, and contractual terms.' },
      { step: '05', title: 'Execution & Billing', detail: 'LAX360 handles direct payment collection, contracting, and complete service delivery.' },
      { step: '06', title: 'Monthly Settlement', detail: 'Eligible commission is consolidated and paid monthly via bank/UPI after approval (no minimum payout).' },
    ],
    portalFeatures: [
      'IT Authorized Portal (subject to system readiness): Dashboard & Lead registration',
      'Customer workspace & Follow-up workspace',
      'Demo, meeting, quotation & special pricing requests',
      'Proposed deals, Product & service catalogue',
      'Earnings, payout history, reports & support',
      'Education CRM (where enabled): Enquiry, Batch, Attendance, Fee & Certification tracking',
    ],
    eligibility: [
      'Entrepreneurs, consultants, independent sales leaders, agencies, institutes, or registered businesses.',
      'Ability to engage decision-makers professionally and ethically without false representations.',
      'Strict adherence to brand standards and no-unauthorized-payment-collection rules.',
      'Agreement to formal verification and executed LAX360 Authorized Partner Agreement.',
    ],
    supportItems: [
      'Product & Service Knowledge Briefings',
      'Technical Pre-Sales & Demo Coordination',
      'Approved Branding Kit (Logos, Brochures, Creatives, IDs)',
      'Sales Coordination Guidance',
      'Faculty/Staff Orientation (Education Division)',
      'Portal Access (where available) & Support Desk',
    ],
  },

  referral: {
    id: 'referral',
    slug: 'referral',
    to: '/partners/referral',
    themeKey: 'referral',
    label: 'LAX360 REFERRAL PARTNER PROGRAM',
    shortTitle: 'Referral Partner',
    headline: 'Connect. Refer. Earn.',
    overviewHeading: 'Your Network. Our Expertise. Your Earnings.',
    shortDescription:
      'Introduce potential customers to LAX360. LAX360 handles qualification, follow-up, quotations, and delivery — eligible commission applies when approved referral conditions are met.',
    heroDescription:
      'Referral Partners introduce potential customers to LAX360 across IT & Software, Education & Training, and Digital Marketing. There is no centre to operate; LAX360 handles qualification, follow-up, quotations, and delivery.',
    overviewBody: [
      'The LAX360 Referral Partner Program enables individuals, freelancers, working professionals, consultants, educators, student ambassadors, and businesses to connect genuinely interested prospects with LAX360.',
      'LAX360 manages all customer consultations, qualification, follow-ups, technical discussions, quotations, and service delivery.',
      'Note on fees (from lax360.in): General and IT Referral Partner pages state registration is free with no joining fee; however, the Education Referral Partner FAQ cautions not to assume the programme is free until confirmed in the approved partnership policy.',
    ],
    ctaPrimary: { label: 'Become a Referral Partner', to: '/apply?model=referral' },
    ctaSecondary: { label: 'Explore Opportunities', to: '/opportunities?model=referral' },
    ctaTertiary: { label: 'Book Consultation', to: '/consultation?model=referral' },
    image: assetRegistry.referralPartner,
    availability: '',
    whyJoin: [
      {
        title: 'No Centre or Sales Ops Required',
        description:
          'Simply introduce a genuinely interested prospect. No office premises, technical scoping, proposal writing, or project delivery management.',
      },
      {
        title: 'Flexible Participation',
        description:
          'Participate alongside your existing job, freelance practice, campus role, consultancy, or business network.',
      },
      {
        title: 'Transparent Settlement Rules',
        description:
          'First valid lead ownership, monthly consolidation, bank/UPI payout after approval, and zero minimum payout threshold.',
      },
      {
        title: 'Wide Service Applicability',
        description:
          'Refer contacts needing websites, custom software, ERP/CRM, billing apps, AI workflow automation, digital marketing, or 53 IT certification courses.',
      },
    ],
    whoCanJoin: [
      'Individual Referral Partner',
      'College Referral Partner (Institutional)',
      'Education Consultant Partner (Professional)',
      'Business Referral Partner',
      'Student Ambassador (Campus Network)',
      'Freelancers & Working Professionals',
    ],
    subModels: [
      { code: 'Model 1', name: 'Individual Referral Partner', audience: 'Individuals & working professionals' },
      { code: 'Model 2', name: 'College Referral Partner', audience: 'Institutional campus representatives' },
      { code: 'Model 3', name: 'Education Consultant Partner', audience: 'Career & academic consultants' },
      { code: 'Model 4', name: 'Business Referral Partner', audience: 'Registered companies & agencies' },
      { code: 'Model 5', name: 'Student Ambassador', audience: 'Active campus network connectors' },
    ],
    partnerResponsibilities: [
      'Identify contacts who genuinely require eligible LAX360 products, services, or training.',
      'Obtain prospect consent before sharing contact details.',
      'Register the referral accurately through approved channels or the Partner Portal.',
      'Avoid duplicate, previously registered, or unapproved self-referral submissions.',
    ],
    lax360Responsibilities: [
      'All lead qualification, customer consultations, follow-ups, and requirement gathering.',
      'Internal sales documentation, technical scoping, quotations, and contracting.',
      'Payment verification, invoicing, and end-to-end service delivery.',
      'Status updates, monthly commission reconciliation, and approved bank/UPI payout.',
    ],
    noticeBanner:
      'Referral Partners do not manage quotations, customer payments, technical execution, or confidential project data. No guaranteed income, admission, or placement is promised. Registration fee applicability for Education Referral Partners is confirmed per official policy.',
    targetCustomers: [
      'Founders needing websites, apps, or SaaS platforms',
      'Clinics, hospitals, retailers & factories needing billing/ERP/CRM',
      'Teams exploring WhatsApp/email/CRM AI workflow automation',
      'Students, colleges & professionals seeking certifications or internships',
      'Brands requiring SEO, social media, Google/Meta ads, or branding',
    ],
    benefits: [
      'Simple, lightweight referral introduction workflow.',
      'Zero delivery, quotation, or office-space obligation.',
      'First valid lead ownership & verification fairness.',
      'Monthly settlement via bank/UPI with no minimum payout amount.',
      'Suggested 9-stage status lifecycle in Education referrals (New Enquiry through Cancelled/Rejected).',
    ],
    investmentNote:
      'General & IT Referral Partner pages on lax360.in state registration is free with no joining fee; Education Referral Partner FAQ explicitly advises confirming fee applicability in the approved policy. No commission percentages or guaranteed earnings are published publicly.',
    workflow: [
      { step: '01', title: 'Identify Customer', detail: 'Spot a genuine need in your personal, campus, or professional network.' },
      { step: '02', title: 'Register Referral', detail: 'Submit the referral accurately through approved channels with consent.' },
      { step: '03', title: 'Verification & Follow-up', detail: 'LAX360 verifies ownership and handles qualification, scoping, and quotations.' },
      { step: '04', title: 'Track Progress', detail: 'Follow progress through portal tracking (where available / subject to readiness).' },
      { step: '05', title: 'Eligible Conversion', detail: 'Eligible commission applies after verified client conversion & payment receipt.' },
      { step: '06', title: 'Monthly Payout', detail: 'Consolidated monthly bank/UPI transfer after approval (no minimum payout).' },
    ],
    portalFeatures: [
      'Existing Partner Portal entry (partnerportal.lax360.in)',
      'IT Referral Portal (subject to system readiness): Dashboard, Lead submission & tracking',
      'Commission and payout history, Reports & notifications, Profile & support',
      'Education Referral tracking (9 suggested statuses from New Enquiry to Cancelled / Rejected)',
    ],
    eligibility: [
      'Individuals (18+), students (Student Ambassador track), freelancers, consultants, colleges, or businesses.',
      'Commitment to ethical, consent-based introductions with accurate lead details.',
      'No self-referrals unless expressly approved by LAX360.',
      'Acceptance of official LAX360 Referral Partner policy and terms.',
    ],
    supportItems: [
      'Clear Referral Playbook & Division Guides',
      'Official Branding & Sharing Creatives (approved kit)',
      'Partner Portal Onboarding Guidance',
      'Monthly Reconciliation & Support Coordination',
    ],
  },

  franchise: {
    id: 'franchise',
    slug: 'franchise',
    to: '/franchise',
    themeKey: 'franchise',
    label: 'LAX360 FRANCHISE PROGRAM',
    shortTitle: 'Franchise',
    headline: 'Own Your Business. Build Your Future. Grow with LAX360.',
    overviewHeading: 'Your Entrepreneurial Vision. Our Business Ecosystem.',
    shortDescription:
      'A formal agreement to set up and run an approved LAX360 business in an agreed territory with your own premises, team, and investment, following LAX360 standards.',
    heroDescription:
      'Set up and operate an approved local LAX360 business across Education & Skill Development, Digital Marketing, or IT & Software Solutions. Commercial details and package inclusions are shared directly during consultation.',
    overviewBody: [
      'A LAX360 franchise is a formal agreement enabling entrepreneurs, investors, and organizations to establish and operate an approved LAX360 business in an agreed territory following corporate brand and operational standards.',
      'Earnings come from local business operations and are not guaranteed. Commissions are not applicable under the franchise model.',
      'Official franchise investment details, fees, and commercial terms are available upon consultation and subject to the approved executed Franchise Agreement.',
    ],
    ctaPrimary: { label: 'Explore Franchise Opportunities', to: '/opportunities?model=franchise' },
    ctaSecondary: { label: 'Book Franchise Consultation', to: '/consultation?model=franchise' },
    ctaTertiary: { label: 'Apply for Franchise', to: '/apply?model=franchise' },
    image: assetRegistry.franchiseCenter,
    availability: '',
    whyJoin: [
      {
        title: 'Three Core Franchise Divisions',
        description:
          'Franchise opportunities across Education & Skill Development, Digital Marketing, and IT & Software Solutions.',
      },
      {
        title: 'Centralized IT Delivery Option',
        description:
          'Under the IT & Software franchise model, a full local development team is NOT required under centralized LAX360 delivery.',
      },
      {
        title: 'Structured Branding & Support Kit',
        description:
          'Approved signage standards, logo files, brochures, social creatives, onboarding, and (for Education) faculty training & 24-document kit.',
      },
      {
        title: 'Long-Term Territory Presence',
        description:
          'Built for serious business owners ready to invest in local premises, staffing, and community trust.',
      },
    ],
    educationPackages: [
      {
        name: 'Basic Franchise',
        subtitle: 'Starter Centre',
        note: 'Pricing & package inclusions discussed upon consultation (not published on lax360.in).',
      },
      {
        name: 'Standard Franchise',
        subtitle: 'Professional Centre',
        note: 'Pricing & package inclusions discussed upon consultation (not published on lax360.in).',
      },
      {
        name: 'Premium Franchise',
        subtitle: 'Advanced Training Centre',
        note: 'Pricing & package inclusions discussed upon consultation (not published on lax360.in).',
      },
    ],
    divisionSpecs: [
      {
        division: 'Education & Skill Development',
        premises: 'Reception, dedicated classrooms, computer lab, Smart TV/projector, student desks, faculty room, approved signage, fire & electrical safety, licensed software.',
        staffing: 'Qualified faculty and admission/counselling staff.',
        note: 'Must NOT represent LAX360 Education as a government or university authority unless separately and formally accredited. Placement assistance does not guarantee employment.',
      },
      {
        division: 'Digital Marketing',
        premises: 'Small office, computers, reliable internet, marketing/ad/analytics subscriptions, secure client data storage, approved signage.',
        staffing: 'Manager, specialists, designer/content creator, and client coordinator.',
        note: 'Results are never guaranteed and franchisees may NOT promise guaranteed campaign results to clients.',
      },
      {
        division: 'IT & Software Solutions',
        premises: 'Professional office, reception/meeting area, computers, internet, demo display, approved signage, security measures.',
        staffing: 'Business development & coordination staff. A full local development team is NOT required under the proposed centralized delivery model.',
        note: 'Commercial terms and centralized delivery SLA are confirmed in the executed Franchise Agreement.',
      },
    ],
    conceptSpaces: [
      {
        title: 'Modern Business Centre',
        note: 'Client-facing reception & consultation environment',
        description: 'Client-facing reception and executive identity designed to inspire institutional and SME trust.',
      },
      {
        title: 'Technology Workspace',
        note: 'Demos & solution discovery zone',
        description: 'Collaborative area tailored for solution demos, requirements workshops, and partner coordination.',
      },
      {
        title: 'Education & Training Centre',
        note: 'Classrooms & practical lab setup',
        description: 'Structured classrooms and practical computer lab for approved certification and internship programmes.',
      },
      {
        title: 'Customer Consultation Space',
        note: 'Private advisory lounge',
        description: 'Dedicated private lounge for discovery discussions, project alignment, and business consultations.',
      },
    ],
    partnerResponsibilities: [
      'Secure and manage approved local premises, infrastructure, utilities, and statutory safety compliance.',
      'Hire and coordinate local team members aligned with division-specific staffing guidelines.',
      'Operate daily centre management, local outreach, and customer relationships per LAX360 standards.',
      'Respect strict claim boundaries — no guaranteed campaign results, placements, or unapproved accreditations.',
    ],
    lax360Responsibilities: [
      'Brand standards, approved signage guidelines, and structured onboarding kit.',
      'Training, staff/faculty orientation (Education), and business guidance.',
      'Centralized engineering/delivery collaboration for IT & Software solutions.',
      'Approved digital marketing templates and ecosystem resource access.',
    ],
    noticeBanner:
      'Official Commercial Disclosure: Franchise investment details, fees, and territory availability are discussed directly during consultation and confirmed in the executed Franchise Agreement. No unverified fees, royalties, or guaranteed income/profit/admission/placement claims are published online.',
    targetCustomers: [
      'Regional SMEs & Mid-Market Organizations',
      'Educational Institutions, Schools & Colleges',
      'Local Entrepreneurs, Clinics & Retail Chains',
      'Corporate Teams Seeking Digital Transformation',
      'Students & Career Aspirants (Education Franchise)',
    ],
    benefits: [
      'Formal framework spanning Education, Digital Marketing, and IT & Software.',
      'Centralized delivery option for IT & Software franchises (no full local dev team needed).',
      'Proposed onboarding, branding kit, and faculty/staff training guidance.',
      'Access to Education CRM / portal tools where available and ready.',
      'Consultation on territory feasibility and workspace planning.',
    ],
    investmentNote:
      'Franchise investment details are available upon consultation. Commercial terms will be discussed during the franchise evaluation process, and final terms are subject to the approved executed Franchise Agreement. Use the scenario explorer below strictly with your own planning assumptions.',
    infrastructureRequirements: [
      { label: 'Education Centre', status: 'Division Spec (lax360.in)', detail: 'Reception, classrooms, computer lab, Smart TV/projector, faculty room, safety compliance, licensed software.' },
      { label: 'Digital Marketing Office', status: 'Division Spec (lax360.in)', detail: 'Small office, workstations, internet, analytics/ad tools, secure client data storage, signage.' },
      { label: 'IT & Software Office', status: 'Division Spec (lax360.in)', detail: 'Professional office, meeting/demo area, internet, signage, BD & coordination staff (centralized dev delivery).' },
      { label: 'Territory & Fees', status: 'Evaluated Case-by-Case', detail: 'Agreed territory and commercial terms are finalised exclusively inside the executed Franchise Agreement.' },
    ],
    workflow: [
      { step: '01', title: 'Explore Divisions', detail: 'Evaluate Education, Digital Marketing, or IT & Software Solutions.' },
      { step: '02', title: 'Submit Application', detail: 'Share proposed territory, profile, and business readiness (6-step enquiry).' },
      { step: '03', title: 'Business Consultation', detail: 'Review local market potential, investment comfort, and commercial framework.' },
      { step: '04', title: 'Verification & Review', detail: 'Mutual assessment of eligibility, premises plan, and statutory compliance.' },
      { step: '05', title: 'Agreement Review', detail: 'Review formal Franchise Agreement terms issued upon approval.' },
      { step: '06', title: 'Onboarding & Launch', detail: 'Guided workspace readiness, branding kit, training, and approved launch.' },
    ],
    portalFeatures: [
      'Education CRM (where enabled & ready): Enquiry, Batch, Internship, Attendance, Fee & Certification tracking.',
      'Franchise management modules are NOT assumed to be live in the current Partner Portal.',
      'Dedicated franchise tooling updates will be announced following official launch.',
    ],
    eligibility: [
      'Aspiring entrepreneurs, investors, educators, agency founders, or established organizations.',
      'Readiness to invest in approved local premises, staffing, and day-to-day operations.',
      'Alignment with statutory, electrical/fire safety (Education), and brand standards.',
      'Commitment to honest customer communication without guaranteed-outcome claims.',
    ],
    supportItems: [
      'Approved Brand, Signage & Marketing Kit',
      'Initial Onboarding & Operations Guidance',
      'Staff & Faculty Training (Education Division)',
      'Centralized Technical Delivery Collaboration (IT Division)',
      'Placement Assistance Guidance (non-guaranteed, Education)',
      'Portal / CRM Readiness Support (where available)',
    ],
  },
};

export const partnershipModelList = [
  partnershipModels.authorized,
  partnershipModels.referral,
  partnershipModels.franchise,
];

/**
 * Official 8-step onboarding flow from https://lax360.in/partner-with-us
 */
export const onboardingJourney = [
  { step: 1, title: 'Explore Partnership Models', description: 'Compare Authorized Partner, Referral Partner, and Franchise pathways.' },
  { step: 2, title: 'Select a Business Division', description: 'Choose Education, Digital Marketing, IT & Software, or multiple divisions.' },
  { step: 3, title: 'Submit Your Application', description: 'Complete the structured 6-step enquiry (submitting does not make you a partner).' },
  { step: 4, title: 'Attend a Business Consultation', description: 'Discuss scope, commercial terms, territory, and readiness with LAX360.' },
  { step: 5, title: 'Complete Verification', description: 'Verify eligibility, business profile, and compliance details.' },
  { step: 6, title: 'Review the Agreement', description: 'Examine binding commercial, commission, and governance terms.' },
  { step: 7, title: 'Receive Approval', description: 'Formal sign-off and authorization by LAX360 Pvt Ltd management.' },
  { step: 8, title: 'Begin Onboarding', description: 'Access branding kits, orientation, and applicable portal tools.' },
];

export const whoCanJoinCategories = [
  'Individuals',
  'Student Ambassadors',
  'Freelancers',
  'Working Professionals',
  'Entrepreneurs',
  'Education Consultants',
  'Business Owners',
  'IT Companies',
  'Marketing Agencies',
  'Schools, Colleges & Universities',
  'Training Institutes',
  'Franchise Aspirants',
];

export const ecosystemPillars = [
  {
    title: 'Multiple Business Opportunities',
    description: 'Active IT & Software, Education (53 courses), Digital Marketing, and live AI Workflow Automations.',
  },
  {
    title: 'Flexible Partnership Models',
    description: 'Choose Referral Partner, Authorized Partner, or Franchise evaluation based on ambition and capacity.',
  },
  {
    title: 'Centralized Technology Expertise',
    description: 'Leverage LAX360 engineering across web, mobile, ERP/CRM, billing, and headless SaaS — no local dev team needed.',
  },
  {
    title: 'Verified Product Suite',
    description: 'Pair own software (Business CRM, HR, Clinic/Hospital, Billing & POS, Inventory ERP) with custom delivery.',
  },
  {
    title: 'First Valid Lead Ownership',
    description: 'Clear ownership and lead verification policies protect every partner’s legitimate outreach.',
  },
  {
    title: 'No Minimum Payout Threshold',
    description: 'Eligible commissions consolidate monthly via bank/UPI transfer after approval, with early full-balance withdrawal.',
  },
  {
    title: 'Approved Branding & Sales Kits',
    description: 'Logo files, brochures, posters, social/WhatsApp creatives, ID & certificate templates (where applicable).',
  },
  {
    title: 'Strict Payment Safety Rules',
    description: 'Direct company payment collection protects customer trust and partner liability boundaries.',
  },
  {
    title: 'Multi-City Presence',
    description: 'Official branch footprint across Salem, Bangalore, and Mumbai supporting ecosystem credibility.',
  },
  {
    title: 'Honest Disclaimers',
    description: 'Zero fabricated guarantees — no unverified income, profit, admission, placement, or accreditation claims.',
  },
];
