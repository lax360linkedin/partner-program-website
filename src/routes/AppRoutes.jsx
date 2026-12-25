import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import PartnersOverviewPage from '../pages/partners/PartnersOverviewPage';
import AuthorizedPartnerPage from '../pages/partners/AuthorizedPartnerPage';
import ReferralPartnerPage from '../pages/partners/ReferralPartnerPage';
import CompareProgramsPage from '../pages/partners/CompareProgramsPage';
import FranchiseOverviewPage from '../pages/franchise/FranchiseOverviewPage';
import OpportunityDeepDivePage from '../pages/OpportunityDeepDivePage';
import OpportunitiesOverviewPage from '../pages/opportunities/OpportunitiesOverviewPage';
import DivisionDetailPage from '../pages/opportunities/DivisionDetailPage';
import CataloguePage from '../pages/services/CataloguePage';
import OfferingDetailPage from '../pages/services/OfferingDetailPage';
import InvestmentEarningsPage from '../pages/InvestmentEarningsPage';
import ApplicationPage from '../pages/ApplicationPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import {
  EligibilityPage,
  SupportPage,
  HowItWorksPage,
  NetworkPage,
  SuccessStoriesPage,
  ResourcesPage,
  FaqsPage,
  LegalPage,
} from '../pages/SecondaryPages';

function NotFoundPage() {
  return (
    <div className="container-editorial pb-24 pt-[124px] text-center">
      <span className="eyebrow-label justify-center text-champagne-600">404</span>
      <h1 className="mt-4 font-display text-5xl font-semibold text-navy-950">Page Not Found</h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-navy-900/70">
        The requested route does not exist in the LAX360 Partner &amp; Franchise Program website.
      </p>
      <Link to="/" className="btn-primary-champagne mt-8">
        Return to Home
      </Link>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* Partnership Models */}
      <Route path="/partners" element={<PartnersOverviewPage />} />
      <Route path="/partners/authorized" element={<AuthorizedPartnerPage />} />
      <Route path="/partners/authorized/:division" element={<OpportunityDeepDivePage modelProp="authorized" />} />
      <Route path="/partners/referral" element={<ReferralPartnerPage />} />
      <Route path="/partners/referral/:division" element={<OpportunityDeepDivePage modelProp="referral" />} />
      <Route path="/partners/compare" element={<CompareProgramsPage />} />

      {/* Franchise */}
      <Route path="/franchise" element={<FranchiseOverviewPage />} />
      <Route path="/franchise/:division" element={<OpportunityDeepDivePage modelProp="franchise" />} />

      {/* Business Opportunities & Divisions */}
      <Route path="/opportunities" element={<OpportunitiesOverviewPage />} />
      <Route path="/opportunities/software-it" element={<DivisionDetailPage slug="software-it" />} />
      <Route path="/opportunities/ai-automation" element={<DivisionDetailPage slug="ai-automation" />} />
      <Route path="/opportunities/education-training" element={<DivisionDetailPage slug="education-training" />} />
      <Route path="/opportunities/digital-marketing" element={<DivisionDetailPage slug="digital-marketing" />} />

      {/* Products & Services Catalogue + Detail */}
      <Route path="/products-services" element={<CataloguePage />} />
      <Route path="/products-services/:slug" element={<OfferingDetailPage />} />

      {/* Commercial & Enablement */}
      <Route path="/investment-earnings" element={<InvestmentEarningsPage />} />
      <Route path="/eligibility" element={<EligibilityPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/network" element={<NetworkPage />} />
      <Route path="/success-stories" element={<SuccessStoriesPage />} />
      <Route path="/resources" element={<ResourcesPage />} />
      <Route path="/faqs" element={<FaqsPage />} />

      {/* Applications & Enquiries */}
      <Route path="/apply" element={<ApplicationPage mode="apply" />} />
      <Route path="/consultation" element={<ApplicationPage mode="consultation" />} />
      <Route path="/contact" element={<ApplicationPage mode="contact" />} />

      {/* Legal Draft Interfaces */}
      <Route path="/legal/privacy" element={<LegalPage type="privacy" />} />
      <Route path="/legal/terms" element={<LegalPage type="terms" />} />
      <Route path="/legal/cookies" element={<LegalPage type="cookies" />} />
      <Route path="/admin" element={<AdminDashboardPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
