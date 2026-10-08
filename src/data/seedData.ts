import type { MemoryEntry, AIPassport, ActivityLog, AnalyticsData } from '../types';

export const CATEGORY_META: Record<string, { label: string; color: string; emoji: string; bgClass: string }> = {
  beslenme:  { label: 'Beslenme',   color: '#10B981', emoji: '🥗', bgClass: 'badge-emerald' },
  finans:    { label: 'Finans',     color: '#6366F1', emoji: '💰', bgClass: 'badge-indigo'  },
  seyahat:   { label: 'Seyahat',    color: '#F59E0B', emoji: '✈️', bgClass: 'badge-amber'  },
  calisma:   { label: 'Çalışma',    color: '#F43F5E', emoji: '💼', bgClass: 'badge-rose'   },
  saglik:    { label: 'Sağlık',     color: '#8B5CF6', emoji: '❤️', bgClass: 'badge-indigo' },
  sosyal:    { label: 'Sosyal',     color: '#EC4899', emoji: '👥', bgClass: 'badge-rose'   },
};

export const INITIAL_MEMORIES: MemoryEntry[] = [
  {
    id: 'mem-001',
    category: 'beslenme',
    title: 'Diyet Kısıtlamalarım',
    content: 'Glutensiz besleniyorum. Süt ürünlerine karşı hafif intoleransım var. Günde en az 2 litre su içmeye çalışıyorum. TC: 12345678901',
    maskedContent: 'Glutensiz besleniyorum. Süt ürünlerine karşı hafif intoleransım var. Günde en az 2 litre su içmeye çalışıyorum. TC: [KVKK_GİZLİ]',
    tags: ['gluten', 'diyet', 'su'],
    createdAt: new Date('2024-01-15'),
    hasPII: true,
    isMasked: true,
  },
  {
    id: 'mem-002',
    category: 'finans',
    title: 'Bütçe Tercihleri',
    content: 'Aylık bütçem yaklaşık 15,000 TL. IBAN: TR12 0001 0017 0000 0001. E-posta: ahmet.yilmaz@gmail.com üzerinden bildirim alıyorum.',
    maskedContent: 'Aylık bütçem yaklaşık 15,000 TL. IBAN: [KVKK_GİZLİ]. E-posta: [KVKK_GİZLİ] üzerinden bildirim alıyorum.',
    tags: ['bütçe', 'TL', 'banka'],
    createdAt: new Date('2024-02-01'),
    hasPII: true,
    isMasked: true,
  },
  {
    id: 'mem-003',
    category: 'seyahat',
    title: 'Seyahat Tercihleri',
    content: 'Pencere koltuğu tercih ediyorum. Sık uçuş kartı: TK Miles & Smiles. Pasaport No: U12345678. Avrupa destinasyonlarını seviyorum.',
    maskedContent: 'Pencere koltuğu tercih ediyorum. Sık uçuş kartı: TK Miles & Smiles. Pasaport No: [KVKK_GİZLİ]. Avrupa destinasyonlarını seviyorum.',
    tags: ['uçuş', 'Avrupa', 'otel'],
    createdAt: new Date('2024-01-20'),
    hasPII: true,
    isMasked: true,
  },
  {
    id: 'mem-004',
    category: 'calisma',
    title: 'Çalışma Düzenim',
    content: 'Sabah 09:00-18:00 saatleri arasında çalışıyorum. TypeScript ve React uzmanıyım. Remote çalışmayı tercih ediyorum.',
    maskedContent: undefined,
    tags: ['remote', 'TypeScript', 'React'],
    createdAt: new Date('2024-03-05'),
    hasPII: false,
    isMasked: false,
  },
  {
    id: 'mem-005',
    category: 'saglik',
    title: 'Sağlık Notlarım',
    content: 'Haftalık koşu hedefim 20 km. Telefon: 0555 123 4567. Doktor randevularımı perşembe günleri alıyorum.',
    maskedContent: 'Haftalık koşu hedefim 20 km. Telefon: [KVKK_GİZLİ]. Doktor randevularımı perşembe günleri alıyorum.',
    tags: ['koşu', 'spor', 'doktor'],
    createdAt: new Date('2024-03-10'),
    hasPII: true,
    isMasked: true,
  },
];

export const INITIAL_PASSPORTS: AIPassport[] = [
  {
    id: 'pp-001',
    appName: 'ChatGPT',
    appIcon: '🤖',
    allowedCategories: ['beslenme', 'calisma', 'seyahat'],
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    createdAt: new Date('2024-03-01'),
    token: 'vpm_sk_ch4tgpt_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
    isActive: true,
    accessCount: 47,
  },
  {
    id: 'pp-002',
    appName: 'Claude',
    appIcon: '🧠',
    allowedCategories: ['finans', 'calisma'],
    validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    createdAt: new Date('2024-03-10'),
    token: 'vpm_sk_claude_q1w2e3r4t5y6u7i8o9p0a1s2d3f4g5h6',
    isActive: true,
    accessCount: 23,
  },
  {
    id: 'pp-003',
    appName: 'Gemini',
    appIcon: '✨',
    allowedCategories: ['beslenme', 'saglik'],
    validUntil: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    createdAt: new Date('2024-02-15'),
    token: 'vpm_sk_gemini_z1x2c3v4b5n6m7a8s9d0f1g2h3j4k5l6',
    isActive: false,
    accessCount: 89,
  },
];

const now = new Date();
export const INITIAL_LOGS: ActivityLog[] = [
  { id: 'log-001', passportId: 'pp-001', appName: 'ChatGPT', appIcon: '🤖', action: 'Beslenme tercihlerine erişti', category: 'beslenme', masked: true, timestamp: new Date(now.getTime() - 2 * 60 * 1000) },
  { id: 'log-002', passportId: 'pp-002', appName: 'Claude',  appIcon: '🧠', action: 'Finans verilerini okudu', category: 'finans', masked: true, timestamp: new Date(now.getTime() - 8 * 60 * 1000) },
  { id: 'log-003', passportId: 'pp-001', appName: 'ChatGPT', appIcon: '🤖', action: 'Çalışma düzenini sorguladı', category: 'calisma', masked: false, timestamp: new Date(now.getTime() - 15 * 60 * 1000) },
  { id: 'log-004', passportId: 'pp-002', appName: 'Claude',  appIcon: '🧠', action: 'Bütçe verilerini analiz etti', category: 'finans', masked: true, timestamp: new Date(now.getTime() - 32 * 60 * 1000) },
  { id: 'log-005', passportId: 'pp-001', appName: 'ChatGPT', appIcon: '🤖', action: 'Seyahat tercihlerini okudu', category: 'seyahat', masked: false, timestamp: new Date(now.getTime() - 61 * 60 * 1000) },
  { id: 'log-006', passportId: 'pp-001', appName: 'ChatGPT', appIcon: '🤖', action: 'Diyet kısıtlamalarına erişti', category: 'beslenme', masked: true, timestamp: new Date(now.getTime() - 90 * 60 * 1000) },
];

export const ANALYTICS_DATA: AnalyticsData[] = [
  { date: '3 Eki', erisim: 12, maskelenen: 8  },
  { date: '4 Eki', erisim: 19, maskelenen: 14 },
  { date: '5 Eki', erisim: 8,  maskelenen: 5  },
  { date: '6 Eki', erisim: 27, maskelenen: 21 },
  { date: '7 Eki', erisim: 15, maskelenen: 11 },
  { date: '8 Eki', erisim: 22, maskelenen: 17 },
  { date: '9 Eki', erisim: 31, maskelenen: 24 },
];

export const CATEGORY_DISTRIBUTION = [
  { name: 'Beslenme', value: 35, color: '#10B981' },
  { name: 'Finans',   value: 25, color: '#6366F1' },
  { name: 'Çalışma',  value: 20, color: '#F43F5E' },
  { name: 'Seyahat',  value: 12, color: '#F59E0B' },
  { name: 'Sağlık',   value: 8,  color: '#8B5CF6' },
];
