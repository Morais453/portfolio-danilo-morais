import React from 'react';
import {
  Code2,
  FileSpreadsheet,
  Car,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { buildWhatsAppLink } from '../utils/security';

const ICON_MAP = {
  ti: Code2,
  administrativo: FileSpreadsheet,
  //motorista: Car,
};

const ACCENT_STYLES = {
  cyan: {
    badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    iconBg: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
    dot: 'text-cyan-400',
    tag: 'border-cyan-500/20 bg-cyan-500/10 text-cyan-300',
    button: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25',
  },
  emerald: {
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    iconBg: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    dot: 'text-emerald-400',
    tag: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300',
    button: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25',
  },
  amber: {
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    iconBg: 'border-amber-500/30 bg-amber-500/10 text-amber-400',
    dot: 'text-amber-400',
    tag: 'border-amber-500/20 bg-amber-500/10 text-amber-300',
    button: 'border-amber-500/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25',
  },
};

export default function Services() {
  const { services, contact } = PORTFOLIO_CONFIG;

  return (
    <section id="servicos" className="border-b border-zinc-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            Serviços Oferecidos
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Duas áreas de atuação independentes
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Escolha a categoria que atende à sua necessidade e entre em contato diretamente para
            alinhar escopo, disponibilidade e valores.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {services.map((service) => {
            const Icon = ICON_MAP[service.id] || Code2;
            const style = ACCENT_STYLES[service.accent] || ACCENT_STYLES.cyan;
            const waLink = buildWhatsAppLink(
              contact.whatsappNumber,
              `Olá Danilo! Gostaria de solicitar informações sobre seus serviços na área de ${service.title}.`
            );

            return (
              <article
                key={service.id}
                id={`servico-${service.id}`}
                className="scroll-mt-24 rounded-2xl border border-zinc-800/90 bg-[#111318] p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${style.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                      >
                        {service.shortLabel}
                      </span>
                      <h3 className="mt-1.5 text-xl font-bold text-zinc-100 sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${style.button}`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    Solicitar Orçamento
                  </a>
                </div>

                {/* Lista de Serviços */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {service.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-zinc-800/70 bg-zinc-900/50 p-4 transition hover:border-zinc-700"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${style.dot}`} />
                        <div>
                          <h4 className="text-sm font-semibold text-zinc-100">{item.name}</h4>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Informações extras da categoria Motorista (sem expor dados sensíveis) */}
                {service.serviceInfo && (
                  <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs text-zinc-300 sm:text-sm">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <span>
                          <strong className="text-zinc-100">Região:</strong>{' '}
                          {service.serviceInfo.region}
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <span>
                          <strong className="text-zinc-100">Disponibilidade:</strong>{' '}
                          {service.serviceInfo.availability}
                        </span>
                      </p>
                    </div>
                    <p className="mt-2.5 text-xs text-zinc-400">{service.serviceInfo.note}</p>
                  </div>
                )}

                {/* Tags de Tecnologias / Competências */}
                {service.technologies?.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${style.tag}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
