import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090B] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-zinc-500 sm:flex-row sm:px-6 sm:text-left">
        <p>
          © {year} {PORTFOLIO_CONFIG.profile.name}. Todos os direitos reservados.
        </p>
        <p className="inline-flex items-center gap-1.5 text-zinc-400">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          Site estático seguro • Privacidade em conformidade com a LGPD
        </p>
      </div>
    </footer>
  );
}
