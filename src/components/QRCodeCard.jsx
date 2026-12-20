import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Copy, Check, QrCode } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';

/**
 * Gera o QR Code 100% localmente no navegador (sem chamadas a APIs externas),
 * mantendo conformidade total com Content-Security-Policy (CSP) restritiva
 * e fundo branco puro (#FFFFFF) para impressão nítida.
 */
export default function QRCodeCard() {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const targetUrl = PORTFOLIO_CONFIG.productionUrl;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(targetUrl, {
      width: 1024,
      margin: 3,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [targetUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-800/90 bg-[#111318] p-6">
      <div className="flex items-center gap-2 text-zinc-100">
        <QrCode className="h-5 w-5 text-cyan-400" />
        <h3 className="text-base font-bold">Acesso Rápido via QR Code</h3>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
        Escaneie ou baixe em alta resolução (1024×1024 px) para cartões de visita, currículos e
        divulgação impressa.
      </p>

      {/* Cartão branco puro para contraste máximo de leitura */}
      <div className="mt-5 flex flex-col items-center rounded-xl bg-white p-4 text-center shadow-inner">
        {qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt={`QR Code para acessar ${targetUrl}`}
            className="h-44 w-44"
          />
        ) : (
          <div className="flex h-44 w-44 items-center justify-center text-xs text-zinc-500">
            Gerando QR Code...
          </div>
        )}
        <span className="mt-2 max-w-full truncate text-[11px] font-semibold text-zinc-800">
          {targetUrl.replace(/^https?:\/\//, '')}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {qrDataUrl && (
          <a
            href={qrDataUrl}
            download="qrcode-portfolio-danilo-morais.png"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-cyan-400"
          >
            <Download className="h-4 w-4" />
            Baixar PNG
          </a>
        )}
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" />
              Copiado
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copiar Link
            </>
          )}
        </button>
      </div>
    </div>
  );
}
