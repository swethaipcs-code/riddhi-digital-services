import React from 'react';
import { PageRoute, RIDDHI_CONFIG } from '../data/riddhiData';
import { SmartImage } from './SmartImage';
import { FacebookLogo, InstagramLogo, WhatsAppLogo } from './SocialIcons';

interface FooterProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-navy-deep text-on-navy-deep pt-section-sm pb-gutter-xl border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          {/* Brand Info */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <SmartImage
                src={RIDDHI_CONFIG.IMAGES.logo}
                alt="RIDDHI DIGITAL SERVICES Logo"
                fallbackIcon="campaign"
                className="h-12 w-12 object-contain rounded-md bg-light-surface p-1 shrink-0"
              />
              <div>
                <p className="font-headline text-title-md text-on-navy-deep">
                  {RIDDHI_CONFIG.BRAND_NAME}
                </p>
                <p className="font-label text-label-sm text-brand-yellow">
                  {RIDDHI_CONFIG.TAGLINE}
                </p>
              </div>
            </div>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Full-service digital marketing agency in India helping businesses build powerful brands,
              generate quality leads, and achieve measurable online growth.
            </p>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <a
                href={RIDDHI_CONFIG.SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-brand-navy flex items-center justify-center text-on-brand-navy hover:bg-brand-green transition-colors duration-state-change"
              >
                <InstagramLogo className="w-5 h-5" />
              </a>
              <a
                href={RIDDHI_CONFIG.SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-brand-navy flex items-center justify-center text-on-brand-navy hover:bg-brand-green transition-colors duration-state-change"
              >
                <FacebookLogo className="w-5 h-5" />
              </a>
              <a
                href={RIDDHI_CONFIG.SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-brand-navy flex items-center justify-center text-on-brand-navy hover:bg-brand-green transition-colors duration-state-change"
              >
                <WhatsAppLogo className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-gutter-sm items-start">
            <h3 className="font-headline text-title-md text-on-navy-deep mb-gutter-xs">
              Quick Links
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('works')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer"
            >
              Our Works
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'packages')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer"
            >
              Packages
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          {/* Our Services */}
          <div className="flex flex-col gap-gutter-sm items-start">
            <h3 className="font-headline text-title-md text-on-navy-deep mb-gutter-xs">
              Our Services
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('services', 'social-media')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer text-left"
            >
              Social Media Marketing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services', 'seo')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer text-left"
            >
              Search Engine Optimization (SEO)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services', 'google-ads')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer text-left"
            >
              Google Ads / PPC
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services', 'web-design')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer text-left"
            >
              Website Design &amp; Development
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services', 'branding')}
              className="font-body text-body-sm text-dark-on-surface-variant hover:text-brand-yellow transition-colors cursor-pointer text-left"
            >
              Branding &amp; Video Reels
            </button>
          </div>

          {/* Contact & Downloads */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-navy-deep mb-gutter-xs">
              Contact &amp; Downloads
            </h3>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Email:{' '}
              <a
                href={`mailto:${RIDDHI_CONFIG.EMAIL}`}
                className="text-on-navy-deep hover:text-brand-yellow underline"
              >
                {RIDDHI_CONFIG.EMAIL}
              </a>
            </p>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Location: {RIDDHI_CONFIG.LOCATION}
            </p>
            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              <a
                href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-brand-yellow hover:underline"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  download
                </span>
                <span>Download Brochure</span>
              </a>
              <a
                href={RIDDHI_CONFIG.PACKAGES_PDF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-brand-yellow hover:underline"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  download
                </span>
                <span>Download Packages</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 {RIDDHI_CONFIG.BRAND_NAME}. All Rights Reserved.
          </p>
          <p className="font-label text-label-sm text-brand-yellow">
            {RIDDHI_CONFIG.TAGLINE}
          </p>
        </div>
      </div>
    </footer>
  );
};
