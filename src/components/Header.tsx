import React, { useState } from 'react';
import { PageRoute, RIDDHI_CONFIG } from '../data/riddhiData';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, hash);
  };

  const navItems: { label: string; page: PageRoute; hash?: string }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About Us', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Our Works', page: 'works' },
    { label: 'Packages', page: 'home', hash: 'packages' },
    { label: 'Contact Us', page: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-gutter-sm shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy rounded-md"
        >
          <SmartImage
            src={RIDDHI_CONFIG.IMAGES.logo}
            alt="RIDDHI DIGITAL SERVICES Logo"
            fallbackIcon="campaign"
            className="h-12 w-12 object-contain rounded-md bg-light-surface border border-light-surface-container p-1 shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-brand-navy leading-tight whitespace-nowrap">
              {RIDDHI_CONFIG.BRAND_NAME}
            </span>
            <span className="font-label text-label-sm text-brand-green whitespace-nowrap">
              {RIDDHI_CONFIG.TAGLINE}
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navItems.map((item) => {
            const isActive =
              item.hash === undefined && currentPage === item.page;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.hash)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                  isActive
                    ? 'text-brand-navy border-b-2 border-brand-yellow pb-1'
                    : 'text-light-on-surface-variant hover:text-brand-navy pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="hidden lg:flex items-center gap-gutter-sm shrink-0">
          <a
            href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span>Download Brochure</span>
          </a>
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-md bg-brand-green text-on-brand-green font-label text-label-md shadow-sm hover:bg-light-secondary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get Free Consultation</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-surface-container-low text-brand-navy border border-light-outline-variant cursor-pointer"
        >
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-light-surface border-t border-light-outline-variant px-gutter-md py-gutter-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
            {navItems.map((item) => {
              const isActive =
                item.hash === undefined && currentPage === item.page;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.hash)}
                  className={`text-left font-label text-label-lg py-1 ${
                    isActive ? 'text-brand-navy' : 'text-light-on-surface-variant'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-gutter-md border-t border-light-surface-container flex flex-col gap-gutter-sm">
              <a
                href={RIDDHI_CONFIG.BROCHURE_PDF_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-surface text-brand-navy border border-light-outline-variant font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  download
                </span>
                <span>Download Brochure</span>
              </a>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-md bg-brand-green text-on-brand-green font-label text-label-lg"
              >
                <span>Get Free Consultation</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
