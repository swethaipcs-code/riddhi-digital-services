import React from 'react';
import { RIDDHI_CONFIG } from '../data/riddhiData';
import { WhatsAppLogo } from './SocialIcons';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={RIDDHI_CONFIG.WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RIDDHI Digital Services on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-brand-green text-on-brand-green shadow-lg hover:bg-light-secondary transition-colors duration-state-change"
    >
      <WhatsAppLogo className="w-5 h-5 shrink-0" />
      <span className="font-label text-label-md hidden sm:inline">WhatsApp</span>
    </a>
  );
};
