/**
 * Utilitários de Segurança e Sanitização (Privacy-First / LGPD)
 * Garante que nenhuma entrada de usuário seja injetada sem tratamento
 * e que URLs externas utilizem apenas protocolos seguros.
 */

export function sanitizeText(input, maxLength = 500) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[<>]/g, '') // Remove delimitadores HTML básicos (proteção extra contra XSS)
    .replace(/[\u0000-\u001F\u007F]/g, ' ') // Remove caracteres de controle
    .trim()
    .slice(0, maxLength);
}

export function sanitizePhone(phone) {
  if (typeof phone !== 'string') return '';
  return phone.replace(/\D/g, '').slice(0, 15);
}

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed) && trimmed.length <= 120;
}

export function isSafeUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function buildWhatsAppLink(rawNumber, message) {
  const digits = sanitizePhone(rawNumber);
  if (!digits) return '#contato';
  const encoded = encodeURIComponent(sanitizeText(message, 600));
  return `https://wa.me/${digits}?text=${encoded}`;
}
