// ==========================================
// MahremAI – Mock Data (Pre-populated realistic Turkish context)
// ==========================================

import type {
  MemoryItem,
  Passport,
  AuditLog,
  AnalyticsDay,
  CategoryKey,
} from '../types';
import { generateToken } from '../utils/crypto';

const now = new Date().toISOString();

export const CATEGORY_META: Record<
  CategoryKey,
  { label: string; emoji: string; color: string; bgColor: string }
> = {
  beslenme: {
    label: 'Beslenme & Sağlık',
    emoji: '🥗',
    color: '#10B981',
    bgColor: 'rgba(16,185,129,0.1)',
  },
  finans: {
    label: 'Finansal Tercihler',
    emoji: '💳',
    color: '#F59E0B',
    bgColor: 'rgba(245,158,11,0.1)',
  },
  seyahat: {
    label: 'Seyahat & Konum',
    emoji: '✈️',
    color: '#3B82F6',
    bgColor: 'rgba(59,130,246,0.1)',
  },
  calisma: {
    label: 'Çalışma Modu',
    emoji: '💼',
    color: '#8B5CF6',
    bgColor: 'rgba(139,92,246,0.1)',
  },
  saglik: {
    label: 'Sağlık Verileri',
    emoji: '❤️',
    color: '#EF4444',
    bgColor: 'rgba(239,68,68,0.1)',
  },
  egitim: {
    label: 'Eğitim & Beceriler',
    emoji: '📚',
    color: '#06B6D4',
    bgColor: 'rgba(6,182,212,0.1)',
  },
  eglence: {
    label: 'Eğlence & Hobiler',
    emoji: '🎮',
    color: '#EC4899',
    bgColor: 'rgba(236,72,153,0.1)',
  },
};

export const INITIAL_MEMORY_ITEMS: MemoryItem[] = [
  {
    id: 'mem-1',
    category: 'beslenme',
    label: 'Diyet Kısıtlaması',
    value: 'Glütensiz besleniyorum, laktoz intoleransım var.',
    isSensitive: false,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-2',
    category: 'beslenme',
    label: 'Spor Programı',
    value: 'Pazartesi-Çarşamba-Cuma CrossFit, Salı-Perşembe yüzme.',
    isSensitive: false,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-3',
    category: 'finans',
    label: 'Aylık Bütçe',
    value: '₺25.000 net maaş, aylık ₺8.000 kira ödemesi.',
    isSensitive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-4',
    category: 'finans',
    label: 'Satın Alma Tercihi',
    value: 'Fiyat/performans odaklıyım. Premium markalar için marka değil işlev önemli.',
    isSensitive: false,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-5',
    category: 'seyahat',
    label: 'Yaşadığım Yer',
    value: 'İstanbul, Kadıköy – Moda semtinde ikamet ediyorum.',
    isSensitive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-6',
    category: 'seyahat',
    label: 'Uçuş Tercihleri',
    value: 'Pencere kenarı koltuk, erken uçuşları tercih ederim. Türk Hava Yolları Miles&Smiles üyesiyim.',
    isSensitive: false,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-7',
    category: 'calisma',
    label: 'Unvan & Uzmanlık',
    value: 'Senior Full-Stack Developer. React, TypeScript, Node.js, PostgreSQL konusunda uzmanım.',
    isSensitive: false,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-8',
    category: 'calisma',
    label: 'İletişim Stili',
    value: 'Kısa, net ve teknik yanıtları severim. Gereksiz giriş cümleleri istemiyorum.',
    isSensitive: false,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-9',
    category: 'saglik',
    label: 'Kronik Rahatsızlık',
    value: 'Hafif astım hastasıyım. TC Kimlik No: 12345678901',
    isSensitive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-10',
    category: 'egitim',
    label: 'Akademik Geçmiş',
    value: 'Boğaziçi Üniversitesi Bilgisayar Mühendisliği mezunu (2018).',
    isSensitive: false,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-11',
    category: 'eglence',
    label: 'Hobiler',
    value: 'Fotoğrafçılık (Fujifilm kullanıcısı), Seri roman okuma, Spor izleme (Fenerbahçe taraftarı).',
    isSensitive: false,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'mem-12',
    category: 'finans',
    label: 'İletişim Bilgileri',
    value: 'E-posta: salih@example.com | Telefon: +90 532 123 45 67',
    isSensitive: true,
    createdAt: now,
    updatedAt: now,
  },
];

const makeExpiry = (hours: number) =>
  new Date(Date.now() + hours * 3600 * 1000).toISOString();

export const INITIAL_PASSPORTS: Passport[] = [
  {
    id: 'pass-1',
    name: 'ChatGPT Günlük Asistan',
    appName: 'ChatGPT',
    permissions: ['calisma', 'beslenme', 'eglence'],
    expiry: '24h',
    createdAt: now,
    expiresAt: makeExpiry(20),
    isActive: true,
    token: generateToken(),
    usageCount: 47,
  },
  {
    id: 'pass-2',
    name: 'Claude Kod Asistanı',
    appName: 'Claude',
    permissions: ['calisma', 'egitim'],
    expiry: 'unlimited',
    createdAt: now,
    expiresAt: null,
    isActive: true,
    token: generateToken(),
    usageCount: 132,
  },
  {
    id: 'pass-3',
    name: 'E-Ticaret Öneri AI',
    appName: 'Trendyol AI',
    permissions: ['finans', 'seyahat'],
    expiry: '7d',
    createdAt: now,
    expiresAt: makeExpiry(160),
    isActive: false,
    token: generateToken(),
    usageCount: 23,
  },
];

const makeLog = (
  minutesAgo: number,
  passportId: string,
  passportName: string,
  appName: string,
  action: AuditLog['action'],
  category: CategoryKey | undefined,
  details: string,
  isMasked: boolean
): AuditLog => ({
  id: `log-${Math.random().toString(36).slice(2)}`,
  timestamp: new Date(Date.now() - minutesAgo * 60000).toISOString(),
  passportId,
  passportName,
  appName,
  action,
  category,
  details,
  isMasked,
});

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  makeLog(1, 'pass-1', 'ChatGPT Günlük Asistan', 'ChatGPT', 'READ', 'calisma', '"Çalışma Modu" kategorisi okundu.', false),
  makeLog(3, 'pass-2', 'Claude Kod Asistanı', 'Claude', 'READ', 'egitim', '"Eğitim & Beceriler" kategorisi okundu.', false),
  makeLog(5, 'pass-1', 'ChatGPT Günlük Asistan', 'ChatGPT', 'MASK', 'saglik', '"Sağlık Verileri" hassas veri maskelendi → [GİZLİ_VERİ]', true),
  makeLog(8, 'pass-1', 'ChatGPT Günlük Asistan', 'ChatGPT', 'READ', 'beslenme', '"Beslenme & Sağlık" kategorisi okundu.', false),
  makeLog(15, 'pass-2', 'Claude Kod Asistanı', 'Claude', 'READ', 'calisma', '"Çalışma Modu" kategorisi okundu.', false),
  makeLog(22, 'pass-3', 'E-Ticaret Öneri AI', 'Trendyol AI', 'REVOKE', undefined, 'Pasaport erişimi kullanıcı tarafından iptal edildi.', false),
  makeLog(30, 'pass-1', 'ChatGPT Günlük Asistan', 'ChatGPT', 'MASK', 'finans', '"Finansal Tercihler" hassas veri maskelendi → [GİZLİ_VERİ]', true),
  makeLog(45, 'pass-2', 'Claude Kod Asistanı', 'Claude', 'READ', 'egitim', '"Eğitim & Beceriler" kategorisi okundu.', false),
  makeLog(60, 'pass-3', 'E-Ticaret Öneri AI', 'Trendyol AI', 'CREATE', undefined, 'Yeni pasaport oluşturuldu.', false),
  makeLog(90, 'pass-1', 'ChatGPT Günlük Asistan', 'ChatGPT', 'READ', 'eglence', '"Eğlence & Hobiler" kategorisi okundu.', false),
];

export const INITIAL_ANALYTICS: AnalyticsDay[] = [
  { date: 'Pzt', ChatGPT: 12, Claude: 8, Gemini: 3, LocalAI: 0 },
  { date: 'Sal', ChatGPT: 19, Claude: 14, Gemini: 5, LocalAI: 2 },
  { date: 'Çar', ChatGPT: 8, Claude: 22, Gemini: 1, LocalAI: 4 },
  { date: 'Per', ChatGPT: 25, Claude: 17, Gemini: 9, LocalAI: 1 },
  { date: 'Cum', ChatGPT: 31, Claude: 28, Gemini: 12, LocalAI: 7 },
  { date: 'Cmt', ChatGPT: 14, Claude: 9, Gemini: 4, LocalAI: 3 },
  { date: 'Paz', ChatGPT: 7, Claude: 5, Gemini: 2, LocalAI: 1 },
];
