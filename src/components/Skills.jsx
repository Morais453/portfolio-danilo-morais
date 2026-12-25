import React from 'react';
import { Award, BadgeCheck, ExternalLink } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { isSafeUrl } from '../utils/security';

export default function Skills() {
  const { skills, certifications = [] } = PORTFOLIO_CONFIG;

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

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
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

        {certifications.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
              Badges & Certificações Verificadas
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-cyan-500/25 bg-[#111318] p-5"
                >
                  <div className="flex items-center gap-3.5">
                    {cert.badgeImage ? (
                      <img
                        src={cert.badgeImage}
                        alt={`Badge ${cert.name}`}
                        className="h-14 w-14 shrink-0 rounded-xl border border-zinc-800 bg-zinc-950 object-contain p-1"
                        loading="lazy"
                      />
                    ) : (
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                        <BadgeCheck className="h-6 w-6" />
                      </span>
                    )}

                    <div>
                      <h4 className="text-sm font-bold text-zinc-100">{cert.name}</h4>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {cert.issuer} • {cert.year}
                      </p>
                    </div>
                  </div>

                  {isSafeUrl(cert.credentialUrl) && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
                    >
                      Verificar
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}