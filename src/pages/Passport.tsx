import { useState } from 'react';
import { Shield, Plus, Copy, Check, XCircle, Clock, Zap, Code, Key, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORY_META } from '../data/seedData';
import { generatePassportJSON, formatDate, daysUntil } from '../utils/kvkk';
import type { DataCategory } from '../types';

const APPS = [
  { name: 'ChatGPT',   icon: '🤖', company: 'OpenAI' },
  { name: 'Claude',    icon: '🧠', company: 'Anthropic' },
  { name: 'Gemini',    icon: '✨', company: 'Google' },
  { name: 'Mistral',   icon: '🌀', company: 'Mistral AI' },
  { name: 'Copilot',   icon: '🪟', company: 'Microsoft' },
  { name: 'Perplexity',icon: '🔍', company: 'Perplexity AI' },
];

const CATEGORIES: { value: DataCategory; label: string; emoji: string }[] = [
  { value: 'beslenme', label: 'Beslenme', emoji: '🥗' },
  { value: 'finans',   label: 'Finans',   emoji: '💰' },
  { value: 'seyahat',  label: 'Seyahat',  emoji: '✈️' },
  { value: 'calisma',  label: 'Çalışma',  emoji: '💼' },
  { value: 'saglik',   label: 'Sağlık',   emoji: '❤️' },
  { value: 'sosyal',   label: 'Sosyal',   emoji: '👥' },
];

function JsonBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  const colorize = (json: string) => {
    return json
      .replace(/"([^"]+)":/g, '<span class="key">"$1":</span>')
      .replace(/: "([^"]+)"/g, ': <span class="string">"$1"</span>')
      .replace(/: (\d+)/g, ': <span class="number">$1</span>')
      .replace(/: (true|false)/g, ': <span class="bool">$1</span>');
  };
  return (
    <div className="code-block relative">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-all"
      >
        {copied ? <><Check size={12} className="text-emerald-400" /> Kopyalandı!</> : <><Copy size={12} /> Kopyala</>}
      </button>
      <pre dangerouslySetInnerHTML={{ __html: colorize(code) }} className="overflow-x-auto" />
    </div>
  );
}

function PassportCard({ passport, onRevoke }: {
  passport: ReturnType<typeof useApp>['passports'][0];
  onRevoke: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const days = daysUntil(passport.validUntil);
  const isExpired = !passport.isActive || days <= 0;

  function copyToken() {
    navigator.clipboard.writeText(passport.token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={`passport-card p-6 transition-all ${isExpired ? 'opacity-60' : ''}`}>
      <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-700/80 flex items-center justify-center text-3xl shadow-lg">
            {passport.appIcon}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-white">{passport.appName}</h3>
              <span className={`badge ${isExpired ? 'badge-rose' : 'badge-emerald'}`}>
                {isExpired ? '⛔ Devre Dışı' : '✅ Aktif'}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Clock size={12} />
              {isExpired
                ? `Süresi doldu: ${formatDate(passport.validUntil)}`
                : `${days} gün kaldı · ${formatDate(passport.validUntil)}`
              }
              <span className="text-slate-600">·</span>
              <Zap size={12} className="text-amber-400" />
              <span className="text-amber-400">{passport.accessCount} erişim</span>
            </div>
          </div>
        </div>
        {!isExpired && (
          <button className="btn-danger" onClick={() => onRevoke(passport.id)}>
            <XCircle size={14} /> Erişimi İptal Et
          </button>
        )}
      </div>

      {/* Allowed categories */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">İzin Verilen Kategoriler</p>
        <div className="flex flex-wrap gap-2">
          {passport.allowedCategories.map(cat => (
            <span key={cat} className={`badge ${CATEGORY_META[cat]?.bgClass}`}>
              {CATEGORY_META[cat]?.emoji} {CATEGORY_META[cat]?.label}
            </span>
          ))}
        </div>
      </div>

      {/* Token */}
      <div className="bg-slate-900/60 rounded-xl p-3 mb-3 flex items-center gap-3">
        <Key size={14} className="text-indigo-400 flex-shrink-0" />
        <code className="text-xs text-slate-400 font-mono flex-1 truncate">{passport.token}</code>
        <button
          onClick={copyToken}
          className="text-xs px-2 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-all flex items-center gap-1"
        >
          {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
        </button>
      </div>

      {/* Expand JSON */}
      <button
        className="flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
        onClick={() => setExpanded(e => !e)}
      >
        <Code size={13} /> JSON / Bearer Token Görüntüle
        {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
      </button>
      {expanded && (
        <div className="mt-3 animate-fade-in">
          <JsonBlock code={generatePassportJSON({
            id: passport.id,
            appName: passport.appName,
            allowedCategories: passport.allowedCategories,
            validUntil: passport.validUntil,
            token: passport.token,
          })} />
        </div>
      )}
    </div>
  );
}

export default function Passport() {
  const { passports, createPassport, revokePassport } = useApp();
  const [showCreate, setShowCreate] = useState(false);
  const [selectedApp, setSelectedApp] = useState(APPS[0]);
  const [selectedCats, setSelectedCats] = useState<DataCategory[]>(['beslenme']);
  const [days, setDays] = useState(30);
  const [created, setCreated] = useState(false);

  function toggleCat(cat: DataCategory) {
    setSelectedCats(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  }

  function handleCreate() {
    if (selectedCats.length === 0) return;
    createPassport(selectedApp.name, selectedApp.icon, selectedCats, days);
    setCreated(true);
    setTimeout(() => { setCreated(false); setShowCreate(false); }, 1500);
  }

  return (
    <div className="p-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Pasaport & İzin <span className="text-gradient">Yönetimi</span></h1>
          <p className="text-slate-400">AI uygulamalarına bağlam erişim pasaportları oluşturun ve yönetin.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowCreate(s => !s)}>
          <Plus size={16} /> Yeni Pasaport
        </button>
      </div>

      {/* Creator panel */}
      {showCreate && (
        <div className="card p-6 border-indigo-500/30 animate-fade-in">
          <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
            <Shield size={18} className="text-indigo-400" /> Yeni Pasaport Oluştur
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* App selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">AI Uygulaması Seç</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {APPS.map(app => (
                  <button
                    key={app.name}
                    type="button"
                    onClick={() => setSelectedApp(app)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedApp.name === app.name
                        ? 'border-indigo-500 bg-indigo-500/20'
                        : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                    }`}
                  >
                    <div className="text-2xl mb-1">{app.icon}</div>
                    <p className="text-sm font-semibold text-white">{app.name}</p>
                    <p className="text-xs text-slate-500">{app.company}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Category & duration */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">İzin Verilen Kategoriler</label>
                <div className="space-y-2">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => toggleCat(cat.value)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
                        selectedCats.includes(cat.value)
                          ? `border-emerald-500/50 bg-emerald-500/10`
                          : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'
                      }`}
                    >
                      <div className={`checkbox-custom ${selectedCats.includes(cat.value) ? 'checked' : ''}`}>
                        {selectedCats.includes(cat.value) && <Check size={11} className="text-white" />}
                      </div>
                      <span className="text-lg">{cat.emoji}</span>
                      <span className={`text-sm font-medium ${selectedCats.includes(cat.value) ? 'text-emerald-400' : 'text-slate-400'}`}>{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                  Geçerlilik Süresi: <span className="text-white">{days} gün</span>
                </label>
                <input
                  type="range"
                  min={1} max={90} value={days}
                  onChange={e => setDays(+e.target.value)}
                  className="w-full accent-indigo-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>1 gün</span><span>30 gün</span><span>90 gün</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-5 pt-5 border-t border-slate-700/50">
            <button className="btn-secondary" onClick={() => setShowCreate(false)}>İptal</button>
            <button
              className={`btn-primary flex-1 justify-center ${created ? 'gradient-emerald' : ''}`}
              onClick={handleCreate}
              disabled={selectedCats.length === 0}
            >
              {created ? <><Check size={16} /> Pasaport Oluşturuldu!</> : <><Shield size={16} /> Pasaport Oluştur</>}
            </button>
          </div>
        </div>
      )}

      {/* Existing passports */}
      <div className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
          Mevcut Pasaportlar ({passports.length})
        </h2>
        {passports.map(pp => (
          <PassportCard key={pp.id} passport={pp} onRevoke={revokePassport} />
        ))}
      </div>
    </div>
  );
}
