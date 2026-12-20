import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { buildWhatsAppLink } from '../utils/security';

export default function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    PORTFOLIO_CONFIG.contact.whatsappNumber,
    PORTFOLIO_CONFIG.contact.whatsappDefaultMessage
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-bold text-zinc-950 shadow-xl shadow-emerald-500/25 transition hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
