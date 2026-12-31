import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ShieldAlert, ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FluidShaderCanvas } from '../components/motion/FluidShaderCanvas';
import { businessDivisions } from '../data/businessDivisions';
import { siteConfig } from '../config/siteConfig';
import { useSiteData } from '../context/SiteDataContext';

/**
 * Shared frontend-only form powering:
 * - Become a Partner / Franchise (/apply)
 * - Book Consultation (/consultation)
 * - Contact & Enquiry (/contact)
 *
 * Strictly stores NO personal data in localStorage and transmits NOTHING externally.
 */
const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  state: '',
  occupation: '',
  organizationName: '',
  division: 'software-it',
  model: 'authorized',
  experience: '',
  interests: '',
  consultationMethod: 'video',
  proposedLocation: '',
  investmentPreference: '',
  message: '',
  consent: false,
};

export default function ApplicationPage({ mode = 'apply' }) {
  const { addEnquiry } = useSiteData();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [demoPreviewReady, setDemoPreviewReady] = useState(false);

  const metaMap = {
    apply: {
      title: 'Become a Partner / Franchise',
      eyebrow: 'Application & Interest Form',
      heading: 'Start Your LAX360 Partnership Journey.',
      desc: 'Submit your profile, preferred partnership model, and business interests to connect with the LAX360 partnership desk.',
      path: '/apply',
    },
    consultation: {
      title: 'Book Consultation',
      eyebrow: 'Advisory Discussion Request',
      heading: 'Book a Business Consultation.',
      desc: 'Request an exploratory conversation to review partnership suitability, division opportunities, eligibility, and official commercial details.',
      path: '/consultation',
    },
    contact: {
      title: 'Contact & Enquiry',
      eyebrow: 'Direct Programme Desk',
      heading: 'Contact & General Enquiry.',
      desc: 'Reach out with questions regarding Authorized Partner, Referral Partner, Franchise opportunities, or eligible services.',
      path: '/contact',
    },
  };

  const meta = metaMap[mode] || metaMap.apply;
  useDocumentMeta({ title: meta.title, description: meta.desc, path: meta.path });

  useEffect(() => {
    const modelParam = searchParams.get('model');
    if (modelParam && ['authorized', 'referral', 'franchise'].includes(modelParam)) {
      setForm((prev) => ({ ...prev, model: modelParam }));
    }
  }, [searchParams]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (form.phone.replace(/\D/g, '').length < 10)
      next.phone = 'Please enter a valid 10+ digit phone number.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!form.consent)
      next.consent = 'Please acknowledge the consultation and privacy consent below.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    addEnquiry({
      fullName: form.fullName,
      phone: form.phone,
      email: form.email,
      city: form.city,
      state: form.state,
      model: form.model,
      division: form.division,
      occupation: form.occupation,
      organizationName: form.organizationName,
      notes: form.message || form.interests,
      source: mode === 'consultation' ? 'Book Consultation' : mode === 'contact' ? 'Contact Enquiry' : 'Partner Application',
    });
    setDemoPreviewReady(true);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const fieldCls = (name) =>
    `mt-1.5 w-full rounded-sm border bg-ivory-50 px-3.5 py-2.5 text-sm text-navy-950 focus:border-champagne-500 focus:outline-none ${
      errors[name] ? 'border-red-600' : 'border-navy-950/20'
    }`;

  return (
    <div className="bg-ivory-50 text-navy-950">
      <section className="relative overflow-hidden bg-navy-950 pb-12 pt-[96px] text-ivory-50 lg:pb-14 lg:pt-[100px]">
        <FluidShaderCanvas palette="referral" className="opacity-75" />
        <div className="container-editorial relative z-10">
          <Breadcrumbs items={[{ label: meta.title }]} tone="dark" />
          <div className="mt-5 max-w-3xl">
            <span className="eyebrow-label text-champagne-300">{meta.eyebrow}</span>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight sm:text-6xl">
              {meta.heading}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ivory-200/80">{meta.desc}</p>
          </div>
        </div>
      </section>

      <div className="border-b border-amber-700/20 bg-amber-50">
        <div className="container-editorial flex items-start gap-3 py-3.5 text-xs leading-relaxed text-amber-950 sm:text-sm">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            Submitting an enquiry does not make you a partner or commit either party. Final
            eligibility, territory availability, and commercial terms are confirmed during your
            consultation with LAX360 Pvt Ltd.
          </p>
        </div>
      </div>

      <section className="py-16 lg:py-20">
        <div className="container-editorial grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {demoPreviewReady ? (
              <div className="rounded-sm border border-navy-950/15 bg-white p-8 shadow-editorial sm:p-10">
                <div className="inline-flex items-center gap-2 rounded-sm bg-amber-100 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-950">
                  <CheckCircle2 className="h-4 w-4 text-amber-700" />
                  <span>Enquiry Details Validated</span>
                </div>
                <h2 className="mt-4 font-display text-4xl font-semibold text-navy-950">
                  Enquiry Summary Prepared
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy-900/75">
                  Thank you, <strong>{form.fullName}</strong>. Your enquiry details for{' '}
                  <strong>{form.model.toUpperCase()}</strong> ({form.division}) are validated and
                  ready. Please connect with our partnership desk at{' '}
                  <a href="mailto:admin@lax360.in" className="font-semibold underline">
                    admin@lax360.in
                  </a>{' '}
                  or <strong>+91 95666 79928</strong> to finalize your consultation slot.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDemoPreviewReady(false);
                      setForm(INITIAL_FORM);
                    }}
                    className="btn-primary-navy"
                  >
                    Clear &amp; Start Over
                  </button>
                  <Link to="/partners/compare" className="btn-outline-dark">
                    Compare Models <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 rounded-sm border border-navy-950/12 bg-white p-7 shadow-sm sm:p-10"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setField('fullName', e.target.value)}
                      className={fieldCls('fullName')}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setField('email', e.target.value)}
                      className={fieldCls('email')}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setField('phone', e.target.value)}
                      className={fieldCls('phone')}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="city" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      City *
                    </label>
                    <input
                      id="city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setField('city', e.target.value)}
                      className={fieldCls('city')}
                      aria-invalid={Boolean(errors.city)}
                    />
                    {errors.city && <p className="mt-1 text-xs text-red-700">{errors.city}</p>}
                  </div>
                  <div>
                    <label htmlFor="state" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      State *
                    </label>
                    <input
                      id="state"
                      type="text"
                      value={form.state}
                      onChange={(e) => setField('state', e.target.value)}
                      className={fieldCls('state')}
                      aria-invalid={Boolean(errors.state)}
                    />
                    {errors.state && <p className="mt-1 text-xs text-red-700">{errors.state}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="model" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Preferred Partnership Model
                    </label>
                    <select
                      id="model"
                      value={form.model}
                      onChange={(e) => setField('model', e.target.value)}
                      className={fieldCls('model')}
                    >
                      <option value="authorized">Authorized Partner</option>
                      <option value="referral">Referral Partner</option>
                      <option value="franchise">Franchise</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="division" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Preferred Business Division
                    </label>
                    <select
                      id="division"
                      value={form.division}
                      onChange={(e) => setField('division', e.target.value)}
                      className={fieldCls('division')}
                    >
                      {businessDivisions.map((d) => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                      <option value="multiple">Multiple Divisions</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="occupation" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Current Occupation / Profile
                    </label>
                    <input
                      id="occupation"
                      type="text"
                      value={form.occupation}
                      onChange={(e) => setField('occupation', e.target.value)}
                      placeholder="e.g., Consultant, Entrepreneur, Freelancer"
                      className={fieldCls('occupation')}
                    />
                  </div>
                  <div>
                    <label htmlFor="organizationName" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Organization Name (Optional)
                    </label>
                    <input
                      id="organizationName"
                      type="text"
                      value={form.organizationName}
                      onChange={(e) => setField('organizationName', e.target.value)}
                      className={fieldCls('organizationName')}
                    />
                  </div>
                </div>

                {/* Conditional Franchise Fields */}
                {form.model === 'franchise' && (
                  <div className="grid grid-cols-1 gap-5 rounded-sm border border-champagne-500/40 bg-ivory-100/70 p-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="proposedLocation" className="text-xs font-semibold uppercase tracking-[0.12em]">
                        Proposed Franchise City / Area (Optional)
                      </label>
                      <input
                        id="proposedLocation"
                        type="text"
                        value={form.proposedLocation}
                        onChange={(e) => setField('proposedLocation', e.target.value)}
                        className={fieldCls('proposedLocation')}
                      />
                    </div>
                    <div>
                      <label htmlFor="investmentPreference" className="text-xs font-semibold uppercase tracking-[0.12em]">
                        Investment Comfort Note (Optional)
                      </label>
                      <input
                        id="investmentPreference"
                        type="text"
                        value={form.investmentPreference}
                        onChange={(e) => setField('investmentPreference', e.target.value)}
                        placeholder="Discussed confidentially during consultation"
                        className={fieldCls('investmentPreference')}
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="consultationMethod" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Preferred Consultation Method
                    </label>
                    <select
                      id="consultationMethod"
                      value={form.consultationMethod}
                      onChange={(e) => setField('consultationMethod', e.target.value)}
                      className={fieldCls('consultationMethod')}
                    >
                      <option value="video">Online Video Consultation</option>
                      <option value="phone">Phone Call</option>
                      <option value="in-person">In-Person Meeting (By Appointment)</option>
                      <option value="email">Email Follow-Up</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="experience" className="text-xs font-semibold uppercase tracking-[0.12em]">
                      Relevant Experience (Optional)
                    </label>
                    <input
                      id="experience"
                      type="text"
                      value={form.experience}
                      onChange={(e) => setField('experience', e.target.value)}
                      placeholder="Brief background summary"
                      className={fieldCls('experience')}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="interests" className="text-xs font-semibold uppercase tracking-[0.12em]">
                    Business Interests &amp; Questions (Optional)
                  </label>
                  <textarea
                    id="interests"
                    rows={4}
                    value={form.interests}
                    onChange={(e) => setField('interests', e.target.value)}
                    placeholder="Share which services, regions, or partnership questions you would like to discuss..."
                    className={fieldCls('interests')}
                  />
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-navy-900/80">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setField('consent', e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-navy-950"
                    />
                    <span>
                      Submitting this enquiry does not create a binding agreement. I have reviewed the{' '}
                      <Link to="/legal/privacy" className="underline hover:text-navy-950">
                        Privacy Policy
                      </Link>{' '}
                      and{' '}
                      <Link to="/legal/terms" className="underline hover:text-navy-950">
                        Terms &amp; Conditions
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent && <p className="mt-1 text-xs text-red-700">{errors.consent}</p>}
                </div>

                <button type="submit" className="btn-primary-champagne">
                  <span>Submit Application Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-sm bg-navy-950 p-7 text-ivory-50">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-300">
                What Happens Next
              </span>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-ivory-200/80">
                <li>1. Initial profile review against your selected model.</li>
                <li>2. Scheduled exploratory consultation with LAX360.</li>
                <li>3. Transparent discussion of official terms &amp; eligibility.</li>
                <li>4. Formal documentation &amp; onboarding upon approval.</li>
              </ul>
            </div>
            <div className="rounded-sm border border-navy-950/12 bg-white p-7 text-xs leading-relaxed text-navy-900/75">
              <h3 className="font-display text-2xl font-semibold text-navy-950">
                Official LAX360 Offices
              </h3>
              <div className="mt-4 space-y-4">
                {siteConfig.contact.branches.map((b) => (
                  <div key={b.city} className="border-b border-navy-950/10 pb-3 last:border-0 last:pb-0">
                    <div className="font-semibold text-navy-950">{b.city}</div>
                    <p className="mt-0.5 text-[11px] leading-relaxed">{b.address}</p>
                    <p className="mt-1 text-[11px] font-medium text-navy-900">
                      {b.phones.join(' · ')} · {b.email}
                    </p>
                    {b.hours && <p className="mt-0.5 text-[11px] text-champagne-600">Hours: {b.hours}</p>}
                  </div>
                ))}
              </div>
              <p className="mt-4 border-t border-navy-950/10 pt-3 text-[11px] text-navy-900/60">
                Never submit Aadhaar, PAN, passport, bank details, or payment card information
                through initial public enquiry forms.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
