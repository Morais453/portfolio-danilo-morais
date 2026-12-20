import React, { useState } from 'react';
import {
  MessageCircle,
  Mail,
  Phone,
  Linkedin,
  Instagram,
  Send,
  Lock,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import {
  buildWhatsAppLink,
  isSafeUrl,
  sanitizePhone,
  sanitizeText,
} from '../utils/security';
import QRCodeCard from './QRCodeCard';

const COOLDOWN_MS = 10000;

export default function Contact() {
  const { contact } = PORTFOLIO_CONFIG;

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Tecnologia da Informação (TI)');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Proteção anti-spam invisível
  const [lastSubmit, setLastSubmit] = useState(0);
  const [status, setStatus] = useState({ type: '', text: '' });

  const whatsappDirect = buildWhatsAppLink(
    contact.whatsappNumber,
    contact.whatsappDefaultMessage
  );
  const phoneDigits = sanitizePhone(contact.whatsappNumber);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Bloqueio silencioso de bots via honeypot
    if (honeypot.trim() !== '') {
      return;
    }

    const now = Date.now();
    if (now - lastSubmit < COOLDOWN_MS) {
      setStatus({
        type: 'error',
        text: 'Aguarde alguns segundos antes de enviar outra mensagem.',
      });
      return;
    }

    const cleanName = sanitizeText(name, 80);
    const cleanCategory = sanitizeText(category, 60);
    const cleanMessage = sanitizeText(message, 500);

    if (cleanName.length < 2) {
      setStatus({ type: 'error', text: 'Informe seu nome para continuar.' });
      return;
    }

    if (cleanMessage.length < 8) {
      setStatus({
        type: 'error',
        text: 'Descreva brevemente o serviço desejado (mínimo de 8 caracteres).',
      });
      return;
    }

    const composed = `Olá Danilo! Meu nome é ${cleanName}. Tenho interesse na área de ${cleanCategory}. Detalhes: ${cleanMessage}`;
    const url = buildWhatsAppLink(contact.whatsappNumber, composed);

    setLastSubmit(now);
    setStatus({
      type: 'success',
      text: 'Mensagem validada! Abrindo seu WhatsApp para envio direto.',
    });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            Contato Direto
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Fale comigo de forma rápida e segura
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">
            Escolha seu canal preferido ou monte uma mensagem rápida abaixo. Nenhum dado pessoal é
            armazenado neste site.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Coluna Esquerda: Canais + QR Code */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800/90 bg-[#111318] p-6">
              <h3 className="text-base font-bold text-zinc-100">Canais de Atendimento</h3>

              <div className="mt-4 space-y-3">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" />
                  <div>
                    <span className="block">WhatsApp</span>
                    <span className="text-xs font-normal text-emerald-200/80">
                      Resposta mais rápida
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5 text-sm text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
                >
                  <Mail className="h-5 w-5 shrink-0 text-cyan-400" />
                  <div className="min-w-0">
                    <span className="block font-semibold">E-mail</span>
                    <span className="block truncate text-xs text-zinc-400">{contact.email}</span>
                  </div>
                </a>

                {phoneDigits && (
                  <a
                    href={`tel:+${phoneDigits}`}
                    className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5 text-sm text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-cyan-400" />
                    <div>
                      <span className="block font-semibold">Telefone</span>
                      <span className="block text-xs text-zinc-400">{contact.phoneDisplay}</span>
                    </div>
                  </a>
                )}

                <div className="flex gap-2.5 pt-1">
                  {isSafeUrl(contact.linkedinUrl) && (
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
                    >
                      <Linkedin className="h-4 w-4 text-cyan-400" />
                      LinkedIn
                    </a>
                  )}

                  {isSafeUrl(contact.instagramUrl) && (
                    <a
                      href={contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
                    >
                      <Instagram className="h-4 w-4 text-pink-400" />
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>

            {import.meta.env.DEV && <QRCodeCard />}
          </div>

          {/* Coluna Direita: Formulário Seguro (sem armazenamento) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-zinc-800/90 bg-[#111318] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-zinc-100">Enviar Solicitação Rápida</h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                  <Lock className="h-3 w-3" />
                  LGPD / Zero Banco
                </span>
              </div>

              <p className="mt-1.5 text-xs text-zinc-400">
                Preencha os campos abaixo para montar uma mensagem estruturada e abrir diretamente
                no WhatsApp.
              </p>

              {/* Campo Honeypot Anti-Spam (oculto para usuários reais) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_hp">Não preencher</label>
                <input
                  id="website_hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-300">
                    Seu nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Ex.: Maria Silva"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-category"
                    className="block text-xs font-semibold text-zinc-300"
                  >
                    Área de interesse
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:border-cyan-500 focus:outline-none"
                  >
                    <option value="Tecnologia da Informação (TI)">
                      Tecnologia da Informação (TI)
                    </option>
                    <option value="Auxiliar Administrativo">Auxiliar Administrativo</option>
                    <option value="Motorista Particular">Motorista Particular</option>
                    <option value="Outro / Dúvida Geral">Outro / Dúvida Geral</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-300"
                  >
                    Como posso ajudar?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={500}
                    placeholder="Descreva brevemente o serviço, data ou necessidade..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:border-cyan-500 focus:outline-none"
                  />
                  <span className="mt-1 block text-right text-[11px] text-zinc-500">
                    {message.length}/500
                  </span>
                </div>

                {status.text && (
                  <div
                    role="status"
                    className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                      status.type === 'error'
                        ? 'border-red-500/30 bg-red-500/10 text-red-300'
                        : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    }`}
                  >
                    {status.type === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
                >
                  <Send className="h-4 w-4" />
                  Continuar no WhatsApp
                </button>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-zinc-500">
                Aviso de Privacidade: este portfólio é somente para leitura e não coleta cookies de
                rastreamento, senhas ou dados bancários. As informações digitadas são enviadas
                diretamente do seu dispositivo para o WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
