import React, { useState } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Contato', href: '#contato' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-zinc-100 transition hover:opacity-90"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-sm font-extrabold tracking-tight text-cyan-400">
            {/* {PORTFOLIO_CONFIG.profile.initials} */}
            {PORTFOLIO_CONFIG.profile.logoUrl ? (
            <img
              src={PORTFOLIO_CONFIG.profile.logoUrl}
              alt={`Logo ${PORTFOLIO_CONFIG.profile.name}`}
              className="h-9 w-9 rounded-xl border border-zinc-800 object-cover"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-sm font-extrabold tracking-tight text-cyan-400">
              {PORTFOLIO_CONFIG.profile.initials}
            </span>
          )}
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold text-zinc-100">
              {PORTFOLIO_CONFIG.profile.name}
            </span>
            <span className="block text-[11px] text-zinc-400">
              TI • Administrativo{/*  • Motorista */}
            </span>
          </div>
        </a>

        {/* Menu Desktop */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition hover:bg-zinc-800/70 hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-400"
          >
            <ShieldCheck className="h-4 w-4" />
            Contratar
          </a>
        </nav>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 p-2 text-zinc-300 transition hover:border-zinc-700 hover:text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {open && (
        <nav
          aria-label="Navegação móvel"
          className="border-t border-zinc-800/80 bg-[#09090B] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
