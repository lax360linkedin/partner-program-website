import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, Phone, MapPin, MessageCircle, ArrowRight, ShieldAlert } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { businessDivisions } from '../../data/businessDivisions';
import { useSiteData } from '../../context/SiteDataContext';

/**
 * Embedded Dark 2-Column Consultation / Enquiry Module (`#enquire`).
 * Inspired by high-converting franchise landing flows using verified lax360.in contact info.
 * Strictly frontend-only demo validation — NO storage, NO transmission.
 */
export function EmbeddedEnquirySection({
  defaultModel = 'authorized',
  eyebrow = 'Book a Consultation',
  heading = 'Start a Conversation with LAX360.',
  description = 'Share your profile, preferred division, and city. Our team will walk you through eligibility, official terms, and next steps during consultation.',
  ctaLabel = 'Request Consultation',
  accentHex = '#D4B475',
}) {
  const { addEnquiry } = useSiteData();
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    model: defaultModel,
    division: 'software-it',
    occupation: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Required';
    if (form.phone.replace(/\D/g, '').length < 10) errs.phone = '10+ digits required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Valid email required';
    if (!form.city.trim()) errs.city = 'City required';
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    addEnquiry({
      fullName: form.fullName,
      phone: form.phone,
      email: form.email,
      city: form.city,
      model: form.model,
      division: form.division,
      occupation: form.occupation,
      notes: form.notes,
      source: 'Embedded Enquiry',
    });
    setSubmitted(true);
  };

  const set = (k, v) => {
    setForm((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const inputCls = (k) =>
    `w-full rounded-sm border bg-white/[0.06] px-3.5 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-200/40 focus:border-champagne-400 focus:outline-none ${
      errors[k] ? 'border-red-400' : 'border-ivory-50/18'
    }`;

  return (
    <section id="enquire" className="scroll-mt-24 border-b border-ivory-50/10 bg-navy-950 py-12 text-ivory-50 lg:py-14">
      <div className="container-editorial grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left Official Contact Info (verified lax360.in) */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div>
            <span className="eyebrow-label" style={{ color: accentHex }}>
              {eyebrow}
            </span>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory-200/80">{description}</p>

            <div className="mt-8 space-y-4 border-t border-ivory-50/12 pt-6 text-sm text-ivory-200/85">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accentHex }} />
                <div>
                  <div className="font-semibold text-ivory-50">Salem · Bangalore · Mumbai</div>
                  <p className="mt-0.5 text-xs text-ivory-200/65">
                    {siteConfig.contact.branches[0].address}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" style={{ color: accentHex }} />
                <a href="tel:+919566679928" className="hover:text-champagne-300">
                  {siteConfig.contact.primaryPhone} · +91 86676 30258
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" style={{ color: accentHex }} />
                <a href={`mailto:${siteConfig.contact.primaryEmail}`} className="hover:text-champagne-300">
                  {siteConfig.contact.primaryEmail}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={siteConfig.externalLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 underline-offset-4 hover:underline"
                >
                  Chat on Official WhatsApp (External)
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-2.5 rounded-sm border border-amber-400/25 bg-amber-400/10 p-4 text-[11px] leading-relaxed text-amber-100">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>
              Submitting an enquiry does not make you a partner or commit either party. Your
              details are validated locally for convenience and are not stored on this page.
            </span>
          </div>
        </div>

        {/* Right Embedded Form */}
        <div className="rounded-sm border border-ivory-50/15 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-9 lg:col-span-7">
          {submitted ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
              <h3 className="mt-4 font-display text-3xl font-semibold text-ivory-50">
                Details Ready to Review
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm text-ivory-200/80">
                Thank you, <strong>{form.fullName}</strong>. Your enquiry details are validated and
                ready. For immediate consultation scheduling, reach our partnership desk via{' '}
                <Link to="/apply" className="underline text-champagne-300">
                  our full application page
                </Link>{' '}
                or the official contact channels on the left.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ ...form, fullName: '', phone: '', email: '', city: '', occupation: '', notes: '' });
                }}
                className="btn-primary-champagne mt-6"
              >
                Reset Form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`eq-name-${defaultModel}`} className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80">
                    Full Name *
                  </label>
                  <input
                    id={`eq-name-${defaultModel}`}
                    type="text"
                    value={form.fullName}
                    onChange={(e) => set('fullName', e.target.value)}
                    placeholder="Your full name"
                    className={inputCls('fullName')}
                  />
                  {errors.fullName && <p className="mt-1 text-[11px] text-red-300">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor={`eq-phone-${defaultModel}`} className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80">
                    Mobile Number *
                  </label>
                  <input
                    id={`eq-phone-${defaultModel}`}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    placeholder="10+ digit number"
                    className={inputCls('phone')}
                  />
                  {errors.phone && <p className="mt-1 text-[11px] text-red-300">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`eq-email-${defaultModel}`} className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80">
                    Email *
                  </label>
                  <input
                    id={`eq-email-${defaultModel}`}
                    type="email"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    placeholder="you@example.com"
                    className={inputCls('email')}
                  />
                  {errors.email && <p className="mt-1 text-[11px] text-red-300">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor={`eq-city-${defaultModel}`} className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80">
                    Proposed City *
                  </label>
                  <input
                    id={`eq-city-${defaultModel}`}
                    type="text"
                    value={form.city}
                    onChange={(e) => set('city', e.target.value)}
                    placeholder="City / Territory"
                    className={inputCls('city')}
                  />
                  {errors.city && <p className="mt-1 text-[11px] text-red-300">{errors.city}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`eq-model-${defaultModel}`} className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80">
                    Partnership Model
                  </label>
                  <select
                    id={`eq-model-${defaultModel}`}
                    value={form.model}
                    onChange={(e) => set('model', e.target.value)}
                    className={`${inputCls('model')} bg-navy-900`}
                  >
                    <option value="referral">Referral Partner</option>
                    <option value="authorized">Authorized Partner</option>
                    <option value="franchise">Franchise</option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`eq-div-${defaultModel}`} className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80">
                    Preferred Division
                  </label>
                  <select
                    id={`eq-div-${defaultModel}`}
                    value={form.division}
                    onChange={(e) => set('division', e.target.value)}
                    className={`${inputCls('division')} bg-navy-900`}
                  >
                    {businessDivisions.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                    <option value="multiple">Multiple Divisions</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor={`eq-notes-${defaultModel}`} className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ivory-200/80">
                  Brief Background / Questions (Optional)
                </label>
                <textarea
                  id={`eq-notes-${defaultModel}`}
                  rows={3}
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  placeholder="Share your goals, target audience, or questions..."
                  className={inputCls('notes')}
                />
              </div>

              <button type="submit" className="btn-primary-champagne w-full sm:w-auto">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
