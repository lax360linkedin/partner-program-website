# LAX360 Partner & Franchise Website (Frontend Only)

Public-facing frontend for the **LAX360 Partner & Franchise Program**, operated by **LAX360 Pvt Ltd**.

## Tech Stack
- **React 18** + **Vite** (JavaScript / JSX only — no TypeScript)
- **React Router v6**
- **Tailwind CSS v3**
- **GSAP + ScrollTrigger**
- **Motion for React (`motion`)**
- **Three.js / React Three Fiber / React Three Drei**
- **Lucide React**

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Architecture & Content Management Readiness
- `src/config/siteConfig.js` — Brand identity, logo, navigation mega-menus, footer links, external portal URL, SEO defaults.
- `src/config/themeConfig.js` — Page-specific visual identities.
- `src/data/assetRegistry.js` — Centralized local image registry (ready for future Admin Panel replacement).
- `src/data/partnershipModels.js` — Authorized Partner, Referral Partner, Franchise copy, workflows, responsibilities, support.
- `src/data/businessDivisions.js` — 4 active divisions + 3 upcoming (under development) divisions.
- `src/data/catalogueData.js` — Structured product/service/programme catalogue powering list & detail pages.
- `src/data/comparisonData.js` — Side-by-side comparison matrix + non-binding Partnership Model Finder rules.
- `src/data/faqData.js` — Searchable, categorized FAQs.
- `src/data/resourcesData.js` — Preview resource index pending official PDF uploads.
- `src/data/assistantData.js` — Predefined EN / தமிழ் / Tanglish demo assistant responses (RAG-ready UI).

## External & Local Assets
- **Official Logo**: `src/assets/lax360-logo.jpg` (user-supplied official LAX360 Pvt Ltd logo).
- **Editorial Photography**: Original locally bundled assets inside `src/assets/images/` (zero watermarks, zero external CDN dependencies).

## Pending Backend Integrations (Future Phase)
1. Form submission APIs for `/apply`, `/consultation`, and `/contact` with secure storage & notifications.
2. Live AI Partnership Assistant backend (RAG knowledge retrieval + multilingual LLM endpoint).
3. Admin Panel CMS integration for dynamic page copy, images, section ordering, and SKU availability.
4. Official PDF brochure uploads and signed download links for `/resources`.
5. Analytics / consent management wired to approved cookie opt-in settings.

## Business Information Requiring Official Approval Before Launch
- Registered office address, official partnership phone numbers, and active desk emails.
- Approved commission structures, joining fees (if any), franchise packages, royalty terms, and territory rules.
- Official proprietary software SKU names and approved third-party partner lists.
- Verified testimonials, partner stories, certifications, awards, and official corporate affiliations.
- Legally reviewed Privacy Policy, Terms & Conditions, and Cookie Policy documents.
- Official active franchise location directory (if/when branches launch).
