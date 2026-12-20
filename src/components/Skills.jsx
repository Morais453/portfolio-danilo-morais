import React from 'react';
import { Award } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

export default function Skills() {
  const { skills } = PORTFOLIO_CONFIG;

  return (
    <section id="habilidades" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            Habilidades & Qualificações
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Competências técnicas e operacionais
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((category, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-zinc-800/90 bg-[#111318] p-5"
            >
              <div className="flex items-center gap-2 text-zinc-100">
                <Award className="h-4 w-4 text-cyan-400" />
                <h3 className="text-sm font-bold">{category.group}</h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 text-xs font-medium text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
