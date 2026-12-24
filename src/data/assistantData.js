/**
 * Predefined demonstration responses for the LAX360 AI Partnership Assistant UI.
 * Prepared structurally for future RAG-based knowledge integration without live AI API keys.
 */
export const assistantLanguages = [
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'tanglish', label: 'Tanglish' },
];

export const assistantWelcome = {
  en: "Hello! Welcome to LAX360. I'm here to help you explore partnership models, franchise opportunities, products, services, business requirements and earning opportunities. How can I assist you today?",
  ta: 'வணக்கம்! LAX360-க்கு வரவேற்கிறோம். பார்ட்னர்ஷிப் மாதிரிகள், ஃபிரான்சைஸ் வாய்ப்புகள், சேவைகள் மற்றும் தகுதி விவரங்களை அறிய நான் உதவத் தயாராக உள்ளேன். இன்று நான் உங்களுக்கு எப்படி உதவலாம்?',
  tanglish:
    'Vanakkam! LAX360-ku welcome. Partnership models, franchise opportunities, services, matrum onboarding pathi therinjikka naan help panren. Ungalukku enna detail venum?',
};

export const assistantSuggestedQuestions = [
  'Which partnership model is suitable for me?',
  'What is an Authorized Partner?',
  'How does the Referral Partner Program work?',
  'What franchise opportunities are available?',
  'Explore Software & IT opportunities.',
  'Explore AI & Automation opportunities.',
  'How can I become a partner?',
  'What are the investment requirements?',
  'Talk to the LAX360 team.',
];

export const assistantResponses = [
  {
    keywords: ['which', 'suitable', 'right model', 'compare', 'difference', 'fit'],
    en: 'The right model depends on how hands-on you want to be:\n• Referral Partner: Lightweight network introductions — LAX360 handles sales and delivery.\n• Authorized Partner: Opportunity development and sales coordination alongside LAX360.\n• Franchise: Establish and operate a dedicated local LAX360 business in your territory.\n\nTry our Partnership Model Finder for a quick non-binding suggestion.',
    ta: 'உங்கள் ஈடுபாட்டின் அடிப்படையில் சரியான மாதிரி மாறுபடும்:\n• Referral Partner: உங்கள் தொடர்புகளை அறிமுகப்படுத்துங்கள்; விற்பனை மற்றும் சேவையை LAX360 கவனித்துக் கொள்ளும்.\n• Authorized Partner: வாய்ப்புகளை உருவாக்கி விற்பனை ஒருங்கிணைப்பில் ஈடுபடலாம்.\n• Franchise: உள்ளூரில் தனி LAX360 வணிக மையத்தை அமைத்து நடத்தும் வாய்ப்பு.',
    tanglish:
      'Unga involvement level base panni select pannalam:\n• Referral Partner: Simple network intro — sales & delivery full-ah LAX360 paathukkum.\n• Authorized Partner: Lead generation & sales coordination with LAX360 team.\n• Franchise: Dedicated local LAX360 business setup in your territory.',
    links: [
      { label: 'Compare Models & Finder', to: '/partners/compare' },
      { label: 'Partnership Overview', to: '/partners' },
    ],
  },
  {
    keywords: ['authorized'],
    en: 'Authorized Partners identify potential customers, promote eligible products and services, and coordinate discovery meetings with LAX360’s technical teams. Official quotations, payment verification, contracts, and delivery remain managed solely by LAX360 Pvt Ltd.',
    ta: 'Authorized Partners தகுதியான சேவைகளை ஊக்குவித்து, வாடிக்கையாளர்களின் தேவைகளை அடையாளம் கண்டு, LAX360 குழுவுடன் விற்பனை ஒருங்கிணைப்பு செய்கின்றனர். அதிகாரப்பூர்வ கொட்டேஷன் மற்றும் சேவை வழங்கல் LAX360-ன் கட்டுப்பாட்டில் இருக்கும்.',
    tanglish:
      'Authorized Partners customers-ai identify panni, eligible services promote pannuvanga, apram discovery calls coordinate pannuvanga. Official quotation, payment verification, delivery ellam LAX360 Pvt Ltd dhaan handle pannum.',
    links: [
      { label: 'Explore Authorized Partner', to: '/partners/authorized' },
      { label: 'Apply as Authorized Partner', to: '/apply?model=authorized' },
    ],
  },
  {
    keywords: ['referral', 'refer'],
    en: 'As a Referral Partner, you introduce genuine contacts from your network who need eligible software, AI, training, or digital marketing solutions. LAX360 handles consultation, quotations, and delivery—and eligible conversions follow approved commission rules. Status can be tracked via partnerportal.lax360.in where enabled.',
    ta: 'Referral Partner ஆக, உங்கள் அறிமுக வட்டத்திலுள்ள வாடிக்கையாளர்களை LAX360-க்கு அறிமுகப்படுத்தலாம். ஆலோசனை முதல் சேவை வழங்கல் வரை அனைத்தையும் LAX360 கவனிக்கும். தகுதியான வெற்றிகரமான மாற்றங்களுக்கு அங்கீகரிக்கப்பட்ட கமிஷன் பொருந்தும்.',
    tanglish:
      'Referral Partner-ah unga personal/professional network contacts-ai LAX360-ku introduce pannalam. Consultation, quotes, delivery ellam LAX360 handle pannum. Eligible conversion-ku approved rules padi commission irukkum.',
    links: [
      { label: 'Explore Referral Partner', to: '/partners/referral' },
      { label: 'Apply as Referral Partner', to: '/apply?model=referral' },
    ],
  },
  {
    keywords: ['franchise'],
    en: 'LAX360 Franchise opportunities are available across Education, Digital Marketing, and IT & Software. Investment details, fees, territory terms, and infrastructure requirements are discussed individually during consultation and confirmed in the signed Franchise Agreement.',
    ta: 'LAX360 ஃபிரான்சைஸ் வாய்ப்புகள் Education, Digital Marketing மற்றும் IT & Software பிரிவுகளில் கிடைக்கின்றன. முதலீடு, கட்டணங்கள் மற்றும் பிராந்திய விவரங்கள் ஆலோசனையின் போது பகிரப்படும்.',
    tanglish:
      'LAX360 Franchise opportunities Education, Digital Marketing & IT & Software divisions-la available-ah irukku. Investment details, fees & territory terms consultation-la share pannuvanga.',
    links: [
      { label: 'Franchise Overview', to: '/franchise' },
      { label: 'Book Franchise Consultation', to: '/consultation?model=franchise' },
    ],
  },
  {
    keywords: ['software', 'it', 'website', 'app', 'crm', 'erp', 'saas'],
    en: 'Our Software & IT Services division covers enterprise software, websites & e-commerce, web/mobile apps, SaaS & headless APIs, CRM/ERP/billing systems, IT consulting, and ongoing maintenance. Each offering clearly lists which partnership models are applicable.',
    ta: 'Software & IT பிரிவில் Enterprise மென்பொருள், இணையதளங்கள், மொபைல் செயலிகள், SaaS, CRM/ERP, பில்லிங் மற்றும் IT ஆலோசனை சேவைகள் அடங்கும்.',
    tanglish:
      'Software & IT division-la enterprise software, websites, e-commerce, mobile apps, SaaS, CRM/ERP/billing & IT consulting services irukku.',
    links: [
      { label: 'Software & IT Opportunities', to: '/opportunities/software-it' },
      { label: 'Browse Catalogue', to: '/products-services' },
    ],
  },
  {
    keywords: ['ai', 'automation', 'chatbot', 'rag', 'agent'],
    en: 'AI & Automation focuses on practical business value: AI chatbots, intelligent assistants, workflow automation, RAG-based knowledge assistants, document intelligence, and custom AI integrations—explained without unnecessary technical jargon.',
    ta: 'AI & Automation பிரிவு AI சாட்பாட்கள், பணிப்பாய்வு ஆட்டோமேஷன், RAG அறிவு உதவியாளர்கள் மற்றும் ஆவண நுண்ணறிவு சேவைகளை எளிமையான வணிகப் பயன்களுடன் வழங்குகிறது.',
    tanglish:
      'AI & Automation division-la AI chatbots, workflow automation, RAG knowledge assistants, document intelligence & custom AI integrations ellam practical business outcome-oda offer panrom.',
    links: [
      { label: 'AI & Automation Opportunities', to: '/opportunities/ai-automation' },
    ],
  },
  {
    keywords: ['become', 'join', 'apply', 'onboard', 'how can i'],
    en: 'Our onboarding journey follows 8 clear steps: Explore Partnership Models → Select a Business Division → Submit Your Application → Consultation → Verification → Review Agreement → Approval → Begin Onboarding.',
    ta: 'இணையும் செயல்முறை: வாய்ப்புகளை அறிக → பிரிவைத் தேர்ந்தெடுக்கவும் → விண்ணப்பம் → ஆலோசனை → சரிபார்ப்பு → ஒப்பந்தம் → ஒப்புதல் → தொடக்கம்.',
    tanglish:
      'Joining process simple: Explore Models → Select Division → Submit Application → Consultation → Verification → Agreement → Approval → Start Onboarding.',
    links: [
      { label: 'View How It Works', to: '/how-it-works' },
      { label: 'Open Application Form', to: '/apply' },
    ],
  },
  {
    keywords: ['investment', 'fee', 'earning', 'commission', 'roi', 'cost', 'price'],
    en: 'To remain completely transparent, LAX360 does not publish fixed commission percentages, franchise fees, or guaranteed earnings online. You can plan your own estimates using our Referral Partner, Authorized Partner, and Franchise calculators on the Investment & Earnings page; official figures are shared during consultation.',
    ta: 'வெளிப்படைத்தன்மைக்காக, அங்கீகரிக்கப்படாத கமிஷன் சதவீதங்கள் அல்லது ஃபிரான்சைஸ் கட்டணங்கள் இதில் காட்டப்படவில்லை. Investment & Earnings பக்கத்தில் உங்கள் சொந்த அனுமானங்களுடன் கணக்கிட்டுப் பார்க்கலாம்.',
    tanglish:
      'Transparency-kaga fake commission percentages or unapproved fees inga show pannala. Investment & Earnings page-la unga own inputs vachi scenario explore pannalam; official figures consultation-la mattum dhaan share pannuvanga.',
    links: [
      { label: 'Investment & Earnings Tool', to: '/investment-earnings' },
    ],
  },
  {
    keywords: ['talk', 'human', 'team', 'contact', 'consultation', 'call'],
    en: 'I can guide you directly to the Consultation Request or Contact & Enquiry interface. Note that direct phone/email transmission is disabled in this frontend demonstration preview until backend integration is connected.',
    ta: 'நேரடி ஆலோசனைக்கு Consultation அல்லது Contact பக்கத்தைப் பார்வையிடலாம். இது Frontend டெமோ பதிப்பு என்பதால் தகவல்கள் நேரடியாக அனுப்பப்படாது.',
    tanglish:
      'Direct-ah LAX360 team kooda connect panna Book Consultation or Contact page-ku pogalam. Indha preview frontend-only mode-la irukku, so data live-ah send aagathu.',
    links: [
      { label: 'Book a Consultation', to: '/consultation' },
      { label: 'Contact & Enquiry', to: '/contact' },
    ],
  },
];

export const assistantFallback = {
  en: 'Thank you for your question! As this is a predefined frontend demonstration assistant (not connected to a live AI model), I recommend exploring our Partnership Comparison, Products & Services Catalogue, or booking a consultation for tailored guidance.',
  ta: 'உங்கள் கேள்விக்கு நன்றி! இது முன்வரையறுக்கப்பட்ட Frontend டெமோ உதவியாளர் (நேரடி AI மாதிரி அல்ல). மேலும் விவரங்களுக்கு ஒப்பீடு, சேவைப் பட்டியல் அல்லது ஆலோசனை பக்கத்தைப் பார்வையிடவும்.',
  tanglish:
    'Question-ku thanks! Idhu predefined frontend demo assistant (live AI model connect aagala). Detailed guidance-ku Comparison page, Catalogue, illana Book Consultation try pannunga.',
  links: [
    { label: 'FAQs', to: '/faqs' },
    { label: 'Products & Services', to: '/products-services' },
    { label: 'Book Consultation', to: '/consultation' },
  ],
};
