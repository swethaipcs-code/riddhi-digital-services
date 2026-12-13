import React, { useState } from 'react';
import {
  ABOUT_HIGHLIGHTS,
  ADVANTAGE_PILLARS,
  FAQ_LIST,
  INDUSTRIES_LIST,
  PageRoute,
  PORTFOLIO_WORKS,
  RIDDHI_CONFIG,
  SERVICES_LIST,
  TEAM_MEMBERS,
  TESTIMONIALS_LIST,
} from '../data/riddhiData';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
  onSelectProject?: (projectId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProject }) => {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const featuredWorks = PORTFOLIO_WORKS.filter((w) => w.featuredOnHome);

  const handlePrevTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS_LIST.length) % TESTIMONIALS_LIST.length);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS_LIST.length);
  };

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start bg-brand-navy border border-dark-outline-variant rounded-full px-gutter-md py-gutter-xs">
              <span className="material-symbols-outlined text-brand-yellow text-title-md" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-md text-on-brand-navy">
                Creative Strategies. Smart Marketing. Measurable Growth.
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-navy-deep text-balance">
              Grow Your Business. Amplify Your Digital Presence.
            </h1>

            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              Your Growth Partner in the Digital World. We help businesses build powerful brands, reach the right
              audience, generate quality leads and achieve measurable growth through strategic digital marketing.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-green text-on-brand-green font-label text-label-lg shadow-sm hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
              >
                <span>Get Free Consultation</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-md bg-brand-navy text-on-brand-navy border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-bright transition-colors duration-state-change cursor-pointer"
              >
                <span>Explore Our Services</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('works')}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-md font-label text-label-lg text-brand-yellow hover:underline cursor-pointer"
              >
                <span>View Our Portfolio</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  open_in_new
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-dark-outline-variant bg-brand-navy shadow-lg">
              <SmartImage
                src={RIDDHI_CONFIG.IMAGES.hero}
                alt="RIDDHI Digital Services analytics dashboard, social media growth, Google Ads performance, and creative campaign showcase"
                fallbackLabel="Digital Marketing & Growth Showcase"
                fallbackIcon="monitoring"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SUMMARY SECTION */}
      <section className="py-section-sm md:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">
                About RIDDHI
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                More Than Marketing. We Build Digital Growth.
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-navy hover:text-brand-green transition-colors duration-state-change self-start cursor-pointer"
              >
                <span>Read Our Full Story</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                RIDDHI DIGITAL SERVICES is a creative digital marketing agency dedicated to helping businesses establish
                a strong online presence. We combine strategic thinking, creative storytelling, modern technology and
                data-driven marketing to deliver impactful digital experiences. From building brand identities to
                generating leads and increasing online visibility, we provide end-to-end digital solutions that help
                businesses grow confidently.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                <div className="bg-light-surface-container-low rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm text-brand-navy">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      flag
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">Our Mission</h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Empower businesses across India with transparent, creative, and ROI-driven digital marketing systems
                    that turn online attention into lasting customer relationships.
                  </p>
                </div>
                <div className="bg-light-surface-container-low rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm text-brand-green">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      visibility
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface">Our Vision</h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Become the most trusted growth partner for ambitious brands, startups, and institutions seeking
                    measurable digital transformation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Why Choose RIDDHI Highlights */}
          <div className="bg-light-surface-container-low rounded-xl p-gutter-lg md:p-gutter-xl border border-light-outline-variant">
            <h3 className="font-headline text-headline-sm text-light-on-surface mb-gutter-lg">
              Why Choose RIDDHI
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-gutter-sm bg-light-surface rounded-md p-gutter-md border border-light-outline-variant"
                >
                  <span
                    className={`material-symbols-outlined ${
                      item.color === 'green' ? 'text-brand-green' : 'text-brand-navy'
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION (10 Cards) */}
      <section id="services" className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">
                Full-Service Capabilities
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                End-to-End Digital Marketing Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-navy hover:text-brand-green transition-colors duration-state-change self-start md:self-auto cursor-pointer"
            >
              <span>Explore All Services</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {SERVICES_LIST.map((service) => (
              <article
                key={service.id}
                className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg shadow-sm hover:shadow-md transition-shadow duration-state-change flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="w-12 h-12 rounded-md bg-light-surface-container flex items-center justify-center text-brand-navy">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{service.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{service.shortDesc}</p>
                </div>
                <footer className="pt-gutter-sm border-t border-light-surface-container">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-green hover:text-light-secondary transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>

          {/* Services CTA Banner */}
          <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg shadow-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Not Sure Which Service Your Business Needs?
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Let our growth strategists audit your current online presence and recommend the right mix.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-green text-on-brand-green font-label text-label-lg shrink-0 hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
            >
              <span>Talk to Our Experts</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE */}
      <section className="py-section-sm md:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">
              Industries We Serve
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Digital Growth Solutions for Every Industry.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-gutter-md items-stretch">
            {INDUSTRIES_LIST.map((industry) => (
              <div
                key={industry.name}
                className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-md flex flex-col items-center text-center gap-gutter-sm"
              >
                <div className="w-11 h-11 rounded-md bg-light-surface flex items-center justify-center text-brand-navy shadow-sm">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {industry.icon}
                  </span>
                </div>
                <span className="font-title text-title-md text-light-on-surface">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR WORKS PREVIEW */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">
                Portfolio Preview
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Our Works
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('works')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low self-start md:self-auto transition-colors cursor-pointer"
            >
              <span>View All Works</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {featuredWorks.map((work) => (
              <article
                key={work.id}
                className="bg-light-surface rounded-lg border border-light-outline-variant overflow-hidden shadow-sm flex flex-col"
              >
                <SmartImage
                  src={work.image}
                  alt={work.title}
                  fallbackLabel={work.category}
                  fallbackIcon="work"
                  className="w-full h-56 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center gap-gutter-sm text-label-sm font-label text-brand-navy">
                      <span>{work.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-brand-green">{work.impactMetric}</span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">{work.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{work.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectProject) {
                        onSelectProject(work.id);
                      }
                      onNavigate('works');
                    }}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-green hover:text-light-secondary self-start cursor-pointer"
                  >
                    <span>View Project</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE RIDDHI (DARK NAVY SECTION) */}
      <section className="py-section-sm md:py-section-lg bg-brand-navy text-on-brand-navy">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-brand-yellow">
              The RIDDHI Advantage
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-brand-navy">
              Why Businesses Choose RIDDHI.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {ADVANTAGE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-navy-deep rounded-lg border border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-brand-yellow text-headline-md" aria-hidden="true">
                  {pillar.icon}
                </span>
                <h3 className="font-headline text-title-lg text-on-navy-deep">{pillar.title}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DOWNLOADS / PACKAGES SECTION */}
      <section id="packages" className="py-section-sm md:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">
              Resources &amp; Packages
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Explore Our Services &amp; Packages.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* Company Brochure Card */}
            <article className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-14 h-14 rounded-lg bg-brand-navy text-on-brand-navy flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    menu_book
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface">Company Brochure</h3>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  Discover RIDDHI Digital Services, our expertise, services and creative solutions.
                </p>
              </div>
              <footer>
                <a
                  href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-navy text-on-brand-navy font-label text-label-lg shadow-sm hover:bg-navy-deep transition-colors duration-state-change w-full sm:w-auto"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>Download Company Brochure (PDF)</span>
                </a>
              </footer>
            </article>

            {/* Service Packages Card */}
            <article className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-md">
                <div className="w-14 h-14 rounded-lg bg-brand-green text-on-brand-green flex items-center justify-center">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    inventory_2
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface">Service Packages</h3>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  Explore our digital marketing packages, pricing and customized service options.
                </p>
              </div>
              <footer>
                <a
                  href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-green text-on-brand-green font-label text-label-lg shadow-sm hover:bg-light-secondary transition-colors duration-state-change w-full sm:w-auto"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>Download Packages (PDF)</span>
                </a>
              </footer>
            </article>
          </div>

          <div className="bg-light-tertiary-container border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-md text-light-on-tertiary-container max-w-3xl">
              All packages are customizable based on your business goals and requirements. Advertising budget and
              third-party charges are separate unless specifically included in the proposal.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-label-lg shrink-0 hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <span>Request a Custom Quote</span>
            </button>
          </div>
        </div>
      </section>

      {/* 8. TEAM SECTION */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">Leadership</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Meet the Team Behind RIDDHI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col sm:flex-row items-start gap-gutter-lg h-full"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{member.name}</h3>
                  <p className="font-label text-label-md text-brand-green">{member.role}</p>
                  <p className="font-body text-body-md text-light-on-surface-variant">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS SLIDER */}
      <section className="py-section-sm md:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">
                Client Feedback
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                What Our Clients Say
              </h2>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={handlePrevTestimonial}
                className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-brand-navy flex items-center justify-center hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={handleNextTestimonial}
                className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-low text-brand-navy flex items-center justify-center hover:bg-light-surface-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {TESTIMONIALS_LIST.map((item, idx) => {
              const isHighlighted = idx === activeTestimonialIdx;
              return (
                <article
                  key={item.clientName}
                  onClick={() => setActiveTestimonialIdx(idx)}
                  className={`bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md transition-all duration-state-change cursor-pointer ${
                    isHighlighted ? 'ring-2 ring-brand-navy shadow-sm' : 'hover:border-brand-navy/40'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center gap-1 text-brand-yellow" aria-label="5 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className="material-symbols-outlined"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                    <div
                      className={`w-11 h-11 rounded-full ${item.badgeBg} flex items-center justify-center font-label text-label-md shrink-0`}
                    >
                      {item.initials}
                    </div>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface">{item.clientName}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{item.businessName}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">
              Common Questions
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {FAQ_LIST.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-gutter-md cursor-pointer text-left font-title text-title-md text-light-on-surface"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`material-symbols-outlined text-brand-navy transition-transform duration-state-change shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pt-gutter-md mt-gutter-md border-t border-light-surface-container">
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {faq.hasPackagesLink ? (
                          <>
                            Yes, all packages are customizable based on your business goals and requirements. You can
                            review our standard options and pricing inside the{' '}
                            <a
                              href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-brand-green font-label underline"
                            >
                              downloadable packages PDF
                            </a>
                            .
                          </>
                        ) : faq.hasContactLink ? (
                          <>
                            Book a free consultation through our{' '}
                            <button
                              type="button"
                              onClick={() => onNavigate('contact')}
                              className="text-brand-green font-label underline cursor-pointer"
                            >
                              Contact Us
                            </button>{' '}
                            page or message us on WhatsApp. We will review your goals and recommend a tailored roadmap.
                          </>
                        ) : faq.hasQuoteLinks ? (
                          <>
                            You can download our pricing overview in the{' '}
                            <a
                              href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-brand-green font-label underline"
                            >
                              Download Packages (PDF)
                            </a>{' '}
                            or submit your project details on our{' '}
                            <button
                              type="button"
                              onClick={() => onNavigate('contact')}
                              className="text-brand-green font-label underline cursor-pointer"
                            >
                              Request a Custom Quote
                            </button>{' '}
                            form.
                          </>
                        ) : (
                          faq.answer
                        )}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
