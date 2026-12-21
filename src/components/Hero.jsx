import React from 'react';
import { ArrowRight, MessageCircle, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { buildWhatsAppLink } from '../utils/security';

export default function Hero() {
  const { profile, contact } = PORTFOLIO_CONFIG;
  const whatsappHref = buildWhatsAppLink(
    contact.whatsappNumber,
    contact.whatsappDefaultMessage
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-zinc-800/70 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Brilhos radiais sutis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {profile.roleBadge}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.12]">
              {profile.name}
            </h1>

            <p className="mt-3 text-lg font-medium text-cyan-300/95 sm:text-xl">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
              {profile.shortBio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#servicos"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/15 transition hover:bg-cyan-400"
              >
                Ver Serviços
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                Contato Rápido (WhatsApp)
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-zinc-400 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-zinc-500" />
                {profile.region}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-zinc-500" />
                {profile.availability}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Atendimento direto e seguro (LGPD)
              </span>
            </div>
          </div>

          {/* Cartão Visual / Avatar */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-zinc-800/90 bg-[#111318] p-6 shadow-2xl">
              <div className="flex flex-col items-center text-center">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`Foto profissional de ${profile.name}`}
                    className="h-28 w-28 rounded-2xl border border-zinc-700 object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/20 via-zinc-900 to-emerald-500/20 text-3xl font-extrabold text-cyan-300">
                    {profile.initials}
                  </div>
                )}

                <h2 className="mt-4 text-lg font-bold text-zinc-100">{profile.name}</h2>
                <p className="mt-1 text-xs text-zinc-400">2 Áreas de Atuação</p>

                <div className="mt-5 grid w-full grid-cols-2 gap-2 text-center">
                  <a
                    href="#servico-ti"
                    className="rounded-xl border border-cyan-500/25 bg-cyan-500/10 px-2 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
                  >
                    TI & Dados
                  </a>
                  <a
                    href="#servico-administrativo"
                    className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-2 py-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                  >
                    Admin
                  </a>
                  {/* <a
                    href="#servico-motorista"
                    className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-2 py-2.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20"
                  >
                    Motorista
                  </a> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
