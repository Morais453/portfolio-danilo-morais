import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

const HIGHLIGHTS = [
  'Comunicação clara e orçamento transparente antes de iniciar',
  'Compromisso com prazos, pontualidade e organização',
  'Privacidade e segurança no manuseio de dados e documentos',
  'Flexibilidade para demandas pontuais ou recorrentes',
];

export default function About() {
  const { profile } = PORTFOLIO_CONFIG;

  return (
    <section id="sobre" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              Sobre mim
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
              Versatilidade técnica com foco em resultado prático
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-zinc-800/90 bg-[#111318] p-6">
              <div className="flex items-center gap-2.5 text-zinc-100">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <h3 className="text-base font-semibold">Como trabalho</h3>
              </div>

              <ul className="mt-5 space-y-3.5">
                {HIGHLIGHTS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
