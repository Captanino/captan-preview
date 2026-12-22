# CAPTAN — Domain, Hosting ve Kurumsal E-Posta Kurulum Rehberi

Bu rehber, **`CAPTAN`** markasını internete en profesyonel ve en ekonomik şekilde çıkarmak için hazırlanmıştır.

---

## 1. Canlı DNS Kontrol Sonuçları (Hangisi Boşta?)

Bu proje hazırlanırken `.de` ve global uzantılar için DNS NS kayıtları canlı olarak kontrol edildi. Sonuç tablosu:

| Domain | Durum (NS Kontrolü) | Not |
| :--- | :--- | :--- |
| `captan.de` | **Dolu (Yönlendirme)** | `ns2.redirectdom.com` — Kayıtlı / yönlendirmede |
| **`bycaptan.de`** | **Muhtemelen Boşta** | **1 Numaralı Öneri** — Kısa, tire yok, şık, marka adı `CAPTAN` kalır |
| `by-captan.de` | **Muhtemelen Boşta** | Alternatif tireli versiyon (koruma amaçlı alınabilir) |
| `captanstudio.de` | **Muhtemelen Boşta** | Tiresiz stüdyo alternatifi |
| `captan-studio.de` | **Muhtemelen Boşta** | Tireli stüdyo alternatifi |
| `studio-captan.de` | **Muhtemelen Boşta** | Stüdyo odaklı alternatif |
| `studiocaptan.de` | **Muhtemelen Boşta** | Kısa stüdyo alternatifi |
| `captan-web.de` | **Muhtemelen Boşta** | Doğrudan web odaklı alternatif |
| `captanweb.de` | **Muhtemelen Boşta** | Tiresiz web alternatifi |
| `captandigital.de` | **Muhtemelen Boşta** | Dijital odaklı alternatif |
| `captan-digital.de` | **Muhtemelen Boşta** | Tireli dijital alternatif |
| `wearecaptan.de` | **Muhtemelen Boşta** | Ajans havası yüksek alternatif |
| `captan.studio` | **Muhtemelen Boşta** | Modern uluslararası uzantı |
| `captan.agency` | **Muhtemelen Boşta** | Ajans uzantısı |
| `captan.design` | **Muhtemelen Boşta** | Tasarım uzantısı |

> **Önemli:** DNS NS kaydı bulunmaması (%95 boşta demektir ama kesin satın alma öncesi) GoDaddy, IONOS veya DENIC üzerinden anlık sepete ekleyerek fiyatı teyit etmen gerekir. Bu klasördeki tüm şablonlar varsayılan olarak **`bycaptan.de`** ve **`kontakt@bycaptan.de`** kullanır; farklı bir domain alırsan tek bir "Bul ve Değiştir" (Find & Replace) ile güncelleyebilirsin.

---

## 2. GoDaddy mi, IONOS mu, Cloudflare mı?

Sorunda **GoDaddy.com** paylaştığın için dürüst karşılaştırma:

- **GoDaddy.com:** Arayüzü kolaydır, ilk yıl `.de` domaini genelde kampanyalı ucuzdur (~1–5 €), **ancak** yenileme (2. yıl) ücretleri ve e-posta (Microsoft 365 / Workspace) eklentileri pahalıdır (~15–20 €/yıl + mail ücreti).
  - *GoDaddy’den alacaksan:* Sepette önerilen "Domain Privacy", "Website Builder" ve "E-Mail eklentisi" kutucuklarının hepsini **kapat/reddet**. Sadece çıplak domaini al!
- **IONOS.de (Almanya Esnaf Standardı):** `.de` domaini + 1 adet gerçek posta kutusu (`kontakt@bycaptan.de`) ilk yıl çok ucuzdur (~1 €/ay). Sonraki yıl ~5–6 €/ay civarına gelir. Kurulumu en zahmetsiz yoldur.
- **Cloudflare / Namecheap + Ücretsiz Hosting + Zoho Mail (En Ekonomik):** Domaini ucuz bir kayıtçıdan (ör. IONOS sadece domain veya Porkbun/Namecheap) alıp siteni **ücretsiz** yayınlarsın, maili de ücretsiz bağlarsın.

---

## 3. Adım Adım Sıfır Maliyete Yakın Kurulum (Profesyonel Yol)

### Adım A: Domaini Al
Tercihen **`bycaptan.de`** (ve bütçe varsa koruma amaçlı `by-captan.de` veya `captan.studio`) domainini satın al. `.de` kayıtlarında DENIC gereği kendi gerçek adın, soyadın ve Gerlingen adresin girilmelidir (herkese açık WHOIS’te gizlenir).

### Adım B: Web Sitesini Ücretsiz Yayınla (Cloudflare Pages veya Netlify)
1. Önce PowerShell'de tek komutla yayına hazır `dist/` klasörünü üret:
   ```powershell
   powershell -ExecutionPolicy Bypass -File "scripts\build-deploy.ps1"
   ```
2. Oluşan **`dist/`** klasörünü doğrudan **Cloudflare Pages** veya **Netlify** paneline sürükle-bırak yaparak ücretsiz yayınla.
3. Dashboard üzerinden **"Custom Domain"** kısmına `bycaptan.de` ve `www.bycaptan.de` ekle. SSL (HTTPS kilidi) otomatik aktif olur.

### Adım C: `kontakt@bycaptan.de` Kurumsal E-Posta Kurulumu
Esnafa asla `@gmail.com` ile yazma. İki seçenek:

1. **Kolay Yol (IONOS Mail):** Domaini IONOS’tan paketli aldıysan panelden `kontakt@bycaptan.de` kutusunu 2 tıkla açarsın.
2. **Ücretsiz Yol (Zoho Mail EU Forever Free):**
   - [zoho.com/mail](https://www.zoho.com/mail/) üzerinden **"Forever Free Plan"** (5 kullanıcıya kadar ücretsiz, EU veri merkezi `zoho.eu`) seç.
   - Domainini (`bycaptan.de`) ekle.
   - Domain aldığın yerdeki **DNS Yönetimi** ekranına Zoho’nun vereceği şu kayıtları ekle (örnek yapı):
     - **TXT (Doğrulama):** `zoho-verification=...`
     - **MX Kayıtları:** `mx.zoho.eu` (Priority 10), `mx2.zoho.eu` (Priority 20), `mx3.zoho.eu` (Priority 50)
     - **SPF (TXT):** `v=spf1 include:zoho.eu ~all`
     - **DKIM (TXT):** Zoho panelinin ürettiği `zmail._domainkey` anahtarı
     - **DMARC (TXT - `_dmarc`):** `v=DMARC1; p=none; rua=mailto:kontakt@bycaptan.de`
   - Son olarak `templates/akquise-skripte.md` içindeki HTML imzayı Zoho Mail imza ayarlarına yapıştır.
