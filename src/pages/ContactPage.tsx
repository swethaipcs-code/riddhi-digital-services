import React, { useEffect, useState } from 'react';
import { RIDDHI_CONFIG, SERVICES_LIST } from '../data/riddhiData';
import { FacebookLogo, InstagramLogo, WhatsAppLogo } from '../components/SocialIcons';

interface ContactPageProps {
  preselectedService?: string | null;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  packagePreference: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: preselectedService || 'Social Media Marketing',
    packagePreference: 'Custom Growth Package',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief overview of your goals (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      service: 'Social Media Marketing',
      packagePreference: 'Custom Growth Package',
      message: '',
    });
    setErrors({});
  };

  const whatsappSummaryUrl = RIDDHI_CONFIG.WHATSAPP_LINK;

  return (
    <>
      {/* Contact Hero */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md max-w-4xl">
          <span className="font-label text-label-sm uppercase tracking-wider text-brand-yellow">
            Get Free Consultation
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-on-navy-deep text-balance">
            Let&apos;s Build Your Digital Growth Roadmap
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            Share your business goals, request a custom quotation, or connect directly with our strategists via email
            or WhatsApp.
          </p>
        </div>
      </section>

      {/* Contact Split Section */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Consultation Form */}
          <div className="lg:col-span-7 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl shadow-sm">
            {submitted ? (
              <div className="flex flex-col gap-gutter-lg py-gutter-md">
                <div className="w-14 h-14 rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    check_circle
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Consultation Request Received
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Thank you, <strong className="text-light-on-surface">{formData.fullName}</strong>. Our growth
                    strategists have noted your inquiry for{' '}
                    <strong className="text-brand-navy">{formData.service}</strong> and will reach out to{' '}
                    <span className="underline">{formData.email}</span> within one business day.
                  </p>
                </div>

                <div className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                  <p className="font-label text-label-sm text-brand-navy">Inquiry Summary</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Service: {formData.service} · Plan: {formData.packagePreference}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Phone / WhatsApp: {formData.phone}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-md bg-brand-green text-on-brand-green font-label text-label-md hover:bg-light-secondary transition-colors"
                  >
                    <WhatsAppLogo className="w-4 h-4 shrink-0" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-gutter-md py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-low cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Request a Custom Quote
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Fill out the form below for a free digital presence audit and customized proposal.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="fullName" className="font-label text-label-md text-light-on-surface">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-brand-navy"
                    />
                    {errors.fullName && (
                      <p className="font-body text-body-sm text-light-error">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="company" className="font-label text-label-md text-light-on-surface">
                      Business / Brand Name
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Sharma Enterprises"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-brand-navy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="email" className="font-label text-label-md text-light-on-surface">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-brand-navy"
                    />
                    {errors.email && (
                      <p className="font-body text-body-sm text-light-error">{errors.email}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="phone" className="font-label text-label-md text-light-on-surface">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-brand-navy"
                    />
                    {errors.phone && (
                      <p className="font-body text-body-sm text-light-error">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="service" className="font-label text-label-md text-light-on-surface">
                      Primary Service Interested In
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-brand-navy"
                    >
                      {SERVICES_LIST.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Full-Service Retainer">Full-Service Digital Retainer</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="packagePreference" className="font-label text-label-md text-light-on-surface">
                      Engagement Model
                    </label>
                    <select
                      id="packagePreference"
                      value={formData.packagePreference}
                      onChange={(e) => setFormData({ ...formData, packagePreference: e.target.value })}
                      className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-brand-navy"
                    >
                      <option value="Custom Growth Package">Custom Growth Package</option>
                      <option value="Single Focused Service">Single Focused Service</option>
                      <option value="One-Time Website / Brand Launch">One-Time Website / Brand Launch</option>
                      <option value="Startup Starter Plan">Startup Starter Plan</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="message" className="font-label text-label-md text-light-on-surface">
                    Project Details &amp; Goals *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your business, target audience, website link (if any), and what results you are aiming for..."
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-brand-navy"
                  />
                  {errors.message && (
                    <p className="font-body text-body-sm text-light-error">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-md bg-brand-green text-on-brand-green font-label text-label-lg shadow-sm hover:bg-light-secondary transition-colors cursor-pointer self-start"
                >
                  <span>Submit Consultation Request</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Contact & Downloads */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-brand-navy text-on-brand-navy rounded-xl p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-brand-yellow">
                  Direct Channels
                </span>
                <h2 className="font-headline text-headline-sm text-on-navy-deep">
                  Connect With RIDDHI Directly
                </h2>
              </div>

              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-brand-yellow" aria-hidden="true">
                    mail
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-dark-on-surface-variant">Email</p>
                    <a
                      href={`mailto:${RIDDHI_CONFIG.EMAIL}`}
                      className="font-title text-title-md text-on-navy-deep hover:text-brand-yellow underline"
                    >
                      {RIDDHI_CONFIG.EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-brand-yellow" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-dark-on-surface-variant">Serving Clients Across</p>
                    <p className="font-title text-title-md text-on-navy-deep">{RIDDHI_CONFIG.LOCATION}</p>
                  </div>
                </div>
              </div>

              <a
                href={RIDDHI_CONFIG.WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-green text-on-brand-green font-label text-label-lg hover:bg-light-secondary transition-colors"
              >
                <WhatsAppLogo className="w-5 h-5 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="pt-gutter-md border-t border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-sm text-dark-on-surface-variant">Follow Us</span>
                <div className="flex items-center gap-gutter-sm">
                  <a
                    href={RIDDHI_CONFIG.SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full bg-navy-deep flex items-center justify-center text-on-navy-deep hover:bg-brand-green transition-colors"
                  >
                    <InstagramLogo className="w-5 h-5" />
                  </a>
                  <a
                    href={RIDDHI_CONFIG.SOCIAL_LINKS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full bg-navy-deep flex items-center justify-center text-on-navy-deep hover:bg-brand-green transition-colors"
                  >
                    <FacebookLogo className="w-5 h-5" />
                  </a>
                  <a
                    href={RIDDHI_CONFIG.WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="w-10 h-10 rounded-full bg-navy-deep flex items-center justify-center text-on-navy-deep hover:bg-brand-green transition-colors"
                  >
                    <WhatsAppLogo className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-md shadow-sm">
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                Download Agency Resources
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Review our capabilities overview and package pricing options anytime.
              </p>
              <div className="flex flex-col gap-gutter-sm">
                <a
                  href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-brand-navy text-on-brand-navy font-label text-label-md hover:bg-navy-deep transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>Download Company Brochure (PDF)</span>
                </a>
                <a
                  href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-low transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>Download Packages (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
