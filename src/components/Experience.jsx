import React from 'react';
import { Briefcase } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export default function Experience() {
  const { experiences } = PORTFOLIO_CONFIG;

  return (
    <section id="experiencia" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            Experiência & Projetos
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Trajetória prática e entregas relevantes
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-zinc-800/90 bg-[#111318] p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-cyan-400">
                    <Briefcase className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-zinc-100">{exp.role}</h3>
                    <p className="text-xs text-zinc-400">{exp.context}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                  {exp.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
