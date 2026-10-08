/**
 * KVKK PII Masking Engine
 * Masks Turkish National ID, email, phone, IBAN, passport numbers
 */

const PII_PATTERNS = [
  // Turkish National ID (11 digits)
  { pattern: /\b[1-9]\d{10}\b/g, label: 'TC Kimlik' },
  // Email
  { pattern: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, label: 'E-posta' },
  // Turkish phone numbers
  { pattern: /(\+90|0)?\s*5\d{2}\s*\d{3}\s*\d{2}\s*\d{2}/g, label: 'Telefon' },
  // IBAN (Turkish)
  { pattern: /TR\s?\d{2}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{2}/g, label: 'IBAN' },
  // Passport number
  { pattern: /\b[A-Z]{1,2}\d{6,8}\b/g, label: 'Pasaport' },
  // Credit card
  { pattern: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, label: 'Kart' },
];

export interface MaskResult {
  masked: string;
  original: string;
  hasPII: boolean;
  detectedTypes: string[];
}

export function maskPII(text: string): MaskResult {
  let masked = text;
  const detectedTypes: string[] = [];

  for (const { pattern, label } of PII_PATTERNS) {
    const found = masked.match(pattern);
    if (found) {
      detectedTypes.push(label);
      masked = masked.replace(pattern, '[KVKK_GİZLİ]');
    }
  }

  return {
    masked,
    original: text,
    hasPII: detectedTypes.length > 0,
    detectedTypes,
  };
}

export function generateToken(appName: string): string {
  const prefix = 'mai_sk_';
  const app = appName.toLowerCase().replace(/\s/g, '_').slice(0, 8);
  const random = Array.from({ length: 32 }, () =>
    '0123456789abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 36)]
  ).join('');
  return `${prefix}${app}_${random}`;
}

export function generatePassportJSON(passport: {
  id: string;
  appName: string;
  allowedCategories: string[];
  validUntil: Date;
  token: string;
}): string {
  const obj = {
    mahremai_context: {
      version: '2.1.0',
      passport_id: passport.id,
      issued_for: passport.appName,
      valid_until: passport.validUntil.toISOString(),
      allowed_categories: passport.allowedCategories,
      privacy_level: 'KVKK_COMPLIANT',
      masking_enabled: true,
      pii_protection: ['TC_KIMLIK', 'EMAIL', 'TELEFON', 'IBAN'],
    },
    authorization: {
      bearer: passport.token,
      scope: passport.allowedCategories.join(','),
      type: 'Bearer',
    },
  };
  return JSON.stringify(obj, null, 2);
}

export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s önce`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}dk önce`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}sa önce`;
  return `${Math.floor(hours / 24)}g önce`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' });
}

export function daysUntil(date: Date): number {
  return Math.ceil((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}
