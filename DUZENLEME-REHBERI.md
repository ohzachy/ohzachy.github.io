# 📝 Enes Öztürk Portfolyo — Düzenleme Rehberi

Bu rehber, sitedeki bilgileri nasıl değiştireceğini ve değişiklikleri nasıl yayına alacağını adım adım anlatır.

**Site adresi:** https://ohzachy.github.io/
**Proje klasörü:** `C:\Users\USER\Desktop\portfolyo`
**GitHub deposu:** https://github.com/ohzachy/ohzachy.github.io

---

## 1. Temel mantık

> **Dosyayı düzenle → kaydet → GitHub'a gönder → 1–2 dakika sonra sitede görünür.**

Asıl düzenleyeceğin dosya:

```
index.html
```

Tasarımı (renkler, boşluklar) değiştirmek istersen:

```
css/style.css
```

---

## 2. Neyi nerede değiştireceksin?

`index.html` dosyasını Not Defteri veya VS Code ile aç. **Ctrl + F** ile aşağıdaki kelimeleri aratarak ilgili yeri bulabilirsin.

| Ne? | Arat | Not |
| --- | --- | --- |
| İsim | `Enes Öztürk` | Birçok yerde geçer, hepsini değiştir |
| Tanıtım yazısı | `RC uçaklar tasarlıyor` | Hero (giriş) bölümü |
| İstatistikler | `data-count` | 3, 12, 2, 36 |
| Projeler | `project__title` | 6 proje kartı |
| Deneyim / eğitim | `timeline__item` | Tarih ve açıklamalar |
| İletişim | `ohzachy@gmail.com` | E-posta adresi |
| Yetenek yüzdeleri | `data-level` | 75–90 arası değerler |
| Sosyal linkler | `github.com/ohzachy` | GitHub / LinkedIn / e-posta |

### İstatistik değiştirme

```html
<span class="stat__num" data-count="3">0</span>
...
<p class="stat__label">Yıl maker deneyimi</p>
```

- `data-count="3"` → sayıyı değiştir (ör. `5`)
- `Yıl maker deneyimi` → etiketi değiştir

### Proje değiştirme

```html
<h3 class="project__title">SkyRunner RC</h3>
<p class="project__desc">Köpük gövde ve karbon çubuklarla ürettiğim 1.2 m kanat açıklıklı RC uçak.</p>
```

Sadece **etiketlerin arasındaki yazıyı** değiştir. `class="..."` kısımlarına dokunma.

Proje linki:

```html
<a href="#" class="project__link">Projeyi görüntüle →</a>
```

`#` yerine gerçek linki yaz:

```html
<a href="https://github.com/ohzachy/proje-adi" target="_blank" rel="noopener" class="project__link">Projeyi görüntüle →</a>
```

### Yeni proje ekleme / silme

- **Eklemek için:** Bir `<article class="project reveal"> ... </article>` bloğunu tamamen kopyala, altına yapıştır ve içeriğini değiştir.
- **Silmek için:** İlgili `<article> ... </article>` bloğunun tamamını sil.

### Deneyim / eğitim değiştirme

```html
<p class="timeline__date">2023 — Günümüz</p>
<h3 class="timeline__title">Maker &amp; RC Uçak Projeleri</h3>
<p class="timeline__org">Kişisel projeler · Türkiye</p>
<p class="timeline__desc">RC uçak tasarımı, 3D baskı ve telemetri sistemleri geliştiriyorum.</p>
```

### İletişim bilgisi değiştirme

```html
<a href="mailto:ohzachy@gmail.com">ohzachy@gmail.com</a>
```

E-posta değişecekse **iki yeri de** değiştir (`mailto:` kısmı dahil).

### Renk değiştirme

`css/style.css` dosyasının en üstündeki değişkenleri düzenle:

```css
:root {
  --blue:   #3b82f6;
  --indigo: #6366f1;
  --violet: #8b5cf6;
  --cyan:   #22d3ee;
  --lime:   #a3e635;
  --grad:   linear-gradient(120deg, #2563eb, #7c3aed 55%, #06b6d4);
}
```

---

## 3. Bilgisayardan düzenleme (önerilen)

### a) Dosyayı aç

1. Masaüstü → `portfolyo` klasörü
2. `index.html` → sağ tık → **Birlikte aç → Not Defteri** (veya VS Code)
3. Değişiklikleri yap → **Ctrl + S** ile kaydet

### b) Önizle

- `index.html` dosyasına çift tıkla, **veya**
- `baslat.bat` dosyasına çift tıkla → `http://localhost:8000`

### c) Yayına gönder

PowerShell aç ve şunları çalıştır:

```powershell
cd C:\Users\USER\Desktop\portfolyo
git add .
git commit -m "Bilgiler güncellendi"
git push
```

İlk seferde tarayıcı açılıp GitHub girişi isteyebilir; izin ver.

### d) Kontrol et

1–2 dakika bekle → https://ohzachy.github.io/ adresini **Ctrl + F5** ile yenile.

---

## 4. Tarayıcıdan düzenleme (telefondan bile)

1. https://github.com/ohzachy/ohzachy.github.io adresine git
2. `index.html` dosyasına tıkla
3. Sağ üstteki **kalem (Edit)** ikonuna bas
4. Yazıyı değiştir
5. Alttaki **Commit changes** butonuna bas
6. 1–2 dakika sonra site güncellenir

`css/style.css` için de aynı yöntem geçerli. Uzun HTML'i telefonda düzenlemek zor olabilir; küçük yazı değişiklikleri için pratiktir.

---

## 5. Sık yapılan hatalar

- ❌ Değişiklik yaptıktan sonra **push/commit yapmamak** → canlı sitede görünmez.
- ❌ `class="..."`, `id="..."` veya tırnakları silmek → tasarım bozulur.
- ❌ Dosya adlarını değiştirmek → `index.html`, `style.css`, `main.js` aynı kalmalı.
- ❌ Hem bilgisayardan hem GitHub'dan aynı anda düzenlemek → çakışma olabilir.

Aynı anda iki yerden düzenlediysen önce şunu çalıştır:

```powershell
cd C:\Users\USER\Desktop\portfolyo
git pull --rebase origin main
```

Sonra tekrar:

```powershell
git add .
git commit -m "Güncelleme"
git push
```

- Site güncellenmezse önbelleği temizle: telefonda sayfayı aşağı çekip yenile, bilgisayarda **Ctrl + F5**.
- Türkçe karakterlerde sorun yok; tüm dosyalar UTF-8 kodlamasındadır.

---

## 6. Kısa özet (ezber)

```powershell
# 1. index.html'i düzenle ve kaydet
# 2. yayınla:
cd C:\Users\USER\Desktop\portfolyo
git add .
git commit -m "Güncelleme"
git push
```

---

## 7. Faydalı bilgiler

- **Yerel önizleme:** `baslat.bat` → http://localhost:8000
- **Canlı site:** https://ohzachy.github.io/
- **GitHub deposu:** https://github.com/ohzachy/ohzachy.github.io
- **Form:** Şu an demo; gerçek mesaj göndermek için Formspree bağlanabilir (README.md'de anlatılıyor).
- **Fotoğraf ekleme:** Proje kartlarına gerçek fotoğraf koymak istersen `img` klasörü oluşturup `<img>` etiketiyle ekleyebilirsin; istersen birlikte yaparız.
