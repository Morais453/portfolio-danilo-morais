import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  ExternalLink,
  Layers,
  X,
  AlertTriangle,
  Wrench,
  TrendingUp,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { isSafeUrl } from '../utils/security';

const FILTER_TABS = [
  'Todos',
  'TI & Sistemas',
  'Dados & IA',
  'Gestão & Operações',
];

const ACCENT_MAP = {
  cyan: {
    dot: 'border-cyan-400 bg-cyan-500/20 text-cyan-400',
    badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    bullet: 'bg-cyan-400',
    tag: 'border-cyan-500/20 bg-cyan-500/5 text-cyan-300',
    action: 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20',
  },
  emerald: {
    dot: 'border-emerald-400 bg-emerald-500/20 text-emerald-400',
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    bullet: 'bg-emerald-400',
    tag: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-300',
    action:
      'border-emerald-500/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20',
  },
  amber: {
    dot: 'border-amber-400 bg-amber-500/20 text-amber-400',
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    bullet: 'bg-amber-400',
    tag: 'border-amber-500/20 bg-amber-500/5 text-amber-300',
    action: 'border-amber-500/35 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20',
  },
};

export default function Experience() {
  const { experiences = [] } = PORTFOLIO_CONFIG;
  const [activeTab, setActiveTab] = useState('Todos');
  const [selectedCase, setSelectedCase] = useState(null);

  const filteredExperiences =
    activeTab === 'Todos'
      ? experiences
      : experiences.filter((exp) => exp.categories?.includes(activeTab));

  // Fecha o modal com a tecla Escape
  useEffect(() => {
    if (!selectedCase) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCase]);

  return (
    <section id="experiencia" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Cabeçalho + Abas de Filtro */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
              Experiência & Projetos
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
              Trajetória prática e entregas relevantes
            </h2>
            <p className="mt-2.5 text-sm text-zinc-400 sm:text-base">
              Filtre por área de interesse para visualizar projetos técnicos, dados/IA ou gestão
              operacional.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar experiências por área"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'border-cyan-500/50 bg-cyan-500 text-zinc-950 shadow-md shadow-cyan-500/15'
                      : 'border-zinc-800 bg-[#111318] text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-10 space-y-8 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-zinc-800 sm:before:left-5">
          {filteredExperiences.map((exp) => {
            const style = ACCENT_MAP[exp.accent] || ACCENT_MAP.cyan;

            return (
              <article key={exp.id || exp.organization} className="relative pl-12 sm:pl-14">
                {/* Marcador da Timeline */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:left-2.5 ${style.dot}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </span>

                <div className="rounded-2xl border border-zinc-800/90 bg-[#111318] p-6 transition hover:border-zinc-700/90 sm:p-7">
                  {/* Topo do Card */}
                  <div className="flex flex-col justify-between gap-3 border-b border-zinc-800/80 pb-5 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${style.badge}`}
                      >
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-zinc-100 sm:text-xl">
                          {exp.organization}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-zinc-300">{exp.role}</p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
                      <Calendar className="h-3.5 w-3.5 text-zinc-500" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Resumo de 1 linha */}
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">{exp.summary}</p>

                  {/* Entregas Relevantes */}
                  {exp.deliverables?.length > 0 && (
                    <div className="mt-5 space-y-3">
                      <span className="block text-[11px] font-bold tracking-wider text-zinc-500 uppercase">
                        Entregas em destaque
                      </span>

                      <div className="grid gap-3 md:grid-cols-2">
                        {exp.deliverables.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col justify-between rounded-xl border border-zinc-800/75 bg-zinc-900/50 p-4"
                          >
                            <div>
                              <div className="flex items-start gap-2.5">
                                <span
                                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${style.bullet}`}
                                />
                                <h4 className="text-sm font-semibold text-zinc-100">
                                  {item.title}
                                </h4>
                              </div>
                              <p className="mt-1.5 pl-4 text-xs leading-relaxed text-zinc-400">
                                {item.description}
                              </p>
                            </div>

                            {/* Micro-provas: Detalhes do Projeto ou Link Externo */}
                            {(item.caseStudy || (item.link && isSafeUrl(item.link.url))) && (
                              <div className="mt-3 flex flex-wrap gap-2 pl-4">
                                {item.caseStudy && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSelectedCase({
                                        title: item.title,
                                        ...item.caseStudy,
                                      })
                                    }
                                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${style.action}`}
                                  >
                                    <Layers className="h-3.5 w-3.5" />
                                    Detalhes do projeto
                                  </button>
                                )}

                                {item.link && isSafeUrl(item.link.url) && (
                                  <a
                                    href={item.link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
                                  >
                                    <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
                                    {item.link.label}
                                  </a>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Badges de Tecnologias / Sistemas */}
                  {exp.tags?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-800/70 pt-4">
                      {exp.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${style.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal de Detalhes do Projeto (Problema -> Solução -> Impacto) */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setSelectedCase(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-[#111318] p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-cyan-400 uppercase">
                  {selectedCase.subtitle}
                </span>
                <h3 id="case-modal-title" className="mt-1 text-lg font-bold text-zinc-100">
                  {selectedCase.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Fechar detalhes"
                className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-amber-300 uppercase">
                  <AlertTriangle className="h-4 w-4" />
                  1. Problema inicial
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {selectedCase.problem}
                </p>
              </div>

              <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-cyan-300 uppercase">
                  <Wrench className="h-4 w-4" />
                  2. Solução aplicada
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {selectedCase.solution}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-emerald-300 uppercase">
                  <TrendingUp className="h-4 w-4" />
                  3. Resultado / Impacto
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {selectedCase.impact}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="rounded-xl bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:bg-zinc-700"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}