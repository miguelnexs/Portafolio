import React from 'react';
import { buildWhatsAppUrl } from '@/lib/brand';

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    const url = buildWhatsAppUrl(
      'Hola Asenting, me gustaría recibir información sobre sus servicios de desarrollo.'
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="group fixed bottom-6 right-6 flex items-center gap-2.5 z-50 focus:outline-none"
      aria-label="Contactar a Asenting por WhatsApp"
    >
      <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-card/95 border border-white/10 text-xs font-medium text-white shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
        ¿Hablamos por WhatsApp?
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-emerald-500/30 transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366]/40 animate-ping opacity-40" />
        <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 32 32" fill="none" className="relative">
          <circle cx="16" cy="16" r="16" fill="#25D366" />
          <path
            d="M16 6.5A9.5 9.5 0 0 0 6.5 16c0 1.67.44 3.25 1.28 4.65L6 26l5.51-1.73A9.48 9.48 0 0 0 16 25.5 9.5 9.5 0 1 0 16 6.5zm0 17.5c-1.5 0-2.96-.39-4.23-1.13l-.3-.18-3.27 1.03 1.07-3.18-.2-.32A7.5 7.5 0 1 1 16 24zm4.13-5.63c-.23-.12-1.36-.67-1.57-.75-.21-.08-.36-.12-.51.12-.15.23-.58.75-.71.9-.13.15-.26.17-.49.06-.23-.12-.97-.36-1.85-1.13-.68-.6-1.14-1.34-1.28-1.57-.13-.23-.01-.35.1-.47.1-.1.23-.26.34-.39.11-.13.15-.23.23-.38.08-.15.04-.28-.02-.4-.06-.12-.51-1.23-.7-1.68-.18-.44-.37-.38-.51-.39-.13-.01-.28-.01-.43-.01-.15 0-.4.06-.61.28-.21.22-.8.78-.8 1.9 0 1.12.82 2.2.94 2.36.12.15 1.61 2.46 3.91 3.35.55.19.98.3 1.31.38.55.13 1.05.11 1.44.07.44-.05 1.36-.56 1.55-1.1.19-.54.19-1 .13-1.1-.06-.1-.21-.15-.44-.27z"
            fill="#fff"
          />
        </svg>
      </span>
    </button>
  );
};

export default WhatsAppButton;
