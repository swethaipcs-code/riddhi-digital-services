import React, { useState } from 'react';
import { PageRoute, PORTFOLIO_WORKS, PortfolioWork } from '../data/riddhiData';
import { SmartImage } from '../components/SmartImage';

interface WorksPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
  initialProjectId?: string | null;
  onClearInitialProject?: () => void;
}

type WorkCategory = 'All' | PortfolioWork['category'];

export const WorksPage: React.FC<WorksPageProps> = ({
  onNavigate,
  initialProjectId,
  onClearInitialProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioWork | null>(() => {
    if (!initialProjectId) return null;
    return PORTFOLIO_WORKS.find((w) => w.id === initialProjectId) ?? null;
  });

  const categories: WorkCategory[] = [
    'All',
    'Social Media Creatives',
    'Google Ads Campaigns',
    'Website Design',
    'Creative Branding',
  ];

  const filteredWorks =
    selectedCategory === 'All'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((w) => w.category === selectedCategory);

  const handleCloseModal = () => {
    setActiveProject(null);
    if (onClearInitialProject) {
      onClearInitialProject();
    }
  };

  return (
    <>
      {/* Portfolio Hero */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md max-w-4xl">
          <span className="font-label text-label-sm uppercase tracking-wider text-brand-yellow">
            Portfolio &amp; Case Studies
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-on-navy-deep text-balance">
            Our Works: Campaigns Built for Measurable Growth
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            Explore selected social media systems, performance ad funnels, conversion websites, and visual brand
            identities delivered across industries.
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-center gap-gutter-xs pb-gutter-md border-b border-light-outline-variant">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-gutter-md py-gutter-sm rounded-md font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-brand-navy text-on-brand-navy shadow-sm'
                      : 'bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:text-brand-navy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {filteredWorks.map((work) => (
              <article
                key={work.id}
                className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <SmartImage
                  src={work.image}
                  alt={work.title}
                  fallbackLabel={work.category}
                  fallbackIcon="work"
                  className="w-full h-64 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center gap-gutter-sm text-label-sm font-label text-brand-navy">
                      <span>{work.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.industry}</span>
                    </div>
                    <h2 className="font-headline text-headline-sm text-light-on-surface">{work.title}</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">{work.summary}</p>
                    <p className="font-label text-label-md text-brand-green pt-1">{work.impactMetric}</p>
                  </div>

                  <footer className="pt-gutter-md border-t border-light-surface-container flex items-center justify-between gap-gutter-md">
                    <span className="font-body text-body-sm text-light-on-surface-variant">{work.client}</span>
                    <button
                      type="button"
                      onClick={() => setActiveProject(work)}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-brand-green hover:text-light-secondary cursor-pointer"
                    >
                      <span>View Case Study</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg shadow-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Ready to Build Your Success Story?
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Book a free consultation to discuss how we can replicate these growth frameworks for your brand.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-green text-on-brand-green font-label text-label-lg shrink-0 hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <span>Start Your Project</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 bg-navy-deep/75 backdrop-blur-xs flex items-center justify-center p-gutter-md"
          onClick={handleCloseModal}
        >
          <div
            className="bg-light-surface rounded-xl border border-light-outline-variant max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <SmartImage
                src={activeProject.image}
                alt={activeProject.title}
                fallbackLabel={activeProject.category}
                fallbackIcon="work"
                className="w-full h-64 object-cover"
              />
              <button
                type="button"
                aria-label="Close case study"
                onClick={handleCloseModal}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-light-surface text-brand-navy border border-light-outline-variant shadow-md flex items-center justify-center hover:bg-light-surface-container-low cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm text-label-sm font-label text-brand-navy">
                <span>{activeProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.industry}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.client}</span>
              </div>

              <h2 id="case-study-title" className="font-headline text-headline-md text-light-on-surface">
                {activeProject.title}
              </h2>

              <div className="bg-light-secondary-container text-light-on-secondary-container rounded-lg p-gutter-md">
                <p className="font-label text-label-sm uppercase tracking-wider">Measured Outcome</p>
                <p className="font-headline text-title-lg mt-1">{activeProject.impactMetric}</p>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant">{activeProject.summary}</p>

              <div>
                <p className="font-label text-label-sm text-brand-navy mb-gutter-sm">Scope &amp; Deliverables</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {activeProject.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-gutter-xs bg-light-surface-container-low rounded-md p-gutter-sm border border-light-outline-variant font-body text-body-sm text-light-on-surface"
                    >
                      <span className="material-symbols-outlined text-brand-green text-title-md" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-gutter-md py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-low cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleCloseModal();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-md bg-brand-green text-on-brand-green font-label text-label-md hover:bg-light-secondary cursor-pointer"
                >
                  <span>Request Similar Campaign</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
