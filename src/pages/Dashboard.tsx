import { useEffect, useRef } from 'react';
import { Shield, Activity, TrendingUp, Zap, Lock, Users, ChevronRight, Clock } from 'lucide-react';
import { useApp, timeAgo } from '../context/AppContext';
import { CATEGORY_META } from '../data/seedData';

function StatCard({ icon: Icon, label, value, sub, colorClass, glowClass }: {
  icon: React.ElementType; label: string; value: string | number; sub: string;
  colorClass: string; glowClass: string;
}) {
  return (
    <div className={`card p-6 ${glowClass} animate-fade-in`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}>
          <Icon size={22} />
        </div>
        <span className="badge badge-emerald text-xs">↑ Aktif</span>
      </div>
      <p className="text-3xl font-bold text-white mb-1 animate-counter">{value}</p>
      <p className="text-sm font-semibold text-slate-300 mb-1">{label}</p>
      <p className="text-xs text-slate-500">{sub}</p>
    </div>
  );
}

export default function Dashboard() {
  const { passports, logs, totalMasked, totalAccess, setActiveView } = useApp();
  const activePassports = passports.filter(p => p.isActive).length;
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [logs.length]);

  return (
    <div className="p-8 space-y-6 animate-fade-in">

      {/* ── Page Header ─────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">
            Genel Bakış <span className="text-gradient">Paneli</span>
          </h1>
          <p className="text-slate-400">Kişisel AI bağlamınızı ve gizlilik kalkanınızı yönetin.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="live-dot" />
          <span className="text-sm text-emerald-400 font-medium">Canlı İzleme</span>
        </div>
      </div>

      {/* ── Hero Banner ──────────────────────────────────── */}
      <div className="passport-card p-6 grid-pattern">
        <div className="flex items-center gap-5 flex-wrap">
          <div className="w-16 h-16 rounded-2xl gradient-mixed flex items-center justify-center animate-float shadow-2xl flex-shrink-0">
            <Shield size={32} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="badge badge-emerald">KVKK Uyumlu</span>
              <span className="badge badge-indigo">v2.1.0</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-1">
              MahremAI Gizlilik Kalkanı <span className="text-gradient">Aktif</span>
            </h2>
            <p className="text-slate-400 text-sm">
              Kişisel verileriniz KVKK standartlarına göre maskeleniyor. AI uygulamalarına yalnızca
              izin verdiğiniz veriler, gizlendikten sonra iletilmektedir.
            </p>
          </div>
          <button className="btn-primary flex-shrink-0" onClick={() => setActiveView('passport')}>
            <Zap size={16} /> Pasaport Oluştur
          </button>
        </div>
      </div>

      {/* ── Stat Cards (3 equal columns) ─────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard
          icon={Shield}
          label="Aktif Pasaportlar"
          value={activePassports}
          sub="AI uygulamalarına izin verildi"
          colorClass="gradient-indigo text-white"
          glowClass="stat-card-indigo"
        />
        <StatCard
          icon={Lock}
          label="KVKK Maskelenen Veri"
          value={totalMasked}
          sub="Erişim loglarında gizlenen PII"
          colorClass="gradient-emerald text-white"
          glowClass="stat-card-emerald"
        />
        <StatCard
          icon={Activity}
          label="Toplam Erişim"
          value={totalAccess}
          sub="Pasaport üzerinden API çağrıları"
          colorClass="gradient-amber text-white"
          glowClass="stat-card-amber"
        />
      </div>

      {/* ── Main Grid: 2-col, 2:1 split ─────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Left — Live Activity Feed (2 cols) */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="live-dot" />
              <h3 className="text-base font-semibold text-white">Canlı Erişim Akışı</h3>
            </div>
            <span className="text-xs text-slate-500 bg-slate-800/60 px-2 py-1 rounded-lg">{logs.length} kayıt</span>
          </div>
          <div
            ref={listRef}
            className="overflow-y-auto pr-1"
            style={{ maxHeight: '420px' }}
          >
            {logs.slice(0, 12).map((log, i) => (
              <div
                key={log.id}
                className="activity-item"
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                <div className="w-9 h-9 rounded-xl bg-slate-700/60 flex items-center justify-center text-base flex-shrink-0">
                  {log.appIcon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-white">{log.appName}</span>
                    <span className={`badge text-xs ${CATEGORY_META[log.category]?.bgClass}`}>
                      {CATEGORY_META[log.category]?.emoji} {CATEGORY_META[log.category]?.label}
                    </span>
                    {log.masked && (
                      <span className="badge badge-rose text-xs">🔒 KVKK</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{log.action}</p>
                </div>
                <div className="flex items-center gap-1 text-slate-500 text-xs flex-shrink-0 whitespace-nowrap">
                  <Clock size={11} />
                  {timeAgo(log.timestamp)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column stack (1 col) */}
        <div className="lg:col-span-1 flex flex-col gap-5">

          {/* Passport quick status */}
          <div className="card p-5 flex-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-white">Aktif Pasaportlar</h3>
              <button
                className="text-indigo-400 text-xs font-medium flex items-center gap-1 hover:text-indigo-300 transition-colors"
                onClick={() => setActiveView('passport')}
              >
                Tümü <ChevronRight size={14} />
              </button>
            </div>
            <div className="space-y-2">
              {passports.map(pp => {
                const daysLeft = Math.ceil((pp.validUntil.getTime() - Date.now()) / 86400000);
                return (
                  <div
                    key={pp.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-indigo-500/30 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-slate-700 flex items-center justify-center text-lg flex-shrink-0">
                      {pp.appIcon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{pp.appName}</p>
                      <p className="text-xs text-slate-500">{pp.accessCount} erişim</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      {pp.isActive && daysLeft > 0 ? (
                        <>
                          <span className="badge badge-emerald text-xs">Aktif</span>
                          <p className="text-xs text-slate-500 mt-1">{daysLeft}g</p>
                        </>
                      ) : (
                        <span className="badge badge-rose text-xs">Doldu</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-3 border-t border-slate-700/50">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span><Users size={11} className="inline mr-1" />Toplam Erişim</span>
                <span className="text-white font-semibold">
                  {passports.reduce((a, p) => a + p.accessCount, 0)}
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill gradient-mixed"
                  style={{ width: `${Math.min(100, (activePassports / Math.max(passports.length, 1)) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Privacy score card */}
          <div className="card p-5 border-emerald-500/20 bg-emerald-500/5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl gradient-emerald flex items-center justify-center flex-shrink-0">
                <TrendingUp size={16} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-emerald-400 mb-1">
                  Gizlilik Skoru: <span className="text-white">94/100</span>
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  TC Kimlik ve e-posta hiçbir AI uygulamasına iletilmedi.
                </p>
                <button
                  className="mt-2 text-emerald-400 text-xs font-medium hover:underline"
                  onClick={() => setActiveView('analytics')}
                >
                  Analitikleri Görüntüle →
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
