import { assetRegistry } from './assetRegistry';

/**
 * Single Source of Truth — EXACT 7 Main Service Categories
 * matching the `Partner With Us` dropdown menus on https://lax360.in/
 * (Referral Partner, Authorized Partner, and Franchise).
 *
 * Exact order & official availability status:
 * 1. Education                  — Active
 * 2. Digital Marketing          — Active
 * 3. IT & Software              — Active
 * 4. CAD Designing & Training   — Under Development
 * 5. Artificial Intelligence    — Under Development
 * 6. IoT, Embedded & Robotics   — Under Development
 * 7. Blockchain & Web 3.0       — Under Development
 */
export const officialServices = [
  {
    order: 1,
    id: 'education',
    slug: 'education-training',
    name: 'Education',
    status: 'Available',
    isUpcoming: false,
    accentHex: '#4FA886',
    darkAccentHex: '#7CE0B9',
    surfaceClass: 'bg-emerald-950',
    image: assetRegistry.educationTraining,
    divisionPath: '/opportunities/education-training',
    highlights: [
      '53 Certification Courses Across 11 Categories',
      '15-Day, 30-Day & Long-Term Internships',
      'Academic Projects, Workshops & FDPs',
      'College, Corporate & CADPOINT Programmes',
    ],
    home: {
      summary:
        'Career-focused certification courses, practical internships, academic projects, workshops, and institutional or corporate training programmes.',
      ctaLabel: 'Explore Education',
      to: '/opportunities/education-training',
    },
    referral: {
      tagline: 'Five Referral Tracks · Including Student Ambassador',
      summary:
        'Introduce students, fresh graduates, working professionals, colleges, and corporate L&D teams seeking certification courses, internships, or workshops. LAX360 handles counselling, batch placement, fees, and delivery.',
      keyPoints: [
        'Individual, College, Consultant, Business & Student Ambassador tracks',
        'No teaching, batch coordination, or fee collection required',
        'Consent-based referral submission with policy-governed reconciliation',
      ],
      audience: 'Students, colleges, educators, alumni & corporate L&D contacts',
      ctaLabel: 'Explore Education Referral',
      to: '/partners/referral/education-training',
    },
    authorized: {
      tagline: 'Models A–E · Institutional & Training Collaboration',
      summary:
        'Partner formally across five authorized tracks — Academic Institutional, Authorized Training, Corporate Training, Technology & Industry, or Education Business Partner — to coordinate campus MOUs, cohorts, and institutional training.',
      keyPoints: [
        'Five dedicated tracks tailored to colleges, institutes & corporate teams',
        'Access approved syllabi, faculty orientation & campaign collateral',
        'No implied government, university, or statutory accreditation claims',
      ],
      audience: 'Colleges, training institutes, corporate trainers & education organizations',
      ctaLabel: 'Explore Education Authorized',
      to: '/partners/authorized/education-training',
    },
    franchise: {
      tagline: 'Three Unpriced Tiers · Basic, Standard & Premium',
      summary:
        'Establish an approved local LAX360 Education & Skill Development Centre delivering certification courses, internships, academic projects, and workshops inside an agreed territory with academic and branding support.',
      keyPoints: [
        'Dedicated reception, classrooms, computer lab & faculty setup',
        'Three format concepts finalised privately during consultation',
        'Curriculum across 53 courses, orientation & operational playbooks',
      ],
      audience: 'Educators, institute owners & investors building a training centre',
      ctaLabel: 'Explore Education Franchise',
      to: '/franchise/education-training',
    },
  },
  {
    order: 2,
    id: 'digital-marketing',
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    status: 'Available',
    isUpcoming: false,
    accentHex: '#D87A4A',
    darkAccentHex: '#F39E72',
    surfaceClass: 'bg-burgundy-950',
    image: assetRegistry.digitalMarketing,
    divisionPath: '/opportunities/digital-marketing',
    highlights: [
      'Social Media Management & Community Engagement',
      'SEO, Local SEO & Directory / Review Management',
      'Creatives, Graphic Design, Video & Reels',
      'Paid Ads (Meta, Google, LinkedIn, Snapchat)',
    ],
    home: {
      summary:
        'End-to-end brand visibility covering social media management, SEO, local search, creative production, content publishing, and multi-channel paid advertising.',
      ctaLabel: 'Explore Digital Marketing',
      to: '/opportunities/digital-marketing',
    },
    referral: {
      tagline: 'Introduce Brands Ready for Online Growth',
      summary:
        'Connect clinics, retail showrooms, coaching centres, real estate firms, and growing brands that need stronger search visibility, consistent social media, reels, or paid campaigns. LAX360 handles audits, creative execution, and reporting.',
      keyPoints: [
        'Ideal for photographers, designers, printers & business connectors',
        'Zero campaign execution, ad buying, or design work needed',
        'Ad spend and GST excluded from commission base per policy',
      ],
      audience: 'Retail brands, clinics, colleges, real estate & hospitality firms',
      ctaLabel: 'Explore Digital Marketing Referral',
      to: '/partners/referral/digital-marketing',
    },
    authorized: {
      tagline: 'Client Growth Advisory & Retainer Coordination',
      summary:
        'Build ongoing client relationships as a growth advisor while LAX360’s SEO, creative, video, and paid-media specialists execute campaigns. Pair digital visibility naturally with website and workflow automation needs.',
      keyPoints: [
        'No agency office, designers, or ad-tool subscriptions required',
        'Joint discovery audits and official proposals issued by LAX360',
        'Ethical reporting standards with no guaranteed-ranking claims',
      ],
      audience: 'Sales consultants, brand advisors, web freelancers & agencies',
      ctaLabel: 'Explore Digital Marketing Authorized',
      to: '/partners/authorized/digital-marketing',
    },
    franchise: {
      tagline: 'Local Agency Office & Brand Growth Hub',
      summary:
        'Establish a branded local LAX360 Digital Marketing office delivering social media, SEO, creative production, and paid campaigns for regional businesses with approved brand guidelines and operational SOPs.',
      keyPoints: [
        'Lean office setup with creative desk & secure client data storage',
        'Core team covers management, design/content & client coordination',
        'Cross-division collaboration for client web, software & automation needs',
      ],
      audience: 'Marketing leaders, agency founders & regional entrepreneurs',
      ctaLabel: 'Explore Digital Marketing Franchise',
      to: '/franchise/digital-marketing',
    },
  },
  {
    order: 3,
    id: 'it-software',
    slug: 'software-it',
    name: 'IT & Software',
    status: 'Available',
    isUpcoming: false,
    accentHex: '#4F8FE0',
    darkAccentHex: '#84B7F8',
    surfaceClass: 'bg-[#07152E]',
    image: assetRegistry.softwareIt,
    divisionPath: '/opportunities/software-it',
    highlights: [
      'Custom Software, Web & Mobile App Development',
      '10 Website Types & E-commerce Platforms',
      'ERP, CRM, Headless SaaS & API Solutions',
      'Live AI Workflow Automations & Integrations',
    ],
    home: {
      summary:
        'Comprehensive technology services spanning custom software, websites, mobile applications, enterprise solutions, ERP/CRM systems, APIs, and live workflow integrations.',
      ctaLabel: 'Explore IT & Software',
      to: '/opportunities/software-it',
    },
    referral: {
      tagline: 'Connect Businesses Seeking Technology Modernization',
      summary:
        'Introduce founders, clinics, retailers, factories, and operations teams who need websites, mobile apps, custom software, or workflow integrations. LAX360 conducts all technical discovery, quotations, and engineering delivery.',
      keyPoints: [
        'Zero coding or technical scoping knowledge required',
        'First valid verified lead ownership protection under official policy',
        'Monthly bank/UPI consolidation with no minimum payout threshold',
      ],
      audience: 'SMEs, healthcare clinics, manufacturers, retailers & startups',
      ctaLabel: 'Explore IT & Software Referral',
      to: '/partners/referral/software-it',
    },
    authorized: {
      tagline: 'B2B Technology Sales · Centralized Engineering',
      summary:
        'Develop high-value B2B technology relationships without hiring a local engineering team. Prospect regional businesses, coordinate solution demos, and collaborate with LAX360 architects to close custom software and integration engagements.',
      keyPoints: [
        'No independent IT delivery centre or developer payroll needed',
        'Joint pre-sales scoping, live demos & official quotes from LAX360',
        'Dedicated partner workspaces available where enabled',
      ],
      audience: 'IT consultants, B2B sales leaders, agencies & entrepreneurs',
      ctaLabel: 'Explore IT & Software Authorized',
      to: '/partners/authorized/software-it',
    },
    franchise: {
      tagline: 'Regional Consultation Hub · Centralized Delivery',
      summary:
        'Operate a local LAX360 IT & Software consultation office serving regional businesses face to face — backed by centralized engineering delivery so your team focuses on advisory, demos, and client growth.',
      keyPoints: [
        'Professional reception, meeting & solution-demo lounge setup',
        'Local business development & coordination staff — no dev team required',
        'Commercial terms finalised privately during franchise evaluation',
      ],
      audience: 'Entrepreneurs, investors & regional IT business builders',
      ctaLabel: 'Explore IT & Software Franchise',
      to: '/franchise/software-it',
    },
  },
  {
    order: 4,
    id: 'cad-training',
    slug: 'cad-training',
    name: 'CAD Designing & Training',
    status: 'Under Development',
    isUpcoming: true,
    accentHex: '#C49A4B',
    darkAccentHex: '#E5C67E',
    surfaceClass: 'bg-[#1D1A16]',
    image: assetRegistry.cadDesign,
    highlights: [
      'Mechanical & Civil CAD Designing',
      '2D Drafting, 3D Modeling & Product Design',
      'Architectural & Engineering Design Solutions',
      'CAD Software & Professional Engineering Training',
    ],
    note: 'Separate from CADPOINT authorized training programmes currently available under Education.',
    home: {
      summary:
        'Dedicated CAD engineering design, 2D/3D drafting, product design, and professional engineering training division currently under development.',
      ctaLabel: 'Register Early Interest',
      to: '/consultation?interest=cad-training',
    },
    referral: {
      summary:
        'Register early interest to receive updates when standalone CAD Designing & Training referrals open for engineering firms, architects, and technical institutions.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=referral&interest=cad-training',
    },
    authorized: {
      summary:
        'Express interest in future Authorized Partner collaboration serving mechanical, civil, architectural, and manufacturing accounts once this division launches.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=authorized&interest=cad-training',
    },
    franchise: {
      summary:
        'Join the early-interest briefing list for future standalone CAD Designing & Training centre evaluations once commercial terms are finalized.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=franchise&interest=cad-training',
    },
  },
  {
    order: 5,
    id: 'artificial-intelligence',
    slug: 'ai-automation',
    name: 'Artificial Intelligence',
    status: 'Under Development',
    isUpcoming: true,
    accentHex: '#8E7CE6',
    darkAccentHex: '#C2B5FF',
    surfaceClass: 'bg-indigo-950',
    image: assetRegistry.aiAutomation,
    highlights: [
      'AI Bots, Intelligent Assistants & AI Employees',
      'AI Voice Assistants & Receptionists',
      'AI Sales, Support & Multi-Agent Systems',
      'AI CRM & Business Intelligence Solutions',
    ],
    note: 'Standalone AI Solutions division is under development. Practical AI workflow automations remain available today under IT & Software.',
    home: {
      summary:
        'Standalone Artificial Intelligence division planned for AI bots, AI employees, voice assistants, receptionists, multi-agent systems, and intelligent business decision tools.',
      ctaLabel: 'Register Early Interest',
      to: '/consultation?interest=artificial-intelligence',
    },
    referral: {
      summary:
        'Register early interest for standalone AI Solutions referrals while introducing practical workflow automation requirements today under IT & Software.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=referral&interest=artificial-intelligence',
    },
    authorized: {
      summary:
        'Stay informed ahead of launch for consultative Authorized Partner opportunities across standalone AI bots, voice assistants, and multi-agent solutions.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=authorized&interest=artificial-intelligence',
    },
    franchise: {
      summary:
        'Standalone AI Franchise opportunities are not open yet. Register early interest for launch briefings when official evaluation begins.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=franchise&interest=artificial-intelligence',
    },
  },
  {
    order: 6,
    id: 'iot-robotics',
    slug: 'iot-robotics',
    name: 'IoT, Embedded & Robotics',
    status: 'Under Development',
    isUpcoming: true,
    accentHex: '#3AA39B',
    darkAccentHex: '#73D8CF',
    surfaceClass: 'bg-[#0D2124]',
    image: assetRegistry.iotRobotics,
    highlights: [
      'Robotics & Industrial Automation Solutions',
      'IoT, Sensor Integration & Smart Devices',
      'Embedded Systems & Hardware-Software Integration',
      'Intelligent Monitoring & IoT Dashboards',
    ],
    home: {
      summary:
        'Connected hardware, sensor telemetry, embedded software, robotics, and industrial automation capabilities linking physical operations with intelligent dashboards.',
      ctaLabel: 'Register Early Interest',
      to: '/consultation?interest=iot-robotics',
    },
    referral: {
      summary:
        'Register early interest to be notified when IoT, Embedded & Robotics referral opportunities open for industrial, logistics, and smart-device clients.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=referral&interest=iot-robotics',
    },
    authorized: {
      summary:
        'Register early interest for future Authorized Partner collaborations spanning industrial automation, connected hardware, and telemetry dashboards.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=authorized&interest=iot-robotics',
    },
    franchise: {
      summary:
        'Future IoT, Embedded & Robotics establishment opportunities remain under internal development. Register early interest for roadmap updates.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=franchise&interest=iot-robotics',
    },
  },
  {
    order: 7,
    id: 'blockchain-web3',
    slug: 'blockchain-web3',
    name: 'Blockchain & Web 3.0',
    status: 'Under Development',
    isUpcoming: true,
    accentHex: '#9A84C8',
    darkAccentHex: '#CFC0F0',
    surfaceClass: 'bg-[#161326]',
    image: assetRegistry.blockchainWeb3,
    highlights: [
      'Blockchain & Web 3.0 Application Development',
      'Smart Contracts & Decentralized Apps (DApps)',
      'Blockchain Integrations & Digital Identity',
      'Enterprise Distributed Ledger Solutions',
    ],
    home: {
      summary:
        'Enterprise distributed ledger, verifiable digital identity, smart contract, and Web 3.0 application capabilities designed to integrate with business software.',
      ctaLabel: 'Register Early Interest',
      to: '/consultation?interest=blockchain-web3',
    },
    referral: {
      summary:
        'Register early interest for future Blockchain & Web 3.0 referral opportunities serving enterprises exploring verifiable records and digital identity.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=referral&interest=blockchain-web3',
    },
    authorized: {
      summary:
        'Register early interest to collaborate on future enterprise Blockchain, smart contract, and Web 3.0 engagements once approved for launch.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=authorized&interest=blockchain-web3',
    },
    franchise: {
      summary:
        'Future Blockchain & Web 3.0 franchise opportunities are under development and not yet open. Register early interest for future launch notices.',
      ctaLabel: 'Register Interest',
      to: '/consultation?model=franchise&interest=blockchain-web3',
    },
  },
];

export const activeOfficialServices = officialServices.filter((s) => !s.isUpcoming);
export const upcomingOfficialServices = officialServices.filter((s) => s.isUpcoming);
