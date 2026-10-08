export type DataCategory = 'beslenme' | 'finans' | 'seyahat' | 'calisma' | 'saglik' | 'sosyal';
export type CategoryKey = 'beslenme' | 'finans' | 'seyahat' | 'calisma' | 'saglik' | 'egitim' | 'eglence';


export interface MemoryEntry {
  id: string;
  category: DataCategory;
  title: string;
  content: string;
  maskedContent?: string;
  tags: string[];
  createdAt: Date;
  hasPII: boolean;
  isMasked: boolean;
}

export interface MemoryItem {
  id: string;
  category: string;
  label: string;
  value: string;
  isSensitive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AIPassport {
  id: string;
  appName: string;
  appIcon: string;
  allowedCategories: DataCategory[];
  validUntil: Date;
  createdAt: Date;
  token: string;
  isActive: boolean;
  accessCount: number;
}

export interface Passport {
  id: string;
  name: string;
  appName: string;
  permissions: string[];
  expiry: string;
  createdAt: string;
  expiresAt: string | null;
  isActive: boolean;
  token: string;
  usageCount: number;
}

export interface ActivityLog {
  id: string;
  passportId: string;
  appName: string;
  appIcon: string;
  action: string;
  category: DataCategory;
  masked: boolean;
  timestamp: Date;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  passportId: string;
  passportName: string;
  appName: string;
  action: 'READ' | 'MASK' | 'REVOKE' | 'CREATE';
  category?: CategoryKey;
  details: string;
  isMasked: boolean;
}

export interface AnalyticsData {
  date: string;
  erisim: number;
  maskelenen: number;
}

export interface AnalyticsDay {
  date: string;
  ChatGPT: number;
  Claude: number;
  Gemini: number;
  LocalAI: number;
}

export type ViewType = 'dashboard' | 'vault' | 'passport' | 'playground' | 'analytics';

