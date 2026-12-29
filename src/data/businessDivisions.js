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
    group: 'All Types of Websites',
    items: [
      'Static Websites',
      'Dynamic Websites',
      'E-Commerce Websites',
      '3D Animation & Interactive Websites',
      'Corporate & Portfolio Websites',
      'CMS-Based & AI-Powered Websites',
    ],
  },
  {
    group: 'Web Applications & Custom Software',
    items: [
      'Custom Software Development',
      'Web Application Development',
      'Business & Enterprise Software',
      'ERP & CRM Solutions',
      'SaaS Product Development',
      'Custom Digital Products',
    ],
  },
  {
    group: 'Mobile Applications',
    items: [
      'Android & iOS Mobile Applications',
      'Cross-Platform Business Apps',
      'Appointment & Booking Apps',
      'Field Staff & Operations Apps',
      'Business Billing & Inventory Apps',
      'Custom Mobile App Solutions',
    ],
  },
  {
    group: 'Custom Products, APIs & Integrations',
    items: [
      'Headless SaaS & Backend APIs',
      'Payment Gateway & Third-Party Integrations',
      'Multi-Tenant & White-Label Solutions',
      'Authentication, Notification & Media APIs',
    ],
  },
  {
    group: 'AI Workflow Automations',
    items: [
      'n8n & Business Process Automation',
      'WhatsApp, Email & CRM Automation',
      'AI Agent Workflows & Webhook Integrations',
    ],
  },
  {
    group: 'Consulting & Ongoing Support',
    items: [
      'IT Consulting & Technology Solutions',
      'Software Maintenance & Support',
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
  { group: 'Search & AI Discovery', title: 'Search Engine Optimization (SEO)', detail: 'Technical, on-page, and off-page SEO to boost organic search rankings and qualified website traffic.' },
  { group: 'Search & AI Discovery', title: 'Answer Engine Optimization (AEO)', detail: 'Structured Q&A, schema, and concise answer formatting for voice assistants and AI answer engines.' },
  { group: 'Search & AI Discovery', title: 'Generative Engine Optimization (GEO)', detail: 'Brand authority and citation optimization across AI search and generative discovery platforms.' },
  { group: 'Social & Community', title: 'Social Media Marketing (SMM)', detail: 'Consistent strategy, publishing, and audience engagement across Instagram, Facebook, LinkedIn, and more.' },
  { group: 'Paid Media', title: 'Meta Ads Management', detail: 'Targeted Facebook and Instagram ad campaigns engineered for reach, engagement, and conversions.' },
  { group: 'Paid Media', title: 'Google Ads Management', detail: 'Search, Display, Shopping, and Performance Max campaigns with transparent ROI tracking.' },
  { group: 'Paid Media', title: 'OTT Platform Advertising', detail: 'High-impact streaming and connected-TV video placements on leading regional and national OTT platforms.' },
  { group: 'Local & Reputation', title: 'Google Business Profile Management (GMB)', detail: 'Complete GMB optimization, local map pack visibility, updates, and regional discovery.' },
  { group: 'Creative & Content', title: 'Content Marketing', detail: 'Editorial calendars, blogs, ad copy, and brand storytelling aligned with buyer journeys.' },
  { group: 'Creative & Content', title: 'Graphic Design & Poster Creation', detail: 'Brand-consistent campaign posters, social creatives, carousels, and promotional visuals.' },
  { group: 'Creative & Content', title: 'Video & Reels Creation', detail: 'Short-form reels, product explainers, and engaging brand video production for social and ads.' },
  { group: 'Conversion & Automation', title: 'Lead Generation', detail: 'Full-funnel landing pages, ad funnels, and multi-channel prospect capture campaigns.' },
  { group: 'Conversion & Automation', title: 'Email & WhatsApp Marketing', detail: 'Segmented broadcast campaigns, drip sequences, and direct customer engagement workflows.' },
  { group: 'Conversion & Automation', title: 'AI Chatbots & Marketing Automation', detail: '24/7 conversational lead qualification, instant replies, and automated CRM follow-ups.' },
  { group: 'Local & Reputation', title: 'Online Reputation Management (ORM)', detail: 'Review monitoring, brand sentiment protection, and proactive customer trust building.' },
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
    eyebrow: 'Division 01 · Software & IT Services',
    headline: 'Build Business Opportunities Through Technology.',
    summary:
      'Connect organizations with structured IT services — mobile applications, custom software, web applications, all types of websites (static, dynamic, e-commerce, 3D animated), custom products, APIs, and live workflow automations.',
    description:
      'LAX360 delivers end-to-end technology services including mobile applications, custom software development, web applications, all types of websites (static, dynamic, corporate, e-commerce, and 3D animated), custom digital products, Headless SaaS & APIs, and live workflow automations.',
    accentHex: '#5CA0F2',
    surfaceBg: 'bg-[#07152E]',
    image: assetRegistry.softwareIt,
    status: '',
    applicableModels: ['authorized', 'referral', 'franchise'],
    featuredServices: [
      'Mobile Applications & Custom Software Development',
      'Web Applications & Scalable SaaS Platforms',
      'All Website Types (Static, Dynamic, E-Commerce, 3D Animated)',
      'Custom Digital Products & Enterprise Systems',
      'Headless SaaS, APIs & Third-Party Integrations',
      'AI Workflow Automations & Maintenance Support',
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
      'Available today: AI Workflow Automation & Integration services (n8n, WhatsApp, email, CRM, webhooks, business process automation). Separate standalone AI Solutions division (AI Bots, Employees, Voice & Multi-Agent Systems) is Coming Soon.',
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
    eyebrow: 'Division 03 · Courses & Training',
    headline: 'Empower Careers. Create Educational Business Opportunities.',
    summary:
      'Structured certification courses, internships, academic projects, workshops, seminars, FDPs, college & corporate training, plus CADPOINT authorized education programmes.',
    description:
      'Official LAX360 Education spans 5 Authorized Partner tracks (Academic Institutional, Authorized Training, Corporate Training, Technology & Industry, Education Business Partner), 5 Referral tracks (Individual, College, Consultant, Business, Student Ambassador), and 3 unpriced Franchise tiers (Basic Starter, Standard Professional, Premium Advanced).',
    accentHex: '#5BB696',
    surfaceBg: 'bg-emerald-950',
    image: assetRegistry.educationTraining,
    status: '',
    applicableModels: ['authorized', 'referral', 'franchise'],
    featuredServices: [
      'IT & Digital Certification Courses',
      'Full Stack Development with AI',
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
      'End-to-end growth services spanning SEO, AEO, GEO, Social Media Marketing, Meta Ads, Google Ads, OTT Platform Advertising, GMB, Content Marketing, Graphic Design, Video & Reels, Lead Generation, Email & WhatsApp Marketing, AI Chatbots & Marketing Automation, and ORM.',
    description:
      'Ideal alongside website and software launches — helping brands build search and AI-engine discoverability, creative authority, multi-channel paid campaigns, automated lead capture, and strong online reputation.',
    accentHex: '#E0824E',
    surfaceBg: 'bg-burgundy-950',
    image: assetRegistry.digitalMarketing,
    status: '',
    applicableModels: ['authorized', 'referral', 'franchise'],
    featuredServices: [
      'SEO, AEO & Generative Engine Optimization (GEO)',
      'Social Media Marketing (SMM) & Content Marketing',
      'Meta Ads, Google Ads & OTT Platform Advertising',
      'Google Business Profile (GMB) & Online Reputation Management (ORM)',
      'Graphic Design & Poster Creation, Video & Reels Creation',
      'Lead Generation, Email & WhatsApp Marketing, AI Chatbots & Marketing Automation',
    ],
    partnerValue:
      'Accessible entry point for almost every commercial business looking to attract, engage, and convert digital audiences.',
    complianceNote:
      'Campaign results are never guaranteed, and partners or franchisees must not promise guaranteed outcomes to clients.',
  },
];

/**
 * Complete verified Upcoming Divisions
 * (38 planned services across 3 consolidated divisions — marked Under Development / Coming Soon)
 */
export const upcomingDivisions = [
  {
    id: 'ai-blockchain-web3',
    title: 'AI, Blockchain & Web3.0 Solutions',
    status: 'Under Development · Coming Soon',
    serviceCount: 19,
    ctaLabel: 'Register Your Interest',
    description:
      'Consolidated future division uniting standalone Artificial Intelligence solutions (AI bots, AI employees, voice assistants, multi-agent BI) with Blockchain & Web3.0 capabilities (smart contracts, DApps, verifiable digital identity, and enterprise ledgers).',
    targetCustomers: 'SMEs, customer support desks, front-office teams, enterprises, digital platforms & supply-chain organizations.',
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
      'Blockchain Application Development',
      'Web 3.0 Development',
      'Smart Contract Development',
      'Decentralized Applications (DApps)',
      'Blockchain Integrations',
      'Digital Identity Solutions',
      'Enterprise Blockchain Solutions',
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
];

export const divisionBySlug = Object.fromEntries(businessDivisions.map((d) => [d.slug, d]));
