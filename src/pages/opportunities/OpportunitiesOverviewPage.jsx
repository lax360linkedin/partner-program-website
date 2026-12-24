import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../../components/motion/FluidShaderCanvas';
import { OfficialServicesShowcase } from '../../components/modules/OfficialServicesShowcase';
import { EmbeddedEnquirySection } from '../../components/modules/EmbeddedEnquirySection';

export default function OpportunitiesOverviewPage() {
  useDocumentMeta({
    title: 'Service Opportunities Overview',
    description:
      'Explore the seven official LAX360 service categories: Education, Digital Marketing, and IT & Software, plus CAD Designing & Training, Artificial Intelligence, IoT, Embedded & Robotics, and Blockchain & Web 3.0 (under development).',
    path: '/opportunities',
  });

  return (
    <div className="bg-ivory-50 text-navy-950">
      <section className="relative overflow-hidden bg-navy-950 pb-14 pt-[96px] text-ivory-50 lg:pt-[100px]">
        <FluidShaderCanvas palette="software-it" className="opacity-80" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: 'Service Opportunities' }]} tone="dark" />
          <div className="mt-5 max-w-3xl">
            <span className="eyebrow-label text-champagne-300">Official Service Portfolio</span>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
              Seven Service Categories. One Business Ecosystem.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ivory-200/80">
              Every LAX360 partnership and franchise opportunity is structured under seven clear
              service categories — three open today and four upcoming divisions currently under
              development.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/partners/referral" className="btn-outline-light">
                Referral Partner
              </Link>
              <Link to="/partners/authorized" className="btn-outline-light">
                Authorized Partner
              </Link>
              <Link to="/franchise" className="btn-primary-champagne">
                <span>Franchise</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <OfficialServicesShowcase mode="opportunities" accentHex="#C49A4B" />

      <EmbeddedEnquirySection
        defaultModel="authorized"
        eyebrow="Opportunity Consultation"
        heading="Explore the Right Service Pathway With Us."
        description="Speak with our team to understand eligibility, partnership options, and launch timelines across all seven service categories."
      />
    </div>
  );
}
