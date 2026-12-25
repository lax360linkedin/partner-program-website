export const comparisonRows = [
  {
    criterion: 'Primary Role',
    authorized: 'Business development, lead generation, customer communication & sales coordination',
    referral: 'Network introductions & consent-based lead referrals',
    franchise: 'Own & operate an approved local LAX360 business in an agreed territory',
  },
  {
    criterion: 'Independent Centre / Delivery',
    authorized: 'No independent delivery centre (except Education Authorized Training Centres)',
    referral: 'No centre to operate — LAX360 handles everything post-intro',
    franchise: 'Yes — own premises, team & investment following LAX360 standards',
  },
  {
    criterion: 'Sales & Quotations',
    authorized: 'Coordinates discovery/demos; LAX360 prepares official quotes & collects payments',
    referral: 'Not required — handled entirely by LAX360',
    franchise: 'Local operations aligned to executed Franchise Agreement',
  },
  {
    criterion: 'Earning Model',
    authorized: 'Commission based on approved product, service, deal & agreement',
    referral: 'Eligible commission when approved referral conditions are met',
    franchise: 'From local business operations (not guaranteed); commission N/A',
  },
  {
    criterion: 'Package Investment / Registration',
    authorized: '₹50,000 Authorized Partner package (registration, training, branding & tools)',
    referral: 'Free on general/IT pages (confirm Education Referral FAQ Q18 policy)',
    franchise: '₹5L, ₹10L & ₹25L packages (terms confirmed in signed Franchise Agreement)',
  },
  {
    criterion: 'Settlement & Payout Rules',
    authorized: 'First valid lead · Monthly bank/UPI payout · No minimum payout',
    referral: 'First valid lead · Monthly bank/UPI payout · No minimum payout',
    franchise: 'Not applicable (local business revenue model)',
  },
  {
    criterion: 'Customer Payment Rule',
    authorized: 'Must NOT collect advances/fees without prior written company authorization',
    referral: 'Never collects customer payments',
    franchise: 'Governed strictly by executed Franchise Agreement',
  },
  {
    criterion: 'Infrastructure & Staffing',
    authorized: 'No office required (except Education training classrooms)',
    referral: 'Minimal — phone/internet access only',
    franchise: 'Division-specific office/lab & team (IT Franchise: no full local dev team needed)',
  },
  {
    criterion: 'Support & Branding Kit',
    authorized: 'Consultation, knowledge, brand kit, pre-sales & demo coordination',
    referral: 'Overview guides, sharing creatives & lead status tracking',
    franchise: 'Onboarding, signage standards, brand kit, training & IT centralized delivery',
  },
  {
    criterion: 'Portal Features',
    authorized: 'IT Authorized Portal & Education CRM (where available / subject to readiness)',
    referral: 'IT Referral Portal & 9-stage status tracking (where available)',
    franchise: 'Education CRM where ready; franchise portal modules not assumed live yet',
  },
];

export const finderQuestions = [
  {
    id: 'involvement',
    question: 'What level of day-to-day involvement do you prefer?',
    options: [
      { value: 'light', label: 'Lightweight & flexible — introduce contacts when opportunities arise', score: { referral: 3, authorized: 1, franchise: 0 } },
      { value: 'active', label: 'Active sales coordination — meet prospects and help shape opportunities', score: { authorized: 3, referral: 1, franchise: 1 } },
      { value: 'full', label: 'Full business ownership — run a dedicated local centre and team', score: { franchise: 3, authorized: 1 } },
    ],
  },
  {
    id: 'network',
    question: 'How would you describe your existing business or professional network?',
    options: [
      { value: 'personal', label: 'Personal contacts, campus peers, or niche circles (incl. Student Ambassador)', score: { referral: 3, authorized: 1, franchise: 0 } },
      { value: 'b2b', label: 'Active relationships with SME founders, clinics, colleges, or corporate buyers', score: { authorized: 3, referral: 2, franchise: 1 } },
      { value: 'local', label: 'Strong regional presence and capacity to build a local market hub', score: { franchise: 3, authorized: 2, referral: 0 } },
    ],
  },
  {
    id: 'ownership',
    question: 'Are you looking to establish dedicated physical commercial premises?',
    options: [
      { value: 'no', label: 'No — I prefer operating without physical office setup', score: { referral: 2, authorized: 2, franchise: 0 } },
      { value: 'maybe', label: 'Possibly later — I want to start lean and grow first', score: { authorized: 3, referral: 1, franchise: 1 } },
      { value: 'yes', label: 'Yes — I want to evaluate a physical Education, Digital Marketing, or IT centre', score: { franchise: 4, authorized: 0, referral: 0 } },
    ],
  },
  {
    id: 'investment',
    question: 'What best reflects your current investment comfort for evaluation?',
    options: [
      { value: 'minimal', label: 'Prefer minimal commitment while learning the ecosystem', score: { referral: 3, authorized: 1, franchise: 0 } },
      { value: 'moderate', label: 'Ready to invest time and business-development effort', score: { authorized: 3, referral: 1, franchise: 0 } },
      { value: 'expansion', label: 'Open to discussing structured commercial establishment capital', score: { franchise: 3, authorized: 1, referral: 0 } },
    ],
  },
  {
    id: 'division',
    question: 'Which business division interests you most?',
    options: [
      { value: 'software-it', label: 'Software & IT Services (incl. AI Workflow Automations)', score: { authorized: 1, referral: 1, franchise: 1 } },
      { value: 'ai-automation', label: 'AI & Automation (Live Workflows & Planned AI Division)', score: { authorized: 1, referral: 1, franchise: 0 } },
      { value: 'education-training', label: 'Education & Training (Certification Courses)', score: { authorized: 1, referral: 1, franchise: 2 } },
      { value: 'digital-marketing', label: 'Digital Marketing', score: { authorized: 1, referral: 1, franchise: 1 } },
    ],
  },
];
