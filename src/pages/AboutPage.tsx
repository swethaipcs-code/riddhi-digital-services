import React from 'react';
import { ABOUT_HIGHLIGHTS, ADVANTAGE_PILLARS, PageRoute, TEAM_MEMBERS } from '../data/riddhiData';
import { SmartImage } from '../components/SmartImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const methodologySteps = [
    {
      step: '01. Learn',
      title: 'Deep Discovery & Market Audit',
      description:
        'We study your business model, ideal customer profile, competitors, and existing digital touchpoints before proposing a single tactic.',
    },
    {
      step: '02. Explore',
      title: 'Creative Positioning & Channel Architecture',
      description:
        'We craft brand messaging, visual creative systems, and full-funnel media plans tailored to where your buyers actually search and engage.',
    },
    {
      step: '03. Grow',
      title: 'Execution, Optimization & Measurable Scale',
      description:
        'We launch, measure conversion metrics weekly, refine ad spend and creatives, and compound organic and paid demand over time.',
    },
  ];

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy-deep text-on-navy-deep py-section-sm md:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-md max-w-4xl">
          <span className="font-label text-label-sm uppercase tracking-wider text-brand-yellow">
            About RIDDHI DIGITAL SERVICES
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-on-navy-deep text-balance">
            More Than Marketing. We Build Digital Growth.
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
            RIDDHI DIGITAL SERVICES is a creative, result-driven digital marketing agency in India helping ambitious
            businesses build authoritative brands, reach the right audience, and convert digital attention into lasting
            revenue.
          </p>
        </div>
      </section>

      {/* Story + Mission & Vision */}
      <section className="py-section-sm md:py-section-lg bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">Our Philosophy</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Strategy, Creativity &amp; Accountability Under One Roof
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                We combine strategic thinking, creative storytelling, modern web technology, and data-driven marketing
                to deliver impactful digital experiences. Whether launching a brand from scratch or scaling qualified lead
                flow for an established enterprise, we operate as an embedded growth partner rather than a distant
                vendor.
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Every campaign we design is anchored to clear business outcomes—brand recall, qualified inquiries,
                conversion efficiency, and measurable return on investment.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="bg-light-surface-container-low rounded-xl p-gutter-xl border border-light-outline-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-brand-navy">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  flag
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">Our Mission</h3>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Empower businesses across India with transparent, creative, and ROI-driven digital marketing systems
                that turn online attention into lasting customer relationships.
              </p>
            </div>
            <div className="bg-light-surface-container-low rounded-xl p-gutter-xl border border-light-outline-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm text-brand-green">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  visibility
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">Our Vision</h3>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Become the most trusted growth partner for ambitious brands, startups, and institutions seeking
                measurable digital transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learn • Explore • Grow Methodology */}
      <section className="py-section-sm md:py-section-lg bg-light-background">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-brand-green">Our Process</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              How We Work: Learn • Explore • Grow
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {methodologySteps.map((item) => (
              <div
                key={item.step}
                className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm shadow-sm"
              >
                <span className="font-label text-label-md text-brand-green">{item.step}</span>
                <h3 className="font-headline text-headline-sm text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-section-sm md:py-section-lg bg-light-surface">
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
                className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col sm:flex-row items-start gap-gutter-lg h-full"
              >
                <div className="w-28 h-28 rounded-lg overflow-hidden border border-light-outline-variant shrink-0 bg-light-surface">
                  <SmartImage
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fallbackLabel={member.initials}
                    fallbackIcon="person"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">{member.name}</h3>
                    <p className="font-label text-label-md text-brand-green">{member.role}</p>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">{member.bio}</p>
                  <p className="font-label text-label-sm text-brand-navy pt-1">
                    {member.specialties.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values & Highlights */}
      <section className="py-section-sm md:py-section-lg bg-brand-navy text-on-brand-navy">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-brand-yellow">
              Why Choose RIDDHI
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-brand-navy">
              Built Around Client Success.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md pt-gutter-sm">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-gutter-sm bg-navy-deep/70 rounded-md p-gutter-md border border-dark-outline-variant"
              >
                <span className="material-symbols-outlined text-brand-yellow" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="font-title text-title-md text-on-navy-deep">{item.title}</span>
              </div>
            ))}
          </div>

          <div className="pt-gutter-sm flex flex-wrap gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-brand-green text-on-brand-green font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <span>Schedule a Discovery Call</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-md bg-navy-deep text-on-navy-deep border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-bright transition-colors cursor-pointer"
            >
              <span>View Our Services</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
