# SEO, AEO ve GEO Sürüm 2.0 — Teslim ve Canlı Kabul Raporu

* **Sözleşme:** `SEO_AEO_GEO_v2.0_2026-12-07` ([SEO_AEO_GEO.md](../SEO_AEO_GEO.md))
* **Kanonik Alan Adı:** `https://yesilaymutfak.com` (Firebase Hosting: `yesilay-finans-kokpit` / target: `cem-yesilay`)
* **Yayın Sürümü (`release_id`):** `ccba7b2`
* **Önizleme Kabul (`./dist`):** **`TEST_VERIFIED`** (`run_id: 6679eb595b55`, `2026-12-07T19:25:28+00:00`, `preview_verified: true`)
* **Canlı Teknik Kabul (`https://yesilaymutfak.com`):** HTTP + Tarayıcı + Sürüm + IndexNow aşamaları **`GEÇTİ`** (`run_id: d66cbdcf7f0d`, `2026-12-07T21:10:47+00:00`)
* **Genel Canlı Sonuç (`outcome`):** **`INCOMPLETE`** (`verified_score: null`, `exit_code: 2`) — Yalnızca dış platform erişimleri (`GSC`, `Bing`, `GA4`, `GBP`, 28 günlük saha `CrUX`), işletme K16 marj/CRM verileri ve harici `--trusted-key` OpenSSL imzası beklendiği için `LIVE_VERIFIED` üretilmemiştir.

---

## 1. Kapsam Denklemleri ve Şablon × Dil Matrisi (Canlı `https://yesilaymutfak.com` · `d66cbdcf7f0d`)

* **Bağımsız URL Envanteri (`E`):** `32` indekslenen kanonik URL (`.seo-rapor/envanter.csv` & `.seo-rapor/beklenen-kanonik.csv`)
* **Canlı Site Haritası (`S`):** `32` URL (`https://yesilaymutfak.com/sitemap.xml`)
* **Canlı HTTP 200 & Kanonik Eşleşen (`H`):** `32` URL (`32/32` kök sayfadan iç bağlantıyla erişilebilir; yetim sayfa yok)
* **Küme Farkları:** $E - S = \emptyset$, $S - E = \emptyset$, $E - H = \emptyset$
* **Kalıp Dışı / Hariç URL Sınıfları (`.seo-rapor/envanter.csv`):** 8 adet `301` yönlendirme ucu (`/banyo-tadilati/`, `/ev-tadilati/`, `/hazir-mutfak/`, `/mutfak-dolabi/`, `/mutfak-dolabi-fiyatlari/`, `/mutfak-tadilati/`, `/anahtar-teslim-tadilat/`, `/projelendirme.html`), 2 adet `noindex` sayfa (`/404.html`, `/kvkk-aydinlatma-metni/`), 1 adet özel API ucu (`/api/lead-projelendirme`) ve 1 adet UTM izleme kalıbı (`/*?utm_*`).

| Şablon (`template`) | Dil (`locale`) | Beklenen (`expected`) | Sitemap (`in_sitemap`) | HTTP 200 (`http_passed`) | Navigasyon Erişimi (`nav_reachable`) | Tarayıcı Testi (`browser_tested`) | Eksik (`missing`) |
|---|---:|---:|---:|---:|---:|---:|---:|
| `home` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `about_article` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `b2b_commercial` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `collection_catalog` | `tr` | 12 | 12 | 12 | 12 | 12 | 0 |
| `contact` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `local_district` | `tr` | 8 | 8 | 8 | 8 | 8 | 0 |
| `pricing_guide` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| `service_page` | `tr` | 6 | 6 | 6 | 6 | 6 | 0 |
| `service_triage` | `tr` | 1 | 1 | 1 | 1 | 1 | 0 |
| **Toplam** | **`tr`** | **32** | **32** | **32** | **32** | **32** | **0** |

---

## 2. Sürüm 2.0 Kapsamında Yapılan Mimari ve Canlı Yayın İşlemleri

1. **Yapay Şişirme & Yanıltıcı Puanların Kaldırılması (`scripts/apex-postprocess.mjs`, `seo_enforcer.py`, `src/seo/schema-builder.ts`, `src/components/Footer.astro`):**
   * Eski her sayfaya enjekte edilen sentetik hesaplayıcılar, yapay cevap kapsülleri, sahte tablolar, TOC şeritleri ve sahte `Dataset` düğümleri kaldırıldı.
   * Hizmet sayfaları `['WebPage', 'ItemPage']` + `Service` rolüne sabitlendi; fiyatsız sayfalara `Product` veya doğrulanmamış `aggregateRating` eklenmiyor.
   * `Footer.astro` `data-backlink-magnet` alt bağlantısı ve `Layout.astro` toplu `/*` `speculationrules` prerender kaldırıldı.
   * `ModelSlider.astro` görsel `alt` metinleri `<= 122` karaktere sadeleştirildi; `tasarimlar/index.astro` ekran altı görselleri `loading="lazy"` ve `<head>` LCP `preload` etiketi gerçek ilk içerik görseliyle hizalandı.
2. **Gerçek İçerik Tarihli Derleme Çıktıları (`scripts/build-seo-outputs.mjs`, `astro.config.mjs`, `src/seo/registry.ts`, `public/llms.txt`):**
   * `sitemap.xml` yalnızca indekslenen 32 kanonik URL'yi ve sayfa içi gerçek `<time datetime="YYYY-MM-DD">` tarihini kullanır; derleme anı (`new Date()`) sahte `lastmod` kaldırıldı.
   * `robots.txt` arama/atıf botları ile model eğitim botlarını ayırır; `feed.xml` (Atom 1.0), `/llms.txt`, `/llms-full.txt`, sayfa bazlı `index.md` ikizleri ve `/.well-known/security.txt` tek kaynak üzerinden üretilir.
3. **K04, K12 ve K13 Düzeltmeleri (`src/pages/index.astro`, `public/offline.html`, `src/layouts/Layout.astro`, `public/assets/lead-form.js`):**
   * Ana sayfadaki `301` yönlendirmesine giden iki iç bağlantı kanonik hedeflere (`/izmir-banyo-yenileme-seramik/`, `/izmir-mutfak-dolabi-imalati/`) çekildi; eski `0232 441 10 60` ve `README.md` içindeki eski `0539 333 33 03` / `mutfak` referansları temizlendi.
   * Merkez hat `+905324261788` (`0532 426 17 88`) ve `/projelendirme/` kurumsal B2B hattı `+905446348344` olarak doğrulandı.
   * `lead-form.js` ve `Layout.astro` üzerinden `whatsapp_click`, `phone_click`, `email_click` ve sunucu doğrulamalı (`accepted === true`) `generate_lead` olayları PII-siz ölçülmektedir; hata durumunda sahte `generate_lead` yerine `lead_submit_unavailable` tetiklenir.
4. **Canlı Dağıtım ve IndexNow Bildirimi (`firebase.json`, `scripts/notify-indexnow.cjs`):**
   * `ccba7b2` sürümü Firebase Hosting (`yesilay-finans-kokpit` / `cem-yesilay`, 1677 dosya) üzerinden yayına alındı; canlı `/` yanıtında önceki `max-age=3600` başlığının `public, max-age=0, must-revalidate` olarak güncellendiği doğrulandı (`.seo-rapor/kanit/release_after_live.json`).
   * `scripts/notify-indexnow.cjs` ile 32 kanonik URL Yandex, IndexNow API ve Bing uçlarına `HTTP 200` ile bildirildi.

---

## 3. Önizleme ve Canlı Doğrulama Sonuçları

| Kontrol Komutu | Kapsam / Ortam | Sonuç | Kanıt Dosyası |
|---|---|---|---|
| `npm run test:unit` | K15 hata enjeksiyonu & K16 ekonomi birim testleri (`seo-uygulama/test_site_kabul.py`) | **4/4 OK** | `.seo-rapor/kanit/fast_gates.log` |
| `npm run build` | Astro SSG + `build-seo-outputs.mjs` + `apex-postprocess.mjs` | **0 hata** | `.seo-rapor/kanit/fast_gates.log` |
| `npm run test:acceptance` | `dist-acceptance` (11), `buca-servis-pricing` (6), `lead` (9), `worker-api` (6) | **32/32 PASS** | `.seo-rapor/kanit/fast_gates.log` |
| `npm run verify:seo` | 10 kapılı statik & şema doğrulaması (`Gate S1..S10`) | **10/10 PASS (0 hata)** | `.seo-rapor/kanit/fast_gates.log` |
| `npm run audit:apex` | 100 kapı statik + Chromium (`./dist`, 32 sayfa) | **100/100 (0 ihlal)** | `.seo-rapor/kanit/audit_apex_preview.log` |
| `npm run test:seo` (`preview`) | K01–K16 (`E=S=H=32`, Chromium 390×844 & 1440×900, 3 E2E akışı) | **`TEST_VERIFIED` (`verified_score=null`)** | `.seo-rapor/kabul.json`, `.seo-rapor/kabul.csv` |
| `npx firebase-tools@latest deploy --only hosting:cem-yesilay --project yesilay-finans-kokpit --non-interactive` | Canlı static dağıtım (`ccba7b2`, 1677 dosya) | **Deploy complete** | `.seo-rapor/kanit/firebase_deploy.log` |
| `node scripts/notify-indexnow.cjs` | Canlı IndexNow ping (`yandex.com`, `api.indexnow.org`, `www.bing.com`) | **HTTP 200 (32 URL)** *(sonrasında 2 geçici `ECONNRESET` uyarısı loglandı)* | `.seo-rapor/kanit/indexnow_live.log` |
| `node tests/live-smoke.mjs` | Canlı `/` cache başlığı, `301`, `404 noindex`, `robots.txt`, `sitemap.xml`, `.md`, `/projelendirme/` | **12/12 PASS** | `.seo-rapor/kanit/live_smoke_after.log`, `.seo-rapor/kanit/release_after_live.json` |
| `site_kabul.py --mode live` (`d66cbdcf7f0d`) | Canlı `https://yesilaymutfak.com` HTTP (`E=S=H=32`) + Chromium (`metrics=64`, `max_mobile_h1=326.9px`, `max_cls=0.0005`, `bad_local=0`, 3 E2E) | **HTTP/Browser/Release `GEÇTİ`; genel `INCOMPLETE` (`exit=2`, `verified_score=null`)** | `.seo-rapor/kabul-live.json`, `.seo-rapor/kabul-live.csv`, `.seo-rapor/kanit/izler-live/browser_metrics.json` |

---

## 4. `LIVE_VERIFIED` İçin Beklenen Dış / İşletme Bağımlılıkları

Canlı sitenin tüm teknik ve tarayıcı kontrolleri hatasız geçmiştir; sözleşme gereği yalnızca aşağıdaki sahip/platform verileri tamamlandığında `LIVE_VERIFIED` (puan 100) mühürlenebilir:

1. **Platform Erişimleri (`K08-B`, `K10-B`, `K12-B`, `K14-A`):** Google Search Console, Bing Webmaster Tools, GA4 (`G-4BK4ZYZ9ET`) ve Google Business Profile erişimleri ile gerçek arama sorgusu/atıf ölçümlerinin `.seo-rapor/proje.json` (`platformAccess`, `competitionObservations`) dosyasına eklenmesi.
2. **Harici CI İmza Anahtarı (`K14-B`, `independent`):** CI/harici sistemden sağlanan `--trusted-key <ci-public.pem>` ve imzalı kanıt paketi.
3. **İşletme & K16 Girdileri (`K12-B`, `K16-A`, `K16-B`):** `/projelendirme/` B2B hattı (`+905446348344`) için sahip teyidi ve `.seo-rapor/proje.json -> economicsInputs` alanları için gerçek kâr marjı / nitelikli talep / kapanış oranları (`VERİ BEKLENİYOR`).
4. **Saha CrUX Gözlemi (`K11-B`):** Canlı dağıtım sonrası 28 günlük saha CrUX penceresinin dolması.

---

## 5. Geri Alma (Rollback) Planı

* **Kod / Yapılandırma Geri Alması:** `git revert <commit>` ile ilgili commit geri alınır, `npm run build` yeniden çalıştırılır.
* **Canlı Barındırma Geri Alması:** Firebase Console Hosting Release History (`yesilay-finans-kokpit` / `cem-yesilay`) üzerinden `2026-12-06 19:39:03` sürümüne tek tıkla rollback yapılır.
