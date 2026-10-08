import { LayoutDashboard, Database, Shield, FlaskConical, BarChart3, Settings, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ViewType } from '../types';

const NAV_ITEMS: { id: ViewType; label: string; icon: React.ElementType; sub?: string }[] = [
  { id: 'dashboard',  label: 'Genel Bakış',      icon: LayoutDashboard, sub: 'Özet & Aktivite' },
  { id: 'vault',      label: 'Hafıza Deposu',     icon: Database,        sub: 'Kişisel Bağlam' },
  { id: 'passport',   label: 'Pasaport Yönetimi', icon: Shield,          sub: 'İzin Kontrolü'  },
  { id: 'playground', label: 'Canlı Demo',         icon: FlaskConical,    sub: 'AI Karşılaştırma' },
  { id: 'analytics',  label: 'Analitikler',        icon: BarChart3,       sub: 'Gizlilik Grafikleri' },
];

export default function Sidebar() {
  const { activeView, setActiveView, passports, memories } = useApp();
  const activeCount   = passports.filter(p => p.isActive).length;
  const maskedCount   = memories.filter(m => m.isMasked).length;

  return (
    <aside className="w-64 h-full flex flex-col glass border-r border-slate-700/50 flex-shrink-0">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-mixed flex items-center justify-center shadow-lg animate-float">
            <Shield size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight">MahremAI</h1>
            <p className="text-xs text-slate-500 font-medium">KVKK Uyumlu Kişisel Veri & AI Ağ Geçidi</p>
          </div>
        </div>
        {/* Status pills */}
        <div className="flex items-center gap-2 mt-4">
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-1.5">
            <div className="live-dot" style={{ width: 6, height: 6 }} />
            <span className="text-xs text-emerald-400 font-semibold">KVKK Aktif</span>
          </div>
          <div className="bg-slate-700/50 border border-slate-600/50 rounded-lg px-2.5 py-1.5">
            <span className="text-xs text-slate-400">{activeCount} pasaport</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-3 px-2">Menü</p>
        {NAV_ITEMS.map(item => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item w-full text-left group ${isActive ? 'active' : ''}`}
              onClick={() => setActiveView(item.id)}
            >
              <item.icon
                size={18}
                className={`nav-icon flex-shrink-0 transition-colors ${isActive ? '' : 'text-slate-600 group-hover:text-slate-400'}`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.label}</p>
                {item.sub && <p className="text-xs text-slate-600 truncate">{item.sub}</p>}
              </div>
              {isActive && <ChevronRight size={14} className="text-indigo-400 flex-shrink-0" />}
            </button>
          );
        })}
      </nav>

      {/* Bottom stats */}
      <div className="p-4 border-t border-slate-700/50 space-y-3">
        <div className="card p-3 stat-card-emerald">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-slate-500 font-medium">Maskeleme Oranı</span>
            <span className="text-emerald-400 font-bold">{maskedCount}/{memories.length}</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill gradient-emerald"
              style={{ width: memories.length > 0 ? `${(maskedCount / memories.length) * 100}%` : '0%' }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 px-1">
          <div className="w-6 h-6 rounded-full gradient-mixed flex items-center justify-center text-xs text-white font-bold">A</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">Kullanıcı</p>
            <p className="text-xs text-slate-500 truncate">MahremAI Pro</p>
          </div>
          <Settings size={14} className="text-slate-600 hover:text-slate-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </aside>
  );
}
