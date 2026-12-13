import React, { useState } from 'react';
import { PageRoute, RIDDHI_CONFIG, SERVICES_LIST, ServiceItem } from '../data/riddhiData';

interface ServicesPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
  onSelectServiceInquiry?: (serviceTitle: string) => void;
}

type CategoryFilter = 'All' | ServiceItem['category'];

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectServiceInquiry,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const categories: CategoryFilter[] = [
    'All',
    'Growth & Ads',
    'Content & Video',
    'Web & Brand',
    'Search & Local',
  ];

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.category === selectedCategory);

  const handleRequestProposal = (serviceTitle: string) => {
    if (onSelectServiceInquiry) {
      onSelectServiceInquiry(serviceTitle);
    }
    onNavigate('contact');
  };

  return (
    <>
      {/* Services Hero */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md max-w-4xl">
          <span className="font-label text-label-sm uppercase tracking-wider text-brand-yellow">
            Full-Service Digital Solutions
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-on-navy-deep text-balance">
            End-to-End Digital Marketing Services
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            Choose individual specialized services or combine multiple disciplines into a unified growth retainer
            tailored to your business goals.
          </p>
        </div>
      </section>

      {/* Filter Bar & Services List */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          {/* Interactive Category Filter */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
            <div className="flex flex-wrap items-center gap-gutter-xs" role="tablist" aria-label="Filter services by category">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-gutter-md py-gutter-sm rounded-md font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-brand-navy text-on-brand-navy shadow-sm'
                        : 'bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:text-brand-navy'
                    }`}
                  >
                    {category === 'All' ? 'All Services (10)' : category}
                  </button>
                );
              })}
            </div>

            <a
              href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-brand-green hover:underline whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span>Download Service Packages (PDF)</span>
            </a>
          </div>

          {/* Service Detail Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            {filteredServices.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="w-12 h-12 rounded-md bg-light-surface-container flex items-center justify-center text-brand-navy shrink-0">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        {service.icon}
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-brand-green">
                      {String(index + 1).padStart(2, '0')} · {service.category}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-headline text-headline-sm text-light-on-surface">{service.title}</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
                      {service.fullDescription}
                    </p>
                  </div>

                  <div className="bg-light-surface-container-low rounded-lg p-gutter-md border border-light-surface-container">
                    <p className="font-label text-label-sm text-brand-navy mb-gutter-sm">Key Deliverables</p>
                    <ul className="flex flex-col gap-gutter-xs">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                          <span className="material-symbols-outlined text-brand-green text-title-md shrink-0" aria-hidden="true">
                            check_circle
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="pt-gutter-md border-t border-light-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    <strong className="font-label text-light-on-surface">Ideal for:</strong> {service.idealFor}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleRequestProposal(service.title)}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-brand-green text-on-brand-green font-label text-label-md hover:bg-light-secondary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>

          {/* Custom Package CTA */}
          <div className="bg-brand-navy text-on-brand-navy rounded-xl p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <h3 className="font-headline text-headline-md text-on-navy-deep">
                Looking for a Customized Monthly Retainer?
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Tell us your industry, goals, and timeline. We will recommend the right service mix with transparent
                deliverables.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-yellow text-on-brand-yellow font-label text-label-lg shrink-0 hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span>Get Free Consultation</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
