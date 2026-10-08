import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer,
} from 'recharts';
import { TrendingUp, Shield, Eye, Lock, AlertCircle } from 'lucide-react';
import { ANALYTICS_DATA, CATEGORY_DISTRIBUTION } from '../data/seedData';
import { useApp } from '../context/AppContext';
import { CATEGORY_META } from '../data/seedData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-xl p-3 text-xs">
      <p className="text-white font-semibold mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name === 'erisim' ? 'Erişim' : 'Maskelenen'}:</span>
          <span className="text-white font-semibold">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const PieTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-xl p-3 text-xs">
      <p className="text-white font-semibold">{payload[0].name}</p>
      <p className="text-slate-400">%{payload[0].value}</p>
    </div>
  );
};

function MetricCard({ icon: Icon, label, value, sub, color }: {
  icon: React.ElementType; label: string; value: string | number; sub: string; color: string;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center`} style={{ background: `${color}25` }}>
          <Icon size={16} style={{ color }} />
        </div>
        <span className="text-xs text-slate-500 font-medium">{label}</span>
      </div>
      <p className="text-2xl font-bold text-white mb-0.5">{value}</p>
      <p className="text-xs text-slate-500">{sub}</p>
    </div>
  );
}

export default function Analytics() {
  const { logs, passports } = useApp();

  const totalAccess  = logs.length;
  const totalMasked  = logs.filter(l => l.masked).length;
  const maskRate     = totalAccess > 0 ? Math.round((totalMasked / totalAccess) * 100) : 0;
  const activePassports = passports.filter(p => p.isActive).length;

  // Category access breakdown from logs
  const catCounts: Record<string, number> = {};
  logs.forEach(l => { catCounts[l.category] = (catCounts[l.category] || 0) + 1; });
  const catData = Object.entries(catCounts).map(([cat, count]) => ({
    name: CATEGORY_META[cat]?.label || cat,
    count,
    fill: CATEGORY_META[cat]?.color || '#6366F1',
  }));

  return (
    <div className="p-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">
          Gizlilik & Erişim <span className="text-gradient">Grafikleri</span>
        </h1>
        <p className="text-slate-400">Veri erişim geçmişinizi ve KVKK uyumluluğunuzu analiz edin.</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={Eye}       label="Toplam Erişim"       value={totalAccess}      sub="Son 7 gün"                     color="#6366F1" />
        <MetricCard icon={Lock}      label="Maskelenen Veri"     value={totalMasked}      sub="KVKK koruması uygulandı"       color="#10B981" />
        <MetricCard icon={Shield}    label="Maskeleme Oranı"     value={`%${maskRate}`}   sub="Erişimlerin maskelenme yüzdesi" color="#F59E0B" />
        <MetricCard icon={TrendingUp} label="Aktif Pasaport"    value={activePassports}  sub="Şu an izin verilen"            color="#8B5CF6" />
      </div>

      {/* Main charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area chart */}
        <div className="col-span-2 card p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-semibold text-white">Günlük Erişim Trendi</h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-indigo-400 inline-block rounded" /> Erişim</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-400 inline-block rounded" /> Maskelenen</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={ANALYTICS_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorErisim" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMask" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(45,74,107,0.4)" />
              <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="erisim" stroke="#6366F1" strokeWidth={2} fill="url(#colorErisim)" />
              <Area type="monotone" dataKey="maskelenen" stroke="#10B981" strokeWidth={2} fill="url(#colorMask)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card p-6">
          <h3 className="text-base font-semibold text-white mb-5">Kategori Dağılımı</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={CATEGORY_DISTRIBUTION}
                cx="50%" cy="50%"
                innerRadius={55} outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {CATEGORY_DISTRIBUTION.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {CATEGORY_DISTRIBUTION.map(d => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-slate-400">{d.name}</span>
                </div>
                <span className="text-white font-semibold">%{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-base font-semibold text-white mb-5">Kategoriye Göre Erişim Sayısı</h3>
          {catData.length > 0 ? (
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={catData} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(45,74,107,0.4)" />
                <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #2D4A6B', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {catData.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-40 text-slate-500 text-sm">
              Henüz erişim logu yok
            </div>
          )}
        </div>

        {/* Privacy score breakdown */}
        <div className="card p-6">
          <h3 className="text-base font-semibold text-white mb-5">Gizlilik Skoru Detayı</h3>
          <div className="space-y-4">
            {[
              { label: 'TC Kimlik Koruması',  score: 100, color: '#10B981' },
              { label: 'E-posta Maskeleme',    score: 100, color: '#10B981' },
              { label: 'Telefon Gizliliği',    score: 100, color: '#10B981' },
              { label: 'IBAN Koruması',        score: 100, color: '#10B981' },
              { label: 'Pasaport İzinleri',    score: maskRate, color: maskRate > 70 ? '#10B981' : '#F59E0B' },
              { label: 'Genel Uyumluluk',      score: 94,  color: '#6366F1' },
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400">{item.label}</span>
                  <span className="font-semibold" style={{ color: item.color }}>{item.score}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.score}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KVKK compliance notice */}
      <div className="p-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 flex items-start gap-4">
        <AlertCircle size={20} className="text-indigo-400 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-indigo-400 mb-1">KVKK Uyumluluk Notu</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            MahremAI, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri işleme faaliyetlerini yönetir.
            Tüm kişisel veriler (TC Kimlik Numarası, e-posta, telefon, IBAN) otomatik olarak maskelenerek üçüncü taraf
            AI uygulamalarına iletilmektedir. Veri sahibinin açık rızası olmadan hiçbir PII paylaşılmaz.
          </p>
        </div>
      </div>
    </div>
  );
}
