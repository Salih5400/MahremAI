// ==========================================
// MahremAI – Crypto / Token Utilities
// ==========================================

/**
 * Generate a cryptographically random bearer token string.
 */
export function generateToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Generate a short display ID.
 */
export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

/**
 * KVKK Anonymizer — masks sensitive PII patterns.
 * Replaces: Turkish ID, phone numbers, email addresses, IBAN, credit cards.
 */
export function anonymize(text: string): string {
  return text
    // Turkish ID (11 digits)
    .replace(/\b\d{11}\b/g, '[GİZLİ_TC_NO]')
    // Phone numbers (+90 5xx or 05xx format)
    .replace(/(\+90\s?|0)(\d{3})[\s\-]?(\d{3})[\s\-]?(\d{2})[\s\-]?(\d{2})/g, '[GİZLİ_TELEFON]')
    // E-mail addresses
    .replace(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g, '[GİZLİ_EPOSTA]')
    // IBAN (TR + 24 digits)
    .replace(/TR\d{24}/gi, '[GİZLİ_IBAN]')
    // Credit / debit card numbers (16 digits groups)
    .replace(/\b\d{4}[\s\-]?\d{4}[\s\-]?\d{4}[\s\-]?\d{4}\b/g, '[GİZLİ_KART]')
    // Street addresses with "sok", "cad", "mah"
    .replace(/([\wÇçĞğİıÖöŞşÜü]+\s+(Sokak|Sokağı|Caddesi|Mahallesi|Mah\.|Sok\.|Cad\.)[\s,\w]+)/gi, '[GİZLİ_ADRES]');
}

/**
 * Build a Bearer Context JSON from vault items filtered by passport permissions.
 */
export function buildContextPayload(
  memoryItems: import('../types').MemoryItem[],
  passport: import('../types').Passport
): object {
  const allowed = memoryItems.filter((item) =>
    passport.permissions.includes(item.category)
  );

  const context: Record<string, string[]> = {};
  for (const item of allowed) {
    const value = item.isSensitive ? anonymize(item.value) : item.value;
    if (!context[item.category]) context[item.category] = [];
    context[item.category].push(`${item.label}: ${value}`);
  }

  return {
    mahremai_version: '1.0',
    passport_id: passport.id,
    passport_name: passport.name,
    issued_for: passport.appName,
    generated_at: new Date().toISOString(),
    expires_at: passport.expiresAt,
    kvkk_compliant: true,
    permissions: passport.permissions,
    context,
  };
}

/**
 * Format a token for display (truncated).
 */
export function formatToken(token: string): string {
  return `${token.slice(0, 8)}...${token.slice(-8)}`;
}

/**
 * Check if a passport is expired.
 */
export function isPassportExpired(passport: import('../types').Passport): boolean {
  if (!passport.expiresAt) return false;
  return new Date(passport.expiresAt) < new Date();
}

/**
 * Format relative time in Turkish.
 */
export function formatRelativeTime(isoDate: string): string {
  const diff = Date.now() - new Date(isoDate).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds} saniye önce`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} dakika önce`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} saat önce`;
  return `${Math.floor(hours / 24)} gün önce`;
}
