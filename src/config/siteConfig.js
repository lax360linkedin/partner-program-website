import officialLogo from '../assets/lax360-shield.png';

export const siteConfig = {
  brandName: 'LAX360',
  legalName: 'LAX360 Pvt Ltd',
  siteTitle: 'LAX360 Partner & Franchise Program',
  tagline: 'One Ecosystem. Multiple Opportunities. Limitless Ambition.',
  copyrightYear: 2026,
  logo: {
    src: officialLogo,
    alt: 'LAX360 Pvt Ltd Official Logo — Design, Develop, Service',
  },
  externalLinks: {
    partnerPortal: 'https://partnerportal.lax360.in/',
    corporateWebsite: 'https://lax360.in/',
    whatsapp: 'https://wa.me/919566679928',
    instagram: 'https://www.instagram.com/lax360pvtltd',
    linkedin: 'https://www.linkedin.com/company/lax360-pvt-ltd',
  },
  contact: {
    primaryEmail: 'admin@lax360.in',
    hrEmail: 'hr@lax360.in',
    primaryPhone: '+91 95666 79928',
    whatsappNumber: '+91 95666 79928',
    salemHours: '9:30 AM – 7:00 PM (Salem Branch)',
    note: 'Official contact details sourced directly from https://lax360.in/. Partnership desk routing for specific divisions is confirmed during onboarding.',
    branches: [
      {
        city: 'Salem (Branch)',
        address: '1st Floor, 16, CPS Tower, Advaitha Ashram Road, Fairlands, Salem, Tamil Nadu – 636004',
        phones: ['+91 95666 79928', '+91 86676 30258'],
        email: 'admin@lax360.in',
        hours: '9:30 AM – 7:00 PM',
      },
      {
        city: 'Bangalore (Branch)',
        address: '472/7, 20th L Cross Road, AVS Layout, Koramangala, Bengaluru, Karnataka – 560034',
        phones: ['+91 95666 79928'],
        email: 'admin@lax360.in',
        hours: null,
      },
      {
        city: 'Mumbai (Branch)',
        address: 'Level 4, Dynasty Business Park, Andheri–Kurla Road, A-Wing, J. B. Nagar, Andheri East, Mumbai, Maharashtra – 400059',
        phones: ['+91 95666 05272'],
        email: 'admin@lax360.in',
        hours: null,
      },
    ],
  },
  demoBanner: {
    enabled: false,
    shortText: 'Preview Notice',
    fullText:
      'Enquiries submitted on this preview interface are validated locally without storing or transmitting personal information. Official commercial terms are confirmed during consultation.',
  },
  seoDefaults: {
    siteName: 'LAX360 Partner & Franchise Program',
    defaultTitle: 'LAX360 Partner & Franchise Program | One Ecosystem. Multiple Opportunities.',
    defaultDescription:
      'Explore Authorized Partner, Referral Partner, and Franchise opportunities across Software & IT, AI & Automation, Education & Training, and Digital Marketing with LAX360 Pvt Ltd.',
    canonicalBase: 'https://partners.lax360.in',
  },
  navigation: {
    primary: [
      { label: 'Home', to: '/' },
      { label: 'Referral Partner', to: '/partners/referral' },
      { label: 'Authorized Partner', to: '/partners/authorized' },
      { label: 'Franchise', to: '/franchise' },
    ],
    megaMenus: {
      partners: {
        eyebrow: 'Explore by Partnership Model',
        title: 'Choose How You Collaborate with LAX360',
        description:
          'Select a structured partnership pathway suited to your professional network, sales capability, or business expansion goals.',
        items: [
          {
            label: 'Authorized Partner',
            to: '/partners/authorized',
            badge: 'Partnership',
            description:
              'Business development, lead generation, customer communication, and sales coordination alongside LAX360 teams.',
          },
          {
            label: 'Referral Partner',
            to: '/partners/referral',
            badge: 'Partnership',
            description:
              'Introduce potential customers from your network while LAX360 handles qualification, follow-up, quotes, and delivery.',
          },
          {
            label: 'Compare Partner Programs',
            to: '/partners/compare',
            badge: 'Interactive Tool',
            description:
              'Side-by-side comparison plus a non-binding Partnership Model Finder questionnaire.',
          },
          {
            label: 'All Partnership Models',
            to: '/partners',
            badge: 'Overview',
            description:
              'High-level overview of Authorized Partner, Referral Partner, and Franchise pathways.',
          },
        ],
        quickLinks: [
          { label: 'Eligibility & Requirements', to: '/eligibility' },
          { label: 'How It Works (8 Steps)', to: '/how-it-works' },
          { label: 'Partner & Franchise Support', to: '/support' },
        ],
      },
      franchise: {
        eyebrow: 'Business Establishment Pathway',
        title: 'LAX360 Franchise Program',
        description:
          'Set up and operate an approved LAX360 business in an agreed territory across Education, Digital Marketing, or IT & Software Solutions.',
        items: [
          {
            label: 'Franchise Overview',
            to: '/franchise',
            badge: 'Flagship',
            description:
              'Explore territory, premises, division-specific setup concepts, and official evaluation disclosures.',
          },
          {
            label: 'Franchise Business Opportunities',
            to: '/opportunities?model=franchise',
            badge: 'Service Lines',
            description:
              'Review divisions and configurable service categories aligned with franchise evaluation.',
          },
          {
            label: 'Investment & Requirements',
            to: '/investment-earnings?tab=franchise',
            badge: 'Scenario Tool',
            description:
              'User-input investment, revenue, and break-even scenario explorer — official terms shared on consultation.',
          },
          {
            label: 'Franchise Support',
            to: '/support?focus=franchise',
            badge: 'Enablement',
            description:
              'Brand kit, onboarding, technical coordination, faculty training, and operational guidance framework.',
          },
          {
            label: 'Franchise Application',
            to: '/apply?model=franchise',
            badge: 'Enquiry Form',
            description:
              'Submit initial franchise interest with proposed territory and consultation preferences.',
          },
        ],
        quickLinks: [
          { label: 'Book Franchise Consultation', to: '/consultation?model=franchise' },
          { label: 'Franchise Eligibility', to: '/eligibility?tab=franchise' },
          { label: 'Franchise FAQs', to: '/faqs?category=Franchise' },
        ],
      },
      opportunities: {
        eyebrow: 'Explore by Business Division',
        title: 'Service Divisions & Expanding Roadmap.',
        description:
          'Discover which service categories align with Authorized Partner, Referral Partner, or Franchise evaluation.',
        items: [
          {
            label: 'Software & IT Services',
            to: '/opportunities/software-it',
            badge: 'Division',
            description:
              'Custom software, 10 website types, mobile apps, ERP/CRM, Headless SaaS, APIs, and AI workflow automations.',
          },
          {
            label: 'AI & Automation',
            to: '/opportunities/ai-automation',
            badge: 'Workflows · Planned AI',
            description:
              'AI workflow automations available today under Software & IT; standalone AI Bots/Agents division under development.',
          },
          {
            label: 'Education & Training',
            to: '/opportunities/education-training',
            badge: '53 Courses',
            description:
              '53 certification courses across 11 categories, internships, workshops, academic projects, college & corporate training.',
          },
          {
            label: 'Digital Marketing',
            to: '/opportunities/digital-marketing',
            badge: 'Division',
            description:
              'SEO, local SEO, social media management, Meta/Google/LinkedIn/Snapchat ads, video, branding, and lead generation.',
          },
        ],
        quickLinks: [
          { label: 'All Business Opportunities', to: '/opportunities' },
          { label: 'Products & Services Catalogue', to: '/products-services' },
          { label: 'Upcoming Divisions', to: '/opportunities#upcoming' },
        ],
      },
    },
  },
  footer: {
    columns: [
      {
        title: 'Partnership Models',
        links: [
          { label: 'Partnership Overview', to: '/partners' },
          { label: 'Authorized Partner', to: '/partners/authorized' },
          { label: 'Referral Partner', to: '/partners/referral' },
          { label: 'Franchise Program', to: '/franchise' },
          { label: 'Compare Models', to: '/partners/compare' },
          { label: 'How It Works', to: '/how-it-works' },
        ],
      },
      {
        title: 'Service Categories',
        links: [
          { label: 'Education', to: '/opportunities/education-training' },
          { label: 'Digital Marketing', to: '/opportunities/digital-marketing' },
          { label: 'IT & Software', to: '/opportunities/software-it' },
          { label: 'CAD Designing & Training', to: '/opportunities#official-services' },
          { label: 'Artificial Intelligence', to: '/opportunities#official-services' },
          { label: 'IoT, Embedded & Robotics', to: '/opportunities#official-services' },
          { label: 'Blockchain & Web 3.0', to: '/opportunities#official-services' },
        ],
      },
      {
        title: 'Enablement & Info',
        links: [
          { label: 'Investment & Earnings', to: '/investment-earnings' },
          { label: 'Eligibility & Requirements', to: '/eligibility' },
          { label: 'Partner & Franchise Support', to: '/support' },
          { label: 'Business Network', to: '/network' },
          { label: 'Success Stories', to: '/success-stories' },
          { label: 'Resources & Downloads', to: '/resources' },
          { label: 'FAQs', to: '/faqs' },
        ],
      },
      {
        title: 'Get Started',
        links: [
          { label: 'Become a Partner / Franchise', to: '/apply' },
          { label: 'Book Consultation', to: '/consultation' },
          { label: 'Contact & Enquiry', to: '/contact' },
          { label: 'Partner Portal Login', to: 'https://partnerportal.lax360.in/', external: true },
          { label: 'LAX360 Corporate Site', to: 'https://lax360.in/', external: true },
        ],
      },
    ],
    legalLinks: [
      { label: 'Privacy Policy', to: '/legal/privacy' },
      { label: 'Terms & Conditions', to: '/legal/terms' },
      { label: 'Cookie Policy', to: '/legal/cookies' },
    ],
  },
};
