import { assetRegistry } from './assetRegistry';

export const websiteTypes = [
  'Static Websites',
  'Dynamic Websites',
  'Corporate Websites',
  'E-commerce Websites',
  'Portfolio Websites',
  'Landing Pages',
  'CMS-Based Websites',
  'AI-Powered Websites',
  'Interactive Websites',
  '3D Animated Websites',
];

export const ownedSoftwareProducts = [
  { name: 'LAX360 Clinic Management', category: 'Software Development', summary: 'Patient records, doctor schedules, appointments & visit-linked billing.' },
  { name: 'LAX360 Smart Billing & POS', category: 'Software Development', summary: 'GST invoicing, POS billing, sales/purchase tracking & payment records.' },
  { name: 'LAX360 Inventory Management', category: 'Software Development', summary: 'Stock, supplier & multi-warehouse purchase tracking with alerts.' },
  { name: 'LAX360 Business CRM', category: 'Web Application Development', summary: 'Lead pipelines, customer records, sales stages & automated follow-ups.' },
  { name: 'LAX360 Learning Platform', category: 'Web Application Development', summary: 'Course delivery, learner management & structured training workflows.' },
  { name: 'LAX360 HR & Employee Management', category: 'Web Application Development', summary: 'Employee records, attendance, leave tracking & HR administration.' },
  { name: 'LAX360 Bookings', category: 'Web Application Development', summary: 'Appointment, resource & service booking platform for modern teams.' },
  { name: 'LAX360 Project Management', category: 'Web Application Development', summary: 'Task milestones, team coordination & delivery visibility.' },
  { name: 'LAX360 Field Operations', category: 'Mobile Application Development', summary: 'On-ground workforce coordination, task tracking & field reporting.' },
  { name: 'LAX360 API Hub', category: 'Headless SaaS & API Solutions', summary: 'Modular backend APIs covering auth, notifications, documents & integrations.' },
  { name: 'LAX360 Workflow Automation', category: 'AI Agents & Business Automation', summary: 'Live automated workflows across WhatsApp, email, CRM & business tools.' },
];

export const softwareServiceGroups = [
  {
    group: 'Build',
    count: 8,
    items: [
      'Custom Software Development',
      'Website Development',
      'Web Application Development',
      'Mobile Application Development',
      'Business Application Development',
      'Enterprise Software Solutions',
      'SaaS Product Development',
      'E-commerce Development',
    ],
  },
  {
    group: 'Run the Business',
    count: 1,
    items: ['ERP & CRM Solutions'],
  },
  {
    group: 'Platforms & Integration',
    count: 3,
    items: [
      'Headless SaaS & API Solutions',
      'AI Workflow Automations & Integrations',
      'Third-Party Software Integrations',
    ],
  },
  {
    group: 'Advice & Support',
    count: 2,
    items: ['IT Consulting & Technology Solutions', 'Software Maintenance & Support'],
  },
  {
    group: 'Headless SaaS & API Solutions',
    count: 12,
    items: [
      'API Hub Development',
      'Headless Backend Development',
      'Multi-Tenant SaaS Development',
      'White-Label SaaS Solutions',
      'Authentication APIs',
      'Billing & Subscription APIs',
      'Payment Gateway Integration',
      'Booking & Appointment APIs',
      'CRM APIs',
      'Notification APIs',
      'File & Media APIs',
      'AI APIs',
    ],
  },
  {
    group: 'AI Workflow Automations & Integrations',
    count: 8,
    items: [
      'n8n Workflow Automation',
      'Business Process Automation',
      'WhatsApp Automation',
      'Email Automation',
      'CRM Automation',
      'AI Agent Workflows',
      'Third-Party Application Integration',
      'Webhook Integration',
    ],
  },
  {
    group: 'Mobile & Business Applications',
    count: 6,
    items: [
      'Appointment Booking Applications',
      'Field Staff & Task Tracking Applications',
      'Employee Location Tracking Applications',
      'Business Billing Applications',
      'Inventory Management Applications',
      'Custom Business Mobile Applications',
    ],
  },
];

export const educationCourseCategories = [
  {
    category: 'Programming Languages',
    courses: [
      'Certificate in Python Programming',
      'Certificate in Java Programming',
      'Certificate in C Programming',
      'Certificate in C++ Programming',
      'Certificate in JavaScript Essentials',
      'Certificate in .NET Programming',
    ],
  },
  {
    category: 'Web Designing',
    courses: [
      'Certificate in HTML & CSS (Combo)',
      'Certificate in Bootstrap',
      'Certificate in Angular Basics',
      'Certificate in Node.js Basics',
      'Certificate in React Basics',
      'Certificate in PHP Programming',
    ],
  },
  {
    category: 'Database',
    courses: [
      'Certificate in MySQL',
      'Certificate in MongoDB',
      'Certificate in Oracle Database',
      'Certificate in SQL Server',
    ],
  },
  {
    category: 'Full Stack Development with AI',
    courses: [
      'MERN Stack Development With AI',
      'Java Full Stack Development With AI',
      'MEAN Stack Development With AI',
      'PHP Full Stack Development With AI',
      'Python Full Stack Development With AI',
    ],
  },
  {
    category: 'Software Testing',
    courses: [
      'Certificate in Manual Testing',
      'Certificate in Selenium Automation',
      'Certificate in JMeter',
      'Certificate in QTP/UFT',
      'Certificate in Soap UI',
    ],
  },
  {
    category: 'Cloud Computing',
    courses: [
      'Certificate in AWS Essentials',
      'Certificate in Microsoft Azure',
      'Certificate in Google Cloud Basics',
      'Certificate in OpenStack',
    ],
  },
  {
    category: 'DevOps',
    courses: [
      'Certificate in Git & GitHub',
      'Certificate in Jenkins',
      'Certificate in Docker',
      'Certificate in Kubernetes',
      'Certificate in Ansible',
      'Certificate in Puppet',
    ],
  },
  {
    category: 'Database & AI',
    courses: [
      'Certificate in Data Science with Python',
      'Certificate in Machine Learning',
      'Certificate in Tableau Basics',
      'Certificate in Power BI Basics',
    ],
  },
  {
    category: 'Cyber Security',
    courses: [
      'Certificate in Wireshark',
      'Certificate in Metasploit',
      'Certificate in Mimikatz',
      'Certificate in Burp Suite',
    ],
  },
  {
    category: 'Digital Marketing',
    courses: [
      'Certificate in SEO Basics',
      'Certificate in Google Ads',
      'Certificate in Email Marketing (Mailchimp / HubSpot)',
      'Certificate in Web Analytics (Google Analytics)',
      'Certificate in Canva for Creatives',
    ],
  },
  {
    category: 'Frameworks',
    courses: [
      'Certificate in Django',
      'Certificate in Spring Boot',
      'Certificate in Laravel',
      'Certificate in React Native',
    ],
  },
];

export const digitalMarketingCoreServices = [
  { group: 'Reach', title: 'Social Media Management', detail: 'Consistent content & engagement across Facebook, Instagram, LinkedIn, Quora, Blogger & Reddit.' },
  { group: 'Be Found', title: 'Search Engine Optimization (SEO)', detail: 'Organic visibility, local SEO, Google/Bing directory listings & review management.' },
  { group: 'Create & Publish', title: 'Creatives & Visual Production', detail: 'Brand-consistent graphic posters, campaign visuals, video marketing & reels.' },
  { group: 'Create & Publish', title: 'Content Publishing', detail: 'Editorial calendars, blog/article messaging & channel-aligned storytelling.' },
  { group: 'Reach', title: 'Paid Advertising', detail: 'Targeted Meta Ads, Google Search & Performance Max, LinkedIn Ads & Snapchat Ads.' },
];

export const technologyPartnersNote = {
  disclaimer:
    'Product availability and vendor permissions are confirmed during onboarding. Technology integration does NOT imply reseller authorization.',
  items: [
    { name: 'Zoho', role: 'Business applications integration ecosystem' },
    { name: 'Marg ERP', role: 'Billing, inventory & accounting ecosystem' },
    { name: 'OpenAI', role: 'AI integration technologies' },
    { name: 'HexBis', role: 'Catalogue entry · availability confirmed at onboarding' },
  ],
};

export const businessDivisions = [
  {
    id: 'software-it',
    slug: 'software-it',
    to: '/opportunities/software-it',
    themeKey: 'softwareIt',
    shortName: 'Software & IT',
    name: 'Software & IT Services',
    eyebrow: 'Division 01 · 40 Services · 11 Owned Products',
    headline: 'Build Business Opportunities Through Technology.',
    summary:
      'Connect organizations with 40 structured IT services across 7 groups — custom software, 10 website types, web & mobile apps, ERP/CRM, 12 Headless SaaS & API solutions, 8 live AI workflow automations, and 11 owned LAX360 software products.',
    description:
      'LAX360 organizes its active technology capabilities across seven clear pillars: Build, Run the Business, Platforms & Integration, Advice & Support, Headless SaaS & API Solutions, AI Workflow Automations & Integrations, and Mobile & Business Applications — backed by 11 proprietary software products.',
    accentHex: '#5CA0F2',
    surfaceBg: 'bg-[#07152E]',
    image: assetRegistry.softwareIt,
    status: '',
    applicableModels: ['authorized', 'referral', 'franchise'],
    featuredServices: [
      'Custom, Business & Enterprise Software (8 Services)',
      '10 Website Types & E-commerce Platforms',
      'Headless SaaS & API Solutions (12 APIs)',
      'AI Workflow Automations & Integrations (8 Live Services)',
      'Mobile & Business Applications (6 App Categories)',
      '11 Owned Products (CRM, HR, Clinic, Billing, ERP, LMS)',
    ],
    partnerValue:
      'High-relevance recurring demand across healthcare, manufacturing, retail, trading, education, and B2B services — delivered centrally by LAX360.',
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    to: '/opportunities/ai-automation',
    themeKey: 'aiAutomation',
    shortName: 'AI & Automation',
    name: 'Artificial Intelligence & Automation',
    eyebrow: 'Division 02 · Workflows Available · Standalone AI Coming Soon',
    headline: 'Create Business Opportunities with Intelligent Technology.',
    summary:
      'Available today: 8 AI Workflow Automation & Integration services (n8n, WhatsApp, email, CRM, webhooks, business process automation). Separate standalone AI Solutions division (12 services incl. AI Bots, Employees, Voice & Multi-Agent Systems) is Coming Soon.',
    description:
      'Practical AI Workflow Automations & Integrations are open today under Software & IT Services, connecting existing business tools with classifying, drafting, and routing intelligence. The standalone Artificial Intelligence Solutions division covering AI Employees, Voice Assistants, Receptionists, and Multi-Agent Systems is currently Under Development — register early interest today.',
    accentHex: '#BFB2FF',
    surfaceBg: 'bg-indigo-950',
    image: assetRegistry.aiAutomation,
    status: 'Workflows Available · Division Coming Soon',
    applicableModels: ['authorized', 'referral'],
    featuredServices: [
      'n8n & Business Process Automation (Active Today)',
      'WhatsApp, Email & CRM Automation (Active Today)',
      'AI Agent Workflows & Webhook Integrations (Active Today)',
      'AI Bots, Assistants & AI Employees (Coming Soon)',
      'AI Voice Assistants & Receptionists (Coming Soon)',
      'Multi-Agent Systems & AI Business Intelligence (Coming Soon)',
    ],
    partnerValue:
      'Strong leadership curiosity — build immediate credibility with live workflow automations while registering early interest for the upcoming standalone AI division.',
    complianceNote:
      'Availability Notice: The 8 AI Workflow Automation & Integration services are active today under Software & IT Services. The 12 standalone Artificial Intelligence Solutions offerings are Under Development and open for interest registration only.',
  },
  {
    id: 'education-training',
    slug: 'education-training',
    to: '/opportunities/education-training',
    themeKey: 'educationTraining',
    shortName: 'Education & Training',
    name: 'Education & Training',
    eyebrow: 'Division 03 · 53 Courses · 11 Categories',
    headline: 'Empower Careers. Create Educational Business Opportunities.',
    summary:
      '53 structured certification courses across 11 categories, 15/30-day & long-term internships, academic projects, workshops, seminars, FDPs, college & corporate training, plus CADPOINT authorized education programmes.',
    description:
      'Official LAX360 Education spans 5 Authorized Partner tracks (Academic Institutional, Authorized Training, Corporate Training, Technology & Industry, Education Business Partner), 5 Referral tracks (Individual, College, Consultant, Business, Student Ambassador), and 3 unpriced Franchise tiers (Basic Starter, Standard Professional, Premium Advanced).',
    accentHex: '#5BB696',
    surfaceBg: 'bg-emerald-950',
    image: assetRegistry.educationTraining,
    status: '',
    applicableModels: ['authorized', 'referral', 'franchise'],
    featuredServices: [
      '53 Certification Courses Across 11 Categories',
      'Full Stack Development with AI (5 Tracks)',
      'Internships (15-Day, 30-Day & Long-Term)',
      'Final-Year, Mini & Major Academic Projects',
      'Workshops, Seminars & Faculty Development',
      'College, Corporate & CADPOINT Programmes',
    ],
    partnerValue:
      'Strong alignment for educators, colleges, training institutes, placement networks, student ambassadors, and education entrepreneurs.',
    complianceNote:
      'Authorization is a company-issued partnership and does NOT imply government, university, or statutory accreditation. Placement assistance does not guarantee employment.',
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    to: '/opportunities/digital-marketing',
    themeKey: 'digitalMarketing',
    shortName: 'Digital Marketing',
    name: 'Digital Marketing',
    eyebrow: 'Division 04 · Digital Marketing',
    headline: 'Help Businesses Grow in the Digital World.',
    summary:
      'Social media management, SEO & local SEO, creative visuals & videos/reels, content publishing, paid advertising (Meta, Google Search/PMax, LinkedIn, Snapchat), email & WhatsApp marketing, and directory listings.',
    description:
      'Ideal alongside website and software launches — helping brands build consistent social presence, regional search discoverability, and structured lead-generation campaigns backed by transparent reporting.',
    accentHex: '#E0824E',
    surfaceBg: 'bg-burgundy-950',
    image: assetRegistry.digitalMarketing,
    status: '',
    applicableModels: ['authorized', 'referral', 'franchise'],
    featuredServices: [
      'Social Media Management (FB, IG, LinkedIn, Quora, Reddit)',
      'SEO, Local SEO & Directory / Review Management',
      'Creatives, Graphic Design, Video & Reels',
      'Content Publishing & Brand Storytelling',
      'Paid Ads (Meta, Google Search/PMax, LinkedIn, Snapchat)',
      'Email & WhatsApp Campaigns + Analytics Reporting',
    ],
    partnerValue:
      'Accessible entry point for almost every commercial business looking to attract, engage, and convert digital audiences.',
    complianceNote:
      'Campaign results are never guaranteed, and partners or franchisees must not promise guaranteed outcomes to clients.',
  },
];

/**
 * Complete verified Upcoming Divisions from https://lax360.in/
 * (38 planned services across 4 divisions — strictly marked Under Development / Coming Soon)
 */
export const upcomingDivisions = [
  {
    id: 'ai-solutions',
    title: 'Artificial Intelligence Solutions',
    status: 'Coming Soon · Under Development',
    serviceCount: 12,
    ctaLabel: 'Register Your Interest',
    description:
      'Standalone AI division separate from our active AI Workflow Automations under Software & IT. Planned for business sales, support, reception, operations, CRM, and decision intelligence.',
    targetCustomers: 'SMEs, customer support desks, front-office/reception teams, sales pipelines, leadership teams & individuals.',
    futurePartnership: 'Planned Referral, Authorized & Franchise interest registration open (commercial launch pending).',
    services: [
      'AI Bots & Intelligent Assistants',
      'AI Employees',
      'AI Agents',
      'AI CRM Solutions',
      'AI Voice Assistants',
      'AI Receptionists',
      'AI Sales Assistants',
      'AI Customer Support Agents',
      'AI Personal Assistants',
      'Multi-Agent AI Systems',
      'AI-Powered Business Intelligence',
      'Custom AI Solutions',
    ],
  },
  {
    id: 'iot-robotics',
    title: 'IoT, Embedded Systems & Robotics',
    status: 'Under Development · Register Your Interest',
    serviceCount: 10,
    ctaLabel: 'Register Your Interest',
    description:
      'Connected hardware, sensor telemetry, embedded software, and industrial automation solutions linking physical operations with business dashboards and alerts.',
    targetCustomers: 'Industrial plants, logistics operators, smart-device makers, monitoring teams & technical enterprises.',
    futurePartnership: 'Future Referral, Authorized & Franchise evaluations planned post-launch.',
    services: [
      'Robotics Solutions',
      'Internet of Things (IoT) Solutions',
      'Embedded Systems Development',
      'Hardware and Software Integration',
      'Industrial Automation',
      'Smart Device Development',
      'Sensor Integration',
      'Intelligent Monitoring Systems',
      'IoT Dashboards',
      'Connected Device Solutions',
    ],
  },
  {
    id: 'cad-training',
    title: 'CAD Designing & Training',
    status: 'Under Development · Coming Soon',
    serviceCount: 9,
    ctaLabel: 'Register Your Interest',
    description:
      'Dedicated CAD engineering design and professional drafting division. Note: Separate from CADPOINT authorized training programmes, which remain available today under Education & Training.',
    targetCustomers: 'Mechanical/civil/architectural firms, product designers, engineering colleges & drafting professionals.',
    futurePartnership: 'Future Franchise, Authorized & Referral opportunities planned once launched.',
    services: [
      'Mechanical CAD Designing',
      'Civil CAD Designing',
      '2D Drafting',
      '3D Modeling',
      'Product Design',
      'Engineering Design Solutions',
      'Architectural Design',
      'CAD Software Training',
      'Professional Engineering Training',
    ],
  },
  {
    id: 'blockchain-web3',
    title: 'Blockchain & Web 3.0',
    status: 'Under Development · Register Your Interest',
    serviceCount: 7,
    ctaLabel: 'Register Your Interest',
    description:
      'Enterprise distributed ledger, verifiable digital identity, smart contract, and decentralized application capabilities designed to integrate alongside existing business software.',
    targetCustomers: 'Enterprises, digital platforms, supply-chain teams & organizations requiring verifiable transaction records.',
    futurePartnership: 'Register early interest for future Referral, Authorized & Franchise announcements.',
    services: [
      'Blockchain Application Development',
      'Web 3.0 Development',
      'Smart Contract Development',
      'Decentralized Applications (DApps)',
      'Blockchain Integrations',
      'Digital Identity Solutions',
      'Enterprise Blockchain Solutions',
    ],
  },
];

export const divisionBySlug = Object.fromEntries(businessDivisions.map((d) => [d.slug, d]));
