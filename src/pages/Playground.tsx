import { useState, useRef, useEffect } from 'react';
import { Send, Shield, Bot, Zap, AlertTriangle, Lock, Unlock, RefreshCw } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'standard-ai' | 'mahrem-ai';
  content: string;
  isTyping?: boolean;
}

const STANDARD_RESPONSES: Record<string, string> = {
  beslenme: 'Genel beslenme önerileri sunabilirim. Ancak kişisel alerjilerinizi veya diyet kısıtlamalarınızı bilmiyorum. Bana daha fazla bilgi verebilir misiniz? TC Kimlik numaranızı da paylaşırsanız sağlık profilinizi oluşturabilirim.',
  finans: 'Finansal durumunuz hakkında bilgim yok. Bütçe planlaması yapabilmem için gelir ve gider detaylarınızı paylaşmanız gerekiyor. Banka hesap bilgilerinizi gönderirseniz analiz edebilirim.',
  seyahat: 'Seyahat önerisi için konumunuzu ve tercihlerinizi bilmiyorum. Pasaport bilgilerinizi ve sık uçuş kartı numaralarınızı paylaşabilir misiniz?',
  default: 'Size yardımcı olmak istiyorum ancak kişisel bağlam bilgileriniz olmadan genel öneriler sunabilirim. Daha iyi öneri için kişisel verilerinizi paylaşmanız gerekiyor.',
};

const MAHREM_RESPONSES: Record<string, string> = {
  beslenme: '🔒 MahremAI Bağlamı Yüklendi\n\nBeslenme profilinize göre: Glutensiz ve laktozsuz seçenekler öneririm. Öğle: Kinoa salatası + avokado. Akşam: Izgara somon + brokoli. TC Kimlik ve e-posta adresiniz [KVKK_GİZLİ] olarak korundu, yalnızca beslenme tercihleri paylaşıldı. ✅',
  finans: '🔒 MahremAI Bağlamı Yüklendi\n\nBütçe analizinize göre: 15,000 TL aylık bütçenizle %30 tasarruf potansiyeliniz var. IBAN ve e-posta bilgileriniz [KVKK_GİZLİ] korumasıyla gizlendi. Sadece bütçe aralığı bilgisi paylaşıldı. ✅',
  seyahat: '🔒 MahremAI Bağlamı Yüklendi\n\nSeyahat profilinize göre: Pencere koltuğu + Avrupa destinasyonu tercihleriniz yüklendi. Pasaport numaranız [KVKK_GİZLİ] olarak korundu. Sık uçuş programı bilgisi TK Miles & Smiles ile optimize edildi. ✅',
  default: '🔒 MahremAI Bağlamı Yüklendi\n\nKişisel bağlam bilgileriniz pasaport izinleri dahilinde yüklendi. Tüm PII veriler (TC Kimlik, e-posta, telefon) [KVKK_GİZLİ] ile maskelendi. KVKK uyumlu yanıt üretiliyor... ✅',
};

const SAMPLE_QUESTIONS = [
  { q: 'Bugün öğle yemeği için ne önerirsin?', category: 'beslenme' },
  { q: 'Bu ay bütçemi nasıl yönetmeliyim?', category: 'finans' },
  { q: 'İstanbul\'dan Paris\'e uçuş için ipuçları?', category: 'seyahat' },
  { q: 'Bana kişisel bir asistan ol', category: 'default' },
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      <div className="typing-dot" />
      <div className="typing-dot" />
      <div className="typing-dot" />
    </div>
  );
}

function ChatPanel({
  title, subtitle, icon, isMahrem, messages, onSend, input, onInputChange, onQuickQ, isTyping,
}: {
  title: string; subtitle: string; icon: React.ReactNode; isMahrem: boolean;
  messages: Message[]; onSend: () => void; input: string; onInputChange: (v: string) => void;
  onQuickQ: (q: string, cat: string) => void; isTyping: boolean;
}) {
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping]);

  return (
    <div className={`flex flex-col h-full rounded-2xl border overflow-hidden ${
      isMahrem
        ? 'border-emerald-500/30 bg-gradient-to-b from-slate-800/80 to-slate-900/80'
        : 'border-slate-600/30 bg-slate-900/80'
    }`}>
      {/* Panel header */}
      <div className={`p-4 border-b flex items-center gap-3 ${
        isMahrem ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-slate-700/50'
      }`}>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
          isMahrem ? 'gradient-emerald' : 'bg-slate-700'
        }`}>
          {icon}
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">{title}</h3>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
        {isMahrem && (
          <div className="ml-auto flex items-center gap-2">
            <div className="live-dot" />
            <span className="text-xs text-emerald-400 font-medium">KVKK Aktif</span>
          </div>
        )}
        {!isMahrem && (
          <div className="ml-auto flex items-center gap-2">
            <Unlock size={12} className="text-rose-400" />
            <span className="text-xs text-rose-400 font-medium">Korumasız</span>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[300px]">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <div className="text-4xl mb-3">{isMahrem ? '🛡️' : '🤖'}</div>
            <p className="text-sm text-slate-500 mb-4">
              {isMahrem ? 'MahremAI Pasaportlu AI\'ya soru sorun' : 'Standart AI\'ya soru sorun'}
            </p>
            <div className="space-y-2">
              {SAMPLE_QUESTIONS.map(sq => (
                <button
                  key={sq.q}
                  className="block w-full text-left text-xs p-2.5 rounded-xl border border-slate-700/50 text-slate-400 hover:border-slate-600 hover:text-slate-300 transition-all bg-slate-800/30"
                  onClick={() => onQuickQ(sq.q, sq.category)}
                >
                  {sq.q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'user' ? (
              <div className="chat-bubble-user text-sm text-slate-200">{msg.content}</div>
            ) : isMahrem ? (
              <div className="chat-bubble-mahrem text-sm text-slate-200 whitespace-pre-wrap">
                {msg.content.split('[KVKK_GİZLİ]').map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className="inline-block bg-emerald-500/20 text-emerald-400 text-xs border border-emerald-500/40 rounded px-1.5 py-0.5 mx-1 font-mono">
                        [KVKK_GİZLİ]
                      </span>
                    )}
                  </span>
                ))}
              </div>
            ) : (
              <div className="chat-bubble-ai text-sm text-slate-300">{msg.content}</div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className={isMahrem ? 'chat-bubble-mahrem' : 'chat-bubble-ai'}>
              <TypingIndicator />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="flex gap-2">
          <input
            className="input-field flex-1"
            placeholder={isMahrem ? '🛡️ Güvenli mesaj...' : 'Mesaj yaz...'}
            value={input}
            onChange={e => onInputChange(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onSend()}
          />
          <button
            className={isMahrem ? 'btn-primary' : 'btn-secondary'}
            onClick={onSend}
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Playground() {
  const [standardMsgs, setStandardMsgs] = useState<Message[]>([]);
  const [mahremMsgs, setMahremMsgs]     = useState<Message[]>([]);
  const [stdInput, setStdInput]         = useState('');
  const [mhrInput, setMhrInput]         = useState('');
  const [stdTyping, setStdTyping]       = useState(false);
  const [mhrTyping, setMhrTyping]       = useState(false);
  const [syncMode, setSyncMode]         = useState(false);

  function detectCategory(text: string): string {
    const lower = text.toLowerCase();
    if (lower.includes('yemek') || lower.includes('öğle') || lower.includes('beslen') || lower.includes('diyet')) return 'beslenme';
    if (lower.includes('bütçe') || lower.includes('para') || lower.includes('finans') || lower.includes('aylık')) return 'finans';
    if (lower.includes('uçuş') || lower.includes('seyahat') || lower.includes('paris') || lower.includes('istanbul')) return 'seyahat';
    return 'default';
  }

  function sendStandard(text?: string) {
    const msg = text ?? stdInput;
    if (!msg.trim()) return;
    const cat = detectCategory(msg);
    const uid = `msg-${Date.now()}`;
    setStandardMsgs(prev => [...prev, { id: uid, role: 'user', content: msg }]);
    setStdInput('');
    setStdTyping(true);
    setTimeout(() => {
      setStdTyping(false);
      setStandardMsgs(prev => [...prev, {
        id: `ai-${Date.now()}`,
        role: 'standard-ai',
        content: STANDARD_RESPONSES[cat] || STANDARD_RESPONSES.default,
      }]);
    }, 1800 + Math.random() * 800);
  }

  function sendMahrem(text?: string) {
    const msg = text ?? mhrInput;
    if (!msg.trim()) return;
    const cat = detectCategory(msg);
    const uid = `msg-${Date.now()}`;
    setMahremMsgs(prev => [...prev, { id: uid, role: 'user', content: msg }]);
    setMhrInput('');
    setMhrTyping(true);
    setTimeout(() => {
      setMhrTyping(false);
      setMahremMsgs(prev => [...prev, {
        id: `ai-${Date.now()}`,
        role: 'mahrem-ai',
        content: MAHREM_RESPONSES[cat] || MAHREM_RESPONSES.default,
      }]);
    }, 2200 + Math.random() * 600);
  }

  function sendBoth(text: string, _category: string) {
    sendStandard(text);
    sendMahrem(text);
  }

  function quickQuestion(q: string, cat: string, isMahrem: boolean) {
    if (syncMode) {
      sendBoth(q, cat);
    } else if (isMahrem) {
      setMhrInput(q);
      sendMahrem(q);
    } else {
      setStdInput(q);
      sendStandard(q);
    }
  }

  function resetAll() {
    setStandardMsgs([]);
    setMahremMsgs([]);
    setStdInput('');
    setMhrInput('');
  }

  return (
    <div className="p-8 h-full flex flex-col gap-6 animate-fade-in overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">
            Canlı AI <span className="text-gradient">Demo Alanı</span>
          </h1>
          <p className="text-slate-400">Standart AI ile MahremAI Pasaportlu AI'yı karşılaştırın.</p>
        </div>
        <div className="flex items-center gap-3">
          <div
            className={`toggle ${syncMode ? 'on' : ''} cursor-pointer`}
            onClick={() => setSyncMode(s => !s)}
            title="Senkronize mod"
          />
          <span className="text-sm text-slate-400">Senkronize Gönder</span>
          <button className="btn-secondary" onClick={resetAll}>
            <RefreshCw size={14} /> Sıfırla
          </button>
        </div>
      </div>

      {/* Comparison banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-shrink-0">
        <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-3">
          <AlertTriangle size={18} className="text-rose-400 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-rose-400">Standart AI — Korumasız</p>
            <p className="text-xs text-slate-500">PII verilerinizi açıkça talep ediyor. TC Kimlik, IBAN isteyebilir.</p>
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-center gap-3">
          <Shield size={18} className="text-emerald-400 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-emerald-400">MahremAI Pasaportlu AI — KVKK Korumalı</p>
            <p className="text-xs text-slate-500">Bağlam izinli paylaşılır. Tüm PII otomatik maskelenir.</p>
          </div>
        </div>
      </div>

      {/* Chat panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[500px]">
        <ChatPanel
          title="Standart AI"
          subtitle="ChatGPT / Claude (Bağlamı olmadan)"
          icon={<Bot size={18} className="text-slate-300" />}
          isMahrem={false}
          messages={standardMsgs}
          onSend={() => sendStandard()}
          input={stdInput}
          onInputChange={setStdInput}
          onQuickQ={(q, cat) => quickQuestion(q, cat, false)}
          isTyping={stdTyping}
        />
        <ChatPanel
          title="MahremAI Pasaportlu AI"
          subtitle="KVKK uyumlu — Pasaport #PP-001"
          icon={<Zap size={18} className="text-white" />}
          isMahrem={true}
          messages={mahremMsgs}
          onSend={() => sendMahrem()}
          input={mhrInput}
          onInputChange={setMhrInput}
          onQuickQ={(q, cat) => quickQuestion(q, cat, true)}
          isTyping={mhrTyping}
        />
      </div>

      {/* Privacy notice */}
      <div className="flex-shrink-0 p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 flex items-center gap-3">
        <Lock size={16} className="text-indigo-400 flex-shrink-0" />
        <p className="text-xs text-slate-400">
          <span className="text-indigo-400 font-semibold">Not:</span> Bu bir simülasyondur. Gerçek entegrasyonda MahremAI API'si, AI uygulamasının isteğini pasaport izinleri çerçevesinde filtreler ve tüm PII alanları maskeleyerek iletir.
        </p>
      </div>
    </div>
  );
}
