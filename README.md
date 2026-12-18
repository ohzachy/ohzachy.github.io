# ✈️ Enes Öztürk — Kişisel Portfolyo

Saf HTML, CSS ve JavaScript ile yapılmış, mavi–turkuaz–mor tonlarında modern bir tek sayfalık portfolyo. Derleme, kurulum veya bağımlılık gerekmez.

**Konum:** `C:\Users\USER\Desktop\portfolyo`

> 📝 Bilgileri nasıl güncelleyeceğini adım adım öğrenmek için: **[DUZENLEME-REHBERI.md](DUZENLEME-REHBERI.md)**

## 📁 Dosya yapısı

```
portfolyo/
├─ index.html               # Tüm içerik ve bölümler
├─ css/style.css            # Tasarım, tema, animasyonlar, duyarlılık
├─ js/main.js               # Tema, menü, animasyonlar, form
├─ DUZENLEME-REHBERI.md     # Bilgi güncelleme rehberi
└─ README.md
```

## ▶️ Çalıştırma

`index.html` dosyasına çift tıkla. Yerel sunucu istersen:

```bash
# Python ile
python -m http.server 5500

# veya Node.js ile
npx serve .
```

Sonra tarayıcıda `http://localhost:5500` adresini aç.

## ✏️ Güncellenmesi gereken yer tutucular

Site senin bilgilerinle dolu, ama şu kısımlar **örnek** — gerçek verilerinle değiştirmelisin:

| Alan | Nerede? | Şu anki değer |
| --- | --- | --- |
| Deneyim yılı | `.stat__num` (`data-count="3"`) | 3+ |
| Proje sayısı | `data-count="12"` | 12+ |
| RC uçak sayısı | `data-count="2"` | 2 |
| Deneyap süresi | `data-count="36"` | 36 ay |
| Proje bağlantıları | `href="#"` (6 kart) | Boş |
| Deneyap tarihleri | `.timeline__date` | 2022 — 2025 |
| Yetenek yüzdeleri | `data-level="..."` | 75–90 |

Proje kartlarının başlık, açıklama ve etiketlerini kendi projelerine göre düzenle. Gerçek link varsa `href="#"` yerine yaz.

## 🎨 Renk paleti

`css/style.css` dosyasının en üstündeki değişkenleri değiştir:

```css
:root {
  --blue:   #3b82f6;
  --indigo: #6366f1;
  --violet: #8b5cf6;
  --cyan:   #22d3ee;
  --lime:   #a3e635;
  --accent: #22d3ee;   /* ince vurgular; açık temada otomatik koyulaşır */
  --grad:   linear-gradient(120deg, #2563eb, #7c3aed 55%, #06b6d4);
}
```

Farklı bir hava istersen örnek paletler:

- **Turkuaz–yeşil:** `#0d9488`, `#14b8a6`, `#84cc16`
- **Lacivert–altın:** `#1e3a8a`, `#f59e0b`, `#fbbf24`
- **Grafit–elektrik mavisi:** `#1e293b`, `#3b82f6`, `#38bdf8`

## 🎨 Özellikler

- **Açık / koyu tema** — seçim `localStorage` ile hatırlanır, sistem tercihine uyar.
- **Animasyonlu arka plan** — yumuşak renk lekeleri ve grain dokusu.
- **Yazı makinesi** — hero'daki unvanlar arasında döner.
- **Scroll animasyonları** — `IntersectionObserver` ile sırayla belirme.
- **Sayaçlar ve yetenek çubukları** — görünür olunca canlanır.
- **Aktif menü vurgusu** — hangi bölümdeysen o link işaretlenir.
- **Mobil menü** — hamburger + klavye (Esc) desteği.
- **Form doğrulama** — ad, e-posta ve mesaj kontrolü + toast bildirimi.
- **Erişilebilirlik** — skip link, `aria-*` etiketleri, `prefers-reduced-motion` desteği.
- **Tamamen duyarlı** — telefon, tablet ve masaüstü.

## 📮 Formu gerçekten çalıştırma

Form **FormSubmit** servisine bağlı — kayıt ve ücret gerekmez, mesajlar doğrudan `ohzachy@gmail.com` adresine düşer.

```html
<form class="form" id="contact-form" action="https://formsubmit.co/ajax/ohzachy@gmail.com" method="POST" novalidate>
```

**İlk kullanım:** İlk test mesajından sonra FormSubmit `ohzachy@gmail.com` adresine bir **onay e-postası** gönderir. İçindeki "Activate Form" butonuna bir kez tıklaman gerekir; sonrasında tüm mesajlar otomatik gelir.

E-posta adresini değiştirmek için `index.html` içindeki `action` satırındaki adresi güncelle.

Alternatifler: Web3Forms (ayda 250 ücretsiz), Formspree, EmailJS veya kendi backend'in.

## 🚀 Yayına alma (ücretsiz)

- **GitHub Pages:** Repoyu GitHub'a at → Settings → Pages → Branch: `main` / root.
- **Netlify / Vercel:** Klasörü sürükle-bırak, anında yayında.
- **Cloudflare Pages:** Git bağla, boş build komutu ve kök dizin ile yayınla.

## 🌐 Not

Yazı tipleri Google Fonts'tan yüklenir; internet yoksa sistem yazı tiplerine düşer. Başka harici bağımlılık yoktur.
