import { useState } from 'react';
import { Plus, Trash2, Eye, EyeOff, Shield, Tag, Search, Filter, AlertTriangle, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORY_META } from '../data/seedData';
import type { DataCategory } from '../types';

const CATEGORIES: { value: DataCategory; label: string; emoji: string }[] = [
  { value: 'beslenme', label: 'Beslenme', emoji: '🥗' },
  { value: 'finans',   label: 'Finans',   emoji: '💰' },
  { value: 'seyahat',  label: 'Seyahat',  emoji: '✈️' },
  { value: 'calisma',  label: 'Çalışma',  emoji: '💼' },
  { value: 'saglik',   label: 'Sağlık',   emoji: '❤️' },
  { value: 'sosyal',   label: 'Sosyal',   emoji: '👥' },
];

function AddMemoryModal({ onClose }: { onClose: () => void }) {
  const { addMemory } = useApp();
  const [title, setTitle]       = useState('');
  const [content, setContent]   = useState('');
  const [category, setCategory] = useState<DataCategory>('beslenme');
  const [tagsInput, setTagsInput] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) { setError('Başlık ve içerik zorunludur.'); return; }
    addMemory({
      title: title.trim(),
      content: content.trim(),
      category,
      tags: tagsInput.split(',').map(t => t.trim()).filter(Boolean),
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)' }}>
      <div className="glass-strong rounded-2xl w-full max-w-lg animate-fade-in" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-indigo flex items-center justify-center">
              <Plus size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Yeni Hafıza Girişi</h2>
              <p className="text-xs text-slate-400">KVKK maskeleme otomatik uygulanacak</p>
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Kategori</label>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map(c => (
                <button
                  type="button"
                  key={c.value}
                  onClick={() => setCategory(c.value)}
                  className={`p-2 rounded-xl border text-sm font-medium transition-all flex items-center gap-2 ${
                    category === c.value
                      ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                      : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <span>{c.emoji}</span> {c.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Başlık</label>
            <input
              className="input-field"
              placeholder="Hafıza başlığı..."
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">İçerik</label>
            <textarea
              className="input-field resize-none"
              rows={4}
              placeholder="Kişisel bağlam bilgisi... (TC Kimlik, e-posta, telefon gibi PII veriler otomatik maskelenecek)"
              value={content}
              onChange={e => setContent(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Etiketler (virgülle ayırın)</label>
            <input
              className="input-field"
              placeholder="diyet, vegan, gluten..."
              value={tagsInput}
              onChange={e => setTagsInput(e.target.value)}
            />
          </div>
          {error && (
            <div className="flex items-center gap-2 text-rose-400 text-sm bg-rose-500/10 border border-rose-500/20 rounded-lg p-3">
              <AlertTriangle size={14} /> {error}
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <button type="button" className="btn-secondary flex-1" onClick={onClose}>İptal</button>
            <button type="submit" className="btn-primary flex-1">
              <Shield size={16} /> Güvenli Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Vault() {
  const { memories, deleteMemory, toggleMask } = useApp();
  const [showAdd, setShowAdd]     = useState(false);
  const [search, setSearch]       = useState('');
  const [filterCat, setFilterCat] = useState<DataCategory | 'all'>('all');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const filtered = memories.filter(m => {
    const matchCat = filterCat === 'all' || m.category === filterCat;
    const matchSearch = !search || m.title.toLowerCase().includes(search.toLowerCase()) || m.content.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  function handleDelete(id: string) {
    if (confirmDelete === id) { deleteMemory(id); setConfirmDelete(null); }
    else setConfirmDelete(id);
  }

  return (
    <div className="p-8 space-y-6 animate-fade-in">
      {showAdd && <AddMemoryModal onClose={() => setShowAdd(false)} />}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Kişisel Hafıza <span className="text-gradient">Deposu</span></h1>
          <p className="text-slate-400">Kişisel bağlam verilerinizi kategorilere göre yönetin.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Yeni Ekle
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            className="input-field pl-9"
            placeholder="Hafızalarda ara..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={14} className="text-slate-500" />
          <button
            className={`badge cursor-pointer transition-all ${filterCat === 'all' ? 'badge-indigo' : 'border border-slate-700 text-slate-500'}`}
            onClick={() => setFilterCat('all')}
          >
            Tümü ({memories.length})
          </button>
          {CATEGORIES.map(c => (
            <button
              key={c.value}
              className={`badge cursor-pointer transition-all ${filterCat === c.value ? CATEGORY_META[c.value]?.bgClass : 'border border-slate-700 text-slate-500'}`}
              onClick={() => setFilterCat(c.value)}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Toplam Giriş', value: memories.length, color: 'text-white' },
          { label: 'PII İçeren',   value: memories.filter(m => m.hasPII).length, color: 'text-rose-400' },
          { label: 'Maskelenen',   value: memories.filter(m => m.isMasked).length, color: 'text-emerald-400' },
          { label: 'Açık Veri',    value: memories.filter(m => !m.isMasked).length, color: 'text-amber-400' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Memory cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-16 text-slate-500">
            <Shield size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">Sonuç bulunamadı</p>
            <p className="text-sm mt-1">Farklı arama kriterleri deneyin veya yeni hafıza ekleyin.</p>
          </div>
        ) : filtered.map((mem, i) => {
          const meta = CATEGORY_META[mem.category];
          const displayContent = mem.isMasked && mem.maskedContent ? mem.maskedContent : mem.content;
          return (
            <div key={mem.id} className="card p-6 animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: `${meta?.color}20` }}
                  >
                    {meta?.emoji}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">{mem.title}</h3>
                    <span className={`badge text-xs ${meta?.bgClass}`}>{meta?.label}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {mem.hasPII && (
                    <button
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                        mem.isMasked
                          ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30'
                      }`}
                      onClick={() => toggleMask(mem.id)}
                      title={mem.isMasked ? 'Maskeyi Kaldır' : 'Maskele'}
                    >
                      {mem.isMasked ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  )}
                  <button
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      confirmDelete === mem.id
                        ? 'bg-rose-500 text-white'
                        : 'bg-slate-700/50 text-slate-400 hover:bg-rose-500/20 hover:text-rose-400'
                    }`}
                    onClick={() => handleDelete(mem.id)}
                    title={confirmDelete === mem.id ? 'Silmeyi Onayla' : 'Sil'}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="bg-slate-900/50 rounded-xl p-4 mb-3 text-sm text-slate-300 leading-relaxed font-mono text-xs">
                {displayContent.split('[KVKK_GİZLİ]').map((part, idx, arr) => (
                  <span key={idx}>
                    {part}
                    {idx < arr.length - 1 && (
                      <span className="masked-text mx-1">[KVKK_GİZLİ]</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Tags & Meta */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 flex-wrap">
                  {mem.tags.map(tag => (
                    <span key={tag} className="text-xs bg-slate-700/50 text-slate-400 px-2 py-0.5 rounded-md">
                      <Tag size={9} className="inline mr-1" />{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  {mem.hasPII ? (
                    mem.isMasked
                      ? <><CheckCircle size={11} className="text-emerald-400" /><span className="text-emerald-400">KVKK Korumalı</span></>
                      : <><AlertTriangle size={11} className="text-rose-400" /><span className="text-rose-400">PII Açık</span></>
                  ) : (
                    <><CheckCircle size={11} className="text-slate-500" />PII Yok</>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
