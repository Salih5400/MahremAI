import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { MemoryEntry, AIPassport, ActivityLog, DataCategory, ViewType } from '../types';
import { INITIAL_MEMORIES, INITIAL_PASSPORTS, INITIAL_LOGS } from '../data/seedData';
import { maskPII, generateToken, timeAgo } from '../utils/kvkk';

interface AppContextType {
  activeView: ViewType;
  setActiveView: (v: ViewType) => void;
  memories: MemoryEntry[];
  addMemory: (m: Omit<MemoryEntry, 'id' | 'createdAt' | 'hasPII' | 'isMasked' | 'maskedContent'>) => void;
  deleteMemory: (id: string) => void;
  toggleMask: (id: string) => void;
  passports: AIPassport[];
  createPassport: (appName: string, appIcon: string, categories: DataCategory[], days: number) => void;
  revokePassport: (id: string) => void;
  logs: ActivityLog[];
  addLog: (log: Omit<ActivityLog, 'id' | 'timestamp'>) => void;
  totalMasked: number;
  totalAccess: number;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [memories, setMemories] = useState<MemoryEntry[]>(INITIAL_MEMORIES);
  const [passports, setPassports] = useState<AIPassport[]>(INITIAL_PASSPORTS);
  const [logs, setLogs] = useState<ActivityLog[]>(INITIAL_LOGS);

  // Live activity feed simulation
  useEffect(() => {
    const actions = [
      { appName: 'ChatGPT', appIcon: '🤖', passportId: 'pp-001', action: 'Beslenme profilini güncelledi', category: 'beslenme' as DataCategory, masked: true },
      { appName: 'Claude',  appIcon: '🧠', passportId: 'pp-002', action: 'Çalışma saatlerini sorguladı', category: 'calisma' as DataCategory, masked: false },
      { appName: 'ChatGPT', appIcon: '🤖', passportId: 'pp-001', action: 'Seyahat tercihlerini okudu', category: 'seyahat' as DataCategory, masked: false },
      { appName: 'Claude',  appIcon: '🧠', passportId: 'pp-002', action: 'Finansal özet talep etti', category: 'finans' as DataCategory, masked: true },
    ];
    const interval = setInterval(() => {
      const a = actions[Math.floor(Math.random() * actions.length)];
      setLogs(prev => [{
        id: `log-${Date.now()}`,
        ...a,
        timestamp: new Date(),
      }, ...prev.slice(0, 29)]);
      setPassports(prev => prev.map(p =>
        p.id === a.passportId ? { ...p, accessCount: p.accessCount + 1 } : p
      ));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const addMemory = useCallback((m: Omit<MemoryEntry, 'id' | 'createdAt' | 'hasPII' | 'isMasked' | 'maskedContent'>) => {
    const result = maskPII(m.content);
    const entry: MemoryEntry = {
      ...m,
      id: `mem-${Date.now()}`,
      createdAt: new Date(),
      hasPII: result.hasPII,
      isMasked: result.hasPII,
      maskedContent: result.hasPII ? result.masked : undefined,
    };
    setMemories(prev => [entry, ...prev]);
  }, []);

  const deleteMemory = useCallback((id: string) => {
    setMemories(prev => prev.filter(m => m.id !== id));
  }, []);

  const toggleMask = useCallback((id: string) => {
    setMemories(prev => prev.map(m =>
      m.id === id ? { ...m, isMasked: !m.isMasked } : m
    ));
  }, []);

  const createPassport = useCallback((appName: string, appIcon: string, categories: DataCategory[], days: number) => {
    const pp: AIPassport = {
      id: `pp-${Date.now()}`,
      appName,
      appIcon,
      allowedCategories: categories,
      validUntil: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      token: generateToken(appName),
      isActive: true,
      accessCount: 0,
    };
    setPassports(prev => [pp, ...prev]);
  }, []);

  const revokePassport = useCallback((id: string) => {
    setPassports(prev => prev.map(p => p.id === id ? { ...p, isActive: false } : p));
  }, []);

  const addLog = useCallback((log: Omit<ActivityLog, 'id' | 'timestamp'>) => {
    setLogs(prev => [{ ...log, id: `log-${Date.now()}`, timestamp: new Date() }, ...prev.slice(0, 29)]);
  }, []);

  const totalMasked = logs.filter(l => l.masked).length;
  const totalAccess = logs.length;

  return (
    <AppContext.Provider value={{
      activeView, setActiveView,
      memories, addMemory, deleteMemory, toggleMask,
      passports, createPassport, revokePassport,
      logs, addLog,
      totalMasked, totalAccess,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}

export { timeAgo };
