# 🛡️ MahremAI (Mahrem.ai)

> **KVKK Uyumlu Kişisel Veri & AI Ağ Geçidi (Personal AI Passport & Privacy Vault)**  
> *Kişisel bağlamınızı silolardan kurtarın; yapay zekaya yalnızca izin verdiğiniz kadarını, KVKK korumasıyla aktarın.*

---

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![KVKK Compliant](https://img.shields.io/badge/KVKK-Uyumlu_Engine-10B981?style=for-the-badge&logo=shield&logoColor=white)](https://www.kvkk.gov.tr/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

---

## 🌟 Proje Vizyonu & Çözülen Problem

Günümüzde büyük dil modelleri (**ChatGPT**, **Claude**, **Gemini**, **Perplexity** vb.) bireysel kullanıcılar için vazgeçilmez birer asistan haline geldi. Ancak bu devrim beraberinde kritik sorunlar doğuruyor:

1. **Veri Kilitlenmesi (Vendor Lock-in):** Tercihleriniz, sağlık verileriniz, diyet geçmişiniz veya çalışma tarzınız tek bir platformda hapsoluyor. Başka bir AI modeline geçtiğinizde her şeyi sıfırdan öğretmek zorunda kalıyorsunuz.
2. **Mahremiyet ve Gizlilik Riskleri:** T.C. Kimlik numaraları, e-posta adresleri, telefon numaraları, IBAN bilgileri ve finansal detaylar farkında olmadan LLM sunucularına doğrudan gönderiliyor.
3. **Hep Ya da Hiç (All-or-Nothing) İkilemi:** Bir asistana bağlam verirken her şeyi açmak ya da hiçbir şey verememek arasında kalıyoruz; granüler yetki yönetimi bulunmuyor.

### 💡 MahremAI Yaklaşımı: "Egoist Makineler & AI Pasaportu"
**MahremAI**, Y Combinator (2026) vizyonundaki **"Egoist Makineler / Kişisel AI Pasaportu"** konseptinden ilham alarak tasarlandı:
- Kullanıcı **tüm kişisel bağlamının ve hafızasının tek sahibidir**.
- AI servisleri kullanıcı verisine doğrudan ve sınırsızca erişemez.
- İhtiyaç duyulduğunda **kapsam ve süre kısıtlı dijital pasaportlar (Bearer Token / JSON context)** üretilir.
- Tüm hassas kişisel veriler yerelde taranarak KVKK kapsamında otomatik olarak anonimleştirilir (`[KVKK_GİZLİ]`).

---

## 🚀 Öne Çıkan Özellikler (100+ Değer Katan İnovasyonlar)

### 1. 🔒 Otomatik KVKK Maskeleme Engine (Local PII Sanitization)
- T.C. Kimlik No (11 haneli doğrulamalı desen), Türk telefon numaraları (+90 5xx / 05xx), e-posta adresleri, TR IBAN'ları ve kredi kartı numaraları anında yakalanır.
- Veri prompt içine girmeden önce istemci tarafında (Client-Side) otomatik olarak `[KVKK_GİZLİ]` etiketleriyle sansürlenir.
- Kullanıcı dilediğinde hafıza kartları bazında maskelemeyi açıp kapatabilir.

### 2. 🎫 Süreli & Kapsamlı Geçici AI Pasaportları (Scoped AI Passports)
- İlgili AI modeline (ör. *ChatGPT Günlük Asistan*, *Claude Kod Asistanı*, *E-Ticaret Danışmanı*) özel yetki tanımlama.
- **Granüler Kapsam (Scopes):** Yalnızca `Beslenme`, `Çalışma`, `Seyahat` veya `Finans` gibi izin verilen kategorilere okuma hakkı.
- **Zaman Aşımı (TTL):** 1 saat, 24 saat, 7 gün veya süresiz yetkilendirme.
- **Bearer Token & Context JSON:** Entegrasyon için anında kopyalanabilir ve AI sistem istemlerine (System Prompt) yapıştırılabilir temiz JSON çıktısı.
- Tek tıkla yetkiyi anında iptal etme (Revoke).

### 3. 🗄️ Kişisel Hafıza Deposu (Private Memory Vault)
- Kullanıcının tüm dijital belleği kategorize şekilde saklanır:
  - 🥗 **Beslenme & Sağlık:** Alerjiler, diyet modelleri, spor rutinleri.
  - 💳 **Finansal Tercihler:** Bütçe yaklaşımları, tasarruf kuralları, harcama alışkanlıkları.
  - 💼 **Çalışma Modu:** Kıdem, uzmanlık alanları, tercih edilen yanıt tonu ve mimariler.
  - ✈️ **Seyahat & Konum:** Şehir tercihleri, uçuş kriterleri, sık kullanılan rotalar.
- Gerçek zamanlı PII tespit rozeti ve arama/filtreleme.

### 4. ⚡ Canlı Karşılaştırma Laboratuvarı (Interactive Playground)
- **Pasaportsuz Standart AI:** Hiçbir bağlam ve mahremiyet süzgeci olmadan gelen jenerik yanıtlar.
- **MahremAI Pasaportlu Güvenli AI:** Yalnızca izin verilmiş bağlamı bilen, hassas verileri `[KVKK_GİZLİ]` olarak gören, hedefe yönelik ve kişiselleştirilmiş yanıtlar.
- İki yanıtı yan yana karşılaştırarak zaman ve token tasarrufunu deneyimleme.

### 5. 📊 Gerçek Zamanlı Erişim Analitiği & Denetim Günlüğü (Audit Trail)
- Hangi AI servisinin hangi veriyi ne zaman okuduğunu, ne zaman maskelediğini ve ne zaman eriştiğini gösteren canlı denetim günlüğü.
- Recharts ile zenginleştirilmiş haftalık erişim trendi, maskeleme oranı ve kategori bazlı dağılım grafikleri.

---

## 🛠️ Teknoloji Yığını (Tech Stack)

| Katman | Teknoloji | Açıklama |
| :--- | :--- | :--- |
| **Framework** | [React 19](https://react.dev/) | Modern bileşen mimarisi ve State yönetimi |
| **Dil** | [TypeScript](https://www.typescriptlang.org/) | Tip güvenliği ve ölçeklenebilir kod tabanı |
| **Build Aracı** | [Vite 8](https://vitejs.dev/) | Ultra hızlı derleme ve Hot Module Replacement (HMR) |
| **Stil / Tasarım** | [Tailwind CSS v4](https://tailwindcss.com/) | Modern Slate-Dark renk paleti, Glassmorphism ve şık UI |
| **Grafikler** | [Recharts](https://recharts.org/) | İnteraktif Alan (Area), Çubuk (Bar) ve Pasta (Pie) grafikleri |
| **İkonlar** | [Lucide React](https://lucide.dev/) | Minimalist ve tutarlı ikon seti |
| **Güvenlik** | Local Regex Engine | İstemci tarafında sıfır veri sızıntısıyla çalışan KVKK filtresi |

---

## 📂 Proje Dizin Yapısı

```bash
verim/
├── public/                 # Statik varlıklar
├── src/
│   ├── components/         # Ortak bileşenler (Sidebar, Navbar, Modal vb.)
│   ├── context/            # React Context (Merkezi State, Canlı Log Akışı)
│   ├── data/               # Başlangıç ve tohum verileri (seedData.ts)
│   ├── pages/              # Ana modül sayfaları
│   │   ├── Dashboard.tsx   # İstatistikler, Hızlı Aksiyonlar ve Canlı Akış
│   │   ├── Vault.tsx       # Kişisel Hafıza Deposu & KVKK İnceleme
│   │   ├── Passport.tsx    # AI Pasaport Oluşturucu & Token Yönetimi
│   │   ├── Playground.tsx  # Pasaportlu vs. Pasaportsuz AI Karşılaştırma
│   │   └── Analytics.tsx   # Recharts Tabanlı Güvenlik & Denetim Analitiği
│   ├── types/              # TypeScript arayüz ve tip tanımları
│   ├── utils/              # KVKK maskeleme, zaman biçimlendirme ve kripto araçları
│   ├── App.tsx             # Ana uygulama kabuğu
│   ├── main.tsx            # Giriş noktası
│   └── index.css           # Tailwind CSS ve özel cam efekti sınıfları
├── package.json            # Bağımlılıklar ve npm betikleri
├── tsconfig.json           # TypeScript yapılandırması
├── vite.config.ts          # Vite eklentileri ve derleyici ayarları
└── README.md               # Proje belgelendirmesi
```

---

## 💻 Kurulum ve Çalıştırma (Getting Started)

Projeyi yerel ortamınızda ayağa kaldırmak için aşağıdaki adımları izleyin:

### 1. Gereksinimler
- **Node.js** (v18.0.0 veya üzeri önerilir)
- **npm** (v9.0.0 veya üzeri) veya **pnpm / yarn**

### 2. Projeyi Klonlayın veya Dizine Geçin
```bash
git clone https://github.com/<KULLANICI_ADINIZ>/MahremAI.git
cd MahremAI
```

### 3. Bağımlılıkları Yükleyin
```bash
npm install
```

### 4. Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```

Tarayıcınızda [http://localhost:5173](http://localhost:5173) adresine giderek MahremAI uygulamasını hemen deneyimleyebilirsiniz.

### 5. Üretim (Production) Derlemesi Alın
```bash
npm run build
npm run preview
```

---

## 🔐 KVKK Uyumluluk ve Güvenlik Bildirgesi

- **Sıfır Sunucu İletimi (Zero Knowledge by Design):** Hafıza deponuzdaki kayıtlar harici bir üçüncü taraf sunucuya veya bulut veritabanına iletilmez; tarayıcınızın yerelinde işlenir.
- **Geçici Erişim İlkesi (Principle of Least Privilege):** Bir AI servisine pasaport oluştururken yalnızca görevin gerektirdiği kategoriler verilir.
- **Denetlenebilirlik (Auditability):** Tüm erişim teşebbüsleri şeffaf bir şekilde kayıt altına alınır ve kullanıcı tarafından anlık olarak incelenebilir.

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) kapsamında açık kaynak olarak sunulmuştur.
Dilediğiniz gibi geliştirebilir, çatallayabilir (fork) ve kendi yapay zeka iş akışlarınıza entegre edebilirsiniz.
